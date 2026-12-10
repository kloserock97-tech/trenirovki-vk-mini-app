import{j as o}from"./jsx-runtime-u17CrQMm.js";import{l as u,s as n,I as s,G as t,S as c}from"./Icon-BftlUGML.js";import"./iframe-BLVZCjuF.js";import"./preload-helper-PPVm8Dsz.js";const d={title:"Компоненты/Иконки",component:s,decorators:[n],args:{name:"calendar",size:24,colorize:!0},argTypes:{name:{control:"select",options:u},size:{control:"select",options:[16,20,24,32]}}},e={name:"Иконка"},r={name:"Библиотека Figma",render:()=>o.jsx(t,{title:"Иконки библиотеки «Тренировки»",children:u.map(a=>o.jsx(c,{label:a,children:o.jsx(s,{name:a,colorize:!0})},a))})},y=["Playground","Library"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Иконка'
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Библиотека Figma',
  render: () => <Gallery title="Иконки библиотеки «Тренировки»">
    {libraryIconNames.map(name => <Specimen key={name} label={name}>
      <Icon name={name} colorize />
    </Specimen>)}
  </Gallery>
}`,...r.parameters?.docs?.source}}};export{r as Library,e as Playground,y as __namedExportsOrder,d as default};
