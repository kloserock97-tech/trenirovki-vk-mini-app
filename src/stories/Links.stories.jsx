import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import { Link } from '../components/Button';
import { iconNames } from '../components/Icon';

const tones = [['accent', 'Акцентная'], ['neutral', 'Нейтральная'], ['muted', 'Приглушённая'], ['destructive', 'Опасное действие']];
const sizes = [['large', 'Большая'], ['medium', 'Средняя'], ['small', 'Маленькая']];
const iconOptions = { control: 'select', options: ['', ...iconNames] };

export default {
  title: 'Компоненты/Ссылки', component: Link, decorators: [surfaceDecorator],
  args: { children: 'Открыть расписание', href: '#schedule-link' },
  argTypes: { tone: { control: 'select', options: tones.map(([key]) => key) }, size: { control: 'select', options: sizes.map(([key]) => key) }, icon: iconOptions, iconAfter: iconOptions },
  parameters: { docs: { description: { component: '[Ссылки в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1228-905)' } } },
};

export const Playground = { name: 'Ссылка', args: { id: 'schedule-link' } };
export const Variants = {
  name: 'Размеры и цвета',
  render: args => <Gallery title="Текстовые ссылки">
    {tones.flatMap(([tone, name]) => sizes.map(([size, title]) => <Specimen key={tone + size} label={name + ' · ' + title.toLowerCase()}>
      <div className="wk-button-line" id={tone + size}>
        <Link {...args} {...{tone, size}} href={'#' + tone + size}>Расписание</Link>
        <Link {...args} {...{tone, size}} href={'#' + tone + size} iconAfter="arrow-right" underlined>Расписание</Link>
      </div>
    </Specimen>))}
  </Gallery>,
};
