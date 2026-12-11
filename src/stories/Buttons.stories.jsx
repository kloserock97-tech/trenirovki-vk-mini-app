import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import { Button, IconButton } from '../components/Button';
import { iconNames } from '../components/Icon';

const names = {
  primary: 'Основная',
  secondary: 'Серая',
  tertiary: 'Текстовая',
  destructive: 'Для отмены',
  dark: 'Тёмная',
};
const sizes = { large: 'Большая', medium: 'Средняя', small: 'Маленькая', compact: 'Компактная' };
const variants = {
  pill: {
    primary: { large: true, medium: false },
    secondary: { large: false, medium: false, small: false, compact: true },
    tertiary: { large: false, medium: false, small: false, compact: false },
    destructive: { large: false },
    dark: { large: true },
  },
  rounded: {
    primary: { large: false, medium: false },
    secondary: { medium: false },
  },
};
const presets = Object.entries(variants).flatMap(([corner, styles]) =>
  Object.entries(styles).flatMap(([variant, usedSizes]) =>
    Object.keys(usedSizes).map(size => ({
      key: [variant, size, corner].join('-'),
      label: [names[variant], sizes[size], corner === 'pill' ? 'капсула' : 'скруглённая'].join(' · '),
      variant, size, corner,
    })),
  ),
);
const iconOptions = { control: 'select', options: ['', ...iconNames] };
const source = node => ({ docs: { description: { story: '[Открыть компоненты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } } });

export default {
  title: 'Компоненты/Кнопки',
};

export const Playground = {
  name: 'Кнопка',
  decorators: [surfaceDecorator],
  parameters: source('236-12682'),
  args: { children: 'Продолжить', preset: 'primary-large-pill', icon: '', iconAfter: '' },
  argTypes: {
    preset: { name: 'Вариант', options: presets.map(({ key }) => key),
      mapping: Object.fromEntries(presets.map(({ key, variant, size, corner }) => [key, { variant, size, corner }])),
      control: { type: 'select', labels: Object.fromEntries(presets.map(({ key, label }) => [key, label])) } },
    icon: iconOptions,
    iconAfter: iconOptions,
  },
  render: ({ preset, ...args }) => <Button {...args} {...preset} />,
};

function ButtonMatrix({ corner }) {
  return <Gallery title={corner === 'rounded' ? 'Скруглённые кнопки' : 'Кнопки-капсулы'} columns={2}>
    {Object.entries(variants[corner]).map(([variant, usedSizes]) => <Specimen key={variant} label={names[variant]} width={420}>
      <div className="wk-button-matrix">
        <small>Размер</small><small>Обычная</small><small>Недоступная</small>
        {Object.entries(usedSizes).flatMap(([size, canBeDisabled]) => [
          <small key={size}>{sizes[size]}</small>,
          <Button key={size + '-default'} {...{ size, variant, corner }}>Далее</Button>,
          canBeDisabled
            ? <Button key={size + '-disabled'} {...{ size, variant, corner }} disabled>Далее</Button>
            : <span key={size + '-none'} aria-label="В приложении нет такого состояния">—</span>,
        ])}
      </div>
    </Specimen>)}
  </Gallery>;
}

export const AllStates = { name: 'Кнопки-капсулы', parameters: source('236-12682'), render: () => <ButtonMatrix corner="pill" /> };
export const Rounded = { name: 'Скруглённые кнопки', parameters: source('236-12682'), render: () => <ButtonMatrix corner="rounded" /> };

export const IconButtons = {
  name: 'Кнопки-иконки',
  parameters: source('1205-811'),
  render: () => <>
    <Gallery title="Скруглённые квадраты">
      <Specimen label="Управление занятием · 40 px"><IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" /></Specimen>
      <Specimen label="Закрыть шторку · 40 px"><IconButton icon="close" size={40} corner="rounded" label="Закрыть" /></Specimen>
      <Specimen label="Назад в шторке · 40 px"><IconButton icon="chevron-left" size={40} corner="rounded" label="Назад" /></Specimen>
    </Gallery>
    <Gallery title="Круглые и плавающие">
      <Specimen label="Меню занятия"><IconButton icon="more" label="Управлять занятием" /></Specimen>
      <Specimen label="На поверхности"><IconButton icon="profile-bell" label="Уведомления" variant="surface" /></Specimen>
      <Specimen label="Светлое стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="frost" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="profile" label="Профиль" variant="plain" /></Specimen>
      <Specimen label="Навигация плеера · 52 px">
        <div className="wk-button-line">
          <IconButton icon="arrow-left" label="Предыдущее упражнение" size={52} disabled />
          <IconButton icon="arrow-right" label="Следующее упражнение" size={52} />
        </div>
      </Specimen>
    </Gallery>
  </>,
};
