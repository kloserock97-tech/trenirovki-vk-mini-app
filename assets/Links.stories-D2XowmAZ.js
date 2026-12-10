import{j as s}from"./jsx-runtime-u17CrQMm.js";import{i as d,s as p,G as h,S as f}from"./Icon-CtgJXVn3.js";import{L as a}from"./Button-CWapNu7e.js";import"./iframe-V7kRmsZi.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";const i=[["accent","Акцентная"],["neutral","Нейтральная"],["muted","Приглушённая"],["destructive","Опасное действие"]],c=[["large","Большая"],["medium","Средняя"],["small","Маленькая"]],u={control:"select",options:["",...d]},j={title:"Компоненты/Ссылки",component:a,decorators:[p],args:{children:"Открыть расписание",href:"#schedule-link"},argTypes:{tone:{control:"select",options:i.map(([e])=>e)},size:{control:"select",options:c.map(([e])=>e)},icon:u,iconAfter:u},parameters:{docs:{description:{component:"[Ссылки в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id=1228-905)"}}}},o={name:"Ссылка",args:{id:"schedule-link"}},t={name:"Размеры и цвета",render:e=>s.jsx(h,{title:"Текстовые ссылки",children:i.flatMap(([n,l])=>c.map(([r,m])=>s.jsx(f,{label:l+" · "+m.toLowerCase(),children:s.jsxs("div",{className:"wk-button-line",id:n+r,children:[s.jsx(a,{...e,tone:n,size:r,href:"#"+n+r,children:"Расписание"}),s.jsx(a,{...e,tone:n,size:r,href:"#"+n+r,iconAfter:"arrow-right",underlined:!0,children:"Расписание"})]})},n+r)))})},y=["Playground","Variants"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Ссылка',
  args: {
    id: 'schedule-link'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Размеры и цвета',
  render: args => <Gallery title="Текстовые ссылки">
    {tones.flatMap(([tone, name]) => sizes.map(([size, title]) => <Specimen key={tone + size} label={name + ' · ' + title.toLowerCase()}>
      <div className="wk-button-line" id={tone + size}>
        <Link {...args} {...{
          tone,
          size
        }} href={'#' + tone + size}>Расписание</Link>
        <Link {...args} {...{
          tone,
          size
        }} href={'#' + tone + size} iconAfter="arrow-right" underlined>Расписание</Link>
      </div>
    </Specimen>))}
  </Gallery>
}`,...t.parameters?.docs?.source}}};export{o as Playground,t as Variants,y as __namedExportsOrder,j as default};
