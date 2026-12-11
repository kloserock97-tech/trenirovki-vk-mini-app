import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion, useIsPresent, useReducedMotion } from 'motion/react';
import { Button, IconButton } from '../components/Button';
import { CalendarHandle, CalendarToday, DayDock, ModeBanner, MonthCalendar } from '../components/Calendar';
import { CancelledList, DayCard, ListRow, NoticeCard, PlanSavedNotice, PlanStartCard, ScheduleSection, ScheduledCard, WeekSummary } from '../components/Cards';
import { FallingConfetti, calendarCelebrationHaptics } from '../components/Celebration';
import { ElasticScroll } from '../components/ElasticScroll';
import { HomeHeader } from '../components/HomeHeader';
import { Icon } from '../components/Icon';
import { PullToRefresh } from '../components/PullToRefresh';
import { Screen } from '../components/Screen';
import { SessionMenu, WorkoutRow, WorkoutSwipeSession } from '../components/WorkoutRow';
import { buildMonth, cancelledSessionsOn, DAY_LIMIT, hasScheduleOn, iso, monthNominative, parse, sessionsOn, weekday } from '../calendar';
import { plans } from '../data';
import { haptic, spring } from '../motion';
import { useModalFocus } from '../navigation';
import { resumeWorkout } from '../resume';
import { countLabel, dayMonth, daysWords, needsSchedule, perWeek, shortDate } from '../scheduleText';
import { arrangeToday, todayTimeLabel } from '../todaySchedule';

/** Home: one white panel for the header and the week; tapping a day keeps you here and shows that day. */
export function Home({ app, safeTop }) {
  const { state, today, todayKey, week, weekDir, selected } = app;
  const { planNotice, setPlanNotice, celebration, setCelebration } = app;
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef(null);
  const noticeId = useId();
  const planPhase = app.expanded || !state.schedule || !planNotice || planNotice === 'onboarding' ? null : reduceMotion ? 'docked' : planNotice;
  const advancePlanNotice = () => setPlanNotice(current => current === planPhase ? (current === 'progress' ? 'success' : 'docked') : current);
  const hasPlan = hasScheduleOn(state.schedule, todayKey);
  const hadCancellationToday = Boolean(cancelledOn(state, todayKey));
  const sel = week.some(day => day.key === selected) ? selected : week.find(day => day.today)?.key ?? week[weekday(today)].key;
  const stage = reduceMotion || sel !== todayKey || app.expanded ? null : celebration;
  const blue = stage === 'blue';
  const litDays = state.schedule?.days;
  useEffect(() => {
    if (!stage) {
      if (celebration) setCelebration(null);
      return undefined;
    }
    if (stage !== 'blue' && stage !== 'settle') return undefined;

    const next = blue ? 'settle' : 'reveal';
    const clearHaptics = blue ? calendarCelebrationHaptics(litDays) : undefined;
    const timer = setTimeout(() => setCelebration(current => current === stage ? next : current), blue ? 1950 : 320);
    return () => {
      clearTimeout(timer);
      clearHaptics?.();
    };
  }, [stage, blue, celebration, litDays, setCelebration]);
  const skipCelebration = () => { if (stage) setCelebration(null); };
  return <Screen app={app} className="wk-screen--home" animateEntry={!blue}>
    <HomeHeader app={app} selected={sel} safeTop={safeTop} scrollRef={scrollRef} reducedMotion={reduceMotion}
      celebrating={blue} onClickCapture={skipCelebration}>
      <AnimatePresence>{blue && <motion.div className="wk-home__note" initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0, paddingBlock: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}>
        <span className="wk-home__note-check"><Icon name="check" size={16} /></span>
        <span><strong>План готов</strong><small>{perWeek(state.schedule.days.length)}</small></span>
      </motion.div>}</AnimatePresence>
    </HomeHeader>
    <AnimatePresence>{blue && <FallingConfetti key="confetti" />}</AnimatePresence>
    <LayoutGroup id={noticeId}>
      <div className="wk-home__main" data-celebration-stage={stage || undefined} onClickCapture={skipCelebration}>
        <p className="wk-sr-only" role="status" aria-atomic="true">{stage ? 'План составлен' : !planPhase ? '' : planPhase === 'progress' ? 'Сохраняем план…' : 'План составлен'}</p>
        <PullToRefresh className="wk-home__scroll" onRefresh={app.refresh} scrollRef={scrollRef}>
          <div className="wk-screen__content wk-home__content">
            {planPhase === 'docked' && <motion.div className="wk-home__notice" initial={reduceMotion ? false : { height: 0 }}
              animate={{ height: 'auto' }} transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}>
              <div className="wk-home__notice-inner">
                <PlanSavedNotice caption={perWeek(state.schedule.days.length)} layoutId="plan-saved" />
              </div>
            </motion.div>}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={sel === todayKey ? 'today' : sel} className="wk-home__day" initial={{ opacity: 0, x: weekDir >= 0 ? 24 : -24 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }} transition={spring}>
                {blue || stage === 'settle' ? null : sel !== todayKey ? <SelectedDay app={app} date={parse(sel)} />
                  : (hasPlan || hadCancellationToday || app.todaysSessions.length > 0) ? <TodayWithPlan app={app}
                    planSaved={planPhase === 'docked' || planNotice === 'onboarding'} firstPlan={planNotice === 'onboarding'} /> : <TodayWithoutPlan app={app} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </PullToRefresh>
        {planPhase && planPhase !== 'docked' && <div className="wk-home__notice-float">
          <PlanSavedNotice phase={planPhase} layoutId="plan-saved" onPhaseComplete={advancePlanNotice} />
        </div>}
      </div>
    </LayoutGroup>
  </Screen>;
}

function TodayWithoutPlan({ app }) {
  const { go, setSheet, state } = app;
  const expired = Boolean(state.schedule?.days?.length);
  const setup = needsSchedule(state);
  return <>
    <PlanStartCard title={expired ? setup.title : <>Выберите дни для<br />тренировок</>}
      description={expired ? setup.caption : undefined}
      setupLabel={setup.label} onSetup={() => setSheet('schedule')} />
    <div className="wk-card wk-group">
      <ListRow icon="grid" title="Подборки тренировок" caption="По времени и типу занятия" onClick={app.openCatalog} />
      {state.limits == null && <ListRow icon="restrictions" title="Уточнить ограничения" caption="Каких движений стоит избегать" onClick={() => go('limits')} />}
      <ListRow icon="profile" title="Профиль и настройки" onClick={() => go('profile')} />
    </div>
  </>;
}

const startSession = (app, session) => app.startRun(session.key, session.day, null, session.id);

function HomeLinks({ app }) {
  const { go } = app;
  return <div className="wk-card wk-group">
    <ListRow icon="grid" title="Подборки тренировок" caption="По времени и типу занятия" onClick={app.openCatalog} />
    <ListRow icon="profile" title="Профиль и настройки" onClick={() => go('profile')} />
  </div>;
}

const cancelledOn = (state, day) => cancelledSessionsOn(state, day)[0];

function CancelledBlock({ app, day, items = cancelledSessionsOn(app.state, day) }) {
  const restoreDisabled = sessionsOn(app.state, parse(day), app.today).length >= DAY_LIMIT;
  return <CancelledList items={items.map(item => {
    const p = plans[item.key];
    return { id: item.sessionId, image: p.thumb, title: p.title, caption: p.minutes + ' мин', restoreDisabled,
      onRestore: day >= app.todayKey ? () => app.restoreCancelled(day, item.sessionId) : undefined,
      onDelete: () => app.deleteCancelled(day, item.sessionId) };
  })} />;
}

function UpcomingSection({ app, first = false, wrapWorkout }) {
  if (!app.upcoming) return null;
  const row = <WorkoutRow app={app} session={app.upcoming} showChevron={first}
    onClick={first ? undefined : () => app.showUpcomingSession(app.upcoming)} />;
  return <ScheduleSection title={first ? 'Первая тренировка' : 'Ближайшее занятие'} subsection>
    {wrapWorkout ? wrapWorkout(row) : row}
  </ScheduleSection>;
}

function PlanReveal({ name, order, onRevealed, children }) {
  return <div data-plan-reveal={name} style={{ '--wk-plan-order': order }} onAnimationEnd={event => {
    if (event.target === event.currentTarget && event.animationName === 'wk-plan-reveal') onRevealed?.();
  }}>{children}</div>;
}

function PlanWorkout({ onFinish, flash, children }) {
  return <div data-plan-workout="workout-card" data-flash={flash || undefined}
    onAnimationStart={event => {
      if (event.target === event.currentTarget && event.animationName === 'wk-plan-workout') haptic.press('Карточка тренировки');
    }}
    onAnimationEnd={event => {
      if (event.target === event.currentTarget && event.animationName === 'wk-plan-workout') onFinish();
    }}>{children}</div>;
}

function minutesRemaining(session, resume) {
  const plan = plans[session.key];
  if (!resume || !session.entry.completed) return plan.minutes;
  const progress = resumeWorkout(session.entry);
  if (!progress) return plan.minutes;
  const estimated = plan.moves.reduce((sum, move) => sum + move.estimate, 0);
  const remaining = plan.moves.filter(move => !progress.completed.includes(move.id)).reduce((sum, move) => sum + move.estimate, 0);
  return Math.max(1, Math.ceil(plan.minutes * remaining / estimated));
}

function TodayCardTransition({ id, featured, children, ref }) {
  const present = useIsPresent();
  return <motion.div ref={ref} className="wk-today-session" inert={!present} aria-hidden={!present || undefined}
    data-today-featured={featured && present ? id : undefined} exit="removed" variants={{
      removed: ids => ids?.has(id) ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, transition: spring },
    }}>
    {children}
  </motion.div>;
}

function TodayWithPlan({ app, planSaved, firstPlan }) {
  const { state, today, todayKey, todaysSessions, upcoming, weekPlanned, weekDone, go, openAdd, manageSession } = app;
  const [visibleClock, setVisibleClock] = useState(app.clock);
  const clockLocked = Boolean(app.workoutDragging || app.workoutSwipe || app.sheet || app.expanded);
  useEffect(() => { if (!clockLocked) setVisibleClock(app.clock); }, [app.clock, clockLocked]);
  const clock = clockLocked && iso(visibleClock) === todayKey ? visibleClock : app.clock;
  const { featured, remaining, results, allDone } = useMemo(() => arrangeToday(todaysSessions, clock, minutesRemaining), [todaysSessions, clock]);
  const main = featured?.session;
  const todaysIds = new Set(todaysSessions.map(session => session.id));
  const cancelledItems = cancelledSessionsOn(state, todayKey);
  const canAdd = hasScheduleOn(state.schedule, todayKey);
  const addToday = (todaysSessions.length < DAY_LIMIT || !canAdd) && <div data-plan-action="add-workout">
    <Button variant="secondary" size="medium" corner="rounded" block iconAfter={canAdd ? 'plus' : undefined} onClick={() => openAdd(todayKey)}>
      {canAdd ? 'Добавить тренировку' : needsSchedule(state).label}
    </Button>
  </div>;
  const p = main && plans[main.key];
  const multiple = todaysSessions.length > 1;
  const oneOffOnly = !state.schedule && main?.oneOff && !multiple;
  const firstUpcoming = firstPlan && !todaysSessions.length && upcoming;
  const stopWorkoutAnimation = () => app.setCelebration(current => current === 'workout' ? null : current);
  const finishReveal = () => app.setCelebration(current => current === 'reveal' ? (featured || firstUpcoming ? 'workout' : null) : current);
  const wrapWorkout = row => <PlanWorkout onFinish={stopWorkoutAnimation}>{row}</PlanWorkout>;
  const featuredCard = swiped => <ScheduledCard image={p.thumb} overline={todayTimeLabel(featured, clock)} title={p.title} caption={p.meta}
    swiped={swiped} action={featured.resume ? 'Продолжить' : undefined}
    onOpen={featured.ready ? () => startSession(app, main) : undefined}
    onDetails={() => app.openComplex(main.key, main.day, main.id)} onMore={() => manageSession(main)} />;
  const todaySection = <ScheduleSection title={(oneOffOnly ? 'Расписание' : 'Сегодня') + (multiple ? ' · ' + countLabel(todaysSessions.length) : '')}
    actions={addToday}>
    {oneOffOnly && <span className="wk-day-card__tag">Сегодня · разовое занятие</span>}
    <AnimatePresence initial={false} mode="popLayout" custom={todaysIds}>{main && <TodayCardTransition key={main.id} id={main.id} featured>
      <PlanWorkout flash={app.flash === main.id} onFinish={stopWorkoutAnimation}>
        {featured.resume ? featuredCard() : <WorkoutSwipeSession app={app} session={main} scope="featured">{featuredCard}</WorkoutSwipeSession>}
      </PlanWorkout>
    </TodayCardTransition>}</AnimatePresence>
    <div className="wk-session-stack">
      <AnimatePresence initial={false} mode="popLayout" custom={todaysIds}>{remaining.map(item =>
        <TodayCardTransition key={item.session.id} id={item.session.id}>
          <WorkoutRow app={app} session={item.session} swipeScope="today" resume={false}
            overline={item.resume && item.session.time ? item.session.time + ' · ' + todayTimeLabel(item, clock) : todayTimeLabel(item, clock)}
            action={<SessionMenu session={item.session} compact onClick={() => manageSession(item.session)} />} />
        </TodayCardTransition>)}</AnimatePresence>
    </div>
    {!main && <p className="wk-secondary-sm">{allDone ? 'На сегодня всё'
      : results.length || cancelledItems.length ? 'На сегодня занятий не осталось' : 'Сегодня без тренировок'}</p>}
  </ScheduleSection>;
  const blocks = [
    ['weekly-summary', !oneOffOnly && <WeekSummary done={weekDone} total={weekPlanned} kind={p?.focus}
      caption={todaysSessions.length ? 'Сегодня выполнено ' + results.filter(session => session.status === 'done').length + ' из ' + todaysSessions.length
        : undefined} />],
    ['first-workout', firstUpcoming && <UpcomingSection app={app} first wrapWorkout={wrapWorkout} />],
    ['today', todaySection],
    ['today-results', results.length > 0 && <ScheduleSection title="Итоги дня" subsection>
      <div className="wk-session-stack">{results.map(session => <WorkoutRow key={session.id} app={app} session={session} resume={false}
        overline={session.status === 'partial' ? 'Незавершено · ' + session.entry.completed + ' из ' + session.entry.total : undefined} />)}</div>
    </ScheduleSection>],
    ['cancelled', cancelledItems.length > 0 && <CancelledBlock app={app} day={todayKey} items={cancelledItems} />],
    ['limits', planSaved && state.limits !== '' && <NoticeCard icon="restrictions" title={state.limits ? 'У вас указаны физические ограничения' : 'Уточните физические ограничения'}
      action={state.limits ? 'Посмотреть ограничения' : 'Уточнить ограничения'} onAction={() => go('limits')}>
      {state.limits ? 'Сверьте список упражнений с вашими ограничениями перед началом.' : 'Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом.'}
    </NoticeCard>],
    ['upcoming', allDone && upcoming && <UpcomingSection app={app} />],
    ['links', <HomeLinks app={app} />],
  ].filter(([, content]) => content);

  return blocks.map(([name, content], order) =>
    <PlanReveal key={name} name={name} order={order} onRevealed={order === blocks.length - 1 ? finishReveal : undefined}>
      {content}
    </PlanReveal>);
}

function ScheduleDaysHint({ days }) {
  return <div className="wk-day-schedule-hint">
    <Icon name="calendar" size={20} />
    <div><span className="wk-caption">Дни занятий по плану</span><strong>{daysWords(days)}</strong></div>
  </div>;
}

function SelectedDay({ app, date }) {
  const { state, today, todayKey, setSheet, setTarget, manageSession, openAdd, upcomingTarget, setUpcomingTarget } = app;
  const destination = useRef(null);
  useEffect(() => {
    const row = destination.current;
    if (!upcomingTarget || !row) return;
    row.scrollIntoView({ block: 'nearest' });
    row.querySelector('button')?.focus({ preventScroll: true });
    setUpcomingTarget(null);
  }, [upcomingTarget, setUpcomingTarget]);
  const day = iso(date);
  const sessions = sessionsOn(state, date, today);
  const past = day < todayKey;
  const canAdd = hasScheduleOn(state.schedule, todayKey);
  const setup = !past && !canAdd ? needsSchedule(state) : null;
  const missed = sessions.filter(session => session.status === 'missed');
  const scheduled = sessions.filter(session => session.status === 'planned');
  const single = sessions.length === 1 ? sessions[0] : null;
  const moved = sessions.length > 1 && sessions.find(session => session.movedFrom);
  const title = moved ? dayMonth(date) + ' · ' + countLabel(sessions.length) : scheduled.length ? 'Расписание' : dayMonth(date);
  const moveMissed = () => { setTarget({ day, ids: missed.map(session => session.id) }); setSheet('move'); };

  const selectedActions = <>
    {missed.length > 1 && <Button variant="secondary" size="medium" block onClick={moveMissed}>
      {missed.length === 2 ? 'Перенести оба занятия' : 'Перенести все занятия'}
    </Button>}
    {!past && (setup || sessions.length < DAY_LIMIT) && <Button block size="medium" variant="secondary" onClick={() => openAdd(day)}>
      {setup?.label ?? 'Добавить ещё занятие'}
    </Button>}
  </>;

  return <>
    {!sessions.length ? <DayCard title={setup?.title ?? title}
      caption={setup?.caption ?? (past ? 'В этот день занятий не было.' : 'Свободный день')}
      footer={canAdd && <ScheduleDaysHint days={state.schedule.days} />}>
      {!past && <Button variant={setup ? 'primary' : 'secondary'} block onClick={() => openAdd(day)}>{setup?.label ?? 'Добавить занятие'}</Button>}
    </DayCard> : <div className={moved ? 'wk-card wk-date-comparison' : undefined}>
    <ScheduleSection title={title} actions={selectedActions}>
      {moved && <>
        <span className="wk-day-card__tag">Перенесено</span>
        <dl className="wk-date-comparison__dates">
          <div><dt>Было</dt><dd>{shortDate(parse(moved.movedFrom))}</dd></div>
          <div><dt>Стало</dt><dd>{shortDate(date)}</dd></div>
        </dl>
      </>}
      {single?.oneOff && scheduled.length > 0 && <span className="wk-day-card__tag">{dayMonth(date)} · разовое занятие</span>}
      <div className="wk-session-stack">
        <AnimatePresence initial={false}>{sessions.map(session => <WorkoutRow key={session.id} ref={session.id === upcomingTarget ? destination : undefined}
          app={app} session={session} swipeScope="week" resumeVariant={single ? 'primary' : 'secondary'}
          action={session.status === 'planned' ? <SessionMenu session={session} compact onClick={() => manageSession(session)} /> : undefined}
          onMove={session.status === 'missed' ? () => manageSession(session) : undefined}
          moveVariant={single ? 'primary' : 'secondary'} />)}</AnimatePresence>
      </div>
      {moved && <p className="wk-caption">Всего {sessions.reduce((sum, session) => sum + plans[session.key].minutes, 0)} минут</p>}
    </ScheduleSection></div>}
    <CancelledBlock app={app} day={day} />
    {!sessions.length && <UpcomingSection app={app} />}
    <HomeLinks app={app} />
  </>;
}

/** Month opens over Home (1.9): the card drops from the week panel, the day dock rises from the bottom. Pull the bottom handle up to close. */
export function MonthLayer({ app }) {
  const { state, today, todayKey, notify, selected, setSelected, monthOffset, setMonthOffset, monthDir, setMonthDir,
    moving, setMoving, closeMonth, moveSessions, selectSessions, openAdd, movedHint, setMovedHint, confirmPlaceDay } = app;
  const modal = useRef(null);
  const active = useIsPresent() && !app.sheet;
  useModalFocus(modal, active, closeMonth);
  const base = useMemo(() => new Date(today.getFullYear(), today.getMonth() + monthOffset, 1), [today, monthOffset]);
  const monthKey = iso(base).slice(0, 7);
  const sel = selected?.startsWith(monthKey) ? selected : monthOffset === 0 ? todayKey : iso(base);
  const weeks = useMemo(() => buildMonth(state, today, base.getFullYear(), base.getMonth()), [state, today, base]);
  const selDate = parse(sel);
  const sessions = sessionsOn(state, selDate, today);
  const first = sessions[0];
  const cancelledItems = cancelledSessionsOn(state, sel);
  const multiple = sessions.length > 1;
  const single = sessions.length === 1 ? first : null;
  const singleMissed = single?.status === 'missed';
  const singleCanStart = single?.status === 'planned' && sel === todayKey;
  const singleProgress = !single?.entry?.leftUnfinished && resumeWorkout(single?.entry);
  const hasPlan = hasScheduleOn(state.schedule, todayKey);
  const mayAdd = hasPlan && sel >= todayKey && sessions.length < DAY_LIMIT;
  const setup = !hasPlan && sel >= todayKey ? needsSchedule(state) : null;
  const cancelled = cancelledItems.length > 0;
  const placeKey = moving?.placeKey;
  const page = d => {
    setMovedHint(null);
    setMonthDir(d);
    setMonthOffset(monthOffset + d);
    const next = new Date(base.getFullYear(), base.getMonth() + d, 1);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(selDate.getDate(), lastDay));
    setSelected(iso(next));
    if (moving) setMoving({ ...moving, to: undefined, count: undefined });
  };
  function pick(day) {
    setMovedHint(null);
    if (moving) {
      if (day.key < todayKey || day.key === moving.day) {
        haptic.warning(); notify(placeKey ? 'Выберите сегодня или день позже' : 'Выберите другой день'); return false;
      }
      const count = placeKey ? 1 : selectSessions(moving.day, moving.ids).length;
      if (day.count + count > DAY_LIMIT) { haptic.warning(); notify('На этот день можно запланировать до трёх занятий'); return false; }
      setMoving({ ...moving, to: day.key, count: day.count });
    }
    setSelected(day.key);
    return true;
  }
  return <motion.div ref={modal} role="dialog" aria-modal={active || undefined} aria-label="Календарь на месяц"
    inert={!active} aria-hidden={!active || undefined} tabIndex={-1}
    className="wk-month-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
    <div className="wk-month-layer__backdrop" onClick={closeMonth} aria-hidden="true" />
    <motion.div className="wk-month-bar" initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={spring}>
      <IconButton icon="close" label="Свернуть календарь" variant="surface" size={40} corner="rounded" onClick={closeMonth} />
      <CalendarToday surface onClick={() => {
        setMonthDir(-Math.sign(monthOffset)); setMonthOffset(0);
        if (!moving) setMovedHint(null);
        if (!pick({ key: todayKey, count: app.todaysSessions.length })) {
          setMoving({ ...moving, to: undefined, count: undefined });
          setSelected(todayKey);
        }
      }} />
    </motion.div>
    <ElasticScroll className="wk-month-layer__scroll" contentClassName="wk-month-layer__content">
      <AnimatePresence>{moving && <ModeBanner key="banner" onCancel={placeKey ? closeMonth : () => setMoving(null)}>
        {placeKey ? 'Выберите день для занятия' : 'Выберите новый день для занятия ' + dayMonth(parse(moving.day))}
      </ModeBanner>}</AnimatePresence>
      <motion.div className="wk-month-card" style={{ originY: 0 }} initial={{ opacity: 0, y: -40, scaleY: 0.6 }} animate={{ opacity: 1, y: 0, scaleY: 1 }}
        exit={{ opacity: 0, y: -40, scaleY: 0.6 }} transition={spring}>
        <MonthCalendar title={monthNominative[base.getMonth()] + ' ' + base.getFullYear()} weeks={weeks} selected={sel} onSelect={pick} direction={monthDir}
          attention={movedHint && { day: movedHint.day, text: 'Перенесли с ' + dayMonth(parse(movedHint.from)) + ' на ' + dayMonth(parse(movedHint.day)) }}
          onPrev={monthOffset > -6 ? () => page(-1) : undefined} onNext={monthOffset < 12 ? () => page(1) : undefined} />
        <motion.div className="wk-month-card__handle" style={{ touchAction: 'none' }}
          onPanEnd={(_, info) => { if (info.offset.y < -50 || info.velocity.y < -400) { haptic.tap(); closeMonth(); } }}>
          <CalendarHandle expanded onClick={closeMonth} />
        </motion.div>
      </motion.div>
      <div className="wk-month-layer__day">
        {moving ? moving.to && <div className="wk-day-dock wk-move-confirm">
          {moving.count > 0 && <p className="wk-move-warning">На этот день уже запланировано {countLabel(moving.count)}.</p>}
          {placeKey ? <Button block onClick={() => confirmPlaceDay(moving.to)}>Добавить на {moving.to === todayKey ? 'сегодня' : dayMonth(parse(moving.to))}</Button>
            : <Button block onClick={() => moveSessions(moving, moving.to)}>Перенести на {dayMonth(parse(moving.to))}</Button>}
        </div> : <div className="wk-month-layer__sessions"><DayDock dayKey={sel} variant={first?.status ?? 'free'}
          dateLabel={!first && sel < todayKey ? undefined : shortDate(selDate) + (sel === todayKey ? ' · сегодня' : '')}
          title={setup?.title ?? (sel < todayKey ? dayMonth(selDate) : 'Свободный день')}
          caption={setup?.caption ?? (cancelled ? 'Остальные занятия остаются в расписании' : sel < todayKey ? 'В этот день занятий не было.' : 'Можно добавить разовое занятие')}
          detail={!first && hasPlan && sel < todayKey ? <ScheduleDaysHint days={state.schedule.days} /> : undefined}
          onStart={singleCanStart ? () => startSession(app, single) : undefined}
          onResume={singleProgress ? () => app.resumeRun({ ...single.entry, sessionId: single.id }) : undefined}
          onMove={singleMissed ? () => app.manageSession(first) : undefined}
          setupLabel={setup?.label} onSetup={setup ? () => openAdd(sel) : undefined}>
          {first && <div className="wk-session-stack">
            <AnimatePresence initial={false}>{sessions.map(session => <WorkoutRow key={session.id} app={app} session={session} swipeScope="month" resume={false}
              action={session.status === 'planned' || multiple && (session.status === 'missed' || !session.entry?.leftUnfinished && resumeWorkout(session.entry))
                ? <MonthSessionActions app={app} session={session} compactPlayback={multiple} /> : undefined} />)}</AnimatePresence>
          </div>}
        </DayDock>
          {mayAdd && <Button size="medium" variant={first || sel > todayKey ? 'secondary' : 'primary'} block iconAfter="plus" onClick={() => openAdd(sel)}>
            {first ? 'Добавить ещё занятие' : 'Добавить занятие'}
          </Button>}
          <CancelledBlock app={app} day={sel} items={cancelledItems} />
        </div>}
      </div>
    </ElasticScroll>
  </motion.div>;
}

function MonthSessionActions({ app, session, compactPlayback }) {
  const resume = compactPlayback && !session.entry?.leftUnfinished && resumeWorkout(session.entry);
  const canStart = compactPlayback && session.status === 'planned' && session.day === app.todayKey;
  const canManage = session.status === 'planned' || session.status === 'missed';
  if (!(resume || canStart || canManage)) return null;
  return <div className="wk-session-actions">
    {(resume || canStart) && <IconButton icon={resume ? 'arrow-right' : 'play-filled'} size={40} corner="rounded"
      label={(resume ? 'Продолжить тренировку: ' : 'Начать тренировку: ') + plans[session.key].title}
      onClick={() => resume ? app.resumeRun({ ...session.entry, sessionId: session.id }) : startSession(app, session)} />}
    {canManage && <SessionMenu session={session} compact onClick={() => app.manageSession(session)} />}
  </div>;
}
