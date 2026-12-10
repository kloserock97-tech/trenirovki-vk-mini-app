import { Gallery, Specimen } from './Specimen';
import { Button, IconButton, PillAction } from '../components/Button';
import { FloatingButton } from '../components/Cards';

const sizes = [['large', 'Большая', 20], ['medium', 'Средняя', 18], ['small', 'Маленькая', 16]];
const iconSizes = [[44, 20], [40, 18], [32, 16]];

export default {
  title: 'Компоненты/Кнопки',
  component: Button,
  args: { children: 'Составить расписание', variant: 'primary', size: 'large' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary', 'dark', 'glass', 'destructive'] },
    size: { control: 'inline-radio', options: ['large', 'medium', 'small'] },
    corner: { control: 'inline-radio', options: ['pill', 'rounded'] },
  },
};

export const Playground = { name: 'Кнопка' };

export const AllStates = {
  name: 'Все варианты',
  render: () => <>
    <Gallery title="Кнопка" description="Основная — синяя, вторичная — серая с синим текстом, третичная — синий текст без подчёркивания.">
      <Specimen label="Основная" note="variant=primary"><Button>Составить расписание</Button></Specimen>
      <Specimen label="Вторичная" note="variant=secondary"><Button variant="secondary">Перенести</Button></Specimen>
      <Specimen label="Третичная" note="variant=tertiary"><Button variant="tertiary">Начать разовое занятие</Button></Specimen>
      <Specimen label="Тёмная" note="variant=dark"><Button variant="dark">Готово</Button></Specimen>
      <Specimen label="На фото" note="variant=glass" surface="photo"><Button variant="glass">Поделиться</Button></Specimen>
      <Specimen label="Опасное действие" note="variant=destructive"><Button variant="destructive">Отменить занятие</Button></Specimen>
      <Specimen label="Недоступна" note="disabled"><Button disabled>Сохранить расписание</Button></Specimen>
      <Specimen label="Загрузка" note="loading"><Button loading>Сохраняем</Button></Specimen>
      <Specimen label="С иконкой" note="icon=plus"><Button variant="secondary" icon="plus">Добавить занятие</Button></Specimen>
      <Specimen label="Размер L / M / S"><div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}><Button>Large</Button><Button size="medium">Medium</Button><Button size="small">Small</Button></div></Specimen>
    </Gallery>
    <Gallery title="Скруглённые прямоугольные кнопки">
      {sizes.map(([size, label, radius]) => <Specimen key={size} label={label} note={radius + ' px'}>
        <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
          <Button size={size} corner="rounded">Продолжить</Button>
          <Button size={size} corner="rounded" disabled>Недоступно</Button>
          <Button size={size} corner="rounded" loading>Сохраняем</Button>
        </div>
      </Specimen>)}
    </Gallery>
    <Gallery title="Иконочные кнопки">
      <Specimen label="Вторичная"><IconButton icon="close" label="Закрыть" /></Specimen>
      <Specimen label="На поверхности" surface="screen"><IconButton icon="close" label="Закрыть" variant="surface" /></Specimen>
      <Specimen label="На фото" surface="photo"><IconButton icon="share" label="Поделиться" variant="glass" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="chevron-right" label="Далее" variant="plain" /></Specimen>
      {iconSizes.map(([size, radius]) => <Specimen key={size} label={size + ' px'} note={'Скругление ' + radius + ' px'}>
        <IconButton icon="more" label="Другие действия" size={size} corner="rounded" />
      </Specimen>)}
    </Gallery>
    <Gallery title="Действие на фото и плавающая кнопка">
      <Specimen label="Пилюля с переходом" surface="photo" width={340}><PillAction>Открыть комплекс</PillAction></Specimen>
      <Specimen label="Плавающая · основная"><FloatingButton>Начать</FloatingButton></Specimen>
      <Specimen label="Плавающая · тёмная"><FloatingButton variant="dark" icon="pause">Пауза</FloatingButton></Specimen>
      <Specimen label="Плавающая · светлая" surface="photo"><FloatingButton variant="light" icon="calendar">Календарь</FloatingButton></Specimen>
    </Gallery>
  </>,
};
