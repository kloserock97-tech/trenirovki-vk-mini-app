import { CancelledList, SessionRow } from '../components/Cards';
import { Button, IconButton } from '../components/Button';
import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { CalendarHandle, CalendarLegend, DateChip, DayDock, ModeBanner, MonthCalendar, WeekStrip } from '../components/Calendar';
import { buildMonth, buildWeek, monthNominative, parse, periodTitle } from '../calendar';
import { covers, plans } from '../data';

const today = parse('2026-12-03');
const planState = { schedule: { days: [3, 4], key: 'body-20' }, history: [
  { day: '2026-11-26', key: 'body-20', completed: 5, total: 5 }, { day: '2026-11-27', key: 'body-20', completed: 2, total: 5 },
], oneOff: {}, cancelled: [], moved: {} };
const compactState = { ...planState, addedSessions: {
  '2026-12-03': [{ id: 'compact-balance', key: 'balance-15', oneOff: true }],
} };
const statuses = [['rest', 'Отдых'], ['planned', 'Запланировано'], ['double', 'Два занятия'], ['done', 'Выполнено'], ['partial', 'Частично'], ['missed', 'Пропущено']];
const accents = [['none', 'Обычный'], ['selected', 'Выбрано'], ['today', 'Сегодня'], ['today-selected', 'Сегодня выбрано']];

export default {
  title: 'Компоненты/Календарь',
  component: DateChip,
};

export const Chip = {
  name: 'Чип даты',
  args: { weekday: 'чт', date: 3, status: 'planned', accent: 'none', kind: 'body' },
  argTypes: {
    status: { control: 'select', options: statuses.map(s => s[0]) },
    accent: { control: 'select', options: accents.map(a => a[0]) },
    kind: { control: 'inline-radio', options: ['body', 'balance'] },
  },
  decorators: [Story => <div className="wk-root" style={{ background: '#fff', padding: 24, borderRadius: 20, display: 'inline-block' }}><Story /></div>],
};

export const ChipMatrix = {
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>,
};

function WeekExample({ compact = false }) {
  const [offset, setOffset] = useState(0);
  const [dir, setDir] = useState(0);
  const state = compact ? compactState : planState;
  const days = buildWeek(state, today, offset);
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const month = days.find(day => day.key === selected)?.date ?? days[3].date;
  return <div className="wk-root" style={{ maxWidth: 393, background: 'var(--wk-bg-screen)', paddingBottom: 24 }}>
    <WeekStrip period={periodTitle(days.map(d => d.date))} days={days} selected={selected} onSelect={d => setSelected(d.key)} direction={dir}
      onPage={d => { setDir(d); setOffset(o => o + d); }} expanded={expanded} onExpand={() => setExpanded(true)} compact={compact}
      showToday={offset !== 0 || (selected != null && selected !== '2026-12-03')} onToday={() => { setDir(-Math.sign(offset)); setOffset(0); setSelected(null); }} />
    {expanded && <>
      <MonthCalendar title={monthNominative[month.getMonth()] + ' ' + month.getFullYear()}
        weeks={buildMonth(state, today, month.getFullYear(), month.getMonth())} selected={selected ?? '2026-12-03'} onSelect={day => setSelected(day.key)} />
      <div style={{ display: 'grid', justifyItems: 'center' }}><CalendarHandle expanded onClick={() => setExpanded(false)} /></div>
    </>}
  </div>;
}

export const Week = {
  name: 'Неделя',
  render: () => <WeekExample />,
};

export const CompactWeek = {
  name: 'Неделя · компактная',
  parameters: { docs: { description: { story: '[Компактный календарь в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1504-27021)' } } },
  render: () => <WeekExample compact />,
};

export const WeekStates = {
  name: 'Неделя · варианты',
  render: () => <Gallery title="Календарь / Неделя" description="Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами." columns={2}>
    <Specimen label="До настройки" note="только сегодняшний день" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek({}, today)} />
    </Specimen>
    <Specimen label="План Чт + Пт" note="прошлое и будущее" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} />
    </Specimen>
    <Specimen label="Выбран другой день" note="кнопка «Сегодня» справа" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} selected="2026-12-04" showToday />
    </Specimen>
    <Specimen label="Прошлая неделя" note="выполнено и частично" surface="none" width={393}>
      <WeekStrip period="Ноябрь" days={buildWeek(planState, today, -1)} showToday />
    </Specimen>
  </Gallery>,
};

export const Month = {
  name: 'Месяц',
  render: () => {
    const [selected, setSelected] = useState('2026-12-03');
    const [offset, setOffset] = useState(0);
    const [direction, setDirection] = useState(0);
    const date = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const page = delta => { setDirection(delta); setOffset(value => value + delta); };
    return <div className="wk-root" style={{ maxWidth: 393, display: 'grid', gap: 12 }}>
      <MonthCalendar title={monthNominative[date.getMonth()] + ' ' + date.getFullYear()}
        weeks={buildMonth(planState, today, date.getFullYear(), date.getMonth())} selected={selected} direction={direction}
        onSelect={d => setSelected(d.key)} onPrev={() => page(-1)} onNext={() => page(1)} />
    </div>;
  },
};

export const Dock = {
  name: 'Док дня · варианты',
  parameters: { docs: { description: { story: '[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)' } } },
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{ width: '100%' }}>
        <DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" onStart={() => {}}>
          <SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}}
            action={<IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />} />
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
      </div>
    </Specimen>
    <Specimen label="Частично выполнено" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{ width: '100%' }}>
        <DayDock variant="partial" dateLabel="Выполнено 3 из 4 · сегодня" onResume={() => {}}>
          <SessionRow image={plans['balance-15'].thumb} status="partial" overline="Выполнено 3 из 4 · сегодня" title="Подвижность и баланс"
            caption="15 мин · 4 упражнения" onClick={() => {}} />
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
      </div>
    </Specimen>
    <Specimen label="Два занятия и отдельный блок отмены" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{ width: '100%' }}>
        <DayDock variant="double" dateLabel="Чт, 3 декабря">
          <div className="wk-session-stack">
            <SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}}
              action={<div className="wk-session-actions">
                <IconButton icon="play-filled" size={40} corner="rounded" label="Начать тренировку" />
                <IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />
              </div>} />
            <SessionRow image={plans['balance-15'].thumb} overline="Сегодня · вечером, в 19:00" title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}}
              action={<div className="wk-session-actions">
                <IconButton icon="play-filled" size={40} corner="rounded" label="Начать тренировку" />
                <IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />
              </div>} />
          </div>
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
        <CancelledList items={[{ id: 'one', image: plans['body-10'].thumb, title: 'Занятие на всё тело', caption: '10 мин', onRestore: () => {}, onDelete: () => {} }]} />
      </div>
    </Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="До составления расписания" surface="none" width={360}>
      <DayDock variant="free" dateLabel="Сб, 5 декабря" title="Сначала составьте расписание"
        caption="После этого можно добавить разовое занятие." setupLabel="Составить расписание" onSetup={() => {}} />
    </Specimen>
    <Specimen label="Пропущено · только перенос" surface="none" width={360}><DayDock variant="missed" dateLabel="Пропущено · чт, 10 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.thumb} onMove={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
  </Gallery>,
};

export const Misc = {
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>,
};

export const GestureHint = {
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  },
};

export const MovedDay = {
  name: 'Месяц · дата переноса',
  render: () => {
    const [selected, setSelected] = useState('2026-12-06');
    const weeks = buildMonth({ ...planState, moved: { '2026-12-03': '2026-12-06' } }, today, 2026, 11);
    return <div className="wk-root" style={{ maxWidth: 393, padding: 12 }}>
      <MonthCalendar title="Декабрь 2026" weeks={weeks} selected={selected} onSelect={day => setSelected(day.key)}
        attention={selected === '2026-12-06' ? { day: selected, text: 'Перенесли с 3 декабря на 6 декабря' } : null} />
    </div>;
  },
};
