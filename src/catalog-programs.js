import body from './assets/catalog/body.webp';
import warmup from './assets/catalog/warmup.webp';
import strength from './assets/catalog/strength.webp';
import mobility from './assets/catalog/mobility.webp';
import seated from './assets/catalog/seated.webp';
import balance from './assets/catalog/balance.webp';

export const topics = [
  { id: 'body', title: 'На всё тело', cover: body, description: 'Упражнения для рук и ног в одном занятии' },
  { id: 'warmup', title: 'Разминка', cover: warmup, description: 'Плавные движения, чтобы начать или сделать перерыв' },
  { id: 'seated', title: 'Сидя на стуле', cover: seated, description: 'Всё занятие выполняется сидя' },
  { id: 'mobility', title: 'Подвижность', cover: mobility, description: 'Движения и растяжка в комфортной амплитуде' },
  { id: 'strength', title: 'Сила дома', cover: strength, description: 'Упражнения с весом собственного тела' },
  { id: 'balance', title: 'Баланс и шаги', cover: balance, description: 'Плавные шаги и упражнения с опорой' },
];

export const catalogPrograms = [
  { key: 'body-start-8', focus: 'body', title: 'Первые шаги', minutes: 8, short: true,
    ids: ['1689', '0659', '3132', '1377'] },
  { key: 'warmup-morning-5', focus: 'warmup', title: 'Утренняя разминка', minutes: 5, short: true,
    ids: ['1428', '1167', '3221'] },
  { key: 'warmup-pause-6', focus: 'warmup', title: 'Пауза в течение дня', minutes: 6, short: true,
    ids: ['1428', '1689', '1368', '0669'] },
  { key: 'strength-wall-8', focus: 'strength', title: 'Силовая у стены', minutes: 8, short: true,
    ids: ['1167', '0659', '1373', '1377'] },
  { key: 'strength-legs-10', focus: 'strength', title: 'Ноги с опорой', minutes: 10, short: true,
    ids: ['3221', '3132', '0795', '1373'] },
  { key: 'strength-mat-12', focus: 'strength', title: 'Мышцы корпуса и бёдер', minutes: 12,
    ids: ['0730', '0276', '0710'] },
  { key: 'mobility-shoulders-6', focus: 'mobility', title: 'Плечи и верх спины', minutes: 6, short: true,
    ids: ['1689', '0669', '1355'] },
  { key: 'mobility-legs-8', focus: 'mobility', title: 'Стопы и голени', minutes: 8, short: true,
    ids: ['1368', '1373', '1377'] },
  { key: 'seated-break-5', focus: 'seated', title: 'Перерыв на стуле', minutes: 5, short: true,
    ids: ['1548', '0690'] },
  { key: 'seated-mobility-8', focus: 'seated', title: 'Подвижность сидя', minutes: 8, short: true,
    ids: ['1548', '0690', '2567'] },
  { key: 'balance-support-8', focus: 'balance', title: 'Равновесие с опорой', minutes: 8, short: true,
    ids: ['1373', '1368', '0795', '1377'] },
  { key: 'balance-steps-7', focus: 'balance', title: 'Шаги без прыжков', minutes: 7, short: true,
    ids: ['3221', '0628', '1373'] },
];
