import { Component, Suspense } from 'react';
import { motion } from 'motion/react';
import { Screen, ScreenHeader } from '../components/Screen';
import { pageSpring, pageVariants } from '../motion';
import { ScreenLoading, deferredScreenTitles } from './ScreenLoading';

function ScreenError({ app }) {
  return <Screen app={app} className="wk-screen--account" onBack={app.back}>
    <ScreenHeader title={deferredScreenTitles[app.screen]} onBack={app.back} />
    <div className="wk-screen__content">
      <p role="alert">Не удалось загрузить экран.</p>
    </div>
  </Screen>;
}

class DeferredContent extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    const { app, component: Content } = this.props;
    if (this.state.failed) return <ScreenError app={app} />;
    return <Suspense fallback={<ScreenLoading app={app} route={app.screen} />}><Content app={app} /></Suspense>;
  }
}

/** The loading and ready states share one route transition. */
export function DeferredScreen({ app, component }) {
  return <motion.div className="wk-deferred-screen" custom={app.dir} variants={pageVariants}
    initial="enter" animate="center" exit="exit" transition={pageSpring}>
    <DeferredContent app={{ ...app, inDeferredScreen: true }} component={component} />
  </motion.div>;
}
