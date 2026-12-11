import { lazy, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import './workouts.css';
import './app.css';
import './onboarding.css';
import { Button } from './components/Button';
import { ComplexPickCard, NoticeCard } from './components/Cards';
import { ElasticScroll } from './components/ElasticScroll';
import { Icon } from './components/Icon';
import { LoadingImage } from './components/LoadingImage';
import { Onboarding } from './components/Onboarding';
import { Toast } from './components/Popup';
import { WorkoutTimeFields, useWorkoutTiming } from './components/WorkoutTimeFields';
import { ReminderModeOptions } from './components/ReminderModeOptions';
import { Screen, ScreenHeader } from './components/Screen';
import { ActionRow, ChoiceChip, ConfirmDialog, DateOption, OptionRow, ScheduleTip, SessionSummary, SettingRow, Sheet, SheetFooter, WeekdayToggle } from './components/Sheet';
import { addDays, addSession, buildWeek, DAY_LIMIT, dismissCancellation, findUpcomingSession, hasScheduleOn, iso, parse,
  recordCancellation, removeSession, restoreCancellation, scheduleChange, sessionsOn, undoDismissedCancellation, weekday, weekdayFull, weekdayTitle } from './calendar';
import { catalogScreens, catalogSorts, collectionCount, collectionResults, scheduleChoices, showCatalogControls } from './catalog';
import { catalogPlans, focuses, plans, pluralize, stepsFor } from './data';
import { haptic } from './motion';
import { useBackNavigation } from './navigation';
import { reminderMode, reminderItems, withScheduleUpdate } from './reminders';
import { resumeWorkout, workoutCheckpoint } from './resume';
import { scheduleArt } from './scheduleArt';
import { countLabel, dayMonth, daysLabel, daysWords, shortDate, weeksBetween } from './scheduleText';
import { Home, MonthLayer } from './screens/CalendarScreens';
import { DeferredScreen } from './screens/DeferredScreen';
import { emptyState, readStoredState, STORAGE_KEY } from './state';
import { advanceWorkout, clock2 } from './workoutProgress';
import { canScheduleReminderAt, canScheduleWorkoutAt, earliestWorkoutTime } from './workoutTiming';

export { emptyState } from './state';

const isCatalogPlaceSheet = sheet => sheet === 'place' || sheet === 'place-confirm';
const needsScheduleForSheet = (sheet, source) =>
  sheet === 'add' || sheet === 'add-pick' || (source !== 'catalog' && isCatalogPlaceSheet(sheet));
const occupiedWorkoutTimes = sessions => sessions.filter(session => session.time &&
  (session.status === 'planned' || session.status === 'partial' && !session.entry.leftUnfinished)).map(session => session.time);

const pickerArt = { 'body-20': scheduleArt.body, 'body-10': scheduleArt.short, 'balance-15': scheduleArt.balance, 'balance-10': scheduleArt.balance };
const scheduleCatalog = [...scheduleChoices, ...catalogPlans.filter(plan => !scheduleChoices.includes(plan))];
const scheduleDurations = [...new Set(scheduleCatalog.map(plan => plan.minutes))].sort((a, b) => a - b);
const lazyScreen = (load, name) => lazy(() => load().then(screens => ({ default: screens[name] })));
const loadAccount = () => import('./components/Account');
const loadCatalog = () => import('./screens/CatalogScreens');
const loadWorkout = () => import('./screens/WorkoutScreens');
const deferredScreens = {
  profile: lazyScreen(loadAccount, 'ProfileScreen'),
  limits: lazyScreen(loadAccount, 'LimitsScreen'),
  'edit-limit': lazyScreen(loadAccount, 'LimitEditor'),
  measurements: lazyScreen(loadAccount, 'MeasurementsScreen'),
  'edit-measurements': lazyScreen(loadAccount, 'MeasurementsEditor'),
  reminders: lazyScreen(loadAccount, 'RemindersScreen'),
  'reminder-settings': lazyScreen(loadAccount, 'ReminderSettings'),
  ...Object.fromEntries([...catalogScreens].map(screen => [screen, lazyScreen(loadCatalog, 'WorkoutCatalog')])),
  saved: lazyScreen(loadCatalog, 'SavedCollections'),
  complex: lazyScreen(loadWorkout, 'Complex'),
  player: lazyScreen(loadWorkout, 'Player'),
  result: lazyScreen(loadWorkout, 'Result'),
};

function useStoredState(initial, persist) {
  const [state, setState] = useState(() => {
    if (initial) return { ...emptyState, ...initial };
    if (!persist) return emptyState;
    return readStoredState() ?? { ...emptyState, scheduleCapacityVersion: 1 };
  });
  useEffect(() => { if (persist) try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ } }, [state, persist]);
  return [state, setState];
}

/** «Тренировки» mini app. All screens are assembled from the workouts design-system components. */
export function WorkoutsApp({ today: todayProp, initialState, initialScreen = 'home', initialSheet = null, initialRun, initialSelected = null, persist = true,
  wide = false, insets, mediaState, initialView = null, initialFilter = null, initialPlanNotice = null, initialCelebration = null, showWelcome = false, initialOnboarding,
  initialTarget = null, initialActionDate = null, initialMoving = null, initialMovedHint = null }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (todayProp instanceof Date) return;
    let timer;
    const updateClock = () => {
      clearTimeout(timer);
      const current = new Date();
      setNow(previous => Math.floor(previous.getTime() / 60_000) === Math.floor(current.getTime() / 60_000) ? previous : current);
      timer = setTimeout(updateClock, 60_000 - current.getTime() % 60_000);
    };
    updateClock();
    document.addEventListener('visibilitychange', updateClock);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', updateClock);
    };
  }, [todayProp]);
  const todayKey = typeof todayProp === 'string' ? todayProp : iso(todayProp ?? now);
  const today = useMemo(() => parse(todayKey), [todayKey]);
  const clock = useMemo(() => {
    if (todayProp instanceof Date) return todayProp;
    if (!todayProp) return now;
    const value = new Date(today);
    value.setHours(now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds());
    return value;
  }, [today, todayProp, now]);
  const stored = persist && !initialState;
  const [state, setState] = useStoredState(initialState, stored);
  /** Pull-to-refresh: re-read saved progress and roll «today» over if the date changed while the app was open. */
  const refresh = useCallback(async () => {
    if (stored) {
      const saved = readStoredState();
      if (saved) setState(saved);
    }
    setNow(new Date());
  }, [stored, setState]);
  const [stack, setStack] = useState(() => {
    if (initialScreen === 'welcome' || (showWelcome && !state.welcomed && !state.schedule && !state.history.length)) return ['welcome'];
    if (initialScreen === 'explore' && typeof initialFilter === 'string') return ['home', 'explore', 'catalog-topic'];
    if (initialScreen === 'saved') return ['home', 'explore', 'saved'];
    if (initialScreen === 'edit-measurements') return ['home', 'measurements', initialScreen];
    return initialScreen === 'home' || initialScreen === 'month' ? ['home'] : ['home', initialScreen];
  });
  const [dir, setDir] = useState(0);
  const screen = stack.at(-1);
  const Deferred = deferredScreens[screen];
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
  const [sheet, setVisibleSheet] = useState(() => needsScheduleForSheet(initialSheet, initialView?.source) && !hasScheduleOn(state.schedule, todayKey) ? 'schedule' : initialSheet);
  const moveParent = useRef(initialSheet === 'move');
  function setSheet(next) {
    if (next === 'move' && sheet !== 'move') moveParent.current = sheet === 'manage';
    setVisibleSheet(needsScheduleForSheet(next, view?.source) && !hasScheduleOn(state.schedule, todayKey) ? 'schedule' : next);
  }
  const [toast, setToast] = useState(null);
  const [workoutSwipe, setWorkoutSwipe] = useState(null);
  const [workoutDragging, setWorkoutDragging] = useState(false);
  const [selected, setSelectedRaw] = useState(() => initialSelected ?? (initialScreen === 'month' ? todayKey : null));
  const [weekOffset, setWeekOffset] = useState(() => initialSelected ? weeksBetween(parse(initialSelected), today) : 0);
  const [weekDir, setWeekDir] = useState(0);
  const [monthOffset, setMonthOffset] = useState(() => (initialMonthYear - today.getFullYear()) * 12 + initialMonth - 1 - today.getMonth());
  const [monthDir, setMonthDir] = useState(0);
  useEffect(() => { setWorkoutSwipe(null); }, [screen, sheet, expanded, selected, weekOffset, monthOffset]);
  useEffect(() => {
    if (!workoutSwipe) return undefined;
    const closeOnEscape = event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setWorkoutSwipe(null);
    };
    document.addEventListener('keydown', closeOnEscape, true);
    return () => document.removeEventListener('keydown', closeOnEscape, true);
  }, [workoutSwipe]);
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
  const [exploreTopic, setExploreTopic] = useState(typeof initialFilter === 'string' ? initialFilter : null);
  const [exploreShort, setExploreShort] = useState(initialFilter === 10);
  const [exploreNoMat, setExploreNoMat] = useState(false);
  const [exploreSupport, setExploreSupport] = useState(false);
  const [exploreQuery, setExploreQuery] = useState('');
  const [sort, setSort] = useState(null);
  const hasCatalogControls = Boolean(exploreQuery.trim() || exploreShort || exploreNoMat || exploreSupport || sort);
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

  const plan = plans[state.schedule?.key] ?? plans[state.focus + '-' + state.minutes] ?? plans['body-20'];
  const thisWeek = useMemo(() => buildWeek(state, today), [state, today]);
  const week = useMemo(() => weekOffset ? buildWeek(state, today, weekOffset) : thisWeek, [state, today, weekOffset, thisWeek]);
  const todaysSessions = thisWeek[weekday(today)].sessions;
  const upcoming = useMemo(() => findUpcomingSession(state, today), [state, today]);
  const { weekPlanned, weekDone } = useMemo(() => {
    const sessions = thisWeek.flatMap(day => day.sessions);
    return { weekPlanned: sessions.length, weekDone: sessions.filter(session => session.status === 'done').length };
  }, [thisWeek]);

  const style = {};
  for (const edge of ['top', 'bottom']) if (Number.isFinite(insets?.[edge])) style['--wk-safe-' + edge] = insets[edge] + 'px';

  function resetCatalogControls() {
    setExploreQuery('');
    setExploreShort(false);
    setExploreNoMat(false);
    setExploreSupport(false);
    setSort(null);
  }

  function openCatalog() {
    resetCatalogControls();
    go('explore');
  }

  function openTopic(id) {
    setExploreTopic(id);
    go('catalog-topic');
  }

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
      ...(session?.entry?.leftUnfinished ? { reopenEntry: session.entry } : {}),
    };
    if (state.limits) {
      setPendingRun(next);
      setSheet('start-limits');
    } else beginRun(next);
  }

  function beginRun(next) {
    const { reopenEntry, ...active } = next;
    if (reopenEntry) setState(current => ({ ...current, history: current.history.map(entry => entry === reopenEntry
      ? { ...entry, sessionId: active.sessionId, leftUnfinished: false, savedAt: todayProp ? clock.getTime() : Date.now() } : entry) }));
    setPendingRun(null); setRun(active);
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
        total: p.moves.length, checkpoint, savedAt: todayProp ? clock.getTime() : Date.now() };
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
  function leaveUnfinished(session) {
    const original = session.entry;
    const entry = { ...original, sessionId: session.id, leftUnfinished: true };
    setState(current => ({ ...current, history: current.history.map(item => item === original ? entry : item) }));
    setSheet(null);
    notify('Занятие оставлено незавершённым', { label: 'Вернуть', run: () => setState(current => ({
      ...current, history: current.history.map(item => item === entry ? original : item),
    })) });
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
  function cancelSession(day, id, { withHaptic = true } = {}) {
    const session = selectSessions(day, id ? [id] : null)[0];
    if (!session) return;
    if (session.status === 'missed') {
      manageSession(session);
      return;
    }
    setState(s => withScheduleUpdate(recordCancellation(removeSession(s, session), session), 'cancelled', day, null, todayKey, session));
    setSheet(null);
    if (withHaptic) haptic.warning();
    notify('Занятие ' + dayMonth(parse(day)) + ' отменено', { label: 'Вернуть', run: () => {
      setState(current => restoreCancellation(current, day, session.id, today) ?? current);
      setFlash(session.id);
    } });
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
    if (view?.source !== 'catalog' && !hasScheduleOn(state.schedule, todayKey)) {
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
      const { id, key, oneOff, time, reminder, reminderLead, entry } = session;
      const moved = addSession(removeSession(next, session), to, {
        id, key, oneOff, ...(time ? { time } : {}), reminder, ...(reminderLead ? { reminderLead } : {}), movedFrom: selection.day,
      });
      if (entry?.completed || entry?.checkpoint) moved.history = [{ ...entry, day: to, sessionId: id }, ...moved.history];
      return withScheduleUpdate(moved, 'moved', selection.day, to, todayKey, session);
    }, current));
    setSheet(null); setMoving(null);
    showWeekDay(to);
    setFlash(sessions[0].id);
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
  function commitExtra(day, key, { time, remind, reminderLead }, fromCatalog = false) {
    if (!fromCatalog && !hasScheduleOn(state.schedule, todayKey)) {
      setMoving(null);
      setSheet('schedule');
      return;
    }
    if (day < todayKey || sessionsOn(state, parse(day), today).length >= DAY_LIMIT) {
      notify('Для этого дня нельзя добавить занятие');
      return;
    }
    if (!canScheduleWorkoutAt(time, earliestWorkoutTime(day, clock))) {
      notify('Выберите время позже или добавьте занятие без времени');
      return;
    }
    if (time && remind && !canScheduleReminderAt(day, time, reminderLead, clock)) {
      notify('Выберите время напоминания, которое ещё не прошло');
      return;
    }
    const id = 'one-off:' + crypto.randomUUID();
    setState(current => {
      if ((!fromCatalog && !hasScheduleOn(current.schedule, todayKey)) || sessionsOn(current, parse(day), today).length >= DAY_LIMIT) return current;
      const reminder = time && remind ? time : 'off';
      const settings = reminder !== 'off' && reminderMode(current).id === 'off'
        ? { ...current, reminderMode: 'day' } : current;
      return addSession(settings, day, { id, key, oneOff: true, time: time || null, reminder,
        ...(reminder !== 'off' && reminderLead ? { reminderLead } : {}) });
    });
    if (screen !== 'home' || moving?.placeKey) home();
    setSheet(null); setMoving(null); showWeekDay(day); setFlash(id);
    if (expanded) {
      const date = parse(day);
      setMonthOffset((date.getFullYear() - today.getFullYear()) * 12 + date.getMonth() - today.getMonth());
    }
    haptic.success(); notify('Занятие добавлено на ' + dayMonth(parse(day)));
  }
  function toggleSaved(key) {
    const on = state.saved.includes(key);
    setState(s => ({ ...s, saved: on ? s.saved.filter(k => k !== key) : [...s.saved, key] }));
    notify(on ? 'Комплекс убран' : 'Комплекс сохранён', on ? {
      label: 'Вернуть', run: () => setState(s => ({ ...s, saved: s.saved.includes(key) ? s.saved : [...s.saved, key] })),
    } : undefined, 'success');
  }

  const reminders = useMemo(() => reminderItems(state, today), [state, today]);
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
      const parent = backToManage ? 'manage' : { replace: 'manage', 'reminder-mode': 'schedule', 'add-pick': 'add' }[sheet];
      if (sheet === 'schedule') draft.current = null;
      setSheet(parent ?? null);
      return;
    }
    if (workoutSwipe) { setWorkoutSwipe(null); return; }
    if (moving && !moving.placeKey) { setMoving(null); return; }
    if (expanded) { closeMonth(); return; }
    if (screen === 'player') { setSheet('pause'); return; }
    if (screen === 'result') { home(); return; }
    if (showCatalogControls(screen, exploreTopic) && hasCatalogControls) { resetCatalogControls(); return; }
    back();
    if (screen === 'schedule-picker') setSheet('schedule');
  }

  useBackNavigation(stored, Boolean(sheet || workoutSwipe || expanded || (screen !== 'home' && stack.length > 1)), goBackInApp);

  const app = { state, setState, today, todayKey, clock, plan, week, todaysSessions, upcoming, weekPlanned, weekDone, go, back, home, sheet, setSheet, moveParent, notify,
    selected, setSelected, weekOffset, setWeekOffset, weekDir, setWeekDir, monthOffset, setMonthOffset, monthDir, setMonthDir, moving, setMoving,
    target, setTarget, view, run, setRun, startRun, resumeRun, finishRun, openComplex, chooseScheduleComplex, returnToComplex, openMonth, closeMonth,
    manageSession, selectSessions, cancelSession, restoreCancelled, deleteCancelled, leaveUnfinished, replaceComplex, pickPlaceDay, confirmPlaceDay, flash, moveSessions, openAdd, commitExtra, toggleSaved, showWeekDay,
    workoutSwipe, setWorkoutSwipe, workoutDragging, setWorkoutDragging,
    sort, setSort, showUpcomingSession, upcomingTarget, setUpcomingTarget, goBackInApp, openCatalog, openTopic, exploreTopic,
    exploreShort, setExploreShort, exploreNoMat, setExploreNoMat, exploreSupport, setExploreSupport, exploreQuery, setExploreQuery,
    hasCatalogControls, resetCatalogControls,
    mediaState, screen, expanded, draft, pickerDraft, dir, refresh, reminders, readReminder, readAllReminders, showCalendarDay, movedHint, setMovedHint, planNotice, setPlanNotice, celebration, setCelebration,
    initialActionDate };

  return <MotionConfig reducedMotion="user">
    <div className="wk-root wk-app" data-wide={wide || undefined} style={style}>
      <div className="wk-app__frame" onPointerDownCapture={event => {
        if (workoutSwipe && event.target.closest('[data-swipe-card]')?.dataset.swipeCard !== workoutSwipe.id) setWorkoutSwipe(null);
      }} onScrollCapture={() => { if (workoutSwipe) setWorkoutSwipe(null); }}>
        <AnimatePresence initial={false} custom={dir}>
          {screen === 'home' && <Home key="home" app={app} safeTop={Number.isFinite(insets?.top) ? insets.top : 0} />}
          {screen === 'welcome' && <Welcome key="welcome" app={app} initial={initialOnboarding} />}
          {screen === 'schedule-picker' && <SchedulePicker key="schedule-picker" app={app} />}
          {Deferred && ((screen !== 'player' && screen !== 'result') || run) &&
            <DeferredScreen key={screen} app={app} component={Deferred} />}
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
          {(sheet === 'add' || sheet === 'add-pick') && <AddSessionSheet key="add" app={app} />}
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
          {sheet === 'start-limits' && pendingRun && <Sheet key="start-limits" title="Учтите ограничения" divider={false}
            onClose={() => { setPendingRun(null); setSheet(null); }}
            footer={<SheetFooter divider={false} primary={pendingRun.completed.length || pendingRun.completedSides.length || pendingRun.left != null ? 'Продолжить тренировку' : 'Начать тренировку'}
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

function SortSheet({ app }) {
  const [sort, setSort] = useState(app.sort ?? catalogSorts[0].id);
  const close = () => app.setSheet(null);
  return <Sheet title="Сортировка" onClose={close} divider={false}
    footer={<SheetFooter primary={'Показать ' + collectionCount(collectionResults(app, sort).length)}
      onPrimary={() => { app.setSort(sort); close(); }} />}>
    <div className="wk-sheet-section"><h3>Как показать комплексы?</h3><p className="wk-secondary-sm">Фильтры останутся как есть</p></div>
    <SheetChoices options={catalogSorts} selected={sort} onSelect={setSort} label="Порядок сортировки" />
  </Sheet>;
}

function AddSessionSheet({ app }) {
  const { state, today, todayKey, selected, target, sheet, setSheet, commitExtra } = app;
  const day = target?.day ?? selected ?? todayKey;
  const date = parse(day);
  const now = day === todayKey;
  const existing = sessionsOn(state, date, today);
  const current = existing[0] && plans[existing[0].key];
  const [key, setKey] = useState(() => now && current?.focus === 'body' ? 'balance-15' : app.plan.key);
  const [picked, setPicked] = useState(key);
  const timing = useWorkoutTiming(day, reminderMode(state).id === 'off', '', app.clock);
  const choicesId = useId();
  const plan = plans[key];
  const choosing = sheet === 'add-pick';
  const close = () => setSheet(null);
  const returnToAdd = () => setSheet('add');
  const openPicker = () => { setPicked(key); setSheet('add-pick'); };
  const confirmPick = () => { setKey(picked); returnToAdd(); };
  const title = now ? (current ? 'Ещё одно занятие' : 'Занятие на сегодня') : 'Занятие на ' + dayMonth(date);
  return <Sheet title={choosing ? 'Выберите комплекс' : title} onClose={close} onBack={choosing ? returnToAdd : undefined} divider={false}
    footer={choosing
      ? <SheetFooter primary="Выбрать комплекс" divider={false} onPrimary={confirmPick} />
      : <SheetFooter primary={'Добавить на ' + (now ? 'сегодня' : dayMonth(date))} divider={false}
        disabled={existing.length >= DAY_LIMIT || !timing.valid} onPrimary={() => commitExtra(day, key, timing)} />}>
    {choosing ? <>
      <div className="wk-add-complex__choices" role="radiogroup" aria-label="Комплекс для разового занятия">
        {scheduleCatalog.map(item => <ComplexPickCard key={item.key} name={choicesId} value={item.key} title={item.title} image={item.thumb}
          meta={item.meta} selected={item.key === picked} onSelect={() => { haptic.select(); setPicked(item.key); }} />)}
      </div>
      <details className="wk-add-complex__exercises" key={picked}>
        <summary>Упражнения в выбранном комплексе</summary>
        <ol>{plans[picked].moves.map(move => <li key={move.id}>{move.name}</li>)}</ol>
      </details>
    </> : <>
      <SettingRow className="wk-add-complex" label="Выбрать комплекс" value={plan.title + ' · ' + plan.minutes + ' мин'}
        image={plan.thumb} divider={false} onClick={openPicker} />
      <WorkoutTimeFields timing={timing} occupiedTimes={occupiedWorkoutTimes(existing)} />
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
        {[null, ...scheduleDurations].map(minutes => <ChoiceChip key={minutes ?? 'all'} selected={filter === minutes}
          onClick={() => filterBy(minutes)}>{minutes ? minutes + ' мин' : 'Все'}</ChoiceChip>)}
      </div>
      <div className="wk-schedule-picker__list">
        {scheduleCatalog.filter(item => !filter || item.minutes === filter).map((item, index) =>
          <ComplexPickCard key={item.key} name={optionsId} value={item.key} title={item.title} image={pickerArt[item.key] ?? item.catalogCover} priority={index === 0}
            minutes={item.minutes} meta={item.meta.split(' · ')[1] + ' · ' + (item.setupLabel || 'без инвентаря')}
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
      caption={multiple ? sessions.map(item => plans[item.key].title).join(' · ')
        : (session.status === 'missed' ? 'Пропущено · ' : session.status === 'partial' ? 'Незавершено · ' : 'Запланировано · ') + p.minutes + ' мин'} />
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
      {session.status === 'partial' && !session.entry.leftUnfinished && <ActionRow icon="clock" title="Оставить незавершённой"
        caption="Прогресс сохранится в итогах дня" onClick={() => app.leaveUnfinished(session)} />}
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
        {scheduleCatalog.map(item => <OptionRow key={item.key} name={optionsId} value={item.key} image={item.thumb} title={item.title}
          caption={item.key === session.key ? 'Сейчас в этот день · ' + item.minutes + ' мин' : item.meta}
          selected={picked === item.key} mark={false} onSelect={() => { haptic.select(); setPicked(item.key); }} />)}
      </div>
    </> : <p className="wk-secondary-sm">Занятие уже недоступно.</p>}
  </Sheet>;
}

function PlaceSheet({ app }) {
  const { state, today, todayKey, view, setSheet, commitExtra, pickPlaceDay } = app;
  const p = plans[view?.key] ?? app.plan;
  const [to, setTo] = useState(app.initialActionDate);
  const options = Array.from({ length: 3 }, (_, i) => addDays(today, i));
  const sessions = to ? sessionsOn(state, parse(to), today) : [];
  const busy = sessions.length;
  const label = key => key === todayKey ? 'сегодня' : dayMonth(parse(key));
  const timing = useWorkoutTiming(to, reminderMode(state).id === 'off', '', app.clock);
  return <Sheet title="Добавить в календарь" onClose={() => setSheet(null)} divider={false}
    footer={<SheetFooter primary={to ? 'Добавить на ' + label(to) : 'Выберите день'} disabled={!to || busy >= DAY_LIMIT || !timing.valid}
      onPrimary={() => commitExtra(to, p.key, timing, view?.source === 'catalog')} />}>
    <SessionSummary image={p.thumb} overline="Разовое занятие" title={p.title} caption={p.meta} />
    <div className="wk-sheet-section"><h3>На какой день?</h3>
      <p className="wk-secondary-sm">Добавим отдельное занятие в расписание.</p>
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
    {to && busy < DAY_LIMIT && <WorkoutTimeFields timing={timing} occupiedTimes={occupiedWorkoutTimes(sessions)} />}
    {busy > 0 && <p className="wk-move-warning"><Icon name="info" size={18} />
      {to === todayKey ? 'Сегодня' : dayMonth(parse(to))} уже запланировано {countLabel(busy)}.
    </p>}
  </Sheet>;
}

function PlaceDateConfirm({ app }) {
  const { state, today, todayKey, target, view, setSheet, pickPlaceDay, commitExtra } = app;
  const day = target?.day ?? todayKey;
  const date = parse(day);
  const p = plans[view?.key] ?? app.plan;
  const sessions = sessionsOn(state, date, today);
  const full = sessions.length >= DAY_LIMIT;
  const dayName = weekdayFull[weekday(date)];
  const timing = useWorkoutTiming(day, reminderMode(state).id === 'off', '', app.clock);
  return <Sheet title="Добавить в календарь" divider={false} onClose={() => setSheet(null)} onBack={() => pickPlaceDay(p.key, day)}
    footer={<SheetFooter primary="Добавить занятие" disabled={full || !timing.valid} onPrimary={() => commitExtra(day, p.key, timing, view?.source === 'catalog')} />}>
    <SessionSummary image={p.thumb} overline="Разовое занятие" title={p.title} caption={p.meta} />
    <div className="wk-sheet-section">
      <h3>{dayName[0].toUpperCase() + dayName.slice(1)}, {dayMonth(date)}</h3>
      <p className="wk-secondary-sm">{full ? 'На этот день уже запланировано три занятия.' : 'Добавим одно занятие. Расписание на другие дни сохранится.'}</p>
    </div>
    {!full && <WorkoutTimeFields timing={timing} occupiedTimes={occupiedWorkoutTimes(sessions)} />}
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
      <Button block variant="secondary" onClick={() => { setSheet(null); setRun(r => ({ ...advanceWorkout(r, steps, false), paused: false })); }}>Пропустить упражнение</Button>
      <Button block variant="tertiary" className="wk-button--danger-text" onClick={() => finishRun(run)}>Завершить тренировку</Button>
    </ElasticScroll>} />;
}

function TechniqueSheet({ app, id }) {
  const { plan, run, screen, setSheet, view } = app;
  const fromCatalog = catalogScreens.has(screen) || (screen === 'complex' && view?.source === 'catalog');
  const activePlan = plans[screen === 'player' ? run?.key : view?.key] ?? plan;
  const move = (catalogScreens.has(screen) ? catalogPlans.flatMap(item => item.moves) : activePlan.moves).find(item => item.id === id);
  const reduceMotion = useReducedMotion();
  const close = () => setSheet(null);
  if (!move) return null;
  const poster = fromCatalog ? move.catalogPoster : move.techniquePoster ?? move.poster;
  return <Sheet title="Техника упражнения" divider={false} scrimClassName="wk-technique__scrim" onClose={close}
    footer={<SheetFooter primary="Закрыть" onPrimary={close} divider={false} />}>
    <div className="wk-technique__heading">
      <h3>{fromCatalog ? move.name : move.techniqueTitle ?? move.name}</h3>
      <div className="wk-technique__labels">
        {(!fromCatalog || screen === 'complex') && <span className="wk-technique__dose">
          {move.seconds && <Icon name="clock" size={14} />}{fromCatalog ? move.dose : move.techniqueDose ?? move.dose}
        </span>}
        {move.muscles && <span className="wk-secondary-sm">{move.muscles}</span>}
      </div>
    </div>
    <LoadingImage className="wk-technique__media" src={poster} alt={move.name} fetchPriority="high"
      style={{ '--wk-technique-poster': 'url("' + poster + '")' }} />
    <ol className="wk-technique__steps" role="list">{(fromCatalog ? move.catalogSteps : move.steps).map((step, index) => <motion.li key={step}
      initial={reduceMotion ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
      transition={{ duration: .2, delay: index * .035 }}>
      <span className="wk-technique__step-number" aria-hidden="true">{index + 1}</span>
      <span>{step}</span>
    </motion.li>)}</ol>
  </Sheet>;
}
