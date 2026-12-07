import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as d}from"./iframe-Ds7XhV_I.js";import{P as i,R as p,a as f}from"./app-D8MGS7gB.js";import{p as D}from"./data-D4pAwzC1.js";import{s as E,G as t,S as e}from"./Icon-BtDmaIfO.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DuKnbxsc.js";import"./Cards-GMZV5mGm.js";import"./calendar-C0_g4wGt.js";import"./use-transform-epaPvS0D.js";import"./Sheet-gE5NFY2P.js";const G={title:"Компоненты/Профиль и напоминания",decorators:[E]},o={name:"Строка профиля",render:()=>u.jsxs(t,{columns:1,children:[u.jsx(e,{label:"Настройка тренировок",children:u.jsx(i,{icon:"profile-bell",title:"Напоминания",caption:"За день и в день тренировки",onClick:()=>{}})}),u.jsx(e,{label:"Здоровье",children:u.jsx(i,{icon:"profile-info",title:"Физические ограничения",caption:"Не указаны",onClick:()=>{}})})]})},l={type:"workout",day:"2026-12-03",offset:0,plan:D["body-20"]},x=[["Сегодня · непрочитано",{...l,unread:!0}],["Завтра · прочитано",{...l,day:"2026-12-04",offset:1}],["Перенос",{type:"moved",from:"2026-12-03",to:"2026-12-06",unread:!0}],["Отмена",{type:"cancelled",from:"2026-12-03",unread:!0}]],n={name:"Уведомления о занятиях",render:()=>u.jsx(t,{columns:1,children:x.map(([r,a])=>u.jsx(e,{label:r,children:u.jsx(p,{item:a,onClick:()=>{}})},r))})};function c({detailed:r}){const[a,m]=d.useState("both");return u.jsx(f,{selected:a,onSelect:m,detailed:r})}const s={name:"Выбор режима напоминаний",render:()=>u.jsxs(t,{columns:1,children:[u.jsx(e,{label:"Настройки",children:u.jsx(c,{})}),u.jsx(e,{label:"Шторка с пояснениями",children:u.jsx(c,{detailed:!0})})]})},M=["ProfileRows","ReminderRows","ReminderModes"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Строка профиля',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройка тренировок"><ProfileRow icon="profile-bell" title="Напоминания" caption="За день и в день тренировки" onClick={() => {}} /></Specimen>
    <Specimen label="Здоровье"><ProfileRow icon="profile-info" title="Физические ограничения" caption="Не указаны" onClick={() => {}} /></Specimen>
  </Gallery>
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Уведомления о занятиях',
  render: () => <Gallery columns={1}>
    {reminderVariants.map(([label, item]) => <Specimen label={label} key={label}>
      <ReminderRow item={item} onClick={() => {}} />
    </Specimen>)}
  </Gallery>
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Выбор режима напоминаний',
  render: () => <Gallery columns={1}>
    <Specimen label="Настройки"><InteractiveModes /></Specimen>
    <Specimen label="Шторка с пояснениями"><InteractiveModes detailed /></Specimen>
  </Gallery>
}`,...s.parameters?.docs?.source}}};export{o as ProfileRows,s as ReminderModes,n as ReminderRows,M as __namedExportsOrder,G as default};
