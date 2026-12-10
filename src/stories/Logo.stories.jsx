import { Logo } from '../components/Logo';

export default {
  title: 'Компоненты/Логотип',
  component: Logo,
  args: { size: 120 },
  parameters: { layout: 'centered' },
};

export const Static = { name: 'Иконка приложения' };
export const Animated = { name: 'Анимированная иконка', args: { animated: true } };
