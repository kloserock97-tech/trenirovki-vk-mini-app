import { WorkoutsApp } from '../WorkoutsApp';
import { phoneDecorator } from './Specimen';

const today = '2026-12-03';
const withPlan = { schedule: { days: [3, 4], key: 'body-20' }, focus: 'body', minutes: 20,
  history: [{ day: '2026-11-26', key: 'body-20', completed: 5, total: 5 }, { day: '2026-11-27', key: 'body-20', completed: 3, total: 5 }] };
const health = { limits: 'Без прыжков', measurements: { height: '170', weight: '65' } };
const newPlan = { ...withPlan, history: [] };
const doneToday = { ...withPlan, history: [{ day: today, key: 'body-20', completed: 5, total: 5 }, ...withPlan.history] };
const scheduled = { key: 'body-20', day: today, sessionId: 'schedule:' + today };
const extra = { id: 'extra-balance', key: 'balance-15', oneOff: true, reminder: '19:00' };
const doubleToday = { ...withPlan, addedSessions: { [today]: [extra] } };
const notificationExamples = {
  reminderUpdates: [
    { id: 'streak-example', type: 'streak', created: today, time: '08:30' },
    { id: 'weekly-example', type: 'weekly', created: '2026-11-30', total: 2, done: 2, minutes: 40 },
    { id: 'moved-example', type: 'moved', created: '2026-11-26', from: '2026-11-26', to: '2026-11-27' },
    { id: 'collection-example', type: 'collection', created: '2026-11-25', caption: 'Подвижность и баланс за 10 минут' },
  ],
  readReminders: ['weekly-example', 'moved-example', 'collection-example'],
  schedule: withPlan.schedule,
  hiddenSessions: ['schedule:2026-12-04'],
  addedSessions: { '2026-12-04': [{ id: 'tomorrow-balance', key: 'balance-15' }] },
  history: [],
};
const run = { key: 'body-20', step: 0, phase: 'work', elapsed: 42, completed: [], day: today, sessionId: scheduled.sessionId, paused: false, loading: false };
const finished = completed => ({ ...run, completed, finished: true, paused: true });

export default {
  title: 'Сценарии/Мини-приложение',
  component: WorkoutsApp,
  decorators: [phoneDecorator],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Свайп календаря влево и вправо листает недели или месяцы. Потяните ручку под неделей вниз, чтобы открыть месяц. Свайп запланированного занятия влево открывает перенос и отмену. Длинный свайп отменяет занятие, которое можно вернуть из уведомления. В плеере свайп картинки меняет упражнение, а нажатие ставит тренировку на паузу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края.' } },
  },
  args: { today, persist: false, insets: { top: 47, bottom: 34 } },
};

const layout = node => ({
  docs: { description: { story: '[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } },
});

export const FirstVisit = { name: '1.2 · Главная до настройки', args: { initialState: {} }, parameters: layout('229-45') };
export const Schedule = {
  name: '1.3 · Расписание и анимация сохранения',
  args: { initialState: {}, initialSheet: 'schedule' },
  parameters: {
    fitPhone: true,
    docs: { description: { story: 'Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета. [Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=229-172)' } },
  },
};
export const Today = { name: '1.4 · Сегодня · занятие в плане', args: { initialState: withPlan }, parameters: layout('229-362') };
export const CalendarOnScroll = {
  name: 'Главная · календарь при прокрутке',
  args: { initialState: doubleToday, initialPlanNotice: 'docked' },
  parameters: {
    fitPhone: true,
    docs: { description: { story: 'При прокрутке вниз заголовок «Тренировки», профиль и уведомления уходят вверх, а календарь сжимается под системной строкой. Прокрутите к началу, чтобы вернуть полную шапку. Месяц открывается нажатием на название периода. [Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1530-27095)' } },
  },
};
export const PlanReady = { name: '1.8 · Виджет «План составлен»', args: { initialState: newPlan, initialPlanNotice: 'docked' }, parameters: layout('230-5867') };
export const Month = { name: '1.9 · Месяц', args: { initialState: withPlan, initialScreen: 'month' }, parameters: layout('859-24102') };
export const Pick = { name: '1.13 · Подбор комплекса', args: { initialState: {}, initialSheet: 'pick' }, parameters: layout('230-6810') };
export const SchedulePicker = { name: '1.17 · Комплексы для расписания', args: { initialScreen: 'schedule-picker', initialState: withPlan }, parameters: layout('230-7038') };
export const Complex = { name: '2.1 · Комплекс', args: { initialState: withPlan, initialScreen: 'complex', initialView: scheduled }, parameters: layout('849-15315') };
export const ComplexExercises = {
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({ canvasElement }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  },
};
export const Player = { name: '2.2 · Упражнение на повторы', args: { initialState: withPlan, initialScreen: 'player', initialRun: run }, parameters: layout('850-15493') };
export const Rest = { name: '2.3 · Отдых между упражнениями', args: { initialState: withPlan, initialScreen: 'player', initialRun: { ...run, phase: 'rest', left: 20, restTotal: 20, completed: ['1689'], elapsed: 118 } }, parameters: layout('850-15662') };
export const Squat = { name: '2.4 · Приседания с опорой руками', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 1, elapsed: 151, completed: ['1689'] },
}, parameters: layout('858-15747') };
export const WallPushUp = { name: '2.5 · Отжимания от стены', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 2, elapsed: 340, completed: ['1689', '3132'] },
}, parameters: layout('858-15810') };
export const CalfRaises = { name: '2.6 · Подъём на носки', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 3, elapsed: 552, completed: ['1689', '3132', '0659'] },
}, parameters: layout('858-15874') };
export const Timer = { name: '2.7 · Упражнение на время', args: { initialState: withPlan, initialScreen: 'player', initialRun: { ...run, step: 4, left: 14, elapsed: 1025, completed: ['1689', '3132', '0659', '1373'] } }, parameters: layout('850-15580') };
export const Pause = { name: '2.18 · Пауза', args: { initialState: withPlan, initialScreen: 'player', initialSheet: 'pause', initialRun: { ...run, step: 4, left: 14, elapsed: 1025, completed: ['1689', '3132', '0659', '1373'] } }, parameters: layout('851-15674') };
export const PlayerLoading = {
  name: '2.13 · Загрузка иллюстрации упражнения',
  args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'loading' },
  parameters: layout('229-1488'),
};
export const PlayerError = { name: '2.12 · Тренировка не загрузилась', args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'error' }, parameters: layout('229-1453') };
export const Result = { name: '2.8 · Результат и оценка', args: { initialState: doneToday, initialScreen: 'result', initialRun: finished(['1689', '3132', '0659', '1373', '1407']) }, parameters: layout('228-386') };
export const TodayDone = { name: '2.9 · Занятие выполнено', args: { initialState: doneToday }, parameters: layout('229-575') };
export const None = { name: '2.14 · Занятие без выполнения', args: { initialState: { ...withPlan, history: [{ day: today, key: 'body-20', completed: 0, total: 5 }] }, initialScreen: 'result', initialRun: finished([]) }, parameters: layout('229-1412') };
export const Partial = { name: '2.15 · Частично выполнено', args: { initialState: { ...withPlan, history: [{ day: today, key: 'body-20', completed: 2, total: 5 }] }, initialScreen: 'result', initialRun: finished(['1689', '3132']) }, parameters: layout('229-975') };
export const RestDay = { name: '3.2 · Свободный день', args: { initialState: withPlan, initialScreen: 'month', initialSelected: '2026-12-07' }, parameters: layout('846-14190') };
export const FreeDay = { name: '3.13 · Выбран свободный день', args: { initialState: withPlan, initialSelected: '2026-12-05' }, parameters: layout('230-3957') };
export const NextWeek = { name: '3.11 · Следующая неделя', args: { initialState: withPlan, initialSelected: '2026-12-10' }, parameters: layout('230-4363') };
export const Manage = { name: '4.1 · Управление занятием', args: { initialState: withPlan, initialSheet: 'manage' }, parameters: layout('229-1541') };
export const Move = { name: '4.2 · Перенос занятия', args: { initialState: withPlan, initialSheet: 'move' }, parameters: layout('229-1697') };
export const Technique = { name: '6.3 · Техника упражнения', args: { initialState: withPlan, initialScreen: 'complex', initialView: scheduled, initialSheet: 'technique:1689' }, parameters: { ...layout('230-7284'), hideStatus: true } };
export const ShoulderTechnique = { name: '6.13 · Техника · Растяжка плеча', args: {
  ...Technique.args, initialView: { key: 'balance-15' }, initialSheet: 'technique:0669',
}, parameters: { ...layout('230-8190'), fitPhone: true } };
export const VkInsets = { name: 'Безопасные отступы VK', args: { initialState: withPlan, insets: { top: 44, bottom: 34 } } };
export const Wide = { name: 'Широкое окно', parameters: { phone: false }, decorators: [Story => <div style={{ height: '100vh' }}><Story /></div>], args: { initialState: withPlan, wide: true, insets: { top: 0, bottom: 0 } } };

export const Profile = { name: '9.1 · Профиль', args: { initialScreen: 'profile', initialState: withPlan }, parameters: layout('230-9759') };
export const ProfileSaved = { name: '9.1 · Профиль с заполненными данными', args: { initialScreen: 'profile', initialState: health } };
export const LimitsEmpty = { name: '9.2 · Физические ограничения не указаны', args: { initialScreen: 'limits' }, parameters: layout('230-9821') };
export const LimitsEdit = { name: '9.3 · Ввод физических ограничений', args: { initialScreen: 'edit-limit' }, parameters: layout('230-9854') };
export const LimitsSaved = { name: '9.5 · Физические ограничения указаны', args: { initialScreen: 'limits', initialState: health }, parameters: layout('230-9934') };
export const LimitsNone = { name: '9.6 · Ограничений нет', args: { initialScreen: 'limits', initialState: { limits: '' } }, parameters: layout('230-9967') };
export const MeasurementsEmpty = { name: '9.7 · Измерений пока нет', args: { initialScreen: 'measurements' }, parameters: layout('230-10090') };
export const MeasurementsEdit = { name: '9.8 · Изменение измерений', args: { initialScreen: 'edit-measurements' },
  parameters: { ...layout('230-10121'), fitPhone: true } };
export const MeasurementsValue = {
  name: '9.8 · Выбор роста на шкале',
  args: MeasurementsEdit.args,
  parameters: MeasurementsEdit.parameters,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /^Рост/ }));
    const sheet = await canvas.findByRole('dialog', { name: 'Рост' });
    if (!sheet.querySelector('[role="slider"]')) throw new Error('Шкала роста недоступна.');
  },
};
export const MeasurementsAddFlow = {
  name: '9.8 · Добавление измерений · весь сценарий',
  args: MeasurementsEmpty.args,
  parameters: { fitPhone: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Добавить измерения' }));
    await userEvent.click(await canvas.findByRole('button', { name: /^Вес/ }));
    const weight = await canvas.findByRole('slider', { name: 'Вес, кг' });
    await userEvent.click(weight);
    for (let i = 0; i < 5; i++) await userEvent.keyboard('{ArrowLeft}');
    await userEvent.click(canvas.getByRole('button', { name: 'Готово' }));
    await userEvent.click(canvas.getByRole('button', { name: /Обхваты/ }));
    await userEvent.click(await canvas.findByRole('button', { name: /^Талия/ }));
    await userEvent.click(await canvas.findByRole('slider', { name: 'Талия, см' }));
    await userEvent.keyboard('{PageDown}{PageDown}{PageDown}');
    await userEvent.click(canvas.getByRole('button', { name: 'Готово' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Сохранить измерения' }));
    await canvas.findByText('Измерения сохранены');
    await canvas.findByText(/64,5/, { selector: 'dd' });
    await canvas.findByText('Талия', { selector: 'dt' });
  },
};
export const MeasurementsSaved = { name: '9.9 · Измерения сохранены', args: { initialScreen: 'measurements', initialState: health }, parameters: layout('230-10191') };
export const Reminders = { name: '8.1 · Уведомления · есть непрочитанные', args: { initialScreen: 'reminders', initialState: notificationExamples }, parameters: layout('230-5320') };
export const ReminderSettings = { name: '8.2 · Настройки напоминаний', args: { initialScreen: 'reminder-settings', initialState: withPlan }, parameters: { ...layout('230-5373'), fitPhone: true } };
export const RemindersOff = { name: '8.3 · Напоминания о плане и разовых выключены', args: { initialScreen: 'reminders', initialState: { ...doubleToday, reminderMode: 'off' } }, parameters: layout('230-5436') };
export const RemindersEmpty = { name: '8.4 · Нет ближайших напоминаний', args: { initialScreen: 'reminders' }, parameters: layout('230-9726') };
export const ReminderMode = { name: '1.12 · Шторка выбора напоминаний', args: { initialSheet: 'reminder-mode', initialState: withPlan }, parameters: layout('230-6666') };
export const ReminderMoved = { name: '4.7 · Напоминание о переносе', args: { initialScreen: 'reminders', initialState: {
  ...withPlan, moved: { [today]: '2026-12-06' }, reminderUpdates: [{ id: 'move-demo', type: 'moved', from: today, to: '2026-12-06', created: today }],
} }, parameters: layout('229-2606') };
export const ReminderCancelled = { name: '4.11 · Напоминание об отмене', args: { initialScreen: 'reminders', initialState: {
  ...withPlan, cancelled: [today], reminderUpdates: [{ id: 'cancel-demo', type: 'cancelled', from: today, to: null, created: today }],
} }, parameters: layout('230-434') };

export const TodayPartial = { name: '2.16 · Продолжение частично выполненной тренировки', args: { initialState: {
  ...withPlan,
  history: [{ day: today, key: 'body-20', completed: 2, total: 5,
    checkpoint: { step: 2, phase: 'work', left: null, reps: 6, elapsed: 232, completed: ['1689', '3132'] } }],
} }, parameters: layout('229-1028') };
export const ExerciseElastic = { name: 'Плеер на компактном экране · нижняя граница прокрутки',
  parameters: { phone: false }, decorators: [Story => <div style={{ height: 560, maxWidth: 360 }}><Story /></div>],
  args: { ...Player.args, insets: { top: 0, bottom: 16 } },
};

export const AddToday = { name: '1.18 · Ещё одно занятие на сегодня', args: { initialState: withPlan, initialSheet: 'add' }, parameters: layout('997-17653') };
export const AddWorkoutPicker = {
  name: '1.18 · Выбор комплекса для разового занятия',
  args: AddToday.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /^Выбрать комплекс/ }));
    await canvas.findByRole('heading', { name: 'По темам', exact: true });
  },
};

export const DoubleToday = { name: '1.19 · Два занятия сегодня', args: { initialState: doubleToday }, parameters: layout('998-17994') };
export const TodayStillInProgress = {
  name: 'Сегодня · одно занятие выполнено, второе ещё в плане',
  args: { initialState: { ...doubleToday, history: doneToday.history } },
  parameters: layout('1530-26763'),
  play: async ({ canvas }) => {
    await canvas.findByRole('heading', { name: 'Сегодня · 2 занятия' });
    if (canvas.queryByRole('heading', { name: 'Ближайшее занятие' })) throw new Error('На сегодня ещё осталось занятие');
  },
};
export const TodayAllDone = {
  name: 'Сегодня · все занятия выполнены',
  args: { initialState: { ...doubleToday, history: [
    { ...scheduled, completed: 5, total: 5 }, { day: today, key: extra.key, sessionId: extra.id, completed: 4, total: 4 }, ...withPlan.history,
  ] } },
  parameters: layout('1530-26929'),
  play: async ({ canvas }) => {
    await canvas.findByRole('heading', { name: 'Ближайшее занятие' });
  },
};
export const WeekComplete = {
  name: 'Главная · недельный план выполнен',
  args: {
    today: '2026-12-04',
    initialState: { ...withPlan, history: [
      ...doneToday.history,
      { day: '2026-12-04', key: 'body-20', sessionId: 'schedule:2026-12-04', completed: 5, total: 5 },
    ] },
  },
  play: async ({ canvas }) => { await canvas.findByText('2 из 2 занятий'); },
};
export const DoubleMonth = { name: '1.20.2 · Месяц · два занятия', args: { initialState: doubleToday, initialScreen: 'month' }, parameters: layout('1510-26992') };
export const ResultNext = { name: '2.8.3 · Результат и следующее занятие', args: {
  initialState: { ...doubleToday, history: doneToday.history }, initialScreen: 'result',
  initialRun: finished(['1689', '3132', '0659', '1373', '1407']),
}, parameters: layout('998-18257') };
export const AddFuture = { name: '3.18 · Разовое занятие на выбранную дату', args: {
  initialState: withPlan, initialSelected: '2026-12-05', initialSheet: 'add',
}, parameters: layout('997-17799') };
export const AddedFuture = { name: '3.19 · Разовое занятие добавлено', args: {
  initialSelected: '2026-12-05', initialState: { ...withPlan, addedSessions: { '2026-12-05': [{ ...extra, key: 'body-20', reminder: '09:00' }] } },
}, parameters: layout('998-18362') };
export const DoubleMissed = { name: '3.20 · Два пропущенных занятия', args: {
  today: '2026-12-11', initialSelected: '2026-12-10', initialState: { ...withPlan, addedSessions: { '2026-12-10': [extra] } },
}, parameters: layout('998-18534') };
export const MoveOccupied = { name: '4.6 · Перенос на день с другим занятием', args: Move.args, parameters: layout('229-1867'),
  play: async ({ canvas, userEvent }) => {
    const date = await canvas.findByRole('button', { name: 'Пт 4 1 занятие' });
    await userEvent.click(date);
    date.blur();
  },
};
export const CancelWorkout = { name: '4.8 · Подтверждение отмены занятия', args: { ...Today.args, initialSheet: 'confirm-cancel' }, parameters: layout('229-2669') };
export const Explore = { name: '6.14 · Подборки тренировок · темы', args: { initialScreen: 'explore', initialState: withPlan } };
export const ExploreShort = { name: '6.15 · Подборки тренировок · до 10 минут', args: { ...Explore.args, initialFilter: 10 } };
export const ExploreShortList = { name: 'Короткие тренировки · все комплексы', args: { ...Explore.args, initialFilter: 'short' } };
export const ExploreSupportedList = { name: 'Тренировки с опорой · все комплексы', args: { ...Explore.args, initialFilter: 'supported' } };
export const ExploreLongerList = { name: 'Тренировки от 12 минут · все комплексы', args: { ...Explore.args, initialFilter: 'longer' } };
export const ExploreBalance = { name: '6.16 · Подборки тренировок · баланс и шаги', args: { ...Explore.args, initialFilter: 'balance' } };
export const ExploreSort = { name: '6.18 · Сортировка комплексов', args: { ...Explore.args, initialSheet: 'sort' } };
export const ExploreCancelControls = {
  name: '6.19 · Отмена фильтра и сортировки', args: Explore.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /^Сортировка:/ }));
    await canvas.findByRole('dialog', { name: 'Сортировка' });
    await userEvent.keyboard('{Escape}');
    await canvas.findByRole('heading', { name: 'По темам' });
    await userEvent.click(await canvas.findByRole('button', { name: 'Без коврика' }));
    await canvas.findByRole('heading', { name: '15 комплексов' });
    await userEvent.click(await canvas.findByRole('button', { name: 'Все', exact: true }));
    await canvas.findByRole('heading', { name: 'По темам' });
  },
};
export const ExploreLong = { name: '6.15 · Подборки · от 12 минут', args: { ...Explore.args, initialFilter: 'longer' } };
export const ExploreCombined = {
  name: '6.16 · Баланс до 10 минут',
  args: { ...Explore.args, initialFilter: 'balance' },
  parameters: { fitPhone: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'До 10 мин' }));
    await canvas.findByRole('heading', { name: /^\d+ комплекс/ });
  },
};
export const RemindersRead = { name: '8.5 · Все уведомления прочитаны', args: Reminders.args, parameters: layout('1002-18873'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Отметить все прочитанными' }));
    await canvas.findByText('Все уведомления прочитаны');
  },
};
export const ProfileSchedule = {
  name: '9.10 · Расписание из профиля',
  args: Profile.args,
  parameters: layout('999-18599'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: /^Расписание(?: |$)/ }));
    await canvas.findByRole('dialog', { name: 'Расписание' });
    await canvas.findByRole('button', { name: 'Сохранить изменения', exact: true });
  },
};

export const MonthWithoutSchedule = {
  name: '1.5.1 · Месяц · выбран день без расписания',
  args: { initialState: {}, initialScreen: 'month', initialSelected: '2026-12-05' },
  parameters: layout('1118-26710'),
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Составить расписание' });
    if (canvas.queryByRole('button', { name: /Добавить .*занятие/ })) throw new Error('Без расписания доступно разовое занятие.');
  },
};
export const MonthExpiredSchedule = {
  name: '1.7.2 · Месяц · выбран день после окончания плана',
  args: { ...MonthWithoutSchedule.args, initialState: { ...withPlan, schedule: { ...withPlan.schedule, endDate: '2026-12-02' } } },
  parameters: layout('1118-26879'),
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Составить новое расписание' });
    if (canvas.queryByRole('button', { name: /Добавить .*занятие/ })) throw new Error('После окончания плана доступно разовое занятие.');
  },
};
export const FirstOneOffAdded = { name: '1.7 · Ранее сохранённое разовое занятие', args: {
  initialState: { addedSessions: { [today]: [{ ...extra, key: 'body-20', reminder: '09:00' }] } },
}, parameters: layout('230-8361') };
export const CancelledDay = { name: '4.9 · Занятие отменено · отдельный блок', args: {
  initialState: { ...withPlan, cancelled: [today] },
}, parameters: layout('230-45') };
export const ExploreHelp = { name: '6.17 · Как выбрать комплекс', args: { ...Explore.args, initialSheet: 'collection-help' }, parameters: { ...layout('230-9707'), fitPhone: true } };
export const ExploreSearch = {
  name: '6.17 · Поиск по упражнениям', args: Explore.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole('searchbox'), 'разгибание ноги');
    await canvas.findByRole('heading', { name: '2 комплекса' });
  },
};
export const Saved = { name: '7.1 · Сохранённые комплексы', args: {
  initialScreen: 'saved', initialState: { ...withPlan, saved: ['body-20', 'balance-10'] },
}, parameters: layout('230-5182') };
export const SavedEmpty = { name: '7.3 · Сохранённых комплексов пока нет', args: { initialScreen: 'saved' }, parameters: layout('230-5287') };

export const SavedRemoved = { name: '7.2 · Последний комплекс убран', args: {
  initialScreen: 'saved', initialState: { ...withPlan, saved: ['body-20'] },
}, parameters: layout('230-5251'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Убрать из сохранённых: Занятие на всё тело' }));
    await canvas.findByText('Сохранённых комплексов пока нет');
  },
};

const compactPhone = {
  parameters: { phone: false },
  decorators: [Story => <div style={{ width: 'min(100vw, 360px)', height: 594 }}><Story /></div>],
};
const tuesday = '2026-12-08';
const partialBalance = { day: tuesday, key: 'balance-15', completed: 3, total: 4,
  checkpoint: { step: 3, phase: 'work', left: 12, reps: null, elapsed: 494, completed: ['1368', '1689', '1373'] } };
const compactMonth = {
  today: tuesday, initialScreen: 'month', insets: { top: 42, bottom: 34 },
  initialState: { schedule: { days: [1, 4], key: 'balance-15' }, history: [partialBalance] },
};
export const MonthPartial = {
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: { ...layout('859-16672'), fitPhone: true },
};
const triple = { ...doubleToday, addedSessions: { [today]: [extra, { id: 'extra-short', key: 'body-10', reminder: 'off', oneOff: true }] } };
export const TripleToday = {
  name: '1.19.1 · Три занятия · статистика над списком',
  args: { initialState: triple },
  parameters: layout('1040-78'),
};
export const FullDayWithCancellation = {
  name: 'Три занятия · отменённое можно вернуть после освобождения места',
  parameters: { fitPhone: true },
  args: { initialState: { ...triple, cancelledSessions: { [today]: [
    { sessionId: 'cancelled-balance', key: 'balance-15', oneOff: true, reminder: 'off' },
  ] } } },
};

const todayAt = (hours, minutes = 0) => new Date(2026, 11, 3, hours, minutes);
const morningWorkout = { id: 'today-morning', key: 'body-20', time: '09:00', oneOff: true };
const eveningWorkout = { id: 'today-evening', key: 'balance-15', time: '19:00', oneOff: true };
const flexibleWorkout = { id: 'today-flexible', key: 'body-10', oneOff: true };
const timedDay = { schedule: { days: [4], key: 'body-20' }, addedSessions: { [today]: [eveningWorkout, morningWorkout, flexibleWorkout] } };
const morningProgress = { day: today, key: morningWorkout.key, sessionId: morningWorkout.id, completed: 1, total: 5, savedAt: todayAt(9, 10).getTime() };
const todayScenario = (clock, state) => ({ parameters: { fitPhone: true }, args: { today: clock, initialState: state } });

export const TodayScheduledSlot = {
  name: 'Сегодня · наступил следующий слот',
  ...todayScenario(todayAt(19), { ...timedDay, history: [morningProgress] }),
};

export const TodayContinue = {
  name: 'Сегодня · продолжить начатую тренировку',
  ...todayScenario(todayAt(15), { ...timedDay, history: [morningProgress] }),
};

const beforeEvening = { ...timedDay, addedSessions: { [today]: [eveningWorkout, flexibleWorkout] } };

export const TodayFreeWindow = {
  name: 'Сегодня · короткая тренировка помещается в окно',
  ...todayScenario(todayAt(18, 45), beforeEvening),
};

export const TodayUpcomingSlot = {
  name: 'Сегодня · ближайшее занятие позже',
  ...todayScenario(todayAt(18, 55), beforeEvening),
};

export const TodayResults = {
  name: 'Сегодня · выполненное и оставленное незавершённым',
  ...todayScenario(todayAt(20), { ...timedDay, addedSessions: { [today]: [eveningWorkout, morningWorkout] }, history: [
    { day: today, key: eveningWorkout.key, sessionId: eveningWorkout.id, completed: 4, total: 4 },
    { ...morningProgress, leftUnfinished: true },
  ] }),
};

export const TodayTimeCollision = {
  name: 'Сегодня · совпало время занятий',
  ...todayScenario(todayAt(12), { ...timedDay, addedSessions: { [today]: [eveningWorkout] } }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Добавить тренировку' }));
    await userEvent.click(await canvas.findByRole('button', { name: '19:00', exact: true }));
    await canvas.findByText('На это время уже запланировано другое занятие.');
  },
};
export const TripleMonthCompact = {
  ...compactPhone,
  name: '1.20.1 · Три занятия · прокрутка календаря и списка',
  args: { initialScreen: 'month', initialState: triple, insets: { top: 42, bottom: 34 } },
};

export const AddAfterSchedule = {
  name: '1.8 → 1.18 · Добавить занятие сразу после сохранения плана',
  args: { initialState: {} },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Составить расписание' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Сохранить расписание' }));
    await canvas.findByText('План составлен', { selector: '.wk-plan-saved strong' });
    await userEvent.click(await canvas.findByRole('button', { name: 'Добавить тренировку' }));
    await canvas.findByRole('dialog', { name: 'Ещё одно занятие' });
  },
};

const mixedReview = {
  ...triple,
  history: [{ day: today, key: 'body-10', sessionId: 'extra-short', completed: 2, total: 3 }],
};

export const WorkoutActionPriority = {
  name: '1.19.1 · Продолжение в главной карточке',
  args: { initialState: mixedReview },
  parameters: layout('1023-18935'),
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByRole('button', { name: 'Продолжить', exact: true });
    if (canvasElement.querySelectorAll('.wk-home__day .wk-schedule-section > .wk-schedule-section__content .wk-button--primary').length !== 1) {
      throw new Error('На главной должно быть одно главное действие');
    }
  },
};

export const MonthWorkoutIcons = {
  ...compactPhone,
  name: '1.20 · Несколько занятий · компактные действия',
  args: { initialScreen: 'month', initialState: mixedReview, insets: { top: 42, bottom: 34 } },
  parameters: { ...compactPhone.parameters, ...layout('1053-19243') },
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByRole('button', { name: 'Начать тренировку: Занятие на всё тело', exact: true });
    await canvas.findByRole('button', { name: 'Продолжить тренировку: Занятие на всё тело', exact: true });
    if (canvasElement.querySelector('.wk-day-dock .wk-button--primary')) throw new Error('В доке с несколькими занятиями используются компактные действия');
  },
};

export const LimitsBeforeStart = {
  name: '6.8 · Предупреждение перед стартом с главной',
  args: { initialState: { ...withPlan, limits: 'Без прыжков' } },
  parameters: layout('1057-20355'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Начать тренировку', exact: true }));
    await canvas.findByRole('dialog', { name: 'Учтите ограничения' });
  },
};

export const ScheduleCapacityConflict = {
  name: '1.3.1 · Недельный план · дата уже заполнена',
  parameters: layout('1061-20422'),
  args: {
    initialSheet: 'schedule',
    initialState: {
      ...withPlan, addedSessions: { '2026-12-05': [
        extra, { id: 'extra-body', key: 'body-20' }, { id: 'extra-short', key: 'body-10' },
      ] },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'суббота', exact: true }));
    await canvas.findByText(/Уже есть 3 занятия 5 декабря/);
  },
};

export const RestoreInBusyDay = {
  name: '4.9 · Отменённое занятие в занятом дне',
  args: {
    initialScreen: 'month',
    initialState: { ...doubleToday, cancelledSessions: { [today]: [{ sessionId: 'extra-short', key: 'body-10', oneOff: true }] } },
  },
  parameters: layout('1057-19767'),
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Вернуть занятие: Занятие на всё тело' });
  },
};

export const CancelledDeleted = {
  name: '4.9.2 · Отменённое занятие удалено',
  args: CancelledDay.args,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Удалить отменённое занятие: Занятие на всё тело' }));
    await canvas.findByText('Отменённое занятие удалено');
  },
};

export const ReplaceWorkoutForDate = {
  name: '4.13 · Заменить комплекс на день',
  args: { initialState: withPlan, initialSelected: '2026-12-04', initialSheet: 'replace' },
  parameters: layout('1105-20818'),
};

export const ReplacedWorkoutForDate = {
  name: '4.14 · Комплекс заменён на одну дату',
  args: {
    initialSelected: '2026-12-04',
    initialState: { ...withPlan, swapped: { 'schedule:2026-12-04': 'balance-15' } },
  },
  parameters: layout('1105-20886'),
};

export const CatalogComplex = {
  name: '6.19 · Комплекс из подборки',
  args: { initialState: withPlan, initialScreen: 'complex', initialView: { key: 'balance-15', source: 'catalog' } },
  parameters: layout('1107-21856'),
};

export const CatalogPlace = {
  name: '6.20 · Добавить в календарь',
  args: { ...CatalogComplex.args, initialSheet: 'place' },
  parameters: layout('1105-20919'),
};

export const CatalogPlaceMonth = {
  name: '6.20.1 · Выбрать дату в календаре',
  args: CatalogPlace.args,
  parameters: layout('1105-20984'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Другой', exact: true }));
    await canvas.findByRole('dialog', { name: 'Календарь на месяц' });
  },
};

export const CatalogPlaced = {
  name: '6.21 · Комплекс из подборки добавлен',
  args: {
    initialSelected: '2026-12-05',
    initialState: { ...withPlan, addedSessions: { '2026-12-05': [{ id: 'one-off:catalog', key: 'balance-15', oneOff: true, reminder: '09:00' }] } },
  },
  parameters: layout('1105-21031'),
};

// Alternate dates use the same application screens and persistence model as the main flow.
const friday = '2026-12-04';
const saturday = '2026-12-05';
const sunday = '2026-12-06';
const expiredPlan = { ...withPlan, schedule: { days: [1, 3], key: 'body-20', endDate: '2026-12-02' },
  history: [{ day: '2026-12-01', key: 'body-20', completed: 5, total: 5 }] };
const earlierPlan = { ...withPlan, schedule: { ...withPlan.schedule, startDate: '2026-11-19' }, history: [] };
const cancelled = day => ({ ...withPlan, cancelled: [day] });
const moveState = (from, to) => ({ ...withPlan, hiddenSessions: ['schedule:' + from],
  addedSessions: { [to]: [{ id: 'schedule:' + from, key: 'body-20', movedFrom: from }] } });
const oneOffSaturday = { ...withPlan, addedSessions: { [saturday]: [{ ...extra, id: 'one-off-saturday' }] } };
const monthAt = (day, initialState = withPlan) => ({ initialScreen: 'month', initialSelected: day, initialState });
const manageAt = (day, initialSheet, initialState = withPlan, destination) => ({ initialSelected: day, initialSheet, initialState,
  initialTarget: { day }, initialActionDate: destination });
const previewPlan = (key, move) => ({ initialScreen: 'complex', initialState: withPlan, initialView: { key, source: 'catalog' },
  ...(move ? { initialSheet: 'technique:' + move } : {}) });

export const BeforePlanMonth = {
  name: "1.5 · Месяц · До настройки",
  args: monthAt(today, {}),
  parameters: layout('859-25556'),
};

export const ExpiredPlanHome = {
  name: "1.6 · Главная · период тренировок завершён",
  args: { initialState: expiredPlan },
  parameters: layout('1118-26757'),
};

export const ExpiredPlanMonth = {
  name: "1.7 · Месяц · период тренировок завершён",
  args: monthAt(today, expiredPlan),
  parameters: layout('1118-26785'),
};

export const ExpiredPlanPastSession = {
  name: "1.7.1 · Месяц · занятие из завершённого периода",
  args: monthAt('2026-12-01', expiredPlan),
  parameters: layout('1118-26832'),
};

export const HomeRemindersOff = {
  name: "1.10 · Напоминания выключены",
  args: { initialState: { ...withPlan, reminderMode: 'off' } },
  parameters: layout('230-6304'),
};

export const MonthRemindersOff = {
  name: "1.11 · Месяц · Напоминания выключены",
  args: monthAt(today, { ...withPlan, reminderMode: 'off' }),
  parameters: layout('859-24829'),
};

export const PickPreview = {
  name: "1.14 · Предпросмотр · самостоятельный подбор",
  args: { initialScreen: 'complex', initialState: {}, initialView: { key: 'body-20' } },
  parameters: layout('943-47145'),
};

export const ScheduleComplexChosen = {
  name: "1.15 · Из подборки · Комплекс выбран",
  args: { initialState: { ...withPlan, schedule: { days: [3, 4], key: 'balance-15' } }, initialSheet: 'schedule' },
  parameters: layout('230-7378'),
};

export const MonthComplexChosen = {
  name: "1.16 · Календарь · Выбранный комплекс",
  args: monthAt(today, { ...withPlan, schedule: { days: [3, 4], key: 'balance-15' } }),
  parameters: layout('943-47249'),
};

export const PlanSavingProgress = {
  name: "1.8.1 · Сохраняем план",
  args: { initialState: newPlan, initialPlanNotice: 'progress' },
  parameters: layout('1079-20486'),
};

export const PlanSavingConfirmation = {
  name: "1.8.2 · План составлен · подтверждение",
  args: { initialState: newPlan, initialPlanNotice: 'success' },
  parameters: layout('1079-20537'),
};

export const CompletedMonth = {
  name: "2.10 · Месяц · Выполнено",
  args: monthAt(today, doneToday),
  parameters: layout('859-15918'),
};

export const FeedbackDetailed = {
  name: "2.8.1 · Оценка · что было тяжело",
  args: Result.args,
  parameters: layout('904-16799'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click((await canvas.findByRole('radio', { name: 'Тяжело' })).closest('label'));
    await canvas.findByText('Что было тяжело?');
  },
};

export const FeedbackSaved = {
  name: "2.8.2 · Оценка учтена",
  args: Result.args,
  parameters: layout('904-16843'),
  play: async ({ canvas, userEvent }) => {
    await FeedbackDetailed.play({ canvas, userEvent });
    await userEvent.click(await canvas.findByRole('button', { name: 'Темп', exact: true }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Боль или дискомфорт', exact: true }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Готово', exact: true }));
    await canvas.findByText('Оценка сохранена');
  },
};

export const CalendarToday = {
  name: "3.1 · Календарь · занятие сегодня",
  args: { initialState: withPlan, initialSelected: today },
  parameters: layout('846-13695'),
};

export const OneOffSaturday = {
  name: "3.3 · Разовое занятие · 5 декабря",
  args: manageAt(saturday, 'add'),
  parameters: layout('230-3177'),
};

export const OneOffSaturdayAdded = {
  name: "3.4 · Разовое занятие добавлено · 5 декабря",
  args: { initialState: oneOffSaturday, initialSelected: saturday },
  parameters: layout('230-3328'),
};

export const CancelSaturday = {
  name: "3.5 · Отмена разового занятия · 5 декабря",
  args: manageAt(saturday, 'confirm-cancel', oneOffSaturday),
  parameters: layout('230-3450'),
};

export const CompletedSelectedDay = {
  name: "3.6 · Календарь · выполненный день",
  args: { initialState: withPlan, initialSelected: '2026-11-26' },
  parameters: layout('846-15171'),
};

export const PastFreeDay = {
  name: '3.6 · Прошлая дата без занятий',
  args: { initialState: withPlan, initialSelected: '2026-11-25' },
};

export const PastPartialDay = {
  name: '3.6 · Прошлая дата · занятие не завершено',
  args: { initialState: withPlan, initialSelected: '2026-11-27' },
};

export const PastFreeMonthDay = {
  name: '3.7 · Месяц · прошлая дата без занятий',
  args: monthAt('2026-11-25'),
};

export const FreeMonthDay = {
  name: "3.7 · Месяц · Свободный день",
  args: monthAt(saturday),
  parameters: layout('859-21898'),
};

export const NextMonth = {
  name: "3.8 · Следующий месяц · январь",
  args: monthAt('2027-01-01'),
  parameters: layout('859-21083'),
};

export const JanuaryWeek = {
  name: "3.9 · Первая неделя января",
  args: { initialState: withPlan, initialSelected: '2027-01-04' },
  parameters: layout('230-3849'),
};

export const PreviousMonth = {
  name: "3.10 · Предыдущий месяц · ноябрь",
  args: monthAt('2026-11-26'),
  parameters: layout('859-22630'),
};

export const PreviousWeek = {
  name: "3.12 · Предыдущая неделя · ноябрь",
  args: { initialState: withPlan, initialSelected: '2026-11-23' },
  parameters: layout('230-4718'),
};

export const UpcomingTrainingDate = {
  name: '3.14.1 · Дата ближайшего занятия',
  args: { ...TodayDone.args, initialSelected: friday },
  parameters: layout('1507-26899'),
};

export const MissedSelectedDay = {
  name: "3.16 · Пропущенное занятие",
  args: { today: '2026-12-11', initialState: earlierPlan, initialSelected: '2026-12-10' },
  parameters: layout('230-5469'),
};

export const MissedMonth = {
  name: "3.17 · Месяц · Пропущенное занятие",
  args: { ...monthAt('2026-12-10', earlierPlan), today: MissedSelectedDay.args.today },
  parameters: layout('859-23376'),
};

export const MissedComplex = {
  name: 'Пропущенное занятие · карточка комплекса',
  args: { ...MissedSelectedDay.args, initialScreen: 'complex',
    initialView: { key: 'body-20', day: '2026-12-10', sessionId: 'schedule:2026-12-10' } },
};

export const MoveThursdayChosen = {
  name: "4.3 · 6 декабря выбрано · перенос с 3 декабря",
  args: manageAt(today, 'move', withPlan, sunday),
  parameters: layout('229-2037'),
};

export const MovedThursday = {
  name: "4.4 · Тренировка перенесена",
  args: { initialState: moveState(today, sunday), initialSelected: sunday },
  parameters: layout('229-2207'),
};

export const MovedThursdayMonth = {
  name: "4.5 · Месяц · перенос с 3 декабря",
  args: monthAt(sunday, moveState(today, sunday)),
  parameters: layout('859-17415'),
};

export const ThursdayCancelledMonth = {
  name: "4.10 · Месяц · отмена 3 декабря",
  args: monthAt(today, cancelled(today)),
  parameters: layout('859-18146'),
};

export const MoveThursdayCalendar = {
  name: "4.12 · Календарь · перенос занятия",
  args: { ...monthAt(today), initialMoving: { day: today, ids: ['schedule:' + today] } },
  parameters: layout('846-14674'),
};

export const MovedFromReminder = {
  name: "4.5.1 · Месяц · из уведомления о переносе",
  args: { ...monthAt(sunday, moveState(today, sunday)), initialMovedHint: { day: sunday, from: today } },
  parameters: layout('1183-24010'),
};

export const MovedThursdayToFriday = {
  name: "4.6.1 · Перенос на 4 декабря · два занятия",
  args: { initialState: moveState(today, friday), initialSelected: friday },
  parameters: layout('1264-25142'),
};

export const ManageFriday = {
  name: "5.1 · Управление занятием",
  args: manageAt(friday, 'manage'),
  parameters: layout('230-497'),
};

export const MoveFriday = {
  name: "5.2 · Перенести занятие с 4 декабря",
  args: manageAt(friday, 'move'),
  parameters: layout('230-654'),
};

export const MoveFridayConflict = {
  name: "5.6 · Перенос 4 декабря · конфликт",
  args: manageAt(friday, 'move', { ...oneOffSaturday }, saturday),
  parameters: layout('230-825'),
};

export const MoveFridayChosen = {
  name: "5.3 · 6 декабря выбрано · перенос с 4 декабря",
  args: manageAt(friday, 'move', withPlan, sunday),
  parameters: layout('230-996'),
};

export const MovedFriday = {
  name: "5.4 · Занятие перенесено с 4 на 6 декабря",
  args: { initialState: moveState(friday, sunday), initialSelected: sunday },
  parameters: layout('230-1167'),
};

export const MovedFridayMonth = {
  name: "5.5 · Месяц · перенос с 4 декабря",
  args: monthAt(sunday, moveState(friday, sunday)),
  parameters: layout('859-18881'),
};

export const MovedFridayToThursday = {
  name: "5.6.1 · Перенос на 3 декабря · два занятия",
  args: { initialState: moveState(friday, today), initialSelected: today },
  parameters: layout('1264-25335'),
};

export const CancelFriday = {
  name: "5.7 · Отмена занятия · 4 декабря",
  args: manageAt(friday, 'confirm-cancel'),
  parameters: layout('230-1564'),
};

export const CancelledFriday = {
  name: "5.8 · 4 декабря · занятие отменено",
  args: { initialState: cancelled(friday), initialSelected: friday },
  parameters: layout('230-1725'),
};

export const CancelledFridayMonth = {
  name: "5.9 · Месяц · отмена 4 декабря",
  args: monthAt(friday, cancelled(friday)),
  parameters: layout('859-19612'),
};

export const ManageSunday = {
  name: "5.10 · Управление занятием · 6 декабря",
  args: manageAt(sunday, 'manage', moveState(friday, sunday)),
  parameters: layout('230-2446'),
};

export const CancelSunday = {
  name: "5.11 · Подтверждение отмены",
  args: manageAt(sunday, 'confirm-cancel', moveState(friday, sunday)),
  parameters: layout('230-2601'),
};

export const CancelledSunday = {
  name: "5.12 · 6 декабря · занятие отменено",
  args: { initialSelected: sunday, initialState: { ...withPlan, cancelledSessions: { [sunday]: [{ sessionId: 'schedule:' + friday, key: 'body-20' }] }, hiddenSessions: ['schedule:' + friday] } },
  parameters: layout('230-2762'),
};

export const CancelledSundayMonth = {
  name: "5.13 · Месяц · отмена 6 декабря",
  args: { ...CancelledSunday.args, initialScreen: 'month' },
  parameters: layout('859-20345'),
};

export const CatalogWithSchedule = {
  name: "6.1 · Подборки с расписанием",
  args: { ...Explore.args, initialState: withPlan },
  parameters: layout('230-5080'),
};

export const FullBodyComplex = {
  name: "6.2 · Занятие на всё тело · 20 мин",
  args: previewPlan('body-20'),
  parameters: layout('230-7120'),
};

export const SquatTechnique = {
  name: "6.4 · Приседания с опорой руками",
  args: previewPlan('body-20', '3132'),
  parameters: layout('230-7308'),
};

export const WallPushTechnique = {
  name: "6.5 · Отжимания от стены",
  args: previewPlan('body-20', '0659'),
  parameters: layout('230-7331'),
};

export const CalfRaiseTechnique = {
  name: "6.6 · Подъём на носки стоя без отягощения",
  args: previewPlan('body-20', '1373'),
  parameters: layout('230-7896'),
};

export const CalfStretchTechnique = {
  name: "6.7 · Растяжка икроножной мышцы с носком у стены",
  args: previewPlan('body-20', '1407'),
  parameters: layout('230-7355'),
};

export const LimitedComplex = {
  name: "6.8 · Комплекс · учтите ограничения",
  args: { ...previewPlan('body-20'), initialState: { ...withPlan, ...health } },
  parameters: layout('230-10001'),
};

export const BalanceComplex = {
  name: "6.9 · Комплекс для расписания · Подвижность и баланс",
  args: { ...previewPlan('balance-15'), initialView: { key: 'balance-15', forSchedule: true } },
  parameters: layout('230-7723'),
};

export const FootTechnique = {
  name: "6.10 · Техника · Движения стопой",
  args: previewPlan('balance-15', '1368'),
  parameters: layout('230-7873'),
};

export const ShortBodyComplex = {
  name: "6.11 · Занятие на всё тело · 10 мин",
  args: previewPlan('body-10'),
  parameters: layout('230-7918'),
};

export const ShortBalanceComplex = {
  name: "6.12 · Подвижность и баланс · 10 мин",
  args: previewPlan('balance-10'),
  parameters: layout('230-8054'),
};

export const CatalogWithoutSchedule = {
  name: "6.19.1 · Комплекс из подборки · без активного расписания",
  args: { ...previewPlan('balance-15'), initialState: {} },
  parameters: layout('1120-24016'),
};

export const CatalogConfirmDate = {
  name: "6.20.2 · Подтвердить дату разового занятия",
  args: { ...previewPlan('balance-15'), initialSheet: 'place-confirm', initialTarget: { day: sunday } },
  parameters: layout('1266-24583'),
};

export const RestrictionsDraft = {
  name: "9.4 · Ограничения · черновик записи",
  args: LimitsEdit.args,
  parameters: layout('230-9896'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(await canvas.findByRole('textbox', { name: 'Описание ограничения' }), 'Без прыжков');
  },
};

export const OnboardingWorkoutCard = {
  name: "0.7 · Главная · акцент на карточке занятия",
  args: { initialState: newPlan, initialPlanNotice: 'onboarding', initialCelebration: 'workout' },
  parameters: layout('1424-26531'),
};

export const OnboardingSettled = {
  name: "0.8 · Главная · всё остальное",
  args: { initialState: newPlan, initialPlanNotice: 'onboarding' },
  parameters: layout('1424-26571'),
};

const timedExtra = { ...extra, time: '19:00' };
export const WorkoutTimeOnHome = {
  name: 'Время разового занятия на главной',
  parameters: layout('998-17994'),
  args: { initialState: { ...withPlan, addedSessions: { [today]: [{ ...timedExtra, reminder: 'off' }] } } },
};

export const WorkoutTimeInReminders = {
  name: 'Время занятия в уведомлениях',
  parameters: layout('230-5320'),
  args: { initialScreen: 'reminders', initialState: {
    ...withPlan, addedSessions: {
      [today]: [timedExtra],
      '2026-12-06': [{ ...timedExtra, id: 'sunday-timed', time: '17:45', reminder: '17:45' }],
      '2026-12-07': [{ ...timedExtra, id: 'monday-timed', time: '00:15', reminder: '00:15', reminderLead: 60 }],
    },
  } },
};

export const AddWorkoutTime = {
  name: 'Добавление занятия с временем и напоминанием',
  parameters: { ...layout('997-17653'), fitPhone: true },
  args: { ...AddToday.args, initialState: { ...withPlan, reminderMode: 'off' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: '19:00', exact: true }));
    await canvas.findByRole('switch', { name: 'Включить напоминания для всех занятий' });
  },
};
