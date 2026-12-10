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
    docs: { description: { component: 'Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края.' } },
  },
  args: { today, persist: false, insets: { top: 47, bottom: 34 } },
};

const layout = node => ({
  docs: { description: { story: '[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } },
});

export const Welcome = { name: 'Первый вход', args: { initialScreen: 'welcome' }, parameters: { ...layout('1402-25907'), fitPhone: true } };
export const FirstVisit = { name: '1.2 · Главная до настройки', args: { initialState: {} } };
export const Schedule = { name: '1.3 · Расписание · выбран сегодняшний день', args: { initialState: {}, initialSheet: 'schedule' } };
export const Today = { name: '1.4 · Сегодня и завтра', args: { initialState: withPlan }, parameters: layout('229-362') };
export const PlanReady = { name: '1.8 · Виджет «План составлен»', args: { initialState: newPlan, initialPlanNotice: 'docked' }, parameters: layout('230-5867') };
export const PlanSaveFlow = {
  name: '1.8 · Сохранение плана · отскок',
  args: { initialState: {}, initialSheet: 'schedule' },
  parameters: {
    fitPhone: true,
    docs: { description: { story: 'Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета.' } },
  },
};
export const Month = { name: '1.9 · Месяц', args: { initialState: withPlan, initialScreen: 'month' } };
export const Pick = { name: '1.13 · Подбор комплекса', args: { initialState: {}, initialSheet: 'pick' } };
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
export const Player = { name: '2.2 · Упражнение на повторы', args: { initialState: withPlan, initialScreen: 'player', initialRun: run } };
export const Rest = { name: '2.3 · Отдых между упражнениями', args: { initialState: withPlan, initialScreen: 'player', initialRun: { ...run, phase: 'rest', left: 20, restTotal: 20, completed: ['1689'], elapsed: 118 } } };
export const Squat = { name: '2.4 · Приседания с опорой руками', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 1, elapsed: 151, completed: ['1689'] },
}, parameters: layout('858-15747') };
export const WallPushUp = { name: '2.5 · Отжимания от стены', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 2, elapsed: 340, completed: ['1689', '3132'] },
}, parameters: layout('858-15810') };
export const CalfRaises = { name: '2.6 · Подъём на носки', args: {
  initialScreen: 'player', initialState: withPlan, initialRun: { ...run, step: 3, elapsed: 552, completed: ['1689', '3132', '0659'] },
}, parameters: layout('858-15874') };
export const Timer = { name: '2.7 · Упражнение на время', args: { initialState: withPlan, initialScreen: 'player', initialRun: { ...run, step: 4, left: 14, elapsed: 1025, completed: ['1689', '3132', '0659', '1373'] } } };
export const Pause = { name: '2.18 · Пауза', args: { initialState: withPlan, initialScreen: 'player', initialSheet: 'pause', initialRun: { ...run, step: 4, left: 14, elapsed: 1025, completed: ['1689', '3132', '0659', '1373'] } } };
export const PlayerLoading = {
  name: '2.13 · Загрузка иллюстрации упражнения',
  args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'loading' },
  parameters: layout('229-1488'),
};
export const PlayerError = { name: '2.12 · Тренировка не загрузилась', args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'error' } };
export const Result = { name: '2.8 · Результат и оценка', args: { initialState: doneToday, initialScreen: 'result', initialRun: finished(['1689', '3132', '0659', '1373', '1407']) } };
export const TodayDone = { name: '2.9 · Занятие выполнено', args: { initialState: doneToday } };
export const None = { name: '2.14 · Занятие без выполнения', args: { initialState: { ...withPlan, history: [{ day: today, key: 'body-20', completed: 0, total: 5 }] }, initialScreen: 'result', initialRun: finished([]) } };
export const Partial = { name: '2.15 · Частично выполнено', args: { initialState: { ...withPlan, history: [{ day: today, key: 'body-20', completed: 2, total: 5 }] }, initialScreen: 'result', initialRun: finished(['1689', '3132']) } };
export const RestDay = { name: '3.2 · Свободный день', args: { initialState: withPlan, initialScreen: 'month', initialSelected: '2026-12-07' }, parameters: layout('846-14190') };
export const FreeDay = { name: '3.13 · Выбран свободный день', args: { initialState: withPlan, initialSelected: '2026-12-05' } };
export const NextWeek = { name: '3.11 · Следующая неделя', args: { initialState: withPlan, initialSelected: '2026-12-10' } };
export const Manage = { name: '4.1 · Управление занятием', args: { initialState: withPlan, initialSheet: 'manage' } };
export const Move = { name: '4.2 · Перенос занятия', args: { initialState: withPlan, initialSheet: 'move' } };
export const Technique = { name: '6.3 · Техника упражнения', args: { initialState: withPlan, initialScreen: 'complex', initialView: scheduled, initialSheet: 'technique:1689' }, parameters: { ...layout('230-7284'), hideStatus: true } };
export const ShoulderTechnique = { name: '6.13 · Техника · Растяжка плеча', args: {
  ...Technique.args, initialView: { key: 'balance-15' }, initialSheet: 'technique:0669',
}, parameters: { ...layout('230-8190'), fitPhone: true } };
export const VkInsets = { name: 'Безопасные отступы VK', args: { initialState: withPlan, insets: { top: 44, bottom: 34 } } };
export const Wide = { name: 'Широкое окно', parameters: { phone: false }, decorators: [Story => <div style={{ height: '100vh' }}><Story /></div>], args: { initialState: withPlan, wide: true, insets: { top: 0, bottom: 0 } } };

export const Profile = { name: '9.1 · Профиль', args: { initialScreen: 'profile', initialState: withPlan }, parameters: layout('230-9759') };
export const ProfileSaved = { name: '9.1 · Профиль с заполненными данными', args: { initialScreen: 'profile', initialState: health } };
export const LimitsEmpty = { name: '9.2 · Физические ограничения не указаны', args: { initialScreen: 'limits' } };
export const LimitsEdit = { name: '9.3–9.4 · Ввод физических ограничений', args: { initialScreen: 'edit-limit' } };
export const LimitsSaved = { name: '9.5 · Физические ограничения указаны', args: { initialScreen: 'limits', initialState: health } };
export const LimitsNone = { name: '9.6 · Ограничений нет', args: { initialScreen: 'limits', initialState: { limits: '' } } };
export const MeasurementsEmpty = { name: '9.7 · Измерений пока нет', args: { initialScreen: 'measurements' } };
export const MeasurementsEdit = { name: '9.8 · Изменение измерений', args: { initialScreen: 'edit-measurements' } };
export const MeasurementsInvalid = {
  name: '9.8 · Ошибка в поле измерения',
  args: MeasurementsEdit.args,
  play: async ({ canvas, userEvent }) => {
    const input = await canvas.findByRole('textbox', { name: 'Рост, см' });
    await userEvent.type(input, '0');
    const error = await canvas.findByText('Введите число больше нуля, до двух знаков после запятой.');
    const save = canvas.getByRole('button', { name: 'Сохранить измерения' });
    if (input.getAttribute('aria-describedby') !== error.id || !save.disabled) throw new Error('Ошибка измерения не связана с полем или сохранение доступно.');
  },
};
export const MeasurementsSaved = { name: '9.9 · Измерения сохранены', args: { initialScreen: 'measurements', initialState: health } };
export const Reminders = { name: '8.1 · Уведомления · есть непрочитанные', args: { initialScreen: 'reminders', initialState: notificationExamples }, parameters: layout('230-5320') };
export const ReminderSettings = { name: '8.2 · Настройки напоминаний', args: { initialScreen: 'reminder-settings', initialState: withPlan }, parameters: { ...layout('230-5373'), fitPhone: true } };
export const RemindersOff = { name: '8.3 · Напоминания о плане и разовых выключены', args: { initialScreen: 'reminders', initialState: { ...doubleToday, reminderMode: 'off' } } };
export const RemindersEmpty = { name: '8.4 · Нет ближайших напоминаний', args: { initialScreen: 'reminders' } };
export const ReminderMode = { name: '1.12 · Шторка выбора напоминаний', args: { initialSheet: 'reminder-mode', initialState: withPlan } };
export const ReminderMoved = { name: '4.7 · Напоминание о переносе', args: { initialScreen: 'reminders', initialState: {
  ...withPlan, moved: { [today]: '2026-12-06' }, reminderUpdates: [{ id: 'move-demo', type: 'moved', from: today, to: '2026-12-06', created: today }],
} } };
export const ReminderCancelled = { name: '4.11 · Напоминание об отмене', args: { initialScreen: 'reminders', initialState: {
  ...withPlan, cancelled: [today], reminderUpdates: [{ id: 'cancel-demo', type: 'cancelled', from: today, to: null, created: today }],
} } };

export const TodayPartial = { name: '2.16 · Продолжение частично выполненной тренировки', args: { initialState: {
  ...withPlan,
  history: [{ day: today, key: 'body-20', completed: 2, total: 5,
    checkpoint: { step: 2, phase: 'work', left: null, reps: 6, elapsed: 232, completed: ['1689', '3132'] } }],
} } };
export const ExerciseElastic = { name: 'Плеер на компактном экране · нижняя граница прокрутки',
  parameters: { phone: false }, decorators: [Story => <div style={{ height: 560, maxWidth: 360 }}><Story /></div>],
  args: { ...Player.args, insets: { top: 0, bottom: 16 } },
};

export const AddToday = { name: '1.18 · Ещё одно занятие на сегодня', args: { initialState: withPlan, initialSheet: 'add' }, parameters: layout('997-17653') };
export const DoubleToday = { name: '1.19 · Два занятия сегодня', args: { initialState: doubleToday }, parameters: layout('998-17994') };
export const DoubleMonth = { name: '1.20 · Несколько занятий · месяц и док дня', args: { initialState: doubleToday, initialScreen: 'month' }, parameters: layout('1003-18848') };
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
export const Explore = { name: '6.14 · Подборки · все комплексы', args: { initialScreen: 'explore', initialState: withPlan }, parameters: { ...layout('230-8721'), fitPhone: true } };
export const ExploreShort = { name: '6.15 · Подборки · до 10 минут', args: { ...Explore.args, initialFilter: 10 }, parameters: layout('230-9515') };
export const ExploreLong = { name: '6.15 · Подборки · 15–20 минут', args: { ...Explore.args, initialFilter: 'long' } };
export const ExploreBalance = { name: '6.16 · Подборки · баланс', args: { ...Explore.args, initialFilter: 'balance' }, parameters: layout('230-9611') };
export const ExploreCombined = {
  name: '6.16 · Баланс до 10 минут',
  args: ExploreShort.args,
  parameters: { fitPhone: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click((await canvas.findByRole('radio', { name: 'Баланс' })).closest('label'));
    await canvas.findByRole('heading', { name: '1 комплекс' });
  },
};
export const ExploreSort = { name: '6.18 · Сортировка подборок', args: { ...Explore.args, initialSheet: 'sort' }, parameters: { ...layout('996-17708'), fitPhone: true } };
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
  name: '1.6 · Месяц до составления расписания',
  args: { initialState: {}, initialScreen: 'month', initialSelected: '2026-12-05' },
  parameters: layout('1118-26710'),
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Составить расписание' });
    if (canvas.queryByRole('button', { name: /Добавить .*занятие/ })) throw new Error('Без расписания доступно разовое занятие.');
  },
};
export const MonthExpiredSchedule = {
  name: '1.6 · Месяц после окончания плана',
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
export const Saved = { name: '7.1 · Сохранённые комплексы', args: {
  initialScreen: 'saved', initialState: { ...withPlan, saved: ['body-20', 'balance-10'] },
}, parameters: layout('230-5182') };
export const SavedEmpty = { name: '7.3 · Сохранённых комплексов пока нет', args: { initialScreen: 'saved' }, parameters: layout('230-5287') };

export const SavedRemoved = { name: '7.2 · Последний комплекс убран', args: {
  initialScreen: 'saved', initialState: { ...withPlan, saved: ['body-20'] },
}, parameters: layout('230-5251'),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Убрать из сохранённых: Занятие на всё тело' }));
    await canvas.findByText('Пока ничего не сохранено');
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
  parameters: layout('859-16672'),
};
export const MonthPartialCompact = {
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth,
};
const triple = { ...doubleToday, addedSessions: { [today]: [extra, { id: 'extra-short', key: 'body-10', reminder: 'off', oneOff: true }] } };
export const TripleToday = {
  name: '1.20 · Три занятия · статистика над списком',
  args: { initialState: triple },
  parameters: layout('1040-78'),
};
export const TripleMonthCompact = {
  ...compactPhone,
  name: '1.20 · Три занятия · прокрутка календаря и списка',
  args: { initialScreen: 'month', initialState: triple, insets: { top: 42, bottom: 34 } },
};


export const AddAfterSchedule = {
  name: '1.8 → 1.18 · Добавить занятие сразу после сохранения плана',
  args: { initialState: {} },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Составить расписание' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Сохранить расписание' }));
    await canvas.findByText('План составлен', { selector: '.wk-plan-saved strong' });
    await userEvent.click(await canvas.findByRole('button', { name: 'Добавить ещё занятие' }));
    await canvas.findByRole('dialog', { name: 'Ещё одно занятие' });
  },
};

const mixedReview = {
  ...triple,
  history: [{ day: today, key: 'body-10', sessionId: 'extra-short', completed: 2, total: 3 }],
};

export const WorkoutActionPriority = {
  name: '1.19.1 · Главное действие и вторичное продолжение',
  args: { initialState: mixedReview },
  parameters: layout('1040-78'),
  play: async ({ canvas, canvasElement }) => {
    await canvas.findByRole('button', { name: 'Начать тренировку', exact: true });
    await canvas.findByRole('button', { name: 'Продолжить тренировку', exact: true });
    if (canvasElement.querySelectorAll('.wk-section--sessions .wk-button--primary').length !== 1) {
      throw new Error('На главной должно быть одно главное действие');
    }
    if (!canvasElement.querySelector('.wk-resume-panel .wk-button--secondary')) throw new Error('Продолжение должно быть вторичным');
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
  name: '1.3 · Недельный план · дата уже заполнена',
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
