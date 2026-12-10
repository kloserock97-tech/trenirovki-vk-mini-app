import { Gallery, Specimen } from './Specimen';
import { Icon, iconNames } from '../components/Icon';

const colors = [
  ['Текст', [['Основной', '--wk-text-primary'], ['Вторичный', '--wk-text-secondary'], ['Третичный', '--wk-text-tertiary'], ['Акцент', '--wk-text-accent'], ['Заголовок карточки', '--wk-text-card-title']]],
  ['Фон', [['Экран', '--wk-bg-screen'], ['Поверхность', '--wk-bg-surface'], ['Вторичный', '--wk-bg-secondary'], ['Инверсный', '--wk-bg-inverse'], ['Подложка изображения', '--wk-bg-image'], ['Скелетон', '--wk-skeleton-bg'], ['Календарь · занятие', '--wk-calendar-planned']]],
  ['Акцент', [['Основной (VK)', '--wk-accent'], ['Мягкий', '--wk-accent-soft'], ['Градиент · сегодня', '--wk-accent-gradient']]],
  ['Действия', [['Основное', '--wk-action-primary'], ['Основное · наведение', '--wk-action-primary-hover'], ['Удаление или отмена', '--wk-action-destructive']]],
  ['Границы', [['Разделитель', '--wk-border-divider'], ['Контур', '--wk-border-outline'], ['Карточка · разделитель', '--wk-card-divider']]],
  ['Статусы', [['Выполнено', '--wk-status-done'], ['Выполнено · мягкий', '--wk-status-done-soft'], ['Частично', '--wk-status-partial'], ['Частично · мягкий', '--wk-status-partial-soft'], ['Пропуск', '--wk-status-missed'], ['Пропуск · мягкий', '--wk-status-missed-soft']]],
];
const type = [
  ['Дисплей', '--wk-type-display', 'Тренировка выполнена'], ['Заголовок карточки', '--wk-type-card-title', 'Занятие на всё тело'],
  ['Заголовок дня', '--wk-type-day-title', 'Начните с трёх тренировок'], ['Заголовок раздела', '--wk-type-section', 'Сегодня'],
  ['Метрика', '--wk-type-metric', '20 мин'], ['Заголовок экрана', '--wk-type-screen-title', 'Расписание'],
  ['Заголовок строки', '--wk-type-row-title', 'Подвижность и баланс'], ['Основной текст', '--wk-type-body', 'Повторяется каждую неделю'],
  ['Пояснение', '--wk-type-hint', '20 минут дома, без инвентаря'], ['Действие', '--wk-type-action', 'Составить расписание'],
  ['Подпись', '--wk-type-caption', 'Чт, 3 декабря · сегодня'], ['Чип', '--wk-type-chip', '10 минут'],
  ['Счётчик', '--wk-type-counter', '2/5'], ['День недели', '--wk-type-weekday', 'ЧТ'], ['Число календаря', '--wk-type-date', '3'],
];
const spacing = [['Поле экрана', '--wk-space-screen'], ['Между разделами', '--wk-space-section'], ['Заголовок и контент', '--wk-space-title'],
  ['Расписание · после заголовка', '--wk-schedule-heading-gap'], ['Расписание · между элементами', '--wk-schedule-item-gap'],
  ['Расписание · перед действиями', '--wk-schedule-action-gap'], ['Между чипами', '--wk-space-chips'], ['Внутри строки', '--wk-space-row'], ['Поле карточки', '--wk-space-card']];
const radii = [['Малая кнопка', '--wk-radius-button-small'], ['Средняя кнопка', '--wk-radius-button-medium'], ['Большая кнопка', '--wk-radius-button-large'],
  ['Чип', '--wk-radius-chip'], ['Контрол', '--wk-radius-control'], ['Карточка', '--wk-radius-card'], ['Шторка', '--wk-radius-sheet'], ['Пилюля', '--wk-radius-pill']];

function Colors() {
  return <>{colors.map(([group, items]) => <Gallery key={group} title={group} columns={6}>
    {items.map(([name, token]) => <div className="wk-swatch" key={token}>
      <div className="wk-swatch__chip" style={{ background: `var(${token})` }} />
      <strong className="wk-caption" style={{ color: 'var(--wk-text-primary)' }}>{name}</strong><code>{token}</code>
    </div>)}
  </Gallery>)}</>;
}
function Typography() {
  return <Gallery title="Типографика" description="SF Pro на iOS и macOS, системный шрифт на Android и в вебе. Стили совпадают с «Тренировки / *» в Figma.">
    <div style={{ gridColumn: '1 / -1' }}>{type.map(([name, token, sample]) => <div className="wk-token-row" key={token}>
      <span className="wk-caption">{name}<br /><code>{token}</code></span>
      <span style={{ font: `var(${token})`, letterSpacing: name === 'День недели' ? 'var(--wk-tracking-caps)' : undefined }}>{sample}</span>
    </div>)}</div>
  </Gallery>;
}
function Spacing() {
  return <>
    <Gallery title="Отступы" description="Правило: внутренний отступ не больше внешнего." columns={6}>
      {spacing.map(([name, token]) => <div className="wk-swatch" key={token}>
        <div style={{ height: 40, display: 'flex', alignItems: 'center' }}><span style={{ width: `var(${token})`, height: 24, background: 'var(--wk-accent)', borderRadius: 4 }} /></div>
        <strong className="wk-caption" style={{ color: 'var(--wk-text-primary)' }}>{name}</strong><code>{token}</code>
      </div>)}
    </Gallery>
    <Gallery title="Скругления" columns={5}>
      {radii.map(([name, token]) => <div className="wk-swatch" key={token}>
        <div className="wk-swatch__chip" style={{ borderRadius: `var(${token})`, background: 'var(--wk-bg-surface)', height: 80 }} />
        <strong className="wk-caption" style={{ color: 'var(--wk-text-primary)' }}>{name}</strong><code>{token}</code>
      </div>)}
    </Gallery>
  </>;
}
function Icons() {
  return <Gallery title="Иконки" description="Обводка 1,8 px, скруглённые концы, сетка 24 × 24." columns={8}>
    {iconNames.map(n => <Specimen key={n} label={n} surface="white"><Icon name={n} size={28} /></Specimen>)}
  </Gallery>;
}

export default {
  title: 'Дизайн-система',
  id: 'design-system',
  parameters: { layout: 'padded' },
};

export const DesignSystem = {
  name: 'Дизайн-система',
  render: () => <div className="wk-root wk-ds-page">
    <header className="wk-ds-hero">
      <h1>Тренировки · дизайн-система</h1>
      <p>Токены и компоненты мини-приложения «Тренировки» для VK. Источник — Figma-файл «VK mini app тесты гипотез», страница «Компоненты»,
        раздел «Тренировки · Библиотека компонентов экранов». Кнопки следуют логике VK: основная — синяя, вторичная — серая с синим текстом, третичная — синий текст.</p>
    </header>
    <Colors /><Typography /><Spacing /><Icons />
  </div>,
};
export const ColorTokens = { name: 'Цвета', render: () => <div className="wk-root wk-ds-page"><Colors /></div> };
export const TypeTokens = { name: 'Типографика', render: () => <div className="wk-root wk-ds-page"><Typography /></div> };
export const SpacingTokens = { name: 'Отступы и скругления', render: () => <div className="wk-root wk-ds-page"><Spacing /></div> };
export const IconSet = { name: 'Иконки', render: () => <div className="wk-root wk-ds-page"><Icons /></div> };
