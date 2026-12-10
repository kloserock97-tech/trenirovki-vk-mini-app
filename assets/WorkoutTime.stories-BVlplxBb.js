import{j as e}from"./jsx-runtime-u17CrQMm.js";import{u as n,W as o}from"./WorkoutTimeFields-CAoINcLk.js";import{G as l,S as i}from"./Icon-B4jlrSBq.js";import"./iframe-Bievvade.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BjWWNCzt.js";import"./calendar-DjPQBABd.js";import"./Sheet-BpuOnOQ4.js";import"./LoadingImage-C4NJTalk.js";import"./use-transform-BwRxVwLq.js";import"./use-reduced-motion-fddeTJSg.js";import"./index-CXHAiFMv.js";import"./Popup-CDagv6O4.js";import"./use-drag-controls-BMOfqDwh.js";import"./index-BCM2hJSQ.js";const T={title:"Компоненты/Время занятия",parameters:{docs:{description:{component:"[Компонент в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1566-1049)"}}}};function u({time:r,off:m=!1}){const s=n("2026-12-20",m,r);return e.jsx(o,{timing:s})}const t={name:"Выбор времени и напоминания",render:()=>e.jsxs(l,{columns:2,children:[e.jsx(i,{label:"Без времени",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{})})}),e.jsx(i,{label:"Выбрано 19:00",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"19:00"})})}),e.jsx(i,{label:"Другое время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"17:45"})})}),e.jsx(i,{label:"Напоминания выключены",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(u,{time:"19:00",off:!0})})})]})},b=["Selection"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};export{t as Selection,b as __namedExportsOrder,T as default};
