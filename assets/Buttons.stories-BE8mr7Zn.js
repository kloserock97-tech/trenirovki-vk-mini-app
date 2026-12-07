import{j as u}from"./jsx-runtime-u17CrQMm.js";import{G as l,S as e}from"./Icon-xVD9aPXw.js";import{B as n,I as a,P as o}from"./Button-C9ToT-Aa.js";import{F as r}from"./Cards-PM7bVcGx.js";import"./iframe-D6ed7AKI.js";import"./preload-helper-PPVm8Dsz.js";import"./calendar-C0_g4wGt.js";import"./use-transform-Cv6ub20r.js";const E={title:"Компоненты/Кнопки",component:n,args:{children:"Составить расписание",variant:"primary",size:"large"},argTypes:{variant:{control:"inline-radio",options:["primary","secondary","tertiary","dark","glass","destructive"]},size:{control:"inline-radio",options:["large","medium","small"]}}},t={name:"Кнопка"},i={name:"Все варианты",render:()=>u.jsxs(u.Fragment,{children:[u.jsxs(l,{title:"Кнопка",description:"Основная — синяя, вторичная — серая с синим текстом, третичная — синий текст без подчёркивания.",children:[u.jsx(e,{label:"Основная",note:"variant=primary",children:u.jsx(n,{children:"Составить расписание"})}),u.jsx(e,{label:"Вторичная",note:"variant=secondary",children:u.jsx(n,{variant:"secondary",children:"Перенести"})}),u.jsx(e,{label:"Третичная",note:"variant=tertiary",children:u.jsx(n,{variant:"tertiary",children:"Начать разовое занятие"})}),u.jsx(e,{label:"Тёмная",note:"variant=dark",children:u.jsx(n,{variant:"dark",children:"Готово"})}),u.jsx(e,{label:"На фото",note:"variant=glass",surface:"photo",children:u.jsx(n,{variant:"glass",children:"Поделиться"})}),u.jsx(e,{label:"Опасное действие",note:"variant=destructive",children:u.jsx(n,{variant:"destructive",children:"Отменить занятие"})}),u.jsx(e,{label:"Недоступна",note:"disabled",children:u.jsx(n,{disabled:!0,children:"Сохранить расписание"})}),u.jsx(e,{label:"Загрузка",note:"loading",children:u.jsx(n,{loading:!0,children:"Сохраняем"})}),u.jsx(e,{label:"С иконкой",note:"icon=plus",children:u.jsx(n,{variant:"secondary",icon:"plus",children:"Добавить занятие"})}),u.jsx(e,{label:"Размер L / M / S",children:u.jsxs("div",{style:{display:"grid",gap:8,justifyItems:"center"},children:[u.jsx(n,{children:"Large"}),u.jsx(n,{size:"medium",children:"Medium"}),u.jsx(n,{size:"small",children:"Small"})]})})]}),u.jsxs(l,{title:"Иконочные кнопки",children:[u.jsx(e,{label:"Вторичная",children:u.jsx(a,{icon:"close",label:"Закрыть"})}),u.jsx(e,{label:"На поверхности",surface:"screen",children:u.jsx(a,{icon:"close",label:"Закрыть",variant:"surface"})}),u.jsx(e,{label:"На фото",surface:"photo",children:u.jsx(a,{icon:"share",label:"Поделиться",variant:"glass"})}),u.jsx(e,{label:"Без фона",children:u.jsx(a,{icon:"chevron-right",label:"Далее",variant:"plain"})})]}),u.jsxs(l,{title:"Действие на фото и плавающая кнопка",children:[u.jsx(e,{label:"Пилюля с переходом",surface:"photo",width:340,children:u.jsx(o,{children:"Открыть комплекс"})}),u.jsx(e,{label:"Плавающая · основная",children:u.jsx(r,{children:"Начать"})}),u.jsx(e,{label:"Плавающая · тёмная",children:u.jsx(r,{variant:"dark",icon:"pause",children:"Пауза"})}),u.jsx(e,{label:"Плавающая · светлая",surface:"photo",children:u.jsx(r,{variant:"light",icon:"calendar",children:"Календарь"})})]})]})},x=["Playground","AllStates"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка'
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Все варианты',
  render: () => <>
    <Gallery title="Кнопка" description="Основная — синяя, вторичная — серая с синим текстом, третичная — синий текст без подчёркивания.">
      <Specimen label="Основная" note="variant=primary"><Button>Составить расписание</Button></Specimen>
      <Specimen label="Вторичная" note="variant=secondary"><Button variant="secondary">Перенести</Button></Specimen>
      <Specimen label="Третичная" note="variant=tertiary"><Button variant="tertiary">Начать разовое занятие</Button></Specimen>
      <Specimen label="Тёмная" note="variant=dark"><Button variant="dark">Готово</Button></Specimen>
      <Specimen label="На фото" note="variant=glass" surface="photo"><Button variant="glass">Поделиться</Button></Specimen>
      <Specimen label="Опасное действие" note="variant=destructive"><Button variant="destructive">Отменить занятие</Button></Specimen>
      <Specimen label="Недоступна" note="disabled"><Button disabled>Сохранить расписание</Button></Specimen>
      <Specimen label="Загрузка" note="loading"><Button loading>Сохраняем</Button></Specimen>
      <Specimen label="С иконкой" note="icon=plus"><Button variant="secondary" icon="plus">Добавить занятие</Button></Specimen>
      <Specimen label="Размер L / M / S"><div style={{
          display: 'grid',
          gap: 8,
          justifyItems: 'center'
        }}><Button>Large</Button><Button size="medium">Medium</Button><Button size="small">Small</Button></div></Specimen>
    </Gallery>
    <Gallery title="Иконочные кнопки">
      <Specimen label="Вторичная"><IconButton icon="close" label="Закрыть" /></Specimen>
      <Specimen label="На поверхности" surface="screen"><IconButton icon="close" label="Закрыть" variant="surface" /></Specimen>
      <Specimen label="На фото" surface="photo"><IconButton icon="share" label="Поделиться" variant="glass" /></Specimen>
      <Specimen label="Без фона"><IconButton icon="chevron-right" label="Далее" variant="plain" /></Specimen>
    </Gallery>
    <Gallery title="Действие на фото и плавающая кнопка">
      <Specimen label="Пилюля с переходом" surface="photo" width={340}><PillAction>Открыть комплекс</PillAction></Specimen>
      <Specimen label="Плавающая · основная"><FloatingButton>Начать</FloatingButton></Specimen>
      <Specimen label="Плавающая · тёмная"><FloatingButton variant="dark" icon="pause">Пауза</FloatingButton></Specimen>
      <Specimen label="Плавающая · светлая" surface="photo"><FloatingButton variant="light" icon="calendar">Календарь</FloatingButton></Specimen>
    </Gallery>
  </>
}`,...i.parameters?.docs?.source}}};export{i as AllStates,t as Playground,x as __namedExportsOrder,E as default};
