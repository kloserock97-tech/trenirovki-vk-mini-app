import { normalizeScheduleCapacity } from './calendar.js';

export const STORAGE_KEY = 'wk-state-v1';
export const emptyState = {
  schedule: null,
  history: [],
  oneOff: {},
  cancelled: [],
  moved: {},
  addedSessions: {},
  hiddenSessions: [],
  cancelledSessions: {},
  swapped: {},
  scheduleVersions: [],
  reminderUpdates: [],
  readReminders: [],
  focus: 'body',
  minutes: 20,
  saved: [],
  welcomed: false,
};

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isText = value => typeof value === 'string';
const isSchedule = value => isRecord(value) && isText(value.key) && Array.isArray(value.days);
const hasSessionKey = value => isRecord(value) && isText(value.id) && isText(value.key);
const hasCancellationKey = value => isRecord(value) && isText(value.sessionId) && (value.dismissed || isText(value.key));

function stateList(value, matches) {
  return Array.isArray(value) ? value.filter(matches) : [];
}

function listsByDate(value, matches) {
  if (!isRecord(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([day, list]) => [day, stateList(list, matches)]));
}

function decodeMeasurements(value) {
  if (!isRecord(value)) return undefined;
  return Object.fromEntries(Object.entries(value)
    .filter(([, item]) => isText(item) || Number.isFinite(item))
    .map(([key, item]) => [key, String(item)]));
}

export function decodeState(value) {
  let saved;
  try { saved = JSON.parse(value); } catch { return null; }
  if (!isRecord(saved)) return null;
  return normalizeScheduleCapacity({
    ...emptyState,
    welcomed: true,
    ...saved,
    schedule: isSchedule(saved.schedule) ? saved.schedule : null,
    history: stateList(saved.history, entry => isRecord(entry) && isText(entry.day) && isText(entry.key)),
    oneOff: isRecord(saved.oneOff) ? saved.oneOff : {},
    cancelled: stateList(saved.cancelled, isText),
    moved: isRecord(saved.moved) ? saved.moved : {},
    addedSessions: listsByDate(saved.addedSessions, hasSessionKey),
    hiddenSessions: stateList(saved.hiddenSessions, isText),
    cancelledSessions: listsByDate(saved.cancelledSessions, hasCancellationKey),
    swapped: isRecord(saved.swapped) ? saved.swapped : {},
    scheduleVersions: stateList(saved.scheduleVersions, version => isRecord(version) && isText(version.until) && isSchedule(version.schedule)),
    reminderUpdates: stateList(saved.reminderUpdates, item => isRecord(item) && isText(item.created)),
    readReminders: stateList(saved.readReminders, isText),
    saved: stateList(saved.saved, isText),
    measurements: decodeMeasurements(saved.measurements),
  });
}

export function readStoredState() {
  try { return decodeState(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
}
