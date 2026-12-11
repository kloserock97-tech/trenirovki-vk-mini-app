import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useIsPresent, useScroll, useTransform } from 'motion/react';
import bridge from '@vkontakte/vk-bridge';
import { Button, IconButton } from '../components/Button';
import { ComplexCover, ExerciseRow, NoticeCard, ResumePanel } from '../components/Cards';
import { ElasticScroll } from '../components/ElasticScroll';
import { FeedbackCard, ResultCard } from '../components/Feedback';
import { NextCard, PlayerHeader, PlayerMedia, PlayerNav, RepsCounter, TimerRing, TipRow, clock2 } from '../components/Player';
import { Screen } from '../components/Screen';
import { WorkoutRow, workoutLabel } from '../components/WorkoutRow';
import { parse, sessionsOn } from '../calendar';
import { timeMinutes } from '../workoutTiming';
import { plans, pluralize, stepsFor } from '../data';
import { topics } from '../catalog-programs';
import { haptic, spring, swiped } from '../motion';
import { resumeWorkout, workoutCheckpoint } from '../resume';
import { relDate, shortDate } from '../scheduleText';
import { advanceWorkout, goToStep, nextWorkIndex, REST_SECONDS, tickWorkout } from '../workoutProgress';

/** '2 × 8' → 8 раз · 2 подхода; '8 раз' → 8 раз. */
function repsFor(move) {
  const sets = move.dose.match(/^(\d+)\s*×\s*(\d+)/);
  if (sets) return { value: Number(sets[2]), label: move.label ?? (sets[1] === '1' ? 'Один подход' : sets[1] + ' подхода') + ' · в своём темпе' };
  const reps = move.dose.match(/^(\d+)\s*раз/);
  return { value: reps ? Number(reps[1]) : 0, label: move.label ?? 'В своём темпе' };
}

/** Complex page (2.1): illustration hero with parallax, exercises on a white sheet, sticky start. */
export function Complex({ app }) {
  const { state, today, plan, back, setSheet, startRun, view, toggleSaved, notify, go } = app;
  const p = plans[view?.key] ?? plan;
  const day = view?.day ? parse(view.day) : null;
  const session = day && sessionsOn(state, day, today).find(item => item.id === view.sessionId);
  const resumeEntry = session && resumeWorkout(session.entry);
  const future = session && session.day > app.todayKey;
  const startMinute = timeMinutes(session?.time);
  const early = session?.day === app.todayKey && startMinute !== null
    && startMinute > app.clock.getHours() * 60 + app.clock.getMinutes();
  const missed = session?.status === 'missed';
  const catalog = view?.source === 'catalog';
  const usesCatalogArt = catalog || p.cover === p.catalogCover;
  const ref = useRef(null);
  const { scrollY } = useScroll({ container: ref });
  const imageY = useTransform(scrollY, [0, 300], [0, 90]);
  const imageScale = useTransform(scrollY, [-120, 0, 300], [1.15, 1, 1.04]);
  const share = async () => {
    try {
      if (bridge.isEmbedded()) { await bridge.send('VKWebAppShare', {}); return; }
      if (navigator.share) { await navigator.share({ title: p.title, url: location.href }); return; }
    } catch { /* cancelled */ }
    notify('Поделиться можно из приложения ВКонтакте');
  };
  return <Screen app={app} className="wk-screen--complex" onBack={back}>
    <ElasticScroll className="wk-complex__scroll wk-screen__scroll" scrollRef={ref}>
      <ComplexCover image={usesCatalogArt ? p.catalogCover : p.cover} portrait={usesCatalogArt && p.portrait} title={p.title} onBack={back} onShare={missed ? undefined : share}
        liked={state.saved.includes(p.key)} onLike={missed ? undefined : () => toggleSaved(p.key)}
        overline={view?.forSchedule ? 'Подбор для расписания' : catalog ? topics.find(topic => topic.id === p.focus)?.title : missed || session?.time ? workoutLabel(session, today) : day ? relDate(day, today) : 'Разовое занятие'} imageStyle={{ y: imageY, scale: imageScale }}
        tags={[{ icon: 'clock', label: p.minutes + ' мин' }, { label: p.moves.length + ' ' + pluralize(p.moves.length, 'упражнение', 'упражнения', 'упражнений') }, { label: 'Без прыжков' }]} />
      <section className="wk-complex__sheet">
        {state.limits && <NoticeCard title="У вас указаны физические ограничения" action="Посмотреть ограничения" onAction={() => go('limits')}>
          Сверьте список упражнений с вашими ограничениями перед началом.
        </NoticeCard>}
        {p.setupLabel && <p className="wk-complex__setup"><strong>Что понадобится</strong><br />{p.setupLabel[0].toUpperCase() + p.setupLabel.slice(1)}</p>}
        <div className="wk-complex__head"><h2>Упражнения</h2></div>
        {p.moves.map((m, i) => <ExerciseRow key={m.id} index={i} image={usesCatalogArt ? m.catalogPoster : m.poster} title={m.name} dose={m.dose + ' · ~' + m.estimate + ' мин'}
          onClick={() => setSheet('technique:' + m.id)} />)}
      </section>
    </ElasticScroll>
    <div className={catalog ? 'wk-sticky-cta wk-complex__catalog-cta' : 'wk-sticky-cta'}>
      {view?.forSchedule ? <Button block onClick={() => app.chooseScheduleComplex(p.key)}>Выбрать для расписания</Button>
        : catalog ? <Button block icon="calendar" onClick={() => setSheet('place')}>Добавить в календарь</Button>
        : missed ? <Button block onClick={() => app.manageSession(session)}>Перенести занятие</Button>
        : future ? <Button block onClick={() => app.manageSession(session)}>Управлять занятием</Button>
        : resumeEntry ? <Button block onClick={() => app.resumeRun({ ...session.entry, sessionId: session.id })}>Продолжить тренировку</Button>
          : <Button block onClick={() => session?.status === 'done' ? startRun(p.key) : startRun(p.key, view?.day ?? undefined, null, view?.sessionId)}>
            {session?.status === 'done' ? 'Повторить тренировку' : early ? 'Начать раньше' : 'Начать тренировку'}
          </Button>}
    </div>
  </Screen>;
}

/** Player (2.2 reps, 2.7 timer, 2.3 rest). Swipe the picture left/right to change exercise, tap it to pause. */
export function Player({ app }) {
  const { run, setRun, finishRun, setSheet, sheet, mediaState, plan: fallback, returnToComplex } = app;
  const [previewState, setPreviewState] = useState(mediaState);
  const [loadedPoster, setLoadedPoster] = useState(null);
  const [failedPoster, setFailedPoster] = useState(null);
  const p = plans[run.key] ?? fallback;
  const steps = useMemo(() => stepsFor(p), [p]);
  const step = steps[Math.min(run.step, steps.length - 1)];
  const nextIndex = nextWorkIndex(steps, run.completed, run.step, run.completedSides);
  const nextStep = steps[nextIndex];
  const { move } = step;
  const resting = run.phase === 'rest';
  const shown = resting ? nextStep ?? step : step;
  const timed = Boolean(shown.move.seconds);
  const reps = run.reps ?? repsFor(move).value;
  const left = run.left ?? (resting ? REST_SECONDS : move.seconds ?? 0);
  const poster = shown.move.poster;
  const media = previewState ?? (failedPoster === poster ? 'error' : loadedPoster === poster ? 'ready' : 'loading');
  const loading = media === 'loading';
  const mediaError = media === 'error';
  const present = useIsPresent();
  const halted = !present || run.paused || Boolean(sheet) || media !== 'ready';
  const clockActive = !halted && !run.done && !run.finished;
  const retry = () => {
    setPreviewState(undefined);
    setFailedPoster(null);
    setLoadedPoster(null);
  };
  const closeUnavailable = () => returnToComplex(p.key, run.day, run.sessionId);
  const dragged = useRef(false);
  const previousRun = useRef(run);

  const { phase, step: stepIndex } = run;
  useEffect(() => {
    if (!clockActive) return undefined;
    let lastTick = performance.now();
    let timer;
    const update = () => {
      const now = performance.now();
      const seconds = Math.floor((now - lastTick) / 1000);
      if (seconds > 0) {
        lastTick += seconds * 1000;
        setRun(current => current.phase === phase && current.step === stepIndex ? tickWorkout(current, steps, seconds) : current);
      }
      timer = setTimeout(update, Math.ceil(lastTick + 1000 - now));
    };
    timer = setTimeout(update, 1000);
    return () => clearTimeout(timer);
  }, [clockActive, phase, stepIndex, steps, setRun]);

  useEffect(() => {
    const previous = previousRun.current;
    previousRun.current = run;
    if (!present) return;
    if (previous.phase === 'rest' && previous.left > 3 && run.phase === 'rest' && run.left <= 3) haptic.tap();
    if (previous.phase === 'work' && steps[previous.step]?.move.seconds &&
      run.completedSides.length > previous.completedSides.length) haptic.success();
    if (run.done && !run.finished) finishRun({ ...run, done: undefined });
  }, [run, steps, finishRun, present]);

  const go = to => {
    haptic.select();
    const step = Math.max(0, Math.min(steps.length - 1, to));
    setRun(current => goToStep(current, step));
  };
  const complete = () => { haptic.success(); setRun(current => advanceWorkout(current, steps, true)); };
  const skip = () => setRun(current => advanceWorkout(current, steps, false));
  const startNow = () => {
    if (nextIndex < 0) return;
    haptic.tap();
    setRun(current => goToStep(current, nextIndex));
  };

  const estimate = list => list.reduce((sum, m) => sum + m.estimate, 0);
  const share = estimate(p.moves.slice(step.index + (resting ? 1 : 0))) / estimate(p.moves);
  const remaining = Math.max(1, Math.round(Math.min(p.minutes - run.elapsed / 60, p.minutes * share)));
  const lastMove = !nextStep || nextStep.move.id === move.id && step.index === p.moves.length - 1;
  const planSubtitle = p.moves.length + ' ' + pluralize(p.moves.length, 'упражнение', 'упражнения', 'упражнений') + ' · ' + p.minutes + ' мин';
  const subtitle = clock2(run.elapsed) + ' · ' + (lastMove && !resting ? 'почти готово' : 'осталось ~' + remaining + ' мин');
  const segment = resting ? (nextStep?.index ?? step.index) : step.index;
  const completedSides = run.completedSides.filter(index => steps[index]?.move.id === move.id).length;
  const value = resting ? 0 : timed ? (completedSides + Math.max(0, 1 - left / move.seconds)) / step.sides : 0.35;
  const upcoming = nextStep;
  const nextLabel = upcoming && upcoming.move.id === shown.move.id ? 'Затем' : 'Далее';

  return <Screen app={app} className={'wk-screen--player' + (mediaError ? ' wk-screen--player-unavailable' : '')}>
    {(media === 'ready' || loading && !previewState) && <div className="wk-player__artwork" hidden={loading}>
      <PlayerMedia image={poster} playing={!halted} alt={shown.move.name} onLoad={() => setLoadedPoster(poster)} onError={() => setFailedPoster(poster)} />
    </div>}
    <PlayerHeader title={mediaError ? p.title : resting ? 'Отдых' : `Упражнение ${step.index + 1} из ${p.moves.length}`}
      subtitle={mediaError ? planSubtitle : subtitle}
      total={p.moves.length} current={segment} value={value} completed={p.moves.flatMap((move, index) => run.completed.includes(move.id) ? [index] : [])}
      onClose={mediaError ? closeUnavailable : () => setSheet('pause')}
      onMore={mediaError ? undefined : () => setSheet('pause')} closeLabel={mediaError ? 'Закрыть' : undefined} />
    <ElasticScroll className="wk-player__scroll wk-screen__scroll" contentClassName="wk-player__scroll-content">
        <motion.div className="wk-player__stage" drag={media === 'ready' ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5} dragDirectionLock
          onDragStart={() => { dragged.current = true; }}
          onDragEnd={(_, info) => {
            setTimeout(() => { dragged.current = false; }, 80);
            if (!swiped(info.offset.x, info.velocity.x, 70, 500)) return;
            if (info.offset.x < 0) { if (resting) startNow(); else if (nextStep) go(nextIndex); else skip(); }
            else if (run.step > 0 || resting) go(resting ? run.step : run.step - 1);
          }}
          onTap={() => { if (dragged.current || media !== 'ready') return; haptic.tap(); setSheet('pause'); }}>
          {media !== 'ready' && <PlayerMedia state={media} />}
          {resting && <motion.span className="wk-player__badge" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>Далее · {shown.index + 1} из {p.moves.length}</motion.span>}
          {upcoming && !resting && media === 'ready' && <NextCard label={nextLabel} image={upcoming.move.poster}
            title={upcoming.move.id === shown.move.id ? upcoming.side : upcoming.move.name} dose={upcoming.move.dose} />}
        </motion.div>
        {mediaError
          ? <section className="wk-player__sheet wk-player__error-details"><h2 className="wk-player__name">{p.title}</h2><p className="wk-secondary-sm">{planSubtitle}</p></section>
          : <section className="wk-player__sheet">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={run.step + run.phase} className="wk-player__body" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
              {resting ? <>
                <span className="wk-caption">Следующее упражнение · {shown.move.dose}</span>
                <h2 className="wk-player__name">{shown.move.name}</h2>
                <div className="wk-player__timer">
                  <TimerRing seconds={left} total={run.restTotal ?? REST_SECONDS} caption="отдых" />
                  <div className="wk-player__aside"><p className="wk-secondary-sm">Восстановите дыхание.{shown.move.prep ? ' ' + shown.move.prep : ''}</p>
                    <Button size="small" variant="secondary" icon="plus" className="wk-on-light" onClick={() => setRun(r => ({ ...r, left: (r.left ?? REST_SECONDS) + 10, restTotal: (r.restTotal ?? REST_SECONDS) + 10 }))}>10 сек</Button></div>
                </div>
              </> : <>
                {step.side && <span className="wk-caption">{step.side}</span>}
                <h2 className="wk-player__name">{move.name}</h2>
                {timed ? <div className="wk-player__timer">
                  <TimerRing seconds={left} total={move.seconds} caption={'из ' + clock2(move.seconds).replace(/^0/, '')} />
                  <div className="wk-player__aside"><p className="wk-secondary-sm">{move.tip}</p>
                    <Button size="small" variant="secondary" icon="plus" className="wk-on-light" onClick={() => setRun(r => ({ ...r, left: (r.left ?? move.seconds) + 10 }))}>10 сек</Button></div>
                </div> : <>
                  <TipRow onClick={() => setSheet('technique:' + move.id)}>{move.tip}</TipRow>
                  <RepsCounter value={reps} unit="раз" label={repsFor(move).label}
                    onMinus={reps > 1 ? () => setRun(r => ({ ...r, reps: reps - 1 })) : undefined} onPlus={() => setRun(r => ({ ...r, reps: reps + 1 }))} />
                </>}
              </>}
            </motion.div>
          </AnimatePresence>
        </section>}
    </ElasticScroll>
    {mediaError && <div className="wk-player__footer wk-player__error-actions">
      <Button block onClick={retry}>Повторить</Button>
      <Button block variant="secondary" onClick={closeUnavailable}>Вернуться к комплексу</Button>
    </div>}
    {!mediaError && <div className="wk-player__footer">
      <PlayerNav action={resting ? 'Начать сейчас' : timed ? (run.paused ? 'Продолжить' : 'Пауза') : lastMove && !nextStep ? 'Завершить' : 'Готово'}
        variant={!resting && timed && !run.paused ? 'dark' : 'primary'}
        disabled={loading} onAction={resting ? startNow : timed ? () => setRun(r => ({ ...r, paused: !r.paused })) : complete}
        onPrev={run.step > 0 || resting ? () => go(resting ? run.step : run.step - 1) : undefined}
        onNext={resting ? startNow : nextStep ? () => go(nextIndex) : skip} />
    </div>}
  </Screen>;
}

/** Result (2.8 / 2.8.1 / 2.15 / 2.14). Choosing «Тяжело» focuses on the details; other answers are saved at once. */
export function Result({ app }) {
  const { state, setState, home, run, resumeRun, toggleSaved, todaysSessions, weekDone, weekPlanned } = app;
  const p = plans[run.key];
  const [load, setLoad] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [sent, setSent] = useState(false);
  const feedbackTimer = useRef(null);
  useEffect(() => () => clearTimeout(feedbackTimer.current), []);
  const total = p.moves.length, done = run.completed.length;
  const checkpoint = workoutCheckpoint(run);
  const entry = { day: run.day, key: run.key, sessionId: run.sessionId, completed: done, total, checkpoint };
  const status = done === total ? 'done' : checkpoint ? 'partial' : 'none';
  const date = parse(run.day);
  const fullWeek = weekDone;
  const next = todaysSessions.find(session => session.status === 'planned' && session.id !== run.sessionId);
  const nextAfterFeedback = next ?? app.upcoming;
  const metrics = status === 'done'
    ? [{ value: p.minutes, label: 'минут' }, { value: done + '/' + total, label: 'упражнений' }, { value: fullWeek + ' из ' + (weekPlanned || 1), label: 'за неделю' }]
    : [{ value: done + '/' + total, label: 'упражнений' }, { value: Math.round(done / total * 100) + '%', label: 'комплекса' }, { value: fullWeek + ' из ' + (weekPlanned || 1), label: 'за неделю' }];
  const focus = load === 'hard' && !sent;
  const submit = (value = load, list = reasons) => {
    setSent(true); haptic.success();
    setState(s => ({ ...s, history: s.history.map(h => (run.sessionId ? h.sessionId === run.sessionId : h.day === run.day && h.key === run.key) ? { ...h, load: value, reasons: list } : h) }));
  };
  const choose = value => {
    clearTimeout(feedbackTimer.current);
    setLoad(value);
    if (value !== 'hard') {
      setReasons([]);
      feedbackTimer.current = setTimeout(() => submit(value, []), 450);
    }
  };
  const isSaved = state.saved.includes(p.key);
  const saveButton = <Button block variant="tertiary" aria-pressed={isSaved} onClick={() => toggleSaved(p.key)}>
    {isSaved ? 'Комплекс сохранён' : 'Сохранить комплекс'}
  </Button>;
  return <Screen app={app} className="wk-screen--result" onBack={home}>
    <header className="wk-navbar">
      <IconButton icon="arrow-left" label="К тренировкам" variant="plain" onClick={home} />
      <h1>Результат</h1><span />
    </header>
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-result__body">
      <div className="wk-screen__content">
        <AnimatePresence initial={false}>{!focus && <motion.div key="card" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={spring}>
          <ResultCard status={status} date={shortDate(date)} plan={p.title} metrics={metrics} completed={done} total={total}
            note={status === 'done' ? 'Тренировка отмечена в календаре.' : status === 'partial' ? 'В календаре отмечено частичное выполнение.' : 'Можно вернуться к плану и попробовать позже.'} />
          {checkpoint && <ResumePanel onResume={() => resumeRun(entry)} />}
        </motion.div>}</AnimatePresence>
        {!focus && status === 'done' && next && <section className="wk-card wk-result-next">
          <h2>Сегодня ещё одно занятие</h2>
          <WorkoutRow app={app} session={next} tone="muted" overline={next.time ? 'Сегодня · в ' + next.time : next.reminder && next.reminder !== 'off' ? 'Сегодня · в ' + next.reminder + ', можно раньше' : 'Сегодня'} />
        </section>}
        {status !== 'none' && <FeedbackCard state={sent ? 'thanks' : load === 'hard' ? 'details' : 'question'} load={load} onLoad={choose}
          next={nextAfterFeedback ? { date: shortDate(parse(nextAfterFeedback.day)).toLowerCase(), title: plans[nextAfterFeedback.key].title, meta: plans[nextAfterFeedback.key].meta } : undefined}
          onEdit={() => setSent(false)}
          reasons={reasons} onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} />}
      </div>
      {!focus && <div className="wk-result__incomplete-actions">{saveButton}</div>}
    </ElasticScroll>
    {(status === 'done' || focus) && <div className="wk-sticky-cta wk-sticky-cta--plain">
      {focus ? <Button block onClick={() => submit()}>Готово</Button> : <Button block onClick={home}>К тренировкам</Button>}
    </div>}
  </Screen>;
}
