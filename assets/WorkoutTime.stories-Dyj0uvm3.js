import{j as e}from"./jsx-runtime-u17CrQMm.js";import{u as n,W as l}from"./WorkoutTimeFields-Dyj3Xw02.js";import{G as o,S as i}from"./Icon-CxLzsfGP.js";import"./iframe-CfBIrCo5.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-COYhUS5Z.js";import"./calendar-D8uorf86.js";import"./Sheet-DjKMfAbI.js";import"./LoadingImage-DT3Lm6kB.js";import"./use-reduced-motion-gjIhqkHF.js";import"./index-CXHAiFMv.js";import"./Popup-sga_ixa_.js";import"./use-drag-controls-CcCviSqL.js";import"./index-azUg2NSo.js";const D={title:"Компоненты/Время занятия",parameters:{docs:{description:{component:"[Компонент в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1566-1049)"}}}};function u({time:r,off:s=!1}){const m=n("2026-12-20",s,r);return e.jsx(l,{timing:m})}const t={name:"Выбор времени и напоминания",render:()=>e.jsxs(o,{columns:2,children:[e.jsx(i,{label:"Без времени",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{})})}),e.jsx(i,{label:"Выбрано 19:00",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"19:00"})})}),e.jsx(i,{label:"Другое время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"17:45"})})}),e.jsx(i,{label:"Напоминания выключены",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"19:00",off:!0})})})]})},T=["Selection"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};export{t as Selection,T as __namedExportsOrder,D as default};
