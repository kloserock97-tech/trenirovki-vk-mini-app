export const weekdayShort = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
export const weekdayTitle = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
export const weekdayFull = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
export const weekdayAccusative = ['понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу', 'воскресенье'];
export const monthNominative = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
export const monthGenitive = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

export const iso = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
export const parse = value => { const [y, m, d] = value.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (date, n) => { const next = new Date(date); next.setDate(next.getDate() + n); return next; };
/** Monday-based weekday index: 0 = Monday … 6 = Sunday. */
export const weekday = date => (date.getDay() + 6) % 7;
export const startOfWeek = date => addDays(date, -weekday(date));
export const sameDay = (a, b) => iso(a) === iso(b);

export function formatDay(date, today) {
  const label = date.getDate() + ' ' + monthGenitive[date.getMonth()];
  if (today && sameDay(date, today)) return label + ' · сегодня';
  if (today && sameDay(date, addDays(today, 1))) return label + ' · завтра';
  return label;
}
export const formatWeekdayDay = date => weekdayTitle[weekday(date)] + ', ' + date.getDate() + ' ' + monthGenitive[date.getMonth()];

export function periodTitle(days) {
  const first = days[0], last = days[days.length - 1];
  if (first.getMonth() === last.getMonth()) return monthNominative[first.getMonth()];
  return monthNominative[first.getMonth()] + ' — ' + monthNominative[last.getMonth()].toLowerCase();
}

export const DAY_LIMIT = 3;

/** Saved schedules without an end date repeat indefinitely. An end date is inclusive. */
export function hasScheduleOn(schedule, day) {
  return Boolean(schedule?.days?.length && (!schedule.endDate || day <= schedule.endDate));
}

function weeklyPlan(state, day) {
  if (state.scheduleStart && day < state.scheduleStart) return null;
  const previous = state.scheduleVersions?.find(version => day <= version.until);
  const schedule = previous ? previous.schedule : state.schedule;
  return hasScheduleOn(schedule, day) ? schedule : null;
}

export function plannedSessions(state, date) {
  const day = iso(date);
  const schedule = weeklyPlan(state, day);
  let base;
  // Keep schedules, moves and one-off workouts saved by earlier versions usable.
  if (!state.cancelled?.includes(day)) {
    const movedFrom = Object.entries(state.moved ?? {}).find(([, to]) => to === day)?.[0];
    if (state.oneOff?.[day]) {
      base = { id: 'one-off:' + day, key: state.oneOff[day], oneOff: true };
    } else if (movedFrom) {
      const originPlan = weeklyPlan(state, movedFrom);
      if (originPlan) base = { id: 'schedule:' + movedFrom, key: originPlan.key, movedFrom };
    } else if (!state.moved?.[day] && schedule?.days.includes(weekday(date))) {
      base = { id: 'schedule:' + day, key: schedule.key };
    }
  }
  const sessions = state.addedSessions?.[day] ?? [];
  const visible = base && !state.hiddenSessions?.includes(base.id) ? [base, ...sessions] : sessions;
  return visible.map(session => state.swapped?.[session.id] ? { ...session, key: state.swapped[session.id] } : session);
}

// State updates replace the history array, so all calendar and reminder views can share the index.
const historyByDate = new WeakMap();

function entriesOn(history, day) {
  if (!history?.length) return [];
  let index = historyByDate.get(history);
  if (!index) {
    index = new Map();
    for (const entry of history) {
      if (!(entry.completed > 0 || entry.checkpoint)) continue;
      const entries = index.get(entry.day);
      if (entries) entries.push(entry);
      else index.set(entry.day, [entry]);
    }
    historyByDate.set(history, index);
  }
  return index.get(day) ?? [];
}

export function sessionsOn(state, date, today) {
  const day = iso(date);
  const entries = entriesOn(state.history, day);
  const pending = day < iso(today) ? 'missed' : 'planned';
  const matched = new Set();
  const sessions = plannedSessions(state, date).map(session => {
    const entry = entries.find(item => item.sessionId === session.id) ??
      entries.find(item => !item.sessionId && !matched.has(item) && item.key === session.key);
    if (entry) matched.add(entry);
    return { ...session, day, entry, status: entry ? historyStatus(entry) : pending };
  });
  for (const entry of entries) {
    if (matched.has(entry)) continue;
    const id = entry.sessionId ?? 'history:' + day + ':' + entry.key;
    sessions.push({ id, key: entry.key, day, entry, status: historyStatus(entry) });
  }
  return sessions;
}

function historyStatus(entry) {
  if (entry.completed >= entry.total) return 'done';
  return 'partial';
}

export function findUpcomingSession(state, today) {
  for (let offset = 1; offset <= 14; offset++) {
    const session = sessionsOn(state, addDays(today, offset), today).find(item => item.status === 'planned');
    if (session) return session;
  }
}

export const plannedOn = (state, date) => plannedSessions(state, date)[0]?.key ?? null;

function calendarDay(state, date, today) {
  const sessions = sessionsOn(state, date, today);
  const status = sessions.length > 1 ? 'double' : sessions[0]?.status ?? 'rest';
  const overall = status === 'double' && sessions.every(session => session.status === sessions[0].status) ? sessions[0].status : undefined;
  return { date, key: iso(date), status, overall, plan: sessions[0]?.key, count: sessions.length, today: sameDay(date, today), sessions };
}

export const dayStatus = (state, date, today) => calendarDay(state, date, today).status;

export function addSession(state, day, session) {
  const current = state.addedSessions?.[day] ?? [];
  return { ...state, addedSessions: { ...state.addedSessions, [day]: [...current, session] } };
}

export function removeSession(state, session) {
  const { day, id, entry } = session;
  const added = state.addedSessions?.[day] ?? [];
  const result = added.some(item => item.id === id)
    ? { ...state, addedSessions: { ...state.addedSessions, [day]: added.filter(item => item.id !== id) } }
    : { ...state, hiddenSessions: [...(state.hiddenSessions ?? []), id] };
  return entry ? { ...result, history: result.history.filter(item => item !== entry) } : result;
}

export function normalizeScheduleCapacity(state) {
  if (state.scheduleCapacityVersion) return state;
  // Earlier builds implicitly suppressed a weekly slot on dates with three extras.
  const hidden = new Set(state.hiddenSessions);
  for (const [day, extras] of Object.entries(state.addedSessions)) {
    if (extras.length < DAY_LIMIT) continue;
    const extraIds = new Set(extras.map(session => session.id));
    for (const session of plannedSessions(state, parse(day))) {
      if (!extraIds.has(session.id)) hidden.add(session.id);
    }
  }
  return { ...state, hiddenSessions: [...hidden], scheduleCapacityVersion: 1 };
}

export function scheduleChange(state, schedule, today) {
  const day = iso(today);
  const editing = hasScheduleOn(state.schedule, day);
  const firstDay = editing ? iso(addDays(today, 1)) : day;
  const until = editing ? day : iso(addDays(today, -1));
  const scheduleVersions = state.schedule && !state.scheduleVersions.some(version => version.until === until)
    ? [...state.scheduleVersions, { until, schedule: state.schedule }] : state.scheduleVersions;
  const next = { ...state, schedule, scheduleVersions, scheduleStart: state.schedule ? state.scheduleStart : day };
  const dates = new Set([day, ...Object.keys(state.addedSessions), ...state.history.map(entry => entry.day)]);
  const conflicts = [...dates].filter(key => key >= firstDay)
    .filter(key => {
      const date = parse(key);
      const before = sessionsOn(state, date, today).length;
      const after = sessionsOn(next, date, today).length;
      return after > DAY_LIMIT && after > before;
    }).sort();
  return { next, conflicts };
}

export function cancelledSessionsOn(state, day) {
  const records = state.cancelledSessions?.[day] ?? [];
  const older = state.reminderUpdates.filter(update => update.type === 'cancelled' && update.from === day && update.key);
  const legacy = state.cancelled.includes(day) && state.schedule
    ? [{ sessionId: 'schedule:' + day, key: weeklyPlan(state, day)?.key ?? state.schedule.key }] : [];
  return [...new Map([...legacy, ...older, ...records].map(record => [record.sessionId, record])).values()]
    .filter(record => !record.dismissed);
}

const sameCancellation = (item, day, id) => item.type === 'cancelled' && item.from === day && item.sessionId === id;

export function dismissCancellation(state, day, id) {
  if (!cancelledSessionsOn(state, day).some(record => record.sessionId === id)) return null;
  const records = (state.cancelledSessions[day] ?? []).filter(record => record.sessionId !== id);
  // Older builds suppressed the whole original slot via `cancelled`. Preserve that suppression.
  if (state.cancelled.includes(day) && id === 'schedule:' + day) records.push({ sessionId: id, dismissed: true });
  return { ...state, cancelledSessions: { ...state.cancelledSessions, [day]: records },
    reminderUpdates: state.reminderUpdates.filter(item => !sameCancellation(item, day, id)) };
}

export function undoDismissedCancellation(state, before, day, id) {
  const record = (before.cancelledSessions[day] ?? []).findLast(item => item.sessionId === id);
  const records = (state.cancelledSessions[day] ?? []).filter(item => item.sessionId !== id);
  if (record) records.push(record);
  return { ...state, cancelledSessions: { ...state.cancelledSessions, [day]: records },
    reminderUpdates: [...before.reminderUpdates.filter(item => sameCancellation(item, day, id)),
      ...state.reminderUpdates.filter(item => !sameCancellation(item, day, id))] };
}

export function recordCancellation(state, session) {
  const { id: sessionId, day, key, oneOff, time, reminder, reminderLead, movedFrom, entry } = session;
  const record = { sessionId, key, oneOff, ...(time ? { time } : {}), reminder, ...(reminderLead ? { reminderLead } : {}), movedFrom,
    ...(entry ? { entry } : {}) };
  return { ...state, cancelledSessions: {
    ...state.cancelledSessions, [day]: [...(state.cancelledSessions[day] ?? []), record],
  } };
}

export function restoreCancellation(state, day, id, today) {
  const date = parse(day);
  if (day < iso(today) || sessionsOn(state, date, today).length >= DAY_LIMIT) return null;
  const cancelled = cancelledSessionsOn(state, day).find(record => record.sessionId === id);
  if (!cancelled) return null;
  const original = id === 'schedule:' + day || id === 'one-off:' + day;
  const legacyMove = id.startsWith('schedule:') && state.moved[id.slice('schedule:'.length)] === day;
  const next = {
    ...state, cancelled: original ? state.cancelled.filter(key => key !== day) : state.cancelled,
    cancelledSessions: { ...state.cancelledSessions, [day]: (state.cancelledSessions[day] ?? []).filter(record => record.sessionId !== id) },
    reminderUpdates: state.reminderUpdates.filter(item => !sameCancellation(item, day, id)),
    history: cancelled.entry ? [{ ...cancelled.entry, day, sessionId: id }, ...state.history] : state.history,
  };
  if (original || legacyMove) {
    const restored = { ...next, hiddenSessions: next.hiddenSessions.filter(key => key !== id) };
    const session = plannedSessions(restored, date).find(item => item.id === id);
    if (session?.key === cancelled.key) return restored;
  }
  const { key, oneOff, time, reminder, reminderLead, movedFrom } = cancelled;
  return addSession(next, day, { id, key, oneOff, ...(time ? { time } : {}), reminder,
    ...(reminderLead ? { reminderLead } : {}), movedFrom });
}

export function buildWeek(state, today, offset = 0) {
  const start = addDays(startOfWeek(today), offset * 7);
  return Array.from({ length: 7 }, (_, i) => calendarDay(state, addDays(start, i), today));
}

export function buildMonth(state, today, year, month) {
  const start = startOfWeek(new Date(year, month, 1));
  const weeks = [];
  for (let w = 0; w < 6; w++) {
    const week = Array.from({ length: 7 }, (_, d) => {
      const date = addDays(start, w * 7 + d);
      return date.getMonth() === month ? calendarDay(state, date, today) : null;
    });
    if (week.some(Boolean)) weeks.push(week);
  }
  return weeks;
}
