import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { version as appVersion } from '../../package.json';
import { Button, IconButton } from './Button';
import { EmptyList, ListRow } from './Cards';
import { Icon } from './Icon';
import { ChoiceChip } from './Sheet';
import { ReminderModeOptions } from './ReminderModeOptions';
import { Screen, ScreenHeader } from './Screen';
import { ElasticScroll } from './ElasticScroll';
import { MeasurementSheet } from './MeasurementSheet';
import { cancelledSessionsOn, DAY_LIMIT, formatWeekdayDay, monthGenitive, parse, sessionsOn, weekdayTitle } from '../calendar';
import { plans } from '../data';
import { reminderMode, scheduledReminders } from '../reminders';
export { ReminderModeOptions } from './ReminderModeOptions';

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
  const { go, state, setSheet } = app;
  const schedule = state.schedule;
  const plan = plans[schedule?.key];
  const mode = reminderMode(state);
  const hasMeasurements = Object.values(state.measurements ?? {}).some(Boolean);
  return <AccountPage app={app} title="Профиль">
    <section className="wk-profile__section">
      <h2>Тренировки</h2>
      <div className="wk-card wk-profile__rows">
        <ProfileRow icon="reminder-calendar" title="Расписание"
          caption={plan ? schedule.days.map(day => weekdayTitle[day]).join(' и ') + ' · ' + (plan.focus === 'body' ? 'всё тело' : plan.focus === 'balance' ? 'баланс' : plan.title) + ', ' + plan.minutes + ' мин' : 'Не настроено'}
          onClick={() => setSheet('schedule')} />
        <ProfileRow icon="profile-bell" title="Напоминания" caption={mode.label} onClick={() => go('reminder-settings')} />
      </div>
    </section>
    <section className="wk-profile__section">
      <h2>Здоровье</h2>
      <div className="wk-card wk-profile__rows">
        <ProfileRow icon="restrictions" title="Физические ограничения"
          caption={(state.limits ?? 'Не указаны') || 'Ограничений нет'} onClick={() => go('limits')} />
        <ProfileRow icon="profile-list" title="Измерения тела" caption={hasMeasurements ? 'Указаны' : 'Не указаны'}
          onClick={() => go('measurements')} />
      </div>
    </section>
    <p className="wk-profile__version">Версия приложения {appVersion}</p>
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

const basicMeasurements = [['height', 'Рост', 'см', 17000, 100], ['weight', 'Вес', 'кг', 6500, 10]];
const circumferenceMeasurements = [['chest', 'Грудь', 'см', 9000, 10], ['waist', 'Талия', 'см', 7500, 10], ['hips', 'Бёдра', 'см', 9500, 10]];
const measurementGroups = [
  { title: 'Рост и вес', fields: basicMeasurements },
  { title: 'Обхваты', fields: circumferenceMeasurements },
];

export function MeasurementsScreen({ app }) {
  const current = app.state.measurements ?? {};
  const reducedMotion = useReducedMotion();
  const groups = measurementGroups.map(({ title, fields }) => ({
    title, fields: fields.filter(([id]) => current[id]),
  })).filter(({ fields }) => fields.length);
  const hasValues = groups.length > 0;
  const action = <Button block variant={hasValues ? 'secondary' : 'primary'} onClick={() => app.go('edit-measurements')}>
    {hasValues ? 'Изменить измерения' : 'Добавить измерения'}
  </Button>;

  return <AccountPage app={app} title="Измерения тела" footer={<div className="wk-account__footer">{action}</div>}>
    <motion.div className="wk-measurement-summary" initial={reducedMotion ? false : { y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }} transition={{ duration: .22 }}>
      {hasValues ? groups.map(({ title, fields }) => <section key={title} className="wk-account__measurements">
        <h2>{title}</h2>
        <dl className="wk-card">{fields.map(([id, name, unit]) => <div key={id}><dt>{name}</dt>
          <dd>{String(current[id]).replace('.', ',')} <span>{unit}</span></dd></div>)}</dl>
      </section>) : <div className="wk-card wk-measurement-empty">
        <span className="wk-measurement-empty__icon"><Icon name="profile-list" size={26} /></span>
        <h2>Пока нет измерений</h2>
        <p className="wk-secondary-sm">Запишите рост, вес или обхваты. Можно начать с одного измерения.</p>
      </div>}
    </motion.div>
  </AccountPage>;
}

export function MeasurementsEditor({ app }) {
  const initial = app.state.measurements ?? {};
  const [values, setValues] = useState(() => Object.fromEntries(
    measurementGroups.flatMap(({ fields }) => fields.map(([id]) => [id, String(initial[id] ?? '')])),
  ));
  const [showCircumferences, setShowCircumferences] = useState(() => circumferenceMeasurements.some(([id]) => initial[id]));
  const [editing, setEditing] = useState(null);
  const reducedMotion = useReducedMotion();
  const formId = useId();
  const optionalId = formId + '-circumferences';
  const normalized = Object.fromEntries(Object.entries(values).map(([id, value]) => [id, value.trim()]));
  const changed = Object.entries(normalized).some(([id, value]) => value !== String(initial[id] ?? ''));
  const save = event => {
    event.preventDefault();
    if (!changed) return;
    app.setState(current => {
      const next = { ...current.measurements };
      for (const [id, value] of Object.entries(normalized)) {
        if (value) next[id] = value;
        else delete next[id];
      }
      return { ...current, measurements: next };
    });
    app.back();
    app.notify('Измерения сохранены', undefined, 'success');
  };
  const close = () => app.setSheet(null);
  function apply(value) {
    setValues(current => ({ ...current, [editing.id]: value }));
    close();
  }
  const renderField = ([id, name, unit, fallback, step]) => <button key={id} type="button"
    className="wk-account__field" aria-haspopup="dialog" onClick={() => {
      const saved = Math.round(Number(values[id].replace(',', '.')) * 100);
      setEditing({ id, name, unit, step, value: saved > 0 && saved <= 99999 ? saved : fallback });
      app.setSheet('measurement-value');
    }}>
    <span className="wk-account__field-label">{name}</span>
    <span className="wk-account__field-entry">{values[id] ? values[id].replace('.', ',') + ' ' + unit : 'Не указано'}</span>
    <Icon name="profile-chevron" />
  </button>;
  return <><AccountPage app={app} title="Измерения тела"
    footer={<div className="wk-account__footer"><Button block type="submit" form={formId} disabled={!changed}>Сохранить измерения</Button></div>}>
    <form id={formId} onSubmit={save} className="wk-account__form wk-measurement-form">
      <p className="wk-secondary-sm">Заполните только те поля, которые хотите сохранить.</p>
      <section className="wk-account__measurements">
        <h2>Рост и вес</h2>
        {basicMeasurements.map(renderField)}
      </section>
      <section className="wk-account__measurements wk-measurement-optional">
        <button type="button" className="wk-measurement-optional__button" aria-expanded={showCircumferences}
          aria-controls={optionalId} onClick={() => setShowCircumferences(open => !open)}>
          <span><strong>Обхваты</strong><small>Грудь, талия и бёдра</small></span>
          <Icon name="chevron-down" />
        </button>
        <div id={optionalId}>
          <AnimatePresence initial={false}>
            {showCircumferences && <motion.div className="wk-measurement-optional__fields"
              initial={reducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : .22, ease: 'easeOut' }}>
              {circumferenceMeasurements.map(renderField)}
            </motion.div>}
          </AnimatePresence>
        </div>
      </section>
    </form>
  </AccountPage>
    <AnimatePresence>{app.sheet === 'measurement-value' && editing && <MeasurementSheet key={editing.id}
      name={editing.name} unit={editing.unit} step={editing.step} value={editing.value}
      onChange={value => setEditing(current => ({ ...current, value }))} onClose={close}
      onConfirm={() => apply(String(editing.value / 100).replace('.', ','))}
      onClear={values[editing.id] ? () => apply('') : undefined} />}
    </AnimatePresence>
  </>;
}

const dateLabel = (day, short = false) => {
  if (!day) return '';
  const date = parse(day);
  const month = monthGenitive[date.getMonth()];
  return date.getDate() + ' ' + (short ? month.slice(0, 3) : month);
};

function reminderContents(item) {
  if (item.type === 'workout') {
    if (item.scheduled) return { icon: 'profile-bell', tone: 'blue', title: item.plan.title,
      caption: formatWeekdayDay(parse(item.day)) + ' · ' + item.plan.minutes + ' мин' + (item.workoutTime ? ' · в ' + item.workoutTime : '') +
        (item.reminderDay && item.reminderDay !== item.day ? '. Напомним ' + dateLabel(item.reminderDay) : '') };
    const title = item.offset ? 'Завтра — ' + item.plan.title : 'Тренировка сегодня';
    const caption = item.offset ? formatWeekdayDay(parse(item.day)) + ' · ' + item.plan.minutes + ' минут' +
      (item.workoutTime ? ' · в ' + item.workoutTime : '') + (item.nextMorning ? '. Напомним утром' : '')
      : item.plan.title + ' · ' + item.plan.minutes + ' мин' + (item.workoutTime ? ' · в ' + item.workoutTime : item.time === '09:00' ? '. Лучше начать до 20:00' : '.');
    return { icon: item.offset ? 'reminder-calendar' : 'profile-bell', tone: 'blue', title, caption };
  }
  if (item.type === 'streak') {
    return { icon: 'medal', tone: 'green', title: '2 недели без пропусков', caption: 'Все занятия плана выполнены. Так держать!' };
  }
  if (item.type === 'weekly') {
    return { icon: 'chart', title: 'Итоги недели', caption: item.done + ' из ' + item.total + ' занятий · ' + item.minutes + ' минут движения' };
  }
  if (item.type === 'collection') {
    return { icon: 'sparkles', title: 'Новое в подборках', caption: item.caption };
  }
  return { icon: 'reminder-calendar', tone: 'yellow', title: item.type === 'moved' ? 'Занятие перенесено' : 'Занятие отменено',
    caption: item.to ? 'С ' + dateLabel(item.from) + ' на ' + dateLabel(item.to) + (item.time ? ' в ' + item.time : ' — недельный план не изменился') : dateLabel(item.from) };
}

export function ReminderRow({ item, onClick, onStart, onMove, onRestore, compact = false }) {
  const { icon, tone, title, caption } = reminderContents(item);
  const Content = onClick ? 'button' : 'div';
  const isChange = item.type === 'moved' || item.type === 'cancelled';
  const eventTime = isChange ? null : item.time;
  const meta = eventTime
    ? (item.workoutTime || item.scheduled ? eventTime : eventTime.replace(/^0/, ''))
    : dateLabel(item.created ?? item.day, true);
  return <article className="wk-notification" data-unread={item.unread || undefined} data-type={item.type}
    data-compact={compact || undefined} data-change={compact && isChange || undefined}>
    <Content className="wk-notification__body" type={onClick ? 'button' : undefined} onClick={onClick}>
      {!(compact && isChange) && <span className="wk-notification__icon" data-tone={tone}><Icon name={icon} size={24} /></span>}
      <span className="wk-notification__text"><strong>{title}</strong><span className="wk-caption">{caption}</span>
        {onClick && isChange && <span className={compact ? 'wk-notification__link' : 'wk-sr-only'}>Показать в календаре</span>}
        {onClick && compact && item.type === 'workout' && <span className="wk-notification__link">Открыть тренировку</span>}
      </span>
      <span className="wk-notification__meta">{!(compact && isChange) && <span>{meta}</span>}
        {item.unread && <span className="wk-notification__dot" aria-label="Не прочитано" />}
      </span>
    </Content>
    {item.unread && onStart && <div className="wk-notification__actions">
      <Button size="medium" corner="rounded" onClick={onStart}>Начать</Button>
      {onMove && <Button size="medium" corner="rounded" variant="secondary" onClick={onMove}>Перенести</Button>}
    </div>}
    {onRestore && <div className="wk-notification__actions"><Button size="medium" variant="secondary" onClick={onRestore}>Вернуть занятие</Button></div>}
  </article>;
}

function ReminderEmpty({ off, onClick }) {
  return <>
    <EmptyList icon="reminder-empty" title={off ? 'Напоминания выключены' : 'Пока нет напоминаний'}>
      {off ? 'Можно включить напоминания сразу для всех занятий.' : 'Даты занятий есть в календаре.'}
    </EmptyList>
    <Button block variant="secondary" onClick={onClick}>{off ? 'Настроить напоминания' : 'К календарю'}</Button>
  </>;
}

export function RemindersScreen({ app }) {
  const { state, go, readReminder, readAllReminders, openCatalog, openComplex, showCalendarDay, today, todayKey, reminders, startRun, manageSession, restoreCancelled } = app;
  const settings = () => go('reminder-settings');
  const open = item => {
    if (item.scheduled) { showCalendarDay(item.day); return; }
    readReminder(item.id);
    if (item.type === 'workout') { openComplex(item.plan.key, item.day, item.sessionId); return; }
    if (item.type === 'collection') { openCatalog(); return; }
    if (item.type === 'weekly' || item.type === 'streak') { showCalendarDay(item.created); return; }
    const position = state.reminderUpdates.findIndex(update => update.id === item.id);
    const later = state.reminderUpdates.slice(0, position).reverse();
    const destination = later.reduce((day, update) =>
      update.type === 'moved' && update.from === day && (!item.sessionId || update.sessionId === item.sessionId) ? update.to : day, item.to);
    showCalendarDay(destination ?? item.from, item.type === 'moved' ? item : null);
  };
  const off = reminderMode(state).id === 'off';
  const scheduled = scheduledReminders(state, today);
  const todayItems = reminders.filter(item => item.created === todayKey);
  const earlier = reminders.filter(item => item.created !== todayKey);
  const unread = reminders.some(item => item.unread);
  const row = item => {
    const canStart = item.type === 'workout' && item.day === todayKey;
    const onStart = canStart ? () => { readReminder(item.id); startRun(item.plan.key, item.day, null, item.sessionId); } : undefined;
    const onMove = canStart ? () => {
      readReminder(item.id);
      const session = sessionsOn(state, today, today).find(session => item.sessionId === session.id);
      if (session) manageSession(session, 'move');
    } : undefined;
    const cancelled = item.type === 'cancelled' && item.from >= todayKey
      && sessionsOn(state, parse(item.from), today).length < DAY_LIMIT
      && cancelledSessionsOn(state, item.from).find(record => record.sessionId === item.sessionId || !item.sessionId);
    return <ReminderRow key={item.id} item={item} onClick={() => open(item)} onStart={onStart} onMove={onMove}
      onRestore={cancelled ? () => restoreCancelled(item.from, cancelled.sessionId) : undefined} />;
  };
  const readAll = unread && <button type="button" className="wk-link" onClick={readAllReminders}>Отметить все прочитанными</button>;
  return <AccountPage app={app} title="Уведомления"
    action={<IconButton icon="reminder-settings" label="Настройки напоминаний" onClick={settings} />}>
    {!reminders.length && !scheduled.length ? <ReminderEmpty off={off} onClick={off ? settings : () => showCalendarDay(todayKey)} /> : <>
      {todayItems.length > 0 && <section className="wk-notifications">
        <div className="wk-section__head"><h2>Сегодня</h2>{readAll}</div>
        {todayItems.map(row)}
      </section>}
      {scheduled.length > 0 && <section className="wk-notifications">
        <div className="wk-section__head"><h2>Запланировано</h2></div>
        {scheduled.map(row)}
      </section>}
      {earlier.length > 0 && <section className="wk-notifications">
        <div className="wk-section__head"><h2>Ранее</h2>{!todayItems.length && readAll}</div>
        {earlier.map(row)}
      </section>}
    </>}
  </AccountPage>;
}

export function ReminderSettings({ app }) {
  return <AccountPage app={app} title="Настройки напоминаний">
    <section className="wk-reminder-settings">
      <h2>Когда напоминать</h2>
      <ReminderModeOptions selected={reminderMode(app.state).id}
        onSelect={id => app.setState(current => ({ ...current, reminderMode: id }))} />
      <p className="wk-secondary-sm">Общий режим действует для занятий без своего напоминания. Если время напоминания выбрано в занятии, используем его. Режим «Не напоминать» выключает все напоминания о тренировках.</p>
    </section>
  </AccountPage>;
}
