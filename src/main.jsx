import bridge from '@vkontakte/vk-bridge';
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { WorkoutsApp } from './WorkoutsApp';
import './main.css';

const desktopWidth = window.matchMedia('(min-width: 768px)');

function App() {
  const [wideViewport, setWideViewport] = useState(desktopWidth.matches);
  const [config, setConfig] = useState({});

  useEffect(() => {
    const resize = event => setWideViewport(event.matches);
    desktopWidth.addEventListener('change', resize);
    setWideViewport(desktopWidth.matches);
    return () => desktopWidth.removeEventListener('change', resize);
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.getElementById('root');
    let frame = 0;
    let appliedHeight;
    let appliedTop;
    const fit = () => {
      frame = 0;
      const unzoomed = viewport.scale === 1;
      const height = unzoomed ? viewport.height + 'px' : '';
      const top = unzoomed ? viewport.offsetTop + 'px' : '';
      if (height !== appliedHeight) {
        root.style.setProperty('--wk-viewport-height', height);
        appliedHeight = height;
      }
      if (top !== appliedTop) {
        root.style.setProperty('--wk-viewport-top', top);
        appliedTop = top;
      }
    };
    const requestFit = () => { if (!frame) frame = requestAnimationFrame(fit); };
    fit();
    viewport.addEventListener('resize', requestFit);
    viewport.addEventListener('scroll', requestFit);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('resize', requestFit);
      viewport.removeEventListener('scroll', requestFit);
    };
  }, []);

  useEffect(() => {
    if (!bridge.isEmbedded()) return;
    let active = true;
    const update = data => { if (active) setConfig(current => ({ ...current, ...data })); };
    const onEvent = ({ detail }) => {
      if (detail.type === 'VKWebAppUpdateConfig') update(detail.data);
    };
    bridge.subscribe(onEvent);
    bridge.send('VKWebAppInit')
      .then(() => bridge.send('VKWebAppGetConfig'))
      .then(update)
      .catch(() => {});
    bridge.supportsAsync('VKWebAppSetViewSettings')
      .then(ok => ok && bridge.send('VKWebAppSetViewSettings', { status_bar_style: 'dark', action_bar_color: '#ffffff', navigation_bar_color: '#f4f4f4' }))
      .catch(() => {});
    return () => { active = false; bridge.unsubscribe(onEvent); };
  }, []);

  const platform = new URLSearchParams(window.location.search).get('vk_platform');
  const mobileClient = bridge.isWebView() || ['mobile_web', 'mobile_iphone', 'mobile_android'].includes(platform);
  const wide = wideViewport && !mobileClient && !['force_mobile', 'force_mobile_compact'].includes(config.adaptivity);
  return <WorkoutsApp wide={wide} insets={config.insets} showWelcome />;
}

createRoot(document.getElementById('root')).render(<App />);
