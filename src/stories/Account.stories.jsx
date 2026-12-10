import { useState } from 'react';
import { ProfileRow, ReminderModeOptions, ReminderRow } from '../components/Account';
import { plans } from '../data';
import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import '../app.css';

export default { title: 'Компоненты/Профиль и напоминания', decorators: [surfaceDecorator] };

export const ProfileRows = {
  name: 'Строка профиля',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройка тренировок"><ProfileRow icon="profile-bell" title="Напоминания" caption="За день и в день тренировки" onClick={() => {}} /></Specimen>
    <Specimen label="Расписание"><ProfileRow icon="reminder-calendar" title="Расписание" caption="Чт и пт · всё тело, 20 мин" onClick={() => {}} /></Specimen>
    <Specimen label="Здоровье"><ProfileRow icon="profile-info" title="Физические ограничения" caption="Не указаны" onClick={() => {}} /></Specimen>
  </Gallery>,
};

const workout = { type: 'workout', day: '2026-12-03', time: '09:00', offset: 0, plan: plans['body-20'] };
const reminderVariants = [
  ['Сегодня · непрочитано', { ...workout, unread: true }],
  ['Завтра · прочитано', { ...workout, day: '2026-12-04', offset: 1 }],
  ['Перенос', { type: 'moved', from: '2026-12-03', created: '2026-12-03', to: '2026-12-06', unread: true }],
  ['Отмена', { type: 'cancelled', from: '2026-12-03', created: '2026-12-03', unread: true }],
];

export const ReminderRows = {
  name: 'Уведомления о занятиях',
  render: () => <Gallery columns={1}>
    {reminderVariants.map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} onClick={() => {}} onStart={item.offset === 0 ? () => {} : undefined} onMove={() => {}} />
    </Specimen>)}
  </Gallery>,
};

export const CompactNotifications = {
  name: 'Карточки уведомлений',
  render: () => <Gallery columns={1}>
    {reminderVariants.filter(([label]) => label !== 'Завтра · прочитано').map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} compact onClick={() => {}} />
    </Specimen>)}
  </Gallery>,
};

function InteractiveModes({ detailed }) {
  const [selected, setSelected] = useState('both');
  return <ReminderModeOptions selected={selected} onSelect={setSelected} detailed={detailed} />;
}

export const ReminderModes = {
  name: 'Выбор режима напоминаний',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройки"><InteractiveModes /></Specimen>
    <Specimen label="Шторка с пояснениями"><InteractiveModes detailed /></Specimen>
  </Gallery>,
};
