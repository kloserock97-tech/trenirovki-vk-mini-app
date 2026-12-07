import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as v}from"./iframe-TIaV2sdM.js";import{G as r,S as e}from"./Icon--LC1a1KW.js";import{S as g,W as o,a as h,b as t,c as w,d as E,O as D,A as y,e as A,T as x,C as b,D as s}from"./Sheet-BfPnWxWr.js";import{c as d}from"./data-D4pAwzC1.js";import{w as B,d as f}from"./calendar-C0_g4wGt.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-Bu1q4gmP.js";import"./use-transform-B0guRFmX.js";const _={title:"Компоненты/Шторки"},n={name:"Шторка · сборка",render:()=>{const[l,j]=v.useState([3]),[m,S]=v.useState(!0);return u.jsx("div",{className:"wk-root",style:{width:393,background:"#3a3a3a",paddingTop:80,borderRadius:32,overflow:"hidden"},children:u.jsxs(g,{inline:!0,title:"Расписание",footer:u.jsx(w,{primary:"Сохранить расписание",disabled:!l.length}),children:[u.jsxs("div",{className:"wk-sheet-section",children:[u.jsx("h3",{children:"В какие дни занимаемся?"}),u.jsx("p",{className:"wk-secondary-sm",children:"Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними."})]}),u.jsxs("div",{className:"wk-weekday-block",children:[u.jsx("div",{className:"wk-weekdays",children:B.map((p,i)=>u.jsx(o,{label:p,fullLabel:f[i],selected:l.includes(i),onToggle:()=>j(c=>c.includes(i)?c.filter(F=>F!==i):[...c,i])},p))}),l.length===1&&l[0]===3&&u.jsx("div",{className:"wk-tip-anchor",style:{"--col":3},children:u.jsx(h,{children:"Начнём с сегодня — добавьте ещё день"})})]}),u.jsxs("div",{children:[u.jsx(t,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:d.body}),u.jsx(t,{label:"Напоминания",value:m?"Утром в день занятия":"Выключены",icon:"bell",trailing:"toggle",checked:m,onToggle:S,divider:!1})]})]})})}},a={name:"Части шторки",render:()=>u.jsxs(u.Fragment,{children:[u.jsxs(r,{title:"Заголовок и футер",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Заголовок",note:"с разделителем",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{title:"Техника упражнения",onClose:()=>{}})})}),u.jsx(e,{label:"Шторка v2 / Заголовок",note:"без разделителя",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(E,{title:"Подобрать комплекс",onClose:()=>{},divider:!1})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"одна кнопка",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(w,{primary:"Понятно"})})}),u.jsx(e,{label:"Шторка v2 / Футер",note:"две кнопки",surface:"white",width:393,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(w,{primary:"Перенести",secondary:"В календаре"})})})]}),u.jsxs(r,{title:"Строки",columns:2,children:[u.jsx(e,{label:"Шторка v2 / Опция",note:"обычная",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(D,{title:"Подвижность и баланс",caption:"Суставы, равновесие",name:"a"})})}),u.jsx(e,{label:"Шторка v2 / Опция",note:"выбрана, с обложкой",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(D,{title:"Занятие на всё тело",caption:"Основные группы мышц",image:d.body,selected:!0,name:"b"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"иконка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(t,{label:"Расписание",value:"Чт, Пт"})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"обложка + шеврон",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(t,{label:"Комплекс",value:"Занятие на всё тело · 20 мин",image:d.body})})}),u.jsx(e,{label:"Шторка v2 / Настройка",note:"иконка + тумблер",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(t,{label:"Напоминания",value:"Утром в день занятия",icon:"bell",trailing:"toggle",checked:!0})})}),u.jsx(e,{label:"Шторка v2 / Действие",note:"обычное и опасное",surface:"white",width:360,children:u.jsxs("div",{style:{width:"100%"},children:[u.jsx(y,{icon:"calendar",title:"Перенести на другой день",caption:"Покажем свободные дни рядом"}),u.jsx(y,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0})]})}),u.jsx(e,{label:"Шторка v2 / Занятие",note:"сводка в шторках переноса и управления",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(A,{image:d.thumb,overline:"Чт, 3 декабря",title:"Занятие на всё тело",caption:"Запланировано · 20 мин"})})})]}),u.jsxs(r,{title:"Выбор",columns:4,children:[u.jsx(e,{label:"День недели",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(o,{label:"Ср"}),u.jsx(o,{label:"Чт",selected:!0})]})}),u.jsx(e,{label:"Тумблер",note:"вкл / выкл",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:12},children:[u.jsx(x,{checked:!0,label:"Вкл"}),u.jsx(x,{checked:!1,label:"Выкл"})]})}),u.jsx(e,{label:"Чип выбора",note:"обычный / выбран",surface:"white",children:u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(b,{children:"10 минут"}),u.jsx(b,{selected:!0,children:"20 минут"})]})}),u.jsx(e,{label:"Дата",note:"занята / свободна / выбрана / другой",surface:"white",width:360,children:u.jsxs("div",{className:"wk-date-options",style:{width:"100%"},children:[u.jsx(s,{weekday:"Пт",date:4,state:"busy"}),u.jsx(s,{weekday:"Сб",date:5}),u.jsx(s,{weekday:"Вс",date:6,state:"selected"}),u.jsx(s,{state:"other"})]})}),u.jsx(e,{label:"Подсказка выбора",note:"со стрелкой",surface:"white",width:340,children:u.jsx(h,{children:"Начнём с сегодня — добавьте ещё день"})}),u.jsx(e,{label:"Подсказка выбора",note:"без стрелки",surface:"white",width:340,children:u.jsx(h,{arrow:!1,children:"Можно выбрать несколько дней"})})]})]})},L=["Anatomy","Parts"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Шторка · сборка',
  render: () => {
    const [days, setDays] = useState([3]);
    const [rem, setRem] = useState(true);
    return <div className="wk-root" style={{
      width: 393,
      background: '#3a3a3a',
      paddingTop: 80,
      borderRadius: 32,
      overflow: 'hidden'
    }}>
      <Sheet inline title="Расписание" footer={<SheetFooter primary="Сохранить расписание" disabled={!days.length} />}>
        <div className="wk-sheet-section"><h3>В какие дни занимаемся?</h3><p className="wk-secondary-sm">Повторяется каждую неделю. Лучше 2–3 дня с перерывом между ними.</p></div>
        <div className="wk-weekday-block">
          <div className="wk-weekdays">{weekdayTitle.map((d, i) => <WeekdayToggle key={d} label={d} fullLabel={weekdayFull[i]} selected={days.includes(i)} onToggle={() => setDays(ds => ds.includes(i) ? ds.filter(x => x !== i) : [...ds, i])} />)}</div>
          {days.length === 1 && days[0] === 3 && <div className="wk-tip-anchor" style={{
            '--col': 3
          }}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></div>}
        </div>
        <div>
          <SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} />
          <SettingRow label="Напоминания" value={rem ? 'Утром в день занятия' : 'Выключены'} icon="bell" trailing="toggle" checked={rem} onToggle={setRem} divider={false} />
        </div>
      </Sheet>
    </div>;
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Части шторки',
  render: () => <>
    <Gallery title="Заголовок и футер" columns={2}>
      <Specimen label="Шторка v2 / Заголовок" note="с разделителем" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetHeader title="Техника упражнения" onClose={() => {}} /></div></Specimen>
      <Specimen label="Шторка v2 / Заголовок" note="без разделителя" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetHeader title="Подобрать комплекс" onClose={() => {}} divider={false} /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="одна кнопка" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetFooter primary="Понятно" /></div></Specimen>
      <Specimen label="Шторка v2 / Футер" note="две кнопки" surface="white" width={393}><div style={{
          width: '100%'
        }}><SheetFooter primary="Перенести" secondary="В календаре" /></div></Specimen>
    </Gallery>
    <Gallery title="Строки" columns={2}>
      <Specimen label="Шторка v2 / Опция" note="обычная" surface="white" width={360}><div style={{
          width: '100%'
        }}><OptionRow title="Подвижность и баланс" caption="Суставы, равновесие" name="a" /></div></Specimen>
      <Specimen label="Шторка v2 / Опция" note="выбрана, с обложкой" surface="white" width={360}><div style={{
          width: '100%'
        }}><OptionRow title="Занятие на всё тело" caption="Основные группы мышц" image={covers.body} selected name="b" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="иконка + шеврон" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Расписание" value="Чт, Пт" /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="обложка + шеврон" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Комплекс" value="Занятие на всё тело · 20 мин" image={covers.body} /></div></Specimen>
      <Specimen label="Шторка v2 / Настройка" note="иконка + тумблер" surface="white" width={360}><div style={{
          width: '100%'
        }}><SettingRow label="Напоминания" value="Утром в день занятия" icon="bell" trailing="toggle" checked /></div></Specimen>
      <Specimen label="Шторка v2 / Действие" note="обычное и опасное" surface="white" width={360}><div style={{
          width: '100%'
        }}>
        <ActionRow icon="calendar" title="Перенести на другой день" caption="Покажем свободные дни рядом" />
        <ActionRow icon="trash" title="Отменить занятие" caption="Остальные дни плана не изменятся" destructive /></div></Specimen>
      <Specimen label="Шторка v2 / Занятие" note="сводка в шторках переноса и управления" surface="white" width={360}><div style={{
          width: '100%'
        }}>
        <SessionSummary image={covers.thumb} overline="Чт, 3 декабря" title="Занятие на всё тело" caption="Запланировано · 20 мин" /></div></Specimen>
    </Gallery>
    <Gallery title="Выбор" columns={4}>
      <Specimen label="День недели" note="обычный / выбран" surface="white"><div style={{
          display: 'flex',
          gap: 8
        }}><WeekdayToggle label="Ср" /><WeekdayToggle label="Чт" selected /></div></Specimen>
      <Specimen label="Тумблер" note="вкл / выкл" surface="white"><div style={{
          display: 'flex',
          gap: 12
        }}><Toggle checked label="Вкл" /><Toggle checked={false} label="Выкл" /></div></Specimen>
      <Specimen label="Чип выбора" note="обычный / выбран" surface="white"><div style={{
          display: 'flex',
          gap: 8
        }}><ChoiceChip>10 минут</ChoiceChip><ChoiceChip selected>20 минут</ChoiceChip></div></Specimen>
      <Specimen label="Дата" note="занята / свободна / выбрана / другой" surface="white" width={360}><div className="wk-date-options" style={{
          width: '100%'
        }}><DateOption weekday="Пт" date={4} state="busy" /><DateOption weekday="Сб" date={5} /><DateOption weekday="Вс" date={6} state="selected" /><DateOption state="other" /></div></Specimen>
      <Specimen label="Подсказка выбора" note="со стрелкой" surface="white" width={340}><SelectionTip>Начнём с сегодня — добавьте ещё день</SelectionTip></Specimen>
      <Specimen label="Подсказка выбора" note="без стрелки" surface="white" width={340}><SelectionTip arrow={false}>Можно выбрать несколько дней</SelectionTip></Specimen>
    </Gallery>
  </>
}`,...a.parameters?.docs?.source}}};export{n as Anatomy,a as Parts,L as __namedExportsOrder,_ as default};
