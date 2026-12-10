import { useState } from 'react';
import { Gallery, Specimen } from './Specimen';
import { Button } from '../components/Button';
import { CatalogFilter } from '../components/CatalogFilter';
import { CalendarWorkoutCard, CancelledList, CollectionCard, ComplexCover, ComplexPickCard, CoverTag, DayCard, DayRow, EmptyList, ExerciseRow, ListRow, NoticeCard, PlanSavedNotice, PlanStartCard, ResumePanel, ScheduledCard, ScheduleSection, SessionRow, WeekSummary } from '../components/Cards';
import { covers, plans } from '../data';

const body = plans['body-20'];

export default { title: 'Компоненты/Карточки и списки' };

export const Cards = {
  name: 'Карточки на главной',
  parameters: { docs: { description: { story: '[Паттерн карточки занятия в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-18982)' } } },
  render: () => <Gallery title="Карточки" description="Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен." columns={3}>
    <Specimen label="Карточка / Старт плана" surface="none" width={361}>
      <PlanStartCard title="Выберите дни для тренировок" onSetup={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="свайп влево или долгое нажатие — перенос и отмена" surface="none" width={361}>
      <ScheduledCard image={body.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onOpen={() => {}} onMore={() => {}} />
    </Specimen>
    <Specimen label="Уведомление / План составлен" surface="none" width={361}>
      <div style={{ width: '100%' }}><PlanSavedNotice caption="2 тренировки в неделю" /></div>
    </Specimen>
    <Specimen label="Карточка / Календарь тренировок" surface="none" width={361}>
      <CalendarWorkoutCard title="Тренировка завтра" caption="Занятие на всё тело · 20 мин" onOpen={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Уведомление" surface="none" width={361}>
      <NoticeCard title="Уточните физические ограничения" action="Уточнить ограничения">Укажите травмы или движения, которых вам нужно избегать.</NoticeCard>
    </Specimen>
    <Specimen label="Карточка / День" note="3.13 · выбран день без тренировки" surface="none" width={361}>
      <DayCard title="5 декабря" tag="5 декабря · без тренировки" caption="Обычные дни занятий · четверг и пятница">
        <Button variant="secondary" block>Добавить занятие</Button>
      </DayCard>
    </Specimen>
    <Specimen label="Карточка занятия · варианты строки" surface="none" width={361}>
      <div style={{ display: 'grid', gap: 8, width: '100%' }}>
        <SessionRow image={body.thumb} overline="Завтра · пт, 4 декабря" title={body.title} caption={body.meta} onClick={() => {}} />
        <SessionRow image={body.thumb} status="done" overline="Выполнено · сегодня" title={body.title} caption="20 мин · 5 из 5 упражнений" onClick={() => {}} />
        <div className="wk-session-progress">
          <SessionRow image={body.thumb} status="partial" overline="Выполнено 3 из 5 · сегодня" title={body.title} caption={body.meta} onClick={() => {}} />
          <ResumePanel variant="secondary" />
        </div>
        <div className="wk-session-progress">
          <SessionRow image={body.thumb} status="missed" overline="Пропущено · чт, 10 декабря" title={body.title} caption={body.meta} />
          <div className="wk-resume-panel"><Button size="medium" block variant="secondary">Перенести занятие</Button></div>
        </div>
      </div>
    </Specimen>
    <Specimen label="Карточки подборок" surface="none" width={361}>
      <div style={{ display: 'grid', gap: 8, width: '100%' }}>
        <CollectionCard image={body.thumb} title={body.title} caption={body.meta} onClick={() => {}} />
        <CollectionCard image={plans['balance-15'].thumb} title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}} />
      </div>
    </Specimen>
    <Specimen label="Отменённые занятия" surface="none" width={361}>
      <div style={{ width: '100%' }}><CancelledList items={[
        { id: 'one', image: body.thumb, title: body.title, caption: '20 мин', onRestore: () => {}, onDelete: () => {} },
        { id: 'two', image: plans['balance-15'].thumb, title: 'Подвижность и баланс', caption: '15 мин', restoreDisabled: true, onRestore: () => {}, onDelete: () => {} },
      ]} /></div>
    </Specimen>
    <Specimen label="Сводка недели" note="0 из 2 / 1 из 2 / 2 из 2" surface="none" width={361}>
      <div style={{ display: 'grid', gap: 8, width: '100%' }}>
        <WeekSummary done={0} total={2} caption="Первое — сегодня, 20 минут" />
        <WeekSummary done={1} total={2} caption="Следующее — пт, 4 декабря" kind="balance" />
        <WeekSummary done={2} total={2} caption="На этой неделе всё" />
      </div>
    </Specimen>
  </Gallery>,
};

export const EmptyLists = {
  name: 'Пустые списки',
  render: () => <Gallery title="Пустые состояния">
    <Specimen label="Напоминаний нет" width={361}><EmptyList icon="reminder-empty" title="Пока нет напоминаний">Даты занятий есть в календаре.</EmptyList></Specimen>
    <Specimen label="Напоминания выключены" width={361}><EmptyList icon="reminder-empty" title="Напоминания выключены">Можно включить напоминания сразу для всех занятий.</EmptyList></Specimen>
    <Specimen label="Нет сохранённых" width={361}><EmptyList icon="heart" title="Сохранённых комплексов пока нет">Чтобы сохранить комплекс, нажмите на сердечко в его карточке.</EmptyList></Specimen>
  </Gallery>,
};

export const CatalogFilters = {
  name: 'Подборки · фильтры',
  render: () => {
    const [duration, setDuration] = useState(null);
    const [type, setType] = useState(null);
    return <Gallery title="Фильтры подборок" columns={1}>
      <Specimen label="Длительность и тип тренировки" width={361} surface="screen">
        <div className="wk-explore-filters" style={{ width: '100%' }}>
          <CatalogFilter kind="duration" value={duration} onChange={setDuration} />
          <CatalogFilter kind="type" value={type} onChange={setType} />
        </div>
      </Specimen>
    </Gallery>;
  },
};

export const ScheduleSpacing = {
  name: 'Расписание · заголовки и интервалы',
  args: { title: 'Сегодня · 2 занятия' },
  render: ({ title }) => <Gallery title="Разделы расписания"
    description="12 px после заголовка, 8 px между карточками, 16 px перед действиями и 24 px между разделами." columns={2}>
    {[false, true].map(allDone => <Specimen key={String(allDone)} label={allDone ? 'Все занятия на сегодня выполнены' : 'На сегодня осталось занятие'} surface="screen" width={361}>
      <div style={{ display: 'grid', gap: 'var(--wk-space-section)', width: '100%' }}>
        <ScheduleSection title={title} actions={<Button size="medium" variant="secondary" block iconAfter="plus">Добавить тренировку</Button>}>
          <SessionRow image={body.thumb} title={body.title} status="done" overline="Выполнено · сегодня" caption="20 мин · 5 из 5 упражнений" />
          <SessionRow image={plans['balance-15'].thumb} title="Подвижность и баланс" status={allDone ? 'done' : 'planned'}
            overline={allDone ? 'Выполнено · сегодня' : 'Сегодня · вечером, в 19:00'}
            caption={allDone ? '15 мин · 4 из 4 упражнений' : plans['balance-15'].meta} />
        </ScheduleSection>
        {allDone && <ScheduleSection title="Ближайшее занятие" subsection>
          <SessionRow image={body.thumb} overline="Завтра · пт, 4 декабря" title={body.title} caption={body.meta} />
        </ScheduleSection>}
      </div>
    </Specimen>)}
  </Gallery>,
};

export const PlanSaved = {
  name: 'Сохранение плана',
  render: () => <Gallery title="Сохранение плана" columns={3}>
    <Specimen label="Кольцо прогресса" surface="none" width={220}><PlanSavedNotice phase="progress" /></Specimen>
    <Specimen label="Подтверждение с отскоком" surface="none" width={220}><PlanSavedNotice phase="success" /></Specimen>
    <Specimen label="Виджет на главной" surface="none" width={361}><div style={{ width: '100%' }}><PlanSavedNotice caption="2 тренировки в неделю" /></div></Specimen>
  </Gallery>,
};

export const Complex = {
  name: 'Комплекс',
  render: () => {
    const [pick, setPick] = useState('body');
    const [liked, setLiked] = useState(false);
    return <Gallery title="Комплекс" columns={2}>
      <Specimen label="Комплекс / Обложка" note="2.1" surface="none" width={393}>
        <div style={{ width: '100%', borderRadius: 24, overflow: 'hidden' }}>
          <ComplexCover image={covers.body} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" onBack={() => {}} onShare={() => {}}
            liked={liked} onLike={() => setLiked(value => !value)}
            tags={[{ icon: 'clock', label: '20 мин' }, { label: '5 упражнений' }, { label: 'Без инвентаря' }]} />
        </div>
      </Specimen>
      <Specimen label="Комплекс / Метка на обложке" surface="white"><div style={{ display: 'flex', gap: 6 }}><CoverTag icon="clock">20 мин</CoverTag><CoverTag>Без инвентаря</CoverTag></div></Specimen>
      <Specimen label="Комплекс / Строка упражнения" note="обычная / выполнена" surface="white" width={393}>
        <div style={{ width: '100%' }}>
          <ExerciseRow index={0} image={body.moves[0].poster} title={body.moves[0].name} dose={body.moves[0].dose} />
          <ExerciseRow index={1} image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} state="done" />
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
