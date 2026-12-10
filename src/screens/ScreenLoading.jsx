import { useEffect, useState } from 'react';
import { Shimmer } from '../components/LoadingImage';
import { Screen, ScreenHeader } from '../components/Screen';
import './screenLoading.css';

const titles = {
  profile: 'Профиль',
  limits: 'Физические ограничения',
  'edit-limit': 'Ограничение',
  measurements: 'Измерения тела',
  'edit-measurements': 'Измерения тела',
  reminders: 'Уведомления',
  'reminder-settings': 'Настройки напоминаний',
  explore: 'Подборки тренировок',
  saved: 'Сохранённые',
  result: 'Результат',
};

function Line({ width = '66%', className = '' }) {
  return <Shimmer className={'wk-screen-skeleton__line ' + className} style={{ width }} />;
}

function Lines({ width, caption = '48%' }) {
  return <div className="wk-screen-skeleton__lines">
    <Line width={width} />
    <Line width={caption} className="wk-screen-skeleton__caption" />
  </div>;
}

function Rows({ count = 2 }) {
  return <div className="wk-screen-skeleton__card">
    {Array.from({ length: count }, (_, index) => <div key={index} className="wk-screen-skeleton__row">
      <Shimmer className="wk-screen-skeleton__icon" />
      <Lines width={index % 2 ? '55%' : '72%'} />
    </div>)}
  </div>;
}

function Section({ width, count }) {
  return <div className="wk-screen-skeleton__section">
    <Line width={width} className="wk-screen-skeleton__heading" />
    <Rows count={count} />
  </div>;
}

function CatalogSkeleton({ filters }) {
  return <>
    {filters && <>
      <div className="wk-screen-skeleton__filters">
        <Shimmer /><Shimmer />
      </div>
      <Rows count={1} />
      <Line width="34%" className="wk-screen-skeleton__heading" />
    </>}
    {[0, 1].map(index => <div key={index} className="wk-screen-skeleton__collection wk-screen-skeleton__card">
      <Shimmer className="wk-screen-skeleton__thumbnail" />
      <Lines width={index ? '68%' : '85%'} caption="57%" />
    </div>)}
  </>;
}

function SkeletonContent({ route }) {
  switch (route) {
    case 'profile':
      return <><Section width="36%" /><Section width="28%" /></>;
    case 'reminders':
      return <><Section width="25%" count={3} /><Section width="21%" /></>;
    case 'explore':
    case 'saved':
      return <CatalogSkeleton filters={route === 'explore'} />;
    case 'complex':
      return <>
        <div className="wk-screen-skeleton__cover"><Shimmer /><Lines width="81%" caption="55%" /></div>
        <Section width="41%" count={1} />
        <Shimmer className="wk-screen-skeleton__action" />
      </>;
    case 'player':
      return <>
        <div className="wk-screen-skeleton__progress"><Line width="100%" /></div>
        <Shimmer className="wk-screen-skeleton__artwork" />
        <div className="wk-screen-skeleton__sheet"><Lines width="77%" /><Line width="58%" /></div>
        <Shimmer className="wk-screen-skeleton__action" />
      </>;
    case 'result':
      return <>
        <div className="wk-screen-skeleton__summary wk-screen-skeleton__card">
          <Shimmer className="wk-screen-skeleton__icon" />
          <Lines width="75%" />
        </div>
        <Section width="44%" count={1} />
        <Shimmer className="wk-screen-skeleton__action" />
      </>;
    case 'measurements':
    case 'edit-measurements':
      return <><Section width="36%" /><Section width="29%" count={3} /></>;
    case 'reminder-settings':
      return <Section width="47%" count={4} />;
    default:
      return <>
        <div className="wk-screen-skeleton__sheet"><Lines width="71%" /><Line width="64%" /></div>
        <Shimmer className="wk-screen-skeleton__action" />
      </>;
  }
}

export function ScreenLoading({ app, route, preview = false }) {
  const [visible, setVisible] = useState(preview);
  useEffect(() => {
    if (preview) return undefined;
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, [preview]);

  return <Screen app={app} className="wk-screen--account" onBack={app.back} animateEntry={false}>
    <ScreenHeader title={titles[route]} onBack={app.back} />
    <p className="wk-sr-only" role="status" data-deferred-status={!preview || undefined}>Загружаем экран…</p>
    <div className="wk-screen-skeleton" data-route={route} aria-hidden="true">
      {visible && <SkeletonContent route={route} />}
    </div>
  </Screen>;
}
