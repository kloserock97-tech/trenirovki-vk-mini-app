import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as h}from"./iframe-D6ed7AKI.js";import{G as c,S as e}from"./Icon-xVD9aPXw.js";import{B as F}from"./Button-C9ToT-Aa.js";import{P as B,S as m,a as y,N as b,D as C,b as w,W as l,C as A,c as p,E,d as x,e as a,L as d}from"./Cards-PM7bVcGx.js";import{c as t,p as v}from"./data-D4pAwzC1.js";import"./preload-helper-PPVm8Dsz.js";import"./calendar-C0_g4wGt.js";import"./use-transform-Cv6ub20r.js";const n=v["body-20"],G={title:"Компоненты/Карточки и списки"},i={name:"Карточки на главной",render:()=>u.jsxs(c,{title:"Карточки",description:"Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен.",columns:3,children:[u.jsx(e,{label:"Карточка / Старт плана",surface:"none",width:361,children:u.jsx(B,{image:t.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>{},onOneOff:()=>{}})}),u.jsx(e,{label:"Карточка / Запланированное занятие",note:"свайп влево или долгое нажатие — перенос и отмена",surface:"none",width:361,children:u.jsx(m,{image:t.body,title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onOpen:()=>{},onMore:()=>{}})}),u.jsx(e,{label:"Карточка / Запланированное занятие",note:"отменено",surface:"none",width:361,children:u.jsx(m,{image:t.balance,badge:"Отменено",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",state:"cancelled",onOpen:()=>{}})}),u.jsx(e,{label:"Карточка / План готов",note:"1.8 · после сохранения расписания",surface:"none",width:361,children:u.jsx(y,{days:[3,4],perWeek:"2 тренировки в неделю",onEdit:()=>{},onStart:()=>{},onOpen:()=>{},session:{image:t.thumb,overline:"Сегодня · чт, 3 декабря",title:n.title,caption:n.meta},reminder:"Напомним за день и в день тренировки"})}),u.jsx(e,{label:"Карточка / Уведомление",surface:"none",width:361,children:u.jsx(b,{title:"Уточните физические ограничения",action:"Уточнить ограничения",children:"Укажите травмы или движения, которых вам нужно избегать."})}),u.jsx(e,{label:"Карточка / День",note:"3.13 · выбран день без тренировки",surface:"none",width:361,children:u.jsx(C,{title:"5 декабря",tag:"5 декабря · без тренировки",caption:"Обычные дни занятий · четверг и пятница",onEdit:()=>{},children:u.jsx(F,{variant:"secondary",block:!0,children:"Добавить занятие"})})}),u.jsx(e,{label:"Карточка / Строка занятия",surface:"none",width:361,children:u.jsx("div",{className:"wk-card",style:{width:"100%"},children:u.jsx(w,{image:t.thumb,overline:"Сегодня · чт, 3 декабря",accent:!0,title:n.title,caption:n.meta,onClick:()=>{}})})}),u.jsx(e,{label:"Сводка недели",note:"0 из 2 / 1 из 2 / 2 из 2",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(l,{done:0,total:2,caption:"Первое — сегодня, 20 минут"}),u.jsx(l,{done:1,total:2,caption:"Следующее — пт, 4 декабря"}),u.jsx(l,{done:2,total:2,caption:"На этой неделе всё"})]})})]})},o={name:"Комплекс",render:()=>{const[r,D]=h.useState("body");return u.jsxs(c,{title:"Комплекс",columns:2,children:[u.jsx(e,{label:"Комплекс / Обложка",note:"2.1",surface:"none",width:393,children:u.jsx("div",{style:{width:"100%",borderRadius:24,overflow:"hidden"},children:u.jsx(A,{image:t.body,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",onBack:()=>{},onShare:()=>{},onLike:()=>{},tags:[{icon:"clock",label:"20 мин"},{label:"5 упражнений"},{label:"Без инвентаря"}]})})}),u.jsx(e,{label:"Комплекс / Метка на обложке",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx(p,{icon:"clock",children:"20 мин"}),u.jsx(p,{children:"Без инвентаря"})]})}),u.jsx(e,{label:"Комплекс / Строка упражнения",note:"обычная / выполнена",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(E,{index:0,image:n.moves[0].poster,title:n.moves[0].name,dose:n.moves[0].dose}),u.jsx(E,{index:1,image:n.moves[1].poster,title:n.moves[1].name,dose:n.moves[1].dose,state:"done"})]})}),u.jsx(e,{label:"Карточка / Комплекс для выбора",note:"обычная / выбрана",surface:"white",width:393,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(x,{name:"pick",value:"body",image:t.body,title:"Занятие на всё тело",meta:"20 мин · 5 упражнений",selected:r==="body",onSelect:()=>D("body")}),u.jsx(x,{name:"pick",value:"balance",image:t.balance,title:"Подвижность и баланс",meta:"15 мин · 4 упражнения",selected:r==="balance",onSelect:()=>D("balance")})]})})]})}},s={name:"Списки",render:()=>u.jsxs(c,{title:"Строки списков",columns:2,children:[u.jsx(e,{label:"Список / День",note:"сегодня · запланировано · свободно · выполнено · пропущено",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(a,{weekday:"чт",date:3,title:"Занятие на всё тело",caption:"Сегодня · 20 мин",state:"today"}),u.jsx(a,{weekday:"пт",date:4,title:"Занятие на всё тело",caption:"Завтра · 20 мин",state:"planned"}),u.jsx(a,{weekday:"сб",date:5,title:"Свободный день",state:"free"}),u.jsx(a,{weekday:"чт",date:26,title:"Занятие на всё тело",caption:"Выполнено · 5 из 5",state:"done"}),u.jsx(a,{weekday:"пт",date:27,title:"Занятие на всё тело",caption:"Пропущено",state:"missed"})]})}),u.jsx(e,{label:"Строка списка",note:"навигация",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(d,{icon:"list",title:"Мой комплекс",caption:"Занятие на всё тело · 20 мин"}),u.jsx(d,{icon:"calendar",title:"Расписание",caption:"Чт, Пт"}),u.jsx(d,{icon:"user",title:"Профиль и настройки"})]})})]})},W=["Cards","Complex","Lists"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Карточки на главной',
  render: () => <Gallery title="Карточки" description="Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен." columns={3}>
    <Specimen label="Карточка / Старт плана" surface="none" width={361}>
      <PlanStartCard image={covers.body} title="Начните с трёх тренировок в неделю" description="20 минут дома, без инвентаря" onSetup={() => {}} onOneOff={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="свайп влево или долгое нажатие — перенос и отмена" surface="none" width={361}>
      <ScheduledCard image={covers.body} title="Занятие на всё тело" caption="20 мин · 5 упражнений" onOpen={() => {}} onMore={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="отменено" surface="none" width={361}>
      <ScheduledCard image={covers.balance} badge="Отменено" title="Подвижность и баланс" caption="15 мин · 4 упражнения" state="cancelled" onOpen={() => {}} />
    </Specimen>
    <Specimen label="Карточка / План готов" note="1.8 · после сохранения расписания" surface="none" width={361}>
      <PlanReadyCard days={[3, 4]} perWeek="2 тренировки в неделю" onEdit={() => {}} onStart={() => {}} onOpen={() => {}} session={{
        image: covers.thumb,
        overline: 'Сегодня · чт, 3 декабря',
        title: body.title,
        caption: body.meta
      }} reminder="Напомним за день и в день тренировки" />
    </Specimen>
    <Specimen label="Карточка / Уведомление" surface="none" width={361}>
      <NoticeCard title="Уточните физические ограничения" action="Уточнить ограничения">Укажите травмы или движения, которых вам нужно избегать.</NoticeCard>
    </Specimen>
    <Specimen label="Карточка / День" note="3.13 · выбран день без тренировки" surface="none" width={361}>
      <DayCard title="5 декабря" tag="5 декабря · без тренировки" caption="Обычные дни занятий · четверг и пятница" onEdit={() => {}}>
        <Button variant="secondary" block>Добавить занятие</Button>
      </DayCard>
    </Specimen>
    <Specimen label="Карточка / Строка занятия" surface="none" width={361}>
      <div className="wk-card" style={{
        width: '100%'
      }}><SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" accent title={body.title} caption={body.meta} onClick={() => {}} /></div>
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
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};export{i as Cards,o as Complex,s as Lists,W as __namedExportsOrder,G as default};
