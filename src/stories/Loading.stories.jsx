import { Gallery, Specimen } from './Specimen';
import { LoadingImage, Shimmer } from '../components/LoadingImage';
import { PlayerMedia } from '../components/Player';

export default {
  title: 'Компоненты/Загрузка иллюстраций',
  parameters: {
    docs: { description: { component: 'Скелетон занимает место изображения, пока оно загружается. Текст и действия карточки доступны сразу. При уменьшенном движении заглушка статична.' } },
  },
};

export const ImagePlaceholders = {
  name: 'Обложки и миниатюры',
  render: () => <Gallery columns={3}>
    <Specimen label="Миниатюра занятия" surface="white"><Shimmer style={{ width: 64, height: 64, borderRadius: 12 }} /></Specimen>
    <Specimen label="Подборка тренировок" surface="white"><Shimmer style={{ width: 112, height: 136, borderRadius: 18 }} /></Specimen>
    <Specimen label="Выбор комплекса" surface="white" width={300}><Shimmer style={{ width: '100%', aspectRatio: 2, borderRadius: 18 }} /></Specimen>
    <Specimen label="Обложка комплекса" surface="white" width={300}><Shimmer style={{ width: '100%', aspectRatio: 1 }} /></Specimen>
    <Specimen label="Техника упражнения" surface="white" width={300}><Shimmer style={{ width: '100%', maxWidth: 224, aspectRatio: 1, borderRadius: 'var(--wk-radius-button-small)' }} /></Specimen>
    <Specimen label="Ошибка загрузки иллюстрации" surface="white">
      <LoadingImage style={{ width: 180, height: 180 }} alt="Иллюстрация упражнения" />
    </Specimen>
  </Gallery>,
};

export const PlayerLoading = {
  name: 'Медиа упражнения',
  render: () => <Gallery columns={2}>
    <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
    <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" /></Specimen>
  </Gallery>,
};
