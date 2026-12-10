import { ScreenLoading } from '../screens/ScreenLoading';
import { phoneDecorator } from './Specimen';
import '../app.css';

export default {
  title: 'Компоненты/Загрузка экранов',
  component: ScreenLoading,
  decorators: [phoneDecorator],
  parameters: {
    layout: 'fullscreen',
    fitPhone: true,
    docs: { description: { component: 'Заглушка повторяет структуру экрана, пока загружается его код. В приложении шиммеры появляются на открытом экране после 400 мс ожидания. При системной настройке уменьшенного движения блоки остаются статичными.' } },
  },
  args: { insets: { top: 47, bottom: 34 } },
  render: ({ route, insets }) => <div className="wk-root wk-app"
    style={{ '--wk-safe-top': insets.top + 'px', '--wk-safe-bottom': insets.bottom + 'px' }}>
    <div className="wk-app__frame">
      <ScreenLoading app={{ back: () => {}, dir: 0 }} route={route} preview />
    </div>
  </div>,
};

export const Profile = { name: 'Профиль', args: { route: 'profile' } };
export const Reminders = { name: 'Уведомления', args: { route: 'reminders' } };
export const Catalog = { name: 'Подборки тренировок', args: { route: 'explore' } };
export const Complex = { name: 'Комплекс', args: { route: 'complex' } };
export const Player = { name: 'Плеер', args: { route: 'player' } };
export const Result = { name: 'Результат тренировки', args: { route: 'result' } };
export const Measurements = { name: 'Измерения тела', args: { route: 'edit-measurements' } };
