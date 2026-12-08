import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as b}from"./iframe-D2rZYrdg.js";import{G as r,S as t}from"./Icon-DjHayzig.js";import{B as F}from"./Button-C005I5ax.js";import{P as B,e as C,f as w,N as v,D as A,S as a,C as p,W as d,g,h as E,E as h,i as y,j as n,L as c}from"./Cards-2MIl788t.js";import{c as i,p as x}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";const e=x["body-20"],O={title:"Компоненты/Карточки и списки"},o={name:"Карточки на главной",render:()=>u.jsxs(r,{title:"Карточки",description:"Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен.",columns:3,children:[u.jsx(t,{label:"Карточка / Старт плана",surface:"none",width:361,children:u.jsx(B,{image:i.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>{},onOneOff:()=>{}})}),u.jsx(t,{label:"Карточка / Запланированное занятие",note:"свайп влево или долгое нажатие — перенос и отмена",surface:"none",width:361,children:u.jsx(C,{image:e.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onOpen:()=>{},onMore:()=>{}})}),u.jsx(t,{label:"Карточка / План готов",note:"1.8 · после сохранения расписания",surface:"none",width:361,children:u.jsx(w,{days:[3,4],perWeek:"2 тренировки в неделю",onEdit:()=>{},onStart:()=>{},onOpen:()=>{},session:{image:i.thumb,overline:"Сегодня · чт, 3 декабря",title:e.title,caption:e.meta},reminder:"Напомним за день и в день тренировки"})}),u.jsx(t,{label:"Карточка / Уведомление",surface:"none",width:361,children:u.jsx(v,{title:"Уточните физические ограничения",action:"Уточнить ограничения",children:"Укажите травмы или движения, которых вам нужно избегать."})}),u.jsx(t,{label:"Карточка / День",note:"3.13 · выбран день без тренировки",surface:"none",width:361,children:u.jsx(A,{title:"5 декабря",tag:"5 декабря · без тренировки",caption:"Обычные дни занятий · четверг и пятница",onEdit:()=>{},children:u.jsx(F,{variant:"secondary",block:!0,children:"Добавить занятие"})})}),u.jsx(t,{label:"Карточка занятия · варианты строки",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(a,{image:e.thumb,overline:"Завтра · пт, 4 декабря",title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(a,{image:e.thumb,status:"done",overline:"Выполнено · сегодня",title:e.title,caption:"20 мин · 5 из 5 упражнений",onClick:()=>{}}),u.jsx(a,{image:e.thumb,status:"partial",overline:"Выполнено 3 из 5 · сегодня",title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(a,{image:e.thumb,status:"missed",overline:"Пропущено · чт, 10 декабря",title:e.title,caption:e.meta,onClick:()=>{}})]})}),u.jsx(t,{label:"Карточки подборок",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(p,{image:e.thumb,title:e.title,caption:e.meta,onClick:()=>{}}),u.jsx(p,{image:x["balance-15"].thumb,title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",right:!0,onClick:()=>{}})]})}),u.jsx(t,{label:"Сводка недели",note:"0 из 2 / 1 из 2 / 2 из 2",surface:"none",width:361,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(d,{done:0,total:2,caption:"Первое — сегодня, 20 минут"}),u.jsx(d,{done:1,total:2,caption:"Следующее — пт, 4 декабря"}),u.jsx(d,{done:2,total:2,caption:"На этой неделе всё"})]})})]})},s={name:"Комплекс",render:()=>{const[m,D]=b.useState("body");return u.jsxs(r,{title:"Комплекс",columns:2,children:[u.jsx(t,{label:"Комплекс / Обложка",note:"2.1",surface:"none",width:393,children:u.jsx("div",{style:{width:"100%",borderRadius:24,overflow:"hidden"},children:u.jsx(g,{image:i.body,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",onBack:()=>{},onShare:()=>{},onLike:()=>{},tags:[{icon:"clock",label:"20 мин"},{label:"5 упражнений"},{label:"Без инвентаря"}]})})}),u.jsx(t,{label:"Комплекс / Метка на обложке",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx(E,{icon:"clock",children:"20 мин"}),u.jsx(E,{children:"Без инвентаря"})]})}),u.jsx(t,{label:"Комплекс / Строка упражнения",note:"обычная / выполнена",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(h,{index:0,image:e.moves[0].poster,title:e.moves[0].name,dose:e.moves[0].dose}),u.jsx(h,{index:1,image:e.moves[1].poster,title:e.moves[1].name,dose:e.moves[1].dose,state:"done"})]})}),u.jsx(t,{label:"Карточка / Комплекс для выбора",note:"обычная / выбрана",surface:"white",width:393,children:u.jsxs("div",{style:{display:"grid",gap:8,width:"100%"},children:[u.jsx(y,{name:"pick",value:"body",image:i.body,title:"Занятие на всё тело",meta:"20 мин · 5 упражнений",selected:m==="body",onSelect:()=>D("body")}),u.jsx(y,{name:"pick",value:"balance",image:i.balance,title:"Подвижность и баланс",meta:"15 мин · 4 упражнения",selected:m==="balance",onSelect:()=>D("balance")})]})})]})}},l={name:"Списки",render:()=>u.jsxs(r,{title:"Строки списков",columns:2,children:[u.jsx(t,{label:"Список / День",note:"сегодня · запланировано · свободно · выполнено · пропущено",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(n,{weekday:"чт",date:3,title:"Занятие на всё тело",caption:"Сегодня · 20 мин",state:"today"}),u.jsx(n,{weekday:"пт",date:4,title:"Занятие на всё тело",caption:"Завтра · 20 мин",state:"planned"}),u.jsx(n,{weekday:"сб",date:5,title:"Свободный день",state:"free"}),u.jsx(n,{weekday:"чт",date:26,title:"Занятие на всё тело",caption:"Выполнено · 5 из 5",state:"done"}),u.jsx(n,{weekday:"пт",date:27,title:"Занятие на всё тело",caption:"Пропущено",state:"missed"})]})}),u.jsx(t,{label:"Строка списка",note:"навигация",surface:"white",width:393,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(c,{icon:"list",title:"Мой комплекс",caption:"Занятие на всё тело · 20 мин"}),u.jsx(c,{icon:"calendar",title:"Расписание",caption:"Чт, Пт"}),u.jsx(c,{icon:"user",title:"Профиль и настройки"})]})})]})},G=["Cards","Complex","Lists"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Карточки на главной',
  render: () => <Gallery title="Карточки" description="Карточка «Старт плана» показывает пример недели прямо на обложке — отдельный календарь в карточке не нужен." columns={3}>
    <Specimen label="Карточка / Старт плана" surface="none" width={361}>
      <PlanStartCard image={covers.body} title="Начните с трёх тренировок в неделю" description="20 минут дома, без инвентаря" onSetup={() => {}} onOneOff={() => {}} />
    </Specimen>
    <Specimen label="Карточка / Запланированное занятие" note="свайп влево или долгое нажатие — перенос и отмена" surface="none" width={361}>
      <ScheduledCard image={body.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onOpen={() => {}} onMore={() => {}} />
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
    <Specimen label="Карточка занятия · варианты строки" surface="none" width={361}>
      <div style={{
        display: 'grid',
        gap: 8,
        width: '100%'
      }}>
        <SessionRow image={body.thumb} overline="Завтра · пт, 4 декабря" title={body.title} caption={body.meta} onClick={() => {}} />
        <SessionRow image={body.thumb} status="done" overline="Выполнено · сегодня" title={body.title} caption="20 мин · 5 из 5 упражнений" onClick={() => {}} />
        <SessionRow image={body.thumb} status="partial" overline="Выполнено 3 из 5 · сегодня" title={body.title} caption={body.meta} onClick={() => {}} />
        <SessionRow image={body.thumb} status="missed" overline="Пропущено · чт, 10 декабря" title={body.title} caption={body.meta} onClick={() => {}} />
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
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};export{o as Cards,s as Complex,l as Lists,G as __namedExportsOrder,O as default};
