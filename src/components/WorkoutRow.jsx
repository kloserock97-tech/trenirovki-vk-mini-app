import { motion } from 'motion/react';
import { Button, IconButton } from './Button';
import { ResumePanel, SessionRow } from './Cards';
import { WorkoutSwipe } from './WorkoutSwipe';
import { iso, parse } from '../calendar';
import { plans } from '../data';
import { spring } from '../motion';
import { resumeWorkout } from '../resume';
import { dayMonth, relDate, shortDate } from '../scheduleText';

export function workoutLabel(session, today) {
  const date = parse(session.day);
  const now = iso(today) === session.day;
  const p = plans[session.key];
  const at = session.time ? ' · в ' + session.time : '';
  if (session.status === 'done') return 'Выполнено · ' + (now ? 'сегодня' : shortDate(date).toLowerCase());
  if (session.status === 'partial') return 'Выполнено ' + session.entry.completed + ' из ' + p.moves.length + ' · ' + (now ? 'сегодня' : dayMonth(date));
  if (session.status === 'missed') return 'Пропущено · ' + shortDate(date).toLowerCase();
  if (session.movedFrom) return 'Перенесено · ' + shortDate(date).toLowerCase() + at;
  if (session.time) return (now ? 'Сегодня' : relDate(date, today)) + at;
  if (now && session.reminder && session.reminder !== 'off') {
    const period = Number(session.reminder.split(':')[0]) < 12 ? 'утром' : 'вечером';
    return 'Сегодня · ' + period + ', в ' + session.reminder;
  }
  if (session.oneOff && !now) return shortDate(date) + ' · разовое';
  return relDate(date, today);
}

export function WorkoutSwipeSession({ app, session, scope, children }) {
  const id = scope + ':' + session.day + ':' + session.id;
  const mode = app.workoutSwipe?.id === id ? app.workoutSwipe.mode : null;
  return <WorkoutSwipe id={id} mode={mode} onOpenChange={app.setWorkoutSwipe} onDragChange={app.setWorkoutDragging} onAction={action => {
    app.setWorkoutSwipe(null);
    app.manageSession(session, action === 'move' ? 'move' : 'confirm-cancel');
  }} onSwipeCancel={() => {
    app.setWorkoutSwipe(null);
    app.cancelSession(session.day, session.id, { withHaptic: false });
  }}>{children(Boolean(mode))}</WorkoutSwipe>;
}

export function WorkoutRow({ app, session, tone, overline, action, onClick, onMove, moveVariant, resume = true, resumeVariant = 'secondary', showChevron, swipeScope, ref }) {
  const p = plans[session.key];
  const entry = session.entry;
  const mayResume = resume && !entry?.leftUnfinished && resumeWorkout(entry);
  const caption = session.status === 'done' ? p.minutes + ' мин · ' + entry.completed + ' из ' + entry.total + ' упражнений' : p.meta;
  const open = session.status === 'missed' ? undefined : onClick ?? (() => app.openComplex(session.key, session.day, session.id));
  const row = <SessionRow image={p.thumb} overline={overline ?? workoutLabel(session, app.today)} title={p.title} caption={caption}
    status={session.status} tone={tone} action={action} onClick={open} showChevron={showChevron} />;
  return <motion.div ref={ref} className="wk-session-progress" data-flash={app.flash === session.id || undefined}
    exit={swipeScope ? { opacity: 0, y: -6 } : undefined} transition={spring}>
    {swipeScope && session.status === 'planned'
      ? <WorkoutSwipeSession app={app} session={session} scope={swipeScope}>{() => row}</WorkoutSwipeSession> : row}
    {onMove && <div className="wk-resume-panel"><Button size="medium" block variant={moveVariant}
      aria-label={'Перенести занятие: ' + p.title} onClick={onMove}>Перенести занятие</Button></div>}
    {mayResume && <ResumePanel variant={resumeVariant} onResume={() => app.resumeRun({ ...entry, sessionId: session.id })} />}
  </motion.div>;
}

export function SessionMenu({ session, onClick, compact = false }) {
  const missed = session.status === 'missed';
  const label = (missed ? 'Перенести занятие: ' : 'Управлять занятием: ') + plans[session.key].title;
  return <IconButton icon={missed ? 'calendar' : 'more'} label={label} size={compact ? 40 : 44} corner={compact ? 'rounded' : 'pill'} data-swipe-menu="" onClick={onClick} />;
}
