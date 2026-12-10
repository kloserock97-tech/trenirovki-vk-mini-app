import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as x}from"./iframe-Bn7HC_GN.js";import{a as d,P as c,R as D}from"./Account-zQ84zGKW.js";import{p as E}from"./data-Bb56S4C9.js";import{s as S,G as l,S as r}from"./Icon-Cobdhyqe.js";/* empty css            */import"./preload-helper-PPVm8Dsz.js";import"./Button-CdXDekKZ.js";import"./Cards-q4BEWOCj.js";import"./LoadingImage-DmaUMZ9U.js";import"./use-transform-BSoFnJHj.js";import"./Sheet-7bQJh5o-.js";import"./use-reduced-motion-CYEqgFOB.js";import"./index-CXHAiFMv.js";import"./Popup-D_l2kbBO.js";const g={title:"Компоненты/Профиль и напоминания",decorators:[S]},n={name:"Строка профиля",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(r,{label:"Настройка тренировок",children:u.jsx(c,{icon:"profile-bell",title:"Напоминания",caption:"За день и в день тренировки",onClick:()=>{}})}),u.jsx(r,{label:"Расписание",children:u.jsx(c,{icon:"reminder-calendar",title:"Расписание",caption:"Чт и пт · всё тело, 20 мин",onClick:()=>{}})}),u.jsx(r,{label:"Здоровье",children:u.jsx(c,{icon:"profile-info",title:"Физические ограничения",caption:"Не указаны",onClick:()=>{}})})]})},s={type:"workout",day:"2026-12-03",time:"09:00",offset:0,plan:E["body-20"]},p=[["Сегодня · непрочитано",{...s,unread:!0}],["Завтра · прочитано",{...s,day:"2026-12-04",offset:1}],["Перенос",{type:"moved",from:"2026-12-03",created:"2026-12-03",to:"2026-12-06",unread:!0}],["Отмена",{type:"cancelled",from:"2026-12-03",created:"2026-12-03",unread:!0}]],a={name:"Уведомления о занятиях",render:()=>u.jsx(l,{columns:1,children:p.map(([e,o])=>u.jsx(r,{label:e,children:u.jsx(d,{item:o,onClick:()=>{},onStart:o.offset===0?()=>{}:void 0,onMove:()=>{}})},e))})},i={name:"Карточки уведомлений",render:()=>u.jsx(l,{columns:1,children:p.filter(([e])=>e!=="Завтра · прочитано").map(([e,o])=>u.jsx(r,{label:e,children:u.jsx(d,{item:o,compact:!0,onClick:()=>{}})},e))})};function m({detailed:e}){const[o,f]=x.useState("both");return u.jsx(D,{selected:o,onSelect:f,detailed:e})}const t={name:"Выбор режима напоминаний",render:()=>u.jsxs(l,{columns:1,children:[u.jsx(r,{label:"Настройки",children:u.jsx(m,{})}),u.jsx(r,{label:"Шторка с пояснениями",children:u.jsx(m,{detailed:!0})})]})},I=["ProfileRows","ReminderRows","CompactNotifications","ReminderModes"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Строка профиля',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройка тренировок"><ProfileRow icon="profile-bell" title="Напоминания" caption="За день и в день тренировки" onClick={() => {}} /></Specimen>
    <Specimen label="Расписание"><ProfileRow icon="reminder-calendar" title="Расписание" caption="Чт и пт · всё тело, 20 мин" onClick={() => {}} /></Specimen>
    <Specimen label="Здоровье"><ProfileRow icon="profile-info" title="Физические ограничения" caption="Не указаны" onClick={() => {}} /></Specimen>
  </Gallery>
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Уведомления о занятиях',
  render: () => <Gallery columns={1}>
    {reminderVariants.map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} onClick={() => {}} onStart={item.offset === 0 ? () => {} : undefined} onMove={() => {}} />
    </Specimen>)}
  </Gallery>
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Карточки уведомлений',
  render: () => <Gallery columns={1}>
    {reminderVariants.filter(([label]) => label !== 'Завтра · прочитано').map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} compact onClick={() => {}} />
    </Specimen>)}
  </Gallery>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Выбор режима напоминаний',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройки"><InteractiveModes /></Specimen>
    <Specimen label="Шторка с пояснениями"><InteractiveModes detailed /></Specimen>
  </Gallery>
}`,...t.parameters?.docs?.source}}};export{i as CompactNotifications,n as ProfileRows,t as ReminderModes,a as ReminderRows,I as __namedExportsOrder,g as default};
