import { Onboarding } from '../components/Onboarding';
import { WorkoutsApp } from '../WorkoutsApp';
import { phoneDecorator } from './Specimen';

const today = new Date(2026, 11, 10);

const figma = node => ({ docs: { description: { story: '[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } } });

/** Same shell as the app: safe areas of an iPhone, so the stories match the real screen. */
const appShell = Story => <div className="wk-root wk-app" style={{ '--wk-safe-top': '47px', '--wk-safe-bottom': '34px' }}>
  <div className="wk-app__frame"><Story /></div>
</div>;

export default {
  title: 'Сценарии/Онбординг',
  component: Onboarding,
  decorators: [appShell, phoneDecorator],
  args: { insets: { top: 47, bottom: 34 } },
  parameters: { layout: 'fullscreen', fitPhone: true },
};

export const Hero = { parameters: figma('1402-25907'), name: '0.1 · Первый экран', render: () => <Onboarding today={today} onSave={() => {}} onDone={() => {}} onSkip={() => {}} /> };
export const Goal = { parameters: figma('1402-25923'), name: '0.2 · Цель', render: () => <Onboarding today={today} initial={{ step: 1 }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} /> };
export const Schedule = { parameters: figma('1402-25939'), name: '0.3 · Расписание', render: () => <Onboarding today={today} initial={{ step: 2, goal: 'body' }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} /> };
export const Reminder = { parameters: figma('1402-25955'), name: '0.4 · Напоминания', render: () => <Onboarding today={today} initial={{ step: 3, goal: 'body', days: [3,4], count: 2 }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} /> };
export const Building = { parameters: figma('1402-25971'), name: '0.5 · Собираем план', render: () => <Onboarding today={today} initial={{ step: 4, goal: 'body', days: [3,4], count: 2, phase: 'building', freeze: true, built: 2 }} onSave={() => {}} onDone={() => {}} onSkip={() => {}} /> };

export const AppOnboarding = {
  parameters: figma('1424-26491'),
  name: '0.0 · Первый запуск → праздник на главной', args: { initialState: {}, today: '2026-12-10' },
  render: args => <WorkoutsApp {...args} persist={false} showWelcome />,
};
