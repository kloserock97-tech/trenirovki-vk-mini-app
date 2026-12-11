import{j as e}from"./jsx-runtime-u17CrQMm.js";import{u as a,W as d}from"./WorkoutTimeFields-CUbeYIgK.js";import{S as u,G as l}from"./Icon-CIxHZegw.js";import"./iframe-Da_uP8JK.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BYkjdTT0.js";import"./calendar-D8uorf86.js";import"./Sheet-91ZS42LF.js";import"./LoadingImage-BnRT-ZAa.js";import"./use-reduced-motion-BUWZqr7i.js";import"./index-CXHAiFMv.js";import"./Popup-CvwtfUXR.js";import"./use-drag-controls-DfbrJSrd.js";import"./index-B3UygxQR.js";const T={title:"Компоненты/Время занятия",parameters:{docs:{description:{component:"[Компонент в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1566-1049)"}}}};function i({time:n,off:s=!1}){const m=a("2026-12-20",s,n);return e.jsx(d,{timing:m})}const t={name:"Выбор времени и напоминания",render:()=>e.jsxs(l,{columns:2,children:[e.jsx(u,{label:"Без времени",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{})})}),e.jsx(u,{label:"Выбрано 19:00",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"19:00"})})}),e.jsx(u,{label:"Другое время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"17:45"})})}),e.jsx(u,{label:"Напоминания выключены",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"19:00",off:!0})})})]})},r={name:"Точное время на барабанах",render:()=>e.jsx(u,{label:"Точное время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"17:45"})})})},b=["Selection","ExactTime"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Выбор времени и напоминания',
  render: () => <Gallery columns={2}>
    <Specimen label="Без времени" width={360} surface="white"><div style={{
        width: '100%'
      }}><TimingExample /></div></Specimen>
    <Specimen label="Выбрано 19:00" width={360} surface="white"><div style={{
        width: '100%'
      }}><TimingExample time="19:00" /></div></Specimen>
    <Specimen label="Другое время" width={360} surface="white"><div style={{
        width: '100%'
      }}><TimingExample time="17:45" /></div></Specimen>
    <Specimen label="Напоминания выключены" width={360} surface="white"><div style={{
        width: '100%'
      }}><TimingExample time="19:00" off /></div></Specimen>
  </Gallery>
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Точное время на барабанах',
  render: () => <Specimen label="Точное время" width={360} surface="white">
    <div style={{
      width: '100%'
    }}><TimingExample time="17:45" /></div>
  </Specimen>
}`,...r.parameters?.docs?.source}}};export{r as ExactTime,t as Selection,b as __namedExportsOrder,T as default};
