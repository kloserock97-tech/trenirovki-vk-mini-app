import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as x}from"./iframe-D4hhKknN.js";import{k as pa,o as He,L as Ts,M as Ls,r as vu,j as ha,q as fa,v as ya,w as wu,i as ju,x as ga,y as as,z as Is,A as Eu,C as xa,D as Sa,E as Du,F as Ws,g as us,G as ka,H as Re,e as bu,f as Ce,m as J,h as K,s as ge,B as q,I as xe,b as Cu,u as Bu,J as Os}from"./Button-BE6d0HQO.js";/* empty css            */import{I as Wn,p as Fu}from"./Icon-DjECck-c.js";import{W as Nu,d as Ru,M as _u,c as Pu,C as Au,a as Mu}from"./Calendar-CGoB8pdu.js";import{c as T,n as ie,x as va,a as Ys,y as le,o as Qe,s as te,N as ds,q as Vs,p as Tu,f as qs,r as ae,z as Hs,A as Us,B as zs,G as Lu,C as wa,L as Me,i as Iu,g as Wu,E as Ou,R as ja,b as Yu,t as On,H as Vu,I as Ks,w as Yn,d as ms,J as qu,D as Ea,W as Hu,e as Uu,P as zu,v as Ku,k as $u,S as ps}from"./Cards-BqXiwSMi.js";import{g as Pn,e as $s,P as Gu,N as Xu,f as Ju,T as Gs,c as Qu,b as Zu,d as er,R as tr,F as nr}from"./Feedback-Bf6P5cMy.js";import{b as sr,c as ar,d as ur,M as rr,e as ir,L as or,f as lr,g as cr,S as be,w as Xs,h as hs,R as dr,i as rs}from"./Account-pqxvGzBe.js";import{g as mr,h as Da,i as ss,j as pr,S as Se,c as Ee,E as ke,C as is,k as hr,W as fr,a as yr,b as Je,O as ba,e as gr,D as Js,A as Qs,l as xr}from"./Sheet-D97ozvje.js";import{A as ye}from"./index-mP9bFkb8.js";import{p as O,s as Vn,a as Le,f as Ca,c as Sr}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";const kr=e=>!e.isLayoutDirty&&e.willUpdate(!1);function Zs(){const e=new Set,n=new WeakMap,s=()=>e.forEach(kr);return{add:a=>{e.add(a),n.set(a,a.addEventListener("willUpdate",s))},remove:a=>{e.delete(a);const u=n.get(a);u&&(u(),n.delete(a)),s()},dirty:s}}const vr=x.createContext(null);function wr(){const e=x.useRef(!1);return pa(()=>(e.current=!0,()=>{e.current=!1}),[]),e}function jr(){const e=wr(),[n,s]=x.useState(0),a=x.useCallback(()=>{e.current&&s(n+1)},[n]);return[x.useCallback(()=>He.postRender(a),[a]),n]}const Ba=e=>e===!0,Er=e=>Ba(e===!0)||e==="id",Dr=({children:e,id:n,inherit:s=!0})=>{const a=x.useContext(Ts),u=x.useContext(vr),[r,l]=jr(),c=x.useRef(null),d=a.id||u;c.current===null&&(Er(s)&&d&&(n=n?d+"-"+n:d),c.current={id:n,group:Ba(s)&&a.group||Zs()});const y=x.useMemo(()=>({...c.current,forceRender:r}),[l]);return t.jsx(Ts.Provider,{value:y,children:e})};function br({children:e,...n}){const s=x.useContext(Ls);n={...s,...n},n.transition=vu(n.transition,s.transition),n.isStatic=ha(()=>n.isStatic);const a=x.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations,n.isValidProp]);return t.jsx(Ls.Provider,{value:a,children:e})}const Cr=50,ea=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),ta=()=>({time:0,x:ea(),y:ea()}),qn={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},na=new WeakMap;function Br(e,n){const s=e===document.scrollingElement,a=s&&document.body||e;let u=na.get(a);u||na.set(a,u=getComputedStyle(a));const{writingMode:r,flexDirection:l}=u,c=n==="x"!==/^[vs]/.test(r);return(c?u.direction==="rtl"!=(r==="sideways-lr"):r.endsWith("rl"))!==(!s&&u.display.includes("flex")&&(c!==(l[0]==="c")?l:u.flexWrap).endsWith("reverse"))}function Fr(e,n,s,a){const u=s[n],{length:r,position:l}=qn[n],c=u.current,d=s.time,y=e[`scroll${l}`];u.current=Br(e,n)?-y||0:y,u.containerLength=e[`client${r}`],u.targetLength=e[`scroll${r}`],u.scrollLength=u.targetLength-u.containerLength,u.offset.length=0,u.offset[0]=0,u.offset[1]=u.scrollLength,u.progress=fa(0,1,ya(0,u.scrollLength,u.current));const m=a-d;u.velocity=m>Cr?0:wu(u.current-c,m)}function Nr(e,n,s){for(const a in qn)Fr(e,a,n,s);n.time=s}const os={start:0,center:.5,end:1};function sa(e,n,s=0){let a=0;if(e in os&&(e=os[e]),typeof e=="string"){const u=parseFloat(e);e.endsWith("px")?a=u:e.endsWith("%")?e=u/100:e.endsWith("vw")?a=u/100*document.documentElement.clientWidth:e.endsWith("vh")?a=u/100*document.documentElement.clientHeight:e=u}return typeof e=="number"&&(a=n*e),s+a}const Rr=[0,0];function Rn(e,n,s,a){let u=Array.isArray(e)?e:Rr,r=0,l=0;return typeof e=="number"?u=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?u=e.split(" "):u=[e,os[e]?e:"0"]),r=sa(u[0],s,a),l=sa(u[1],n),r-l}const Fa={All:[[0,0],[1,1]]};function _r(e,n){const s=e.length-1;if(s<1)return 0;const a=e[0]>e[s],u=c=>e[a?s-c:c];if(e[0]===e[1]&&n<u(0))return a?1:0;let r=0;for(;r<s-1&&n>=u(r+1);)r++;const l=(r+ya(u(r),u(r+1),n))/s;return a?1-l:l}function Pr(e,{offset:n=Fa.All}){for(const s in qn){const a=e[s];a.offset.length=0;for(let u=0;u<n.length;u++)a.offset[u]=Rn(n[u],a.containerLength,a.targetLength,a.targetOffset);a.progress=fa(0,1,_r(a.offset,a.current))}}function Ar(e,n){const s={x:0,y:0};let a=e;for(;a&&a!==n;)if(ju(a))s.x+=a.offsetLeft,s.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const u=a.getBoundingClientRect();a=a.parentElement;const r=a.getBoundingClientRect();s.x+=u.left-r.left,s.y+=u.top-r.top}else if(a instanceof SVGGraphicsElement){const{x:u,y:r}=a.getBBox();s.x+=u,s.y+=r;let l=null,c=a.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=a.parentNode;a=l}else break;return s}function Mr(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function Tr(e,n,s,a={}){const{target:u}=a,r=u||a.offset;return{measure:l=>{if(r){s.time=l.time;for(const c in qn){const d=c,{offset:y}=s[d];Object.assign(s[d],l[d]),s[d].offset=y}if(u&&u!==e){const c=Ar(u,e),d=Mr(u);s.x.targetOffset=c.x,s.y.targetOffset=c.y,s.x.targetLength=d.width,s.y.targetLength=d.height}Pr(s,a)}},notify:l=>n(r?s:l)}}const _e=new WeakMap,aa=new WeakMap,it=new WeakMap,ot=new WeakMap,ua=e=>e===document.scrollingElement?window:e;function Na(e,{container:n=document.scrollingElement,trackContentSize:s=!1,...a}={}){if(!n)return ga;let u=it.get(n);u||(u=new Set,it.set(n,u));const r=ta(),l=Tr(n,e,r,a);if(u.add(l),!_e.has(n)){const d=ta(),y=()=>{Nr(n,d,Eu.timestamp);for(const f of u)f.measure(d);He.preUpdate(m)},m=()=>{for(const f of u)f.notify(d)},o=()=>He.read(y);_e.set(n,o);const g=ua(n);window.addEventListener("resize",o),n!==document.documentElement&&aa.set(n,as(n,o)),g.addEventListener("scroll",o),o()}if(s&&!ot.has(n)){const d=_e.get(n),y={width:n.scrollWidth,height:n.scrollHeight},m=()=>{const g=n.scrollWidth,f=n.scrollHeight;(y.width!==g||y.height!==f)&&(d(),y.width=g,y.height=f)},o=He.read(m,!0);ot.set(n,o)}const c=_e.get(n);return He.read(c,!1,!0),()=>{Is(c);const d=it.get(n);if(!d||(d.delete(l),d.size))return;it.delete(n);const y=_e.get(n);_e.delete(n),y&&(ua(n).removeEventListener("scroll",y),aa.get(n)?.(),window.removeEventListener("resize",y));const m=ot.get(n);m&&(Is(m),ot.delete(n))}}function Lr(e){return typeof window>"u"?!1:e?xa():Sa()}const ra=new Map;function Ir({container:e,target:n,axis:s}){let a=ra.get(e);a||(a=new Map,ra.set(e,a));const u=n??"self";let r=a.get(u);return r||(r={},a.set(u,r)),r[s]||(r[s]=n?new ViewTimeline({subject:n,axis:s}):new ScrollTimeline({source:e,axis:s}))}const Wr=e=>{if(/v/u.test(e))return[];const n=Rn(e,0,0,0);return[Rn(e,0,1,0)-n,n-Rn(e,1,0,0),n]},ia=([e,n,s])=>!s&&(n===0||n===1)&&`${n?"entry":"exit"}-crossing ${e*100}%`;function Ra(e=Fa.All){if(e.length!==2)return;const[n,s]=e.map(Wr),a=[ia(n),ia(s)],u=s[0]-n[0],r=n[1]-s[1];if(a[0]&&a[1]&&(u||r))return{points:a,a:u,b:r,cover:!n[0]&&u===1&&r===1}}function Or(e,n){const{target:s,container:a,axis:u}=n,r=s&&Ra(n.offset),l=Lr(s)&&(s?!!r:!n.offset),c=new Map,d=new Set;let y,m=!1;const o=(f,C)=>{const[j,h]=r.points;C.effect.updateTiming({direction:m?f==="normal"?"reverse":"alternate-reverse":f}),Object.assign(C,{rangeStart:m?h:j,rangeEnd:m?j:h}),C.play()},g=[e.attachTimeline({get timeline(){return l?Ir(n):void 0},onAttach:r&&(f=>{const C=f.effect.getTiming().direction;c.set(f,C),o(C,f)}),observe:f=>(f.pause(),d.add(f),y||(y=Na(C=>{d.forEach(j=>{j.time=j.iterationDuration*C[u].progress})},n)),()=>d.delete(f))})];if(l&&r){const{a:f,b:C}=r,j=u==="y"?"clientHeight":"clientWidth",h=()=>{m!==(m=f*s[j]+C*a[j]<0)&&c.forEach(o)};h(),f*C<0&&g.push(as(h),as([s,a],h))}return()=>{g.forEach(f=>f()),y?.()}}function _a(e,{axis:n="y",source:s,container:a=document.scrollingElement,...u}={}){if(!a)return ga;const r={axis:n,container:s||a,...u};if(typeof e=="function"){const l=Du(e);return Ws(Na(c=>l(c[n].progress,c),r))}return Ws(Or(e,r))}const Yr=()=>({scrollX:Re(0),scrollY:Re(0),scrollXProgress:Re(0),scrollYProgress:Re(0),scrollXLength:Re(0),scrollYLength:Re(0)}),Ae=e=>e?!e.current:!1;function oa(e,n,s,a){return{factory:u=>{let r;const l=()=>{if(Ae(s)||Ae(a)){us.read(l);return}r=_a(u,{...n,axis:e,container:s?.current||void 0,target:a?.current||void 0})};return us.read(l),()=>{ka(l),r?.()}},times:[0,1],keyframes:[0,1],ease:u=>u,duration:1}}function Vr(e,n){return typeof window>"u"?!1:e?xa()&&!!Ra(n):Sa()&&!n}function qr({container:e,target:n,...s}={}){const a=ha(Yr);Vr(n,s.offset)&&(a.scrollXProgress.accelerate=oa("x",s,e,n),a.scrollYProgress.accelerate=oa("y",s,e,n));const u=x.useRef(null),r=x.useRef(!1),l=x.useCallback(()=>(u.current=_a((c,{x:d,y})=>{a.scrollX.set(d.current),a.scrollXProgress.set(d.progress),a.scrollXLength.set(d.scrollLength),a.scrollY.set(y.current),a.scrollYProgress.set(y.progress),a.scrollYLength.set(y.scrollLength)},{...s,container:e?.current||void 0,target:n?.current||void 0}),()=>{u.current?.()}),[e,n,JSON.stringify(s.offset)]);return pa(()=>{if(r.current=!1,Ae(e)||Ae(n)){r.current=!0;return}else return l()},[l]),x.useEffect(()=>{if(!r.current)return;let c;const d=()=>{const y=Ae(e),m=Ae(n);!y&&!m&&(c=l())};return us.read(d),()=>{ka(d),c?.()}},[l]),a}const Hr=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,Ur=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,la=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,zr=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,ca=84,Kr=76,An=150,$r=1100,Gr=e=>An*(1-Math.exp(-e/(An*1.15)));function Pa({progress:e,phase:n}){const s=Da(),a=n==="refreshing",u=Ce(e,d=>Math.max(.02,d)),r=Ce(e,d=>d*200-90),l=Ce(e,[0,.25,.6],[0,.5,1]),c=Ce(e,[0,1],[.55,1]);return t.jsxs("div",{className:"wk-ptr",role:"status",children:[t.jsx(J.span,{className:"wk-ptr__ring","data-phase":n,style:{opacity:a?1:l,scale:a?1:c},children:t.jsx(J.span,{className:"wk-ptr__pop",initial:n==="armed"?{scale:1}:!1,animate:{scale:n==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:a?t.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:s?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):t.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:r},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx(J.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:u}})]},"pull")},n==="armed"?"armed":"rest")}),t.jsx(ye,{children:a&&t.jsx(J.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Aa({onRefresh:e,className:n="",children:s}){const a=x.useRef(null),u=x.useRef(null),r=bu(0),l=Ce(r,[0,ca],[0,1],{clamp:!0}),[c,d]=x.useState("idle"),y=x.useRef({phase:"idle"}),m=x.useRef(e);return m.current=e,x.useEffect(()=>{const o=a.current,g={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let f=!0;const C=S=>{y.current.phase!==S&&(y.current.phase=S,d(S))},j=(S,F)=>{g.moved=!1,y.current.phase!=="refreshing"&&Object.assign(g,{active:!0,pulling:!1,x:S,startY:F,lastY:F,startedAtTop:o.scrollTop<=1})},h=(S,F,Y)=>{if(!g.active)return;const U=S-g.x,R=F-g.startY,H=F-g.lastY;if(g.lastY=F,!g.pulling){if(Math.abs(U)>5&&Math.abs(U)>Math.abs(R)){g.active=!1;return}if(o.scrollTop>1){g.startedAtTop=!1;return}const W=r.get();if(!Y.cancelable||Math.abs(R)<4||W<=.5&&(H<=0||R<0))return;r.stop(),g.position=-An*1.15*Math.log1p(-W/An),g.pulling=!0,g.startedAtTop&&(g.position+=R-H)}Y.cancelable&&Y.preventDefault(),g.moved=!0;const Z=Math.max(0,u.current.offsetHeight-o.clientHeight);g.position=Math.max(-Z,g.position+H),o.scrollTop=Math.max(0,-g.position);const ne=Gr(Math.max(0,g.position));r.set(ne),ne>=ca?(y.current.phase!=="armed"&&K.press(),C("armed")):C(ne>0?"pulling":"idle")},p=async(S=!1)=>{if(g.active&&(g.active=!1,!!g.pulling)){if(g.pulling=!1,S||y.current.phase!=="armed"){C("idle"),r.get()>0&&ss(r,0,ge);return}C("refreshing"),ss(r,Kr,ge),await Promise.allSettled([Promise.resolve().then(()=>m.current?.()),new Promise(F=>setTimeout(F,$r))]),f&&(C("idle"),ss(r,0,{...ge,delay:.05}))}},B=()=>p(!0),v=()=>p(),b=S=>{S.touches.length===1?j(S.touches[0].clientX,S.touches[0].clientY):B()},D=S=>{S.touches.length===1&&h(S.touches[0].clientX,S.touches[0].clientY,S)},w=S=>{S.pointerType==="mouse"&&S.button===0&&j(S.clientX,S.clientY)},E=S=>{S.pointerType==="mouse"&&h(S.clientX,S.clientY,S)},M=S=>{S.pointerType==="mouse"&&p()},N=S=>{g.moved&&S.detail!==0&&(S.stopPropagation(),S.preventDefault(),g.moved=!1)};return o.addEventListener("touchstart",b,{passive:!0}),o.addEventListener("touchmove",D,{passive:!1}),o.addEventListener("touchend",v),o.addEventListener("touchcancel",B),o.addEventListener("pointerdown",w),window.addEventListener("pointermove",E),window.addEventListener("pointerup",M),window.addEventListener("blur",B),window.addEventListener("pointercancel",B),o.addEventListener("click",N,!0),()=>{f=!1,r.stop(),window.removeEventListener("blur",B),window.removeEventListener("pointercancel",B),o.removeEventListener("touchstart",b),o.removeEventListener("touchmove",D),o.removeEventListener("touchend",v),o.removeEventListener("touchcancel",B),o.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",M),o.removeEventListener("click",N,!0)}},[r]),mr(a,u),t.jsxs(J.div,{layoutScroll:!0,ref:a,className:"wk-ptr-scroll "+n,"data-phase":c,children:[t.jsx(Pa,{progress:l,phase:c}),t.jsx(J.div,{ref:u,className:"wk-ptr-content",style:{y:r},children:s})]})}Pa.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Aa.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function Ma(e){const n=O[e.key];if(!n||e.completed.length>=n.moves.length)return null;const s=Vn(n)[e.step],a=s?.move.seconds,u=e.phase==="work"&&a&&(e.timedStarted||e.left!=null&&e.left<a)&&!e.completed.includes(s.move.id);return!e.completed.length&&!e.completedSides?.length&&!u?null:{step:e.step,phase:e.phase,left:e.left,reps:e.reps,elapsed:e.elapsed,completed:e.completed,completedSides:e.completedSides,timedStarted:e.timedStarted}}function De(e){const n=O[e?.key];if(!n||e.completed>=e.total||!e.checkpoint&&e.completed<=0)return null;const s=e.checkpoint,a=s?.completed??n.moves.slice(0,e.completed).map(o=>o.id),u=Vn(n),r=s?.completedSides??[],l=(o,g)=>!a.includes(o.move.id)&&!r.includes(g),c=u[s?.step],d=s?.phase==="work"&&c&&l(c,s.step),y=s?.phase==="rest"?u.findIndex((o,g)=>g>s.step&&l(o,g)):-1,m=d?s.step:y>=0?y:u.findIndex(l);return m<0?null:{step:m,left:d?s.left:null,reps:d?s.reps:null,elapsed:s?.elapsed??0,completed:a,completedSides:r,timedStarted:!!(d&&s.timedStarted)}}function fs(e,n,s,a=[]){return e.findIndex((u,r)=>r>s&&!n.includes(u.move.id)&&!a.includes(r))}const ls="wk-state-v1",Pe={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],cancelledSessions:{},scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],welcomed:!1},Be=20,Hn=["body-20","balance-15","body-10","balance-10"].map(e=>O[e]),Xr={"body-20":Ur,"body-10":zr,"balance-15":la,"balance-10":la},Jr={profile:cr,limits:lr,"edit-limit":or,measurements:ir,"edit-measurements":rr,reminders:ur,"reminder-settings":ar};function Qr(e,n){const[s,a]=x.useState(()=>{if(e)return{...Pe,...e};if(!n)return Pe;try{const u=JSON.parse(localStorage.getItem(ls));return u?va({...Pe,welcomed:!0,...u}):{...Pe,scheduleCapacityVersion:1}}catch{return Pe}});return x.useEffect(()=>{if(n)try{localStorage.setItem(ls,JSON.stringify(s))}catch{}},[s,n]),[s,a]}function da(e){const n=e.dose.match(/^(\d+)\s*×\s*(\d+)/);if(n)return{value:Number(n[2]),label:e.label??(n[1]==="1"?"Один подход":n[1]+" подхода")+" · в своём темпе"};const s=e.dose.match(/^(\d+)\s*раз/);return{value:s?Number(s[1]):0,label:e.label??"В своём темпе"}}const Zr=e=>e.length?e.slice().sort().map(n=>Yn[n]).join(", "):"Дни не выбраны",Ta=e=>{const n=e.slice().sort().map(s=>ms[s]);return n.length>1?n.slice(0,-1).join(", ")+" и "+n.at(-1):n[0]??""},$=e=>e.getDate()+" "+Ku[e.getMonth()],re=e=>Yn[le(e)]+", "+$(e),ei=e=>e+" "+Le(e,"тренировка","тренировки","тренировок")+" в неделю";function ti(e,n){const s=Math.round((T(ie(e))-T(ie(n)))/864e5);return s===0?"Сегодня":s===1?"Завтра":s===-1?"Вчера":null}const ys=(e,n)=>{const s=ti(e,n);return s?s+" · "+$u[le(e)]+", "+$(e):re(e)},_n=(e,n)=>Math.round((Vs(e)-Vs(n))/(7*864e5));function La({today:e,initialState:n,initialScreen:s="home",initialSheet:a=null,initialRun:u,initialSelected:r=null,persist:l=!0,wide:c=!1,insets:d,mediaState:y,initialView:m=null,initialFilter:o=null,initialPlanNotice:g=null,showWelcome:f=!1}){const[C,j]=x.useState(()=>new Date);x.useEffect(()=>{if(e)return;const i=()=>j(P=>{const L=new Date;return ie(L)===ie(P)?P:L}),k=setInterval(i,6e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(k),document.removeEventListener("visibilitychange",i)}},[e]);const h=x.useMemo(()=>e?typeof e=="string"?T(e):e:C,[e,C]),p=ie(h),B=l&&!n,[v,b]=Qr(n,B),D=x.useCallback(async()=>{if(B)try{const i=JSON.parse(localStorage.getItem(ls));i&&b(va({...Pe,...i}))}catch{}j(new Date)},[B,b]),[w,E]=x.useState(()=>s==="welcome"||f&&!v.welcomed?["welcome"]:s==="saved"?["home","explore","saved"]:s==="home"||s==="month"?["home"]:["home",s]),[M,N]=x.useState(0),S=w.at(-1),F=Jr[S],[Y,U]=x.useState(s==="month"),[R,H]=x.useState(g);x.useEffect(()=>{(S!=="home"||Y)&&H(null)},[S,Y]);const[Z,ne]=r?.split("-").map(Number)??[h.getFullYear(),h.getMonth()+1],[W,de]=x.useState(a),me=x.useRef(a==="move");function z(i){i==="move"&&W!=="move"&&(me.current=W==="manage"),de(i)}const[V,ee]=x.useState(null),[pe,Fe]=x.useState(()=>r??(s==="month"?p:null)),[Ne,Oe]=x.useState(()=>r?_n(T(r),h):0),[Kn,ue]=x.useState(0),[$n,I]=x.useState(()=>(Z-h.getFullYear())*12+ne-1-h.getMonth()),[se,Ye]=x.useState(0),[js,tt]=x.useState(null),[Gn,Ve]=x.useState(null);x.useEffect(()=>{if(!Gn)return;const i=setTimeout(()=>Ve(null),5e3);return()=>clearTimeout(i)},[Gn]);const[Ua,Xn]=x.useState(null),[za,Ka]=x.useState(o),[$a,Ga]=x.useState("short"),[Xa,Es]=x.useState(m),[qe,nt]=x.useState(null),[st,at]=x.useState(()=>u?{step:0,phase:"work",elapsed:0,completed:[],completedSides:[],paused:!1,...u}:null),ut=x.useRef(null),Ja=x.useRef(null),Jn=x.useCallback(i=>{N(1),E(k=>[...k,i])},[]),Ds=x.useCallback(()=>{N(-1),E(i=>i.length>1?i.slice(0,-1):i)},[]),Qn=x.useCallback(()=>{N(-1),E(["home"])},[]),oe=x.useCallback((i,k,P)=>ee({id:Date.now(),text:i,action:k,tone:P}),[]);x.useEffect(()=>{if(!V)return;const i=setTimeout(()=>ee(null),V.action?4200:2600);return()=>clearTimeout(i)},[V]);const bs=i=>Fe(i===p?null:i),Cs=O[v.focus+"-"+v.minutes]??O["body-20"],Qa=Ys(v,h,Ne),Bs=Ys(v,h,0),Za=Bs[le(h)].sessions,eu=Array.from({length:14},(i,k)=>Qe(h,k+1)).flatMap(i=>te(v,i,h)).find(i=>i.status==="planned"),Fs=Bs.flatMap(i=>i.sessions),tu=Fs.length,nu=Fs.filter(i=>i.status==="done").length,Ns={};for(const i of["top","bottom"])Number.isFinite(d?.[i])&&(Ns["--wk-safe-"+i]=d[i]+"px");function su(i,k,P,L){Es({key:i,day:k,sessionId:P,forSchedule:L}),z(null),U(!1),Jn("complex")}function au(i){ut.current={...ut.current,planKey:i},N(-1),E(k=>k.slice(0,-2)),z("schedule")}function Rs(i=Cs.key,k=p,P=null,L){const X=k&&k<=p?k:p,ve=te(v,T(X),h),he=k===X&&L?ve.find(fe=>fe.id===L):ve.find(fe=>fe.key===i&&fe.status==="planned")??ve.find(fe=>fe.key===i&&fe.status==="partial");if(!he&&ve.length>=ae){oe("На этот день уже есть 3 занятия");return}const we=P??De(he?.entry),rt={key:i,day:X,sessionId:he?.id??crypto.randomUUID(),step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],completedSides:[],paused:!1,...we};v.limits?(nt(rt),z("start-limits")):_s(rt)}function _s(i){nt(null),at(i),z(null),U(!1),Jn("player")}function uu(i){const k=De(i);k&&Rs(i.key,i.day,k,i.sessionId)}function ru(i,k,P){Es({key:i,day:k,sessionId:P}),N(-1),E(L=>L.at(-2)==="complex"?L.slice(0,-1):[...L.slice(0,-1),"complex"])}function iu(i){const k=O[i.key],P=Ma(i);b(L=>{if(!i.completed.length&&!P)return L;const X=te(L,T(i.day),h).find(we=>we.id===i.sessionId)?.entry,ve=L.history.filter(we=>we!==X),he={day:i.day,key:i.key,sessionId:i.sessionId,completed:i.completed.length,total:k.moves.length,checkpoint:P};return{...L,history:[he,...ve]}}),at({...i,finished:!0,paused:!0}),z(null),N(1),E(["home","result"])}function ou(i=pe??p){const k=T(i);Ve(null),Fe(i),Ye(0),I((k.getFullYear()-h.getFullYear())*12+k.getMonth()-h.getMonth()),S!=="home"&&Qn(),U(!0)}function Ps(){U(!1),tt(null),Ve(null);const i=pe===p?null:pe;Fe(i);const k=i?_n(T(i),h):0;ue(Math.sign(k-Ne)),Oe(k)}function lu(i,k=null){const P=T(i);N(0),E(["home"]),Fe(i),Ve(k?{day:i,from:k.from}:null),Ye(0),I((P.getFullYear()-h.getFullYear())*12+P.getMonth()-h.getMonth()),U(!0)}function Zn(i){const k=_n(T(i),h);ue(Math.sign(k-Ne)),Oe(k),bs(i)}function es(i,k){return te(v,T(i),h).filter(P=>(k?k.includes(P.id):P.status==="planned"||P.status==="missed")&&P.status!=="done")}function cu(i,k="manage"){Xn({day:i.day,ids:[i.id]}),z(k)}function As(i,k){b(P=>({...P,addedSessions:i.addedSessions,hiddenSessions:i.hiddenSessions,cancelledSessions:i.cancelledSessions,reminderUpdates:i.reminderUpdates,history:[...P.history.filter(L=>!k.some(X=>X.entry&&(L===X.entry||L.sessionId===X.id))),...k.flatMap(L=>L.entry?[L.entry]:[])]}))}function du(i,k){const P=v,L=es(i,k?[k]:null)[0];L&&(b(X=>Xs(Lu(Us(X,L),L),"cancelled",i,null,p,L)),z(null),K.warning(),oe("Занятие "+$(T(i))+" отменено",{label:"Вернуть",run:()=>As(P,[L])}))}function mu(i,k){if(!zs(v,i,k,h)){i>=p&&te(v,T(i),h).length>=ae&&oe("На этот день уже есть 3 занятия");return}b(P=>zs(P,i,k,h)??P),K.success(),oe("Занятие возвращено",void 0,"success")}function pu(i,k){const P=v,L=es(i.day,i.ids);if(!L.length||k<p||k===i.day||te(v,T(k),h).length+L.length>ae)return!1;if(b(X=>L.reduce((ve,he)=>{const{id:we,key:rt,oneOff:fe,reminder:ku,entry:ts}=he,ns=Hs(Us(ve,he),k,{id:we,key:rt,oneOff:fe,reminder:ku,movedFrom:i.day});return(ts?.completed||ts?.checkpoint)&&(ns.history=[{...ts,day:k,sessionId:we},...ns.history]),Xs(ns,"moved",i.day,k,p,he)},X)),z(null),tt(null),Zn(k),Y){const X=T(k);I((X.getFullYear()-h.getFullYear())*12+X.getMonth()-h.getMonth())}return K.success(),oe("Перенесли на "+re(T(k)).toLowerCase(),{label:"Вернуть",run:()=>As(P,L)}),!0}function hu(i){i<p||te(v,T(i),h).length>=ae||(Xn({day:i}),z("add"))}function fu(i,k,P){if(i<p||te(v,T(i),h).length>=ae){oe("Для этого дня нельзя добавить занятие");return}const L="one-off:"+crypto.randomUUID();b(X=>te(X,T(i),h).length<ae?Hs(X,i,{id:L,key:k,oneOff:!0,reminder:P}):X),z(null),Zn(i),K.success(),oe("Занятие добавлено на "+$(T(i)))}function yu(i){const k=v.saved.includes(i);b(P=>({...P,saved:k?P.saved.filter(L=>L!==i):[...P.saved,i]})),oe(k?"Комплекс убран":"Комплекс сохранён",k?{label:"Вернуть",run:()=>b(P=>({...P,saved:P.saved.includes(i)?P.saved:[...P.saved,i]}))}:void 0,"success")}const Ms=sr(v,h);function gu(i){b(k=>k.readReminders.includes(i)?k:{...k,readReminders:[...k.readReminders.slice(-59),i]})}function xu(){b(i=>({...i,readReminders:[...new Set([...i.readReminders,...Ms.map(k=>k.id)])].slice(-100)})),oe("Все уведомления прочитаны",void 0,"success")}function Su(){if(W){W==="pause"&&at(k=>({...k,paused:!1})),W==="start-limits"&&nt(null);const i=W==="move"&&me.current?"manage":{"reminder-mode":"schedule","add-plan":"add","add-reminder":"add"}[W];W==="schedule"&&(ut.current=null),z(i??null);return}if(js){tt(null);return}if(Y){Ps();return}if(S==="player"){z("pause");return}if(S==="result"){Qn();return}Ds(),S==="schedule-picker"&&z("schedule")}pr(B,!!(W||Y||S!=="home"&&w.length>1),Su);const Q={state:v,setState:b,today:h,todayKey:p,plan:Cs,week:Qa,todaysSessions:Za,upcoming:eu,weekPlanned:tu,weekDone:nu,go:Jn,back:Ds,home:Qn,sheet:W,setSheet:z,moveParent:me,notify:oe,selected:pe,setSelected:bs,weekOffset:Ne,setWeekOffset:Oe,weekDir:Kn,setWeekDir:ue,monthOffset:$n,setMonthOffset:I,monthDir:se,setMonthDir:Ye,moving:js,setMoving:tt,target:Ua,setTarget:Xn,view:Xa,run:st,setRun:at,startRun:Rs,resumeRun:uu,finishRun:iu,openComplex:su,chooseScheduleComplex:au,returnToComplex:ru,openMonth:ou,closeMonth:Ps,manageSession:cu,selectSessions:es,cancelSession:du,restoreCancelled:mu,moveSessions:pu,openAdd:hu,commitExtra:fu,toggleSaved:yu,showWeekDay:Zn,exploreFilter:za,setExploreFilter:Ka,sort:$a,setSort:Ga,mediaState:y,screen:S,expanded:Y,draft:ut,pickerDraft:Ja,dir:M,refresh:D,reminders:Ms,readReminder:gu,readAllReminders:xu,showCalendarDay:lu,movedHint:Gn,setMovedHint:Ve,planNotice:R,setPlanNotice:H};return t.jsx(br,{reducedMotion:"user",children:t.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:Ns,children:t.jsxs("div",{className:"wk-app__frame",children:[t.jsxs(ye,{initial:!1,custom:M,children:[S==="home"&&t.jsx(ui,{app:Q},"home"),S==="welcome"&&t.jsx(ni,{app:Q},"welcome"),S==="explore"&&t.jsx(xi,{app:Q},"explore"),S==="saved"&&t.jsx(Si,{app:Q},"saved"),S==="schedule-picker"&&t.jsx(Ei,{app:Q},"schedule-picker"),S==="complex"&&t.jsx(mi,{app:Q},"complex"),S==="player"&&st&&t.jsx(pi,{app:Q},"player"),S==="result"&&st&&t.jsx(yi,{app:Q},"result"),F&&t.jsx(F,{app:Q},S)]}),t.jsx(ye,{children:Y&&S==="home"&&t.jsx(ci,{app:Q},"month")}),t.jsxs(ye,{children:[(W==="schedule"||W==="reminder-mode")&&t.jsx(gi,{app:Q},"schedule"),W==="pick"&&t.jsx(ji,{app:Q},"pick"),(W==="manage"||W==="move")&&t.jsx(Di,{app:Q},"manage"),W==="confirm-cancel"&&t.jsx(bi,{app:Q},"confirm-cancel"),(W==="add"||W==="add-reminder"||W==="add-plan")&&t.jsx(wi,{app:Q},"add"),W==="sort"&&t.jsx(ki,{app:Q},"sort"),W==="collection-help"&&t.jsx(Se,{title:"Как выбрать комплекс",onClose:()=>z(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>z(null)}),children:t.jsxs("div",{children:[t.jsxs("p",{children:["10 минут — 3 упражнения.",t.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),t.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),W==="start-limits"&&qe&&t.jsxs(Se,{title:"Учтите ограничения",onClose:()=>{nt(null),z(null)},footer:t.jsx(Ee,{primary:qe.completed.length||qe.completedSides.length||qe.left!=null?"Продолжить тренировку":"Начать тренировку",onPrimary:()=>_s(qe)}),children:[t.jsx(ds,{title:"Ваши ограничения",children:v.limits}),t.jsx("p",{className:"wk-secondary-sm",children:"Учитывайте их при выполнении упражнений. Ненужное упражнение можно пропустить."})]},"start-limits"),W==="pause"&&st&&t.jsx(Ci,{app:Q},"pause"),W?.startsWith?.("technique:")&&t.jsx(Bi,{app:Q,id:W.split(":")[1]},W)]}),t.jsx(ye,{children:V&&t.jsx(si,{toast:V,onClose:()=>ee(null)},V.id)})]})})})}function ni({app:e}){const n=()=>{e.setState(s=>({...s,welcomed:!0})),e.go("home")};return t.jsxs(be,{app:e,className:"wk-screen--welcome",children:[t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[t.jsxs("div",{className:"wk-welcome__intro",children:[t.jsx("h1",{children:"Тренировки дома"}),t.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),t.jsxs("ul",{className:"wk-welcome__benefits",children:[t.jsx("li",{children:"10–20 минут"}),t.jsx("li",{children:"Без инвентаря"}),t.jsx("li",{children:"Дома"})]})]}),t.jsx("img",{className:"wk-welcome__image",src:Hr,alt:""})]}),t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:t.jsx(q,{block:!0,onClick:n,children:"К тренировкам"})})]})}function si({toast:e,onClose:n}){return t.jsxs(J.div,{className:"wk-toast","data-tone":e.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:ge,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(s,a)=>{(a.offset.y>30||a.velocity.y>300)&&n()},children:[e.tone==="success"&&t.jsx("span",{className:"wk-toast__check",children:t.jsx(Wn,{name:"check",size:14})}),t.jsx("span",{children:e.text}),e.action&&t.jsx("button",{type:"button",onClick:()=>{K.tap(),e.action.run(),n()},children:e.action.label})]})}function ai({app:e}){return t.jsxs("div",{className:"wk-topbar",children:[t.jsxs("span",{className:"wk-topbar__side",children:[t.jsx(xe,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>e.go("profile")}),t.jsx(xe,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>e.go("reminders"),"data-unread":e.reminders.some(n=>n.unread)||void 0})]}),t.jsx("h1",{children:"Тренировки"}),t.jsx("span",{className:"wk-topbar__side"})]})}function ui({app:e}){const{state:n,today:s,todayKey:a,week:u,weekOffset:r,setWeekOffset:l,weekDir:c,setWeekDir:d,selected:y,setSelected:m,openMonth:o}=e,{planNotice:g,setPlanNotice:f}=e,C=Da(),j=x.useId(),h=e.expanded||!n.schedule||!g?null:C?"docked":g,p=()=>f(w=>w===h?w==="progress"?"success":"docked":w),B=!!n.schedule?.days?.length,v=!!ii(n,a),b=u.some(w=>w.key===y)?y:u.find(w=>w.today)?.key??u[le(s)].key,D=!!y||r!==0;return t.jsxs(be,{app:e,className:"wk-screen--home",children:[t.jsxs("div",{className:"wk-home__head",children:[t.jsx(ai,{app:e}),t.jsx(Nu,{period:Tu(u.map(w=>w.date)),days:u,selected:b,direction:c,expanded:e.expanded,onSelect:w=>m(w.key),onExpand:()=>o(b),onPage:w=>{d(w),l(r+w);const E=u.find(M=>M.key===b)?.date??Qe(u[0].date,le(s));m(ie(Qe(E,w*7)))},showToday:D,onToday:()=>{d(-Math.sign(r)),l(0),m(a)}})]}),t.jsx(Dr,{id:j,children:t.jsxs("div",{className:"wk-home__main",children:[t.jsx("p",{className:"wk-sr-only",role:"status","aria-atomic":"true",children:h?h==="progress"?"Сохраняем план…":"План составлен":""}),t.jsx(Aa,{className:"wk-home__scroll",onRefresh:e.refresh,children:t.jsxs("div",{className:"wk-screen__content wk-home__content",children:[h==="docked"&&t.jsx(J.div,{className:"wk-home__notice",initial:C?!1:{height:0},animate:{height:"auto"},transition:{duration:.35,ease:[.22,.61,.36,1]},children:t.jsx("div",{className:"wk-home__notice-inner",children:t.jsx(qs,{caption:ei(n.schedule.days.length),layoutId:"plan-saved"})})}),t.jsx(ye,{mode:"popLayout",initial:!1,children:t.jsx(J.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:ge,children:b!==a?t.jsx(li,{app:e,date:T(b),hasPlan:B}):B||v||e.todaysSessions.length>0?t.jsx(oi,{app:e,planSaved:h==="docked"}):t.jsx(ri,{app:e})},b===a?"today":b)})]})}),h&&h!=="docked"&&t.jsx("div",{className:"wk-home__notice-float",children:t.jsx(qs,{phase:h,layoutId:"plan-saved",onPhaseComplete:p})})]})})]})}function ri({app:e}){const{go:n,setSheet:s,openAdd:a,todayKey:u}=e;return t.jsxs(t.Fragment,{children:[t.jsx(zu,{image:Sr.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>s("schedule"),onOneOff:()=>a(u)}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Me,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>n("explore")})})]})}const Te=e=>e+" "+Le(e,"занятие","занятия","занятий"),Ze=(e,n)=>e.startRun(n.key,n.day,null,n.id);function Ia(e,n){const s=T(e.day),a=ie(n)===e.day,u=O[e.key];return e.status==="done"?"Выполнено · "+(a?"сегодня":re(s).toLowerCase()):e.status==="partial"?"Выполнено "+e.entry.completed+" из "+u.moves.length+" · "+(a?"сегодня":$(s)):e.status==="missed"?"Пропущено · "+re(s).toLowerCase():e.movedFrom?"Перенесено · "+re(s).toLowerCase():a&&e.reminder&&e.reminder!=="off"?"Сегодня · "+(Number(e.reminder.split(":")[0])<12?"утром":"вечером")+", в "+e.reminder:e.oneOff&&!a?re(s)+" · разовое":ys(s,n)}function et({app:e,session:n,tone:s,overline:a,action:u,onClick:r,resume:l=!0,resumeVariant:c="secondary"}){const d=O[n.key],y=n.entry,m=l&&De(y),o=n.status==="done"?d.minutes+" мин · "+y.completed+" из "+y.total+" упражнений":d.meta;return t.jsxs("div",{className:"wk-session-progress",children:[t.jsx(ps,{image:d.thumb,overline:a??Ia(n,e.today),title:d.title,caption:o,status:n.status,tone:s,action:u,onClick:r??(()=>e.openComplex(n.key,n.day,n.id))}),m&&t.jsx(ja,{variant:c,onResume:()=>e.resumeRun({...y,sessionId:n.id})})]})}function gs({session:e,onClick:n}){const s=e.status==="missed",a=(s?"Перенести занятие: ":"Управлять занятием: ")+O[e.key].title;return t.jsx(xe,{icon:s?"calendar":"more",label:a,size:44,onClick:n})}function Mn({app:e,profileFirst:n=!1}){const{go:s,state:a,openComplex:u}=e,r=a.history.find(l=>l.completed>=l.total);return t.jsxs("div",{className:"wk-card wk-group",children:[t.jsx(Me,{icon:n?"sort":"grid",title:n?"Подобрать другой комплекс":"Подборки тренировок",caption:n?void 0:"По времени и типу занятия",onClick:()=>s("explore")}),r&&!n&&t.jsx(Me,{icon:"refresh",title:"Повторить последнее занятие",caption:O[r.key].title,onClick:()=>u(r.key)}),t.jsx(Me,{icon:"profile",title:"Профиль и настройки",onClick:()=>s("profile")})]})}const ii=(e,n)=>On(e,n)[0];function Un({app:e,day:n,items:s,compact:a=!1}){const u=n>=e.todayKey&&te(e.state,T(n),e.today).length<ae;return s.map(r=>{const l=O[r.key];return t.jsx(ps,{image:l.thumb,title:l.title,overline:"Отменено",caption:l.meta,action:u&&(a?t.jsx(xe,{icon:"refresh",label:"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,r.sessionId)}):t.jsx(q,{variant:"secondary",size:"small","aria-label":"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,r.sessionId),children:"Вернуть"}))},r.sessionId)})}function Wa({app:e,day:n,item:s,items:a=[s]}){const u=O[s.key],r=T(n);return t.jsxs(Ea,{title:"Расписание",tag:"Отменено",onEdit:()=>e.setSheet("schedule"),editLabel:"Изменить",children:[t.jsx("h3",{className:"wk-title-sm",children:$(r)}),a.length===1?t.jsxs(t.Fragment,{children:[t.jsx(ps,{image:u.thumb,title:u.title,overline:"Отменено · "+re(r).toLowerCase(),caption:u.meta,tone:"muted"}),t.jsx("p",{className:"wk-secondary-sm",children:"Остальные занятия остаются в расписании."}),n>=e.todayKey&&t.jsx(q,{variant:"secondary",block:!0,onClick:()=>e.restoreCancelled(n,s.sessionId),children:"Вернуть занятие"})]}):t.jsx("div",{className:"wk-session-stack",children:t.jsx(Un,{app:e,day:n,items:a})})]})}function Tn({app:e}){return e.upcoming?t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:"Ближайшее занятие"})}),t.jsx(et,{app:e,session:e.upcoming})]}):null}function oi({app:e,planSaved:n}){const{state:s,today:a,todayKey:u,todaysSessions:r,upcoming:l,weekPlanned:c,weekDone:d,setSheet:y,go:m,openAdd:o,manageSession:g}=e,f=r.find(E=>E.status==="planned"),C=f,j=C?null:r.find(E=>De(E.entry)),h=On(s,u),p=r.length<ae&&t.jsx(q,{variant:"secondary",size:"medium",block:!0,icon:"plus",onClick:()=>o(u),children:r.length?"Добавить ещё занятие":"Добавить занятие"}),B=!r.length&&h[0];if(B)return t.jsxs(t.Fragment,{children:[t.jsx(Wa,{app:e,day:u,item:B,items:h}),p,t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:!0})]});const v=f&&O[f.key],b=r.length>1,D=!s.schedule&&f?.oneOff&&!b,w=t.jsx(Hu,{done:d,total:c,kind:v?.focus,caption:b?"Сегодня "+Te(r.length)+" · "+r.reduce((E,M)=>E+O[M.key].minutes,0)+" минут":v?(d?"Следующее":"Первое")+" — сегодня, "+v.minutes+" минут":l?"Следующее — "+ys(T(l.day),a).toLowerCase():"На этой неделе всё"});return t.jsxs(t.Fragment,{children:[!D&&w,t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsxs("h2",{children:[D?"Расписание":"Сегодня",b?" · "+Te(r.length):""]}),t.jsx("button",{type:"button",className:"wk-link",onClick:()=>y("schedule"),children:D?"Изменить":"Изменить план"})]}),D&&t.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),C&&t.jsx(Uu,{image:v.thumb,overline:Ia(C,a),title:v.title,caption:v.meta,onOpen:()=>Ze(e,C),onMore:()=>g(C)}),t.jsxs("div",{className:"wk-session-stack",children:[r.filter(E=>E!==C).map(E=>t.jsx(et,{app:e,session:E,resumeVariant:E===j?"primary":"secondary",action:E.status==="planned"?t.jsx(gs,{session:E,onClick:()=>g(E)}):void 0},E.id)),t.jsx(Un,{app:e,day:u,items:h})]}),!r.length&&t.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),p]}),n&&s.limits!==""&&t.jsx(ds,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>m("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."}),t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:D})]})}function li({app:e,date:n,hasPlan:s}){const{state:a,today:u,todayKey:r,todaysSessions:l,setSheet:c,setTarget:d,manageSession:y,showWeekDay:m,openAdd:o}=e,g=ie(n),f=te(a,n,u),C=g<r,j=l.find(N=>N.status==="planned"),h=f.filter(N=>N.status==="missed"),p=f.filter(N=>N.status==="planned"),B=f.length===1?f[0]:null,v=On(a,g),b=!f.length&&v[0];if(b)return t.jsxs(t.Fragment,{children:[t.jsx(Wa,{app:e,day:g,item:b,items:v}),t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:!0})]});const D=p.length?"Расписание":$(n),w=()=>c("schedule"),E=j&&t.jsx(Me,{icon:"body",title:"Тренировка сегодня",caption:O[j.key].title+" · "+O[j.key].minutes+" мин",onClick:()=>m(r)}),M=()=>{d({day:g,ids:h.map(N=>N.id)}),c("move")};return t.jsxs(t.Fragment,{children:[f.length?t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsx("h2",{children:D}),t.jsx("button",{type:"button",className:"wk-link",onClick:w,children:p.length?"Изменить":"Изменить план"})]}),B?.oneOff&&p.length>0&&t.jsxs("span",{className:"wk-day-card__tag",children:[$(n)," · разовое занятие"]}),t.jsxs("div",{className:"wk-session-stack",children:[f.map(N=>t.jsx(et,{app:e,session:N,resumeVariant:B?"primary":"secondary",action:h.length>1&&N.status==="missed"?t.jsx(q,{size:"compact",variant:"secondary",onClick:()=>Ze(e,N),children:"Сделать"}):N.status==="planned"?t.jsx(gs,{session:N,onClick:()=>y(N)}):void 0},N.id)),t.jsx(Un,{app:e,day:g,items:v})]}),B?.status==="missed"&&t.jsx(q,{block:!0,onClick:()=>Ze(e,B),children:"Сделать сейчас"}),h.length>0&&t.jsx(q,{variant:"secondary",block:!0,onClick:M,children:h.length===1?"Перенести на другой день":h.length===2?"Перенести оба занятия":"Перенести все занятия"}),!C&&f.length<ae&&t.jsx(q,{block:!0,size:"medium",variant:"secondary",onClick:()=>o(g),children:"Добавить ещё занятие"})]}):t.jsxs(Ea,{title:D,onEdit:w,tag:$(n)+" · без тренировки",caption:s?"Обычные дни занятий · "+Ta(a.schedule.days):"Расписание ещё не составлено",children:[!C&&t.jsx(q,{variant:"secondary",block:!0,onClick:()=>o(g),children:"Добавить занятие"}),E&&t.jsxs(t.Fragment,{children:[t.jsx("hr",{className:"wk-divider"}),E]})]}),f.length>0&&E&&t.jsx("div",{className:"wk-card wk-group",children:E}),!f.length&&t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:p.length>0})]})}function ci({app:e}){const{state:n,today:s,todayKey:a,notify:u,selected:r,setSelected:l,monthOffset:c,setMonthOffset:d,monthDir:y,setMonthDir:m,moving:o,setMoving:g,closeMonth:f,manageSession:C,moveSessions:j,selectSessions:h,openAdd:p,movedHint:B,setMovedHint:v}=e,b=x.useRef(null),D=Bu()&&!e.sheet;hr(b,D,f);const w=new Date(s.getFullYear(),s.getMonth()+c,1),E=ie(w).slice(0,7),M=r?.startsWith(E)?r:c===0?a:ie(w),N=Yu(n,s,w.getFullYear(),w.getMonth()),S=T(M),F=te(n,S,s),Y=F[0],U=On(n,M),R=F.length+U.length>1,H=R?null:Y,Z=H&&De(H.entry),ne=H&&(H.status==="planned"&&M===a||H.status==="missed"),W=M>=a&&F.length<ae,de=U.length>0,me=V=>{v(null),m(V),d(c+V);const ee=new Date(w.getFullYear(),w.getMonth()+V,1),pe=new Date(ee.getFullYear(),ee.getMonth()+1,0).getDate();ee.setDate(Math.min(S.getDate(),pe)),l(ie(ee)),o&&g({...o,to:void 0,count:void 0})};function z(V){if(v(null),o){if(V.key<a||V.key===o.day)return K.warning(),u("Выберите другой день"),!1;const ee=h(o.day,o.ids).length;if(V.count+ee>ae)return K.warning(),u("На этот день можно запланировать до трёх занятий"),!1;g({...o,to:V.key,count:V.count})}return l(V.key),!0}return t.jsxs(J.div,{ref:b,role:"dialog","aria-modal":D||void 0,"aria-label":"Календарь на месяц",inert:!D,"aria-hidden":!D||void 0,tabIndex:-1,className:"wk-month-layer",style:{"--wk-month-rows":N.length},"data-moving":!!o||void 0,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[t.jsx("div",{className:"wk-month-layer__backdrop",onClick:f,"aria-hidden":"true"}),t.jsxs(J.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:ge,children:[t.jsx(xe,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:f}),t.jsx(Ru,{surface:!0,onClick:()=>{m(-Math.sign(c)),d(0),o||v(null),z({key:a,count:e.todaysSessions.length})||(g({...o,to:void 0,count:void 0}),l(a))}})]}),t.jsx(ye,{children:o&&t.jsxs(_u,{onCancel:()=>g(null),children:["Выберите новый день для занятия ",$(T(o.day))]},"banner")}),t.jsxs(J.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:ge,children:[t.jsx(Pu,{title:Vu[w.getMonth()]+" "+w.getFullYear(),weeks:N,selected:M,onSelect:z,direction:y,attention:B&&{day:B.day,text:"Перенесли с "+$(T(B.from))+" на "+$(T(B.day))},onPrev:c>-6?()=>me(-1):void 0,onNext:c<12?()=>me(1):void 0}),t.jsx(J.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(V,ee)=>{(ee.offset.y<-50||ee.velocity.y<-400)&&(K.tap(),f())},children:t.jsx(Au,{expanded:!0,onClick:f})})]}),t.jsx(ke,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:o?o.to&&t.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[o.count>0&&t.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",Te(o.count),"."]}),t.jsxs(q,{block:!0,onClick:()=>j(o,o.to),children:["Перенести на ",$(T(o.to))]})]}):t.jsx(Mu,{dayKey:M,variant:Y?.status??"free",dateLabel:re(S)+(M===a?" · сегодня":""),title:de?"Занятие отменено":"Свободный день",caption:de?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",iconActions:R,onStart:ne&&!Z?()=>Ze(e,H):void 0,onResume:Z?()=>e.resumeRun({...H.entry,sessionId:H.id}):void 0,onAdd:W?()=>p(M):void 0,children:(Y||de)&&t.jsxs("div",{className:"wk-session-stack",children:[F.map(V=>t.jsx(et,{app:e,session:V,resume:!1,action:V.status==="planned"||V.status==="missed"||R&&De(V.entry)?t.jsx(di,{app:e,session:V,compact:R}):void 0},V.id)),t.jsx(Un,{app:e,day:M,items:U,compact:!0})]})})})]})}function di({app:e,session:n,compact:s}){const a=s&&De(n.entry),u=s&&(n.status==="missed"||n.status==="planned"&&n.day===e.todayKey),r=n.status==="planned"||n.status==="missed";return a||u||r?t.jsxs("div",{className:"wk-session-actions",children:[(a||u)&&t.jsx(xe,{icon:"play",label:(a?"Продолжить тренировку: ":"Начать тренировку: ")+O[n.key].title,onClick:()=>a?e.resumeRun({...n.entry,sessionId:n.id}):Ze(e,n)}),r&&t.jsx(gs,{session:n,onClick:()=>e.manageSession(n,n.status==="missed"?"move":"manage")})]}):null}function mi({app:e}){const{state:n,today:s,plan:a,back:u,setSheet:r,startRun:l,view:c,toggleSaved:d,notify:y,go:m}=e,o=O[c?.key]??a,g=c?.day?T(c.day):null,f=g&&te(n,g,s).find(D=>D.id===c.sessionId),C=f&&De(f.entry),j=f&&f.day>e.todayKey,h=x.useRef(null),{scrollY:p}=qr({container:h}),B=Ce(p,[0,300],[0,90]),v=Ce(p,[-120,0,300],[1.15,1,1.04]),b=async()=>{try{if(Os.isEmbedded()){await Os.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:o.title,url:location.href});return}}catch{}y("Поделиться можно из приложения ВКонтакте")};return t.jsxs(be,{app:e,className:"wk-screen--complex",onBack:u,children:[t.jsxs(ke,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:h,children:[t.jsx(Wu,{image:o.cover,title:o.title,onBack:u,onShare:b,liked:n.saved.includes(o.key),onLike:()=>d(o.key),overline:c?.forSchedule?"Подбор для расписания":g?ys(g,s):"Разовое занятие",imageStyle:{y:B,scale:v},tags:[{icon:"clock",label:o.minutes+" мин"},{label:o.moves.length+" "+Le(o.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),t.jsxs("section",{className:"wk-complex__sheet",children:[n.limits&&t.jsx(ds,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>m("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),t.jsxs("div",{className:"wk-complex__head",children:[t.jsx("h2",{children:"Упражнения"}),t.jsxs("span",{className:"wk-caption",children:[o.moves.length," · ",o.minutes," мин"]})]}),o.moves.map((D,w)=>t.jsx(Ou,{index:w,image:D.poster,title:D.name,dose:D.dose+" · ~"+D.estimate+" мин",onClick:()=>r("technique:"+D.id)},D.id))]})]}),t.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?t.jsx(q,{block:!0,onClick:()=>e.chooseScheduleComplex(o.key),children:"Выбрать для расписания"}):j?t.jsx(q,{block:!0,onClick:()=>e.manageSession(f),children:"Управлять занятием"}):C?t.jsx(q,{block:!0,onClick:()=>e.resumeRun({...f.entry,sessionId:f.id}),children:"Продолжить тренировку"}):t.jsx(q,{block:!0,onClick:()=>f?.status==="done"?l(o.key):l(o.key,c?.day??void 0,null,c?.sessionId),children:f?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function pi({app:e}){const{run:n,setRun:s,finishRun:a,setSheet:u,sheet:r,mediaState:l,plan:c,returnToComplex:d}=e,[y,m]=x.useState(l),[o,g]=x.useState(null),[f,C]=x.useState(null),j=O[n.key]??c,h=x.useMemo(()=>Vn(j),[j]),p=h[Math.min(n.step,h.length-1)],B=fs(h,n.completed,n.step,n.completedSides),v=h[B],{move:b}=p,D=n.phase==="rest",w=D?v??p:p,E=!!w.move.seconds,M=n.reps??da(b).value,N=n.left??(D?Be:b.seconds??0),S=w.move.poster,F=y??(f===S?"error":o===S?"ready":"loading"),Y=n.paused||!!r||F!=="ready",U=()=>{m(void 0),C(null),g(null)},R=()=>d(j.key,n.day,n.sessionId),H=x.useRef(!1);x.useEffect(()=>{if(Y||n.finished)return;const I=setTimeout(()=>s(se=>hi(se,h)),1e3);return()=>clearTimeout(I)},[n,Y,h,s]),x.useEffect(()=>{n.done&&!n.finished&&a({...n,done:void 0})},[n,a]);const Z=I=>{K.select(),s(se=>fi(se,h,I))},ne=()=>{K.success(),s(I=>Ln(I,h,!0))},W=()=>s(I=>Ln(I,h,!1)),de=()=>{K.tap(),s(I=>({...I,phase:"work",step:B,left:null,reps:null,timedStarted:!1}))},me=I=>I.reduce((se,Ye)=>se+Ye.estimate,0),z=me(j.moves.slice(p.index+(D?1:0)))/me(j.moves),V=Math.max(1,Math.round(Math.min(j.minutes-n.elapsed/60,j.minutes*z))),ee=!v||v.move.id===b.id&&p.index===j.moves.length-1,pe=j.moves.length+" "+Le(j.moves.length,"упражнение","упражнения","упражнений")+" · "+j.minutes+" мин",Fe=Pn(n.elapsed)+" · "+(ee&&!D?"почти готово":"осталось ~"+V+" мин"),Ne=D?v?.index??p.index:p.index,Oe=n.completedSides.filter(I=>h[I]?.move.id===b.id).length,Kn=D?0:E?(Oe+Math.max(0,1-N/b.seconds))/p.sides:.35,ue=v,$n=ue&&ue.move.id===w.move.id?"Затем":"Далее";return t.jsxs(be,{app:e,className:"wk-screen--player"+(F==="ready"?"":" wk-screen--player-unavailable"),children:[(F==="ready"||F==="loading"&&!y)&&t.jsx("div",{className:"wk-player__artwork",hidden:F!=="ready",children:t.jsx($s,{image:S,playing:!Y,alt:w.move.name,onLoad:()=>g(S),onError:()=>C(S)})}),t.jsx(Gu,{title:F!=="ready"?j.title:D?"Отдых":`Упражнение ${p.index+1} из ${j.moves.length}`,subtitle:F!=="ready"?pe:Fe,total:j.moves.length,current:Ne,value:Kn,completed:j.moves.flatMap((I,se)=>n.completed.includes(I.id)?[se]:[]),onClose:F==="ready"?()=>u("pause"):R,onMore:F==="ready"?()=>u("pause"):void 0,closeLabel:F!=="ready"?"Закрыть":void 0}),t.jsxs(ke,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":F==="loading"||void 0,children:[t.jsxs(J.div,{className:"wk-player__stage",drag:F==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{H.current=!0},onDragEnd:(I,se)=>{setTimeout(()=>{H.current=!1},80),Cu(se.offset.x,se.velocity.x,70,500)&&(se.offset.x<0?D?de():v?Z(B):W():(n.step>0||D)&&Z(D?n.step:n.step-1))},onTap:()=>{H.current||F!=="ready"||(K.tap(),u("pause"))},children:[F!=="ready"&&t.jsx($s,{state:F}),D&&t.jsxs(J.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",w.index+1," из ",j.moves.length]}),ue&&!D&&F==="ready"&&t.jsx(Xu,{label:$n,image:ue.move.poster,title:ue.move.id===w.move.id?ue.side:ue.move.name,dose:ue.move.dose})]}),F==="loading"?t.jsx(Ju,{}):F==="error"?t.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[t.jsx("h2",{className:"wk-player__name",children:j.title}),t.jsx("p",{className:"wk-secondary-sm",children:pe})]}):t.jsx("section",{className:"wk-player__sheet",children:t.jsx(ye,{mode:"wait",initial:!1,children:t.jsx(J.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:D?t.jsxs(t.Fragment,{children:[t.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",w.move.dose]}),t.jsx("h2",{className:"wk-player__name",children:w.move.name}),t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Gs,{seconds:N,total:n.restTotal??Be,caption:"отдых"}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",w.move.prep?" "+w.move.prep:""]}),t.jsx(q,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(I=>({...I,left:(I.left??Be)+10,restTotal:(I.restTotal??Be)+10})),children:"10 сек"})]})]})]}):t.jsxs(t.Fragment,{children:[p.side&&t.jsx("span",{className:"wk-caption",children:p.side}),t.jsx("h2",{className:"wk-player__name",children:b.name}),E?t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Gs,{seconds:N,total:b.seconds,caption:"из "+Pn(b.seconds).replace(/^0/,"")}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsx("p",{className:"wk-secondary-sm",children:b.tip}),t.jsx(q,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(I=>({...I,left:(I.left??b.seconds)+10})),children:"10 сек"})]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Qu,{onClick:()=>u("technique:"+b.id),children:b.tip}),t.jsx(Zu,{value:M,unit:"раз",label:da(b).label,onMinus:M>1?()=>s(I=>({...I,reps:M-1})):void 0,onPlus:()=>s(I=>({...I,reps:M+1}))})]})]})},n.step+n.phase)})})]}),F==="error"&&t.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[t.jsx(q,{block:!0,onClick:U,children:"Повторить"}),t.jsx(q,{block:!0,variant:"secondary",onClick:R,children:"Вернуться к комплексу"})]}),F==="ready"&&t.jsx("div",{className:"wk-player__footer",children:t.jsx(er,{action:D?"Начать сейчас":E?n.paused?"Продолжить":"Пауза":ee&&!v?"Завершить":"Готово",variant:!D&&E&&!n.paused?"dark":"primary",onAction:D?de:E?()=>s(I=>({...I,paused:!I.paused})):ne,onPrev:n.step>0||D?()=>Z(D?n.step:n.step-1):void 0,onNext:D?de:v?()=>Z(B):W})})]})}function hi(e,n){const s={...e,elapsed:e.elapsed+1},a=n[e.step];if(e.phase==="rest"){const u=(e.left??Be)-1;return u===3&&K.tap(),u<=0?{...s,phase:"work",step:fs(n,e.completed,e.step,e.completedSides),left:null,reps:null,restTotal:null,timedStarted:!1}:{...s,left:u}}if(a.move.seconds){const u=(e.left??a.move.seconds)-1;return u<=0?(K.success(),Ln(s,n,!0)):{...s,left:u,timedStarted:!0}}return s}function Ln(e,n,s){const a=n[e.step],u=s?[...new Set([...e.completedSides,e.step])]:e.completedSides,l=s&&n.every((m,o)=>m.move.id!==a.move.id||u.includes(o))?[...new Set([...e.completed,a.move.id])]:e.completed,c=fs(n,l,e.step,u),d=n[c],y={...e,completed:l,completedSides:u,timedStarted:!1};return d?d.move.id===a.move.id?{...y,step:c,phase:"work",left:null,reps:null}:{...y,phase:"rest",left:Be,restTotal:Be,reps:null}:{...y,done:!0}}function fi(e,n,s){const a=Math.max(0,Math.min(n.length-1,s));return{...e,step:a,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}}function yi({app:e}){const{state:n,setState:s,home:a,run:u,resumeRun:r,toggleSaved:l,todaysSessions:c,weekDone:d,weekPlanned:y}=e,m=O[u.key],[o,g]=x.useState(null),[f,C]=x.useState([]),[j,h]=x.useState(!1),p=m.moves.length,B=u.completed.length,v=Ma(u),b={day:u.day,key:u.key,sessionId:u.sessionId,completed:B,total:p,checkpoint:v},D=B===p?"done":v?"partial":"none",w=T(u.day),E=d,M=c.find(R=>R.status==="planned"&&R.id!==u.sessionId),N=D==="done"?[{value:m.minutes,label:"минут"},{value:B+"/"+p,label:"упражнений"},{value:E+" из "+(y||1),label:"за неделю"}]:[{value:B+"/"+p,label:"упражнений"},{value:Math.round(B/p*100)+"%",label:"комплекса"},{value:E+" из "+(y||1),label:"за неделю"}],S=o==="hard"&&!j,F=(R=o,H=f)=>{h(!0),K.success(),s(Z=>({...Z,history:Z.history.map(ne=>(u.sessionId?ne.sessionId===u.sessionId:ne.day===u.day&&ne.key===u.key)?{...ne,load:R,reasons:H}:ne)}))},Y=R=>{g(R),R!=="hard"&&setTimeout(()=>F(R,[]),450)},U=t.jsx(q,{block:!0,variant:"tertiary",onClick:()=>l(m.key),children:n.saved.includes(m.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return t.jsxs(be,{app:e,className:"wk-screen--result",onBack:a,children:[t.jsxs("header",{className:"wk-navbar",children:[t.jsx(xe,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:a}),t.jsx("h1",{children:"Результат"}),t.jsx("span",{})]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[t.jsxs("div",{className:"wk-screen__content",children:[t.jsx(ye,{initial:!1,children:!S&&t.jsxs(J.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:ge,children:[t.jsx(tr,{status:D,date:re(w),plan:m.title,metrics:N,completed:B,total:p,note:D==="done"?"Тренировка отмечена в календаре.":D==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),v&&t.jsx(ja,{onResume:()=>r(b)})]},"card")}),!S&&D==="done"&&M&&t.jsxs("section",{className:"wk-card wk-result-next",children:[t.jsx("h2",{children:"Сегодня ещё одно занятие"}),t.jsx(et,{app:e,session:M,tone:"muted",overline:M.reminder&&M.reminder!=="off"?"Сегодня · в "+M.reminder+", можно раньше":"Сегодня"})]}),D!=="none"&&t.jsx(nr,{state:j?"thanks":o==="hard"?"details":"question",load:o,onLoad:Y,reasons:f,onReason:R=>C(H=>H.includes(R)?H.filter(Z=>Z!==R):[...H,R])})]}),!S&&t.jsx("div",{className:"wk-result__incomplete-actions",children:U})]}),(D==="done"||S)&&t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:S?t.jsx(q,{block:!0,onClick:()=>F(),children:"Готово"}):t.jsx(q,{block:!0,onClick:a,children:"К тренировкам"})})]})}function gi({app:e}){const{state:n,setState:s,today:a,sheet:u,setSheet:r,notify:l,draft:c,pickerDraft:d,go:y}=e,m=O[c.current?.planKey??n.schedule?.key]??e.plan,[o,g]=x.useState(c.current?.days??n.schedule?.days??[le(a)]),[f,C]=x.useState(!!(n.schedule||c.current)),j=u==="reminder-mode",h=w=>{C(!0),g(E=>E.includes(w)?E.filter(M=>M!==w):[...E,w])},p=()=>{c.current=null,r(null)},B={days:o.slice().sort(),key:m.key},{conflicts:v}=Ks(n,B,a),b=()=>{!o.length||v.length||(s(w=>{const E=Ks(w,B,a);return E.conflicts.length?w:{...E.next,focus:m.focus,minutes:m.minutes}}),p(),K.success(),n.schedule?l("Расписание сохранено: "+Zr(o)):(e.expanded&&e.closeMonth(),e.screen!=="home"&&e.home(),e.setPlanNotice("progress")))},D=w=>{s(E=>({...E,reminderMode:w})),r("schedule")};return t.jsx(Se,{title:j?"Напоминания":"Расписание",onClose:p,divider:!1,onBack:j?()=>r("schedule"):void 0,footer:!j&&t.jsx(Ee,{primary:n.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:b,disabled:!o.length||v.length>0}),children:j?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Когда напомнить?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления». Настройка «Не напоминать» действует на все занятия."})]}),t.jsx(dr,{detailed:!0,selected:rs(n).id,onSelect:D})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"В какие дни занимаемся?"}),t.jsx("p",{className:"wk-secondary-sm",children:n.schedule?"Сейчас "+n.schedule.days.length+" "+Le(n.schedule.days.length,"день","дня","дней")+" в неделю: "+Ta(n.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),t.jsxs("div",{className:"wk-weekday-block",children:[t.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:Yn.map((w,E)=>t.jsx(fr,{label:w,fullLabel:ms[E],selected:o.includes(E),onToggle:()=>h(E)},w))}),t.jsx(yr,{active:!f&&!j&&o.length===1,column:le(a)}),!o.length&&t.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),v.length>0&&t.jsxs("p",{className:"wk-move-warning",role:"status",children:["Уже есть 3 занятия ",v.map(w=>$(T(w))).join(", "),". Освободите место в календаре или выберите другие дни."]}),t.jsxs("div",{children:[t.jsx(Je,{label:"Комплекс",value:m.title+" · "+m.minutes+" мин",image:m.cover,onClick:()=>{c.current={days:o,planKey:m.key},d.current=null,r(null),y("schedule-picker")}}),t.jsx(Je,{label:"Напоминания",value:rs(n).label,icon:"profile-bell",divider:!1,onClick:()=>r("reminder-mode")})]})]})})}function cs({options:e,selected:n,onSelect:s}){const a=x.useId();return t.jsx("div",{className:"wk-sheet-choices",children:e.map(u=>t.jsx(ba,{name:a,value:u.id,title:u.label??u.title,caption:u.caption,selected:n===u.id,onSelect:()=>{K.select(),s(u.id)},mark:!1},u.id))})}const xs=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(e,n)=>e.minutes-n.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(e,n)=>n.minutes-e.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(e,n)=>e.moves.length-n.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(e,n,s)=>Number(s.includes(n.key))-Number(s.includes(e.key))}];function Oa(e,n=e.sort){const{exploreFilter:s,state:a}=e,u=xs.find(r=>r.id===n).compare;return Hn.filter(r=>s===10?r.minutes<=10:!s||r.focus===s).sort((r,l)=>u(r,l,a.saved)||r.minutes-l.minutes||l.focus.localeCompare(r.focus))}const Ya=e=>e+" "+Le(e,"комплекс","комплекса","комплексов");function xi({app:e}){const{back:n,go:s,setSheet:a,exploreFilter:u,setExploreFilter:r,sort:l,openComplex:c}=e,d=Oa(e),y=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:n,children:[t.jsx(hs,{title:"Подборки тренировок",onBack:n,action:t.jsx(xe,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>s("saved")})}),t.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[t.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>a("sort"),"aria-haspopup":"dialog",children:[t.jsx(Wn,{name:"sort",size:20}),xs.find(m=>m.id===l).label]}),t.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),y.map(([m,o])=>t.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":u===m,onClick:()=>r(m),children:o},m??"all"))]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:Ya(d.length)})}),d.map(m=>t.jsx(wa,{image:m.thumb,title:m.title,caption:m.meta,right:m.focus==="balance",onClick:()=>c(m.key)},m.key))]}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Me,{icon:"info",title:"Как выбрать комплекс",onClick:()=>a("collection-help")})})]})]})}function Si({app:e}){const{state:n,back:s,openComplex:a,toggleSaved:u}=e,r=n.saved.map(l=>O[l]).filter(Boolean);return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:s,children:[t.jsx(hs,{title:"Сохранённые",onBack:s}),t.jsx(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:r.length?t.jsx("section",{className:"wk-section",children:r.map(l=>t.jsx(wa,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>a(l.key),action:t.jsx(xe,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>u(l.key)})},l.key))}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-saved-empty",children:[t.jsx(Wn,{name:"heart",size:32}),t.jsx("h2",{children:"Пока ничего не сохранено"}),t.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),t.jsx(q,{block:!0,variant:"secondary",onClick:s,children:"К подборкам"})]})})]})}function ki({app:e}){const[n,s]=x.useState(e.sort),a=()=>e.setSheet(null);return t.jsxs(Se,{title:"Сортировка",onClose:a,divider:!1,footer:t.jsx(Ee,{primary:"Показать "+Ya(Oa(e,n).length),onPrimary:()=>{e.setSort(n),a()}}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Как показать комплексы?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),t.jsx(cs,{options:xs,selected:n,onSelect:s})]})}const ma=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],vi=e=>e.startsWith("0")?e.slice(1):e;function wi({app:e}){const{state:n,today:s,todayKey:a,selected:u,target:r,sheet:l,setSheet:c,commitExtra:d}=e,y=r?.day??u??a,m=T(y),o=y===a,g=te(n,m,s),f=g[0]&&O[g[0].key],C=o&&!f&&!n.schedule,[j,h]=x.useState(o&&f?.focus==="body"?"balance":e.plan.focus),[p,B]=x.useState(C&&e.plan.minutes===10),[v,b]=x.useState(o&&f?"19:00":"09:00"),D=Hn.find(R=>R.focus===j),w=p?O[j+"-10"]:D,E=l==="add-plan",M=l==="add-reminder",N=rs(n).id==="off",S=o&&f,F=Ca.map(R=>S?{...R,caption:R.id===f.focus?"Повторить ещё раз":R.id==="balance"?"Мягко разгрузит после силового":R.caption}:R);o&&f?.focus==="body"&&F.reverse();const Y=()=>c(null),U=C?"Разовое занятие":o?f?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+$(m);return t.jsx(Se,{title:M?"Напоминание":E?"Подобрать комплекс":U,onClose:Y,onBack:M||E?()=>c("add"):void 0,divider:!1,footer:!M&&t.jsx(Ee,{primary:E?"Выбрать комплекс":C?"Добавить занятие":"Добавить на "+(o?"сегодня":$(m)),disabled:g.length>=ae,onPrimary:()=>E?c("add"):d(y,w.key,v)}),children:M?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Когда напомнить?"})}),t.jsx(cs,{options:ma,selected:v,onSelect:R=>{b(R),c("add")}})]}):C&&!E?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsxs("h3",{children:["Занятие на ",$(m),", ",ms[le(m)]]}),t.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),t.jsxs("div",{children:[t.jsx(Je,{label:"Комплекс",value:w.title+" · "+w.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),t.jsx(Je,{label:"Напоминание",trailing:N?"none":"chevron",value:N?"Выключены в настройках":ma.find(R=>R.id===v).label,icon:"profile-bell",onClick:N?void 0:()=>c("add-reminder"),divider:!1})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:E?"Что хотите потренировать?":o?"Что добавим на сегодня?":"Что потренируем?"}),t.jsx("p",{className:"wk-secondary-sm",children:E?"Все комплексы — дома и без инвентаря":f?"Уже есть: "+g.map(R=>O[R.key].title+" · "+O[R.key].minutes+" мин").join(", "):o?"Разовое занятие на сегодня":"Только "+qu[le(m)]+" — недельный план не изменится"})]}),t.jsx(cs,{options:F,selected:j,onSelect:h}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[t.jsx("button",{type:"button","aria-pressed":p,onClick:()=>{K.select(),B(!0)},children:"10 минут"}),t.jsxs("button",{type:"button","aria-pressed":!p,onClick:()=>{K.select(),B(!1)},children:[D.minutes," минут"]})]}),!E&&t.jsx(Je,{label:"Напоминание",trailing:N?"none":"chevron",value:N?"Выключены в настройках":v==="off"?"Не напоминать":(o?"Сегодня":$(m))+" в "+vi(v),icon:"profile-bell",onClick:N?void 0:()=>c("add-reminder"),divider:!1})]})})}function ji({app:e}){const{state:n,setSheet:s,openComplex:a}=e,[u,r]=x.useState(n.focus),[l,c]=x.useState(n.minutes),d=Hn.find(o=>o.focus===u),y=l===10?10:d.minutes,m=x.useId();return t.jsxs(Se,{title:"Подобрать комплекс",divider:!1,onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Посмотреть комплекс",onPrimary:()=>a(u+"-"+y,null)}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Что хотите потренировать?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),t.jsx("div",{children:[...Ca].reverse().map(o=>t.jsx(ba,{name:m,value:o.id,title:o.title,caption:o.caption,selected:u===o.id,onSelect:()=>{K.select(),r(o.id)}},o.id))}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-chip-row",children:[t.jsx(is,{selected:y===10,onClick:()=>c(10),children:"10 минут"}),t.jsxs(is,{selected:y!==10,onClick:()=>c(d.minutes),children:[d.minutes," минут"]})]})]})}function Ei({app:e}){const{back:n,setSheet:s,openComplex:a,draft:u,pickerDraft:r}=e,[l,c]=x.useState(r.current?.key??u.current?.planKey??e.plan.key),[d,y]=x.useState(r.current?.filter??null),m=O[l],o=!d||m.minutes===d,g=x.useId(),f=()=>{n(),s("schedule")},C=p=>{y(p),r.current={key:l,filter:p}},j=p=>{c(p),r.current={key:p,filter:d}},h=()=>{u.current={...u.current,planKey:l},f()};return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:f,children:[t.jsx(hs,{onBack:f}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[t.jsxs("div",{className:"wk-schedule-picker__intro",children:[t.jsx("h1",{children:"Выберите комплекс"}),t.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),t.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(p=>t.jsx(is,{selected:d===p,onClick:()=>C(p),children:p?p+" мин":"Все"},p??"all"))}),t.jsx("div",{className:"wk-schedule-picker__list",children:Hn.filter(p=>!d||p.minutes===d).map(p=>t.jsx(Iu,{name:g,value:p.key,title:p.title,image:Xr[p.key],minutes:p.minutes,meta:p.meta.split(" · ")[1]+" · "+(p.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:p.key===l,onSelect:()=>j(p.key),onPreview:()=>a(p.key,null,null,!0)},p.key))})]}),t.jsx("div",{className:"wk-sticky-cta",children:t.jsx(q,{block:!0,disabled:!o,onClick:h,children:o?`Выбрать · ${m.minutes} мин`:"Выберите комплекс"})})]})}function Di({app:e}){const{state:n,today:s,todayKey:a,setSheet:u,sheet:r,target:l,setMoving:c,moveSessions:d,selectSessions:y,openMonth:m,expanded:o}=e,g=l?.day??a,f=T(g),C=r==="move",[j,h]=x.useState(null),p=y(g,l?.ids),B=p[0],v=B&&O[B.key],b={day:g,ids:p.map(F=>F.id)},D=p.length>1,w=g<a?s:Qe(f,1),E=Array.from({length:3},(F,Y)=>Qe(w,Y)),M=E.every(F=>_n(F,f)===0),N=j?te(n,T(j),s).length:0,S=()=>u(null);return t.jsxs(Se,{title:C?D?"Перенести занятия":"Перенести занятие":re(f),onClose:S,divider:!1,onBack:C&&e.moveParent.current?()=>{h(null),u("manage")}:void 0,footer:C&&t.jsx(Ee,{primary:j?"Перенести на "+$(T(j)):"Выберите день",disabled:!j||!B,onPrimary:()=>d(b,j)}),children:[v?t.jsx(gr,{image:v.thumb,overline:C?re(f):void 0,title:D?Te(p.length):v.title,caption:D?p.map(F=>O[F.key].title).join(" · "):(B.status==="missed"?"Пропущено · ":"Запланировано · ")+v.minutes+" мин"}):t.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),B&&(C?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"На какой день?"}),t.jsx("p",{className:"wk-secondary-sm",children:M?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),t.jsxs("div",{className:"wk-date-options",children:[E.map(F=>{const Y=ie(F),U=te(n,F,s).length,R=U+p.length>ae;return t.jsx(Js,{weekday:Yn[le(F)],date:F.getDate(),state:R?"busy":j===Y?"selected":"free",note:U?Te(U):void 0,onClick:()=>h(Y)},Y)}),t.jsx(Js,{state:"other",onClick:()=>{S(),c(b),o||m(g)}})]}),N>0&&t.jsxs("p",{className:"wk-move-warning",children:[t.jsx(Wn,{name:"info",size:18}),"На ",$(T(j))," уже запланировано ",Te(N),"."]})]}):t.jsxs("div",{className:"wk-action-list",children:[t.jsx(Qs,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>u("move")}),t.jsx(Qs,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>e.manageSession(B,"confirm-cancel")})]}))]})}function bi({app:e}){const n=e.target?.day??e.todayKey,s=e.selectSessions(n,e.target?.ids)[0],a=()=>e.setSheet(null);return s?t.jsxs(xr,{title:"Отменить занятие "+$(T(n))+"?",onCancel:a,onConfirm:()=>e.cancelSession(n,s.id),children:[re(T(n))," · ",O[s.key].title,". Остальные дни плана останутся."]}):null}function Ci({app:e}){const{run:n,setRun:s,setSheet:a,finishRun:u}=e,r=O[n.key],l=Vn(r),c=l[n.step],d=n.left??c.move.seconds,y=()=>{a(null),s(m=>({...m,paused:!1}))};return t.jsx(Se,{onClose:y,label:"Тренировка на паузе",header:t.jsxs("header",{className:"wk-pause-header",children:[t.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),t.jsx("h2",{children:"Тренировка на паузе"}),t.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",r.moves.length," · прошло ",Pn(n.elapsed),c.move.seconds&&n.phase==="work"?" · таймер остановлен на "+Pn(d).replace(/^0/,""):""]})]}),footer:t.jsxs(ke,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[t.jsx(q,{block:!0,onClick:y,children:"Продолжить"}),t.jsx(q,{block:!0,variant:"secondary",onClick:()=>{a(null),s(m=>({...m,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}))},children:"Начать упражнение заново"}),t.jsx(q,{block:!0,variant:"secondary",onClick:()=>{a(null),s(m=>({...Ln(m,l,!1),paused:!1}))},children:"Пропустить упражнение"}),t.jsx(q,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>u(n),children:"Завершить тренировку"})]})})}function Bi({app:e,id:n}){const{setSheet:s}=e,a=Object.values(O).flatMap(u=>u.moves).find(u=>u.id===n);return t.jsxs(Se,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>s(null)}),children:[t.jsxs("div",{className:"wk-technique__heading",children:[t.jsx("h3",{children:a.name}),t.jsx("p",{className:"wk-secondary-sm",children:a.dose})]}),t.jsx("img",{className:"wk-technique__media",src:a.poster,alt:a.name}),t.jsx("ol",{className:"wk-technique__steps",children:a.steps.map((u,r)=>t.jsx(J.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...ge,delay:.1+r*.05},children:u},u))})]})}La.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},initialPlanNotice:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const G="2026-12-03",_={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},Ss={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},Fi={..._,history:[]},ks={..._,history:[{day:G,key:"body-20",completed:5,total:5},..._.history]},vs={key:"body-20",day:G,sessionId:"schedule:"+G},Ie={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},We={..._,addedSessions:{[G]:[Ie]}},Ni={reminderUpdates:[{id:"streak-example",type:"streak",created:G,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:_.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},ce={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:G,sessionId:vs.sessionId,paused:!1,loading:!1},zn=e=>({...ce,completed:e,finished:!0,paused:!0}),Ui={title:"Сценарии/Мини-приложение",component:La,decorators:[Fu],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:G,persist:!1,insets:{top:47,bottom:34}}},A=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),lt={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:A("225-46")},ct={name:"1.2 · Главная до настройки",args:{initialState:{}}},dt={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Ue={name:"1.4 · Сегодня и завтра",args:{initialState:_},parameters:A("229-362")},mt={name:"1.8 · Виджет «План составлен»",args:{initialState:Fi,initialPlanNotice:"docked"},parameters:A("230-5867")},pt={name:"1.8 · Сохранение плана · отскок",args:{initialState:{},initialSheet:"schedule"},parameters:{fitPhone:!0,docs:{description:{story:"Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета."}}}},ht={name:"1.9 · Месяц",args:{initialState:_,initialScreen:"month"}},ft={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},yt={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:_},parameters:A("230-7038")},ze={name:"2.1 · Комплекс",args:{initialState:_,initialScreen:"complex",initialView:vs},parameters:A("849-15315")},gt={name:"2.11 · Комплекс · прокрутка до упражнений",args:ze.args,parameters:A("849-15430"),play:({canvasElement:e})=>{const n=e.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},Ke={name:"2.2 · Упражнение на повторы",args:{initialState:_,initialScreen:"player",initialRun:ce}},xt={name:"2.3 · Отдых между упражнениями",args:{initialState:_,initialScreen:"player",initialRun:{...ce,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},St={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:1,elapsed:151,completed:["1689"]}},parameters:A("858-15747")},kt={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:2,elapsed:340,completed:["1689","3132"]}},parameters:A("858-15810")},vt={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:A("858-15874")},wt={name:"2.7 · Упражнение на время",args:{initialState:_,initialScreen:"player",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},jt={name:"2.18 · Пауза",args:{initialState:_,initialScreen:"player",initialSheet:"pause",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},Et={name:"2.13 · Тренировка загружается",args:{initialState:_,initialScreen:"player",initialRun:ce,mediaState:"loading"}},Dt={name:"2.12 · Тренировка не загрузилась",args:{initialState:_,initialScreen:"player",initialRun:ce,mediaState:"error"}},bt={name:"2.8 · Результат и оценка",args:{initialState:ks,initialScreen:"result",initialRun:zn(["1689","3132","0659","1373","1407"])}},Ct={name:"2.9 · Занятие выполнено",args:{initialState:ks}},Bt={name:"2.14 · Занятие без выполнения",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:zn([])}},Ft={name:"2.15 · Частично выполнено",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:zn(["1689","3132"])}},Nt={name:"3.2 · Свободный день",args:{initialState:_,initialScreen:"month",initialSelected:"2026-12-07"},parameters:A("846-14190")},Rt={name:"3.13 · Выбран свободный день",args:{initialState:_,initialSelected:"2026-12-05"}},_t={name:"3.11 · Следующая неделя",args:{initialState:_,initialSelected:"2026-12-10"}},Pt={name:"4.1 · Управление занятием",args:{initialState:_,initialSheet:"manage"}},$e={name:"4.2 · Перенос занятия",args:{initialState:_,initialSheet:"move"}},At={name:"6.3 · Техника упражнения",args:{initialState:_,initialScreen:"complex",initialView:vs,initialSheet:"technique:1689"},parameters:{...A("230-7284"),hideStatus:!0}},Mt={name:"Безопасные отступы VK",args:{initialState:_,insets:{top:44,bottom:34}}},Tt={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:"100vh"},children:t.jsx(e,{})})],args:{initialState:_,wide:!0,insets:{top:0,bottom:0}}},Ge={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:_},parameters:A("230-9759")},Lt={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:Ss}},It={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},Wt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Ot={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:Ss}},Yt={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Vt={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},qt={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},Ht={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:Ss}},Xe={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Ni},parameters:A("230-5320")},Ut={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:_},parameters:A("230-5373")},zt={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...We,reminderMode:"off"}}},Kt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},$t={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:_}},Gt={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{..._,moved:{[G]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:G,to:"2026-12-06",created:G}]}}},Xt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{..._,cancelled:[G],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:G,to:null,created:G}]}}},Jt={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},Qt={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:560,maxWidth:360},children:t.jsx(e,{})})],args:{...Ke.args,insets:{top:0,bottom:16}}},Zt={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:_,initialSheet:"add"},parameters:A("997-17653")},en={name:"1.19 · Два занятия сегодня",args:{initialState:We},parameters:A("998-17994")},tn={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:We,initialScreen:"month"},parameters:A("1003-18848")},nn={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...We,history:ks.history},initialScreen:"result",initialRun:zn(["1689","3132","0659","1373","1407"])},parameters:A("998-18257")},sn={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:_,initialSelected:"2026-12-05",initialSheet:"add"},parameters:A("997-17799")},an={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{..._,addedSessions:{"2026-12-05":[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:A("998-18362")},un={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{..._,addedSessions:{"2026-12-10":[Ie]}}},parameters:A("998-18534")},rn={name:"4.6 · Перенос на день с другим занятием",args:$e.args,parameters:A("229-1867"),play:async({canvas:e,userEvent:n})=>{const s=await e.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(s),s.blur()}},on={name:"4.8 · Подтверждение отмены занятия",args:{...Ue.args,initialSheet:"confirm-cancel"},parameters:A("229-2669")},je={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:_},parameters:A("230-8721")},ln={name:"6.15 · Подборки · до 10 минут",args:{...je.args,initialFilter:10},parameters:A("230-9515")},cn={name:"6.16 · Подборки · баланс",args:{...je.args,initialFilter:"balance"},parameters:A("230-9611")},dn={name:"6.18 · Сортировка подборок",args:{...je.args,initialSheet:"sort"},parameters:A("996-17708")},mn={name:"8.5 · Все уведомления прочитаны",args:Xe.args,parameters:A("1002-18873"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Прочитать все"})),await e.findByText("Все уведомления прочитаны")}},pn={name:"9.10 · Расписание из профиля",args:{...Ge.args,initialSheet:"schedule"},parameters:A("999-18599")},hn={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:A("230-8213")},fn={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[G]:[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:A("230-8361")},yn={name:"4.9 · Занятие отменено",args:{initialState:{..._,cancelled:[G]}},parameters:A("230-45")},gn={name:"6.17 · Как выбрать комплекс",args:{...je.args,initialSheet:"collection-help"},parameters:A("230-9707")},xn={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{..._,saved:["body-20","balance-10"]}},parameters:A("230-5182")},Sn={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:A("230-5287")},kn={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{..._,saved:["body-20"]}},parameters:A("230-5251"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Пока ничего не сохранено")}},In={parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:t.jsx(e,{})})]},Va="2026-12-08",Ri={day:Va,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},qa={today:Va,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[Ri]}},vn={name:"2.17 · Месяц · продолжить или добавить",args:qa,parameters:A("859-16672")},wn={...In,name:"2.17 · Месяц · частичное занятие на компактном экране",args:qa},ws={...We,addedSessions:{[G]:[Ie,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},jn={name:"1.20 · Три занятия · статистика над списком",args:{initialState:ws},parameters:A("1040-78")},En={...In,name:"1.20 · Три занятия · прокрутка под календарём",args:{initialScreen:"month",initialState:ws,insets:{top:42,bottom:34}}},Dn={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Составить расписание"})),await n.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByRole("heading",{name:"План готов"}),await n.click(await e.findByRole("button",{name:"Добавить ещё занятие"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},Ha={...ws,history:[{day:G,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},bn={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:Ha},parameters:A("1040-78"),play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-section--sessions .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},Cn={...In,name:"1.20 · Несколько занятий · действия иконками",args:{initialScreen:"month",initialState:Ha,insets:{top:42,bottom:34}},parameters:{...In.parameters,...A("1053-19243")},play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку: Подвижность и баланс",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются иконки")}},Bn={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{..._,limits:"Без прыжков"}},parameters:A("1057-20355"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},Fn={name:"1.3 · Недельный план · дата уже заполнена",args:{initialSheet:"schedule",initialState:{..._,addedSessions:{"2026-12-05":[Ie,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},Nn={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...We,cancelledSessions:{[G]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:A("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},zi=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay"];lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
  name: '1.1 · Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: layout('225-46')
}`,...lt.parameters?.docs?.source}}};ct.parameters={...ct.parameters,docs:{...ct.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...ct.parameters?.docs?.source}}};dt.parameters={...dt.parameters,docs:{...dt.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...dt.parameters?.docs?.source}}};Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...Ue.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Сохранение плана · отскок',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  },
  parameters: {
    fitPhone: true,
    docs: {
      description: {
        story: 'Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета.'
      }
    }
  }
}`,...pt.parameters?.docs?.source}}};ht.parameters={...ht.parameters,docs:{...ht.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...ht.parameters?.docs?.source}}};ft.parameters={...ft.parameters,docs:{...ft.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...ft.parameters?.docs?.source}}};yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...yt.parameters?.docs?.source}}};ze.parameters={...ze.parameters,docs:{...ze.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...ze.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...gt.parameters?.docs?.source}}};Ke.parameters={...Ke.parameters,docs:{...Ke.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Ke.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
  name: '2.3 · Отдых между упражнениями',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: {
      ...run,
      phase: 'rest',
      left: 20,
      restTotal: 20,
      completed: ['1689'],
      elapsed: 118
    }
  }
}`,...xt.parameters?.docs?.source}}};St.parameters={...St.parameters,docs:{...St.parameters?.docs,source:{originalSource:`{
  name: '2.4 · Приседания с опорой руками',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 1,
      elapsed: 151,
      completed: ['1689']
    }
  },
  parameters: layout('858-15747')
}`,...St.parameters?.docs?.source}}};kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
  name: '2.5 · Отжимания от стены',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 2,
      elapsed: 340,
      completed: ['1689', '3132']
    }
  },
  parameters: layout('858-15810')
}`,...kt.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
  name: '2.6 · Подъём на носки',
  args: {
    initialScreen: 'player',
    initialState: withPlan,
    initialRun: {
      ...run,
      step: 3,
      elapsed: 552,
      completed: ['1689', '3132', '0659']
    }
  },
  parameters: layout('858-15874')
}`,...vt.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
  name: '2.7 · Упражнение на время',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: {
      ...run,
      step: 4,
      left: 14,
      elapsed: 1025,
      completed: ['1689', '3132', '0659', '1373']
    }
  }
}`,...wt.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  name: '2.18 · Пауза',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialSheet: 'pause',
    initialRun: {
      ...run,
      step: 4,
      left: 14,
      elapsed: 1025,
      completed: ['1689', '3132', '0659', '1373']
    }
  }
}`,...jt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...Et.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...Dt.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...bt.parameters?.docs?.source}}};Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...Ct.parameters?.docs?.source}}};Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  name: '2.14 · Занятие без выполнения',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 0,
        total: 5
      }]
    },
    initialScreen: 'result',
    initialRun: finished([])
  }
}`,...Bt.parameters?.docs?.source}}};Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  name: '2.15 · Частично выполнено',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 2,
        total: 5
      }]
    },
    initialScreen: 'result',
    initialRun: finished(['1689', '3132'])
  }
}`,...Ft.parameters?.docs?.source}}};Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...Nt.parameters?.docs?.source}}};Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...Rt.parameters?.docs?.source}}};_t.parameters={..._t.parameters,docs:{..._t.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,..._t.parameters?.docs?.source}}};Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...Pt.parameters?.docs?.source}}};$e.parameters={...$e.parameters,docs:{...$e.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...$e.parameters?.docs?.source}}};At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
  name: '6.3 · Техника упражнения',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled,
    initialSheet: 'technique:1689'
  },
  parameters: {
    ...layout('230-7284'),
    hideStatus: true
  }
}`,...At.parameters?.docs?.source}}};Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...Mt.parameters?.docs?.source}}};Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
  name: 'Широкое окно',
  parameters: {
    phone: false
  },
  decorators: [Story => <div style={{
    height: '100vh'
  }}><Story /></div>],
  args: {
    initialState: withPlan,
    wide: true,
    insets: {
      top: 0,
      bottom: 0
    }
  }
}`,...Tt.parameters?.docs?.source}}};Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...Ge.parameters?.docs?.source}}};Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...Lt.parameters?.docs?.source}}};It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...It.parameters?.docs?.source}}};Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...Wt.parameters?.docs?.source}}};Ot.parameters={...Ot.parameters,docs:{...Ot.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...Ot.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Yt.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Vt.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...qt.parameters?.docs?.source}}};Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...Ht.parameters?.docs?.source}}};Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...Xe.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: layout('230-5373')
}`,...Ut.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  }
}`,...zt.parameters?.docs?.source}}};Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...Kt.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...$t.parameters?.docs?.source}}};Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
  name: '4.7 · Напоминание о переносе',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...withPlan,
      moved: {
        [today]: '2026-12-06'
      },
      reminderUpdates: [{
        id: 'move-demo',
        type: 'moved',
        from: today,
        to: '2026-12-06',
        created: today
      }]
    }
  }
}`,...Gt.parameters?.docs?.source}}};Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
  name: '4.11 · Напоминание об отмене',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...withPlan,
      cancelled: [today],
      reminderUpdates: [{
        id: 'cancel-demo',
        type: 'cancelled',
        from: today,
        to: null,
        created: today
      }]
    }
  }
}`,...Xt.parameters?.docs?.source}}};Jt.parameters={...Jt.parameters,docs:{...Jt.parameters?.docs,source:{originalSource:`{
  name: '2.16 · Продолжение частично выполненной тренировки',
  args: {
    initialState: {
      ...withPlan,
      history: [{
        day: today,
        key: 'body-20',
        completed: 2,
        total: 5,
        checkpoint: {
          step: 2,
          phase: 'work',
          left: null,
          reps: 6,
          elapsed: 232,
          completed: ['1689', '3132']
        }
      }]
    }
  }
}`,...Jt.parameters?.docs?.source}}};Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  name: 'Плеер на компактном экране · нижняя граница прокрутки',
  parameters: {
    phone: false
  },
  decorators: [Story => <div style={{
    height: 560,
    maxWidth: 360
  }}><Story /></div>],
  args: {
    ...Player.args,
    insets: {
      top: 0,
      bottom: 16
    }
  }
}`,...Qt.parameters?.docs?.source}}};Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...Zt.parameters?.docs?.source}}};en.parameters={...en.parameters,docs:{...en.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...en.parameters?.docs?.source}}};tn.parameters={...tn.parameters,docs:{...tn.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...tn.parameters?.docs?.source}}};nn.parameters={...nn.parameters,docs:{...nn.parameters?.docs,source:{originalSource:`{
  name: '2.8.3 · Результат и следующее занятие',
  args: {
    initialState: {
      ...doubleToday,
      history: doneToday.history
    },
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  },
  parameters: layout('998-18257')
}`,...nn.parameters?.docs?.source}}};sn.parameters={...sn.parameters,docs:{...sn.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...sn.parameters?.docs?.source}}};an.parameters={...an.parameters,docs:{...an.parameters?.docs,source:{originalSource:`{
  name: '3.19 · Разовое занятие добавлено',
  args: {
    initialSelected: '2026-12-05',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [{
          ...extra,
          key: 'body-20',
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('998-18362')
}`,...an.parameters?.docs?.source}}};un.parameters={...un.parameters,docs:{...un.parameters?.docs,source:{originalSource:`{
  name: '3.20 · Два пропущенных занятия',
  args: {
    today: '2026-12-11',
    initialSelected: '2026-12-10',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-10': [extra]
      }
    }
  },
  parameters: layout('998-18534')
}`,...un.parameters?.docs?.source}}};rn.parameters={...rn.parameters,docs:{...rn.parameters?.docs,source:{originalSource:`{
  name: '4.6 · Перенос на день с другим занятием',
  args: Move.args,
  parameters: layout('229-1867'),
  play: async ({
    canvas,
    userEvent
  }) => {
    const date = await canvas.findByRole('button', {
      name: 'Пт 4 1 занятие'
    });
    await userEvent.click(date);
    date.blur();
  }
}`,...rn.parameters?.docs?.source}}};on.parameters={...on.parameters,docs:{...on.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...on.parameters?.docs?.source}}};je.parameters={...je.parameters,docs:{...je.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: layout('230-8721')
}`,...je.parameters?.docs?.source}}};ln.parameters={...ln.parameters,docs:{...ln.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...ln.parameters?.docs?.source}}};cn.parameters={...cn.parameters,docs:{...cn.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...cn.parameters?.docs?.source}}};dn.parameters={...dn.parameters,docs:{...dn.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: layout('996-17708')
}`,...dn.parameters?.docs?.source}}};mn.parameters={...mn.parameters,docs:{...mn.parameters?.docs,source:{originalSource:`{
  name: '8.5 · Все уведомления прочитаны',
  args: Reminders.args,
  parameters: layout('1002-18873'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Прочитать все'
    }));
    await canvas.findByText('Все уведомления прочитаны');
  }
}`,...mn.parameters?.docs?.source}}};pn.parameters={...pn.parameters,docs:{...pn.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: {
    ...Profile.args,
    initialSheet: 'schedule'
  },
  parameters: layout('999-18599')
}`,...pn.parameters?.docs?.source}}};hn.parameters={...hn.parameters,docs:{...hn.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Первое разовое занятие',
  args: {
    initialState: {},
    initialSheet: 'add'
  },
  parameters: layout('230-8213')
}`,...hn.parameters?.docs?.source}}};fn.parameters={...fn.parameters,docs:{...fn.parameters?.docs,source:{originalSource:`{
  name: '1.7 · Разовое занятие сегодня добавлено',
  args: {
    initialState: {
      addedSessions: {
        [today]: [{
          ...extra,
          key: 'body-20',
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('230-8361')
}`,...fn.parameters?.docs?.source}}};yn.parameters={...yn.parameters,docs:{...yn.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today]
    }
  },
  parameters: layout('230-45')
}`,...yn.parameters?.docs?.source}}};gn.parameters={...gn.parameters,docs:{...gn.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: layout('230-9707')
}`,...gn.parameters?.docs?.source}}};xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...xn.parameters?.docs?.source}}};Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...Sn.parameters?.docs?.source}}};kn.parameters={...kn.parameters,docs:{...kn.parameters?.docs,source:{originalSource:`{
  name: '7.2 · Последний комплекс убран',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20']
    }
  },
  parameters: layout('230-5251'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Убрать из сохранённых: Занятие на всё тело'
    }));
    await canvas.findByText('Пока ничего не сохранено');
  }
}`,...kn.parameters?.docs?.source}}};vn.parameters={...vn.parameters,docs:{...vn.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...vn.parameters?.docs?.source}}};wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...wn.parameters?.docs?.source}}};jn.parameters={...jn.parameters,docs:{...jn.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...jn.parameters?.docs?.source}}};En.parameters={...En.parameters,docs:{...En.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20 · Три занятия · прокрутка под календарём',
  args: {
    initialScreen: 'month',
    initialState: triple,
    insets: {
      top: 42,
      bottom: 34
    }
  }
}`,...En.parameters?.docs?.source}}};Dn.parameters={...Dn.parameters,docs:{...Dn.parameters?.docs,source:{originalSource:`{
  name: '1.8 → 1.18 · Добавить занятие сразу после сохранения плана',
  args: {
    initialState: {}
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Составить расписание'
    }));
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Сохранить расписание'
    }));
    await canvas.findByRole('heading', {
      name: 'План готов'
    });
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Добавить ещё занятие'
    }));
    await canvas.findByRole('dialog', {
      name: 'Ещё одно занятие'
    });
  }
}`,...Dn.parameters?.docs?.source}}};bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
  name: '1.19.1 · Главное действие и вторичное продолжение',
  args: {
    initialState: mixedReview
  },
  parameters: layout('1040-78'),
  play: async ({
    canvas,
    canvasElement
  }) => {
    await canvas.findByRole('button', {
      name: 'Начать тренировку',
      exact: true
    });
    await canvas.findByRole('button', {
      name: 'Продолжить тренировку',
      exact: true
    });
    if (canvasElement.querySelectorAll('.wk-section--sessions .wk-button--primary').length !== 1) {
      throw new Error('На главной должно быть одно главное действие');
    }
    if (!canvasElement.querySelector('.wk-resume-panel .wk-button--secondary')) throw new Error('Продолжение должно быть вторичным');
  }
}`,...bn.parameters?.docs?.source}}};Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20 · Несколько занятий · действия иконками',
  args: {
    initialScreen: 'month',
    initialState: mixedReview,
    insets: {
      top: 42,
      bottom: 34
    }
  },
  parameters: {
    ...compactPhone.parameters,
    ...layout('1053-19243')
  },
  play: async ({
    canvas,
    canvasElement
  }) => {
    await canvas.findByRole('button', {
      name: 'Начать тренировку: Подвижность и баланс',
      exact: true
    });
    await canvas.findByRole('button', {
      name: 'Продолжить тренировку: Занятие на всё тело',
      exact: true
    });
    if (canvasElement.querySelector('.wk-day-dock .wk-button--primary')) throw new Error('В доке с несколькими занятиями используются иконки');
  }
}`,...Cn.parameters?.docs?.source}}};Bn.parameters={...Bn.parameters,docs:{...Bn.parameters?.docs,source:{originalSource:`{
  name: '6.8 · Предупреждение перед стартом с главной',
  args: {
    initialState: {
      ...withPlan,
      limits: 'Без прыжков'
    }
  },
  parameters: layout('1057-20355'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Начать тренировку',
      exact: true
    }));
    await canvas.findByRole('dialog', {
      name: 'Учтите ограничения'
    });
  }
}`,...Bn.parameters?.docs?.source}}};Fn.parameters={...Fn.parameters,docs:{...Fn.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Недельный план · дата уже заполнена',
  args: {
    initialSheet: 'schedule',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [extra, {
          id: 'extra-body',
          key: 'body-20'
        }, {
          id: 'extra-short',
          key: 'body-10'
        }]
      }
    }
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'суббота',
      exact: true
    }));
    await canvas.findByText(/Уже есть 3 занятия 5 декабря/);
  }
}`,...Fn.parameters?.docs?.source}}};Nn.parameters={...Nn.parameters,docs:{...Nn.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Отменённое занятие в занятом дне',
  args: {
    initialScreen: 'month',
    initialState: {
      ...doubleToday,
      cancelledSessions: {
        [today]: [{
          sessionId: 'extra-short',
          key: 'body-10',
          oneOff: true
        }]
      }
    }
  },
  parameters: layout('1057-19767'),
  play: async ({
    canvas
  }) => {
    await canvas.findByRole('button', {
      name: 'Вернуть занятие: Занятие на всё тело'
    });
  }
}`,...Nn.parameters?.docs?.source}}};export{Dn as AddAfterSchedule,sn as AddFuture,Zt as AddToday,an as AddedFuture,vt as CalfRaises,on as CancelWorkout,yn as CancelledDay,ze as Complex,gt as ComplexExercises,un as DoubleMissed,tn as DoubleMonth,en as DoubleToday,Qt as ExerciseElastic,je as Explore,cn as ExploreBalance,gn as ExploreHelp,ln as ExploreShort,dn as ExploreSort,hn as FirstOneOff,fn as FirstOneOffAdded,ct as FirstVisit,Rt as FreeDay,Bn as LimitsBeforeStart,Wt as LimitsEdit,It as LimitsEmpty,Yt as LimitsNone,Ot as LimitsSaved,Pt as Manage,qt as MeasurementsEdit,Vt as MeasurementsEmpty,Ht as MeasurementsSaved,ht as Month,vn as MonthPartial,wn as MonthPartialCompact,Cn as MonthWorkoutIcons,$e as Move,rn as MoveOccupied,_t as NextWeek,Bt as None,Ft as Partial,jt as Pause,ft as Pick,mt as PlanReady,pt as PlanSaveFlow,Ke as Player,Dt as PlayerError,Et as PlayerLoading,Ge as Profile,Lt as ProfileSaved,pn as ProfileSchedule,Xt as ReminderCancelled,$t as ReminderMode,Gt as ReminderMoved,Ut as ReminderSettings,Xe as Reminders,Kt as RemindersEmpty,zt as RemindersOff,mn as RemindersRead,xt as Rest,Nt as RestDay,Nn as RestoreInBusyDay,bt as Result,nn as ResultNext,xn as Saved,Sn as SavedEmpty,kn as SavedRemoved,dt as Schedule,Fn as ScheduleCapacityConflict,yt as SchedulePicker,St as Squat,At as Technique,wt as Timer,Ue as Today,Ct as TodayDone,Jt as TodayPartial,En as TripleMonthCompact,jn as TripleToday,Mt as VkInsets,kt as WallPushUp,lt as Welcome,Tt as Wide,bn as WorkoutActionPriority,zi as __namedExportsOrder,Ui as default};
