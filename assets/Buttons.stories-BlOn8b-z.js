import{j as u}from"./jsx-runtime-u17CrQMm.js";import{s as f,i as g,G as p,S as o}from"./Icon-CqTX79uC.js";import{B as d,I as a,P as E}from"./Button-Bnz3ZC8l.js";import"./iframe-C0cq-Tgw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CXHAiFMv.js";const B=[["primary","Основная"],["secondary","Серая"],["tertiary","Текстовая"],["outline","Контурная"],["destructive","Опасное действие"],["contrast","Контрастная"],["pill-grey","Pill Grey"],["pill-outline","Pill Outline"],["floating-primary","Плавающая синяя"],["floating-light","Плавающая светлая"],["dark","Плавающая тёмная"]],h=[["large","Большая",20],["medium","Средняя",18],["small","Маленькая",16]],y=[[44,20],[40,18],[32,16]],x={control:"select",options:["",...g]},m=e=>({docs:{description:{story:"[Открыть компоненты в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),C={title:"Компоненты/Кнопки",component:d,args:{children:"Продолжить",variant:"primary",size:"large"},argTypes:{variant:{control:"select",options:B.map(([e])=>e)},size:{control:"inline-radio",options:h.map(([e])=>e)},corner:{control:"inline-radio",options:["pill","rounded"]},icon:x,iconAfter:x}},t={name:"Кнопка",decorators:[f],parameters:m("236-12682")};function b({corner:e}){return u.jsx(p,{title:e==="rounded"?"Скруглённые прямоугольники":"Капсулы",columns:2,children:B.map(([n,s])=>u.jsx(o,{label:s,width:450,children:u.jsxs("div",{className:"wk-button-matrix","data-text-only":n==="tertiary"||void 0,children:[["Размер","Обычная","Недоступная",...n==="tertiary"?[]:["Загрузка"]].map(r=>u.jsx("small",{children:r},r)),h.flatMap(([r,j,A])=>[u.jsxs("small",{children:[j,e==="rounded"&&u.jsxs(u.Fragment,{children:[u.jsx("br",{}),A," px"]})]},r),u.jsx(d,{size:r,variant:n,corner:e,children:"Далее"},r+"-default"),u.jsx(d,{size:r,variant:n,corner:e,disabled:!0,children:"Далее"},r+"-disabled"),...n==="tertiary"?[]:[u.jsx(d,{size:r,variant:n,corner:e,loading:!0,children:"Далее"},r+"-loading")]])]})},n))})}const l={name:"Все варианты",parameters:m("236-12682"),render:()=>u.jsx(b,{corner:"pill"})},i={name:"Скруглённые кнопки",parameters:m("1211-840"),render:()=>u.jsx(b,{corner:"rounded"})},c={name:"Кнопки-иконки",parameters:m("1205-811"),render:()=>u.jsxs(u.Fragment,{children:[u.jsx(p,{title:"Скруглённые квадраты",children:[["secondary","Обычная"],["outline","С контуром"],["surface","С тенью"]].flatMap(([e,n])=>y.map(([s,r])=>u.jsx(o,{label:n+" · "+s+" px",note:"Скругление "+r+" px",children:u.jsxs("div",{className:"wk-button-line",children:[u.jsx(a,{icon:"more",label:"Действия",size:s,variant:e,corner:"rounded"}),u.jsx(a,{icon:"more",label:"Действия недоступны",size:s,variant:e,corner:"rounded",disabled:!0}),u.jsx(a,{icon:"more",label:"Загрузка действий",size:s,variant:e,corner:"rounded",loading:!0})]})},e+s)))}),u.jsxs(p,{title:"Круглые и плавающие",children:[u.jsx(o,{label:"Круглая",children:u.jsx(a,{icon:"close",label:"Закрыть"})}),u.jsx(o,{label:"На поверхности",children:u.jsx(a,{icon:"close",label:"Закрыть",variant:"surface"})}),u.jsx(o,{label:"Светлое стекло",surface:"photo",children:u.jsx(a,{icon:"share",label:"Поделиться",variant:"frost"})}),u.jsx(o,{label:"Тёмное стекло",surface:"photo",children:u.jsx(a,{icon:"share",label:"Поделиться",variant:"dark-glass"})}),u.jsx(o,{label:"Без фона",children:u.jsx(a,{icon:"chevron-right",label:"Далее",variant:"plain"})}),u.jsx(o,{label:"Пилюля со стрелкой",surface:"photo",width:340,children:u.jsx(E,{children:"Открыть комплекс"})})]})]})},P=["Playground","AllStates","Rounded","IconButtons"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка',
  decorators: [surfaceDecorator],
  parameters: source('236-12682')
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: source('236-12682'),
  render: () => <ButtonMatrix corner="pill" />
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Скруглённые кнопки',
  parameters: source('1211-840'),
  render: () => <ButtonMatrix corner="rounded" />
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Кнопки-иконки',
  parameters: source('1205-811'),
  render: () => <>
    <Gallery title="Скруглённые квадраты">
      {[['secondary', 'Обычная'], ['outline', 'С контуром'], ['surface', 'С тенью']].flatMap(([variant, label]) => squareSizes.map(([size, radius]) => <Specimen key={variant + size} label={label + ' · ' + size + ' px'} note={'Скругление ' + radius + ' px'}>
          <div className="wk-button-line">
            <IconButton icon="more" label="Действия" {...{
            size,
            variant
          }} corner="rounded" />
            <IconButton icon="more" label="Действия недоступны" {...{
            size,
            variant
          }} corner="rounded" disabled />
            <IconButton icon="more" label="Загрузка действий" {...{
            size,
            variant
          }} corner="rounded" loading />
          </div>
        </Specimen>))}
    </Gallery>
    <Gallery title="Круглые и плавающие">
      <Specimen label="Круглая"><IconButton icon="close" label="Закрыть" /></Specimen>
      <Specimen label="На поверхности"><IconButton icon="close" label="Закрыть" variant="surface" /></Specimen>
      <Specimen label="Светлое стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="frost" /></Specimen>
      <Specimen label="Тёмное стекло" surface="photo"><IconButton icon="share" label="Поделиться" variant="dark-glass" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="chevron-right" label="Далее" variant="plain" /></Specimen>
      <Specimen label="Пилюля со стрелкой" surface="photo" width={340}><PillAction>Открыть комплекс</PillAction></Specimen>
    </Gallery>
  </>
}`,...c.parameters?.docs?.source}}};export{l as AllStates,c as IconButtons,t as Playground,i as Rounded,P as __namedExportsOrder,C as default};
