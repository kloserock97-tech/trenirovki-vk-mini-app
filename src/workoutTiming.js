import { addDays, iso, parse } from './calendar.js';

export const workoutTimePresets = ['09:00', '13:00', '19:00'];
export const workoutReminderOptions = [
  { minutes: 60, label: 'За 1 час' },
  { minutes: 15, label: 'За 15 мин' },
  { minutes: 0, label: 'К началу' },
];

const formatTimePart = value => String(value).padStart(2, '0');

export function earliestWorkoutTime(day, now = new Date()) {
  if (day !== iso(now)) return '';
  return [now.getHours(), now.getMinutes()].map(value => String(value).padStart(2, '0')).join(':');
}

export function canScheduleWorkoutAt(time, min = '') {
  return !time || (/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) && time >= min);
}

export function timeMinutes(time) {
  if (!time || !canScheduleWorkoutAt(time)) return null;
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

export function workoutReminderAt(day, time, lead = 0) {
  const [hour, minute] = time.split(':').map(Number);
  const offset = workoutReminderOptions.some(option => option.minutes === lead) ? lead : 0;
  const minutes = hour * 60 + minute - offset;
  const local = (minutes + 1440) % 1440;
  return { day: minutes < 0 ? iso(addDays(parse(day), -1)) : day,
    time: formatTimePart(Math.floor(local / 60)) + ':' + formatTimePart(local % 60) };
}

export function canScheduleReminderAt(day, time, lead, now = new Date()) {
  if (!day || !time || !canScheduleWorkoutAt(time)) return false;
  const reminder = workoutReminderAt(day, time, lead);
  return (day !== iso(now) || reminder.day === day) && reminder.time >= earliestWorkoutTime(reminder.day, now);
}
