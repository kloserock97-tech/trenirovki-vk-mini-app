import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { subscribeHaptics } from '../motion';
import { Onboarding } from '../components/Onboarding';
import { OnboardingProgress } from '../components/OnboardingProgress';
import { WorkoutsApp } from '../WorkoutsApp';
import { Gallery, Phone, Specimen, phoneDecorator } from './Specimen';

const today = new Date(2026, 11, 10);

const figma = node => ({ docs: { description: { story: '[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } } });

/** Same shell as the app: safe areas of an iPhone, so the stories match the real screen. */
const appShell = (Story, context) => context.parameters.phone === false ? <Story /> : <div className="wk-root wk-app" style={{ '--wk-safe-top': '47px', '--wk-safe-bottom': '34px' }}>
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
function ProgressPreview() {
  const [step, setStep] = useState(1);
  return <Gallery columns={1}>
    <Specimen label="Три шага" width={360}>
      <OnboardingProgress step={step} label={step === 3 ? 'Собрать план' : 'Продолжить'}
        onBack={() => setStep(current => Math.max(1, current - 1))}
        onNext={() => setStep(current => current === 3 ? 1 : current + 1)} />
    </Specimen>
  </Gallery>;
}

export const ProgressActions = {
  name: 'Кнопки и прогресс онбординга',
  parameters: { phone: false },
  render: () => <ProgressPreview />,
};

const formatSeconds = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function feedbackName({ method, params }) {
  if (method === 'VKWebAppTapticSelectionChanged') return 'Выбор';
  if (method === 'VKWebAppTapticNotificationOccurred') return 'Успех';
  return params.style === 'medium' ? 'Средний удар' : 'Лёгкий удар';
}

function OnboardingPreview({ insets, initialOnboarding, ...args }) {
  const [replay, setReplay] = useState(0);
  const [events, setEvents] = useState([]);
  const latest = events.at(-1);
  const timeline = useRef(null);

  useEffect(() => subscribeHaptics(event => setEvents(current => [...current, event])), []);
  useEffect(() => {
    if (timeline.current) timeline.current.scrollTop = timeline.current.scrollHeight;
  }, [events.length]);

  const reset = () => {
    setEvents([]);
    setReplay(count => count + 1);
  };

  return <div className="wk-root wk-onboarding-preview">
    <div className="wk-onboarding-preview__phone">
      <Phone insets={insets} fitViewport>
        <WorkoutsApp key={replay} {...args} insets={insets} initialOnboarding={initialOnboarding} persist={false} showWelcome />
      </Phone>
    </div>
    <div className="wk-onboarding-preview__toolbar">
      <Button variant="secondary" size="medium" icon="refresh" onClick={reset}>Повторить</Button>
      <div className="wk-onboarding-preview__latest">
        <span key={events.length} className="wk-onboarding-preview__led" data-pulse={latest ? true : undefined} aria-hidden="true" />
        <span>{latest?.label ?? 'Ожидание импульса'}</span>
      </div>
    </div>
    <section className="wk-onboarding-preview__events" aria-labelledby="onboarding-feedback-title">
      <h2 id="onboarding-feedback-title">Виброотклик</h2>
      <p>Запись показывает сигналы приложения. Вибрация зависит от устройства и браузера. Время отсчитывается от первого сигнала.</p>
      {events.length ? <ol className="wk-onboarding-preview__timeline" ref={timeline}>
        {events.map((event, index) => <li key={index}>
          <span className="wk-onboarding-preview__elapsed">{formatSeconds.format((event.time - events[0].time) / 1000)} с</span>
          <div><strong>{event.label}</strong><span>{feedbackName(event)}</span></div>
        </li>)}
      </ol> : <p className="wk-onboarding-preview__empty">Сигналы появятся при сборке плана и в анимации на главной.</p>}
    </section>
  </div>;
}

const fullPreview = node => ({ ...figma(node), phone: false });
const previewArgs = { initialState: {}, today: '2026-12-10' };
const reminderStep = { step: 3, goal: 'body', days: [3, 5] };

export const Building = {
  name: '0.5 · Собираем план',
  parameters: fullPreview('1402-25971'),
  args: { ...previewArgs, initialOnboarding: { ...reminderStep, step: 4 } },
  render: args => <OnboardingPreview {...args} />,
};

export const Celebration = {
  name: '0.6 · Праздник на главной',
  parameters: fullPreview('1424-26491'),
  args: { ...previewArgs, initialOnboarding: reminderStep },
  render: args => <OnboardingPreview {...args} />,
};

export const AfterCalendar = {
  name: '0.6 · Появление блоков после календаря',
  parameters: fullPreview('1424-26491'),
  args: {
    ...previewArgs,
    initialState: { schedule: { days: [3, 5], key: 'body-20' }, welcomed: true },
    initialPlanNotice: 'onboarding',
    initialCelebration: 'blue',
  },
  render: args => <OnboardingPreview {...args} />,
};

export const LaterWorkout = {
  name: '0.6 · Первая тренировка позже',
  parameters: fullPreview('1424-26491'),
  args: { ...previewArgs, initialOnboarding: { ...reminderStep, days: [4, 6] } },
  render: args => <OnboardingPreview {...args} />,
};

export const AppOnboarding = {
  name: '0.0 · Первый запуск → праздник на главной',
  parameters: fullPreview('1402-25907'),
  args: previewArgs,
  render: args => <OnboardingPreview {...args} />,
};
