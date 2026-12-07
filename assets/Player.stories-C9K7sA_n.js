import{j as u}from"./jsx-runtime-u17CrQMm.js";import{r as v}from"./iframe-CKloWGWy.js";import{G as t,S as e}from"./Icon-Bb7LqiP6.js";import{R as c,L as y,F as h,P as j,E as B,a as m,b as f,T as w,c as S,N as D,d as x,e as p,f as C}from"./Feedback-BgGZhNZP.js";import{p as g}from"./data-D4pAwzC1.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-BCf0QNSJ.js";import"./index-CeM3whPJ.js";import"./Sheet-CFOzFfTA.js";import"./use-transform-jGw5HjFG.js";const n=g["body-20"],H={title:"Компоненты/Плеер и обратная связь"},i={name:"Плеер · все части",render:()=>{const[a,l]=v.useState(8);return u.jsxs(u.Fragment,{children:[u.jsxs(t,{title:"Шапка и прогресс",columns:2,children:[u.jsx(e,{label:"Плеер / Шапка",note:"время и остаток, закрыть = пауза",surface:"none",width:393,children:u.jsx("div",{style:{position:"relative",width:"100%",height:110,background:"var(--wk-bg-image)",borderRadius:24,overflow:"hidden"},children:u.jsx(j,{title:"Упражнение 1 из 5",subtitle:"00:42 · осталось ~19 мин",total:5,current:0,value:.4,onClose:()=>{},onMore:()=>{}})})}),u.jsx(e,{label:"Плеер / Прогресс упражнений",note:"сегмент заполняется пружиной",surface:"white",width:360,children:u.jsxs("div",{style:{display:"grid",gap:12,width:320},children:[u.jsx(B,{total:5,current:1,value:.4}),u.jsxs("div",{style:{display:"flex",gap:4},children:[u.jsx(m,{state:"done"}),u.jsx(m,{state:"current",value:.5}),u.jsx(m,{})]})]})})]}),u.jsxs(t,{title:"Счётчики",columns:3,children:[u.jsx(e,{label:"Плеер / Повторы",note:"число прокручивается при −/+",surface:"white",width:360,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(f,{value:a,label:"Один подход · в своём темпе",onMinus:a>1?()=>l(s=>s-1):void 0,onPlus:()=>l(s=>s+1)})})}),u.jsx(e,{label:"Плеер / Таймер",note:"упражнение на время",surface:"white",children:u.jsx(w,{seconds:14,total:20,caption:"из 0:20"})}),u.jsx(e,{label:"Плеер / Таймер",note:"отдых",surface:"white",children:u.jsx(w,{seconds:20,total:20,caption:"отдых"})})]}),u.jsxs(t,{title:"Подсказки и управление",columns:2,children:[u.jsx(e,{label:"Плеер / Подсказка",surface:"white",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(S,{children:n.moves[0].tip})})}),u.jsx(e,{label:"Плеер / Далее",note:"матовая карточка над картинкой",surface:"none",width:361,children:u.jsx("div",{style:{position:"relative",width:"100%",height:120,borderRadius:24,overflow:"hidden",background:`center/cover url(${n.moves[0].poster})`},children:u.jsx(D,{image:n.moves[1].poster,title:n.moves[1].name,dose:n.moves[1].dose})})}),u.jsx(e,{label:"Плеер / Навигация",note:"повторы",surface:"white",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(x,{action:"Готово",onPrev:()=>{},onNext:()=>{}})})}),u.jsx(e,{label:"Плеер / Навигация",note:"таймер идёт",surface:"white",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(x,{action:"Пауза",variant:"dark",onPrev:()=>{},onNext:()=>{}})})})]}),u.jsxs(t,{title:"Медиа",columns:4,children:[u.jsx(e,{label:"Готово",note:"фигура «дышит»",surface:"none",width:240,children:u.jsx(p,{image:n.moves[0].poster})}),u.jsx(e,{label:"Загрузка",surface:"none",width:240,children:u.jsx(p,{state:"loading"})}),u.jsx(e,{label:"Ошибка",surface:"none",width:240,children:u.jsx(p,{state:"error",onRetry:()=>{}})}),u.jsx(e,{label:"Плеер / Лист · скелетон",surface:"white",width:240,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(C,{})})})]})]})}},r={name:"Результат и обратная связь",render:()=>{const[a,l]=v.useState("ok"),[s,b]=v.useState(["Темп","Боль или дискомфорт"]),E=[{value:20,label:"минут"},{value:"5/5",label:"упражнений"},{value:"1 из 2",label:"за неделю"}];return u.jsxs(u.Fragment,{children:[u.jsxs(t,{title:"Результат",columns:3,children:[u.jsx(e,{label:"Результат / Карточка",note:"выполнено",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(c,{status:"done",date:"Чт, 3 декабря",plan:"Занятие на всё тело",metrics:E,note:"Тренировка отмечена в календаре."})})}),u.jsx(e,{label:"Результат / Карточка",note:"частично",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(c,{status:"partial",date:"Чт, 3 декабря",plan:"Занятие на всё тело",metrics:[{value:"2/5",label:"упражнений"},{value:"40%",label:"комплекса"},{value:"0 из 2",label:"за неделю"}],note:"В календаре отмечено частичное выполнение."})})}),u.jsx(e,{label:"Результат / Карточка",note:"без выполнения",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(c,{status:"none",date:"Чт, 3 декабря",plan:"Занятие на всё тело",completed:0,total:5,note:"Можно вернуться к плану и попробовать позже."})})})]}),u.jsxs(t,{title:"Обратная связь",columns:3,children:[u.jsx(e,{label:"Обратная связь / Нагрузка",surface:"white",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(y,{value:a,onChange:l})})}),u.jsx(e,{label:"Карточка · вопрос",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(h,{})})}),u.jsx(e,{label:"Карточка · что было тяжело",note:"2.8.1",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(h,{state:"details",load:"hard",reasons:s,onReason:d=>b(o=>o.includes(d)?o.filter(F=>F!==d):[...o,d])})})}),u.jsx(e,{label:"Карточка · учтено",note:"2.8.2",surface:"none",width:361,children:u.jsx("div",{style:{width:"100%"},children:u.jsx(h,{state:"thanks",load:"hard"})})})]})]})}},$=["Player","Feedback"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Плеер · все части',
  render: () => {
    const [reps, setReps] = useState(8);
    return <>
      <Gallery title="Шапка и прогресс" columns={2}>
        <Specimen label="Плеер / Шапка" note="время и остаток, закрыть = пауза" surface="none" width={393}>
          <div style={{
            position: 'relative',
            width: '100%',
            height: 110,
            background: 'var(--wk-bg-image)',
            borderRadius: 24,
            overflow: 'hidden'
          }}>
            <PlayerHeader title="Упражнение 1 из 5" subtitle="00:42 · осталось ~19 мин" total={5} current={0} value={0.4} onClose={() => {}} onMore={() => {}} />
          </div>
        </Specimen>
        <Specimen label="Плеер / Прогресс упражнений" note="сегмент заполняется пружиной" surface="white" width={360}>
          <div style={{
            display: 'grid',
            gap: 12,
            width: 320
          }}><ExerciseProgress total={5} current={1} value={0.4} />
            <div style={{
              display: 'flex',
              gap: 4
            }}><ProgressSegment state="done" /><ProgressSegment state="current" value={0.5} /><ProgressSegment /></div></div>
        </Specimen>
      </Gallery>
      <Gallery title="Счётчики" columns={3}>
        <Specimen label="Плеер / Повторы" note="число прокручивается при −/+" surface="white" width={360}>
          <div style={{
            width: '100%'
          }}><RepsCounter value={reps} label="Один подход · в своём темпе" onMinus={reps > 1 ? () => setReps(r => r - 1) : undefined} onPlus={() => setReps(r => r + 1)} /></div>
        </Specimen>
        <Specimen label="Плеер / Таймер" note="упражнение на время" surface="white"><TimerRing seconds={14} total={20} caption="из 0:20" /></Specimen>
        <Specimen label="Плеер / Таймер" note="отдых" surface="white"><TimerRing seconds={20} total={20} caption="отдых" /></Specimen>
      </Gallery>
      <Gallery title="Подсказки и управление" columns={2}>
        <Specimen label="Плеер / Подсказка" surface="white" width={361}><div style={{
            width: '100%'
          }}><TipRow>{body.moves[0].tip}</TipRow></div></Specimen>
        <Specimen label="Плеер / Далее" note="матовая карточка над картинкой" surface="none" width={361}>
          <div style={{
            position: 'relative',
            width: '100%',
            height: 120,
            borderRadius: 24,
            overflow: 'hidden',
            background: \`center/cover url(\${body.moves[0].poster})\`
          }}>
            <NextCard image={body.moves[1].poster} title={body.moves[1].name} dose={body.moves[1].dose} />
          </div>
        </Specimen>
        <Specimen label="Плеер / Навигация" note="повторы" surface="white" width={361}><div style={{
            width: '100%'
          }}><PlayerNav action="Готово" onPrev={() => {}} onNext={() => {}} /></div></Specimen>
        <Specimen label="Плеер / Навигация" note="таймер идёт" surface="white" width={361}><div style={{
            width: '100%'
          }}><PlayerNav action="Пауза" variant="dark" onPrev={() => {}} onNext={() => {}} /></div></Specimen>
      </Gallery>
      <Gallery title="Медиа" columns={4}>
        <Specimen label="Готово" note="фигура «дышит»" surface="none" width={240}><PlayerMedia image={body.moves[0].poster} /></Specimen>
        <Specimen label="Загрузка" surface="none" width={240}><PlayerMedia state="loading" /></Specimen>
        <Specimen label="Ошибка" surface="none" width={240}><PlayerMedia state="error" onRetry={() => {}} /></Specimen>
        <Specimen label="Плеер / Лист · скелетон" surface="white" width={240}><div style={{
            width: '100%'
          }}><PlayerSkeleton /></div></Specimen>
      </Gallery>
    </>;
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Результат и обратная связь',
  render: () => {
    const [load, setLoad] = useState('ok');
    const [reasons, setReasons] = useState(['Темп', 'Боль или дискомфорт']);
    const metrics = [{
      value: 20,
      label: 'минут'
    }, {
      value: '5/5',
      label: 'упражнений'
    }, {
      value: '1 из 2',
      label: 'за неделю'
    }];
    return <>
      <Gallery title="Результат" columns={3}>
        <Specimen label="Результат / Карточка" note="выполнено" surface="none" width={361}><div style={{
            width: '100%'
          }}>
          <ResultCard status="done" date="Чт, 3 декабря" plan="Занятие на всё тело" metrics={metrics} note="Тренировка отмечена в календаре." /></div></Specimen>
        <Specimen label="Результат / Карточка" note="частично" surface="none" width={361}><div style={{
            width: '100%'
          }}>
          <ResultCard status="partial" date="Чт, 3 декабря" plan="Занятие на всё тело" metrics={[{
              value: '2/5',
              label: 'упражнений'
            }, {
              value: '40%',
              label: 'комплекса'
            }, {
              value: '0 из 2',
              label: 'за неделю'
            }]} note="В календаре отмечено частичное выполнение." /></div></Specimen>
        <Specimen label="Результат / Карточка" note="без выполнения" surface="none" width={361}><div style={{
            width: '100%'
          }}>
          <ResultCard status="none" date="Чт, 3 декабря" plan="Занятие на всё тело" completed={0} total={5} note="Можно вернуться к плану и попробовать позже." /></div></Specimen>
      </Gallery>
      <Gallery title="Обратная связь" columns={3}>
        <Specimen label="Обратная связь / Нагрузка" surface="white" width={361}><div style={{
            width: '100%'
          }}><LoadChoice value={load} onChange={setLoad} /></div></Specimen>
        <Specimen label="Карточка · вопрос" surface="none" width={361}><div style={{
            width: '100%'
          }}><FeedbackCard /></div></Specimen>
        <Specimen label="Карточка · что было тяжело" note="2.8.1" surface="none" width={361}><div style={{
            width: '100%'
          }}><FeedbackCard state="details" load="hard" reasons={reasons} onReason={r => setReasons(rs => rs.includes(r) ? rs.filter(x => x !== r) : [...rs, r])} /></div></Specimen>
        <Specimen label="Карточка · учтено" note="2.8.2" surface="none" width={361}><div style={{
            width: '100%'
          }}><FeedbackCard state="thanks" load="hard" /></div></Specimen>
      </Gallery>
    </>;
  }
}`,...r.parameters?.docs?.source}}};export{r as Feedback,i as Player,$ as __namedExportsOrder,H as default};
