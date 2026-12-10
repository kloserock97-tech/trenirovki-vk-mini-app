import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import { Icon, libraryIconNames } from '../components/Icon';

export default {
  title: 'Компоненты/Иконки',
  component: Icon,
  excludeStories: ['IconPairs'],
  decorators: [(Story, context) => context.parameters.iconGallery ? <Story /> : surfaceDecorator(Story)],
  args: { name: 'calendar', size: 24, variant: 'outline' },
  argTypes: {
    name: { control: 'select', options: libraryIconNames },
    size: { control: 'select', options: [16, 20, 24, 32] },
    variant: { control: 'inline-radio', options: ['outline', 'fill'] },
  },
};

export const Playground = { name: 'Иконка' };

export function IconPairs() {
  return <Gallery title="Phosphor · контур и заливка" description="Слева контур, справа заливка.">
    {libraryIconNames.map(name => <Specimen key={name} label={name}>
      <div style={{ display: 'flex', gap: 16 }}>
        <Icon name={name} variant="outline" title={name + ' · контур'} />
        <Icon name={name} variant="fill" title={name + ' · заливка'} />
      </div>
    </Specimen>)}
  </Gallery>;
}

export const Library = {
  name: 'Библиотека Figma',
  parameters: { iconGallery: true },
  render: () => <IconPairs />,
};
