import{j as u}from"./jsx-runtime-u17CrQMm.js";import{S as b,C as Y,b as L,m as _,a as E,p as H,c as P}from"./Cards-q4BEWOCj.js";import{I as F,B as N}from"./Button-CdXDekKZ.js";import{r as i}from"./iframe-Bn7HC_GN.js";import{G as B,S as n}from"./Icon-Cobdhyqe.js";import{D as G,a as m,C as T,b as J,M as K,c as z,W as x}from"./Calendar-Ds7BAwwi.js";import{c as k,p as W}from"./data-Bb56S4C9.js";import"./LoadingImage-DmaUMZ9U.js";import"./use-transform-BSoFnJHj.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";import"./Popup-D_l2kbBO.js";const o=P("2026-12-03"),p={schedule:{days:[3,4],key:"body-20"},history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:2,total:5}],oneOff:{},cancelled:[],moved:{}},R=[["rest","Отдых"],["planned","Запланировано"],["double","Два занятия"],["done","Выполнено"],["partial","Частично"],["missed","Пропущено"]],I=[["none","Обычный"],["selected","Выбрано"],["today","Сегодня"],["today-selected","Сегодня выбрано"]],s4={title:"Компоненты/Календарь",component:G},S={name:"Чип даты",args:{weekday:"чт",date:3,status:"planned",accent:"none",kind:"body"},argTypes:{status:{control:"select",options:R.map(e=>e[0])},accent:{control:"select",options:I.map(e=>e[0])},kind:{control:"inline-radio",options:["body","balance"]}},decorators:[e=>u.jsx("div",{className:"wk-root",style:{background:"#fff",padding:24,borderRadius:20,display:"inline-block"},children:u.jsx(e,{})})]},f={name:"Чип даты · все состояния",render:()=>u.jsx(B,{title:"Календарь / Чип даты",description:"Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день.",columns:4,children:R.flatMap(([e,t])=>I.map(([a,d])=>u.jsx(n,{label:t,note:d,surface:"white",children:u.jsx(G,{weekday:"чт",date:3,status:e,accent:a})},e+a)))})},C={name:"Неделя",render:()=>{const[e,t]=i.useState(0),[a,d]=i.useState(0),D=E(p,o,e),[l,r]=i.useState(null),[y,c]=i.useState(!1),h=D.find(s=>s.key===l)?.date??D[3].date;return u.jsxs("div",{className:"wk-root",style:{maxWidth:393,background:"var(--wk-bg-screen)",paddingBottom:24},children:[u.jsx(x,{period:H(D.map(s=>s.date)),days:D,selected:l,onSelect:s=>r(s.key),direction:a,onPage:s=>{d(s),t(O=>O+s)},expanded:y,onExpand:()=>c(!0),showToday:e!==0||l!=null&&l!=="2026-12-03",onToday:()=>{d(-Math.sign(e)),t(0),r(null)}}),y&&u.jsxs(u.Fragment,{children:[u.jsx(z,{title:_[h.getMonth()]+" "+h.getFullYear(),weeks:L(p,o,h.getFullYear(),h.getMonth()),selected:l??"2026-12-03",onSelect:s=>r(s.key)}),u.jsx("div",{style:{display:"grid",justifyItems:"center"},children:u.jsx(T,{expanded:!0,onClick:()=>c(!1)})})]})]})}},w={name:"Неделя · варианты",render:()=>u.jsxs(B,{title:"Календарь / Неделя",description:"Кнопка «Сегодня» появляется рядом с заголовком. Ручка остаётся по центру под датами.",columns:2,children:[u.jsx(n,{label:"До настройки",note:"только сегодняшний день",surface:"none",width:393,children:u.jsx(x,{period:"Ноябрь — декабрь",days:E({},o)})}),u.jsx(n,{label:"План Чт + Пт",note:"прошлое и будущее",surface:"none",width:393,children:u.jsx(x,{period:"Ноябрь — декабрь",days:E(p,o)})}),u.jsx(n,{label:"Выбран другой день",note:"кнопка «Сегодня» справа",surface:"none",width:393,children:u.jsx(x,{period:"Ноябрь — декабрь",days:E(p,o),selected:"2026-12-04",showToday:!0})}),u.jsx(n,{label:"Прошлая неделя",note:"выполнено и частично",surface:"none",width:393,children:u.jsx(x,{period:"Ноябрь",days:E(p,o,-1),showToday:!0})})]})},v={name:"Месяц",render:()=>{const[e,t]=i.useState("2026-12-03"),[a,d]=i.useState(0),[D,l]=i.useState(0),r=new Date(o.getFullYear(),o.getMonth()+a,1),y=c=>{l(c),d(h=>h+c)};return u.jsx("div",{className:"wk-root",style:{maxWidth:393,display:"grid",gap:12},children:u.jsx(z,{title:_[r.getMonth()]+" "+r.getFullYear(),weeks:L(p,o,r.getFullYear(),r.getMonth()),selected:e,direction:D,onSelect:c=>t(c.key),onPrev:()=>y(-1),onNext:()=>y(1)})})}},g={name:"Док дня · варианты",parameters:{docs:{description:{story:"[Просмотр даты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=936-2)"}}},render:()=>u.jsxs(B,{title:"Календарь / Док дня",columns:2,children:[u.jsx(n,{label:"Запланировано",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"planned",dateLabel:"Чт, 3 декабря · сегодня",onStart:()=>{},children:u.jsx(b,{image:k.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsx(F,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})})}),u.jsx(N,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"})]})}),u.jsx(n,{label:"Частично выполнено",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"partial",dateLabel:"Выполнено 3 из 4 · сегодня",onResume:()=>{},children:u.jsx(b,{image:W["balance-15"].thumb,status:"partial",overline:"Выполнено 3 из 4 · сегодня",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{}})}),u.jsx(N,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"})]})}),u.jsx(n,{label:"Два занятия и отдельный блок отмены",surface:"none",width:360,children:u.jsxs("div",{className:"wk-month-layer__sessions",style:{width:"100%"},children:[u.jsx(m,{variant:"double",dateLabel:"Чт, 3 декабря",children:u.jsxs("div",{className:"wk-session-stack",children:[u.jsx(b,{image:k.thumb,overline:"Сегодня · чт, 3 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(F,{icon:"play-filled",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(F,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})}),u.jsx(b,{image:W["balance-15"].thumb,overline:"Сегодня · вечером, в 19:00",title:"Подвижность и баланс",caption:"15 мин · 4 упражнения",onClick:()=>{},action:u.jsxs("div",{className:"wk-session-actions",children:[u.jsx(F,{icon:"play-filled",size:40,corner:"rounded",label:"Начать тренировку"}),u.jsx(F,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})]})})]})}),u.jsx(N,{variant:"secondary",size:"medium",block:!0,iconAfter:"plus",children:"Добавить ещё занятие"}),u.jsx(Y,{items:[{id:"one",image:W["body-10"].thumb,title:"Занятие на всё тело",caption:"10 мин",onRestore:()=>{},onDelete:()=>{}}]})]})}),u.jsx(n,{label:"Свободный день",surface:"none",width:360,children:u.jsx(m,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Нет занятия",caption:"День отдыха"})}),u.jsx(n,{label:"До составления расписания",surface:"none",width:360,children:u.jsx(m,{variant:"free",dateLabel:"Сб, 5 декабря",title:"Сначала составьте расписание",caption:"После этого можно добавить разовое занятие.",setupLabel:"Составить расписание",onSetup:()=>{}})}),u.jsx(n,{label:"Пропущено · только перенос",surface:"none",width:360,children:u.jsx(m,{variant:"missed",dateLabel:"Пропущено · чт, 10 декабря",title:"Занятие на всё тело",caption:"20 мин · 5 упражнений",image:k.thumb,onMove:()=>{}})}),u.jsx(n,{label:"Выполнено",surface:"none",width:360,children:u.jsx(m,{variant:"done",dateLabel:"Чт, 26 ноября",title:"Занятие на всё тело",caption:"Выполнено · 20 мин",image:k.thumb,onOpen:()=>{}})})]})},j={name:"Легенда и баннер режима",render:()=>u.jsxs(B,{columns:2,children:[u.jsx(n,{label:"Календарь / Легенда",surface:"white",children:u.jsx(J,{})}),u.jsx(n,{label:"Календарь / Баннер режима",note:"во время переноса",children:u.jsx(K,{onCancel:()=>{},children:"Выберите новый день для занятия"})})]})},A={name:"Раскрытие и сворачивание календаря",render:()=>{const[e,t]=i.useState(!1);return u.jsx(B,{columns:1,children:u.jsx(n,{label:e?"Месяц":"Неделя",surface:"white",children:u.jsx(T,{expanded:e,onClick:()=>t(a=>!a)})})})}},M={name:"Месяц · дата переноса",render:()=>{const[e,t]=i.useState("2026-12-06"),a=L({...p,moved:{"2026-12-03":"2026-12-06"}},o,2026,11);return u.jsx("div",{className:"wk-root",style:{maxWidth:393,padding:12},children:u.jsx(z,{title:"Декабрь 2026",weeks:a,selected:e,onSelect:d=>t(d.key),attention:e==="2026-12-06"?{day:e,text:"Перенесли с 3 декабря на 6 декабря"}:null})})}},o4=["Chip","ChipMatrix","Week","WeekStates","Month","Dock","Misc","GestureHint","MovedDay"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Чип даты · все состояния',
  render: () => <Gallery title="Календарь / Чип даты" description="Монохромные статусы: выполнено — чёрная заливка, частично — чёрный контур, запланировано — светло-серая заливка, пропуск — зачёркнутое число. Синий — только сегодня и выбранный день." columns={4}>
    {statuses.flatMap(([s, sl]) => accents.map(([a, al]) => <Specimen key={s + a} label={sl} note={al} surface="white">
      <DateChip weekday="чт" date={3} status={s} accent={a} />
    </Specimen>))}
  </Gallery>
}`,...f.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Неделя',
  render: () => {
    const [offset, setOffset] = useState(0);
    const [dir, setDir] = useState(0);
    const days = buildWeek(planState, today, offset);
    const [selected, setSelected] = useState(null);
    const [expanded, setExpanded] = useState(false);
    const month = days.find(day => day.key === selected)?.date ?? days[3].date;
    return <div className="wk-root" style={{
      maxWidth: 393,
      background: 'var(--wk-bg-screen)',
      paddingBottom: 24
    }}>
      <WeekStrip period={periodTitle(days.map(d => d.date))} days={days} selected={selected} onSelect={d => setSelected(d.key)} direction={dir} onPage={d => {
        setDir(d);
        setOffset(o => o + d);
      }} expanded={expanded} onExpand={() => setExpanded(true)} showToday={offset !== 0 || selected != null && selected !== '2026-12-03'} onToday={() => {
        setDir(-Math.sign(offset));
        setOffset(0);
        setSelected(null);
      }} />
      {expanded && <>
        <MonthCalendar title={monthNominative[month.getMonth()] + ' ' + month.getFullYear()} weeks={buildMonth(planState, today, month.getFullYear(), month.getMonth())} selected={selected ?? '2026-12-03'} onSelect={day => setSelected(day.key)} />
        <div style={{
          display: 'grid',
          justifyItems: 'center'
        }}><CalendarHandle expanded onClick={() => setExpanded(false)} /></div>
      </>}
    </div>;
  }
}`,...C.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Легенда и баннер режима',
  render: () => <Gallery columns={2}>
    <Specimen label="Календарь / Легенда" surface="white"><CalendarLegend /></Specimen>
    <Specimen label="Календарь / Баннер режима" note="во время переноса"><ModeBanner onCancel={() => {}}>Выберите новый день для занятия</ModeBanner></Specimen>
  </Gallery>
}`,...j.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Раскрытие и сворачивание календаря',
  render: () => {
    const [expanded, setExpanded] = useState(false);
    return <Gallery columns={1}>
      <Specimen label={expanded ? 'Месяц' : 'Неделя'} surface="white">
        <CalendarHandle expanded={expanded} onClick={() => setExpanded(value => !value)} />
      </Specimen>
    </Gallery>;
  }
}`,...A.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}};export{S as Chip,f as ChipMatrix,g as Dock,A as GestureHint,j as Misc,v as Month,M as MovedDay,C as Week,w as WeekStates,o4 as __namedExportsOrder,s4 as default};
