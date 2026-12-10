import { Component, Suspense } from 'react';
import { Screen, ScreenHeader } from '../components/Screen';

function ScreenStatus({ app, failed = false }) {
  return <Screen app={app} className="wk-screen--account" onBack={app.back} animateEntry={false}>
    <ScreenHeader onBack={app.back} />
    <div className="wk-screen__content">
      {failed ? <p role="alert">Не удалось загрузить экран.</p> : <p role="status">Загружаем экран…</p>}
    </div>
  </Screen>;
}

export class DeferredScreen extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    const { app, children } = this.props;
    if (this.state.failed) return <ScreenStatus app={app} failed />;
    return <Suspense fallback={<ScreenStatus app={app} />}>{children}</Suspense>;
  }
}
