import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useIsPresent, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import bridge from '@vkontakte/vk-bridge';
import './workouts.css';
import './app.css';
import './onboarding.css';
import { Button, IconButton } from './components/Button';
import { Icon } from './components/Icon';
import { CalendarHandle, CalendarToday, DayDock, ModeBanner, MonthCalendar, WeekStrip } from './components/Calendar';
import { CatalogFilter } from './components/CatalogFilter';
import { CancelledList, CollectionCard, ComplexCover, ComplexPickCard, DayCard, EmptyList, ExerciseRow, ListRow, NoticeCard, PlanSavedNotice, PlanStartCard, ResumePanel, ScheduleSection, ScheduledCard, SessionRow, WeekSummary } from './components/Cards';
import { FeedbackCard, ResultCard } from './components/Feedback';
import { NextCard, PlayerHeader, PlayerMedia, PlayerNav, RepsCounter, TimerRing, TipRow, clock2 } from './components/Player';
import { LoadingImage } from './components/LoadingImage';
import { Screen, ScreenHeader } from './components/Screen';
import { Onboarding } from './components/Onboarding';
import { FallingConfetti, celebrationHaptics } from './components/Celebration';
import pickerBodyArt from './assets/schedule-body.png';
import pickerBalanceArt from './assets/schedule-balance.png';
import pickerShortArt from './assets/schedule-short.png';
import { ProfileScreen, LimitsScreen, LimitEditor, MeasurementsScreen, MeasurementsEditor, RemindersScreen, ReminderSettings, ReminderModeOptions } from './components/Account';
import { reminderMode, reminderItems, withScheduleUpdate } from './reminders';
import { PullToRefresh } from './components/PullToRefresh';
import { Toast } from './components/Popup';
import { ElasticScroll } from './components/ElasticScroll';
import { nextWorkIndex, resumeWorkout, workoutCheckpoint } from './resume';
import { ActionRow, ChoiceChip, ConfirmDialog, DateOption, OptionRow, ScheduleTip, SessionSummary, SettingRow, Sheet, SheetFooter, WeekdayToggle } from './components/Sheet';
import { addDays, addSession, buildMonth, buildWeek, cancelledSessionsOn, DAY_LIMIT, dismissCancellation, hasScheduleOn, iso, monthGenitive, monthNominative, parse,
  normalizeScheduleCapacity, periodTitle, recordCancellation, removeSession, restoreCancellation, scheduleChange, sessionsOn, startOfWeek, undoDismissedCancellation, weekday, weekdayAccusative, weekdayFull, weekdayShort, weekdayTitle } from './calendar';
import { covers, focuses, plans, pluralize, stepsFor } from './data';
import { haptic, spring, swiped } from './motion';
import { useBackNavigation, useModalFocus } from './navigation';

const STORAGE = 'wk-state-v1';
export const emptyState = { schedule: null, history: [], oneOff: {}, cancelled: [], moved: {}, addedSessions: {}, hiddenSessions: [], cancelledSessions: {}, swapped: {}, scheduleVersions: [], reminderUpdates: [], readReminders: [], focus: 'body', minutes: 20, saved: [], welcomed: false };
const REST = 20;

const isOneOffSheet = sheet => sheet === 'add' || sheet === 'add-reminder' || sheet === 'place' || sheet === 'place-confirm';

function needsSchedule(state) {
  if (!state.schedule?.days?.length) return { title: 'Сначала составьте расписание', caption: 'После этого можно добавить разовое занятие.', label: 'Составить расписание' };
  return {
    title: 'План тренировок закончился',
    caption: 'Выберите дни для нового расписания.',
    label: 'Составить новое расписание',
  };
}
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
      return previous ? normalizeScheduleCapacity({ ...emptyState, welcomed: true, ...previous }) : { ...emptyState, scheduleCapacityVersion: 1 };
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
const perWeek = n => n + ' ' + pluralize(n, 'тренировка', 'тренировки', 'тренировок') + ' в неделю';
function relDay(d, today) {
  const diff = Math.round((parse(iso(d)) - parse(iso(today))) / 864e5);
  return diff === 0 ? 'Сегодня' : diff === 1 ? 'Завтра' : diff === -1 ? 'Вчера' : null;
}
const relDate = (d, today) => { const r = relDay(d, today); return r ? r + ' · ' + weekdayShort[weekday(d)] + ', ' + dayMonth(d) : shortDate(d); };
const weeksBetween = (a, b) => Math.round((startOfWeek(a) - startOfWeek(b)) / (7 * 864e5));

/** «Тренировки» mini app. All screens are assembled from the workouts design-system components. */
export function WorkoutsApp({ today: todayProp, initialState, initialScreen = 'home', initialSheet = null, initialRun, initialSelected = null, persist = true,
  wide = false, insets, mediaState, initialView = null, initialFilter = null, initialPlanNotice = null, initialCelebration = null, showWelcome = false, initialOnboarding,
  initialTarget = null, initialActionDate = null, initialMoving = null, initialMovedHint = null }) {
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
    if (stored) try { const saved = JSON.parse(localStorage.getItem(STORAGE)); if (saved) setState(normalizeScheduleCapacity({ ...emptyState, ...saved })); } catch { /* keep current */ }
    setNow(new Date());
  }, [stored, setState]);
  const [stack, setStack] = useState(() => {
    if (initialScreen === 'welcome' || (showWelcome && !state.welcomed && !state.schedule && !state.history.length)) return ['welcome'];
    if (initialScreen === 'saved') return ['home', 'explore', 'saved'];
    return initialScreen === 'home' || initialScreen === 'month' ? ['home'] : ['home', initialScreen];
  });
  const [dir, setDir] = useState(0);
  const screen = stack.at(-1);
  const AccountScreen = accountScreens[screen];
  const [expanded, setExpanded] = useState(initialScreen === 'month');
  const [planNotice, setPlanNotice] = useState(initialPlanNotice);
  const [celebration, setCelebration] = useState(initialCelebration);
  useEffect(() => {
    if (screen !== 'home' || expanded) {
      setPlanNotice(null);
      setCelebration(null);
    }
  }, [screen, expanded]);
  const [initialMonthYear, initialMonth] = initialSelected?.split('-').map(Number) ?? [today.getFullYear(), today.getMonth() + 1];
  const [sheet, setVisibleSheet] = useState(() => isOneOffSheet(initialSheet) && !hasScheduleOn(state.schedule, todayKey) ? 'schedule' : initialSheet);
  const moveParent = useRef(initialSheet === 'move');
  function setSheet(next) {
    if (next === 'move' && sheet !== 'move') moveParent.current = sheet === 'manage';
    setVisibleSheet(isOneOffSheet(next) && !hasScheduleOn(state.schedule, todayKey) ? 'schedule' : next);
  }
  const [toast, setToast] = useState(null);
  const [selected, setSelectedRaw] = useState(() => initialSelected ?? (initialScreen === 'month' ? todayKey : null));
  const [weekOffset, setWeekOffset] = useState(() => initialSelected ? weeksBetween(parse(initialSelected), today) : 0);
  const [weekDir, setWeekDir] = useState(0);
  const [monthOffset, setMonthOffset] = useState(() => (initialMonthYear - today.getFullYear()) * 12 + initialMonth - 1 - today.getMonth());
  const [monthDir, setMonthDir] = useState(0);
  const [moving, setMoving] = useState(initialMoving);
  const [movedHint, setMovedHint] = useState(initialMovedHint);
  useEffect(() => {
    if (!movedHint) return;
    const timeout = setTimeout(() => setMovedHint(null), 5000);
    return () => clearTimeout(timeout);
  }, [movedHint]);
  const [target, setTarget] = useState(initialTarget);
  const [flash, setFlash] = useState(null);
  const [upcomingTarget, setUpcomingTarget] = useState(null);
  useEffect(() => {
    if (!flash) return undefined;
    const timeout = setTimeout(() => setFlash(null), 2600);
    return () => clearTimeout(timeout);
  }, [flash]);
  const [duration, setDuration] = useState([10, 'long'].includes(initialFilter) ? initialFilter : null);
  const [workoutType, setWorkoutType] = useState(['body', 'balance'].includes(initialFilter) ? initialFilter : null);
  const [sort, setSort] = useState('short');
  const [view, setView] = useState(initialView);
  const [pendingRun, setPendingRun] = useState(null);
  const [run, setRun] = useState(() => initialRun ? { step: 0, phase: 'work', elapsed: 0, completed: [], completedSides: [], paused: false, ...initialRun } : null);
  const draft = useRef(null);
  const pickerDraft = useRef(null);

  const go = useCallback(next => { setDir(1); setStack(s => [...s, next]); }, []);
  const back = useCallback(() => { setDir(-1); setStack(s => s.length > 1 ? s.slice(0, -1) : s); }, []);
  const home = useCallback(() => { setDir(-1); setStack(['home']); }, []);
  const notify = useCallback((text, action, tone) => setToast({ id: Date.now(), text, action, tone }), []);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(null), toast.action ? 4200 : 2600); return () => clearTimeout(t); }, [toast]);
  const setSelected = key => setSelectedRaw(key === todayKey ? null : key);

  const plan = plans[state.focus + '-' + state.minutes] ?? plans['body-20'];
  const week = buildWeek(state, today, weekOffset);
  const thisWeek = buildWeek(state, today, 0);
  const todaysSessions = thisWeek[weekday(today)].sessions;
  const upcoming = Array.from({ length: 14 }, (_, i) => addDays(today, i + 1))
    .flatMap(date => sessionsOn(state, date, today)).find(session => session.status === 'planned');
  const weekSessions = thisWeek.flatMap(day => day.sessions);
  const weekPlanned = weekSessions.length;
  const weekDone = weekSessions.filter(session => session.status === 'done').length;

  const style = {};
  for (const edge of ['top', 'bottom']) if (Number.isFinite(insets?.[edge])) style['--wk-safe-' + edge] = insets[edge] + 'px';

  function openComplex(key, day, sessionId, forSchedule, source) {
    setView({ key, day, sessionId, forSchedule, source }); setSheet(null); setExpanded(false); go('complex');
  }
  function chooseScheduleComplex(key) {
    draft.current = { ...draft.current, planKey: key };
    setDir(-1);
    setStack(s => s.slice(0, -2));
    setSheet('schedule');
  }
  function startRun(key = plan.key, day = todayKey, checkpoint = null, sessionId) {
    const runDay = day && day <= todayKey ? day : todayKey;
    const sessions = sessionsOn(state, parse(runDay), today);
    const session = day === runDay && sessionId ? sessions.find(item => item.id === sessionId)
      : sessions.find(item => item.key === key && item.status === 'planned') ??
        sessions.find(item => item.key === key && item.status === 'partial') ??
        sessions.find(item => item.key === key && item.status === 'missed');
    if (session?.status === 'missed') {
      manageSession(session);
      return;
    }
    if (!session && sessions.length >= DAY_LIMIT) {
      notify('На этот день уже есть 3 занятия');
      return;
    }
    const progress = checkpoint ?? resumeWorkout(session?.entry);
    const next = {
      key, day: runDay, sessionId: session?.id ?? crypto.randomUUID(),
      step: 0, phase: 'work', left: null, reps: null, elapsed: 0, completed: [], completedSides: [], paused: false, ...progress,
    };
    if (state.limits) {
      setPendingRun(next);
      setSheet('start-limits');
    } else beginRun(next);
  }

  function beginRun(next) {
    setPendingRun(null); setRun(next);
    setSheet(null); setExpanded(false);
    go('player');
  }

  function resumeRun(entry) {
    const checkpoint = resumeWorkout(entry);
    if (checkpoint) startRun(entry.key, entry.day, checkpoint, entry.sessionId);
  }
  function returnToComplex(key, day, sessionId) {
    setView({ key, day, sessionId });
    setDir(-1);
    setStack(s => s.at(-2) === 'complex' ? s.slice(0, -1) : [...s.slice(0, -1), 'complex']);
  }
  function finishRun(r) {
    const p = plans[r.key];
    const checkpoint = workoutCheckpoint(r);
    setState(s => {
      if (!r.completed.length && !checkpoint) return s;
      const existing = sessionsOn(s, parse(r.day), today).find(session => session.id === r.sessionId)?.entry;
      const history = s.history.filter(item => item !== existing);
      const entry = { day: r.day, key: r.key, sessionId: r.sessionId, completed: r.completed.length,
        total: p.moves.length, checkpoint };
      return { ...s, history: [entry, ...history] };
    });
    setRun({ ...r, finished: true, paused: true });
    setSheet(null);
    setDir(1); setStack(['home', 'result']);
  }
  function openMonth(day = selected ?? todayKey) {
    const date = parse(day);
    setMovedHint(null);
    setSelectedRaw(day);
    setMonthDir(0);
    setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    if (screen !== 'home') home();
    setExpanded(true);
  }
  function closeMonth() {
    setExpanded(false); setMoving(null); setMovedHint(null);
    if (moving?.placeKey) {
      setSelectedRaw(moving.returnDay);
      back();
      setSheet('place');
      return;
    }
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
  function showWeekDay(key) {
    const offset = weeksBetween(parse(key), today);
    setWeekDir(Math.sign(offset - weekOffset));
    setWeekOffset(offset);
    setSelected(key);
  }

  function showUpcomingSession(session) {
    showWeekDay(session.day);
    setFlash(session.id);
    setUpcomingTarget(session.id);
  }

  function selectSessions(day, ids) {
    return sessionsOn(state, parse(day), today).filter(session =>
      (ids ? ids.includes(session.id) : session.status === 'planned' || session.status === 'missed') && session.status !== 'done');
  }
  function manageSession(session, nextSheet = 'manage') {
    setTarget({ day: session.day, ids: [session.id] });
    setSheet(session.status === 'missed' ? 'move' : nextSheet);
  }
  function undoSchedule(before, affected) {
    setState(current => ({
      ...current, addedSessions: before.addedSessions, hiddenSessions: before.hiddenSessions, cancelledSessions: before.cancelledSessions,
      reminderUpdates: before.reminderUpdates,
      history: [
        ...current.history.filter(entry => !affected.some(session => session.entry &&
          (entry === session.entry || entry.sessionId === session.id))),
        ...affected.flatMap(session => session.entry ? [session.entry] : []),
      ],
    }));
  }
  function cancelSession(day, id) {
    const before = state;
    const session = selectSessions(day, id ? [id] : null)[0];
    if (!session) return;
    if (session.status === 'missed') {
      manageSession(session);
      return;
    }
    setState(s => withScheduleUpdate(recordCancellation(removeSession(s, session), session), 'cancelled', day, null, todayKey, session));
    setSheet(null); haptic.warning();
    notify('Занятие ' + dayMonth(parse(day)) + ' отменено', { label: 'Вернуть', run: () => undoSchedule(before, [session]) });
  }
  function restoreCancelled(day, id) {
    if (!restoreCancellation(state, day, id, today)) {
      if (day >= todayKey && sessionsOn(state, parse(day), today).length >= DAY_LIMIT) notify('На этот день уже есть 3 занятия');
      return;
    }
    setState(current => restoreCancellation(current, day, id, today) ?? current);
    setFlash(id);
    haptic.success();
    notify('Занятие возвращено', undefined, 'success');
  }

  function deleteCancelled(day, id) {
    const before = state;
    setState(current => dismissCancellation(current, day, id) ?? current);
    notify('Отменённое занятие удалено', { label: 'Вернуть', run: () =>
      setState(current => undoDismissedCancellation(current, before, day, id)) });
  }

  function replaceComplex(session, key) {
    if (session?.status !== 'planned' || !plans[key] || key === session.key) return;
    const { id, day } = session;
    const before = state.swapped[id];
    setState(current => sessionsOn(current, parse(day), today).some(item => item.id === id && item.status === 'planned')
      ? { ...current, swapped: { ...current.swapped, [id]: key } } : current);
    setSheet(null);
    if (screen !== 'home') home();
    showWeekDay(day);
    setFlash(id);
    haptic.success();
    notify('На ' + dayMonth(parse(day)) + ' — ' + plans[key].title.toLowerCase(), { label: 'Вернуть', run: () => {
      setState(current => {
        if (current.swapped[id] !== key) return current;
        const swapped = { ...current.swapped };
        if (before) swapped[id] = before;
        else delete swapped[id];
        return { ...current, swapped };
      });
    }});
  }

  function pickPlaceDay(key, day = todayKey) {
    if (!hasScheduleOn(state.schedule, todayKey)) {
      setSheet('schedule');
      return;
    }
    setSheet(null);
    go('home');
    setMovedHint(null);
    const date = parse(day);
    setSelectedRaw(day);
    setMonthDir(0);
    setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    const count = sessionsOn(state, date, today).length;
    setMoving({ placeKey: key, returnDay: selected, ...(day !== todayKey && count < DAY_LIMIT ? { to: day, count } : {}) });
    setExpanded(true);
  }

  function confirmPlaceDay(day) {
    setTarget({ day });
    setExpanded(false);
    setMoving(null);
    back();
    setSheet('place-confirm');
  }

  function moveSessions(selection, to) {
    const before = state;
    const sessions = selectSessions(selection.day, selection.ids);
    if (!sessions.length || to < todayKey || to === selection.day || sessionsOn(state, parse(to), today).length + sessions.length > DAY_LIMIT) return false;
    setState(current => sessions.reduce((next, session) => {
      const { id, key, oneOff, reminder, entry } = session;
      const moved = addSession(removeSession(next, session), to, { id, key, oneOff, reminder, movedFrom: selection.day });
      if (entry?.completed || entry?.checkpoint) moved.history = [{ ...entry, day: to, sessionId: id }, ...moved.history];
      return withScheduleUpdate(moved, 'moved', selection.day, to, todayKey, session);
    }, current));
    setSheet(null); setMoving(null);
    showWeekDay(to);
    if (expanded) {
      const date = parse(to);
      setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    }
    haptic.success();
    notify('Перенесли на ' + shortDate(parse(to)).toLowerCase(), { label: 'Вернуть', run: () => undoSchedule(before, sessions) });
    return true;
  }
  function openAdd(day) {
    if (!hasScheduleOn(state.schedule, todayKey)) {
      setMoving(null);
      setSheet('schedule');
      return;
    }
    if (day < todayKey || sessionsOn(state, parse(day), today).length >= DAY_LIMIT) return;
    setTarget({ day });
    setSheet('add');
  }
  function commitExtra(day, key, reminder) {
    if (!hasScheduleOn(state.schedule, todayKey)) {
      setMoving(null);
      setSheet('schedule');
      return;
    }
    if (day < todayKey || sessionsOn(state, parse(day), today).length >= DAY_LIMIT) {
      notify('Для этого дня нельзя добавить занятие');
      return;
    }
    const id = 'one-off:' + crypto.randomUUID();
    setState(s => hasScheduleOn(s.schedule, todayKey) && sessionsOn(s, parse(day), today).length < DAY_LIMIT
      ? addSession(s, day, { id, key, oneOff: true, reminder })
      : s);
    if (screen !== 'home' || moving?.placeKey) home();
    setSheet(null); setMoving(null); showWeekDay(day); setFlash(id);
    if (expanded) {
      const date = parse(day);
      setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    }
    haptic.success(); notify('Занятие добавлено на ' + dayMonth(parse(day)));
  }
  function placeComplex(key, day) {
    commitExtra(day, key, day === todayKey ? 'off' : '09:00');
  }
  function toggleSaved(key) {
    const on = state.saved.includes(key);
    setState(s => ({ ...s, saved: on ? s.saved.filter(k => k !== key) : [...s.saved, key] }));
    notify(on ? 'Комплекс убран' : 'Комплекс сохранён', on ? {
      label: 'Вернуть', run: () => setState(s => ({ ...s, saved: s.saved.includes(key) ? s.saved : [...s.saved, key] })),
    } : undefined, 'success');
  }

  const reminders = reminderItems(state, today);
  function readReminder(id) {
    setState(s => s.readReminders.includes(id) ? s : { ...s, readReminders: [...s.readReminders.slice(-59), id] });
  }

  function readAllReminders() {
    setState(s => ({ ...s, readReminders: [...new Set([...s.readReminders, ...reminders.map(item => item.id)])].slice(-100) }));
    notify('Все уведомления прочитаны', undefined, 'success');
  }

  function goBackInApp() {
    if (sheet) {
      if (sheet === 'place-confirm' && view?.key) {
        pickPlaceDay(view.key, target?.day);
        return;
      }
      if (sheet === 'pause') setRun(current => ({ ...current, paused: false }));
      if (sheet === 'start-limits') setPendingRun(null);
      const backToManage = sheet === 'move' && moveParent.current &&
        !selectSessions(target?.day ?? todayKey, target?.ids).some(session => session.status === 'missed');
      const parent = backToManage ? 'manage' : { replace: 'manage', 'reminder-mode': 'schedule', 'add-reminder': 'add' }[sheet];
      if (sheet === 'schedule') draft.current = null;
      setSheet(parent ?? null);
      return;
    }
    if (moving && !moving.placeKey) { setMoving(null); return; }
    if (expanded) { closeMonth(); return; }
    if (screen === 'player') { setSheet('pause'); return; }
    if (screen === 'result') { home(); return; }
    back();
    if (screen === 'schedule-picker') setSheet('schedule');
  }

  useBackNavigation(stored, Boolean(sheet || expanded || (screen !== 'home' && stack.length > 1)), goBackInApp);

  const app = { state, setState, today, todayKey, plan, week, todaysSessions, upcoming, weekPlanned, weekDone, go, back, home, sheet, setSheet, moveParent, notify,
    selected, setSelected, weekOffset, setWeekOffset, weekDir, setWeekDir, monthOffset, setMonthOffset, monthDir, setMonthDir, moving, setMoving,
    target, setTarget, view, run, setRun, startRun, resumeRun, finishRun, openComplex, chooseScheduleComplex, returnToComplex, openMonth, closeMonth,
    manageSession, selectSessions, cancelSession, restoreCancelled, deleteCancelled, replaceComplex, placeComplex, pickPlaceDay, confirmPlaceDay, flash, moveSessions, openAdd, commitExtra, toggleSaved, showWeekDay,
    duration, setDuration, workoutType, setWorkoutType, sort, setSort, showUpcomingSession, upcomingTarget, setUpcomingTarget,
    mediaState, screen, expanded, draft, pickerDraft, dir, refresh, reminders, readReminder, readAllReminders, showCalendarDay, movedHint, setMovedHint, planNotice, setPlanNotice, celebration, setCelebration,
    initialActionDate };

  return <MotionConfig reducedMotion="user">
    <div className="wk-root wk-app" data-wide={wide || undefined} style={style}>
      <div className="wk-app__frame">
        <AnimatePresence initial={false} custom={dir}>
          {screen === 'home' && <Home key="home" app={app} safeTop={Number.isFinite(insets?.top) ? insets.top : 0} />}
          {screen === 'welcome' && <Welcome key="welcome" app={app} initial={initialOnboarding} />}
          {screen === 'explore' && <Explore key="explore" app={app} />}
          {screen === 'saved' && <SavedCollections key="saved" app={app} />}
          {screen === 'schedule-picker' && <SchedulePicker key="schedule-picker" app={app} />}
          {screen === 'complex' && <Complex key="complex" app={app} />}
          {screen === 'player' && run && <Player key="player" app={app} />}
          {screen === 'result' && run && <Result key="result" app={app} />}
          {AccountScreen && <AccountScreen key={screen} app={app} />}
        </AnimatePresence>
        <AnimatePresence>{expanded && screen === 'home' && <MonthLayer key="month" app={app} />}</AnimatePresence>
        <AnimatePresence>
          {(sheet === 'schedule' || sheet === 'reminder-mode') && <ScheduleSheet key="schedule" app={app} />}
          {sheet === 'pick' && <PickSheet key="pick" app={app} />}
          {(sheet === 'manage' || sheet === 'move') && <ManageSheet key="manage" app={app} />}
          {sheet === 'replace' && <ReplaceSheet key="replace" app={app} />}
          {sheet === 'place' && <PlaceSheet key="place" app={app} />}
          {sheet === 'place-confirm' && <PlaceDateConfirm key="place-confirm" app={app} />}
          {sheet === 'confirm-cancel' && <CancelDialog key="confirm-cancel" app={app} />}
          {(sheet === 'add' || sheet === 'add-reminder') && <AddSessionSheet key="add" app={app} />}
          {sheet === 'sort' && <SortSheet key="sort" app={app} />}
          {sheet === 'collection-help' && <Sheet key="collection-help" title="Как выбрать комплекс" onClose={() => setSheet(null)} divider={false}
            footer={<SheetFooter primary="К подборкам" onPrimary={() => setSheet(null)} />}>
            <div className="wk-collection-help">
              <div className="wk-collection-help__choices">
                <section>
                  <h3>Нагрузить руки и ноги</h3>
                  <p>Выберите «Занятие на всё тело». В нём есть движения руками стоя и приседания с опорой.</p>
                </section>
                <section>
                  <h3>Размяться и потренировать равновесие</h3>
                  <p>Попробуйте «Подвижность и баланс». В одном из упражнений вы стоите на одной ноге и вращаете стопой другой ноги.</p>
                </section>
              </div>
              <div className="wk-collection-help__tips">
                <section>
                  <h3>Давно не занимались или устали</h3>
                  <p>Начните с короткого занятия в своём темпе. Перед стартом посмотрите технику упражнений. Так вы узнаете, нужна ли стена или устойчивая опора.</p>
                </section>
                <section>
                  <h3>Есть ограничения по здоровью</h3>
                  <p>Сверьте упражнения с рекомендациями врача. Если какое-то движение вам не подходит, его можно пропустить.</p>
                </section>
              </div>
            </div>
          </Sheet>}
          {sheet === 'start-limits' && pendingRun && <Sheet key="start-limits" title="Учтите ограничения"
            onClose={() => { setPendingRun(null); setSheet(null); }}
            footer={<SheetFooter primary={pendingRun.completed.length || pendingRun.completedSides.length || pendingRun.left != null ? 'Продолжить тренировку' : 'Начать тренировку'}
              onPrimary={() => beginRun(pendingRun)} />}>
            <NoticeCard title="Ваши ограничения">{state.limits}</NoticeCard>
            <p className="wk-secondary-sm">Учитывайте их при выполнении упражнений. Ненужное упражнение можно пропустить.</p>
          </Sheet>}
          {sheet === 'pause' && run && <PauseSheet key="pause" app={app} />}
          {sheet?.startsWith?.('technique:') && <TechniqueSheet key={sheet} app={app} id={sheet.split(':')[1]} />}
        </AnimatePresence>
        <AnimatePresence>{toast && <Toast key={toast.id} toast={toast} onClose={() => setToast(null)} />}</AnimatePresence>
      </div>
    </div>
  </MotionConfig>;
}


function Welcome({ app, initial }) {
  const reduced = useReducedMotion();
  const save = ({ days, key, mode }) => {
    if (scheduleChange(app.state, { days, key }, app.today).conflicts.length) return false;
    const plan = plans[key];
    app.setState(current => ({
      ...scheduleChange(current, { days, key }, app.today).next,
      welcomed: true, focus: plan.focus, minutes: plan.minutes, reminderMode: mode,
    }));
    if (reduced) app.setPlanNotice('docked');
    else {
      app.setPlanNotice('onboarding');
      app.setCelebration('blue');
    }
    return true;
  };
  const skip = () => {
    app.setState(current => ({ ...current, welcomed: true }));
    app.home();
  };
  return <Onboarding today={app.today} initial={initial} onSave={save} onDone={app.home} onSkip={skip} />;
}

function TopBar({ app, hideActions }) {
  return <div className="wk-home__topbar">
    <div className="wk-topbar">
      <span className="wk-topbar__side" inert={hideActions} aria-hidden={hideActions || undefined}>
        <IconButton icon="profile" label="Профиль" variant="plain" onClick={() => app.go('profile')} />
        <IconButton icon="profile-bell" label="Уведомления" variant="plain" onClick={() => app.go('reminders')}
          data-unread={app.reminders.some(item => item.unread) || undefined} />
      </span>
      <h1>Тренировки</h1>
      <span className="wk-topbar__side" />
    </div>
  </div>;
}

const WEEK_COLLAPSE_DISTANCE = 82;

/** Home: one white panel for the header and the week; tapping a day keeps you here and shows that day. */
function Home({ app, safeTop }) {
  const { state, today, todayKey, week, weekOffset, setWeekOffset, weekDir, setWeekDir, selected, setSelected, openMonth } = app;
  const { planNotice, setPlanNotice, celebration, setCelebration } = app;
  const reduceMotion = useReducedMotion();
  const topBarHeight = Math.max(48, 52 - safeTop);
  const topBarProgress = useMotionValue(0);
  const calendarProgress = useMotionValue(0);
  const [topBarHidden, setTopBarHidden] = useState(false);
  const [compactCalendar, setCompactCalendar] = useState(false);
  const noticeId = useId();
  const planPhase = app.expanded || !state.schedule || !planNotice || planNotice === 'onboarding' ? null : reduceMotion ? 'docked' : planNotice;
  const advancePlanNotice = () => setPlanNotice(current => current === planPhase ? (current === 'progress' ? 'success' : 'docked') : current);
  const hasPlan = hasScheduleOn(state.schedule, todayKey);
  const hadCancellationToday = Boolean(cancelledOn(state, todayKey));
  const sel = week.some(day => day.key === selected) ? selected : week.find(day => day.today)?.key ?? week[weekday(today)].key;
  const showToday = Boolean(selected) || weekOffset !== 0;
  const stage = reduceMotion ? null : celebration;
  const blue = stage === 'blue';
  const firstToday = app.todaysSessions.some(session => session.status === 'planned');
  const litDays = state.schedule?.days;
  useEffect(() => {
    if (!stage) return;
    const setNext = {
      blue: ['settle', 2300],
      settle: ['card', 320],
      card: [firstToday ? 'shake' : 'rest', 1000],
      shake: ['rest', 1000],
      rest: [null, 850],
    };
    const [next, delay] = setNext[stage];
    const clearHaptics = celebrationHaptics(stage, litDays);
    const timer = setTimeout(() => setCelebration(next), delay);
    return () => { clearTimeout(timer); clearHaptics(); };
  }, [stage, firstToday, litDays, setCelebration]);
  const skipCelebration = () => { if (stage) setCelebration(null); };
  const handleScroll = event => {
    const offset = Math.max(0, event.currentTarget.scrollTop);
    const topProgress = Math.min(1, offset / topBarHeight);
    const weekProgress = Math.min(1, Math.max(0, offset - topBarHeight) / WEEK_COLLAPSE_DISTANCE);
    topBarProgress.set(reduceMotion ? Number(topProgress === 1) : topProgress);
    calendarProgress.set(reduceMotion ? Number(weekProgress === 1) : weekProgress);
    const hideTopBar = topBarProgress.get() >= 0.75;
    const hideFullControls = calendarProgress.get() >= 0.5;
    if (hideTopBar !== topBarHidden) setTopBarHidden(hideTopBar);
    if (hideFullControls !== compactCalendar) setCompactCalendar(hideFullControls);
  };
  return <Screen app={app} className="wk-screen--home" animateEntry={!blue}>
    <motion.div className="wk-home__head" data-celebrate={blue || undefined} onPointerDownCapture={skipCelebration}
      style={{ '--wk-topbar-height': topBarHeight + 'px', '--wk-topbar-progress': topBarProgress,
        '--wk-week-progress': calendarProgress, '--wk-week-collapse-distance': WEEK_COLLAPSE_DISTANCE + 'px' }}
      initial={blue ? { y: '-100%' } : false} animate={{ y: 0 }}
      transition={{ duration: 0.44, ease: [0.22, 0.61, 0.36, 1] }}>
      <motion.div className="wk-home__burst" aria-hidden="true" initial={false} animate={{ opacity: blue ? 1 : 0 }} />
      <TopBar app={app} hideActions={topBarHidden} />
      <AnimatePresence>{blue && <motion.div className="wk-home__note" initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0, paddingBlock: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}>
        <span className="wk-home__note-check"><Icon name="check" size={16} /></span>
        <span><strong>План готов</strong><small>{perWeek(state.schedule.days.length)}</small></span>
      </motion.div>}</AnimatePresence>
      <WeekStrip period={periodTitle(week.map(d => d.date))} days={week} selected={sel} direction={weekDir} expanded={app.expanded}
        compact={compactCalendar}
        onSelect={day => setSelected(day.key)} onExpand={() => openMonth(sel)}
        onPage={d => {
          setWeekDir(d);
          setWeekOffset(weekOffset + d);
          const from = week.find(day => day.key === sel)?.date ?? addDays(week[0].date, weekday(today));
          setSelected(iso(addDays(from, d * 7)));
        }}
        showToday={showToday} onToday={() => { setWeekDir(-Math.sign(weekOffset)); setWeekOffset(0); setSelected(todayKey); }} />
    </motion.div>
    {stage && <FallingConfetti />}
    <LayoutGroup id={noticeId}>
      <div className="wk-home__main" data-celebration-stage={stage || undefined} onPointerDownCapture={skipCelebration}>
        <p className="wk-sr-only" role="status" aria-atomic="true">{stage ? 'План составлен' : !planPhase ? '' : planPhase === 'progress' ? 'Сохраняем план…' : 'План составлен'}</p>
        <PullToRefresh className="wk-home__scroll" onRefresh={app.refresh} onScroll={handleScroll}>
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
                    planSaved={planPhase === 'docked' || planNotice === 'onboarding'} firstPlan={planNotice === 'onboarding'} stage={stage} /> : <TodayWithoutPlan app={app} />}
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
      <ListRow icon="grid" title="Подборки тренировок" caption="По времени и типу занятия" onClick={() => go('explore')} />
      {state.limits == null && <ListRow icon="restrictions" title="Уточнить ограничения" caption="Каких движений стоит избегать" onClick={() => go('limits')} />}
      <ListRow icon="profile" title="Профиль и настройки" onClick={() => go('profile')} />
    </div>
  </>;
}

const countLabel = count => count + ' ' + pluralize(count, 'занятие', 'занятия', 'занятий');
const startSession = (app, session) => app.startRun(session.key, session.day, null, session.id);

function workoutLabel(session, today) {
  const date = parse(session.day);
  const now = iso(today) === session.day;
  const p = plans[session.key];
  if (session.status === 'done') return 'Выполнено · ' + (now ? 'сегодня' : shortDate(date).toLowerCase());
  if (session.status === 'partial') return 'Выполнено ' + session.entry.completed + ' из ' + p.moves.length + ' · ' + (now ? 'сегодня' : dayMonth(date));
  if (session.status === 'missed') return 'Пропущено · ' + shortDate(date).toLowerCase();
  if (session.movedFrom) return 'Перенесено · ' + shortDate(date).toLowerCase();
  if (now && session.reminder && session.reminder !== 'off') {
    const period = Number(session.reminder.split(':')[0]) < 12 ? 'утром' : 'вечером';
    return 'Сегодня · ' + period + ', в ' + session.reminder;
  }
  if (session.oneOff && !now) return shortDate(date) + ' · разовое';
  return relDate(date, today);
}

function WorkoutRow({ app, session, tone, overline, action, onClick, onMove, moveVariant, resume = true, resumeVariant = 'secondary', showChevron, ref }) {
  const p = plans[session.key];
  const entry = session.entry;
  const mayResume = resume && resumeWorkout(entry);
  const caption = session.status === 'done' ? p.minutes + ' мин · ' + entry.completed + ' из ' + entry.total + ' упражнений' : p.meta;
  const open = session.status === 'missed' ? undefined : onClick ?? (() => app.openComplex(session.key, session.day, session.id));
  return <div ref={ref} className="wk-session-progress" data-flash={app.flash === session.id || undefined}>
    <SessionRow image={p.thumb} overline={overline ?? workoutLabel(session, app.today)} title={p.title} caption={caption}
      status={session.status} tone={tone} action={action} onClick={open} showChevron={showChevron} />
    {onMove && <div className="wk-resume-panel"><Button size="medium" block variant={moveVariant}
      aria-label={'Перенести занятие: ' + p.title} onClick={onMove}>Перенести занятие</Button></div>}
    {mayResume && <ResumePanel variant={resumeVariant} onResume={() => app.resumeRun({ ...entry, sessionId: session.id })} />}
  </div>;
}

function SessionMenu({ session, onClick, compact = false }) {
  const missed = session.status === 'missed';
  const label = (missed ? 'Перенести занятие: ' : 'Управлять занятием: ') + plans[session.key].title;
  return <IconButton icon={missed ? 'calendar' : 'more'} label={label} size={compact ? 40 : 44} corner={compact ? 'rounded' : 'pill'} onClick={onClick} />;
}

function HomeLinks({ app, compact = false }) {
  const { go, state, openComplex } = app;
  const last = state.history.find(entry => entry.completed >= entry.total);
  return <div className="wk-card wk-group">
    <ListRow icon="grid" title="Подборки тренировок" caption="По времени и типу занятия" onClick={() => go('explore')} />
    {last && !compact && <ListRow icon="refresh" title="Повторить последнее занятие" caption={plans[last.key].title}
      onClick={() => openComplex(last.key)} />}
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

function UpcomingSection({ app, first = false }) {
  if (!app.upcoming) return null;
  return <ScheduleSection title={first ? 'Первая тренировка' : 'Ближайшее занятие'} subsection>
    <WorkoutRow app={app} session={app.upcoming} showChevron={first} onClick={first ? undefined : () => app.showUpcomingSession(app.upcoming)} />
  </ScheduleSection>;
}

function TodayWithPlan({ app, planSaved, firstPlan, stage }) {
  const { state, today, todayKey, todaysSessions, upcoming, weekPlanned, weekDone, go, openAdd, manageSession } = app;
  const first = todaysSessions.find(session => session.status === 'planned');
  const featured = first;
  const primaryResume = featured ? null : todaysSessions.find(session => resumeWorkout(session.entry));
  const cancelledItems = cancelledSessionsOn(state, todayKey);
  const canAdd = hasScheduleOn(state.schedule, todayKey);
  const addToday = (todaysSessions.length < DAY_LIMIT || !canAdd) && <Button variant="secondary" size="medium" corner="rounded" block iconAfter={canAdd ? 'plus' : undefined} onClick={() => openAdd(todayKey)}>
    {canAdd ? 'Добавить тренировку' : needsSchedule(state).label}
  </Button>;
  const p = first && plans[first.key];
  const multiple = todaysSessions.length > 1;
  const completedToday = todaysSessions.length > 0 && todaysSessions.every(session => session.status === 'done');
  const oneOffOnly = !state.schedule && first?.oneOff && !multiple;
  const firstUpcoming = firstPlan && !todaysSessions.length && upcoming;
  const addAction = addToday && <div className="wk-celebration-action">{addToday}</div>;
  const todaySection = <ScheduleSection title={(oneOffOnly ? 'Расписание' : 'Сегодня') + (multiple ? ' · ' + countLabel(todaysSessions.length) : '')}
    actions={addAction}>
    {oneOffOnly && <span className="wk-day-card__tag">Сегодня · разовое занятие</span>}
    {featured && <div data-flash={app.flash === featured.id || undefined}>
      <ScheduledCard image={p.thumb} overline={workoutLabel(featured, today)} title={p.title} caption={p.meta}
        nudge={stage === 'shake'} onOpen={() => startSession(app, featured)} onMore={() => manageSession(featured)} />
    </div>}
    <div className="wk-session-stack">
      {todaysSessions.filter(session => session !== featured).map(session => <WorkoutRow key={session.id} app={app} session={session}
        resumeVariant={session === primaryResume ? 'primary' : 'secondary'}
        action={session.status === 'planned' ? <SessionMenu session={session} onClick={() => manageSession(session)} /> : undefined} />)}
    </div>
    {!todaysSessions.length && <p className="wk-secondary-sm">Сегодня без тренировки</p>}
  </ScheduleSection>;
  return <>
    {!oneOffOnly && <div className="wk-celebration-summary">
      <WeekSummary done={weekDone} total={weekPlanned} kind={p?.focus}
        caption={multiple ? 'Сегодня ' + countLabel(todaysSessions.length) + ' · ' + todaysSessions.reduce((sum, session) => sum + plans[session.key].minutes, 0) + ' минут'
          : p ? (weekDone ? 'Следующее' : 'Первое') + ' — сегодня, ' + p.minutes + ' минут'
          : primaryResume ? 'Продолжите сегодняшнюю тренировку'
          : upcoming ? 'Следующее — ' + relDate(parse(upcoming.day), today).toLowerCase() : 'На этой неделе всё'} />
    </div>}
    {firstUpcoming ? <UpcomingSection app={app} first /> : todaySection}
    <div className="wk-celebration-extras">
      {firstUpcoming && todaySection}
      <CancelledBlock app={app} day={todayKey} items={cancelledItems} />
      {planSaved && state.limits !== '' && <NoticeCard title={state.limits ? 'У вас указаны физические ограничения' : 'Уточните физические ограничения'}
        action={state.limits ? 'Посмотреть ограничения' : 'Уточнить ограничения'} onAction={() => go('limits')}>
        {state.limits ? 'Сверьте список упражнений с вашими ограничениями перед началом.' : 'Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом.'}
      </NoticeCard>}
      {completedToday && <UpcomingSection app={app} />}
      <HomeLinks app={app} compact={oneOffOnly} />
    </div>
  </>;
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
    {!sessions.length ? <DayCard title={setup?.title ?? title} tag={dayMonth(date) + ' · без тренировки'}
      caption={setup?.caption ?? (canAdd ? 'Обычные дни занятий · ' + daysWords(state.schedule.days) : 'Нет занятия на этот день')}>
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
        {sessions.map(session => <WorkoutRow key={session.id} ref={session.id === upcomingTarget ? destination : undefined}
          app={app} session={session} resumeVariant={single ? 'primary' : 'secondary'}
          action={session.status === 'planned' ? <SessionMenu session={session} onClick={() => manageSession(session)} /> : undefined}
          onMove={session.status === 'missed' ? () => manageSession(session) : undefined}
          moveVariant={single ? 'primary' : 'secondary'} />)}
      </div>
      {moved && <p className="wk-caption">Всего {sessions.reduce((sum, session) => sum + plans[session.key].minutes, 0)} минут</p>}
    </ScheduleSection></div>}
    <CancelledBlock app={app} day={day} />
    {!sessions.length && <UpcomingSection app={app} />}
    <HomeLinks app={app} compact={scheduled.length > 0} />
  </>;
}

/** Month opens over Home (1.9): the card drops from the week panel, the day dock rises from the bottom. Pull the bottom handle up to close. */
function MonthLayer({ app }) {
  const { state, today, todayKey, notify, selected, setSelected, monthOffset, setMonthOffset, monthDir, setMonthDir,
    moving, setMoving, closeMonth, moveSessions, selectSessions, openAdd, movedHint, setMovedHint, confirmPlaceDay } = app;
  const modal = useRef(null);
  const active = useIsPresent() && !app.sheet;
  useModalFocus(modal, active, closeMonth);
  const base = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const monthKey = iso(base).slice(0, 7);
  const sel = selected?.startsWith(monthKey) ? selected : monthOffset === 0 ? todayKey : iso(base);
  const weeks = buildMonth(state, today, base.getFullYear(), base.getMonth());
  const selDate = parse(sel);
  const sessions = sessionsOn(state, selDate, today);
  const first = sessions[0];
  const cancelledItems = cancelledSessionsOn(state, sel);
  const multiple = sessions.length > 1;
  const single = sessions.length === 1 ? first : null;
  const singleMissed = single?.status === 'missed';
  const singleCanStart = single?.status === 'planned' && sel === todayKey;
  const singleProgress = resumeWorkout(single?.entry);
  const hasPlan = hasScheduleOn(state.schedule, todayKey);
  const mayAdd = hasPlan && sel >= todayKey && sessions.length < DAY_LIMIT;
  const setup = !hasPlan && !sessions.some(session => session.status === 'missed') ? needsSchedule(state) : null;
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
      <IconButton icon="close" label="Свернуть календарь" variant="surface" onClick={closeMonth} />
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
        </div> : <div className="wk-month-layer__sessions"><DayDock dayKey={sel} variant={first?.status ?? 'free'} dateLabel={shortDate(selDate) + (sel === todayKey ? ' · сегодня' : '')}
          title={setup?.title ?? 'Свободный день'}
          caption={setup?.caption ?? (cancelled ? 'Остальные занятия остаются в расписании' : hasPlan && sel >= todayKey ? 'Можно добавить разовое занятие' : 'На этот день занятий нет')}
          onStart={singleCanStart ? () => startSession(app, single) : undefined}
          onResume={singleProgress ? () => app.resumeRun({ ...single.entry, sessionId: single.id }) : undefined}
          onMove={singleMissed ? () => app.manageSession(first) : undefined}
          setupLabel={setup?.label} onSetup={setup ? () => openAdd(sel) : undefined}>
          {first && <div className="wk-session-stack">
            {sessions.map(session => <WorkoutRow key={session.id} app={app} session={session} resume={false}
              action={session.status === 'planned' || multiple && (session.status === 'missed' || resumeWorkout(session.entry))
                ? <MonthSessionActions app={app} session={session} compactPlayback={multiple} /> : undefined} />)}
          </div>}
        </DayDock>
          {mayAdd && <Button size="medium" variant={first ? 'secondary' : 'primary'} block iconAfter="plus" onClick={() => openAdd(sel)}>
            {first ? 'Добавить ещё занятие' : 'Добавить занятие'}
          </Button>}
          <CancelledBlock app={app} day={sel} items={cancelledItems} />
        </div>}
      </div>
    </ElasticScroll>
  </motion.div>;
}

function MonthSessionActions({ app, session, compactPlayback }) {
  const resume = compactPlayback && resumeWorkout(session.entry);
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

/** Complex page (2.1): illustration hero with parallax, exercises on a white sheet, sticky start. */
function Complex({ app }) {
  const { state, today, plan, back, setSheet, startRun, view, toggleSaved, notify, go } = app;
  const p = plans[view?.key] ?? plan;
  const day = view?.day ? parse(view.day) : null;
  const session = day && sessionsOn(state, day, today).find(item => item.id === view.sessionId);
  const resumeEntry = session && resumeWorkout(session.entry);
  const future = session && session.day > app.todayKey;
  const missed = session?.status === 'missed';
  const catalog = view?.source === 'catalog';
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
      <ComplexCover image={p.cover} title={p.title} onBack={back} onShare={missed ? undefined : share}
        liked={state.saved.includes(p.key)} onLike={missed ? undefined : () => toggleSaved(p.key)}
        overline={view?.forSchedule ? 'Подбор для расписания' : catalog ? 'Подборки тренировок' : missed ? workoutLabel(session, today) : day ? relDate(day, today) : 'Разовое занятие'} imageStyle={{ y: imageY, scale: imageScale }}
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
    <div className="wk-sticky-cta">
      {view?.forSchedule ? <Button block onClick={() => app.chooseScheduleComplex(p.key)}>Выбрать для расписания</Button>
        : catalog ? hasScheduleOn(state.schedule, app.todayKey)
          ? <Button block icon="calendar" onClick={() => setSheet('place')}>Добавить в календарь</Button>
          : <Button block onClick={() => { app.draft.current = { planKey: p.key }; setSheet('schedule'); }}>{needsSchedule(state).label}</Button>
        : missed ? <Button block onClick={() => app.manageSession(session)}>Перенести занятие</Button>
        : future ? <Button block onClick={() => app.manageSession(session)}>Управлять занятием</Button>
        : resumeEntry ? <Button block onClick={() => app.resumeRun({ ...session.entry, sessionId: session.id })}>Продолжить тренировку</Button>
          : <Button block onClick={() => session?.status === 'done' ? startRun(p.key) : startRun(p.key, view?.day ?? undefined, null, view?.sessionId)}>
            {session?.status === 'done' ? 'Повторить тренировку' : 'Начать тренировку'}
          </Button>}
    </div>
  </Screen>;
}

/** Player (2.2 reps, 2.7 timer, 2.3 rest). Swipe the picture left/right to change exercise, tap it to pause. */
function Player({ app }) {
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
  const left = run.left ?? (resting ? REST : move.seconds ?? 0);
  const poster = shown.move.poster;
  const media = previewState ?? (failedPoster === poster ? 'error' : loadedPoster === poster ? 'ready' : 'loading');
  const loading = media === 'loading';
  const mediaError = media === 'error';
  const halted = run.paused || Boolean(sheet) || media !== 'ready';
  const retry = () => {
    setPreviewState(undefined);
    setFailedPoster(null);
    setLoadedPoster(null);
  };
  const closeUnavailable = () => returnToComplex(p.key, run.day, run.sessionId);
  const dragged = useRef(false);

  useEffect(() => {
    if (halted || run.finished) return undefined;
    const t = setTimeout(() => setRun(r => tick(r, steps)), 1000);
    return () => clearTimeout(t);
  }, [run, halted, steps, setRun]);
  useEffect(() => { if (run.done && !run.finished) finishRun({ ...run, done: undefined }); }, [run, finishRun]);

  const go = to => { haptic.select(); setRun(r => jump(r, steps, to)); };
  const complete = () => { haptic.success(); setRun(r => advance(r, steps, true)); };
  const skip = () => setRun(r => advance(r, steps, false));
  const startNow = () => { haptic.tap(); setRun(r => ({ ...r, phase: 'work', step: nextIndex, left: null, reps: null, timedStarted: false })); };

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

/** One second of the player clock. Timed steps complete themselves; rest flows into the next exercise. */
function tick(r, steps) {
  const next = { ...r, elapsed: r.elapsed + 1 };
  const step = steps[r.step];
  if (r.phase === 'rest') {
    const left = (r.left ?? REST) - 1;
    if (left === 3) haptic.tap();
    return left <= 0 ? { ...next, phase: 'work', step: nextWorkIndex(steps, r.completed, r.step, r.completedSides), left: null, reps: null, restTotal: null, timedStarted: false } : { ...next, left };
  }
  if (step.move.seconds) {
    const left = (r.left ?? step.move.seconds) - 1;
    if (left <= 0) { haptic.success(); return advance(next, steps, true); }
    return { ...next, left, timedStarted: true };
  }
  return next;
}
function advance(r, steps, done) {
  const step = steps[r.step];
  const completedSides = done ? [...new Set([...r.completedSides, r.step])] : r.completedSides;
  const allSidesDone = done && steps.every((item, index) => item.move.id !== step.move.id || completedSides.includes(index));
  const completed = allSidesDone ? [...new Set([...r.completed, step.move.id])] : r.completed;
  const nextIndex = nextWorkIndex(steps, completed, r.step, completedSides);
  const next = steps[nextIndex];
  const progress = { ...r, completed, completedSides, timedStarted: false };
  if (!next) return { ...progress, done: true };
  if (next.move.id === step.move.id) return { ...progress, step: nextIndex, phase: 'work', left: null, reps: null };
  return { ...progress, phase: 'rest', left: REST, restTotal: REST, reps: null };
}
function jump(r, steps, to) {
  const step = Math.max(0, Math.min(steps.length - 1, to));
  return { ...r, step, phase: 'work', left: null, reps: null, paused: false, timedStarted: false };
}

/** Result (2.8 / 2.8.1 / 2.15 / 2.14). Choosing «Тяжело» focuses on the details; other answers are saved at once. */
function Result({ app }) {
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
          <WorkoutRow app={app} session={next} tone="muted" overline={next.reminder && next.reminder !== 'off' ? 'Сегодня · в ' + next.reminder + ', можно раньше' : 'Сегодня'} />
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

function ScheduleSheet({ app }) {
  const { state, setState, today, sheet, setSheet, notify, draft, pickerDraft, go } = app;
  const editing = hasScheduleOn(state.schedule, app.todayKey);
  const plan = plans[draft.current?.planKey ?? state.schedule?.key] ?? app.plan;
  const [days, setDays] = useState(draft.current?.days ?? state.schedule?.days ?? [weekday(today)]);
  const [touched, setTouched] = useState(Boolean(state.schedule || draft.current));
  const nested = sheet === 'reminder-mode';
  const toggle = d => { setTouched(true); setDays(ds => ds.includes(d) ? ds.filter(x => x !== d) : [...ds, d]); };
  const close = () => { draft.current = null; setSheet(null); };
  const schedule = { days: days.slice().sort(), key: plan.key, ...(editing && state.schedule.endDate ? { endDate: state.schedule.endDate } : {}) };
  const { conflicts } = scheduleChange(state, schedule, today);
  const save = () => {
    if (!days.length || conflicts.length) return;
    setState(s => {
      const result = scheduleChange(s, schedule, today);
      if (result.conflicts.length) return s;
      return { ...result.next, focus: plan.focus, minutes: plan.minutes };
    });
    close(); haptic.success();
    if (editing) notify('Расписание сохранено: ' + daysLabel(days));
    else {
      if (app.expanded) app.closeMonth();
      if (app.screen !== 'home') app.home();
      app.setPlanNotice('progress');
    }
  };
  const selectMode = id => {
    setState(current => ({ ...current, reminderMode: id }));
    setSheet('schedule');
  };
  return <Sheet title={nested ? 'Напоминания' : 'Расписание'} onClose={close} divider={false}
    onBack={nested ? () => setSheet('schedule') : undefined} footer={!nested && <SheetFooter
      primary={editing ? 'Сохранить изменения' : 'Сохранить расписание'} onPrimary={save} disabled={!days.length || conflicts.length > 0} />}>
    {nested ? <>
      <div className="wk-sheet-section"><h3>Когда напомнить?</h3><p className="wk-secondary-sm">Напоминания появятся в разделе «Уведомления». Настройка «Не напоминать» действует на все занятия.</p></div>
      <ReminderModeOptions detailed selected={reminderMode(state).id} onSelect={selectMode} />
    </> : <>
      <div className="wk-sheet-section">
        <h3>В какие дни занимаемся?</h3>
        <p className="wk-secondary-sm">{editing
          ? 'Сейчас ' + state.schedule.days.length + ' ' + pluralize(state.schedule.days.length, 'день', 'дня', 'дней') + ' в неделю: ' + daysWords(state.schedule.days) + '. Изменения начнутся со следующего занятия.'
          : 'Рекомендуем 2–3 дня с перерывом между ними.'}</p>
      </div>
      <div className="wk-weekday-block">
        <div className="wk-weekdays" role="group" aria-label="Дни недели">
          {weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => toggle(i)} />)}
        </div>
        <ScheduleTip active={!touched && !nested && days.length === 1} column={weekday(today)} />
        {!days.length && <p className="wk-caption wk-weekday-note" role="status">Выберите хотя бы один день</p>}
      </div>
      {conflicts.length > 0 && <p className="wk-move-warning" role="status">
        Уже есть 3 занятия {conflicts.map(key => dayMonth(parse(key))).join(', ')}. Освободите место в календаре или выберите другие дни.
      </p>}
      <div>
        <SettingRow label="Комплекс" value={plan.title + ' · ' + plan.minutes + ' мин'} image={plan.cover} onClick={() => {
          draft.current = { days, planKey: plan.key };
          pickerDraft.current = null;
          setSheet(null);
          go('schedule-picker');
        }} />
        <SettingRow label="Напоминания" value={reminderMode(state).label}
          icon="profile-bell" divider={false} onClick={() => setSheet('reminder-mode')} />
      </div>
    </>}
  </Sheet>;
}

function SheetChoices({ options, selected, onSelect, label, mark = true }) {
  const id = useId();
  return <div className="wk-sheet-choices" role="radiogroup" aria-label={label}>
    {options.map(option => <OptionRow key={option.id} name={id} value={option.id} title={option.label ?? option.title}
      caption={option.caption} selected={selected === option.id} onSelect={() => { haptic.select(); onSelect(option.id); }} mark={mark} />)}
  </div>;
}

const sorts = [
  { id: 'short', label: 'Сначала короткие', caption: 'От 10 до 20 минут', compare: (a, b) => a.minutes - b.minutes },
  { id: 'long', label: 'Сначала длинные', caption: 'От 20 до 10 минут', compare: (a, b) => b.minutes - a.minutes },
  { id: 'easy', label: 'Меньше упражнений', caption: 'Сначала комплексы из трёх упражнений', compare: (a, b) => a.moves.length - b.moves.length },
  { id: 'saved', label: 'Сначала сохранённые', caption: 'Комплексы, отмеченные сердечком', compare: (a, b, saved) => Number(saved.includes(b.key)) - Number(saved.includes(a.key)) },
];

function collectionResults({ duration, workoutType, sort, state }) {
  const compare = sorts.find(item => item.id === sort).compare;
  return scheduleChoices
    .filter(p => !duration || (duration === 10 ? p.minutes <= 10 : p.minutes >= 15 && p.minutes <= 20))
    .filter(p => !workoutType || p.focus === workoutType)
    .sort((a, b) => compare(a, b, state.saved) || a.minutes - b.minutes || b.focus.localeCompare(a.focus));
}

const collectionCount = n => n + ' ' + pluralize(n, 'комплекс', 'комплекса', 'комплексов');

function Explore({ app }) {
  const { back, go, setSheet, duration, setDuration, workoutType, setWorkoutType, sort, openComplex } = app;
  const results = collectionResults(app);
  const order = sorts.find(item => item.id === sort).label;
  return <Screen app={app} className="wk-screen--account" onBack={back}>
    <ScreenHeader title="Подборки тренировок" onBack={back} action={
      <IconButton icon="heart" variant="plain" label="Сохранённые комплексы" onClick={() => go('saved')} />
    } />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-explore__content">
      <div className="wk-explore-filters">
        <CatalogFilter kind="duration" value={duration} onChange={setDuration} />
        <CatalogFilter kind="type" value={workoutType} onChange={setWorkoutType} />
      </div>
      <div className="wk-card wk-group"><ListRow icon="question" title="Как выбрать комплекс" onClick={() => setSheet('collection-help')} /></div>
      <section className="wk-section">
        <div className="wk-section__head wk-explore__results-header">
          <h2 aria-live="polite">{collectionCount(results.length)}</h2>
          {results.length > 1 && <Button variant="tertiary" size="compact" icon="sort" className="wk-catalog-order"
            aria-haspopup="dialog" aria-label={'Порядок комплексов: ' + order} onClick={() => setSheet('sort')}>{order}</Button>}
        </div>
        {results.map(p => <CollectionCard key={p.key} image={p.thumb} title={p.title} caption={p.meta}
          onClick={() => openComplex(p.key, null, null, false, 'catalog')} />)}
      </section>
    </ElasticScroll>
  </Screen>;
}

function SavedCollections({ app }) {
  const { state, back, openComplex, toggleSaved } = app;
  const results = state.saved.map(key => plans[key]).filter(Boolean);
  return <Screen app={app} className="wk-screen--account" onBack={back}>
    <ScreenHeader title="Сохранённые" onBack={back} />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-explore__content">
      {results.length ? <section className="wk-section">{results.map(p =>
        <CollectionCard key={p.key} image={p.thumb} title={p.title} caption={p.meta}
          onClick={() => openComplex(p.key, null, null, false, 'catalog')} action={<IconButton icon="heart-filled" variant="plain" label={'Убрать из сохранённых: ' + p.title}
            size={40} className="wk-collection-card__favorite" onClick={() => toggleSaved(p.key)} />} />)}</section>
        : <>
          <EmptyList icon="heart" title="Сохранённых комплексов пока нет">Чтобы сохранить комплекс, нажмите на сердечко в его карточке.</EmptyList>
          <Button block variant="secondary" onClick={back}>К подборкам</Button>
        </>}
    </ElasticScroll>
  </Screen>;
}

function SortSheet({ app }) {
  const [sort, setSort] = useState(app.sort);
  const close = () => app.setSheet(null);
  return <Sheet title="Порядок комплексов" onClose={close} divider={false}
    footer={<SheetFooter primary="Применить"
      onPrimary={() => { app.setSort(sort); close(); }} />}>
    <SheetChoices label="Порядок сортировки" options={sorts} selected={sort} onSelect={setSort} />
  </Sheet>;
}

const remindersForExtra = [
  { id: '09:00', label: 'Утром, в 9:00' },
  { id: '19:00', label: 'Вечером, в 19:00' },
  { id: 'off', label: 'Не напоминать' },
];
const reminderTime = time => time.startsWith('0') ? time.slice(1) : time;

function AddSessionSheet({ app }) {
  const { state, today, todayKey, selected, target, sheet, setSheet, commitExtra } = app;
  const day = target?.day ?? selected ?? todayKey;
  const date = parse(day);
  const now = day === todayKey;
  const existing = sessionsOn(state, date, today);
  const current = existing[0] && plans[existing[0].key];
  const [focus, setFocus] = useState(now && current?.focus === 'body' ? 'balance' : app.plan.focus);
  const [short, setShort] = useState(false);
  const [reminder, setReminder] = useState(now && current ? '19:00' : '09:00');
  const full = scheduleChoices.find(item => item.focus === focus);
  const plan = short ? plans[focus + '-10'] : full;
  const nested = sheet === 'add-reminder';
  const remindersOff = reminderMode(state).id === 'off';
  const repeat = now && current;
  const options = focuses.map(item => repeat
    ? { ...item, caption: item.id === current.focus ? 'Повторить ещё раз' : item.id === 'balance' ? 'Мягко разгрузит после силового' : item.caption }
    : item);
  if (now && current?.focus === 'body') options.reverse();
  const close = () => setSheet(null);
  const title = now ? (current ? 'Ещё одно занятие' : 'Занятие на сегодня') : 'Занятие на ' + dayMonth(date);
  return <Sheet title={nested ? 'Напоминание' : title} onClose={close}
    onBack={nested ? () => setSheet('add') : undefined} divider={false}
    footer={!nested && <SheetFooter primary={'Добавить на ' + (now ? 'сегодня' : dayMonth(date))}
      disabled={existing.length >= DAY_LIMIT} onPrimary={() => commitExtra(day, plan.key, reminder)} />}>
    {nested ? <>
      <div className="wk-sheet-section"><h3>Когда напомнить?</h3></div>
      <SheetChoices label="Время напоминания" mark={false} options={remindersForExtra} selected={reminder} onSelect={value => { setReminder(value); setSheet('add'); }} />
    </> : <>
      <div className="wk-sheet-section">
        <h3>{now ? 'Что добавим на сегодня?' : 'Что потренируем?'}</h3>
        <p className="wk-secondary-sm">{current ? 'Уже есть: ' + existing.map(item => plans[item.key].title + ' · ' + plans[item.key].minutes + ' мин').join(', ')
          : now ? 'Разовое занятие на сегодня' : 'Только ' + weekdayAccusative[weekday(date)] + ' — недельный план не изменится'}</p>
      </div>
      <SheetChoices label="Направление тренировки" mark={false} options={options} selected={focus} onSelect={setFocus} />
      <div className="wk-sheet-section"><h3>Сколько есть времени?</h3></div>
      <div className="wk-segmented" role="group" aria-label="Длительность">
        <button type="button" aria-pressed={short} onClick={() => { haptic.select(); setShort(true); }}>10 минут</button>
        <button type="button" aria-pressed={!short} onClick={() => { haptic.select(); setShort(false); }}>{full.minutes} минут</button>
      </div>
      <SettingRow label="Напоминание" trailing={remindersOff ? 'none' : 'chevron'} value={remindersOff ? 'Выключены в настройках' : reminder === 'off' ? 'Не напоминать' : (now ? 'Сегодня' : dayMonth(date)) + ' в ' + reminderTime(reminder)}
        icon="profile-bell" onClick={remindersOff ? undefined : () => setSheet('add-reminder')} divider={false} />
    </>}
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
            selected={item.key === key} onSelect={() => select(item.key)} onPreview={() => openComplex(item.key, null, null, true)} />)}
      </div>
    </ElasticScroll>
    <div className="wk-sticky-cta"><Button block disabled={!canConfirm} onClick={confirm}>{canConfirm ? `Выбрать · ${selected.minutes} мин` : 'Выберите комплекс'}</Button></div>
  </Screen>;
}

function ManageSheet({ app }) {
  const { state, today, todayKey, setSheet, sheet, target, setMoving, moveSessions, selectSessions, openMonth, expanded } = app;
  const day = target?.day ?? todayKey;
  const from = parse(day);
  const sessions = selectSessions(day, target?.ids);
  const onlyMove = sessions.some(session => session.status === 'missed');
  const moving = sheet === 'move' || onlyMove;
  const [to, setTo] = useState(moving ? app.initialActionDate : null);
  const session = sessions[0];
  const p = session && plans[session.key];
  const selection = { day, ids: sessions.map(item => item.id) };
  const multiple = sessions.length > 1;
  const startFrom = day < todayKey ? today : addDays(from, 1);
  const options = Array.from({ length: 3 }, (_, i) => addDays(startFrom, i));
  const sameWeek = options.every(d => weeksBetween(d, from) === 0);
  const destination = to ? sessionsOn(state, parse(to), today).length : 0;
  const close = () => setSheet(null);
  return <Sheet title={moving ? (multiple ? 'Перенести занятия' : 'Перенести занятие') : shortDate(from)} onClose={close} divider={false}
    onBack={moving && app.moveParent.current && !onlyMove ? () => { setTo(null); setSheet('manage'); } : undefined}
    footer={moving && <SheetFooter primary={to ? 'Перенести на ' + dayMonth(parse(to)) : 'Выберите день'} disabled={!to || !session}
      onPrimary={() => moveSessions(selection, to)} />}>
    {p ? <SessionSummary image={p.thumb} overline={moving ? shortDate(from) : undefined}
      title={multiple ? countLabel(sessions.length) : p.title}
      caption={multiple ? sessions.map(item => plans[item.key].title).join(' · ') : (session.status === 'missed' ? 'Пропущено · ' : 'Запланировано · ') + p.minutes + ' мин'} />
      : <p className="wk-secondary-sm">Занятие уже недоступно.</p>}
    {session && (moving ? <>
      <div className="wk-sheet-section"><h3>На какой день?</h3><p className="wk-secondary-sm">{sameWeek ? 'Ближайшие дни на этой неделе' : 'Ближайшие дни'}</p></div>
      <div className="wk-date-options">
        {options.map(date => {
          const key = iso(date);
          const count = sessionsOn(state, date, today).length;
          const full = count + sessions.length > DAY_LIMIT;
          return <DateOption key={key} weekday={weekdayTitle[weekday(date)]} date={date.getDate()}
            state={full ? 'busy' : to === key ? 'selected' : 'free'} note={count ? countLabel(count) : undefined} onClick={() => setTo(key)} />;
        })}
        <DateOption state="other" onClick={() => { close(); setMoving(selection); if (!expanded) openMonth(day); }} />
      </div>
      {destination > 0 && <p className="wk-move-warning"><Icon name="info" size={18} />На {dayMonth(parse(to))} уже запланировано {countLabel(destination)}.</p>}
    </> : <div className="wk-action-list">
      {session.status === 'planned' && !multiple && <ActionRow icon="sort" title="Заменить комплекс" caption="Только на этот день" onClick={() => setSheet('replace')} />}
      <ActionRow icon="reminder-calendar" title="Перенести на другой день" caption="Покажем ближайшие дни" onClick={() => setSheet('move')} />
      <ActionRow icon="trash" title="Отменить занятие" caption="Остальные дни плана не изменятся" destructive onClick={() => app.manageSession(session, 'confirm-cancel')} />
    </div>)}
  </Sheet>;
}

function ReplaceSheet({ app }) {
  const { selected, target, todayKey, selectSessions, setSheet, replaceComplex } = app;
  const day = target?.day ?? selected ?? todayKey;
  const session = selectSessions(day, target?.ids).find(item => item.status === 'planned');
  const [picked, setPicked] = useState(session?.key);
  const optionsId = useId();
  const date = dayMonth(parse(day));
  return <Sheet title="Заменить комплекс" onClose={() => setSheet(null)} onBack={() => setSheet('manage')} divider={false}
    footer={<SheetFooter primary={'Заменить на ' + date} disabled={!session || !picked || picked === session.key}
      onPrimary={() => replaceComplex(session, picked)} />}>
    {session ? <>
      <div className="wk-sheet-section"><h3>Что будет {date}?</h3>
        <p className="wk-secondary-sm">Комплекс изменится только на эту дату.</p></div>
      <div className="wk-sheet-choices">
        {scheduleChoices.map(item => <OptionRow key={item.key} name={optionsId} value={item.key} image={item.thumb} title={item.title}
          caption={item.key === session.key ? 'Сейчас в этот день · ' + item.minutes + ' мин' : item.meta}
          selected={picked === item.key} mark={false} onSelect={() => { haptic.select(); setPicked(item.key); }} />)}
      </div>
    </> : <p className="wk-secondary-sm">Занятие уже недоступно.</p>}
  </Sheet>;
}

function PlaceSheet({ app }) {
  const { state, today, todayKey, view, setSheet, placeComplex, pickPlaceDay } = app;
  const p = plans[view?.key] ?? app.plan;
  const [to, setTo] = useState(app.initialActionDate);
  const options = Array.from({ length: 3 }, (_, i) => addDays(today, i));
  const busy = to ? sessionsOn(state, parse(to), today).length : 0;
  const label = key => key === todayKey ? 'сегодня' : dayMonth(parse(key));
  const mode = reminderMode(state).id;
  return <Sheet title="Добавить в календарь" onClose={() => setSheet(null)} divider={false}
    footer={<SheetFooter primary={to ? 'Добавить на ' + label(to) : 'Выберите день'} disabled={!to || busy >= DAY_LIMIT}
      onPrimary={() => placeComplex(p.key, to)} />}>
    <SessionSummary image={p.thumb} overline="Разовое занятие" title={p.title} caption={p.meta} />
    <div className="wk-sheet-section"><h3>На какой день?</h3>
      <p className="wk-secondary-sm">{to && to !== todayKey && mode !== 'off' ? 'Напомним в 9:00 в день занятия.' : 'Добавим отдельное занятие в расписание.'}</p>
    </div>
    <div className="wk-date-options">
      {options.map((date, i) => {
        const key = iso(date);
        const count = sessionsOn(state, date, today).length;
        return <DateOption key={key} weekday={i === 0 ? 'Сегодня' : weekdayTitle[weekday(date)]} date={date.getDate()}
          state={count >= DAY_LIMIT ? 'busy' : to === key ? 'selected' : 'free'} note={count ? countLabel(count) : undefined} onClick={() => setTo(key)} />;
      })}
      <DateOption state="other" onClick={() => pickPlaceDay(p.key)} />
    </div>
    {busy > 0 && <p className="wk-move-warning"><Icon name="info" size={18} />
      {to === todayKey ? 'Сегодня' : dayMonth(parse(to))} уже запланировано {countLabel(busy)}.
    </p>}
  </Sheet>;
}

function PlaceDateConfirm({ app }) {
  const { state, today, todayKey, target, view, setSheet, pickPlaceDay, placeComplex } = app;
  const day = target?.day ?? todayKey;
  const date = parse(day);
  const p = plans[view?.key] ?? app.plan;
  const full = sessionsOn(state, date, today).length >= DAY_LIMIT;
  const dayName = weekdayFull[weekday(date)];
  return <Sheet title="Добавить в календарь" divider={false} onClose={() => setSheet(null)} onBack={() => pickPlaceDay(p.key, day)}
    footer={<SheetFooter primary="Добавить занятие" disabled={full} onPrimary={() => placeComplex(p.key, day)} />}>
    <SessionSummary image={p.thumb} overline="Разовое занятие" title={p.title} caption={p.meta} />
    <div className="wk-sheet-section">
      <h3>{dayName[0].toUpperCase() + dayName.slice(1)}, {dayMonth(date)}</h3>
      <p className="wk-secondary-sm">{full ? 'На этот день уже запланировано три занятия.' : 'Добавим одно занятие. Расписание на другие дни сохранится.'}</p>
    </div>
  </Sheet>;
}

function CancelDialog({ app }) {
  const day = app.target?.day ?? app.todayKey;
  const session = app.selectSessions(day, app.target?.ids)[0];
  const close = () => app.setSheet(null);
  if (!session) return null;
  return <ConfirmDialog title={'Отменить занятие ' + dayMonth(parse(day)) + '?'}
    onCancel={close} onConfirm={() => app.cancelSession(day, session.id)}>
    {shortDate(parse(day))} · {plans[session.key].title}. Остальные дни плана останутся.
  </ConfirmDialog>;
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
      <Button block variant="secondary" onClick={() => { setSheet(null); setRun(r => ({ ...r, phase: 'work', left: null, reps: null, paused: false, timedStarted: false })); }}>Начать упражнение заново</Button>
      <Button block variant="secondary" onClick={() => { setSheet(null); setRun(r => ({ ...advance(r, steps, false), paused: false })); }}>Пропустить упражнение</Button>
      <Button block variant="tertiary" className="wk-button--danger-text" onClick={() => finishRun(run)}>Завершить тренировку</Button>
    </ElasticScroll>} />;
}

function TechniqueSheet({ app, id }) {
  const { setSheet } = app;
  const move = Object.values(plans).flatMap(p => p.moves).find(m => m.id === id);
  return <Sheet title="Техника упражнения" divider={false} scrimClassName="wk-technique__scrim" onClose={() => setSheet(null)}
    footer={<SheetFooter primary="Закрыть" onPrimary={() => setSheet(null)} />}>
    <div className="wk-technique__heading">
      <h3>{move.techniqueTitle}</h3>
      <p className="wk-technique__dose">{move.seconds && <Icon name="time" size={14} />}{move.techniqueDose}</p>
    </div>
    <LoadingImage className="wk-technique__media" src={move.techniquePoster ?? move.poster} alt={move.name} />
    <ol className="wk-technique__steps" role="list">{move.steps.map((step, index) => <li key={step}>
      <span className="wk-technique__step-number" aria-hidden="true">{index + 1}</span>
      <span>{step}</span>
    </li>)}</ol>
  </Sheet>;
}
