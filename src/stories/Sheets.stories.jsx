import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { ActionBar, ActionRow, ChoiceChip, DateOption, OptionRow, ScheduleTip, SelectionTip, SessionSummary, SettingRow, Sheet, SheetFooter, SheetHeader, Toggle, WeekdayToggle } from '../components/Sheet';
import { Button, IconButton } from '../components/Button';
import { ExerciseProgress } from '../components/Player';
import { ReminderModeOptions } from '../components/Account';
import { covers } from '../data';
import { reminderModes } from '../reminders';
import { weekdayFull, weekdayTitle } from '../calendar';

export default { title: 'Компоненты/Шторки' };

export const Anatomy = {
  name: 'Шторка · сборка',
  parameters: { docs: { description: { story: '[Вложенные шторки и подтверждение в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-19067)' } } },
  render: () => {
    const [days, setDays] = useState([3]);
    const [rem, setRem] = useState('both');
    const [nested, setNested] = useState(false);
    return <div className="wk-root" style={{ width: 393, background: '#3a3a3a', paddingTop: 80, borderRadius: 32, overflow: 'hidden' }}>
      <Sheet inline title={nested ? 'Напоминания' : 'Расписание'} onBack={nested ? () => setNested(false) : undefined}
        onClose={nested ? () => setNested(false) : undefined} footer={!nested && <SheetFooter primary="Сохранить расписание" disabled={!days.length} />}>
        {nested ? <ReminderModeOptions detailed selected={rem} onSelect={id => { setRem(id); setNested(false); }} /> : <>
        <div className="wk-sheet-section"><h3>В какие дни занимаемся?</h3><p className="wk-secondary-sm">Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними.</p></div>
        <div className="wk-weekday-block">
          <div className="wk-weekdays">{weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)}
            onToggle={() => setDays(ds => ds.includes(i) ? ds.filter(x => x !== i) : [...ds, i])} />)}</div>
          <ScheduleTip active={days.length === 1 && days[0] === 3} column={3} />
        </div>
        <div>
          <SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} />
          <SettingRow label="Напоминания" value={reminderModes.find(mode => mode.id === rem).label} icon="profile-bell" onClick={() => setNested(true)} divider={false} />
        </div>
        </>}
      </Sheet>
    </div>;
  },
};

export const Parts = {
  name: 'Части шторки',
  render: () => <>
    <Gallery title="Заголовок и футер" columns={2}>
      <Specimen label="Шторка v2 / Заголовок" note="с разделителем" surface="white" width={393}><div style={{ width: '100%' }}><SheetHeader title="Техника упражнения" onClose={() => {}} /></div></Specimen>
      <Specimen label="Шторка v2 / Заголовок" note="без разделителя" surface="white" width={393}><div style={{ width: '100%' }}><SheetHeader title="Подобрать комплекс" onClose={() => {}} divider={false} /></div></Specimen>
      <Specimen label="Шторка v2 / Вложенный заголовок" surface="white" width={393}><div style={{ width: '100%' }}><SheetHeader title="Напоминания" onBack={() => {}} onClose={() => {}} /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="одна кнопка" surface="white" width={393}><div style={{ width: '100%' }}><SheetFooter primary="Понятно" /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="две кнопки, без разделителя" surface="white" width={393}><div style={{ width: '100%' }}><SheetFooter primary="Сохранить" secondary="Сбросить" divider={false} /></div></Specimen>
    </Gallery>
    <Gallery title="Строки" columns={2}>
      <Specimen label="Шторка v2 / Опция" note="обычная" surface="white" width={360}><div style={{ width: '100%' }}><OptionRow title="Подвижность и баланс" caption="Суставы, равновесие" name="a" /></div></Specimen>
      <Specimen label="Шторка v2 / Опция" note="выбрана, с обложкой" surface="white" width={360}><div style={{ width: '100%' }}><OptionRow title="Занятие на всё тело" caption="Основные группы мышц" image={covers.body} selected name="b" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="иконка + шеврон" surface="white" width={360}><div style={{ width: '100%' }}><SettingRow label="Расписание" value="Чт, Пт" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="обложка + шеврон" surface="white" width={360}><div style={{ width: '100%' }}><SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="иконка + тумблер" surface="white" width={360}><div style={{ width: '100%' }}><SettingRow label="Напоминания" value="Утром в день занятия" icon="bell" trailing="toggle" checked /></div></Specimen>
      <Specimen label="Шторка v2 / Действие" note="обычное и опасное" surface="white" width={360}><div style={{ width: '100%' }}>
        <ActionRow icon="calendar" title="Перенести на другой день" caption="Покажем свободные дни рядом" />
        <ActionRow icon="trash" title="Отменить занятие" caption="Остальные дни плана не изменятся" destructive /></div></Specimen>
      <Specimen label="Шторка v2 / Занятие" note="сводка в шторках переноса и управления" surface="white" width={360}><div style={{ width: '100%' }}>
        <SessionSummary image={covers.thumb} overline="Чт, 3 декабря" title="Занятие на всё тело" caption="Запланировано · 20 мин" /></div></Specimen>
    </Gallery>
    <Gallery title="Выбор" columns={4}>
      <Specimen label="День недели" note="обычный / выбран" surface="white"><div style={{ display: 'flex', gap: 8 }}><WeekdayToggle label="Ср" /><WeekdayToggle label="Чт" selected /></div></Specimen>
      <Specimen label="Тумблер" note="вкл / выкл" surface="white"><div style={{ display: 'flex', gap: 12 }}><Toggle checked label="Вкл" /><Toggle checked={false} label="Выкл" /></div></Specimen>
      <Specimen label="Чип выбора" note="обычный / выбран" surface="white"><div style={{ display: 'flex', gap: 8 }}><ChoiceChip>10 минут</ChoiceChip><ChoiceChip selected>20 минут</ChoiceChip></div></Specimen>
      <Specimen label="Дата" note="занята / свободна / выбрана / другой" surface="white" width={360}><div className="wk-date-options" style={{ width: '100%' }}><DateOption weekday="Пт" date={4} state="busy" /><DateOption weekday="Сб" date={5} /><DateOption weekday="Вс" date={6} state="selected" /><DateOption state="other" /></div></Specimen>
      <Specimen label="Подсказка выбора" note="со стрелкой" surface="white" width={340}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></Specimen>
      <Specimen label="Подсказка выбора" note="без стрелки" surface="white" width={340}><SelectionTip arrow={false}>Можно выбрать несколько дней</SelectionTip></Specimen>
    </Gallery>
  </>,
};

export const BottomActions = {
  name: 'Нижние панели действий',
  parameters: { docs: { description: { story: '[Варианты панели в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=237-13103)' } } },
  render: () => <Gallery title="Панели для экрана и шторки">
    <Specimen label="Одно действие" surface="none" width={393}><ActionBar><Button block>Продолжить</Button></ActionBar></Specimen>
    <Specimen label="Действие справа" surface="none" width={393}><ActionBar mode="end"><Button>Готово</Button></ActionBar></Specimen>
    <Specimen label="Шаг с прогрессом" surface="none" width={393}><ActionBar mode="between" progress={<ExerciseProgress total={3} current={0} value={.5} />}>
      <Button variant="tertiary">Назад</Button><Button>Продолжить</Button>
    </ActionBar></Specimen>
    <Specimen label="Два действия" surface="none" width={393}><ActionBar mode="pair" divider>
      <Button variant="secondary">Отменить</Button><Button>Сохранить</Button>
    </ActionBar></Specimen>
    <Specimen label="Пояснение и два действия" surface="none" width={393}><ActionBar mode="pair" message="Изменится только это занятие.">
      <Button variant="secondary">Отменить</Button><Button>Подтвердить</Button>
    </ActionBar></Specimen>
    <Specimen label="Сводка тренировки" surface="none" width={393}><ActionBar mode="pair">
      <Button variant="secondary">К тренировкам</Button><Button>Посмотреть</Button>
    </ActionBar></Specimen>
    <Specimen label="Компактная панель комплекса" surface="none" width={393}><ActionBar inset>
      <Button block>Начать тренировку</Button><IconButton icon="more" label="Действия с тренировкой" />
    </ActionBar></Specimen>
    <Specimen label="Комплекс с напоминанием" surface="none" width={393}><ActionBar inset message="Сегодня в 19:00">
      <Button block>Начать тренировку</Button><IconButton icon="bell" label="Настроить напоминание" />
    </ActionBar></Specimen>
  </Gallery>,
};
