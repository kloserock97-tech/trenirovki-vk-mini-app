import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as b}from"./iframe-CDbU3ewV.js";import{G as i,S as n}from"./Icon-vKh_iX2t.js";import{B as w}from"./Button-DmRtWw2S.js";import{C}from"./CatalogFilter-K-6kgVgp.js";import{P as R,e as P,f as E,g as L,N,D as G,S as t,R as T,h as v,C as W,W as x,i as z,j as S,E as A,k as g,l as F,n as s,L as y,o as j}from"./Cards-Bov1VV2F.js";import{p as l,c as B}from"./data-Bb56S4C9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./LoadingImage-C2aHLUjE.js";import"./use-transform-Vhw0J7q0.js";const e=l["body-20"],X={title:"Компоненты/Карточки и списки"},r={name:"Карточки на главной",parameters:{docs:{description:{story:"[Паттерн карточки занятия в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-18982)"}}},render:()=>u.jsxs(i,{title:"Карточки",description:"Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен.",columns:3,children:[u.jsx(n,{label:"Карточка / Старт плана",surface:"none",width:361,children:u.jsx(R,{title:"Выберите дни для тренировок",onSetup:()=>{}})}),u.jsx(n,{label:"Карточка / Запланированное занятие",note:"свайп влево или долгое нажатие — перенос и отмена",surface:"none",width:361,children:u.jsx(P,{image:e.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onOpen:()=>{},onMore:()=>{}})}),u.jsx(n,{label:"Уведомление / План составлен",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{caption:"2 тренировки в неделю"})})}),u.jsx(n,{label:"Карточка / Календарь тренировок",surface:"none",width:361,children:u.jsx(L,{title:"Тренировка завтра",caption:"Занятие на всё тело · 20 мин",onOpen:()=>{}})}),u.jsx(n,{label:"Карточка / Уведомление",surface:"none",width:361,children:u.jsx(N,{title:"Уточните физические ограничения",action:"Уточнить ограничения",children:"Укажите травмы или движения, которых вам нужно избегать."})}),u.jsx(n,{label:"Карточка / День",note:"3.13 · выбран день без тренировки",surface:"none",width:361,children:u.jsx(G,{title:"5 декабря",tag:"5 декабря · без тренировки",caption:"Обычные дни занятий · четверг и пятница",children:u.jsx(w,{variant:"secondary",block:!0,children:"Добавить занятие"})})}),u.jsx(n,{label:"Карточка занятия · варианты строки",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(t,{image:e.thumb,overline:"Завтра · пт, 4 декабря",title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(t,{image:e.thumb,status:"done",overline:"Выполнено · сегодня",title:e.title,caption:"20 мин · 5 из 5 упражнений",onClick:()=>{}}),u.jsxs("div",{className:"wk-session-progress",children:[u.jsx(t,{image:e.thumb,status:"partial",overline:"Выполнено 3 из 5 · сегодня",title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(T,{variant:"secondary"})]}),u.jsxs("div",{className:"wk-session-progress",children:[u.jsx(t,{image:e.thumb,status:"missed",overline:"Пропущено · чт, 10 декабря",title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx("div",{className:"wk-resume-panel",children:u.jsx(w,{size:"medium",block:!0,variant:"secondary",icon:"calendar",children:"Перенести занятие"})})]})]})}),u.jsx(n,{label:"Карточки подборок",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(v,{image:e.thumb,title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(v,{image:l["balance-15"].thumb,title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",right:!0,onClick:()=>{}})]})}),u.jsx(n,{label:"Отменённые занятия",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(W,{items:[{id:"one",image:e.thumb,title:e.title,caption:"20 мин",onRestore:()=>{},onDelete:()=>{}},{id:"two",image:l["balance-15"].thumb,title:"Подвижность и баланс",caption:"15 мин",restoreDisabled:!0,onRestore:()=>{},onDelete:()=>{}}]})})}),u.jsx(n,{label:"Сводка недели",note:"0 из 2 / 1 из 2 / 2 из 2",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(x,{done:0,total:2,caption:"Первое — сегодня, 20 минут"}),u.jsx(x,{done:1,total:2,caption:"Следующее — пт, 4 декабря"}),u.jsx(x,{done:2,total:2,caption:"На этой неделе всё"})]})})]})},c={name:"Пустые списки",render:()=>u.jsxs(i,{title:"Пустые состояния",children:[u.jsx(n,{label:"Напоминаний нет",width:361,children:u.jsx(F,{icon:"reminder-empty",title:"Пока нет напоминаний",children:"Даты занятий есть в календаре."})}),u.jsx(n,{label:"Напоминания выключены",width:361,children:u.jsx(F,{icon:"reminder-empty",title:"Напоминания выключены",children:"Можно включить напоминания сразу для всех занятий."})}),u.jsx(n,{label:"Нет сохранённых",width:361,children:u.jsx(F,{icon:"heart",title:"Сохранённых комплексов пока нет",children:"Чтобы сохранить комплекс, нажмите на сердечко в его карточке."})})]})},d={name:"Подборки · фильтры",render:()=>{const[a,o]=b.useState(null),[k,f]=b.useState(null);return u.jsx(i,{title:"Фильтры подборок",columns:1,children:u.jsx(n,{label:"Длительность и тип тренировки",width:361,surface:"screen",children:u.jsxs("div",{className:"wk-explore-filters",style:{width:"100%"},children:[u.jsx(C,{kind:"duration",value:a,onChange:o}),u.jsx(C,{kind:"type",value:k,onChange:f})]})})})}},m={name:"Расписание · заголовки и интервалы",args:{title:"Сегодня · 2 занятия"},render:({title:a})=>u.jsx(i,{title:"Разделы расписания",columns:1,children:u.jsx(n,{label:"Сегодня и ближайшее занятие",surface:"screen",width:361,note:"12 px после заголовка, 8 px между карточками, 16 px перед действиями и 24 px между разделами",children:u.jsxs("div",{style:{display:"grid",gap:"var(--wk-space-section)",width:"100%"},children:[u.jsxs(j,{title:a,actions:u.jsx(w,{size:"medium",variant:"secondary",block:!0,icon:"plus",children:"Добавить ещё занятие"}),children:[u.jsx(t,{image:e.thumb,title:e.title,caption:e.meta}),u.jsx(t,{image:l["balance-15"].thumb,title:"Подвижность и баланс",caption:l["balance-15"].meta})]}),u.jsx(j,{title:"Ближайшее занятие",subsection:!0,children:u.jsx(t,{image:e.thumb,overline:"Пятница, 4 декабря",title:e.title,caption:e.meta})})]})})})},p={name:"Сохранение плана",render:()=>u.jsxs(i,{title:"Сохранение плана",columns:3,children:[u.jsx(n,{label:"Кольцо прогресса",surface:"none",width:220,children:u.jsx(E,{phase:"progress"})}),u.jsx(n,{label:"Подтверждение с отскоком",surface:"none",width:220,children:u.jsx(E,{phase:"success"})}),u.jsx(n,{label:"Виджет на главной",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{caption:"2 тренировки в неделю"})})})]})},D={name:"Комплекс",render:()=>{const[a,o]=b.useState("body");return u.jsxs(i,{title:"Комплекс",columns:2,children:[u.jsx(n,{label:"Комплекс / Обложка",note:"2.1",surface:"none",width:393,children:u.jsx("div",{style:{width:"100%",borderRadius:24,overflow:"hidden"},children:u.jsx(z,{image:B.body,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",onBack:()=>{},onShare:()=>{},onLike:()=>{},tags:[{icon:"clock",label:"20 мин"},{label:"5 упражнений"},{label:"Без инвентаря"}]})})}),u.jsx(n,{label:"Комплекс / Метка на обложке",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx(S,{icon:"clock",children:"20 мин"}),u.jsx(S,{children:"Без инвентаря"})]})}),u.jsx(n,{label:"Комплекс / Строка упражнения",note:"обычная / выполнена",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(A,{index:0,image:e.moves[0].poster,title:e.moves[0].name,dose:e.moves[0].dose}),u.jsx(A,{index:1,image:e.moves[1].poster,title:e.moves[1].name,dose:e.moves[1].dose,state:"done"})]})}),u.jsx(n,{label:"Карточка / Комплекс для выбора",note:"обычная / выбрана",surface:"white",width:393,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(g,{name:"pick",value:"body",image:B.body,title:"Занятие на всё тело",meta:"20 мин · 5 упражнений",selected:a==="body",onSelect:()=>o("body")}),u.jsx(g,{name:"pick",value:"balance",image:B.balance,title:"Подвижность и баланс",meta:"15 мин · 4 упражнения",selected:a==="balance",onSelect:()=>o("balance")})]})})]})}},h={name:"Списки",render:()=>u.jsxs(i,{title:"Строки списков",columns:2,children:[u.jsx(n,{label:"Список / День",note:"сегодня · запланировано · свободно · выполнено · пропущено",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(s,{weekday:"чт",date:3,title:"Занятие на всё тело",caption:"Сегодня · 20 мин",state:"today"}),u.jsx(s,{weekday:"пт",date:4,title:"Занятие на всё тело",caption:"Завтра · 20 мин",state:"planned"}),u.jsx(s,{weekday:"сб",date:5,title:"Свободный день",state:"free"}),u.jsx(s,{weekday:"чт",date:26,title:"Занятие на всё тело",caption:"Выполнено · 5 из 5",state:"done"}),u.jsx(s,{weekday:"пт",date:27,title:"Занятие на всё тело",caption:"Пропущено",state:"missed"})]})}),u.jsx(n,{label:"Строка списка",note:"навигация",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(y,{icon:"list",title:"Мой комплекс",caption:"Занятие на всё тело · 20 мин"}),u.jsx(y,{icon:"calendar",title:"Расписание",caption:"Чт, Пт"}),u.jsx(y,{icon:"user",title:"Профиль и настройки"})]})})]})},Y=["Cards","EmptyLists","CatalogFilters","ScheduleSpacing","PlanSaved","Complex","Lists"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Карточки на главной',
  parameters: {
    docs: {
      description: {
        story: '[Паттерн карточки занятия в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1023-18982)'
      }
    }
  },
  render: () => <Gallery title="Карточки" description="Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен." columns={3}>
    <Specimen label="Карточка / Старт плана" surface="none" width={361}>
      <PlanStartCard title="Выберите дни для тренировок" onSetup={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="свайп влево или долгое нажатие — перенос и отмена" surface="none" width={361}>
      <ScheduledCard image={body.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onOpen={() => {}} onMore={() => {}} />
    </Specimen>
    <Specimen label="Уведомление / План составлен" surface="none" width={361}>
      <div style={{
        width: '100%'
      }}><PlanSavedNotice caption="2 тренировки в неделю" /></div>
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
      <div style={{
        display: 'grid',
        gap: 8,
        width: '100%'
      }}>
        <SessionRow image={body.thumb} overline="Завтра · пт, 4 декабря" title={body.title} caption={body.meta} onClick={() => {}} />
        <SessionRow image={body.thumb} status="done" overline="Выполнено · сегодня" title={body.title} caption="20 мин · 5 из 5 упражнений" onClick={() => {}} />
        <div className="wk-session-progress">
          <SessionRow image={body.thumb} status="partial" overline="Выполнено 3 из 5 · сегодня" title={body.title} caption={body.meta} onClick={() => {}} />
          <ResumePanel variant="secondary" />
        </div>
        <div className="wk-session-progress">
          <SessionRow image={body.thumb} status="missed" overline="Пропущено · чт, 10 декабря" title={body.title} caption={body.meta} onClick={() => {}} />
          <div className="wk-resume-panel"><Button size="medium" block variant="secondary" icon="calendar">Перенести занятие</Button></div>
        </div>
      </div>
    </Specimen>
    <Specimen label="Карточки подборок" surface="none" width={361}>
      <div style={{
        display: 'grid',
        gap: 8,
        width: '100%'
      }}>
        <CollectionCard image={body.thumb} title={body.title} caption={body.meta} onClick={() => {}} />
        <CollectionCard image={plans['balance-15'].thumb} title="Подвижность и баланс" caption="15 мин · 4 упражнения" right onClick={() => {}} />
      </div>
    </Specimen>
    <Specimen label="Отменённые занятия" surface="none" width={361}>
      <div style={{
        width: '100%'
      }}><CancelledList items={[{
          id: 'one',
          image: body.thumb,
          title: body.title,
          caption: '20 мин',
          onRestore: () => {},
          onDelete: () => {}
        }, {
          id: 'two',
          image: plans['balance-15'].thumb,
          title: 'Подвижность и баланс',
          caption: '15 мин',
          restoreDisabled: true,
          onRestore: () => {},
          onDelete: () => {}
        }]} /></div>
    </Specimen>
    <Specimen label="Сводка недели" note="0 из 2 / 1 из 2 / 2 из 2" surface="none" width={361}>
      <div style={{
        display: 'grid',
        gap: 8,
        width: '100%'
      }}>
        <WeekSummary done={0} total={2} caption="Первое — сегодня, 20 минут" />
        <WeekSummary done={1} total={2} caption="Следующее — пт, 4 декабря" />
        <WeekSummary done={2} total={2} caption="На этой неделе всё" />
      </div>
    </Specimen>
  </Gallery>
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Пустые списки',
  render: () => <Gallery title="Пустые состояния">
    <Specimen label="Напоминаний нет" width={361}><EmptyList icon="reminder-empty" title="Пока нет напоминаний">Даты занятий есть в календаре.</EmptyList></Specimen>
    <Specimen label="Напоминания выключены" width={361}><EmptyList icon="reminder-empty" title="Напоминания выключены">Можно включить напоминания сразу для всех занятий.</EmptyList></Specimen>
    <Specimen label="Нет сохранённых" width={361}><EmptyList icon="heart" title="Сохранённых комплексов пока нет">Чтобы сохранить комплекс, нажмите на сердечко в его карточке.</EmptyList></Specimen>
  </Gallery>
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Подборки · фильтры',
  render: () => {
    const [duration, setDuration] = useState(null);
    const [type, setType] = useState(null);
    return <Gallery title="Фильтры подборок" columns={1}>
      <Specimen label="Длительность и тип тренировки" width={361} surface="screen">
        <div className="wk-explore-filters" style={{
          width: '100%'
        }}>
          <CatalogFilter kind="duration" value={duration} onChange={setDuration} />
          <CatalogFilter kind="type" value={type} onChange={setType} />
        </div>
      </Specimen>
    </Gallery>;
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Расписание · заголовки и интервалы',
  args: {
    title: 'Сегодня · 2 занятия'
  },
  render: ({
    title
  }) => <Gallery title="Разделы расписания" columns={1}>
    <Specimen label="Сегодня и ближайшее занятие" surface="screen" width={361} note="12 px после заголовка, 8 px между карточками, 16 px перед действиями и 24 px между разделами">
      <div style={{
        display: 'grid',
        gap: 'var(--wk-space-section)',
        width: '100%'
      }}>
        <ScheduleSection title={title} actions={<Button size="medium" variant="secondary" block icon="plus">Добавить ещё занятие</Button>}>
          <SessionRow image={body.thumb} title={body.title} caption={body.meta} />
          <SessionRow image={plans['balance-15'].thumb} title="Подвижность и баланс" caption={plans['balance-15'].meta} />
        </ScheduleSection>
        <ScheduleSection title="Ближайшее занятие" subsection>
          <SessionRow image={body.thumb} overline="Пятница, 4 декабря" title={body.title} caption={body.meta} />
        </ScheduleSection>
      </div>
    </Specimen>
  </Gallery>
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Сохранение плана',
  render: () => <Gallery title="Сохранение плана" columns={3}>
    <Specimen label="Кольцо прогресса" surface="none" width={220}><PlanSavedNotice phase="progress" /></Specimen>
    <Specimen label="Подтверждение с отскоком" surface="none" width={220}><PlanSavedNotice phase="success" /></Specimen>
    <Specimen label="Виджет на главной" surface="none" width={361}><div style={{
        width: '100%'
      }}><PlanSavedNotice caption="2 тренировки в неделю" /></div></Specimen>
  </Gallery>
}`,...p.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Комплекс',
  render: () => {
    const [pick, setPick] = useState('body');
    return <Gallery title="Комплекс" columns={2}>
      <Specimen label="Комплекс / Обложка" note="2.1" surface="none" width={393}>
        <div style={{
          width: '100%',
          borderRadius: 24,
          overflow: 'hidden'
        }}>
          <ComplexCover image={covers.body} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" onBack={() => {}} onShare={() => {}} onLike={() => {}} tags={[{
            icon: 'clock',
            label: '20 мин'
          }, {
            label: '5 упражнений'
          }, {
            label: 'Без инвентаря'
          }]} />
        </div>
      </Specimen>
      <Specimen label="Комплекс / Метка на обложке" surface="white"><div style={{
          display: 'flex',
          gap: 6
        }}><CoverTag icon="clock">20 мин</CoverTag><CoverTag>Без инвентаря</CoverTag></div></Specimen>
      <Specimen label="Комплекс / Строка упражнения" note="обычная / выполнена" surface="white" width={393}>
        <div style={{
          width: '100%'
        }}>
          <ExerciseRow index={0} image={body.moves[0].poster} title={body.moves[0].name} dose={body.moves[0].dose} />
          <ExerciseRow index={1} image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} state="done" />
        </div>
      </Specimen>
      <Specimen label="Карточка / Комплекс для выбора" note="обычная / выбрана" surface="white" width={393}>
        <div style={{
          display: 'grid',
          gap: 8,
          width: '100%'
        }}>
          <ComplexPickCard name="pick" value="body" image={covers.body} title="Занятие на всё тело" meta="20 мин · 5 упражнений" selected={pick === 'body'} onSelect={() => setPick('body')} />
          <ComplexPickCard name="pick" value="balance" image={covers.balance} title="Подвижность и баланс" meta="15 мин · 4 упражнения" selected={pick === 'balance'} onSelect={() => setPick('balance')} />
        </div>
      </Specimen>
    </Gallery>;
  }
}`,...D.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Списки',
  render: () => <Gallery title="Строки списков" columns={2}>
    <Specimen label="Список / День" note="сегодня · запланировано · свободно · выполнено · пропущено" surface="white" width={393}>
      <div style={{
        width: '100%'
      }}>
        <DayRow weekday="чт" date={3} title="Занятие на всё тело" caption="Сегодня · 20 мин" state="today" />
        <DayRow weekday="пт" date={4} title="Занятие на всё тело" caption="Завтра · 20 мин" state="planned" />
        <DayRow weekday="сб" date={5} title="Свободный день" state="free" />
        <DayRow weekday="чт" date={26} title="Занятие на всё тело" caption="Выполнено · 5 из 5" state="done" />
        <DayRow weekday="пт" date={27} title="Занятие на всё тело" caption="Пропущено" state="missed" />
      </div>
    </Specimen>
    <Specimen label="Строка списка" note="навигация" surface="white" width={393}>
      <div style={{
        width: '100%'
      }}>
        <ListRow icon="list" title="Мой комплекс" caption="Занятие на всё тело · 20 мин" />
        <ListRow icon="calendar" title="Расписание" caption="Чт, Пт" />
        <ListRow icon="user" title="Профиль и настройки" />
      </div>
    </Specimen>
  </Gallery>
}`,...h.parameters?.docs?.source}}};export{r as Cards,d as CatalogFilters,D as Complex,c as EmptyLists,h as Lists,p as PlanSaved,m as ScheduleSpacing,Y as __namedExportsOrder,X as default};
