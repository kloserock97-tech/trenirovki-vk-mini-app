import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import bridge from '@vkontakte/vk-bridge';
import './workouts.css';
import './app.css';
import { Button, IconButton } from './components/Button';
import { Icon } from './components/Icon';
import { CalendarHandle, DayDock, ModeBanner, MonthCalendar, WeekStrip } from './components/Calendar';
import { ComplexCover, ComplexPickCard, DayCard, ExerciseRow, ListRow, NoticeCard, PlanReadyCard, PlanStartCard, ResumePanel, ScheduledCard, SessionRow, WeekSummary } from './components/Cards';
import { FeedbackCard, ResultCard } from './components/Feedback';
import { NextCard, PlayerHeader, PlayerMedia, PlayerNav, PlayerSkeleton, RepsCounter, TimerRing, TipRow, clock2 } from './components/Player';
import { Screen, ScreenHeader } from './components/Screen';
import welcomeArt from './assets/welcome.png';
import pickerBodyArt from './assets/schedule-body.png';
import pickerBalanceArt from './assets/schedule-balance.png';
import pickerShortArt from './assets/schedule-short.png';
import { ProfileScreen, LimitsScreen, LimitEditor, MeasurementsScreen, MeasurementsEditor, RemindersScreen, ReminderSettings, ReminderModeSheet } from './components/Account';
import { reminderMode, reminderItems, withScheduleUpdate } from './reminders';
import { PullToRefresh } from './components/PullToRefresh';
import { ElasticScroll } from './components/ElasticScroll';
import { nextWorkIndex, resumeWorkout, workoutCheckpoint } from './resume';
import { ActionRow, ChoiceChip, DateOption, OptionRow, ScheduleTip, SessionSummary, SettingRow, Sheet, SheetFooter, WeekdayToggle } from './components/Sheet';
import { addDays, buildMonth, buildWeek, dayStatus, iso, monthGenitive, monthNominative, parse,
  periodTitle, plannedOn, startOfWeek, weekday, weekdayFull, weekdayShort, weekdayTitle } from './calendar';
import { covers, focuses, plans, pluralize, stepsFor } from './data';
import { haptic, spring, swiped } from './motion';

const STORAGE = 'wk-state-v1';
export const emptyState = { schedule: null, history: [], oneOff: {}, cancelled: [], moved: {}, reminderUpdates: [], readReminders: [], focus: 'body', minutes: 20, saved: [], fresh: false, welcomed: false };
const REST = 20;
const scheduleChoices = ['body-20', 'balance-15', 'body-10', 'balance-10'].map(key => plans[key]);
const pickerArt = { 'body-20': pickerBodyArt, 'body-10': pickerShortArt, 'balance-15': pickerBalanceArt, 'balance-10': pickerBalanceArt };
const accountScreens = {
  profile: ProfileScreen, limits: LimitsScreen, 'edit-limit': LimitEditor, measurements: MeasurementsScreen,
  'edit-measurements': MeasurementsEditor, reminders: RemindersScreen, 'reminder-settings': ReminderSettings,
};

function useStoredState(initial, persist) {
  const [state, setState] = useState(() => {
    if (initial) return { ...emptyState, ...initial };
    if (!persist) return emptyState;
    try {
      const previous = JSON.parse(localStorage.getItem(STORAGE));
      return previous ? { ...emptyState, welcomed: true, ...previous } : emptyState;
    } catch { return emptyState; }
  });
  useEffect(() => { if (persist) try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch { /* storage full or blocked */ } }, [state, persist]);
  return [state, setState];
}

/** '2 × 8' → 8 раз · 2 подхода; '8 раз' → 8 раз. */
function repsFor(move) {
  const sets = move.dose.match(/^(\d+)\s*×\s*(\d+)/);
  if (sets) return { value: Number(sets[2]), label: move.label ?? (sets[1] === '1' ? 'Один подход' : sets[1] + ' подхода') + ' · в своём темпе' };
  const reps = move.dose.match(/^(\d+)\s*раз/);
  return { value: reps ? Number(reps[1]) : 0, label: move.label ?? 'В своём темпе' };
}

const daysLabel = days => days.length ? days.slice().sort().map(d => weekdayTitle[d]).join(', ') : 'Дни не выбраны';
const daysWords = days => {
  const names = days.slice().sort().map(d => weekdayFull[d]);
  return names.length > 1 ? names.slice(0, -1).join(', ') + ' и ' + names.at(-1) : names[0] ?? '';
};
const dayMonth = d => d.getDate() + ' ' + monthGenitive[d.getMonth()];
const shortDate = d => weekdayTitle[weekday(d)] + ', ' + dayMonth(d);
const capital = s => s[0].toUpperCase() + s.slice(1);
const perWeek = n => n + ' ' + pluralize(n, 'тренировка', 'тренировки', 'тренировок') + ' в неделю';
function relDay(d, today) {
  const diff = Math.round((parse(iso(d)) - parse(iso(today))) / 864e5);
  return diff === 0 ? 'Сегодня' : diff === 1 ? 'Завтра' : diff === -1 ? 'Вчера' : null;
}
const relDate = (d, today) => { const r = relDay(d, today); return r ? r + ' · ' + weekdayShort[weekday(d)] + ', ' + dayMonth(d) : shortDate(d); };
const weeksBetween = (a, b) => Math.round((startOfWeek(a) - startOfWeek(b)) / (7 * 864e5));

/** «Тренировки» mini app. All screens are assembled from the workouts design-system components. */
export function WorkoutsApp({ today: todayProp, initialState, initialScreen = 'home', initialSheet = null, initialRun, initialSelected = null, persist = true,
  wide = false, insets, mediaState, initialView = null, showWelcome = false }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (todayProp) return;
    const updateDate = () => setNow(previous => {
      const current = new Date();
      return iso(current) === iso(previous) ? previous : current;
    });
    const timer = setInterval(updateDate, 60_000);
    document.addEventListener('visibilitychange', updateDate);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', updateDate);
    };
  }, [todayProp]);
  const today = useMemo(() => todayProp ? (typeof todayProp === 'string' ? parse(todayProp) : todayProp) : now, [todayProp, now]);
  const todayKey = iso(today);
  const stored = persist && !initialState;
  const [state, setState] = useStoredState(initialState, stored);
  /** Pull-to-refresh: re-read saved progress and roll «today» over if the date changed while the app was open. */
  const refresh = useCallback(async () => {
    if (stored) try { const saved = JSON.parse(localStorage.getItem(STORAGE)); if (saved) setState({ ...emptyState, ...saved }); } catch { /* keep current */ }
    setNow(new Date());
  }, [stored, setState]);
  const [stack, setStack] = useState(() => {
    if (initialScreen === 'welcome' || (showWelcome && !state.welcomed)) return ['welcome'];
    return initialScreen === 'home' || initialScreen === 'month' ? ['home'] : ['home', initialScreen];
  });
  const [dir, setDir] = useState(0);
  const screen = stack.at(-1);
  const AccountScreen = accountScreens[screen];
  const [expanded, setExpanded] = useState(initialScreen === 'month');
  const [sheet, setSheet] = useState(initialSheet);
  const [toast, setToast] = useState(null);
  const [selected, setSelectedRaw] = useState(() => initialSelected ?? (initialScreen === 'month' ? todayKey : null));
  const [weekOffset, setWeekOffset] = useState(() => initialSelected ? weeksBetween(parse(initialSelected), today) : 0);
  const [weekDir, setWeekDir] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);
  const [monthDir, setMonthDir] = useState(0);
  const [moving, setMoving] = useState(null);
  const [movedHint, setMovedHint] = useState(null);
  useEffect(() => {
    if (!movedHint) return;
    const timeout = setTimeout(() => setMovedHint(null), 5000);
    return () => clearTimeout(timeout);
  }, [movedHint]);
  const [target, setTarget] = useState(null);
  const [view, setView] = useState(initialView);
  const [run, setRun] = useState(() => initialRun ? { step: 0, phase: 'work', elapsed: 0, completed: [], paused: false, loading: false, ...initialRun } : null);
  const draft = useRef(null);
  const pickerDraft = useRef(null);

  const go = useCallback(next => { setDir(1); setStack(s => [...s, next]); }, []);
  const back = useCallback(() => { setDir(-1); setStack(s => s.length > 1 ? s.slice(0, -1) : s); }, []);
  const home = useCallback(() => { setDir(-1); setStack(['home']); }, []);
  const notify = useCallback((text, action) => setToast({ id: Date.now(), text, action }), []);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(null), toast.action ? 4200 : 2600); return () => clearTimeout(t); }, [toast]);
  const setSelected = key => setSelectedRaw(key === todayKey ? null : key);

  const plan = plans[state.focus + '-' + state.minutes] ?? plans['body-20'];
  const week = buildWeek(state, today, weekOffset);
  const thisWeek = buildWeek(state, today, 0);
  const todayPlan = plannedOn(state, today);
  const todayStatus = dayStatus(state, today, today);
  const upcoming = Array.from({ length: 13 }, (_, i) => addDays(today, i + 1)).filter(d => plannedOn(state, d)).slice(0, 2);
  const weekPlanned = thisWeek.filter(d => d.plan || d.status !== 'rest').length;
  const weekDone = thisWeek.filter(d => d.status === 'done').length;

  const style = {};
  for (const edge of ['top', 'bottom']) if (Number.isFinite(insets?.[edge])) style['--wk-safe-' + edge] = insets[edge] + 'px';

  function openComplex(key, day) { setView({ key, day }); setSheet(null); setExpanded(false); go('complex'); }
  function startRun(key = plan.key, day = todayKey, checkpoint = null) {
    const runDay = day && day <= todayKey ? day : todayKey;
    setRun({ key, step: 0, phase: 'work', left: null, reps: null, elapsed: 0, completed: [], day: runDay, paused: false, loading: true, ...checkpoint });
    setState(s => ({ ...s, fresh: false }));
    setSheet(null); setExpanded(false);
    go('player');
  }
  function resumeRun(entry) {
    const checkpoint = resumeWorkout(entry);
    if (checkpoint) startRun(entry.key, entry.day, checkpoint);
  }
  function returnToComplex(key, day) {
    setView({ key, day });
    setDir(-1);
    setStack(s => s.at(-2) === 'complex' ? s.slice(0, -1) : [...s.slice(0, -1), 'complex']);
  }
  function finishRun(r) {
    const p = plans[r.key];
    setState(s => ({ ...s, fresh: false, history: [{ day: r.day, key: r.key, completed: r.completed.length, total: p.moves.length, checkpoint: workoutCheckpoint(r) },
      ...s.history.filter(h => h.day !== r.day)] }));
    setRun({ ...r, finished: true, paused: true });
    setSheet(null);
    setDir(1); setStack(['home', 'result']);
  }
  function openMonth() { setMovedHint(null); if (!selected) setSelectedRaw(todayKey); setMonthDir(0); setMonthOffset(selected ? (parse(selected).getFullYear() - today.getFullYear()) * 12 + parse(selected).getMonth() - today.getMonth() : 0); setExpanded(true); }
  function closeMonth() {
    setExpanded(false); setMoving(null); setMovedHint(null);
    const key = selected === todayKey ? null : selected;
    setSelectedRaw(key);
    const offset = key ? weeksBetween(parse(key), today) : 0;
    setWeekDir(Math.sign(offset - weekOffset)); setWeekOffset(offset);
  }
  function showCalendarDay(key, move = null) {
    const date = parse(key);
    setDir(0);
    setStack(['home']);
    setSelectedRaw(key);
    setMovedHint(move ? { day: key, from: move.from } : null);
    setMonthDir(0);
    setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    setExpanded(true);
  }
  function cancelSession(key) {
    const before = state;
    setState(s => {
      const next = s.oneOff[key] ? { ...s, oneOff: Object.fromEntries(Object.entries(s.oneOff).filter(([k]) => k !== key)) }
        : { ...s, cancelled: [...s.cancelled, key] };
      return withScheduleUpdate(next, 'cancelled', key, null, todayKey);
    });
    setSheet(null); haptic.warning();
    notify('Занятие ' + dayMonth(parse(key)) + ' отменено', { label: 'Вернуть', run: () => setState(before) });
  }
  function moveSession(from, to) {
    const before = state;
    setState(s => {
      if (s.oneOff[from]) {
        const oneOff = { ...s.oneOff, [to]: s.oneOff[from] };
        delete oneOff[from];
        return withScheduleUpdate({ ...s, oneOff }, 'moved', from, to, todayKey);
      }
      const origin = Object.entries(s.moved).find(([, v]) => v === from)?.[0] ?? from;
      return withScheduleUpdate({ ...s, moved: { ...s.moved, [origin]: to } }, 'moved', from, to, todayKey);
    });
    haptic.success();
    notify('Перенесли на ' + shortDate(parse(to)).toLowerCase(), { label: 'Вернуть', run: () => setState(before) });
  }
  function addOneOff(key) {
    setState(s => ({ ...s, oneOff: { ...s.oneOff, [key]: plan.key }, cancelled: s.cancelled.filter(c => c !== key) }));
    haptic.success(); notify('Занятие добавлено на ' + dayMonth(parse(key)));
  }
  function toggleSaved(key) {
    const on = state.saved.includes(key);
    setState(s => ({ ...s, saved: on ? s.saved.filter(k => k !== key) : [...s.saved, key] }));
    notify(on ? 'Убрали из сохранённых' : 'Сохранили — комплекс будет в подборках');
  }

  const reminders = reminderItems(state, today);
  function readReminder(id) {
    setState(s => s.readReminders.includes(id) ? s : { ...s, readReminders: [...s.readReminders.slice(-59), id] });
  }

  const app = { state, setState, today, todayKey, plan, week, thisWeek, todayPlan, todayStatus, upcoming, weekPlanned, weekDone, go, back, home, sheet, setSheet, notify,
    selected, setSelected, weekOffset, setWeekOffset, weekDir, setWeekDir, monthOffset, setMonthOffset, monthDir, setMonthDir, moving, setMoving,
    target, setTarget, view, setView, run, setRun, startRun, resumeRun, finishRun, openComplex, returnToComplex, openMonth, closeMonth, cancelSession, moveSession, addOneOff, toggleSaved,
    mediaState, screen, expanded, draft, pickerDraft, dir, refresh, reminders, readReminder, showCalendarDay, movedHint, setMovedHint };

  return <MotionConfig reducedMotion="user">
    <div className="wk-root wk-app" data-wide={wide || undefined} style={style}>
      <div className="wk-app__frame">
        <AnimatePresence initial={false} custom={dir}>
          {screen === 'home' && <Home key="home" app={app} />}
          {screen === 'welcome' && <Welcome key="welcome" app={app} />}
          {screen === 'schedule-picker' && <SchedulePicker key="schedule-picker" app={app} />}
          {screen === 'complex' && <Complex key="complex" app={app} />}
          {screen === 'player' && run && <Player key="player" app={app} />}
          {screen === 'result' && run && <Result key="result" app={app} />}
          {AccountScreen && <AccountScreen key={screen} app={app} />}
        </AnimatePresence>
        <AnimatePresence>{expanded && screen === 'home' && <MonthLayer key="month" app={app} />}</AnimatePresence>
        <AnimatePresence>
          {sheet === 'schedule' && <ScheduleSheet key="schedule" app={app} />}
          {sheet === 'reminder-mode' && <ReminderModeSheet key="reminder-mode" app={app} />}
          {sheet === 'pick' && <PickSheet key="pick" app={app} />}
          {sheet === 'manage' && <ManageSheet key="manage" app={app} />}
          {sheet === 'move' && <MoveSheet key="move" app={app} />}
          {sheet === 'pause' && run && <PauseSheet key="pause" app={app} />}
          {sheet?.startsWith?.('technique:') && <TechniqueSheet key={sheet} app={app} id={sheet.split(':')[1]} />}
        </AnimatePresence>
        <AnimatePresence>{toast && <Toast key={toast.id} toast={toast} onClose={() => setToast(null)} />}</AnimatePresence>
      </div>
    </div>
  </MotionConfig>;
}


function Welcome({ app }) {
  const start = () => {
    app.setState(current => ({ ...current, welcomed: true }));
    app.go('home');
  };
  return <Screen app={app} className="wk-screen--welcome">
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-welcome__content">
      <div className="wk-welcome__intro">
        <h1>Тренировки дома</h1>
        <p className="wk-secondary">Выберите удобные дни недели или начните с разовой тренировки.</p>
        <ul className="wk-welcome__benefits"><li>10–20 минут</li><li>Без инвентаря</li><li>Дома</li></ul>
      </div>
      <img className="wk-welcome__image" src={welcomeArt} alt="" />
    </ElasticScroll>
    <div className="wk-sticky-cta wk-sticky-cta--plain"><Button block onClick={start}>К тренировкам</Button></div>
  </Screen>;
}

function Toast({ toast, onClose }) {
  return <motion.div className="wk-toast" role="status" initial={{ y: 80, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }}
    exit={{ y: 80, opacity: 0 }} transition={spring} drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0.1, bottom: 0.8 }}
    onDragEnd={(_, info) => { if (info.offset.y > 30 || info.velocity.y > 300) onClose(); }}>
    <span>{toast.text}</span>
    {toast.action && <button type="button" onClick={() => { haptic.tap(); toast.action.run(); onClose(); }}>{toast.action.label}</button>}
  </motion.div>;
}

function TopBar({ app }) {
  return <div className="wk-topbar">
    <span className="wk-topbar__side">
      <IconButton icon="profile" label="Профиль" variant="plain" onClick={() => app.go('profile')} />
      <IconButton icon="profile-bell" label="Напоминания" variant="plain" onClick={() => app.go('reminders')}
        data-unread={app.reminders.some(item => item.unread) || undefined} />
    </span>
    <h1>Тренировки</h1>
    <span className="wk-topbar__side" />
  </div>;
}

/** Home: one white panel for the header and the week; tapping a day keeps you here and shows that day. */
function Home({ app }) {
  const { state, today, todayKey, week, weekOffset, setWeekOffset, weekDir, setWeekDir, selected, setSelected, openMonth } = app;
  const hasPlan = Boolean(state.schedule?.days?.length);
  const sel = selected ?? todayKey;
  const showToday = Boolean(selected) || weekOffset !== 0;
  return <Screen app={app} className="wk-screen--home">
    <div className="wk-home__head">
      <TopBar app={app} />
      <WeekStrip period={periodTitle(week.map(d => d.date))} days={week} selected={sel} direction={weekDir} expanded={app.expanded}
        onSelect={day => setSelected(day.key)} onExpand={openMonth}
        onPage={d => { setWeekDir(d); setWeekOffset(o => o + d); }}
        showToday={showToday} onToday={() => { setWeekDir(-Math.sign(weekOffset)); setWeekOffset(0); setSelected(todayKey); }} />
    </div>
    <PullToRefresh className="wk-home__scroll" onRefresh={app.refresh}>
      <div className="wk-screen__content">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={sel === todayKey ? 'today' : sel} className="wk-home__day" initial={{ opacity: 0, x: weekDir >= 0 ? 24 : -24 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98 }} transition={spring}>
            {sel !== todayKey ? <SelectedDay app={app} date={parse(sel)} hasPlan={hasPlan} />
              : hasPlan ? <TodayWithPlan app={app} /> : <TodayWithoutPlan app={app} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </PullToRefresh>
  </Screen>;
}

function TodayWithoutPlan({ app }) {
  const { go, setSheet, setView, plan, state, todayKey, resumeRun } = app;
  const entry = state.history.find(item => item.day === todayKey);
  return <>
    {resumeWorkout(entry) && <div className="wk-session-progress">
      <div className="wk-card wk-done-today">
        <span className="wk-status-icon" data-status="partial">–</span>
        <div><strong>Выполнено частично</strong><span className="wk-caption">{plans[entry.key].title}</span></div>
      </div>
      <ResumePanel onResume={() => resumeRun(entry)} />
    </div>}
    <PlanStartCard image={covers.body} title="Начните с трёх тренировок в неделю" description="20 минут дома, без инвентаря"
      onSetup={() => setSheet('schedule')} onOneOff={() => { setView({ key: plan.key, day: null }); go('complex'); }} />
    <div className="wk-card wk-group">
      <ListRow icon="list" title="Подборки тренировок" caption="По времени и типу занятия" onClick={() => setSheet('pick')} />
      <ListRow icon="profile-bell" title="Напоминания" caption={reminderMode(state).label} onClick={() => go('reminders')} />
    </div>
  </>;
}

function UpcomingSection({ app }) {
  const { state, upcoming, setSelected, setWeekDir, setWeekOffset, weekOffset, today } = app;
  if (!upcoming.length) return null;
  const d = upcoming[0];
  return <section className="wk-section">
    <div className="wk-section__head"><h2>Ближайшее занятие</h2></div>
    <div className="wk-card wk-group">
      <ListRow icon="calendar" title={capital(weekdayFull[weekday(d)]) + ', ' + dayMonth(d)} caption={plans[plannedOn(state, d)].title + ' · ' + plans[plannedOn(state, d)].minutes + ' мин'}
        onClick={() => { const o = weeksBetween(d, today); setWeekDir(Math.sign(o - weekOffset) || 1); setWeekOffset(o); setSelected(iso(d)); }} />
    </div>
  </section>;
}

function TodayWithPlan({ app }) {
  const { state, today, todayKey, todayPlan, todayStatus, upcoming, weekPlanned, weekDone, setSheet, setTarget, startRun, openComplex, go, resumeRun } = app;
  const p = todayPlan && plans[todayPlan];
  const entry = state.history.find(item => item.day === todayKey);
  if (state.fresh) {
    const first = todayPlan ? today : upcoming[0];
    const fp = first && plans[plannedOn(state, first)];
    return <>
      <div className="wk-session-progress">
        <PlanReadyCard days={state.schedule.days} perWeek={perWeek(state.schedule.days.length)} onEdit={() => setSheet('schedule')}
          session={fp && { image: fp.thumb, overline: relDate(first, today), title: fp.title, caption: fp.meta }}
          onOpen={fp ? () => openComplex(fp.key, iso(first)) : undefined}
          reminder={reminderMode(state).id === 'off' ? 'Напоминания выключены' : reminderMode(state).label}
          onStart={todayPlan && todayStatus === 'planned' ? () => startRun(todayPlan) : undefined} />
        {resumeWorkout(entry) && <ResumePanel onResume={() => resumeRun(entry)} />}
      </div>
      {state.limits !== '' && <NoticeCard title={state.limits ? 'У вас указаны физические ограничения' : 'Уточните физические ограничения'}
        action={state.limits ? 'Посмотреть ограничения' : 'Уточнить ограничения'} onAction={() => go('limits')}>
        {state.limits ? 'Сверьте список упражнений с вашими ограничениями перед началом.' : 'Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом.'}
      </NoticeCard>}
    </>;
  }
  return <>
    <WeekSummary done={weekDone} total={weekPlanned || 1} kind={p?.focus}
      caption={p && todayStatus === 'planned' ? (weekDone ? 'Следующее' : 'Первое') + ` — сегодня, ${p.minutes} минут` : upcoming[0] ? 'Следующее — ' + shortDate(upcoming[0]).toLowerCase() : 'На этой неделе всё'} />
    <section className="wk-section">
      <div className="wk-section__head"><h2>Сегодня</h2><button type="button" className="wk-link" onClick={() => setSheet('schedule')}>Изменить план</button></div>
      {p && todayStatus === 'planned' && <ScheduledCard image={p.cover} title={p.title} caption={p.meta}
        onOpen={() => openComplex(p.key, todayKey)} onMore={() => { setTarget(todayKey); setSheet('manage'); }} />}
      {(todayStatus === 'done' || todayStatus === 'partial') && <div className="wk-session-progress">
        <div className="wk-card wk-done-today">
          <span className="wk-status-icon" data-status={todayStatus}><span>{todayStatus === 'done' ? '✓' : '–'}</span></span>
          <div><strong>{todayStatus === 'done' ? 'Тренировка выполнена' : 'Выполнено частично'}</strong>
            <span className="wk-caption">{todayStatus === 'partial' ? entry.completed + ' из ' + entry.total + ' упражнений' : 'Следующее — ' + (upcoming[0] ? shortDate(upcoming[0]).toLowerCase() : 'по плану')}</span></div>
        </div>
        {resumeWorkout(entry) && <ResumePanel onResume={() => resumeRun(entry)} />}
      </div>}
      {todayStatus === 'rest' && <DayCard title="Сегодня без тренировки" tag={dayMonth(today) + ' · день отдыха'} caption={'Обычные дни занятий · ' + daysWords(state.schedule.days)}>
        <Button variant="secondary" block onClick={() => app.addOneOff(todayKey)}>Добавить занятие</Button>
      </DayCard>}
    </section>
    <UpcomingSection app={app} />
    <div className="wk-card wk-group">
      <ListRow icon="list" title="Подборки тренировок" caption="По времени и типу занятия" onClick={() => setSheet('pick')} />
      <ListRow icon="calendar" title="Расписание" caption={daysLabel(state.schedule.days) + ' · ' + plans[state.schedule.key].title} onClick={() => setSheet('schedule')} />
    </div>
  </>;
}

/** Content for a day picked in the week strip (3.13 free day, planned, done, missed). */
function SelectedDay({ app, date, hasPlan }) {
  const { state, today, todayKey, todayPlan, todayStatus, setSheet, setTarget, setSelected, startRun, resumeRun, openComplex, addOneOff } = app;
  const key = iso(date);
  const status = dayStatus(state, date, today);
  const entry = state.history.find(h => h.day === key);
  const p = plans[entry?.key ?? plannedOn(state, date)];
  const past = key < todayKey;
  const backToToday = todayPlan && todayStatus === 'planned' && <>
    <hr className="wk-divider" />
    <ListRow icon="calendar" title="Тренировка сегодня" caption={plans[todayPlan].title + ' · ' + plans[todayPlan].minutes + ' мин'} onClick={() => setSelected(todayKey)} />
  </>;
  let card;
  if (status === 'rest') {
    card = <DayCard title={dayMonth(date)} onEdit={() => setSheet('schedule')} tag={dayMonth(date) + ' · без тренировки'}
      caption={hasPlan ? 'Обычные дни занятий · ' + daysWords(state.schedule.days) : 'Расписание ещё не составлено'}>
      {!past && <Button variant="secondary" block onClick={() => addOneOff(key)}>Добавить занятие</Button>}
      {backToToday}
    </DayCard>;
  } else {
    const tag = status === 'planned' ? weekdayFull[weekday(date)] + ' · по плану' : status === 'done' ? 'Выполнено · ' + entry.completed + ' из ' + entry.total
      : status === 'partial' ? 'Частично · ' + entry.completed + ' из ' + entry.total : 'Пропущено';
    card = <DayCard title={dayMonth(date)} onEdit={() => setSheet('schedule')} tag={tag}>
      {p && <SessionRow image={p.thumb} overline={relDate(date, today)} title={p.title} caption={p.meta} onClick={() => openComplex(p.key, key)} />}
      {status === 'planned' && <div className="wk-pair">
        <Button variant="secondary" onClick={() => { setTarget(key); setSheet('move'); }}>Перенести</Button>
        <Button variant="secondary" onClick={() => app.cancelSession(key)}>Отменить</Button>
      </div>}
      {status === 'missed' && <div className="wk-pair">
        <Button variant="secondary" onClick={() => { setTarget(key); setSheet('move'); }}>Перенести</Button>
        <Button onClick={() => startRun(p.key, key)}>Сделать сейчас</Button>
      </div>}
      {(status === 'done' || status === 'partial') && p && <Button variant="secondary" block onClick={() => openComplex(p.key, key)}>Открыть комплекс</Button>}
      {backToToday}
    </DayCard>;
  }
  return <><div className="wk-session-progress">{card}
    {resumeWorkout(entry) && <ResumePanel onResume={() => resumeRun(entry)} />}
  </div>{hasPlan && <UpcomingSection app={app} />}</>;
}

/** Month opens over Home (1.9): the card drops from the week panel, the day dock rises from the bottom. Pull the bottom handle up to close. */
function MonthLayer({ app }) {
  const { state, setState, today, todayKey, plan, setSheet, notify, selected, setSelected, monthOffset, setMonthOffset, monthDir, setMonthDir,
    moving, setMoving, startRun, resumeRun, openComplex, closeMonth, setTarget, moveSession, addOneOff, movedHint, setMovedHint } = app;
  const sel = selected ?? todayKey;
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const weeks = buildMonth(state, today, base.getFullYear(), base.getMonth());
  const selDate = parse(sel);
  const status = dayStatus(state, selDate, today);
  const entry = state.history.find(item => item.day === sel);
  const p = plans[entry?.key ?? plannedOn(state, selDate)];
  const variant = status === 'rest' ? 'free' : status;
  const page = d => { setMovedHint(null); setMonthDir(d); setMonthOffset(o => o + d); };
  function pick(day) {
    setMovedHint(null);
    if (moving) {
      if (plannedOn(state, day.date) || day.key < todayKey) { haptic.warning(); notify('На этот день перенести нельзя'); return; }
      moveSession(moving, day.key); setMoving(null); setSelected(day.key); return;
    }
    setSelected(day.key);
  }
  return <motion.div className="wk-month-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
    <div className="wk-month-layer__backdrop" onClick={closeMonth} aria-hidden="true" />
    <motion.div className="wk-month-bar" initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={spring}>
      <IconButton icon="close" label="Свернуть календарь" variant="surface" onClick={closeMonth} />
      <Button size="medium" variant="secondary" className="wk-on-surface" onClick={() => { setMovedHint(null); setMonthDir(-Math.sign(monthOffset)); setMonthOffset(0); setSelected(todayKey); }}>Сегодня</Button>
    </motion.div>
    <AnimatePresence>{moving && <ModeBanner key="banner" onCancel={() => setMoving(null)}>Выберите новый день для занятия {dayMonth(parse(moving))}</ModeBanner>}</AnimatePresence>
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
    <ElasticScroll className="wk-month-layer__day" contentClassName="wk-month-layer__dock"><AnimatePresence mode="wait">{!moving && <DayDock key="dock" dayKey={sel} variant={variant}
      dateLabel={shortDate(selDate) + (sel === todayKey ? ' · сегодня' : '')}
      title={p ? p.title : 'Свободный день'}
      caption={p ? (status === 'missed' ? 'Пропущено · ' : status === 'done' ? 'Выполнено · ' : status === 'partial' ? 'Частично · ' : '') + p.meta : 'Можно добавить разовое занятие'}
      image={p?.cover} onOpen={p ? () => openComplex(p.key, sel) : undefined}
      onStart={sel === todayKey || status === 'missed' ? () => startRun(p?.key ?? plan.key, sel) : undefined}
      onResume={resumeWorkout(entry) ? () => resumeRun(entry) : undefined}
      onMove={() => { setTarget(sel); setSheet('move'); }} onCancel={() => app.cancelSession(sel)}
      onAdd={sel >= todayKey ? () => addOneOff(sel) : undefined} />}</AnimatePresence></ElasticScroll>
  </motion.div>;
}

/** Complex page (2.1): illustration hero with parallax, exercises on a white sheet, sticky start. */
function Complex({ app }) {
  const { state, today, plan, back, setSheet, startRun, view, toggleSaved, notify, go } = app;
  const p = plans[view?.key] ?? plan;
  const day = view?.day ? parse(view.day) : null;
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
      <ComplexCover image={p.cover} title={p.title} onBack={back} onShare={share} liked={state.saved.includes(p.key)} onLike={() => toggleSaved(p.key)}
        overline={day ? relDate(day, today) : 'Разовое занятие'} imageStyle={{ y: imageY, scale: imageScale }}
        tags={[{ icon: 'clock', label: p.minutes + ' мин' }, { label: p.moves.length + ' ' + pluralize(p.moves.length, 'упражнение', 'упражнения', 'упражнений') }, { label: 'Без инвентаря' }]} />
      <section className="wk-complex__sheet">
        {state.limits && <NoticeCard title="У вас указаны физические ограничения" action="Посмотреть ограничения" onAction={() => go('limits')}>
          Сверьте список упражнений с вашими ограничениями перед началом.
        </NoticeCard>}
        <div className="wk-complex__head"><h2>Упражнения</h2><span className="wk-caption">{p.moves.length} · {p.minutes} мин</span></div>
        {p.moves.map((m, i) => <ExerciseRow key={m.id} index={i} image={m.poster} title={m.name} dose={m.dose + ' · ~' + m.estimate + ' мин'}
          onClick={() => setSheet('technique:' + m.id)} />)}
      </section>
    </ElasticScroll>
    <div className="wk-sticky-cta"><Button block onClick={() => startRun(p.key, view?.day ?? undefined)}>Начать тренировку</Button></div>
  </Screen>;
}

/** Player (2.2 reps, 2.7 timer, 2.3 rest). Swipe the picture left/right to change exercise, tap it to pause. */
function Player({ app }) {
  const { run, setRun, finishRun, setSheet, sheet, mediaState, plan: fallback, returnToComplex } = app;
  const [previewState, setPreviewState] = useState(mediaState);
  const [failedPoster, setFailedPoster] = useState(null);
  const p = plans[run.key] ?? fallback;
  const steps = useMemo(() => stepsFor(p), [p]);
  const step = steps[Math.min(run.step, steps.length - 1)];
  const nextIndex = nextWorkIndex(steps, run.completed, run.step);
  const nextStep = steps[nextIndex];
  const { move } = step;
  const resting = run.phase === 'rest';
  const shown = resting ? nextStep ?? step : step;
  const timed = Boolean(shown.move.seconds);
  const reps = run.reps ?? repsFor(move).value;
  const left = run.left ?? (resting ? REST : move.seconds ?? 0);
  const media = previewState ?? (run.loading ? 'loading' : failedPoster === shown.move.poster ? 'error' : 'ready');
  const halted = run.paused || Boolean(sheet) || media !== 'ready';
  const retry = () => {
    setPreviewState(undefined);
    setFailedPoster(null);
    setRun(current => ({ ...current, loading: true }));
  };
  const closeUnavailable = () => returnToComplex(p.key, run.day);
  const dragged = useRef(false);

  useEffect(() => { if (!run.loading) return undefined; const t = setTimeout(() => setRun(r => ({ ...r, loading: false })), 600); return () => clearTimeout(t); }, [run.loading, setRun]);
  useEffect(() => {
    if (halted || run.finished) return undefined;
    const t = setTimeout(() => setRun(r => tick(r, steps)), 1000);
    return () => clearTimeout(t);
  }, [run, halted, steps, setRun]);
  useEffect(() => { if (run.done && !run.finished) finishRun({ ...run, done: undefined }); }, [run, finishRun]);

  const go = to => { haptic.select(); setRun(r => jump(r, steps, to)); };
  const complete = () => { haptic.success(); setRun(r => advance(r, steps, true)); };
  const skip = () => setRun(r => advance(r, steps, false));
  const startNow = () => { haptic.tap(); setRun(r => ({ ...r, phase: 'work', step: nextIndex, left: null, reps: null })); };

  const estimate = list => list.reduce((sum, m) => sum + m.estimate, 0);
  const share = estimate(p.moves.slice(step.index + (resting ? 1 : 0))) / estimate(p.moves);
  const remaining = Math.max(1, Math.round(Math.min(p.minutes - run.elapsed / 60, p.minutes * share)));
  const lastMove = !nextStep || nextStep.move.id === move.id && step.index === p.moves.length - 1;
  const planSubtitle = p.moves.length + ' ' + pluralize(p.moves.length, 'упражнение', 'упражнения', 'упражнений') + ' · ' + p.minutes + ' мин';
  const subtitle = clock2(run.elapsed) + ' · ' + (lastMove && !resting ? 'почти готово' : 'осталось ~' + remaining + ' мин');
  const segment = resting ? (nextStep?.index ?? step.index) : step.index;
  const value = resting ? 0 : timed ? (step.sideIndex + 1 - left / move.seconds) / step.sides : run.completed.includes(move.id) ? 1 : 0.35;
  const upcoming = nextStep;
  const nextLabel = upcoming && upcoming.move.id === shown.move.id ? 'Затем' : 'Далее';

  return <Screen app={app} className={'wk-screen--player' + (media === 'ready' ? '' : ' wk-screen--player-unavailable')}>
    {media === 'ready' && <div className="wk-player__artwork">
      <PlayerMedia image={shown.move.poster} playing={!halted} alt={shown.move.name} onError={() => setFailedPoster(shown.move.poster)} />
    </div>}
    <PlayerHeader title={media !== 'ready' ? p.title : resting ? 'Отдых' : `Упражнение ${step.index + 1} из ${p.moves.length}`}
      subtitle={media !== 'ready' ? planSubtitle : subtitle}
      total={p.moves.length} current={segment} value={value} onClose={media === 'ready' ? () => setSheet('pause') : closeUnavailable}
      onMore={media === 'ready' ? () => setSheet('pause') : undefined} closeLabel={media !== 'ready' ? 'Закрыть' : undefined} />
    <ElasticScroll className="wk-player__scroll wk-screen__scroll" contentClassName="wk-player__scroll-content" data-loading={media === 'loading' || undefined}>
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
        {media === 'loading' ? <PlayerSkeleton /> : media === 'error'
          ? <section className="wk-player__sheet wk-player__error-details"><h2 className="wk-player__name">{p.title}</h2><p className="wk-secondary-sm">{planSubtitle}</p></section>
          : <section className="wk-player__sheet">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={run.step + run.phase} className="wk-player__body" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.18 }}>
              {resting ? <>
                <span className="wk-caption">Следующее упражнение · {shown.move.dose}</span>
                <h2 className="wk-player__name">{shown.move.name}</h2>
                <div className="wk-player__timer">
                  <TimerRing seconds={left} total={run.restTotal ?? REST} caption="отдых" />
                  <div className="wk-player__aside"><p className="wk-secondary-sm">Восстановите дыхание.{shown.move.prep ? ' ' + shown.move.prep : ''}</p>
                    <Button size="small" variant="secondary" icon="plus" className="wk-on-light" onClick={() => setRun(r => ({ ...r, left: (r.left ?? REST) + 10, restTotal: (r.restTotal ?? REST) + 10 }))}>10 сек</Button></div>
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
    {media === 'error' && <div className="wk-player__footer wk-player__error-actions">
      <Button block onClick={retry}>Повторить</Button>
      <Button block variant="secondary" onClick={closeUnavailable}>Вернуться к комплексу</Button>
    </div>}
    {media === 'ready' && <div className="wk-player__footer">
      <PlayerNav action={resting ? 'Начать сейчас' : timed ? (run.paused ? 'Продолжить' : 'Пауза') : lastMove && !nextStep ? 'Завершить' : 'Готово'}
        variant={!resting && timed && !run.paused ? 'dark' : 'primary'}
        onAction={resting ? startNow : timed ? () => setRun(r => ({ ...r, paused: !r.paused })) : complete}
        onPrev={run.step > 0 || resting ? () => go(resting ? run.step : run.step - 1) : undefined}
        onNext={resting ? startNow : nextStep ? () => go(nextIndex) : skip} />
    </div>}
  </Screen>;
}

/** One second of the player clock. Timed steps complete themselves; rest flows into the next exercise. */
function tick(r, steps) {
  const next = { ...r, elapsed: r.elapsed + 1 };
  const step = steps[r.step];
  if (r.phase === 'rest') {
    const left = (r.left ?? REST) - 1;
    if (left === 3) haptic.tap();
    return left <= 0 ? { ...next, phase: 'work', step: nextWorkIndex(steps, r.completed, r.step), left: null, reps: null, restTotal: null } : { ...next, left };
  }
  if (step.move.seconds) {
    const left = (r.left ?? step.move.seconds) - 1;
    if (left <= 0) { haptic.success(); return advance(next, steps, true); }
    return { ...next, left };
  }
  return next;
}
function advance(r, steps, done) {
  const step = steps[r.step];
  const lastSide = step.sideIndex === step.sides - 1;
  const completed = done && lastSide ? [...new Set([...r.completed, step.move.id])] : r.completed;
  const nextIndex = nextWorkIndex(steps, completed, r.step);
  const next = steps[nextIndex];
  if (!next) return { ...r, completed, done: true };
  if (next.move.id === step.move.id) return { ...r, completed, step: nextIndex, phase: 'work', left: null, reps: null };
  return { ...r, completed, phase: 'rest', left: REST, restTotal: REST, reps: null };
}
function jump(r, steps, to) {
  const step = Math.max(0, Math.min(steps.length - 1, to));
  return { ...r, step, phase: 'work', left: null, reps: null, paused: false };
}

/** Result (2.8 / 2.8.1 / 2.15 / 2.14). Choosing «Тяжело» focuses on the details; other answers are saved at once. */
function Result({ app }) {
  const { state, setState, home, run, resumeRun, toggleSaved, thisWeek, weekPlanned } = app;
  const p = plans[run.key];
  const [load, setLoad] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [sent, setSent] = useState(false);
  const total = p.moves.length, done = run.completed.length;
  const checkpoint = workoutCheckpoint(run);
  const entry = { day: run.day, key: run.key, completed: done, total, checkpoint };
  const status = done === total ? 'done' : checkpoint ? 'partial' : 'none';
  const date = parse(run.day);
  const fullWeek = thisWeek.filter(d => d.status === 'done').length;
  const metrics = status === 'done'
    ? [{ value: p.minutes, label: 'минут' }, { value: done + '/' + total, label: 'упражнений' }, { value: fullWeek + ' из ' + (weekPlanned || 1), label: 'за неделю' }]
    : [{ value: done + '/' + total, label: 'упражнений' }, { value: Math.round(done / total * 100) + '%', label: 'комплекса' }, { value: fullWeek + ' из ' + (weekPlanned || 1), label: 'за неделю' }];
  const focus = load === 'hard' && !sent;
  const submit = (value = load, list = reasons) => {
    setSent(true); haptic.success();
    setState(s => ({ ...s, history: s.history.map(h => h.day === run.day ? { ...h, load: value, reasons: list } : h) }));
  };
  const choose = value => { setLoad(value); if (value !== 'hard') setTimeout(() => submit(value, []), 450); };
  const saveButton = <Button block variant="tertiary" onClick={() => toggleSaved(p.key)}>
    {state.saved.includes(p.key) ? 'Сохранено для следующего раза' : 'Сохранить для следующего раза'}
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
        {status !== 'none' && <FeedbackCard state={sent ? 'thanks' : load === 'hard' ? 'details' : 'question'} load={load} onLoad={choose}
          reasons={reasons} onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} />}
      </div>
      {!focus && status !== 'done' && <div className="wk-result__incomplete-actions">{saveButton}</div>}
    </ElasticScroll>
    {(status === 'done' || focus) && <div className="wk-sticky-cta wk-sticky-cta--plain">
      {!focus && saveButton}
      {focus ? <Button block onClick={() => submit()}>Готово</Button> : <Button block onClick={home}>К тренировкам</Button>}
    </div>}
  </Screen>;
}

function ScheduleSheet({ app }) {
  const { state, setState, today, setSheet, notify, draft, pickerDraft, go, setSelected, setWeekOffset, todayKey } = app;
  const plan = plans[draft.current?.planKey ?? state.schedule?.key] ?? app.plan;
  const [days, setDays] = useState(draft.current?.days ?? state.schedule?.days ?? [weekday(today)]);
  const [touched, setTouched] = useState(Boolean(state.schedule || draft.current));
  const toggle = d => { setTouched(true); setDays(ds => ds.includes(d) ? ds.filter(x => x !== d) : [...ds, d]); };
  const close = () => { draft.current = null; setSheet(null); };
  const save = () => {
    setState(s => ({ ...s, schedule: { days: days.slice().sort(), key: plan.key }, focus: plan.focus, minutes: plan.minutes, fresh: true }));
    draft.current = null; setSheet(null); setSelected(todayKey); setWeekOffset(0); haptic.success();
    notify('Расписание сохранено: ' + daysLabel(days));
  };
  return <Sheet title="Расписание" onClose={close}
    footer={<SheetFooter primary="Сохранить расписание" onPrimary={save} disabled={!days.length} />}>
    <div className="wk-sheet-section">
      <h3>В какие дни занимаемся?</h3>
      <p className="wk-secondary-sm">Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними.</p>
    </div>
    <div className="wk-weekday-block">
      <div className="wk-weekdays" role="group" aria-label="Дни недели">
        {weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => toggle(i)} />)}
      </div>
      <ScheduleTip active={!touched && days.length === 1} column={weekday(today)} />
      {touched && <p className="wk-caption wk-weekday-note" aria-live="polite">{days.length ? days.length + ' ' + pluralize(days.length, 'день', 'дня', 'дней') + ' в неделю' : 'Выберите хотя бы один день'}</p>}
    </div>
    <div>
      <SettingRow label="Комплекс" value={plan.title + ' · ' + plan.minutes + ' мин'} image={plan.cover} onClick={() => {
        draft.current = { days, planKey: plan.key };
        pickerDraft.current = null;
        setSheet(null);
        go('schedule-picker');
      }} />
      <SettingRow label="Напоминания" value={reminderMode(state).id === 'off' ? 'Выключены' : reminderMode(state).id === 'before' ? 'Вечером накануне' : 'Утром в день занятия'}
        icon="profile-bell" trailing="toggle" checked={reminderMode(state).id !== 'off'} divider={false}
        onToggle={enabled => setState(current => ({ ...current, reminderMode: enabled ? current.previousReminderMode ?? 'both' : 'off',
          previousReminderMode: enabled ? current.previousReminderMode : reminderMode(current).id }))}
        onClick={() => { draft.current = { days, planKey: plan.key }; setSheet('reminder-mode'); }} />
    </div>
  </Sheet>;
}

/** Подбор разового занятия по цели и времени. */
function PickSheet({ app }) {
  const { state, setSheet, openComplex } = app;
  const [focus, setFocus] = useState(state.focus);
  const [minutes, setMinutes] = useState(state.minutes);
  const full = scheduleChoices.find(item => item.focus === focus);
  const choice = minutes === 10 ? 10 : full.minutes;
  const optionsId = useId();
  return <Sheet title="Подобрать комплекс" divider={false} onClose={() => setSheet(null)}
    footer={<SheetFooter primary="Посмотреть комплекс" onPrimary={() => openComplex(focus + '-' + choice, null)} />}>
    <div className="wk-sheet-section"><h3>Что хотите потренировать?</h3><p className="wk-secondary-sm">Все комплексы — дома и без инвентаря</p></div>
    <div>{[...focuses].reverse().map(item => <OptionRow key={item.id} name={optionsId} value={item.id}
      title={item.title} caption={item.caption} selected={focus === item.id} onSelect={() => { haptic.select(); setFocus(item.id); }} />)}</div>
    <div className="wk-sheet-section"><h3>Сколько есть времени?</h3></div>
    <div className="wk-chip-row">
      <ChoiceChip selected={choice === 10} onClick={() => setMinutes(10)}>10 минут</ChoiceChip>
      <ChoiceChip selected={choice !== 10} onClick={() => setMinutes(full.minutes)}>{full.minutes} минут</ChoiceChip>
    </div>
  </Sheet>;
}

function SchedulePicker({ app }) {
  const { back, setSheet, openComplex, draft, pickerDraft } = app;
  const [key, setKey] = useState(pickerDraft.current?.key ?? draft.current?.planKey ?? app.plan.key);
  const [filter, setFilter] = useState(pickerDraft.current?.filter ?? null);
  const selected = plans[key];
  const canConfirm = !filter || selected.minutes === filter;
  const optionsId = useId();
  const close = () => { back(); setSheet('schedule'); };
  const filterBy = value => {
    setFilter(value);
    pickerDraft.current = { key, filter: value };
  };
  const select = value => {
    setKey(value);
    pickerDraft.current = { key: value, filter };
  };
  const confirm = () => {
    draft.current = { ...draft.current, planKey: key };
    close();
  };

  return <Screen app={app} className="wk-screen--account" onBack={close}>
    <ScreenHeader onBack={close} />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-schedule-picker">
      <div className="wk-schedule-picker__intro">
        <h1>Выберите комплекс</h1>
        <p className="wk-secondary-sm">Он будет в каждом занятии плана. Сменить можно в любой момент.</p>
      </div>
      <div className="wk-chip-row" role="group" aria-label="Длительность">
        {[null, 10, 15, 20].map(minutes => <ChoiceChip key={minutes ?? 'all'} selected={filter === minutes}
          onClick={() => filterBy(minutes)}>{minutes ? minutes + ' мин' : 'Все'}</ChoiceChip>)}
      </div>
      <div className="wk-schedule-picker__list">
        {scheduleChoices.filter(item => !filter || item.minutes === filter).map(item =>
          <ComplexPickCard key={item.key} name={optionsId} value={item.key} title={item.title} image={pickerArt[item.key]}
            minutes={item.minutes} meta={item.meta.split(' · ')[1] + ' · ' + (item.focus === 'body' ? 'всё тело' : 'баланс') + ' · без инвентаря'}
            selected={item.key === key} onSelect={() => select(item.key)} onPreview={() => openComplex(item.key, null)} />)}
      </div>
    </ElasticScroll>
    <div className="wk-sticky-cta"><Button block disabled={!canConfirm} onClick={confirm}>{canConfirm ? `Выбрать · ${selected.minutes} мин` : 'Выберите комплекс'}</Button></div>
  </Screen>;
}

/** 4.1 · Управление занятием */
function ManageSheet({ app }) {
  const { state, today, todayKey, setSheet, target, cancelSession } = app;
  const key = target ?? todayKey;
  const d = parse(key);
  const p = plans[plannedOn(state, d) ?? state.schedule?.key ?? 'body-20'];
  return <Sheet title={shortDate(d)} onClose={() => setSheet(null)} divider={false}
    footer={<div className="wk-action-list wk-manage-actions">
      <ActionRow icon="calendar" title="Перенести на другой день" caption="Покажем свободные дни рядом" onClick={() => setSheet('move')} />
      <ActionRow icon="trash" title="Отменить занятие" caption="Остальные дни плана не изменятся" destructive onClick={() => cancelSession(key)} />
    </div>}>
    <SessionSummary image={p.thumb} title={p.title} caption={'Запланировано · ' + p.minutes + ' мин'} />
  </Sheet>;
}

/** 4.2 · Перенести занятие — the next three days plus «Другой» (opens the month in move mode). */
function MoveSheet({ app }) {
  const { state, today, todayKey, setSheet, target, setMoving, moveSession, openMonth, expanded, setSelected } = app;
  const fromKey = target ?? todayKey;
  const from = parse(fromKey);
  const startFrom = fromKey < todayKey ? today : from;
  const options = Array.from({ length: 3 }, (_, i) => addDays(startFrom, i + (fromKey < todayKey ? 0 : 1)));
  const sameWeek = options.every(d => weeksBetween(d, from) === 0);
  const [to, setTo] = useState(null);
  const p = plans[plannedOn(state, from) ?? state.schedule?.key ?? 'body-20'];
  return <Sheet title="Перенести занятие" onClose={() => setSheet(null)} divider={false}
    footer={<SheetFooter primary={to ? 'Перенести на ' + shortDate(parse(to)).toLowerCase() : 'Выберите день'} disabled={!to}
      onPrimary={() => { moveSession(fromKey, to); setSheet(null); setSelected(to); }} />}>
    <SessionSummary image={p.thumb} overline={shortDate(from)} title={p.title} caption={'Запланировано · ' + p.minutes + ' мин'} />
    <div className="wk-sheet-section"><h3>На какой день?</h3><p className="wk-secondary-sm">{sameWeek ? 'Ближайшие дни на этой неделе' : 'Ближайшие дни'}</p></div>
    <div className="wk-date-options">
      {options.map(d => { const k = iso(d); const busy = Boolean(plannedOn(state, d)) && k !== fromKey;
        return <DateOption key={k} weekday={weekdayTitle[weekday(d)]} date={d.getDate()} state={busy ? 'busy' : to === k ? 'selected' : 'free'} onClick={() => setTo(k)} />; })}
      <DateOption state="other" onClick={() => { setSheet(null); setMoving(fromKey); if (!expanded) openMonth(); }} />
    </div>
  </Sheet>;
}

/** 2.18 · Пауза */
function PauseSheet({ app }) {
  const { run, setRun, setSheet, finishRun } = app;
  const p = plans[run.key];
  const steps = stepsFor(p);
  const step = steps[run.step];
  const left = run.left ?? step.move.seconds;
  const resume = () => { setSheet(null); setRun(r => ({ ...r, paused: false })); };
  return <Sheet onClose={resume} label="Тренировка на паузе"
    header={<header className="wk-pause-header"><span className="wk-sheet-header__grabber" aria-hidden="true" />
      <h2>Тренировка на паузе</h2>
      <p className="wk-secondary-sm">Упражнение {step.index + 1} из {p.moves.length} · прошло {clock2(run.elapsed)}{step.move.seconds && run.phase === 'work' ? ' · таймер остановлен на ' + clock2(left).replace(/^0/, '') : ''}</p>
    </header>} footer={<ElasticScroll className="wk-pause-actions" contentClassName="wk-pause-actions__content">
      <Button block onClick={resume}>Продолжить</Button>
      <Button block variant="secondary" onClick={() => { setSheet(null); setRun(r => ({ ...r, phase: 'work', left: null, reps: null, paused: false })); }}>Начать упражнение заново</Button>
      <Button block variant="secondary" onClick={() => { setSheet(null); setRun(r => ({ ...advance(r, steps, false), paused: false })); }}>Пропустить упражнение</Button>
      <Button block variant="tertiary" className="wk-button--danger-text" onClick={() => finishRun(run)}>Завершить тренировку</Button>
    </ElasticScroll>} />;
}

function TechniqueSheet({ app, id }) {
  const { setSheet } = app;
  const move = Object.values(plans).flatMap(p => p.moves).find(m => m.id === id);
  return <Sheet title="Техника упражнения" scrimClassName="wk-technique__scrim" onClose={() => setSheet(null)} footer={<SheetFooter primary="Понятно" onPrimary={() => setSheet(null)} />}>
    <div className="wk-technique__heading"><h3>{move.name}</h3><p className="wk-secondary-sm">{move.dose}</p></div>
    <img className="wk-technique__media" src={move.poster} alt={move.name} />
    <ol className="wk-technique__steps">{move.steps.map((s, i) => <motion.li key={s} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ ...spring, delay: 0.1 + i * 0.05 }}>{s}</motion.li>)}</ol>
  </Sheet>;
}
