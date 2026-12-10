import { Gallery, Specimen, surfaceDecorator } from './Specimen';
import { Button, IconButton, PillAction } from '../components/Button';
import { iconNames } from '../components/Icon';

const styles = [
  ['primary', 'Основная'], ['secondary', 'Серая'], ['tertiary', 'Текстовая'], ['outline', 'Контурная'],
  ['destructive', 'Опасное действие'], ['contrast', 'Контрастная'], ['pill-grey', 'Pill Grey'], ['pill-outline', 'Pill Outline'],
  ['floating-primary', 'Плавающая синяя'], ['floating-light', 'Плавающая светлая'], ['dark', 'Плавающая тёмная'],
];
const sizes = [['large', 'Большая', 20], ['medium', 'Средняя', 18], ['small', 'Маленькая', 16]];
const squareSizes = [[44, 20], [40, 18], [32, 16]];
const iconOptions = { control: 'select', options: ['', ...iconNames] };
const source = node => ({ docs: { description: { story: '[Открыть компоненты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=' + node + ')' } } });

export default {
  title: 'Компоненты/Кнопки',
  component: Button,
  args: { children: 'Продолжить', variant: 'primary', size: 'large' },
  argTypes: {
    variant: { control: 'select', options: styles.map(([key]) => key) },
    size: { control: 'inline-radio', options: sizes.map(([key]) => key) },
    corner: { control: 'inline-radio', options: ['pill', 'rounded'] },
    icon: iconOptions,
    iconAfter: iconOptions,
  },
};

export const Playground = { name: 'Кнопка', decorators: [surfaceDecorator], parameters: source('236-12682') };

function ButtonMatrix({ corner }) {
  return <Gallery title={corner === 'rounded' ? 'Скруглённые прямоугольники' : 'Капсулы'} columns={2}>
    {styles.map(([variant, name]) => <Specimen key={variant} label={name} width={450}>
      <div className="wk-button-matrix" data-text-only={variant === 'tertiary' || undefined}>
        {['Размер', 'Обычная', 'Недоступная', ...(variant === 'tertiary' ? [] : ['Загрузка'])].map(label => <small key={label}>{label}</small>)}
        {sizes.flatMap(([size, title, radius]) => [
          <small key={size}>{title}{corner === 'rounded' && <><br />{radius} px</>}</small>,
          <Button key={size + '-default'} {...{size, variant, corner}}>Далее</Button>,
          <Button key={size + '-disabled'} {...{size, variant, corner}} disabled>Далее</Button>,
          ...(variant === 'tertiary' ? [] : [<Button key={size + '-loading'} {...{size, variant, corner}} loading>Далее</Button>]),
        ])}
      </div>
    </Specimen>)}
  </Gallery>;
}

export const AllStates = { name: 'Все варианты', parameters: source('236-12682'), render: () => <ButtonMatrix corner="pill" /> };
export const Rounded = { name: 'Скруглённые кнопки', parameters: source('1211-840'), render: () => <ButtonMatrix corner="rounded" /> };

export const IconButtons = {
  name: 'Кнопки-иконки', parameters: source('1205-811'),
  render: () => <>
    <Gallery title="Скруглённые квадраты">
      {[['secondary', 'Обычная'], ['outline', 'С контуром'], ['surface', 'С тенью']].flatMap(([variant, label]) => squareSizes.map(([size, radius]) =>
        <Specimen key={variant + size} label={label + ' · ' + size + ' px'} note={'Скругление ' + radius + ' px'}>
          <div className="wk-button-line">
            <IconButton icon="more" label="Действия" {...{size, variant}} corner="rounded" />
            <IconButton icon="more" label="Действия недоступны" {...{size, variant}} corner="rounded" disabled />
            <IconButton icon="more" label="Загрузка действий" {...{size, variant}} corner="rounded" loading />
          </div>
        </Specimen>
      ))}
    </Gallery>
    <Gallery title="Круглые и плавающие">
      <Specimen label="Круглая"><IconButton icon="close" label="Закрыть" /></Specimen>
      <Specimen label="На поверхности"><IconButton icon="close" label="Закрыть" variant="surface" /></Specimen>
      <Specimen label="Светлое стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="frost" /></Specimen>
      <Specimen label="Тёмное стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="dark-glass" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="chevron-right" label="Далее" variant="plain" /></Specimen>
      <Specimen label="Пилюля со стрелкой" surface="photo" width={340}><PillAction>Открыть комплекс</PillAction></Specimen>
    </Gallery>
  </>,
};
