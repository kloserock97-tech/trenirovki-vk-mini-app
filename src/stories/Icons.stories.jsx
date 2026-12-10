import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import { Icon, libraryIconNames } from '../components/Icon';

export default {
  title: 'Компоненты/Иконки',
  component: Icon,
  decorators: [surfaceDecorator],
  args: { name: 'calendar', size: 24, colorize: true },
  argTypes: { name: { control: 'select', options: libraryIconNames }, size: { control: 'select', options: [16, 20, 24, 32] } },
};

export const Playground = { name: 'Иконка' };
export const Library = {
  name: 'Библиотека Figma',
  render: () => <Gallery title="Иконки библиотеки «Тренировки»">
    {libraryIconNames.map(name => <Specimen key={name} label={name}>
      <Icon name={name} colorize />
    </Specimen>)}
  </Gallery>,
};
