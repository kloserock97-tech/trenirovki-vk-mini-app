import { Component, Suspense } from 'react';
import { Screen, ScreenHeader } from '../components/Screen';
import { ScreenLoading } from './ScreenLoading';

function ScreenError({ app }) {
  return <Screen app={app} className="wk-screen--account" onBack={app.back} animateEntry={false}>
    <ScreenHeader onBack={app.back} />
    <div className="wk-screen__content">
      <p role="alert">Не удалось загрузить экран.</p>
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
    if (this.state.failed) return <ScreenError app={app} />;
    return <Suspense fallback={<ScreenLoading app={app} route={app.screen} />}>{children}</Suspense>;
  }
}
