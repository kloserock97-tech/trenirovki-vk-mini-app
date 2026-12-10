import { iso } from './calendar.js';

export const workoutTimePresets = ['09:00', '13:00', '19:00'];

export function earliestWorkoutTime(day, now = new Date()) {
  if (day !== iso(now)) return '';
  return [now.getHours(), now.getMinutes()].map(value => String(value).padStart(2, '0')).join(':');
}

export function canScheduleWorkoutAt(time, min = '') {
  return !time || (/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) && time >= min);
}
