import{j as e}from"./jsx-runtime-u17CrQMm.js";import{u as a,W as d}from"./WorkoutTimeFields-Brg-Uje-.js";import{S as u,G as l}from"./Icon-CZqAJ3Mc.js";import"./iframe-BsoIh6tL.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-DNGR7r22.js";import"./calendar-D8uorf86.js";import"./Sheet-CodYtAri.js";import"./LoadingImage-C5_PH-jp.js";import"./use-reduced-motion-CG_W20Go.js";import"./index-CXHAiFMv.js";import"./Popup-OzKjascl.js";import"./use-drag-controls-ClsZHmCG.js";import"./index-CMRbxSZH.js";const T={title:"Компоненты/Время занятия",parameters:{docs:{description:{component:"[Компонент в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1566-1049)"}}}};function i({time:n,off:s=!1}){const m=a("2026-12-20",s,n);return e.jsx(d,{timing:m})}const t={name:"Выбор времени и напоминания",render:()=>e.jsxs(l,{columns:2,children:[e.jsx(u,{label:"Без времени",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{})})}),e.jsx(u,{label:"Выбрано 19:00",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"19:00"})})}),e.jsx(u,{label:"Другое время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"17:45"})})}),e.jsx(u,{label:"Напоминания выключены",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"19:00",off:!0})})})]})},r={name:"Точное время на барабанах",render:()=>e.jsx(u,{label:"Точное время",width:360,surface:"white",children:e.jsx("div",{style:{width:"100%"},children:e.jsx(i,{time:"17:45"})})})},b=["Selection","ExactTime"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
