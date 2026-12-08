import { useId, useState } from 'react';
import { Button, IconButton } from './Button';
import { ListRow } from './Cards';
import { Icon } from './Icon';
import { OptionRow, Sheet, SheetFooter, ChoiceChip } from './Sheet';
import { Screen, ScreenHeader } from './Screen';
import { ElasticScroll } from './ElasticScroll';
import { monthGenitive, parse } from '../calendar';
import { reminderMode, reminderModes } from '../reminders';

function AccountPage({ app, title, action, footer, children }) {
  return <Screen app={app} className="wk-screen--account" onBack={app.back}>
    <ScreenHeader title={title} onBack={app.back} action={action} />
    <ElasticScroll className="wk-screen__scroll" contentClassName="wk-account__content">{children}</ElasticScroll>
    {footer}
  </Screen>;
}

export function ProfileRow({ icon, title, caption, onClick }) {
  return <ListRow icon={icon} title={title} caption={caption} onClick={onClick} trailing={<Icon name="profile-chevron" />} />;
}

export function ProfileScreen({ app }) {
  const { go, state } = app;
  const mode = reminderMode(state);
  const hasMeasurements = Object.values(state.measurements ?? {}).some(Boolean);
  return <AccountPage app={app} title="Профиль">
    <section className="wk-profile__section">
      <h2>Тренировки</h2>
      <div className="wk-card wk-profile__rows">
        <ProfileRow icon="profile-bell" title="Напоминания" caption={mode.label} onClick={() => go('reminders')} />
      </div>
    </section>
    <section className="wk-profile__section">
      <h2>Здоровье</h2>
      <div className="wk-card wk-profile__rows">
        <ProfileRow icon="profile-info" title="Физические ограничения"
          caption={(state.limits ?? 'Не указаны') || 'Ограничений нет'} onClick={() => go('limits')} />
        <ProfileRow icon="profile-list" title="Измерения тела" caption={hasMeasurements ? 'Указаны' : 'Не указаны'}
          onClick={() => go('measurements')} />
      </div>
    </section>
  </AccountPage>;
}

function AccountNotice({ title, children }) {
  return <div className="wk-account__notice">
    {title && <h2>{title}</h2>}
    {children}
  </div>;
}

export function LimitsScreen({ app }) {
  const { go, state, setState } = app;
  const edit = () => go('edit-limit');
  const setNone = () => setState(current => ({ ...current, limits: '' }));
  const limit = state.limits;
  return <AccountPage app={app} title="Физические ограничения">
    {limit ? <>
      <AccountNotice title="Ограничения для тренировок">
        <div className="wk-account__notice-line"><Icon name="limits-info" /><span>{limit}</span></div>
      </AccountNotice>
      <div className="wk-account__actions">
        <Button block variant="secondary" onClick={edit}>Изменить запись</Button>
        <Button block variant="tertiary" onClick={setNone}>Указать, что ограничений нет</Button>
      </div>
    </> : limit === '' ? <>
      <AccountNotice>
        <div className="wk-account__notice-line"><Icon name="limits-check" />Ограничений нет</div>
        <p className="wk-secondary-sm">Если появятся ограничения, добавьте их здесь.</p>
      </AccountNotice>
      <Button block variant="secondary" onClick={edit}>Добавить ограничение</Button>
    </> : <>
      <AccountNotice title="Пока ничего не указано">
        <p className="wk-secondary-sm">Укажите ограничения по здоровью или движения, которых нужно избегать на тренировках.</p>
      </AccountNotice>
      <Button block onClick={edit}>Добавить ограничение</Button>
      <Button block variant="secondary" onClick={setNone}>Ограничений нет</Button>
    </>}
  </AccountPage>;
}

export function LimitEditor({ app }) {
  const [value, setValue] = useState(app.state.limits ?? '');
  const formId = useId();
  const text = value.trim();
  const save = event => {
    event.preventDefault();
    if (!text) return;
    app.setState(current => ({ ...current, limits: text }));
    app.back();
  };
  return <AccountPage app={app} title="Ограничение"
    footer={<div className="wk-account__footer"><Button block type="submit" form={formId} disabled={!text}>Сохранить</Button></div>}>
    <form id={formId} onSubmit={save} className="wk-account__form">
      <p className="wk-secondary-sm">Опишите ограничение или движение, которого нужно избегать.</p>
      <label className="wk-account__textarea">
        <span className="wk-caption">Описание ограничения</span>
        <textarea value={value} onChange={event => setValue(event.target.value)} maxLength={500} rows={5} />
      </label>
      <div className="wk-account__examples">
        <h2>Например</h2>
        <div className="wk-chip-row">{['Без прыжков', 'Без бега'].map(example =>
          <ChoiceChip key={example} selected={value === example} onClick={() => setValue(example)}>{example}</ChoiceChip>)}</div>
      </div>
    </form>
  </AccountPage>;
}

const measurements = [
  { title: 'Рост и вес', fields: [['height', 'Рост', 'см'], ['weight', 'Вес', 'кг']] },
  { title: 'Обхваты', fields: [['chest', 'Грудь', 'см'], ['waist', 'Талия', 'см'], ['hips', 'Бёдра', 'см']] },
];

export function MeasurementsScreen({ app }) {
  const current = app.state.measurements ?? {};
  const hasValues = Object.values(current).some(Boolean);
  return <AccountPage app={app} title="Измерения тела">
    {hasValues ? measurements.map(group => <section key={group.title} className="wk-account__measurements">
      <h2>{group.title}</h2>
      <dl>{group.fields.map(([id, name, unit]) => <div key={id}><dt>{name}</dt>
        <dd>{current[id] ? current[id] + ' ' + unit : 'Не указано'}</dd></div>)}</dl>
    </section>) : <AccountNotice title="Пока нет измерений">
      <p className="wk-secondary-sm">Можно добавить рост, вес и обхваты. Заполняйте только те поля, которые вам нужны.</p>
    </AccountNotice>}
    <Button block variant={hasValues ? 'secondary' : 'primary'} onClick={() => app.go('edit-measurements')}>
      {hasValues ? 'Изменить измерения' : 'Добавить измерения'}
    </Button>
  </AccountPage>;
}

function validMeasurement(value) {
  return !value || (/^\d{1,3}(?:[.,]\d{1,2})?$/.test(value) && Number(value.replace(',', '.')) > 0);
}

export function MeasurementsEditor({ app }) {
  const initial = app.state.measurements ?? {};
  const [values, setValues] = useState(initial);
  const formId = useId();
  const normalized = Object.fromEntries(Object.entries(values).map(([id, value]) => [id, value.trim()]));
  const valid = Object.values(normalized).every(validMeasurement);
  const changed = Object.entries(normalized).some(([id, value]) => value !== (initial[id] ?? ''));
  const save = event => {
    event.preventDefault();
    if (!valid || !changed) return;
    const clean = Object.fromEntries(Object.entries(normalized).filter(([, value]) => value));
    app.setState(current => ({ ...current, measurements: clean }));
    app.back();
  };
  return <AccountPage app={app} title="Измерения тела"
    footer={<div className="wk-account__footer"><Button block type="submit" form={formId} disabled={!valid || !changed}>Сохранить измерения</Button></div>}>
    <form id={formId} onSubmit={save} className="wk-account__form">
      {measurements.map(group => <section className="wk-account__measurements" key={group.title}>
        <h2>{group.title}</h2>
        {group.fields.map(([id, name, unit]) => <label className="wk-account__field" key={id}>
          <span className="wk-caption">{name}, {unit}</span>
          <input inputMode="decimal" placeholder="Не указано" value={values[id] ?? ''} maxLength={6}
            aria-invalid={!validMeasurement(normalized[id]) || undefined}
            onChange={event => setValues(current => ({ ...current, [id]: event.target.value }))} />
        </label>)}
      </section>)}
      {!valid && <p className="wk-secondary-sm" role="status">Введите положительное число, до двух знаков после запятой.</p>}
    </form>
  </AccountPage>;
}

const dateLabel = (day, short = false) => {
  const date = parse(day);
  const month = monthGenitive[date.getMonth()];
  return date.getDate() + ' ' + (short ? month.slice(0, 3) : month);
};

export function ReminderRow({ item, onClick }) {
  if (item.type !== 'workout') {
    return <button type="button" className="wk-reminder-update" onClick={onClick}>
      <strong>{item.type === 'moved' ? 'Занятие перенесено' : 'Занятие отменено'}</strong>
      <span className="wk-caption">{item.to ? 'С ' + dateLabel(item.from) + ' на ' + dateLabel(item.to) : dateLabel(item.from)}</span>
      <span className="wk-reminder-update__action">Показать в календаре</span>
      {item.unread && <span className="wk-reminder-dot" aria-label="Не прочитано" />}
    </button>;
  }
  return <button type="button" className="wk-reminder-row" onClick={onClick}>
    <Icon name={item.offset ? 'reminder-calendar' : 'profile-bell'} />
    <span className="wk-reminder-row__text">
      <span>Тренировка {item.offset ? 'завтра' : 'сегодня'}</span>
      <span>{item.plan.title} · {item.plan.minutes} мин</span>
      <span className="wk-secondary-sm">{item.offset ? 'Открыть занятие' : 'Открыть тренировку'}</span>
    </span>
    <span className="wk-caption wk-reminder-row__date">{dateLabel(item.day, true)}</span>
    {item.unread && <span className="wk-reminder-dot" aria-label="Не прочитано" />}
  </button>;
}

function ReminderEmpty({ off, onClick }) {
  return <>
    <div className="wk-reminders__empty">
      <Icon name="reminder-empty" />
      <h2>{off ? 'Напоминания выключены' : 'Нет ближайших напоминаний'}</h2>
      <p className="wk-secondary-sm">{off ? 'Включите их, чтобы получать подсказки о предстоящих тренировках.' : 'Проверьте в календаре, на какие дни запланированы тренировки.'}</p>
    </div>
    <Button block variant="secondary" onClick={onClick}>{off ? 'Настроить напоминания' : 'К календарю'}</Button>
  </>;
}

export function RemindersScreen({ app }) {
  const { state, go, readReminder, openComplex, showCalendarDay, todayKey, reminders } = app;
  const settings = () => go('reminder-settings');
  const open = item => {
    readReminder(item.id);
    if (item.type === 'workout') openComplex(item.plan.key, item.day);
    else {
      const updates = state.reminderUpdates;
      const later = updates.slice(0, updates.findIndex(update => update.id === item.id)).reverse();
      const destination = later.reduce((day, update) => update.type === 'moved' && update.from === day ? update.to : day, item.to);
      showCalendarDay(destination ?? item.from, item.type === 'moved' ? item : null);
    }
  };
  const off = reminderMode(state).id === 'off';
  const updates = reminders.filter(item => item.type !== 'workout');
  const workouts = reminders.filter(item => item.type === 'workout');
  return <AccountPage app={app} title="Напоминания"
    action={!off ? <IconButton icon="reminder-settings" label="Настройки напоминаний" size={40} onClick={settings} /> : undefined}>
    {!reminders.length ? <ReminderEmpty off={off} onClick={off ? settings : () => showCalendarDay(todayKey)} /> : <>
      {updates.length > 0 && <div className="wk-reminders__updates">{updates.map(item =>
        <ReminderRow key={item.id} item={item} onClick={() => open(item)} />)}</div>}
      {workouts.length > 0 && <section className="wk-reminders__list">
        {updates.length > 0 && <h2>Ближайшее занятие</h2>}
        {workouts.map(item => <ReminderRow key={item.id} item={item} onClick={() => open(item)} />)}
      </section>}
    </>}
  </AccountPage>;
}

export function ReminderModeOptions({ selected, onSelect, detailed }) {
  const id = useId();
  return <div className="wk-reminder-options" data-detailed={detailed || undefined} role="group" aria-label="Когда напоминать">
    {reminderModes.map(mode => <OptionRow key={mode.id} name={id} value={mode.id} title={mode.label}
      caption={detailed ? mode.caption : undefined}
      selected={selected === mode.id} onSelect={() => onSelect(mode.id)} />)}
  </div>;
}

export function ReminderSettings({ app }) {
  return <AccountPage app={app} title="Настройки напоминаний">
    <section className="wk-reminder-settings">
      <h2>Когда напоминать</h2>
      <ReminderModeOptions selected={reminderMode(app.state).id}
        onSelect={id => app.setState(current => ({ ...current, reminderMode: id }))} />
    </section>
  </AccountPage>;
}

export function ReminderModeSheet({ app }) {
  const [selected, setSelected] = useState(reminderMode(app.state).id);
  const close = () => app.setSheet('schedule');
  const save = () => {
    app.setState(current => ({ ...current, reminderMode: selected }));
    close();
  };
  return <Sheet title="Напоминания" divider={false} onClose={close}
    footer={<SheetFooter primary="Готово" onPrimary={save} />}>
    <div className="wk-sheet-section">
      <h3>Когда напомнить?</h3>
      <p className="wk-secondary-sm">Подсказки появятся в разделе «Напоминания».</p>
    </div>
    <ReminderModeOptions detailed selected={selected} onSelect={setSelected} />
  </Sheet>;
}
