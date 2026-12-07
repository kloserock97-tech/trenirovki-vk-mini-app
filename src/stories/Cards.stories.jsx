import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { ComplexCover, ComplexPickCard, CoverTag, DayRow, ExerciseRow, ListRow, PlanSavedCard, PlanStartCard, ScheduledCard, WeekSummary } from '../components/Cards';
import { covers, plans } from '../data';

const body = plans['body-20'];

export default { title: 'Компоненты/Карточки и списки' };

export const Cards = {
  name: 'Карточки на главной',
  render: () => <Gallery title="Карточки" description="Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен." columns={3}>
    <Specimen label="Карточка / Старт плана" surface="none" width={361}>
      <PlanStartCard image={covers.body} title="Начните с трёх тренировок в неделю" description="20 минут дома, без инвентаря" onSetup={() => {}} onOneOff={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="фото во всю ширину, «Ещё» — перенос и отмена" surface="none" width={361}>
      <ScheduledCard image={covers.body} title="Занятие на всё тело" caption="20 мин · 5 упражнений" onOpen={() => {}} onMore={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="отменено" surface="none" width={361}>
      <ScheduledCard image={covers.balance} badge="Отменено" title="Подвижность и баланс" caption="15 мин · 4 упражнения" state="cancelled" onOpen={() => {}} />
    </Specimen>
    <Specimen label="Карточка / План сохранён" surface="none" width={361}>
      <PlanSavedCard image={covers.body} days="Чт и Пт, каждую неделю" complex={{ title: body.title, meta: body.meta }} onOpen={() => {}} onEdit={() => {}} />
    </Specimen>
    <Specimen label="Сводка недели" note="0 из 2 / 1 из 2 / 2 из 2" surface="none" width={361}>
      <div style={{ display: 'grid', gap: 8, width: '100%' }}>
        <WeekSummary done={0} total={2} caption="Первое — сегодня, 20 минут" />
        <WeekSummary done={1} total={2} caption="Следующее — пт, 4 декабря" />
        <WeekSummary done={2} total={2} caption="На этой неделе всё" />
      </div>
    </Specimen>
  </Gallery>,
};

export const Complex = {
  name: 'Комплекс',
  render: () => {
    const [pick, setPick] = useState('body');
    return <Gallery title="Комплекс" columns={2}>
      <Specimen label="Комплекс / Обложка" surface="none" width={393}>
        <div style={{ width: '100%', borderRadius: 24, overflow: 'hidden' }}>
          <ComplexCover image={covers.body} title="Занятие на всё тело" onBack={() => {}} onShare={() => {}}
            tags={[{ icon: 'clock', label: '20 мин' }, { icon: 'bolt', label: '5 упр.' }, { label: 'Без инвентаря' }]} />
        </div>
      </Specimen>
      <Specimen label="Комплекс / Метка на обложке" surface="photo"><div style={{ display: 'flex', gap: 6 }}><CoverTag icon="clock">20 мин</CoverTag><CoverTag>Без инвентаря</CoverTag></div></Specimen>
      <Specimen label="Комплекс / Строка упражнения" note="обычная / выполнена" surface="white" width={393}>
        <div style={{ width: '100%' }}>
          <ExerciseRow index="1 из 5" image={body.moves[0].poster} title={body.moves[0].name} dose={body.moves[0].dose} />
          <ExerciseRow index="2 из 5" image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} state="done" />
        </div>
      </Specimen>
      <Specimen label="Карточка / Комплекс для выбора" note="обычная / выбрана" surface="white" width={393}>
        <div style={{ display: 'grid', gap: 8, width: '100%' }}>
          <ComplexPickCard name="pick" value="body" image={covers.body} title="Занятие на всё тело" meta="20 мин · 5 упражнений" selected={pick === 'body'} onSelect={() => setPick('body')} />
          <ComplexPickCard name="pick" value="balance" image={covers.balance} title="Подвижность и баланс" meta="15 мин · 4 упражнения" selected={pick === 'balance'} onSelect={() => setPick('balance')} />
        </div>
      </Specimen>
    </Gallery>;
  },
};

export const Lists = {
  name: 'Списки',
  render: () => <Gallery title="Строки списков" columns={2}>
    <Specimen label="Список / День" note="сегодня · запланировано · свободно · выполнено · пропущено" surface="white" width={393}>
      <div style={{ width: '100%' }}>
        <DayRow weekday="чт" date={3} title="Занятие на всё тело" caption="Сегодня · 20 мин" state="today" />
        <DayRow weekday="пт" date={4} title="Занятие на всё тело" caption="Завтра · 20 мин" state="planned" />
        <DayRow weekday="сб" date={5} title="Свободный день" state="free" />
        <DayRow weekday="чт" date={26} title="Занятие на всё тело" caption="Выполнено · 5 из 5" state="done" />
        <DayRow weekday="пт" date={27} title="Занятие на всё тело" caption="Пропущено" state="missed" />
      </div>
    </Specimen>
    <Specimen label="Строка списка" note="навигация" surface="white" width={393}>
      <div style={{ width: '100%' }}>
        <ListRow icon="list" title="Мой комплекс" caption="Занятие на всё тело · 20 мин" />
        <ListRow icon="calendar" title="Расписание" caption="Чт, Пт" />
        <ListRow icon="user" title="Профиль и настройки" />
      </div>
    </Specimen>
  </Gallery>,
};
