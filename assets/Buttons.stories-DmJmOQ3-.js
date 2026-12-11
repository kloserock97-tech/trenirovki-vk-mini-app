import{j as u}from"./jsx-runtime-u17CrQMm.js";import{i as g,s as D,G as b,S as s}from"./Icon-CIxHZegw.js";import{I as a,B as x}from"./Button-BYkjdTT0.js";import"./iframe-Da_uP8JK.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";const B={primary:"Основная",secondary:"Серая",tertiary:"Текстовая",destructive:"Для отмены",dark:"Тёмная"},f={large:"Большая",medium:"Средняя",small:"Маленькая",compact:"Компактная"},h={pill:{primary:{large:!0,medium:!1},secondary:{large:!1,medium:!1,small:!1,compact:!0},tertiary:{large:!1,medium:!1,small:!1,compact:!1},destructive:{large:!1},dark:{large:!0}},rounded:{primary:{large:!1,medium:!1},secondary:{medium:!1}}},d=Object.entries(h).flatMap(([e,r])=>Object.entries(r).flatMap(([l,n])=>Object.keys(n).map(o=>({key:[l,o,e].join("-"),label:[B[l],f[o],e==="pill"?"капсула":"скруглённая"].join(" · "),variant:l,size:o,corner:e})))),j={control:"select",options:["",...g]},p=e=>({docs:{description:{story:"[Открыть компоненты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),I={title:"Компоненты/Кнопки"},t={name:"Кнопка",decorators:[D],parameters:p("236-12682"),args:{children:"Продолжить",preset:"primary-large-pill",icon:"",iconAfter:""},argTypes:{preset:{name:"Вариант",options:d.map(({key:e})=>e),mapping:Object.fromEntries(d.map(({key:e,variant:r,size:l,corner:n})=>[e,{variant:r,size:l,corner:n}])),control:{type:"select",labels:Object.fromEntries(d.map(({key:e,label:r})=>[e,r]))}},icon:j,iconAfter:j},render:({preset:e,...r})=>u.jsx(x,{...r,...e})};function y({corner:e}){return u.jsx(b,{title:e==="rounded"?"Скруглённые кнопки":"Кнопки-капсулы",columns:2,children:Object.entries(h[e]).map(([r,l])=>u.jsx(s,{label:B[r],width:420,children:u.jsxs("div",{className:"wk-button-matrix",children:[u.jsx("small",{children:"Размер"}),u.jsx("small",{children:"Обычная"}),u.jsx("small",{children:"Недоступная"}),Object.entries(l).flatMap(([n,o])=>[u.jsx("small",{children:f[n]},n),u.jsx(x,{size:n,variant:r,corner:e,children:"Далее"},n+"-default"),o?u.jsx(x,{size:n,variant:r,corner:e,disabled:!0,children:"Далее"},n+"-disabled"):u.jsx("span",{"aria-label":"В приложении нет такого состояния",children:"—"},n+"-none")])]})},r))})}const c={name:"Кнопки-капсулы",parameters:p("236-12682"),render:()=>u.jsx(y,{corner:"pill"})},i={name:"Скруглённые кнопки",parameters:p("236-12682"),render:()=>u.jsx(y,{corner:"rounded"})},m={name:"Кнопки-иконки",parameters:p("1205-811"),render:()=>u.jsxs(u.Fragment,{children:[u.jsxs(b,{title:"Скруглённые квадраты",children:[u.jsx(s,{label:"Управление занятием · 40 px",children:u.jsx(a,{icon:"more",size:40,corner:"rounded",label:"Управлять занятием"})}),u.jsx(s,{label:"Закрыть шторку · 44 px",children:u.jsx(a,{icon:"close",corner:"rounded",label:"Закрыть"})})]}),u.jsxs(b,{title:"Круглые и плавающие",children:[u.jsx(s,{label:"Меню занятия",children:u.jsx(a,{icon:"more",label:"Управлять занятием"})}),u.jsx(s,{label:"На поверхности",children:u.jsx(a,{icon:"close",label:"Свернуть календарь",variant:"surface"})}),u.jsx(s,{label:"Светлое стекло",surface:"photo",children:u.jsx(a,{icon:"share",label:"Поделиться",variant:"frost"})}),u.jsx(s,{label:"Без фона",children:u.jsx(a,{icon:"profile",label:"Профиль",variant:"plain"})}),u.jsx(s,{label:"Навигация плеера · 52 px",children:u.jsxs("div",{className:"wk-button-line",children:[u.jsx(a,{icon:"arrow-left",label:"Предыдущее упражнение",size:52,disabled:!0}),u.jsx(a,{icon:"arrow-right",label:"Следующее упражнение",size:52})]})})]})]})},O=["Playground","AllStates","Rounded","IconButtons"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка',
  decorators: [surfaceDecorator],
  parameters: source('236-12682'),
  args: {
    children: 'Продолжить',
    preset: 'primary-large-pill',
    icon: '',
    iconAfter: ''
  },
  argTypes: {
    preset: {
      name: 'Вариант',
      options: presets.map(({
        key
      }) => key),
      mapping: Object.fromEntries(presets.map(({
        key,
        variant,
        size,
        corner
      }) => [key, {
        variant,
        size,
        corner
      }])),
      control: {
        type: 'select',
        labels: Object.fromEntries(presets.map(({
          key,
          label
        }) => [key, label]))
      }
    },
    icon: iconOptions,
    iconAfter: iconOptions
  },
  render: ({
    preset,
    ...args
  }) => <Button {...args} {...preset} />
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки-капсулы',
  parameters: source('236-12682'),
  render: () => <ButtonMatrix corner="pill" />
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Скруглённые кнопки',
  parameters: source('236-12682'),
  render: () => <ButtonMatrix corner="rounded" />
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки-иконки',
  parameters: source('1205-811'),
  render: () => <>
    <Gallery title="Скруглённые квадраты">
      <Specimen label="Управление занятием · 40 px"><IconButton icon="more" size={40} corner="rounded" label="Управлять занятием" /></Specimen>
      <Specimen label="Закрыть шторку · 44 px"><IconButton icon="close" corner="rounded" label="Закрыть" /></Specimen>
    </Gallery>
    <Gallery title="Круглые и плавающие">
      <Specimen label="Меню занятия"><IconButton icon="more" label="Управлять занятием" /></Specimen>
      <Specimen label="На поверхности"><IconButton icon="close" label="Свернуть календарь" variant="surface" /></Specimen>
      <Specimen label="Светлое стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="frost" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="profile" label="Профиль" variant="plain" /></Specimen>
      <Specimen label="Навигация плеера · 52 px">
        <div className="wk-button-line">
          <IconButton icon="arrow-left" label="Предыдущее упражнение" size={52} disabled />
          <IconButton icon="arrow-right" label="Следующее упражнение" size={52} />
        </div>
      </Specimen>
    </Gallery>
  </>
}`,...m.parameters?.docs?.source}}};export{c as AllStates,m as IconButtons,t as Playground,i as Rounded,O as __namedExportsOrder,I as default};
