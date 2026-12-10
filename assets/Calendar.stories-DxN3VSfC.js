import{j as u}from"./jsx-runtime-u17CrQMm.js";import{S as k,C as K}from"./Cards-BN-ieZ4N.js";import{I as D,B as z}from"./Button-BjWWNCzt.js";import{r as i}from"./iframe-Bievvade.js";import{G as E,S as n}from"./Icon-B4jlrSBq.js";import{D as I,a as m,C as R,b as q,M as Q,c as _,W as F}from"./Calendar-BG8NsG2e.js";import{b as G,m as O,a as h,p as U,c as V}from"./calendar-DjPQBABd.js";import{c as C,p as L}from"./data-B_KBzNPE.js";import"./LoadingImage-C4NJTalk.js";import"./use-transform-BwRxVwLq.js";import"./index-BCM2hJSQ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./Popup-CDagv6O4.js";const o=V("2026-12-03"),p={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},X={...p,addedSessions:{"2026-12-03":[{id:"compact-balance",key:"balance-15",oneOff:!0}]}},H=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],Y=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],m4={title:"Компоненты/Календарь",component:I},S={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:H.map(e=>e[0])},accent:{control:"select",options:Y.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},w={name:"Чип даты · все состояния",render:()=>u.jsx(E,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:H.flatMap(([e,t])=>Y.map(([a,d])=>u.jsx(n,{label:t,note:d,surface:"white",children:u.jsx(I,{weekday:"чт",date:3,status:e,accent:a})},e+a)))})};function P({compact:e=!1}){const[t,a]=i.useState(0),[d,y]=i.useState(0),B=e?X:p,r=h(B,o,t),[c,l]=i.useState(null),[x,T]=i.useState(!1),b=r.find(s=>s.key===c)?.date??r[3].date;return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(F,{period:U(r.map(s=>s.date)),days:r,selected:c,onSelect:s=>l(s.key),direction:d,onPage:s=>{y(s),a(J=>J+s)},expanded:x,onExpand:()=>T(!0),compact:e,showToday:t!==0||c!=null&&c!=="2026-12-03",onToday:()=>{y(-Math.sign(t)),a(0),l(null)}}),x&&u.jsxs(u.Fragment,{children:[u.jsx(_,{title:O[b.getMonth()]+" "+b.getFullYear(),weeks:G(B,o,b.getFullYear(),b.getMonth()),selected:c??"2026-12-03",onSelect:s=>l(s.key)}),u.jsx("div",{style:{display:"grid",justifyItems:"center"},children:u.jsx(R,{expanded:!0,onClick:()=>T(!1)})})]})]})}const f={name:"Неделя",render:()=>u.jsx(P,{})},g={name:"Неделя · компактная",parameters:{docs:{description:{story:"[Компактный календарь в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1504-27021)"}}},render:()=>u.jsx(P,{compact:!0})},v={name:"Неделя · варианты",render:()=>u.jsxs(E,{title:"Календарь / Неделя",description:"Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(F,{period:"Ноябрь — декабрь",days:h({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(F,{period:"Ноябрь — декабрь",days:h(p,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(F,{period:"Ноябрь — декабрь",days:h(p,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(F,{period:"Ноябрь",days:h(p,o,-1),showToday:!0})})]})},j={name:"Месяц",render:()=>{const[e,t]=i.useState("2026-12-03"),[a,d]=i.useState(0),[y,B]=i.useState(0),r=new Date(o.getFullYear(),o.getMonth()+a,1),c=l=>{B(l),d(x=>x+l)};return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(_,{title:O[r.getMonth()]+" "+r.getFullYear(),weeks:G(p,o,r.getFullYear(),r.getMonth()),selected:e,direction:y,onSelect:l=>t(l.key),onPrev:()=>c(-1),onNext:()=>c(1)})})}},A={name:"Док дня · варианты",parameters:{docs:{description:{story:"[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)"}}},render:()=>u.jsxs(E,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",onStart:()=>{},children:u.jsx(k,{image:C.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsx(D,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})})}),u.jsx(z,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"})]})}),u.jsx(n,{label:"Частично выполнено",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"partial",dateLabel:"Выполнено 3 из 4 · сегодня",onResume:()=>{},children:u.jsx(k,{image:L["balance-15"].thumb,status:"partial",overline:"Выполнено 3 из 4 · сегодня",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{}})}),u.jsx(z,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"})]})}),u.jsx(n,{label:"Два занятия и отдельный блок отмены",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"double",dateLabel:"Чт, 3 декабря",children:u.jsxs("div",{className:"wk-session-stack",children:[u.jsx(k,{image:C.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(D,{icon:"play-filled",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(D,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})}),u.jsx(k,{image:L["balance-15"].thumb,overline:"Сегодня · вечером, в 19:00",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(D,{icon:"play-filled",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(D,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})})]})}),u.jsx(z,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"}),u.jsx(K,{items:[{id:"one",image:L["body-10"].thumb,title:"Занятие на всё тело",caption:"10 мин",onRestore:()=>{},onDelete:()=>{}}]})]})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(m,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"До составления расписания",surface:"none",width:360,children:u.jsx(m,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Сначала составьте расписание",caption:"После этого можно добавить разовое занятие.",setupLabel:"Составить расписание",onSetup:()=>{}})}),u.jsx(n,{label:"Пропущено · только перенос",surface:"none",width:360,children:u.jsx(m,{variant:"missed",dateLabel:"Пропущено · чт, 10 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:C.thumb,onMove:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(m,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:C.thumb,onOpen:()=>{}})})]})},M={name:"Легенда и баннер режима",render:()=>u.jsxs(E,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(q,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(Q,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},N={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,t]=i.useState(!1);return u.jsx(E,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(R,{expanded:e,onClick:()=>t(a=>!a)})})})}},W={name:"Месяц · дата переноса",render:()=>{const[e,t]=i.useState("2026-12-06"),a=G({...p,moved:{"2026-12-03":"2026-12-06"}},o,2026,11);return u.jsx("div",{className:"wk-root",style:{maxWidth:393,padding:12},children:u.jsx(_,{title:"Декабрь 2026",weeks:a,selected:e,onSelect:d=>t(d.key),attention:e==="2026-12-06"?{day:e,text:"Перенесли с 3 декабря на 6 декабря"}:null})})}},p4=["Chip","ChipMatrix","Week","CompactWeek","WeekStates","Month","Dock","Misc","GestureHint","MovedDay"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты',
  args: {
    weekday: 'чт',
    date: 3,
    status: 'planned',
    accent: 'none',
    kind: 'body'
  },
  argTypes: {
    status: {
      control: 'select',
      options: statuses.map(s => s[0])
    },
    accent: {
      control: 'select',
      options: accents.map(a => a[0])
    },
    kind: {
      control: 'inline-radio',
      options: ['body', 'balance']
    }
  },
  decorators: [Story => <div className="wk-root" style={{
    background: '#fff',
    padding: 24,
    borderRadius: 20,
    display: 'inline-block'
  }}><Story /></div>]
}`,...S.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...w.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Неделя',
  render: () => <WeekExample />
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Неделя · компактная',
  parameters: {
    docs: {
      description: {
        story: '[Компактный календарь в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1504-27021)'
      }
    }
  },
  render: () => <WeekExample compact />
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Неделя · варианты',
  render: () => <Gallery title="Календарь / Неделя" description="Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами." columns={2}>
    <Specimen label="До настройки" note="только сегодняшний день" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek({}, today)} />
    </Specimen>
    <Specimen label="План Чт + Пт" note="прошлое и будущее" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} />
    </Specimen>
    <Specimen label="Выбран другой день" note="кнопка «Сегодня» справа" surface="none" width={393}>
      <WeekStrip period="Ноябрь — декабрь" days={buildWeek(planState, today)} selected="2026-12-04" showToday />
    </Specimen>
    <Specimen label="Прошлая неделя" note="выполнено и частично" surface="none" width={393}>
      <WeekStrip period="Ноябрь" days={buildWeek(planState, today, -1)} showToday />
    </Specimen>
  </Gallery>
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Месяц',
  render: () => {
    const [selected, setSelected] = useState('2026-12-03');
    const [offset, setOffset] = useState(0);
    const [direction, setDirection] = useState(0);
    const date = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const page = delta => {
      setDirection(delta);
      setOffset(value => value + delta);
    };
    return <div className="wk-root" style={{
      maxWidth: 393,
      display: 'grid',
      gap: 12
    }}>
      <MonthCalendar title={monthNominative[date.getMonth()] + ' ' + date.getFullYear()} weeks={buildMonth(planState, today, date.getFullYear(), date.getMonth())} selected={selected} direction={direction} onSelect={d => setSelected(d.key)} onPrev={() => page(-1)} onNext={() => page(1)} />
    </div>;
  }
}`,...j.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Док дня · варианты',
  parameters: {
    docs: {
      description: {
        story: '[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)'
      }
    }
  },
  render: () => <Gallery title="Календарь / Док дня" columns={2}>
    <Specimen label="Запланировано" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{
        width: '100%'
      }}>
        <DayDock variant="planned" dateLabel="Чт, 3 декабря · сегодня" onStart={() => {}}>
          <SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}} action={<IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />} />
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
      </div>
    </Specimen>
    <Specimen label="Частично выполнено" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{
        width: '100%'
      }}>
        <DayDock variant="partial" dateLabel="Выполнено 3 из 4 · сегодня" onResume={() => {}}>
          <SessionRow image={plans['balance-15'].thumb} status="partial" overline="Выполнено 3 из 4 · сегодня" title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}} />
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
      </div>
    </Specimen>
    <Specimen label="Два занятия и отдельный блок отмены" surface="none" width={360}>
      <div className="wk-month-layer__sessions" style={{
        width: '100%'
      }}>
        <DayDock variant="double" dateLabel="Чт, 3 декабря">
          <div className="wk-session-stack">
            <SessionRow image={covers.thumb} overline="Сегодня · чт, 3 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" onClick={() => {}} action={<div className="wk-session-actions">
                <IconButton icon="play-filled" size={40} corner="rounded" label="Начать тренировку" />
                <IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />
              </div>} />
            <SessionRow image={plans['balance-15'].thumb} overline="Сегодня · вечером, в 19:00" title="Подвижность и баланс" caption="15 мин · 4 упражнения" onClick={() => {}} action={<div className="wk-session-actions">
                <IconButton icon="play-filled" size={40} corner="rounded" label="Начать тренировку" />
                <IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" />
              </div>} />
          </div>
        </DayDock>
        <Button variant="secondary" size="medium" block iconAfter="plus">Добавить ещё занятие</Button>
        <CancelledList items={[{
          id: 'one',
          image: plans['body-10'].thumb,
          title: 'Занятие на всё тело',
          caption: '10 мин',
          onRestore: () => {},
          onDelete: () => {}
        }]} />
      </div>
    </Specimen>
    <Specimen label="Свободный день" surface="none" width={360}><DayDock variant="free" dateLabel="Сб, 5 декабря" title="Нет занятия" caption="День отдыха" /></Specimen>
    <Specimen label="До составления расписания" surface="none" width={360}>
      <DayDock variant="free" dateLabel="Сб, 5 декабря" title="Сначала составьте расписание" caption="После этого можно добавить разовое занятие." setupLabel="Составить расписание" onSetup={() => {}} />
    </Specimen>
    <Specimen label="Пропущено · только перенос" surface="none" width={360}><DayDock variant="missed" dateLabel="Пропущено · чт, 10 декабря" title="Занятие на всё тело" caption="20 мин · 5 упражнений" image={covers.thumb} onMove={() => {}} /></Specimen>
    <Specimen label="Выполнено" surface="none" width={360}><DayDock variant="done" dateLabel="Чт, 26 ноября" title="Занятие на всё тело" caption="Выполнено · 20 мин" image={covers.thumb} onOpen={() => {}} /></Specimen>
  </Gallery>
}`,...A.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...M.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...N.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Месяц · дата переноса',
  render: () => {
    const [selected, setSelected] = useState('2026-12-06');
    const weeks = buildMonth({
      ...planState,
      moved: {
        '2026-12-03': '2026-12-06'
      }
    }, today, 2026, 11);
    return <div className="wk-root" style={{
      maxWidth: 393,
      padding: 12
    }}>
      <MonthCalendar title="Декабрь 2026" weeks={weeks} selected={selected} onSelect={day => setSelected(day.key)} attention={selected === '2026-12-06' ? {
        day: selected,
        text: 'Перенесли с 3 декабря на 6 декабря'
      } : null} />
    </div>;
  }
}`,...W.parameters?.docs?.source}}};export{S as Chip,w as ChipMatrix,g as CompactWeek,A as Dock,N as GestureHint,M as Misc,j as Month,W as MovedDay,f as Week,v as WeekStates,p4 as __namedExportsOrder,m4 as default};
