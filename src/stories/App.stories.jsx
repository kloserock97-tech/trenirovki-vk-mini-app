import { WorkoutsApp } from '../WorkoutsApp';
import { phoneDecorator } from './Specimen';

const today = '2026-12-03';
const withPlan = { schedule: { days: [3, 4], key: 'body-20' }, focus: 'body', minutes: 20,
  history: [{ day: '2026-11-26', key: 'body-20', completed: 5, total: 5 }, { day: '2026-11-27', key: 'body-20', completed: 3, total: 5 }] };
const doneToday = { ...withPlan, history: [{ day: today, key: 'body-20', completed: 5, total: 5 }, ...withPlan.history] };
const run = { key: 'body-20', index: 1, completed: ['1689'], day: today, paused: false, loading: false };

export default {
  title: 'Сценарии/Мини-приложение',
  component: WorkoutsApp,
  decorators: [phoneDecorator],
  parameters: { layout: 'fullscreen' },
  args: { today, persist: false },
};

export const FirstVisit = { name: '1.2 · Главная до настройки', args: { initialState: {} } };
export const Schedule = { name: '1.3 · Расписание · выбран сегодняшний день', args: { initialState: {}, initialSheet: 'schedule' } };
export const Pick = { name: '1.13 · Подбор комплекса', args: { initialState: {}, initialSheet: 'pick' } };
export const Today = { name: '1.4 · Сегодня по плану', args: { initialState: withPlan } };
export const TodayDone = { name: '2.9 · Занятие выполнено', args: { initialState: doneToday } };
export const RestDay = { name: '3.2 · Свободный день', args: { initialState: withPlan, today: '2026-12-02' } };
export const Month = { name: '1.9 · Месяц', args: { initialState: withPlan, initialScreen: 'month' } };
export const Manage = { name: '4.1 · Управление занятием', args: { initialState: withPlan, initialSheet: 'manage' } };
export const Move = { name: '4.2 · Перенос занятия', args: { initialState: withPlan, initialSheet: 'move' } };
export const Complex = { name: '2.1 · Комплекс', args: { initialState: withPlan, initialScreen: 'complex' } };
export const Technique = { name: '6.3 · Техника упражнения', args: { initialState: withPlan, initialScreen: 'complex', initialSheet: 'technique:1689' } };
export const Player = { name: '2.3 · Плеер', args: { initialState: withPlan, initialScreen: 'player', initialRun: run } };
export const PlayerLoading = { name: '2.13 · Тренировка загружается', args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'loading' } };
export const PlayerError = { name: '2.12 · Тренировка не загрузилась', args: { initialState: withPlan, initialScreen: 'player', initialRun: run, mediaState: 'error' } };
export const Result = { name: '2.8 · Результат и оценка', args: { initialState: doneToday, initialScreen: 'result', initialRun: { ...run, completed: ['1689', '3132', '0659', '1373', '1407'], finished: true } } };
export const Partial = { name: '2.15 · Частично выполнено', args: { initialState: withPlan, initialScreen: 'result', initialRun: { ...run, completed: ['1689', '3132'], finished: true } } };
export const VkInsets = { name: 'Безопасные отступы VK', args: { initialState: withPlan, insets: { top: 44, bottom: 34 } } };
export const Wide = { name: 'Широкое окно', parameters: { phone: false }, decorators: [Story => <div style={{ height: '100vh' }}><Story /></div>], args: { initialState: withPlan, wide: true } };
