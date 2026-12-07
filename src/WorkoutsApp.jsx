import { useCallback, useEffect, useMemo, useState } from 'react';
import './workouts.css';
import './app.css';
import { Button, IconButton } from './components/Button';
import { DayDock, ModeBanner, MonthCalendar, WeekStrip } from './components/Calendar';
import { ComplexCover, DayRow, ExerciseRow, ListRow, PlanSavedCard, PlanStartCard, ScheduledCard, WeekSummary } from './components/Cards';
import { FeedbackCard } from './components/Feedback';
import { Counter, ExerciseProgress, NextExercise, PlayerControls, PlayerMedia, PlayerSkeleton, TechniqueHint } from './components/Player';
import { ActionRow, ChoiceChip, DateOption, OptionRow, SelectionTip, SettingRow, Sheet, SheetFooter, WeekdayToggle } from './components/Sheet';
import { addDays, buildMonth, buildWeek, dayStatus, formatDay, formatWeekdayDay, iso, monthGenitive, monthNominative, parse,
  periodTitle, plannedOn, weekday, weekdayAccusative, weekdayFull, weekdayShort, weekdayTitle } from './calendar';
import { covers, focuses, plans } from './data';

const STORAGE = 'wk-state-v1';
export const emptyState = { schedule: null, history: [], oneOff: {}, cancelled: [], moved: {}, reminders: true, focus: 'body', minutes: 20 };

function useStoredState(initial, persist) {
  const [state, setState] = useState(() => {
    if (initial) return { ...emptyState, ...initial };
    if (!persist) return emptyState;
    try { return { ...emptyState, ...JSON.parse(localStorage.getItem(STORAGE)) }; } catch { return emptyState; }
  });
  useEffect(() => { if (persist) try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch { /* storage full or blocked */ } }, [state, persist]);
  return [state, setState];
}

/** '2 × 8' → 8 раз · 2 подхода; '8 раз в каждую сторону' → 8 раз · в каждую сторону. */
function repsFor(dose) {
  const sets = dose.match(/^(\d+)\s*×\s*(\d+)/);
  if (sets) return { value: sets[2], unit: 'раз', label: sets[1] === '1' ? '1 подход' : sets[1] + ' подхода' };
  const reps = dose.match(/^(\d+)\s*раз\s*(.*)$/);
  if (reps) return { value: reps[1], unit: 'раз', label: reps[2] || undefined };
  return { value: dose, unit: '', label: undefined };
}

const daysLabel = days => days.length ? days.slice().sort().map(d => weekdayTitle[d]).join(', ') : 'Дни не выбраны';

/** «Тренировки» mini app. All screens are assembled from the workouts design-system components. */
export function WorkoutsApp({ today: todayProp, initialState, initialScreen = 'home', initialSheet = null, initialRun, persist = true,
  wide = false, insets, mediaState }) {
  const today = useMemo(() => todayProp ? (typeof todayProp === 'string' ? parse(todayProp) : todayProp) : new Date(), [todayProp]);
  const [state, setState] = useStoredState(initialState, persist && !initialState);
  const [stack, setStack] = useState([initialScreen]);
  const screen = stack.at(-1);
  const [sheet, setSheet] = useState(initialSheet);
  const [toast, setToast] = useState('');
  const [selected, setSelected] = useState(() => initialScreen === 'month' ? iso(today) : null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [moving, setMoving] = useState(null);
  const [run, setRun] = useState(initialRun ?? null);

  const go = useCallback(next => setStack(s => [...s, next]), []);
  const back = useCallback(() => setStack(s => s.length > 1 ? s.slice(0, -1) : s), []);
  const home = useCallback(() => setStack(['home']), []);
  const notify = text => { setToast(text); setTimeout(() => setToast(''), 2600); };

  const plan = plans[state.focus + '-' + state.minutes] ?? plans['body-20'];
  const week = buildWeek(state, today);
  const todayKey = iso(today);
  const todayPlan = plannedOn(state, today);
  const todayStatus = dayStatus(state, today, today);
  const upcoming = Array.from({ length: 13 }, (_, i) => addDays(today, i + 1)).filter(d => plannedOn(state, d)).slice(0, 2);
  const weekPlanned = week.filter(d => d.plan).length;
  const weekDone = week.filter(d => d.status === 'done' || d.status === 'partial').length;

  const style = {};
  for (const edge of ['top', 'bottom']) if (Number.isFinite(insets?.[edge])) style['--wk-safe-' + edge] = insets[edge] + 'px';

  function startRun(key = plan.key, day = todayKey) {
    setRun({ key, index: 0, completed: [], day, paused: false, loading: true });
    setSheet(null);
    go('player');
  }
  function finishRun(r) {
    const p = plans[r.key];
    setState(s => ({ ...s, history: [{ day: r.day, key: r.key, completed: r.completed.length, total: p.moves.length }, ...s.history.filter(h => h.day !== r.day)] }));
    setRun({ ...r, finished: true });
    setStack(['home', 'result']);
  }

  const selectedDate = selected ? parse(selected) : null;
  const selectedPlan = selectedDate && plannedOn(state, selectedDate);
  const selectedStatus = selectedDate && dayStatus(state, selectedDate, today);

  const app = { state, setState, today, todayKey, plan, week, todayPlan, todayStatus, upcoming, weekPlanned, weekDone, go, back, home, setSheet, notify, selected, setSelected, selectedDate, selectedPlan, selectedStatus, monthOffset, setMonthOffset, moving, setMoving, run, setRun, startRun, finishRun, mediaState, screen };

  return <div className="wk-root wk-app" data-wide={wide || undefined} style={style}>
    <div className="wk-app__frame">
      {screen === 'home' && <Home app={app} />}
      {screen === 'month' && <Month app={app} />}
      {screen === 'complex' && <Complex app={app} />}
      {screen === 'player' && run && <Player app={app} key={run.key + run.index} />}
      {screen === 'result' && run && <Result app={app} />}
      {sheet === 'schedule' && <ScheduleSheet app={app} />}
      {sheet === 'pick' && <PickSheet app={app} />}
      {sheet === 'manage' && <ManageSheet app={app} />}
      {sheet === 'move' && <MoveSheet app={app} />}
      {sheet?.startsWith?.('technique:') && <TechniqueSheet app={app} id={sheet.split(':')[1]} />}
      {toast && <div className="wk-toast" role="status">{toast}</div>}
    </div>
  </div>;

}

function TopBar({ title = 'Тренировки' }) {
  return <div className="wk-topbar">
    <IconButton icon="user" label="Профиль" variant="plain" />
    <h1>{title}</h1>
    <span className="wk-topbar__spacer" />
  </div>;
}

function Home({ app }) {
  const { state, today, todayKey, plan, week, todayPlan, todayStatus, upcoming, weekPlanned, weekDone, go, setSheet, setSelected } = app;
  const hasPlan = Boolean(state.schedule?.days?.length);
  return <main className="wk-screen wk-screen--home">
    <div className="wk-home__head">
      <TopBar />
      <WeekStrip period={periodTitle(week.map(d => d.date))} days={week} onExpand={() => { setSelected(todayKey); go('month'); }}
        onSelect={day => { setSelected(day.key); go('month'); }} />
    </div>
    <div className="wk-screen__content">
      {!hasPlan && <>
        <PlanStartCard image={covers.body} title="Начните с трёх тренировок в неделю" description="20 минут дома, без инвентаря"
          onSetup={() => setSheet('schedule')} onOneOff={() => go('complex')} />
        <div className="wk-card wk-group">
          <ListRow icon="list" title="Подобрать комплекс" caption="По времени и цели" onClick={() => setSheet('pick')} />
          <ListRow icon="bell" title="Напоминания" caption={state.reminders ? 'Утром в день занятия' : 'Выключены'} onClick={() => setSheet('schedule')} />
        </div>
      </>}
      {hasPlan && <>
        <WeekSummary done={weekDone} total={weekPlanned || 1}
          caption={todayPlan && todayStatus === 'planned' ? `Сегодня — ${plans[todayPlan].minutes} минут` : upcoming[0] ? 'Следующее — ' + formatWeekdayDay(upcoming[0]).toLowerCase() : 'На этой неделе всё'} />
        <section className="wk-section">
          <div className="wk-section__head"><h2>Сегодня</h2><button type="button" className="wk-link" onClick={() => setSheet('schedule')}>Изменить план</button></div>
          {todayPlan && todayStatus === 'planned' && <ScheduledCard image={plans[todayPlan].cover} title={plans[todayPlan].title}
            caption={plans[todayPlan].meta} onOpen={() => go('complex')} onMore={() => { setSelected(todayKey); setSheet('manage'); }} />}
          {(todayStatus === 'done' || todayStatus === 'partial') && <div className="wk-card wk-done-today">
            <span className="wk-done-today__mark">✓</span>
            <div><strong>{todayStatus === 'done' ? 'Занятие выполнено' : 'Часть упражнений выполнена'}</strong><span className="wk-caption">Отдыхайте. Следующее — {upcoming[0] ? formatWeekdayDay(upcoming[0]).toLowerCase() : 'по плану'}</span></div>
          </div>}
          {!todayPlan && todayStatus === 'rest' && <div className="wk-card wk-free-today">
            <div><strong>Сегодня день отдыха</strong><span className="wk-caption">Можно добавить разовое занятие</span></div>
            <Button size="medium" variant="secondary" icon="plus" onClick={() => go('complex')}>Занятие</Button>
          </div>}
        </section>
        {upcoming.length > 0 && <section className="wk-section">
          <div className="wk-section__head"><h2>Ближайшие</h2></div>
          <div className="wk-card wk-group">
            {upcoming.map(d => <DayRow key={iso(d)} weekday={weekdayShort[weekday(d)]} date={d.getDate()} title={plans[plannedOn(state, d)].title}
              caption={formatDay(d, today) + ' · ' + plans[plannedOn(state, d)].minutes + ' мин'} state="planned"
              onClick={() => { setSelected(iso(d)); go('month'); }} />)}
          </div>
        </section>}
        <div className="wk-card wk-group">
          <ListRow icon="list" title="Мой комплекс" caption={plan.title + ' · ' + plan.minutes + ' мин'} onClick={() => setSheet('pick')} />
          <ListRow icon="calendar" title="Расписание" caption={daysLabel(state.schedule.days)} onClick={() => setSheet('schedule')} />
        </div>
      </>}
    </div>
  </main>;
}

function Month({ app }) {
  const { state, setState, today, todayKey, plan, go, back, setSheet, notify, selected, setSelected, selectedDate, selectedPlan, selectedStatus, monthOffset, setMonthOffset, moving, setMoving, startRun } = app;
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const weeks = buildMonth(state, today, base.getFullYear(), base.getMonth());
  const p = selectedPlan && plans[selectedPlan];
  const dockVariant = !selectedDate ? null : selectedStatus === 'missed' ? 'missed' : selectedStatus === 'planned' ? 'planned' : selectedStatus === 'rest' ? 'free' : 'done';
  function pick(day) {
    if (moving) {
      if (plannedOn(state, day.date) || day.key < todayKey) { notify('На этот день уже есть занятие'); return; }
      setState(s => ({ ...s, moved: { ...s.moved, [moving]: day.key } }));
      notify('Занятие перенесено на ' + formatDay(day.date));
      setMoving(null); setSelected(day.key); return;
    }
    setSelected(day.key);
  }
  return <main className="wk-screen wk-screen--month">
    <div className="wk-month-bar">
      <IconButton icon="close" label="Закрыть календарь" variant="surface" onClick={() => { setMoving(null); back(); }} />
      <Button size="medium" variant="secondary" className="wk-on-surface" onClick={() => { setMonthOffset(0); setSelected(todayKey); }}>Сегодня</Button>
    </div>
    {moving && <ModeBanner onCancel={() => setMoving(null)}>Выберите новый день для занятия</ModeBanner>}
    <MonthCalendar title={monthNominative[base.getMonth()] + ' ' + base.getFullYear()} weeks={weeks} selected={selected} onSelect={pick}
      onPrev={monthOffset > -2 ? () => setMonthOffset(o => o - 1) : undefined} onNext={monthOffset < 3 ? () => setMonthOffset(o => o + 1) : undefined} />
    {dockVariant && !moving && <DayDock variant={dockVariant === 'done' ? 'done' : dockVariant}
      dateLabel={weekdayTitle[weekday(selectedDate)] + ', ' + formatDay(selectedDate, today)}
      title={p ? p.title : dockVariant === 'free' ? 'Нет занятия' : 'Занятие'}
      caption={p ? (dockVariant === 'missed' ? 'Пропущено · ' : dockVariant === 'done' ? 'Выполнено · ' : '') + p.meta : 'День отдыха'}
      image={p?.cover} onOpen={p ? () => go('complex') : undefined}
      onStart={selected === todayKey || dockVariant === 'missed' ? () => startRun(selectedPlan ?? plan.key) : undefined}
      onMove={() => setSheet('move')} onCancel={() => setSheet('manage')}
      onAdd={() => { setState(s => ({ ...s, oneOff: { ...s.oneOff, [selected]: plan.key } })); notify('Разовое занятие добавлено'); }} />}
  </main>;
}

function Complex({ app }) {
  const { plan, back, setSheet, startRun } = app;
  return <main className="wk-screen wk-screen--complex">
    <ComplexCover image={plan.cover} title={plan.title} onBack={back}
      tags={[{ icon: 'clock', label: plan.minutes + ' мин' }, { icon: 'bolt', label: plan.moves.length + ' упр.' }, { label: 'Без инвентаря' }]}>
      <p className="wk-cover__lead">Дома, в своём темпе. Технику можно открыть у каждого упражнения.</p>
    </ComplexCover>
    <div className="wk-screen__content wk-complex__list">
      <div className="wk-section__head"><h2>Упражнения</h2><button type="button" className="wk-link" onClick={() => setSheet('pick')}>Изменить</button></div>
      <div className="wk-card wk-group">
        {plan.moves.map((m, i) => <ExerciseRow key={m.id} index={i + 1 + ' из ' + plan.moves.length} image={m.poster} title={m.name} dose={m.dose}
          onClick={() => setSheet('technique:' + m.id)} />)}
      </div>
    </div>
    <div className="wk-sticky-cta"><Button block onClick={() => startRun()}>Начать тренировку</Button></div>
  </main>;
}

function Player({ app }) {
  const { state, setSheet, run, setRun, finishRun, mediaState } = app;
  const p = plans[run.key];
  const move = p.moves[run.index];
  const next = p.moves[run.index + 1];
  const last = run.index === p.moves.length - 1;
  const [seconds, setSeconds] = useState(move.seconds ?? 0);
  useEffect(() => { if (!run.loading) return undefined; const t = setTimeout(() => setRun(r => ({ ...r, loading: false })), 700); return () => clearTimeout(t); }, [run.loading, setRun]);
  useEffect(() => {
    if (!move.seconds || run.paused || run.loading || seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds(s => s - 1), 1000); return () => clearTimeout(t);
  }, [seconds, run.paused, run.loading, move.seconds]);
  const advance = done => {
    const completed = done ? [...new Set([...run.completed, move.id])] : run.completed;
    if (last) finishRun({ ...run, completed }); else setRun({ ...run, completed, index: run.index + 1, paused: false });
  };
  const media = mediaState ?? (run.loading ? 'loading' : 'ready');
  return <main className="wk-screen wk-screen--player">
    <div className="wk-player__bar">
      <IconButton icon="close" label="Завершить тренировку" variant="secondary" onClick={() => finishRun(run)} />
      <ExerciseProgress total={p.moves.length} current={run.index} value={move.seconds ? 1 - seconds / move.seconds : run.completed.includes(move.id) ? 1 : 0.5} />
      <span className="wk-counter-text">{run.index + 1}/{p.moves.length}</span>
    </div>
    <PlayerMedia state={media} image={move.poster} gif={move.gif} playing={!run.paused} alt={move.name} onRetry={() => setRun(r => ({ ...r, loading: true }))} />
    {media === 'loading' ? <PlayerSkeleton /> : <section className="wk-player__sheet">
      <div className="wk-player__title"><span className="wk-caption">Упражнение {run.index + 1}</span><h2>{move.name}</h2></div>
      <div className="wk-player__counter">
        {move.seconds ? <Counter type="timer" value={seconds} unit="сек" progress={1 - seconds / move.seconds} /> : <Counter type="reps" {...repsFor(move.dose)} />}
      </div>
      <TechniqueHint onClick={() => setSheet('technique:' + move.id)}>Как выполнять</TechniqueHint>
      {next && <NextExercise image={next.poster} title={next.name} dose={next.dose} />}
      {last ? <PlayerControls state="last" onDone={() => advance(true)} onSkip={() => advance(false)} />
        : <div className="wk-player__actions">
          <PlayerControls state={run.paused ? 'paused' : 'playing'} onPrev={run.index > 0 ? () => setRun({ ...run, index: run.index - 1 }) : undefined}
            onToggle={() => setRun({ ...run, paused: !run.paused })} onNext={() => advance(false)} />
          <Button block onClick={() => advance(true)}>Готово, дальше</Button>
        </div>}
    </section>}
  </main>;
}

function Result({ app }) {
  const { weekPlanned, weekDone, home, run, startRun } = app;
  const p = plans[run.key];
  const [load, setLoad] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [sent, setSent] = useState(false);
  const all = run.completed.length === p.moves.length;
  return <main className="wk-screen wk-screen--result">
    <div className="wk-result__hero">
      <span className="wk-result__badge">{all ? '✓' : run.completed.length}</span>
      <h1>{all ? 'Тренировка выполнена' : run.completed.length ? 'Часть упражнений выполнена' : 'Занятие не засчитано'}</h1>
      <p className="wk-secondary">{p.title} · {run.completed.length} из {p.moves.length}</p>
    </div>
    <div className="wk-screen__content">
      <div className="wk-metrics">
        <div className="wk-card"><span className="wk-caption">Время</span><strong>{p.minutes} мин</strong></div>
        <div className="wk-card"><span className="wk-caption">Упражнения</span><strong>{run.completed.length}/{p.moves.length}</strong></div>
        <div className="wk-card"><span className="wk-caption">На неделе</span><strong>{weekDone}/{weekPlanned || 1}</strong></div>
      </div>
      {run.completed.length > 0 && <FeedbackCard state={sent ? 'thanks' : load === 'hard' ? 'details' : 'question'} load={load} onLoad={setLoad}
        reasons={reasons} onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} onSubmit={() => setSent(true)} onSkip={sent ? undefined : () => setSent(true)} />}
    </div>
    <div className="wk-sticky-cta"><Button block onClick={home}>На главную</Button>
      {!all && <Button block variant="tertiary" onClick={() => startRun(run.key)}>Повторить</Button>}</div>
  </main>;
}

function ScheduleSheet({ app }) {
  const { state, setState, today, plan, setSheet, notify } = app;
  const [days, setDays] = useState(state.schedule?.days ?? [weekday(today)]);
  const [touched, setTouched] = useState(Boolean(state.schedule));
  const [reminders, setReminders] = useState(state.reminders);
  const toggle = d => { setTouched(true); setDays(ds => ds.includes(d) ? ds.filter(x => x !== d) : [...ds, d]); };
  const save = () => {
    setState(s => ({ ...s, schedule: { days: days.slice().sort(), key: plan.key }, reminders }));
    setSheet(null); notify('Расписание сохранено: ' + daysLabel(days));
  };
  return <Sheet title="Расписание" onClose={() => setSheet(null)}
    footer={<SheetFooter primary="Сохранить расписание" onPrimary={save} disabled={!days.length} />}>
    <div className="wk-sheet-section">
      <h3>В какие дни занимаемся?</h3>
      <p className="wk-secondary-sm">Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними.</p>
    </div>
    <div className="wk-weekday-block">
      <div className="wk-weekdays" role="group" aria-label="Дни недели">
        {weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => toggle(i)} />)}
      </div>
      {!touched && days.length === 1 && <div className="wk-tip-anchor" style={{ '--col': weekday(today) }}>
        <SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip>
      </div>}
      {touched && <p className="wk-caption wk-weekday-note" aria-live="polite">{days.length ? days.length + ' ' + (days.length === 1 ? 'день' : days.length < 5 ? 'дня' : 'дней') + ' в неделю' : 'Выберите хотя бы один день'}</p>}
    </div>
    <div>
      <SettingRow label="Комплекс" value={plan.title + ' · ' + plan.minutes + ' мин'} image={plan.cover} onClick={() => setSheet('pick')} />
      <SettingRow label="Напоминания" value={reminders ? 'Утром в день занятия' : 'Выключены'} icon="bell" trailing="toggle" checked={reminders} onToggle={setReminders} divider={false} />
    </div>
  </Sheet>;
}

function PickSheet({ app }) {
  const { state, setState, go, setSheet, screen } = app;
  const [focus, setFocus] = useState(state.focus);
  const [minutes, setMinutes] = useState(state.minutes);
  const full = plans[focus + '-' + (focus === 'balance' ? 15 : 20)];
  const choice = minutes === 10 ? 10 : full.minutes;
  return <Sheet title="Подобрать комплекс" onClose={() => setSheet(null)}
    footer={<SheetFooter primary="Посмотреть комплекс" onPrimary={() => { setState(s => ({ ...s, focus, minutes: choice })); setSheet(null); if (screen !== 'complex') go('complex'); }} />}>
    <div className="wk-sheet-section"><h3>Что хотите потренировать?</h3><p className="wk-secondary-sm">Все комплексы — дома и без инвентаря</p></div>
    <div>{focuses.map(f => <OptionRow key={f.id} name="focus" value={f.id} title={f.title} caption={f.caption} image={f.cover} selected={focus === f.id} onSelect={() => setFocus(f.id)} />)}</div>
    <div className="wk-sheet-section"><h3>Сколько есть времени?</h3></div>
    <div className="wk-chip-row">
      <ChoiceChip selected={choice === 10} onClick={() => setMinutes(10)}>10 минут</ChoiceChip>
      <ChoiceChip selected={choice !== 10} onClick={() => setMinutes(full.minutes)}>{full.minutes} минут</ChoiceChip>
    </div>
  </Sheet>;
}

function ManageSheet({ app }) {
  const { setState, today, plan, setSheet, notify, selectedDate } = app;
  const d = selectedDate ?? today;
  return <Sheet title={weekdayTitle[weekday(d)] + ', ' + formatDay(d, today)} onClose={() => setSheet(null)}>
    <div>
      <ActionRow icon="calendar" title="Перенести на другой день" caption="Выберите свободный день" onClick={() => setSheet('move')} />
      <ActionRow icon="list" title="Заменить комплекс" caption={plan.title} onClick={() => setSheet('pick')} />
      <ActionRow icon="close" title="Отменить занятие" caption={'Только ' + weekdayAccusative[weekday(d)] + ', ' + d.getDate() + ' ' + monthGenitive[d.getMonth()]} destructive
        onClick={() => { setState(s => ({ ...s, cancelled: [...s.cancelled, iso(d)] })); setSheet(null); notify('Занятие отменено'); }} />
    </div>
  </Sheet>;
}

function MoveSheet({ app }) {
  const { state, setState, today, go, setSheet, notify, selectedDate, setMoving, screen } = app;
  const from = selectedDate ?? today;
  const options = Array.from({ length: 8 }, (_, i) => addDays(today, i)).filter(d => iso(d) !== iso(from));
  const [to, setTo] = useState(null);
  return <Sheet title="Перенести занятие" onClose={() => setSheet(null)}
    footer={<SheetFooter primary="Перенести" disabled={!to} onPrimary={() => {
      setState(s => ({ ...s, moved: { ...s.moved, [iso(from)]: to } })); setSheet(null); notify('Перенесено на ' + formatDay(parse(to)));
    }} secondary="В календаре" onSecondary={() => { setSheet(null); setMoving(iso(from)); if (screen !== 'month') go('month'); }} />}>
    <p className="wk-secondary-sm">С {formatDay(from)} на:</p>
    <div className="wk-date-options">{options.map(d => <DateOption key={iso(d)} weekday={weekdayShort[weekday(d)]} date={d.getDate()} month={monthGenitive[d.getMonth()].slice(0, 3)}
      state={plannedOn(state, d) ? 'busy' : to === iso(d) ? 'selected' : 'free'} onClick={() => setTo(iso(d))} />)}</div>
  </Sheet>;
}

function TechniqueSheet({ app, id }) {
  const { setSheet } = app;
  const move = Object.values(plans).flatMap(p => p.moves).find(m => m.id === id);
  return <Sheet title="Техника упражнения" onClose={() => setSheet(null)} footer={<SheetFooter primary="Понятно" onPrimary={() => setSheet(null)} />}>
    <div className="wk-sheet-section"><h3>{move.name}</h3><p className="wk-secondary-sm">{move.dose}</p></div>
    <img className="wk-technique__media" src={move.gif} alt={move.name} />
    <ol className="wk-technique__steps">{move.steps.map(s => <li key={s}>{s}</li>)}</ol>
  </Sheet>;
}
