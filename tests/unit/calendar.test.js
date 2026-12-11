import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addSession, buildMonth, buildWeek, cancelledSessionsOn, dismissCancellation, findUpcomingSession,
  parse, recordCancellation, removeSession, restoreCancellation, scheduleChange, sessionsOn,
  undoDismissedCancellation,
} from '../../src/calendar.js';
import { decodeState, emptyState } from '../../src/state.js';
import { canScheduleReminderAt, workoutReminderAt } from '../../src/workoutTiming.js';
import { arrangeToday } from '../../src/todaySchedule.js';

const thursday = '2026-12-03';
const friday = '2026-12-04';
const today = parse(thursday);
const body = 'body-20';
const balance = 'balance-15';
const stateWithPlan = { ...emptyState, schedule: { days: [3, 4], key: body } };
const extra = { id: 'extra', key: balance, oneOff: true, reminder: '19:00', movedFrom: thursday };

test('recommends the latest actionable slot or saved workout without changing the order of the rest', () => {
  const morning = { id: 'morning', day: thursday, time: '09:00', status: 'partial', entry: {
    completed: 1, total: 5, savedAt: new Date(2026, 11, 3, 9, 10).getTime(),
  } };
  const evening = { id: 'evening', day: thursday, time: '19:00', status: 'planned' };
  const flexible = { id: 'flexible', day: thursday, status: 'planned', reminder: '08:00' };
  const arrange = (hour, minute, sessions = [evening, flexible, morning]) =>
    arrangeToday(sessions, new Date(2026, 11, 3, hour, minute), item => item === flexible ? 10 : 20);

  assert.equal(arrange(15, 0).featured.session, morning);
  assert.equal(arrange(18, 45).featured.session, flexible);
  assert.equal(arrange(18, 55).featured.ready, false);
  const atSlot = arrange(19, 0);
  assert.equal(atSlot.featured.session, evening);
  assert.deepEqual(atSlot.remaining.map(item => item.session), [morning, flexible]);
  const left = { ...morning, entry: { ...morning.entry, leftUnfinished: true } };
  const unfinishedDay = arrange(20, 0, [{ ...evening, status: 'done' }, left]);
  assert.equal(unfinishedDay.results.length, 2);
  assert.equal(unfinishedDay.featured, undefined);
  assert.equal(unfinishedDay.allDone, false);
});

test('preserves the saved exercise and planned time when a cancelled workout is restored', () => {
  const entry = { day: thursday, key: balance, sessionId: extra.id, completed: 1, total: 4, checkpoint: { step: 1 } };
  const scheduled = { ...stateWithPlan, addedSessions: { [thursday]: [{ ...extra, time: '19:00' }] }, history: [entry] };
  const [, session] = sessionsOn(scheduled, today, today);
  const cancelled = recordCancellation(removeSession(scheduled, session), session);
  const restored = restoreCancellation(cancelled, thursday, session.id, today);
  assert.equal(sessionsOn(restored, today, today)[1].time, '19:00');
  assert.deepEqual(sessionsOn(restored, today, today)[1].entry, entry);
});

test('assigns history by session ID and uses each legacy entry at most once', () => {
  const legacy = { day: thursday, key: body, completed: 5, total: 5 };
  const exact = { day: thursday, key: body, sessionId: 'second', completed: 2, total: 5 };
  const sessionState = {
    ...stateWithPlan,
    addedSessions: { [thursday]: [{ id: 'second', key: body }, { id: 'third', key: body }] },
    history: [legacy, exact, { day: friday, key: body, completed: 5, total: 5 }],
  };
  assert.deepEqual(sessionsOn(sessionState, today, today).map(session => [session.id, session.status]), [
    ['schedule:' + thursday, 'done'], ['second', 'partial'], ['third', 'planned'],
  ]);
  assert.equal(sessionsOn(sessionState, today, today)[0].entry, legacy);
  const updated = { ...sessionState, history: [exact] };
  assert.equal(sessionsOn(updated, today, today)[0].status, 'planned');
  assert.equal(sessionsOn(sessionState, today, today)[0].status, 'done');
});

test('week and month use the same session status, including empty days and completed sessions', () => {
  const state = addSession(stateWithPlan, thursday, extra);
  const days = buildWeek(state, today);
  const month = buildMonth(state, today, 2026, 11).flat();
  assert.equal(days[0].key, '2026-11-30');
  assert.equal(days[3].today, true);
  assert.equal(days[3].overall, 'planned');
  assert.equal(days[3].status, 'double');
  assert.equal(days[2].status, 'rest');
  assert.deepEqual(month.find(day => day?.key === thursday), days[3]);
  assert.equal(month.filter(Boolean).length, 31);
});

test('finds the next planned session and respects the schedule end date', () => {
  assert.equal(findUpcomingSession(stateWithPlan, today)?.day, friday);
  const state = { ...stateWithPlan,
    schedule: { ...stateWithPlan.schedule, endDate: friday },
    history: [{ day: friday, key: body, completed: 5, total: 5 }] };
  assert.equal(findUpcomingSession(state, today), undefined);
});

test('keeps the current day when editing a plan and reports a capacity conflict on a future day', () => {
  const extras = ['one', 'two', 'three'].map(id => ({ ...extra, id }));
  const state = { ...stateWithPlan, schedule: { days: [3], key: body }, addedSessions: { [friday]: extras } };
  const { next, conflicts } = scheduleChange(state, { days: [4], key: body }, today);
  assert.deepEqual(conflicts, [friday]);
  assert.equal(sessionsOn(next, today, today)[0].key, body);
  assert.equal(sessionsOn(next, parse(friday), today).length, 4);
});

test('cancellation can be dismissed, recovered, and restored with the original metadata', () => {
  const original = addSession(stateWithPlan, friday, { ...extra, time: '19:00', reminderLead: 15 });
  const session = sessionsOn(original, parse(friday), today).find(item => item.id === extra.id);
  const cancelled = recordCancellation(removeSession(original, session), session);
  assert.equal(cancelledSessionsOn(cancelled, friday).length, 1);
  const dismissed = dismissCancellation(cancelled, friday, extra.id);
  assert.deepEqual(cancelledSessionsOn(dismissed, friday), []);
  const recovered = undoDismissedCancellation(dismissed, cancelled, friday, extra.id);
  assert.equal(cancelledSessionsOn(recovered, friday)[0].reminder, extra.reminder);
  assert.equal(cancelledSessionsOn(recovered, friday)[0].reminderLead, 15);
  const restored = restoreCancellation(recovered, friday, extra.id, today);
  assert.deepEqual(sessionsOn(restored, parse(friday), today), sessionsOn(original, parse(friday), today));
});

test('workout reminder offsets cross midnight and exclude times that have already passed', () => {
  const now = new Date(2026, 11, 3, 23, 35);
  assert.deepEqual(workoutReminderAt(friday, '00:15', 60), { day: thursday, time: '23:15' });
  assert.equal(canScheduleReminderAt(friday, '00:15', 60, now), false);
  assert.equal(canScheduleReminderAt(friday, '00:15', 15, now), true);
  assert.equal(canScheduleReminderAt(thursday, '23:50', 15, now), true);
});

test('migrates legacy over-capacity days without mutating the original data', () => {
  const extras = ['a', 'b', 'c'].map(id => ({ ...extra, id }));
  const legacy = { ...stateWithPlan, addedSessions: { [thursday]: extras } };
  const migrated = decodeState(JSON.stringify(legacy));
  assert.equal(migrated.welcomed, false);
  assert.equal(migrated.scheduleCapacityVersion, 1);
  assert.deepEqual(migrated.hiddenSessions, ['schedule:' + thursday]);
  assert.deepEqual(sessionsOn(migrated, today, today).map(session => session.id), ['a', 'b', 'c']);
  assert.deepEqual(legacy.hiddenSessions, []);
});

test('reads old sessions and recovers if stored collections have the wrong shape', () => {
  const legacy = decodeState(JSON.stringify({ schedule: stateWithPlan.schedule, oneOff: { [thursday]: balance }, measurements: { weight: 64 } }));
  assert.equal(legacy.welcomed, true);
  assert.equal(legacy.measurements.weight, '64');
  assert.equal(sessionsOn(legacy, today, today)[0].key, balance);
  const malformed = decodeState('{"history":null,"addedSessions":{"2026-12-03":[null]},"hiddenSessions":{},"schedule":{"days":null}}');
  assert.deepEqual(sessionsOn(malformed, today, today), []);
  assert.equal(decodeState('{"schedule":{"days":[3]}}').schedule, null);
  assert.equal(decodeState('"text"'), null);
  assert.equal(decodeState('{"broken"'), null);
});
