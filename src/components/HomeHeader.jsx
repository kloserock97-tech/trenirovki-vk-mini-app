import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { addDays, iso, periodTitle, weekday } from '../calendar';
import { IconButton } from './Button';
import { WeekStrip } from './Calendar';

const WEEK_COLLAPSE_DISTANCE = 82;

export function HomeHeader({ app, selected, safeTop, scrollRef, reducedMotion, celebrating, onPointerDownCapture, children }) {
  const { today, todayKey, week, weekOffset, setWeekOffset, weekDir, setWeekDir, setSelected, openMonth } = app;
  const [topBarHidden, setTopBarHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const headRef = useRef(null);
  const weekRef = useRef(null);
  const topBarHeight = Math.max(48, 52 - safeTop);

  useEffect(() => {
    const scroller = scrollRef.current;
    const head = headRef.current;
    const weekPanel = weekRef.current;
    if (!scroller || !head || !weekPanel) return undefined;

    let previousTop;
    let previousWeek;

    const syncScroll = () => {
      const offset = Math.max(0, scroller.scrollTop);
      const topFraction = Math.min(1, offset / topBarHeight);
      const weekFraction = Math.min(1, Math.max(0, offset - topBarHeight) / WEEK_COLLAPSE_DISTANCE);
      const topProgress = reducedMotion ? Number(topFraction === 1) : topFraction;
      const weekProgress = reducedMotion ? Number(weekFraction === 1) : weekFraction;

      // Keep visual updates in the scroll frame. React only handles changes to interactive controls.
      if (topProgress !== previousTop) {
        head.style.setProperty('--wk-topbar-progress', topProgress);
        if (previousTop === undefined || (topProgress >= 0.75) !== (previousTop >= 0.75)) setTopBarHidden(topProgress >= 0.75);
        previousTop = topProgress;
      }
      if (weekProgress !== previousWeek) {
        weekPanel.style.setProperty('--wk-week-progress', weekProgress);
        if (previousWeek === undefined || (weekProgress >= 0.5) !== (previousWeek >= 0.5)) setCompact(weekProgress >= 0.5);
        previousWeek = weekProgress;
      }
    };

    syncScroll();
    scroller.addEventListener('scroll', syncScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', syncScroll);
  }, [reducedMotion, scrollRef, topBarHeight]);

  const unread = app.reminders.some(item => item.unread);
  const pageWeek = direction => {
    setWeekDir(direction);
    setWeekOffset(weekOffset + direction);
    const from = week.find(day => day.key === selected)?.date ?? addDays(week[0].date, weekday(today));
    setSelected(iso(addDays(from, direction * 7)));
  };
  const selectToday = () => {
    setWeekDir(-Math.sign(weekOffset));
    setWeekOffset(0);
    setSelected(todayKey);
  };

  return <motion.div ref={headRef} className="wk-home__head" data-celebrate={celebrating || undefined}
    onPointerDownCapture={onPointerDownCapture} style={{ '--wk-topbar-height': topBarHeight + 'px' }}
    initial={celebrating ? { y: '-100%' } : false} animate={{ y: 0 }}
    transition={{ duration: 0.44, ease: [0.22, 0.61, 0.36, 1] }}>
    <motion.div className="wk-home__burst" aria-hidden="true" initial={false} animate={{ opacity: celebrating ? 1 : 0 }} />
    <div className="wk-home__topbar">
      <div className="wk-topbar" aria-hidden={topBarHidden || undefined}>
        <span className="wk-topbar__side" inert={topBarHidden}>
          <IconButton icon="profile" label="Профиль" variant="plain" onClick={() => app.go('profile')} />
          <IconButton icon="profile-bell" label="Уведомления" variant="plain" onClick={() => app.go('reminders')}
            data-unread={unread || undefined} />
        </span>
        <h1>Тренировки</h1>
        <span className="wk-topbar__side" />
      </div>
    </div>
    {children}
    <div className="wk-home__week-slot">
      <div ref={weekRef} className="wk-home__week">
        <WeekStrip period={periodTitle(week.map(day => day.date))} days={week} selected={selected}
          direction={weekDir} expanded={app.expanded} compact={compact}
          onSelect={day => setSelected(day.key)} onExpand={() => openMonth(selected)} onPage={pageWeek}
          showToday={Boolean(app.selected) || weekOffset !== 0} onToday={selectToday} />
      </div>
    </div>
  </motion.div>;
}
