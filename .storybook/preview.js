import '../src/workouts.css';

export default {
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          'Дизайн-система',
          'Компоненты', ['Кнопки', 'Календарь', 'Шторки', 'Карточки и списки', 'Плеер и обратная связь'],
          'Сценарии',
        ],
      },
    },
  },
};
