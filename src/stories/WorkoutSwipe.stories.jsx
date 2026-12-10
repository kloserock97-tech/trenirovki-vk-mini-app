import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Button, IconButton } from '../components/Button';
import { MonthCalendar, WeekStrip } from '../components/Calendar';
import { SessionRow, WeekSummary } from '../components/Cards';
import { Toast } from '../components/Popup';
import { ActionRow, ConfirmDialog, DateOption, SessionSummary, Sheet, SheetFooter } from '../components/Sheet';
import { addDays, buildMonth, buildWeek, DAY_LIMIT, iso, monthNominative, parse, periodTitle, weekday, weekdayTitle } from '../calendar';
import { plans } from '../data';
import { haptic, spring } from '../motion';
import { dayMonth, shortDate } from '../scheduleText';
import { emptyState } from '../state';
import { phoneDecorator } from './Specimen';
import { SwipeWorkoutPreview } from './SwipeWorkoutPreview';
import '../app.css';
import './workoutSwipe.css';

const today = parse('2026-12-11');
const todayKey = iso(today);
const insets = { top: 47, bottom: 34 };
const planned = (id, day, key = 'body-20', extra = {}) => ({ id, day, key, status: 'planned', ...extra });

const workouts = [
  planned('full-body', todayKey, 'body-20', { featured: true }),
  planned('balance', todayKey, 'balance-15', { time: '19:00' }),
  planned('tomorrow', '2026-12-12', 'balance-15'),
  planned('missed', '2026-12-10', 'body-20', { status: 'missed' }),
  planned('completed', '2026-12-10', 'balance-15', { status: 'done' }),
  ...['body-10', 'balance-15', 'body-20'].map((key, i) => planned('capacity-' + i, '2026-12-14', key)),
];

function calendarState(rows) {
  const addedSessions = {};
  const history = [];
  for (const row of rows) {
    if (row.status === 'cancelled') continue;
    (addedSessions[row.day] ??= []).push({ id: row.id, key: row.key });
    if (row.status === 'done') {
      const total = plans[row.key].moves.length;
      history.push({ day: row.day, key: row.key, sessionId: row.id, completed: total, total });
    }
  }
  return { ...emptyState, addedSessions, history };
}

function Session({ row, todayView, swiped, onMenu, onMove, onDetails }) {
  const plan = plans[row.key];
  const missed = row.status === 'missed';
  const done = row.status === 'done';
  const featured = todayView && row.featured;
  const overline = missed ? 'Пропущено · ' + dayMonth(parse(row.day))
    : done ? 'Выполнено'
      : row.time ? 'Сегодня · в ' + row.time
        : todayView ? 'Сегодня по плану' : 'Запланировано';
  const menu = !missed && !done && <IconButton icon="more" label={'Действия · ' + plan.title}
    corner="rounded" aria-haspopup="dialog" data-swipe-menu="" onClick={onMenu} />;
  const move = missed && <Button variant="secondary" size="compact" onClick={onMove}>Перенести</Button>;
  const content = <SessionRow image={plan.thumb} overline={overline} title={plan.title} caption={plan.meta}
    status={row.status} onClick={!missed && !featured ? onDetails : undefined} showChevron={done}
    action={!featured ? (move || menu) : undefined} />;
  return featured ? <article className="wk-scheduled wk-swipe-demo__featured">
    {content}
    <div className="wk-scheduled__actions" data-swipe-front-action="" inert={swiped} aria-hidden={swiped || undefined}>
      <Button block size="medium" corner="rounded" onClick={onDetails}>Начать тренировку</Button>
      {menu}
    </div>
  </article> : content;
}

function WorkoutSwipeDemo({ calendar, initialDay }) {
  const [rows, setRows] = useState(workouts);
  const [selectedDay, setSelectedDay] = useState(initialDay);
  const [openSwipe, setOpenSwipe] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [nextDay, setNextDay] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setOpenSwipe(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function openAction(type, row) {
    setOpenSwipe(null);
    setNextDay(null);
    setDialog({ type, row });
  }

  function updateRow(row, changes, text, feedback = haptic.success) {
    setRows(current => current.map(item => item.id === row.id ? { ...item, ...changes } : item));
    setDialog(null);
    setOpenSwipe(null);
    feedback?.();
    setToast({ text, action: { label: 'Вернуть', run: () => setRows(current => current.map(item => item.id === row.id ? row : item)) } });
  }

  function cancelRow(row, feedback = haptic.warning) {
    updateRow(row, { status: 'cancelled' }, 'Занятие отменено', feedback);
  }

  function chooseDay(day) {
    setOpenSwipe(null);
    setSelectedDay(day.key);
  }

  const state = calendarState(rows);
  const week = buildWeek(state, today);
  const date = parse(selectedDay);
  const todayView = !calendar && selectedDay === todayKey;
  const visible = rows.filter(row => row.day === selectedDay && row.status !== 'cancelled');
  const cancelled = rows.filter(row => row.day === selectedDay && row.status === 'cancelled');
  const close = () => setDialog(null);
  const current = dialog?.row;
  const plan = current && plans[current.key];
  const options = current ? Array.from({ length: 3 }, (_, index) =>
    addDays(current.day < todayKey ? today : parse(current.day), index + Number(current.day >= todayKey))) : [];

  return <MotionConfig reducedMotion="user">
    <div className="wk-root wk-app" style={{ '--wk-safe-top': insets.top + 'px', '--wk-safe-bottom': insets.bottom + 'px' }}>
      <div className="wk-app__frame wk-swipe-demo">
        <div className="wk-swipe-demo__main" inert={Boolean(dialog)} onPointerDownCapture={event => {
          if (openSwipe && event.target.closest('[data-swipe-card]')?.dataset.swipeCard !== openSwipe.id) setOpenSwipe(null);
        }}>
          <header className="wk-navbar wk-account__header wk-swipe-demo__topbar">
            <span /><h1>{calendar ? 'Календарь' : 'Тренировки'}</h1><span />
          </header>
          <div className="wk-swipe-demo__scroll" onScroll={() => { if (openSwipe) setOpenSwipe(null); }}>
            <div className="wk-swipe-demo__calendar">
              {calendar
                ? <MonthCalendar title={monthNominative[date.getMonth()] + ' ' + date.getFullYear()} selected={selectedDay}
                  weeks={buildMonth(state, today, date.getFullYear(), date.getMonth())} legend={false} onSelect={chooseDay} />
                : <WeekStrip compact period={periodTitle(week.map(item => item.date))} days={week} selected={selectedDay} onSelect={chooseDay} />}
            </div>
            {todayView && <div className="wk-swipe-demo__summary">
              <WeekSummary done={1} total={4} caption="Ближайшее занятие сегодня" />
            </div>}
            <h2 className="wk-schedule-heading wk-swipe-demo__title">{todayView ? 'Сегодня' : shortDate(date)}</h2>
            <div className="wk-swipe-demo__list">
              <AnimatePresence initial={false}>
                {visible.map(row => {
                  const onAction = type => openAction(type, row);
                  const mode = openSwipe?.id === row.id ? openSwipe.mode : null;
                  const card = <Session row={row} todayView={todayView} swiped={Boolean(mode)} onMenu={() => onAction('menu')}
                    onMove={() => onAction('move')} onDetails={() => onAction('details')} />;
                  return <motion.div key={row.id} layout exit={{ opacity: 0, y: -6 }} transition={spring}>
                    {row.status === 'planned' ? <SwipeWorkoutPreview id={row.id} mode={mode}
                      onOpenChange={setOpenSwipe} onAction={onAction} onSwipeCancel={() => cancelRow(row, null)}>{card}</SwipeWorkoutPreview> : card}
                  </motion.div>;
                })}
              </AnimatePresence>
              {!visible.length && !cancelled.length && <p className="wk-secondary-sm">На этот день занятий нет</p>}
            </div>
            {cancelled.length > 0 && <section className="wk-swipe-demo__cancelled">
              <h3>Отменённые занятия</h3>
              {cancelled.map(row => <SessionRow key={row.id} image={plans[row.key].thumb} title={plans[row.key].title}
                caption={plans[row.key].meta} action={<Button size="compact" variant="secondary"
                  onClick={() => updateRow(row, { status: 'planned' }, 'Занятие возвращено')}>Вернуть</Button>} />)}
            </section>}
          </div>
        </div>
        <AnimatePresence>
          {dialog?.type === 'menu' && <Sheet key="menu" title="Управлять занятием" onClose={close}>
            <ActionRow icon="reminder-calendar" title="Перенести занятие" onClick={() => openAction('move', current)} />
            <ActionRow icon="trash" title="Отменить занятие" destructive onClick={() => openAction('cancel', current)} />
          </Sheet>}
          {dialog?.type === 'move' && <Sheet key="move" title="Перенести занятие" onClose={close}
            footer={<SheetFooter primary={nextDay ? 'Перенести на ' + dayMonth(parse(nextDay)) : 'Выберите день'}
              disabled={!nextDay} onPrimary={() => updateRow(current, { day: nextDay, status: 'planned' },
                'Занятие перенесено на ' + dayMonth(parse(nextDay)))} />}>
            <SessionSummary image={plan.thumb} title={plan.title} caption={plan.meta} overline={shortDate(parse(current.day))} />
            <div className="wk-sheet-section"><h3>На какой день?</h3></div>
            <div className="wk-date-options">{options.map(option => {
              const key = iso(option);
              const busy = rows.filter(row => row.day === key && row.status !== 'cancelled').length >= DAY_LIMIT;
              return <DateOption key={key} weekday={weekdayTitle[weekday(option)]} date={option.getDate()}
                state={busy ? 'busy' : key === nextDay ? 'selected' : 'free'}
                note={busy ? '3 занятия' : undefined} onClick={() => setNextDay(key)} />;
            })}</div>
          </Sheet>}
          {dialog?.type === 'cancel' && <ConfirmDialog key="cancel" title={'Отменить занятие ' + dayMonth(parse(current.day)) + '?'}
            onCancel={close} onConfirm={() => cancelRow(current)}>
            {plan.title}. Остальные дни плана останутся.
          </ConfirmDialog>}
          {dialog?.type === 'details' && <Sheet key="details" title={plan.title} onClose={close}>
            <SessionSummary image={plan.thumb} title={plan.title} caption={plan.meta} overline={shortDate(parse(current.day))} />
          </Sheet>}
        </AnimatePresence>
        <AnimatePresence>{toast && !dialog && <Toast key={toast.text} toast={toast} onClose={() => setToast(null)} />}</AnimatePresence>
      </div>
    </div>
  </MotionConfig>;
}

export default {
  title: 'Прототипы/Свайп тренировок',
  component: WorkoutSwipeDemo,
  decorators: [phoneDecorator],
  args: { insets, initialDay: todayKey, calendar: false },
  parameters: { layout: 'fullscreen', fitPhone: true },
};

export const Today = { name: 'Сегодня · запланированные занятия' };
export const CalendarDay = { name: 'Календарь · выбранный день', args: { calendar: true, initialDay: '2026-12-12' } };
export const Missed = { name: 'Пропущенное и выполненное занятие', args: { calendar: true, initialDay: '2026-12-10' } };
