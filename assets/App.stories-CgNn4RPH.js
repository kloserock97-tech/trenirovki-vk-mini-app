import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as x}from"./iframe-u26vdyqj.js";import{k as pa,o as He,L as Ts,M as Ls,r as vr,j as ha,q as fa,v as ya,w as wr,i as jr,x as ga,y as as,z as Is,A as Er,C as xa,D as Sa,E as Dr,F as Ws,g as rs,G as ka,H as Re,e as br,f as Ce,m as J,h as z,s as ge,B as q,I as xe,b as Cr,u as Br,J as Os}from"./Button-C85CW3eF.js";/* empty css            */import{I as Wn,p as Fr}from"./Icon-Bs66vg_q.js";import{W as Nr,d as Rr,M as _r,c as Pr,C as Ar,a as Mr}from"./Calendar-acXzlcWE.js";import{c as M,n as ie,x as va,a as Vs,y as le,o as Qe,s as te,N as ds,q as Ys,z as Tr,p as Lr,f as qs,r as ae,A as Hs,B as Ks,G as Us,H as Ir,C as wa,L as Me,i as Wr,g as Or,E as Vr,R as ja,b as Yr,t as On,I as qr,J as zs,w as Vn,d as ms,K as Hr,D as Ea,W as Kr,e as Ur,P as zr,v as $r,k as Gr,S as ps}from"./Cards-BdwiHqE4.js";import{g as Pn,e as $s,P as Xr,N as Jr,f as Qr,T as Gs,c as Zr,b as eu,d as tu,R as nu,F as su}from"./Feedback-B9YAarRG.js";import{b as au,c as ru,d as uu,M as iu,e as ou,L as lu,f as cu,g as du,S as be,w as Xs,h as hs,R as mu,i as us}from"./Account-C85-8Jho.js";import{g as pu,h as Da,i as ss,j as hu,S as Se,c as Ee,E as ke,C as is,k as fu,W as yu,a as gu,b as Je,O as ba,e as xu,D as Js,A as Qs,l as Su}from"./Sheet-DXrRRvdK.js";import{A as ye}from"./index-R4gY0CwW.js";import{p as O,s as Yn,a as Le,f as Ca,c as ku}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";const vu=e=>!e.isLayoutDirty&&e.willUpdate(!1);function Zs(){const e=new Set,n=new WeakMap,s=()=>e.forEach(vu);return{add:a=>{e.add(a),n.set(a,a.addEventListener("willUpdate",s))},remove:a=>{e.delete(a);const r=n.get(a);r&&(r(),n.delete(a)),s()},dirty:s}}const wu=x.createContext(null);function ju(){const e=x.useRef(!1);return pa(()=>(e.current=!0,()=>{e.current=!1}),[]),e}function Eu(){const e=ju(),[n,s]=x.useState(0),a=x.useCallback(()=>{e.current&&s(n+1)},[n]);return[x.useCallback(()=>He.postRender(a),[a]),n]}const Ba=e=>e===!0,Du=e=>Ba(e===!0)||e==="id",bu=({children:e,id:n,inherit:s=!0})=>{const a=x.useContext(Ts),r=x.useContext(wu),[u,l]=Eu(),c=x.useRef(null),d=a.id||r;c.current===null&&(Du(s)&&d&&(n=n?d+"-"+n:d),c.current={id:n,group:Ba(s)&&a.group||Zs()});const y=x.useMemo(()=>({...c.current,forceRender:u}),[l]);return t.jsx(Ts.Provider,{value:y,children:e})};function Cu({children:e,...n}){const s=x.useContext(Ls);n={...s,...n},n.transition=vr(n.transition,s.transition),n.isStatic=ha(()=>n.isStatic);const a=x.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations,n.isValidProp]);return t.jsx(Ls.Provider,{value:a,children:e})}const Bu=50,ea=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),ta=()=>({time:0,x:ea(),y:ea()}),qn={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},na=new WeakMap;function Fu(e,n){const s=e===document.scrollingElement,a=s&&document.body||e;let r=na.get(a);r||na.set(a,r=getComputedStyle(a));const{writingMode:u,flexDirection:l}=r,c=n==="x"!==/^[vs]/.test(u);return(c?r.direction==="rtl"!=(u==="sideways-lr"):u.endsWith("rl"))!==(!s&&r.display.includes("flex")&&(c!==(l[0]==="c")?l:r.flexWrap).endsWith("reverse"))}function Nu(e,n,s,a){const r=s[n],{length:u,position:l}=qn[n],c=r.current,d=s.time,y=e[`scroll${l}`];r.current=Fu(e,n)?-y||0:y,r.containerLength=e[`client${u}`],r.targetLength=e[`scroll${u}`],r.scrollLength=r.targetLength-r.containerLength,r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=fa(0,1,ya(0,r.scrollLength,r.current));const m=a-d;r.velocity=m>Bu?0:wr(r.current-c,m)}function Ru(e,n,s){for(const a in qn)Nu(e,a,n,s);n.time=s}const os={start:0,center:.5,end:1};function sa(e,n,s=0){let a=0;if(e in os&&(e=os[e]),typeof e=="string"){const r=parseFloat(e);e.endsWith("px")?a=r:e.endsWith("%")?e=r/100:e.endsWith("vw")?a=r/100*document.documentElement.clientWidth:e.endsWith("vh")?a=r/100*document.documentElement.clientHeight:e=r}return typeof e=="number"&&(a=n*e),s+a}const _u=[0,0];function Rn(e,n,s,a){let r=Array.isArray(e)?e:_u,u=0,l=0;return typeof e=="number"?r=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?r=e.split(" "):r=[e,os[e]?e:"0"]),u=sa(r[0],s,a),l=sa(r[1],n),u-l}const Fa={All:[[0,0],[1,1]]};function Pu(e,n){const s=e.length-1;if(s<1)return 0;const a=e[0]>e[s],r=c=>e[a?s-c:c];if(e[0]===e[1]&&n<r(0))return a?1:0;let u=0;for(;u<s-1&&n>=r(u+1);)u++;const l=(u+ya(r(u),r(u+1),n))/s;return a?1-l:l}function Au(e,{offset:n=Fa.All}){for(const s in qn){const a=e[s];a.offset.length=0;for(let r=0;r<n.length;r++)a.offset[r]=Rn(n[r],a.containerLength,a.targetLength,a.targetOffset);a.progress=fa(0,1,Pu(a.offset,a.current))}}function Mu(e,n){const s={x:0,y:0};let a=e;for(;a&&a!==n;)if(jr(a))s.x+=a.offsetLeft,s.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const r=a.getBoundingClientRect();a=a.parentElement;const u=a.getBoundingClientRect();s.x+=r.left-u.left,s.y+=r.top-u.top}else if(a instanceof SVGGraphicsElement){const{x:r,y:u}=a.getBBox();s.x+=r,s.y+=u;let l=null,c=a.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=a.parentNode;a=l}else break;return s}function Tu(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function Lu(e,n,s,a={}){const{target:r}=a,u=r||a.offset;return{measure:l=>{if(u){s.time=l.time;for(const c in qn){const d=c,{offset:y}=s[d];Object.assign(s[d],l[d]),s[d].offset=y}if(r&&r!==e){const c=Mu(r,e),d=Tu(r);s.x.targetOffset=c.x,s.y.targetOffset=c.y,s.x.targetLength=d.width,s.y.targetLength=d.height}Au(s,a)}},notify:l=>n(u?s:l)}}const _e=new WeakMap,aa=new WeakMap,it=new WeakMap,ot=new WeakMap,ra=e=>e===document.scrollingElement?window:e;function Na(e,{container:n=document.scrollingElement,trackContentSize:s=!1,...a}={}){if(!n)return ga;let r=it.get(n);r||(r=new Set,it.set(n,r));const u=ta(),l=Lu(n,e,u,a);if(r.add(l),!_e.has(n)){const d=ta(),y=()=>{Ru(n,d,Er.timestamp);for(const f of r)f.measure(d);He.preUpdate(m)},m=()=>{for(const f of r)f.notify(d)},o=()=>He.read(y);_e.set(n,o);const g=ra(n);window.addEventListener("resize",o),n!==document.documentElement&&aa.set(n,as(n,o)),g.addEventListener("scroll",o),o()}if(s&&!ot.has(n)){const d=_e.get(n),y={width:n.scrollWidth,height:n.scrollHeight},m=()=>{const g=n.scrollWidth,f=n.scrollHeight;(y.width!==g||y.height!==f)&&(d(),y.width=g,y.height=f)},o=He.read(m,!0);ot.set(n,o)}const c=_e.get(n);return He.read(c,!1,!0),()=>{Is(c);const d=it.get(n);if(!d||(d.delete(l),d.size))return;it.delete(n);const y=_e.get(n);_e.delete(n),y&&(ra(n).removeEventListener("scroll",y),aa.get(n)?.(),window.removeEventListener("resize",y));const m=ot.get(n);m&&(Is(m),ot.delete(n))}}function Iu(e){return typeof window>"u"?!1:e?xa():Sa()}const ua=new Map;function Wu({container:e,target:n,axis:s}){let a=ua.get(e);a||(a=new Map,ua.set(e,a));const r=n??"self";let u=a.get(r);return u||(u={},a.set(r,u)),u[s]||(u[s]=n?new ViewTimeline({subject:n,axis:s}):new ScrollTimeline({source:e,axis:s}))}const Ou=e=>{if(/v/u.test(e))return[];const n=Rn(e,0,0,0);return[Rn(e,0,1,0)-n,n-Rn(e,1,0,0),n]},ia=([e,n,s])=>!s&&(n===0||n===1)&&`${n?"entry":"exit"}-crossing ${e*100}%`;function Ra(e=Fa.All){if(e.length!==2)return;const[n,s]=e.map(Ou),a=[ia(n),ia(s)],r=s[0]-n[0],u=n[1]-s[1];if(a[0]&&a[1]&&(r||u))return{points:a,a:r,b:u,cover:!n[0]&&r===1&&u===1}}function Vu(e,n){const{target:s,container:a,axis:r}=n,u=s&&Ra(n.offset),l=Iu(s)&&(s?!!u:!n.offset),c=new Map,d=new Set;let y,m=!1;const o=(f,b)=>{const[E,h]=u.points;b.effect.updateTiming({direction:m?f==="normal"?"reverse":"alternate-reverse":f}),Object.assign(b,{rangeStart:m?h:E,rangeEnd:m?E:h}),b.play()},g=[e.attachTimeline({get timeline(){return l?Wu(n):void 0},onAttach:u&&(f=>{const b=f.effect.getTiming().direction;c.set(f,b),o(b,f)}),observe:f=>(f.pause(),d.add(f),y||(y=Na(b=>{d.forEach(E=>{E.time=E.iterationDuration*b[r].progress})},n)),()=>d.delete(f))})];if(l&&u){const{a:f,b}=u,E=r==="y"?"clientHeight":"clientWidth",h=()=>{m!==(m=f*s[E]+b*a[E]<0)&&c.forEach(o)};h(),f*b<0&&g.push(as(h),as([s,a],h))}return()=>{g.forEach(f=>f()),y?.()}}function _a(e,{axis:n="y",source:s,container:a=document.scrollingElement,...r}={}){if(!a)return ga;const u={axis:n,container:s||a,...r};if(typeof e=="function"){const l=Dr(e);return Ws(Na(c=>l(c[n].progress,c),u))}return Ws(Vu(e,u))}const Yu=()=>({scrollX:Re(0),scrollY:Re(0),scrollXProgress:Re(0),scrollYProgress:Re(0),scrollXLength:Re(0),scrollYLength:Re(0)}),Ae=e=>e?!e.current:!1;function oa(e,n,s,a){return{factory:r=>{let u;const l=()=>{if(Ae(s)||Ae(a)){rs.read(l);return}u=_a(r,{...n,axis:e,container:s?.current||void 0,target:a?.current||void 0})};return rs.read(l),()=>{ka(l),u?.()}},times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function qu(e,n){return typeof window>"u"?!1:e?xa()&&!!Ra(n):Sa()&&!n}function Hu({container:e,target:n,...s}={}){const a=ha(Yu);qu(n,s.offset)&&(a.scrollXProgress.accelerate=oa("x",s,e,n),a.scrollYProgress.accelerate=oa("y",s,e,n));const r=x.useRef(null),u=x.useRef(!1),l=x.useCallback(()=>(r.current=_a((c,{x:d,y})=>{a.scrollX.set(d.current),a.scrollXProgress.set(d.progress),a.scrollXLength.set(d.scrollLength),a.scrollY.set(y.current),a.scrollYProgress.set(y.progress),a.scrollYLength.set(y.scrollLength)},{...s,container:e?.current||void 0,target:n?.current||void 0}),()=>{r.current?.()}),[e,n,JSON.stringify(s.offset)]);return pa(()=>{if(u.current=!1,Ae(e)||Ae(n)){u.current=!0;return}else return l()},[l]),x.useEffect(()=>{if(!u.current)return;let c;const d=()=>{const y=Ae(e),m=Ae(n);!y&&!m&&(c=l())};return rs.read(d),()=>{ka(d),c?.()}},[l]),a}const Ku=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,Uu=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,la=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,zu=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,ca=84,$u=76,An=150,Gu=1100,Xu=e=>An*(1-Math.exp(-e/(An*1.15)));function Pa({progress:e,phase:n}){const s=Da(),a=n==="refreshing",r=Ce(e,d=>Math.max(.02,d)),u=Ce(e,d=>d*200-90),l=Ce(e,[0,.25,.6],[0,.5,1]),c=Ce(e,[0,1],[.55,1]);return t.jsxs("div",{className:"wk-ptr",role:"status",children:[t.jsx(J.span,{className:"wk-ptr__ring","data-phase":n,style:{opacity:a?1:l,scale:a?1:c},children:t.jsx(J.span,{className:"wk-ptr__pop",initial:n==="armed"?{scale:1}:!1,animate:{scale:n==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:a?t.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:s?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):t.jsxs(J.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:u},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx(J.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:r}})]},"pull")},n==="armed"?"armed":"rest")}),t.jsx(ye,{children:a&&t.jsx(J.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Aa({onRefresh:e,className:n="",children:s}){const a=x.useRef(null),r=x.useRef(null),u=br(0),l=Ce(u,[0,ca],[0,1],{clamp:!0}),[c,d]=x.useState("idle"),y=x.useRef({phase:"idle"}),m=x.useRef(e);return m.current=e,x.useEffect(()=>{const o=a.current,g={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let f=!0;const b=v=>{y.current.phase!==v&&(y.current.phase=v,d(v))},E=(v,C)=>{g.moved=!1,y.current.phase!=="refreshing"&&Object.assign(g,{active:!0,pulling:!1,x:v,startY:C,lastY:C,startedAtTop:o.scrollTop<=1})},h=(v,C,V)=>{if(!g.active)return;const K=v-g.x,R=C-g.startY,H=C-g.lastY;if(g.lastY=C,!g.pulling){if(Math.abs(K)>5&&Math.abs(K)>Math.abs(R)){g.active=!1;return}if(o.scrollTop>1){g.startedAtTop=!1;return}const W=u.get();if(!V.cancelable||Math.abs(R)<4||W<=.5&&(H<=0||R<0))return;u.stop(),g.position=-An*1.15*Math.log1p(-W/An),g.pulling=!0,g.startedAtTop&&(g.position+=R-H)}V.cancelable&&V.preventDefault(),g.moved=!0;const Z=Math.max(0,r.current.offsetHeight-o.clientHeight);g.position=Math.max(-Z,g.position+H),o.scrollTop=Math.max(0,-g.position);const ne=Xu(Math.max(0,g.position));u.set(ne),ne>=ca?(y.current.phase!=="armed"&&z.press(),b("armed")):b(ne>0?"pulling":"idle")},p=async(v=!1)=>{if(g.active&&(g.active=!1,!!g.pulling)){if(g.pulling=!1,v||y.current.phase!=="armed"){b("idle"),u.get()>0&&ss(u,0,ge);return}b("refreshing"),ss(u,$u,ge),await Promise.allSettled([Promise.resolve().then(()=>m.current?.()),new Promise(C=>setTimeout(C,Gu))]),f&&(b("idle"),ss(u,0,{...ge,delay:.05}))}},B=()=>p(!0),k=()=>p(),F=v=>{v.touches.length===1?E(v.touches[0].clientX,v.touches[0].clientY):B()},S=v=>{v.touches.length===1&&h(v.touches[0].clientX,v.touches[0].clientY,v)},D=v=>{v.pointerType==="mouse"&&v.button===0&&E(v.clientX,v.clientY)},j=v=>{v.pointerType==="mouse"&&h(v.clientX,v.clientY,v)},T=v=>{v.pointerType==="mouse"&&p()},N=v=>{g.moved&&v.detail!==0&&(v.stopPropagation(),v.preventDefault(),g.moved=!1)};return o.addEventListener("touchstart",F,{passive:!0}),o.addEventListener("touchmove",S,{passive:!1}),o.addEventListener("touchend",k),o.addEventListener("touchcancel",B),o.addEventListener("pointerdown",D),window.addEventListener("pointermove",j),window.addEventListener("pointerup",T),window.addEventListener("blur",B),window.addEventListener("pointercancel",B),o.addEventListener("click",N,!0),()=>{f=!1,u.stop(),window.removeEventListener("blur",B),window.removeEventListener("pointercancel",B),o.removeEventListener("touchstart",F),o.removeEventListener("touchmove",S),o.removeEventListener("touchend",k),o.removeEventListener("touchcancel",B),o.removeEventListener("pointerdown",D),window.removeEventListener("pointermove",j),window.removeEventListener("pointerup",T),o.removeEventListener("click",N,!0)}},[u]),pu(a,r),t.jsxs(J.div,{layoutScroll:!0,ref:a,className:"wk-ptr-scroll "+n,"data-phase":c,children:[t.jsx(Pa,{progress:l,phase:c}),t.jsx(J.div,{ref:r,className:"wk-ptr-content",style:{y:u},children:s})]})}Pa.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Aa.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function Ma(e){const n=O[e.key];if(!n||e.completed.length>=n.moves.length)return null;const s=Yn(n)[e.step],a=s?.move.seconds,r=e.phase==="work"&&a&&(e.timedStarted||e.left!=null&&e.left<a)&&!e.completed.includes(s.move.id);return!e.completed.length&&!e.completedSides?.length&&!r?null:{step:e.step,phase:e.phase,left:e.left,reps:e.reps,elapsed:e.elapsed,completed:e.completed,completedSides:e.completedSides,timedStarted:e.timedStarted}}function De(e){const n=O[e?.key];if(!n||e.completed>=e.total||!e.checkpoint&&e.completed<=0)return null;const s=e.checkpoint,a=s?.completed??n.moves.slice(0,e.completed).map(o=>o.id),r=Yn(n),u=s?.completedSides??[],l=(o,g)=>!a.includes(o.move.id)&&!u.includes(g),c=r[s?.step],d=s?.phase==="work"&&c&&l(c,s.step),y=s?.phase==="rest"?r.findIndex((o,g)=>g>s.step&&l(o,g)):-1,m=d?s.step:y>=0?y:r.findIndex(l);return m<0?null:{step:m,left:d?s.left:null,reps:d?s.reps:null,elapsed:s?.elapsed??0,completed:a,completedSides:u,timedStarted:!!(d&&s.timedStarted)}}function fs(e,n,s,a=[]){return e.findIndex((r,u)=>u>s&&!n.includes(r.move.id)&&!a.includes(u))}const ls="wk-state-v1",Pe={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],cancelledSessions:{},scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],welcomed:!1},Be=20,Hn=["body-20","balance-15","body-10","balance-10"].map(e=>O[e]),Ju={"body-20":Uu,"body-10":zu,"balance-15":la,"balance-10":la},Qu={profile:du,limits:cu,"edit-limit":lu,measurements:ou,"edit-measurements":iu,reminders:uu,"reminder-settings":ru};function Zu(e,n){const[s,a]=x.useState(()=>{if(e)return{...Pe,...e};if(!n)return Pe;try{const r=JSON.parse(localStorage.getItem(ls));return r?va({...Pe,welcomed:!0,...r}):{...Pe,scheduleCapacityVersion:1}}catch{return Pe}});return x.useEffect(()=>{if(n)try{localStorage.setItem(ls,JSON.stringify(s))}catch{}},[s,n]),[s,a]}function da(e){const n=e.dose.match(/^(\d+)\s*×\s*(\d+)/);if(n)return{value:Number(n[2]),label:e.label??(n[1]==="1"?"Один подход":n[1]+" подхода")+" · в своём темпе"};const s=e.dose.match(/^(\d+)\s*раз/);return{value:s?Number(s[1]):0,label:e.label??"В своём темпе"}}const ei=e=>e.length?e.slice().sort().map(n=>Vn[n]).join(", "):"Дни не выбраны",Ta=e=>{const n=e.slice().sort().map(s=>ms[s]);return n.length>1?n.slice(0,-1).join(", ")+" и "+n.at(-1):n[0]??""},$=e=>e.getDate()+" "+$r[e.getMonth()],ue=e=>Vn[le(e)]+", "+$(e),ti=e=>e+" "+Le(e,"тренировка","тренировки","тренировок")+" в неделю";function ni(e,n){const s=Math.round((M(ie(e))-M(ie(n)))/864e5);return s===0?"Сегодня":s===1?"Завтра":s===-1?"Вчера":null}const ys=(e,n)=>{const s=ni(e,n);return s?s+" · "+Gr[le(e)]+", "+$(e):ue(e)},_n=(e,n)=>Math.round((Ys(e)-Ys(n))/(7*864e5));function La({today:e,initialState:n,initialScreen:s="home",initialSheet:a=null,initialRun:r,initialSelected:u=null,persist:l=!0,wide:c=!1,insets:d,mediaState:y,initialView:m=null,initialFilter:o=null,initialPlanNotice:g=null,showWelcome:f=!1}){const[b,E]=x.useState(()=>new Date);x.useEffect(()=>{if(e)return;const i=()=>E(A=>{const L=new Date;return ie(L)===ie(A)?A:L}),w=setInterval(i,6e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(w),document.removeEventListener("visibilitychange",i)}},[e]);const h=x.useMemo(()=>e?typeof e=="string"?M(e):e:b,[e,b]),p=ie(h),B=l&&!n,[k,F]=Zu(n,B),S=x.useCallback(async()=>{if(B)try{const i=JSON.parse(localStorage.getItem(ls));i&&F(va({...Pe,...i}))}catch{}E(new Date)},[B,F]),[D,j]=x.useState(()=>s==="welcome"||f&&!k.welcomed?["welcome"]:s==="saved"?["home","explore","saved"]:s==="home"||s==="month"?["home"]:["home",s]),[T,N]=x.useState(0),v=D.at(-1),C=Qu[v],[V,K]=x.useState(s==="month"),[R,H]=x.useState(g);x.useEffect(()=>{(v!=="home"||V)&&H(null)},[v,V]);const[Z,ne]=u?.split("-").map(Number)??[h.getFullYear(),h.getMonth()+1],[W,de]=x.useState(a),me=x.useRef(a==="move");function U(i){i==="move"&&W!=="move"&&(me.current=W==="manage"),de(i)}const[Y,ee]=x.useState(null),[pe,Fe]=x.useState(()=>u??(s==="month"?p:null)),[Ne,Oe]=x.useState(()=>u?_n(M(u),h):0),[zn,re]=x.useState(0),[$n,I]=x.useState(()=>(Z-h.getFullYear())*12+ne-1-h.getMonth()),[se,Ve]=x.useState(0),[js,tt]=x.useState(null),[Gn,Ye]=x.useState(null);x.useEffect(()=>{if(!Gn)return;const i=setTimeout(()=>Ye(null),5e3);return()=>clearTimeout(i)},[Gn]);const[Ka,Xn]=x.useState(null),[Ua,za]=x.useState(o),[$a,Ga]=x.useState("short"),[Xa,Es]=x.useState(m),[qe,nt]=x.useState(null),[st,at]=x.useState(()=>r?{step:0,phase:"work",elapsed:0,completed:[],completedSides:[],paused:!1,...r}:null),rt=x.useRef(null),Ja=x.useRef(null),Jn=x.useCallback(i=>{N(1),j(w=>[...w,i])},[]),Ds=x.useCallback(()=>{N(-1),j(i=>i.length>1?i.slice(0,-1):i)},[]),Qn=x.useCallback(()=>{N(-1),j(["home"])},[]),oe=x.useCallback((i,w,A)=>ee({id:Date.now(),text:i,action:w,tone:A}),[]);x.useEffect(()=>{if(!Y)return;const i=setTimeout(()=>ee(null),Y.action?4200:2600);return()=>clearTimeout(i)},[Y]);const bs=i=>Fe(i===p?null:i),Cs=O[k.focus+"-"+k.minutes]??O["body-20"],Qa=Vs(k,h,Ne),Bs=Vs(k,h,0),Za=Bs[le(h)].sessions,er=Array.from({length:14},(i,w)=>Qe(h,w+1)).flatMap(i=>te(k,i,h)).find(i=>i.status==="planned"),Fs=Bs.flatMap(i=>i.sessions),tr=Fs.length,nr=Fs.filter(i=>i.status==="done").length,Ns={};for(const i of["top","bottom"])Number.isFinite(d?.[i])&&(Ns["--wk-safe-"+i]=d[i]+"px");function sr(i,w,A,L){Es({key:i,day:w,sessionId:A,forSchedule:L}),U(null),K(!1),Jn("complex")}function ar(i){rt.current={...rt.current,planKey:i},N(-1),j(w=>w.slice(0,-2)),U("schedule")}function Rs(i=Cs.key,w=p,A=null,L){const X=w&&w<=p?w:p,ve=te(k,M(X),h),he=w===X&&L?ve.find(fe=>fe.id===L):ve.find(fe=>fe.key===i&&fe.status==="planned")??ve.find(fe=>fe.key===i&&fe.status==="partial");if(!he&&ve.length>=ae){oe("На этот день уже есть 3 занятия");return}const we=A??De(he?.entry),ut={key:i,day:X,sessionId:he?.id??crypto.randomUUID(),step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],completedSides:[],paused:!1,...we};k.limits?(nt(ut),U("start-limits")):_s(ut)}function _s(i){nt(null),at(i),U(null),K(!1),Jn("player")}function rr(i){const w=De(i);w&&Rs(i.key,i.day,w,i.sessionId)}function ur(i,w,A){Es({key:i,day:w,sessionId:A}),N(-1),j(L=>L.at(-2)==="complex"?L.slice(0,-1):[...L.slice(0,-1),"complex"])}function ir(i){const w=O[i.key],A=Ma(i);F(L=>{if(!i.completed.length&&!A)return L;const X=te(L,M(i.day),h).find(we=>we.id===i.sessionId)?.entry,ve=L.history.filter(we=>we!==X),he={day:i.day,key:i.key,sessionId:i.sessionId,completed:i.completed.length,total:w.moves.length,checkpoint:A};return{...L,history:[he,...ve]}}),at({...i,finished:!0,paused:!0}),U(null),N(1),j(["home","result"])}function or(i=pe??p){const w=M(i);Ye(null),Fe(i),Ve(0),I((w.getFullYear()-h.getFullYear())*12+w.getMonth()-h.getMonth()),v!=="home"&&Qn(),K(!0)}function Ps(){K(!1),tt(null),Ye(null);const i=pe===p?null:pe;Fe(i);const w=i?_n(M(i),h):0;re(Math.sign(w-Ne)),Oe(w)}function lr(i,w=null){const A=M(i);N(0),j(["home"]),Fe(i),Ye(w?{day:i,from:w.from}:null),Ve(0),I((A.getFullYear()-h.getFullYear())*12+A.getMonth()-h.getMonth()),K(!0)}function Zn(i){const w=_n(M(i),h);re(Math.sign(w-Ne)),Oe(w),bs(i)}function es(i,w){return te(k,M(i),h).filter(A=>(w?w.includes(A.id):A.status==="planned"||A.status==="missed")&&A.status!=="done")}function cr(i,w="manage"){Xn({day:i.day,ids:[i.id]}),U(w)}function As(i,w){F(A=>({...A,addedSessions:i.addedSessions,hiddenSessions:i.hiddenSessions,cancelledSessions:i.cancelledSessions,reminderUpdates:i.reminderUpdates,history:[...A.history.filter(L=>!w.some(X=>X.entry&&(L===X.entry||L.sessionId===X.id))),...w.flatMap(L=>L.entry?[L.entry]:[])]}))}function dr(i,w){const A=k,L=es(i,w?[w]:null)[0];L&&(F(X=>Xs(Ir(Ks(X,L),L),"cancelled",i,null,p,L)),U(null),z.warning(),oe("Занятие "+$(M(i))+" отменено",{label:"Вернуть",run:()=>As(A,[L])}))}function mr(i,w){if(!Us(k,i,w,h)){i>=p&&te(k,M(i),h).length>=ae&&oe("На этот день уже есть 3 занятия");return}F(A=>Us(A,i,w,h)??A),z.success(),oe("Занятие возвращено",void 0,"success")}function pr(i,w){const A=k,L=es(i.day,i.ids);if(!L.length||w<p||w===i.day||te(k,M(w),h).length+L.length>ae)return!1;if(F(X=>L.reduce((ve,he)=>{const{id:we,key:ut,oneOff:fe,reminder:kr,entry:ts}=he,ns=Hs(Ks(ve,he),w,{id:we,key:ut,oneOff:fe,reminder:kr,movedFrom:i.day});return(ts?.completed||ts?.checkpoint)&&(ns.history=[{...ts,day:w,sessionId:we},...ns.history]),Xs(ns,"moved",i.day,w,p,he)},X)),U(null),tt(null),Zn(w),V){const X=M(w);I((X.getFullYear()-h.getFullYear())*12+X.getMonth()-h.getMonth())}return z.success(),oe("Перенесли на "+ue(M(w)).toLowerCase(),{label:"Вернуть",run:()=>As(A,L)}),!0}function hr(i){i<p||te(k,M(i),h).length>=ae||(Xn({day:i}),U("add"))}function fr(i,w,A){if(i<p||te(k,M(i),h).length>=ae){oe("Для этого дня нельзя добавить занятие");return}const L="one-off:"+crypto.randomUUID();F(X=>te(X,M(i),h).length<ae?Hs(X,i,{id:L,key:w,oneOff:!0,reminder:A}):X),U(null),Zn(i),z.success(),oe("Занятие добавлено на "+$(M(i)))}function yr(i){const w=k.saved.includes(i);F(A=>({...A,saved:w?A.saved.filter(L=>L!==i):[...A.saved,i]})),oe(w?"Комплекс убран":"Комплекс сохранён",w?{label:"Вернуть",run:()=>F(A=>({...A,saved:A.saved.includes(i)?A.saved:[...A.saved,i]}))}:void 0,"success")}const Ms=au(k,h);function gr(i){F(w=>w.readReminders.includes(i)?w:{...w,readReminders:[...w.readReminders.slice(-59),i]})}function xr(){F(i=>({...i,readReminders:[...new Set([...i.readReminders,...Ms.map(w=>w.id)])].slice(-100)})),oe("Все уведомления прочитаны",void 0,"success")}function Sr(){if(W){W==="pause"&&at(w=>({...w,paused:!1})),W==="start-limits"&&nt(null);const i=W==="move"&&me.current?"manage":{"reminder-mode":"schedule","add-plan":"add","add-reminder":"add"}[W];W==="schedule"&&(rt.current=null),U(i??null);return}if(js){tt(null);return}if(V){Ps();return}if(v==="player"){U("pause");return}if(v==="result"){Qn();return}Ds(),v==="schedule-picker"&&U("schedule")}hu(B,!!(W||V||v!=="home"&&D.length>1),Sr);const Q={state:k,setState:F,today:h,todayKey:p,plan:Cs,week:Qa,todaysSessions:Za,upcoming:er,weekPlanned:tr,weekDone:nr,go:Jn,back:Ds,home:Qn,sheet:W,setSheet:U,moveParent:me,notify:oe,selected:pe,setSelected:bs,weekOffset:Ne,setWeekOffset:Oe,weekDir:zn,setWeekDir:re,monthOffset:$n,setMonthOffset:I,monthDir:se,setMonthDir:Ve,moving:js,setMoving:tt,target:Ka,setTarget:Xn,view:Xa,run:st,setRun:at,startRun:Rs,resumeRun:rr,finishRun:ir,openComplex:sr,chooseScheduleComplex:ar,returnToComplex:ur,openMonth:or,closeMonth:Ps,manageSession:cr,selectSessions:es,cancelSession:dr,restoreCancelled:mr,moveSessions:pr,openAdd:hr,commitExtra:fr,toggleSaved:yr,showWeekDay:Zn,exploreFilter:Ua,setExploreFilter:za,sort:$a,setSort:Ga,mediaState:y,screen:v,expanded:V,draft:rt,pickerDraft:Ja,dir:T,refresh:S,reminders:Ms,readReminder:gr,readAllReminders:xr,showCalendarDay:lr,movedHint:Gn,setMovedHint:Ye,planNotice:R,setPlanNotice:H};return t.jsx(Cu,{reducedMotion:"user",children:t.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:Ns,children:t.jsxs("div",{className:"wk-app__frame",children:[t.jsxs(ye,{initial:!1,custom:T,children:[v==="home"&&t.jsx(ui,{app:Q},"home"),v==="welcome"&&t.jsx(si,{app:Q},"welcome"),v==="explore"&&t.jsx(Si,{app:Q},"explore"),v==="saved"&&t.jsx(ki,{app:Q},"saved"),v==="schedule-picker"&&t.jsx(Di,{app:Q},"schedule-picker"),v==="complex"&&t.jsx(pi,{app:Q},"complex"),v==="player"&&st&&t.jsx(hi,{app:Q},"player"),v==="result"&&st&&t.jsx(gi,{app:Q},"result"),C&&t.jsx(C,{app:Q},v)]}),t.jsx(ye,{children:V&&v==="home"&&t.jsx(di,{app:Q},"month")}),t.jsxs(ye,{children:[(W==="schedule"||W==="reminder-mode")&&t.jsx(xi,{app:Q},"schedule"),W==="pick"&&t.jsx(Ei,{app:Q},"pick"),(W==="manage"||W==="move")&&t.jsx(bi,{app:Q},"manage"),W==="confirm-cancel"&&t.jsx(Ci,{app:Q},"confirm-cancel"),(W==="add"||W==="add-reminder"||W==="add-plan")&&t.jsx(ji,{app:Q},"add"),W==="sort"&&t.jsx(vi,{app:Q},"sort"),W==="collection-help"&&t.jsx(Se,{title:"Как выбрать комплекс",onClose:()=>U(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>U(null)}),children:t.jsxs("div",{children:[t.jsxs("p",{children:["10 минут — 3 упражнения.",t.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),t.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),W==="start-limits"&&qe&&t.jsxs(Se,{title:"Учтите ограничения",onClose:()=>{nt(null),U(null)},footer:t.jsx(Ee,{primary:qe.completed.length||qe.completedSides.length||qe.left!=null?"Продолжить тренировку":"Начать тренировку",onPrimary:()=>_s(qe)}),children:[t.jsx(ds,{title:"Ваши ограничения",children:k.limits}),t.jsx("p",{className:"wk-secondary-sm",children:"Учитывайте их при выполнении упражнений. Ненужное упражнение можно пропустить."})]},"start-limits"),W==="pause"&&st&&t.jsx(Bi,{app:Q},"pause"),W?.startsWith?.("technique:")&&t.jsx(Fi,{app:Q,id:W.split(":")[1]},W)]}),t.jsx(ye,{children:Y&&t.jsx(ai,{toast:Y,onClose:()=>ee(null)},Y.id)})]})})})}function si({app:e}){const n=()=>{e.setState(s=>({...s,welcomed:!0})),e.go("home")};return t.jsxs(be,{app:e,className:"wk-screen--welcome",children:[t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[t.jsxs("div",{className:"wk-welcome__intro",children:[t.jsx("h1",{children:"Тренировки дома"}),t.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),t.jsxs("ul",{className:"wk-welcome__benefits",children:[t.jsx("li",{children:"10–20 минут"}),t.jsx("li",{children:"Без инвентаря"}),t.jsx("li",{children:"Дома"})]})]}),t.jsx("img",{className:"wk-welcome__image",src:Ku,alt:""})]}),t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:t.jsx(q,{block:!0,onClick:n,children:"К тренировкам"})})]})}function ai({toast:e,onClose:n}){return t.jsxs(J.div,{className:"wk-toast","data-tone":e.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:ge,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(s,a)=>{(a.offset.y>30||a.velocity.y>300)&&n()},children:[e.tone==="success"&&t.jsx("span",{className:"wk-toast__check",children:t.jsx(Wn,{name:"check",size:14})}),t.jsx("span",{children:e.text}),e.action&&t.jsx("button",{type:"button",onClick:()=>{z.tap(),e.action.run(),n()},children:e.action.label})]})}function ri({app:e}){return t.jsxs("div",{className:"wk-topbar",children:[t.jsxs("span",{className:"wk-topbar__side",children:[t.jsx(xe,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>e.go("profile")}),t.jsx(xe,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>e.go("reminders"),"data-unread":e.reminders.some(n=>n.unread)||void 0})]}),t.jsx("h1",{children:"Тренировки"}),t.jsx("span",{className:"wk-topbar__side"})]})}function ui({app:e}){const{state:n,today:s,todayKey:a,week:r,weekOffset:u,setWeekOffset:l,weekDir:c,setWeekDir:d,selected:y,setSelected:m,openMonth:o}=e,{planNotice:g,setPlanNotice:f}=e,b=Da(),E=x.useId(),h=e.expanded||!n.schedule||!g?null:b?"docked":g;x.useEffect(()=>{if(!h||h==="docked")return;const S=h==="progress",D=setTimeout(()=>f(j=>j===h?S?"success":"docked":j),S?Tr:440);return()=>clearTimeout(D)},[h,f]);const p=!!n.schedule?.days?.length,B=!!oi(n,a),k=r.some(S=>S.key===y)?y:r.find(S=>S.today)?.key??r[le(s)].key,F=!!y||u!==0;return t.jsxs(be,{app:e,className:"wk-screen--home",children:[t.jsxs("div",{className:"wk-home__head",children:[t.jsx(ri,{app:e}),t.jsx(Nr,{period:Lr(r.map(S=>S.date)),days:r,selected:k,direction:c,expanded:e.expanded,onSelect:S=>m(S.key),onExpand:()=>o(k),onPage:S=>{d(S),l(u+S);const D=r.find(j=>j.key===k)?.date??Qe(r[0].date,le(s));m(ie(Qe(D,S*7)))},showToday:F,onToday:()=>{d(-Math.sign(u)),l(0),m(a)}})]}),t.jsx(bu,{id:E,children:t.jsxs("div",{className:"wk-home__main",children:[t.jsx("p",{className:"wk-sr-only",role:"status","aria-atomic":"true",children:h?h==="progress"?"Сохраняем план…":"План составлен":""}),t.jsx(Aa,{className:"wk-home__scroll",onRefresh:e.refresh,children:t.jsxs("div",{className:"wk-screen__content wk-home__content",children:[h==="docked"&&t.jsx(J.div,{className:"wk-home__notice",initial:b?!1:{height:0},animate:{height:"auto"},transition:{duration:.35,ease:[.22,.61,.36,1]},children:t.jsx("div",{className:"wk-home__notice-inner",children:t.jsx(qs,{caption:ti(n.schedule.days.length),layoutId:"plan-saved"})})}),t.jsx(ye,{mode:"popLayout",initial:!1,children:t.jsx(J.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:ge,children:k!==a?t.jsx(ci,{app:e,date:M(k),hasPlan:p}):p||B||e.todaysSessions.length>0?t.jsx(li,{app:e,planSaved:h==="docked"}):t.jsx(ii,{app:e})},k===a?"today":k)})]})}),h&&h!=="docked"&&t.jsx("div",{className:"wk-home__notice-float",children:t.jsx(qs,{phase:h,layoutId:"plan-saved"})})]})})]})}function ii({app:e}){const{go:n,setSheet:s,openAdd:a,todayKey:r}=e;return t.jsxs(t.Fragment,{children:[t.jsx(zr,{image:ku.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>s("schedule"),onOneOff:()=>a(r)}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Me,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>n("explore")})})]})}const Te=e=>e+" "+Le(e,"занятие","занятия","занятий"),Ze=(e,n)=>e.startRun(n.key,n.day,null,n.id);function Ia(e,n){const s=M(e.day),a=ie(n)===e.day,r=O[e.key];return e.status==="done"?"Выполнено · "+(a?"сегодня":ue(s).toLowerCase()):e.status==="partial"?"Выполнено "+e.entry.completed+" из "+r.moves.length+" · "+(a?"сегодня":$(s)):e.status==="missed"?"Пропущено · "+ue(s).toLowerCase():e.movedFrom?"Перенесено · "+ue(s).toLowerCase():a&&e.reminder&&e.reminder!=="off"?"Сегодня · "+(Number(e.reminder.split(":")[0])<12?"утром":"вечером")+", в "+e.reminder:e.oneOff&&!a?ue(s)+" · разовое":ys(s,n)}function et({app:e,session:n,tone:s,overline:a,action:r,onClick:u,resume:l=!0,resumeVariant:c="secondary"}){const d=O[n.key],y=n.entry,m=l&&De(y),o=n.status==="done"?d.minutes+" мин · "+y.completed+" из "+y.total+" упражнений":d.meta;return t.jsxs("div",{className:"wk-session-progress",children:[t.jsx(ps,{image:d.thumb,overline:a??Ia(n,e.today),title:d.title,caption:o,status:n.status,tone:s,action:r,onClick:u??(()=>e.openComplex(n.key,n.day,n.id))}),m&&t.jsx(ja,{variant:c,onResume:()=>e.resumeRun({...y,sessionId:n.id})})]})}function gs({session:e,onClick:n}){const s=e.status==="missed",a=(s?"Перенести занятие: ":"Управлять занятием: ")+O[e.key].title;return t.jsx(xe,{icon:s?"calendar":"more",label:a,size:44,onClick:n})}function Mn({app:e,profileFirst:n=!1}){const{go:s,state:a,openComplex:r}=e,u=a.history.find(l=>l.completed>=l.total);return t.jsxs("div",{className:"wk-card wk-group",children:[t.jsx(Me,{icon:n?"sort":"grid",title:n?"Подобрать другой комплекс":"Подборки тренировок",caption:n?void 0:"По времени и типу занятия",onClick:()=>s("explore")}),u&&!n&&t.jsx(Me,{icon:"refresh",title:"Повторить последнее занятие",caption:O[u.key].title,onClick:()=>r(u.key)}),t.jsx(Me,{icon:"profile",title:"Профиль и настройки",onClick:()=>s("profile")})]})}const oi=(e,n)=>On(e,n)[0];function Kn({app:e,day:n,items:s,compact:a=!1}){const r=n>=e.todayKey&&te(e.state,M(n),e.today).length<ae;return s.map(u=>{const l=O[u.key];return t.jsx(ps,{image:l.thumb,title:l.title,overline:"Отменено",caption:l.meta,action:r&&(a?t.jsx(xe,{icon:"refresh",label:"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,u.sessionId)}):t.jsx(q,{variant:"secondary",size:"small","aria-label":"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,u.sessionId),children:"Вернуть"}))},u.sessionId)})}function Wa({app:e,day:n,item:s,items:a=[s]}){const r=O[s.key],u=M(n);return t.jsxs(Ea,{title:"Расписание",tag:"Отменено",onEdit:()=>e.setSheet("schedule"),editLabel:"Изменить",children:[t.jsx("h3",{className:"wk-title-sm",children:$(u)}),a.length===1?t.jsxs(t.Fragment,{children:[t.jsx(ps,{image:r.thumb,title:r.title,overline:"Отменено · "+ue(u).toLowerCase(),caption:r.meta,tone:"muted"}),t.jsx("p",{className:"wk-secondary-sm",children:"Остальные занятия остаются в расписании."}),n>=e.todayKey&&t.jsx(q,{variant:"secondary",block:!0,onClick:()=>e.restoreCancelled(n,s.sessionId),children:"Вернуть занятие"})]}):t.jsx("div",{className:"wk-session-stack",children:t.jsx(Kn,{app:e,day:n,items:a})})]})}function Tn({app:e}){return e.upcoming?t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:"Ближайшее занятие"})}),t.jsx(et,{app:e,session:e.upcoming})]}):null}function li({app:e,planSaved:n}){const{state:s,today:a,todayKey:r,todaysSessions:u,upcoming:l,weekPlanned:c,weekDone:d,setSheet:y,go:m,openAdd:o,manageSession:g}=e,f=u.find(j=>j.status==="planned"),b=f,E=b?null:u.find(j=>De(j.entry)),h=On(s,r),p=u.length<ae&&t.jsx(q,{variant:"secondary",size:"medium",block:!0,icon:"plus",onClick:()=>o(r),children:u.length?"Добавить ещё занятие":"Добавить занятие"}),B=!u.length&&h[0];if(B)return t.jsxs(t.Fragment,{children:[t.jsx(Wa,{app:e,day:r,item:B,items:h}),p,t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:!0})]});const k=f&&O[f.key],F=u.length>1,S=!s.schedule&&f?.oneOff&&!F,D=t.jsx(Kr,{done:d,total:c,kind:k?.focus,caption:F?"Сегодня "+Te(u.length)+" · "+u.reduce((j,T)=>j+O[T.key].minutes,0)+" минут":k?(d?"Следующее":"Первое")+" — сегодня, "+k.minutes+" минут":l?"Следующее — "+ys(M(l.day),a).toLowerCase():"На этой неделе всё"});return t.jsxs(t.Fragment,{children:[!S&&D,t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsxs("h2",{children:[S?"Расписание":"Сегодня",F?" · "+Te(u.length):""]}),t.jsx("button",{type:"button",className:"wk-link",onClick:()=>y("schedule"),children:S?"Изменить":"Изменить план"})]}),S&&t.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),b&&t.jsx(Ur,{image:k.thumb,overline:Ia(b,a),title:k.title,caption:k.meta,onOpen:()=>Ze(e,b),onMore:()=>g(b)}),t.jsxs("div",{className:"wk-session-stack",children:[u.filter(j=>j!==b).map(j=>t.jsx(et,{app:e,session:j,resumeVariant:j===E?"primary":"secondary",action:j.status==="planned"?t.jsx(gs,{session:j,onClick:()=>g(j)}):void 0},j.id)),t.jsx(Kn,{app:e,day:r,items:h})]}),!u.length&&t.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),p]}),n&&s.limits!==""&&t.jsx(ds,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>m("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."}),t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:S})]})}function ci({app:e,date:n,hasPlan:s}){const{state:a,today:r,todayKey:u,todaysSessions:l,setSheet:c,setTarget:d,manageSession:y,showWeekDay:m,openAdd:o}=e,g=ie(n),f=te(a,n,r),b=g<u,E=l.find(N=>N.status==="planned"),h=f.filter(N=>N.status==="missed"),p=f.filter(N=>N.status==="planned"),B=f.length===1?f[0]:null,k=On(a,g),F=!f.length&&k[0];if(F)return t.jsxs(t.Fragment,{children:[t.jsx(Wa,{app:e,day:g,item:F,items:k}),t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:!0})]});const S=p.length?"Расписание":$(n),D=()=>c("schedule"),j=E&&t.jsx(Me,{icon:"body",title:"Тренировка сегодня",caption:O[E.key].title+" · "+O[E.key].minutes+" мин",onClick:()=>m(u)}),T=()=>{d({day:g,ids:h.map(N=>N.id)}),c("move")};return t.jsxs(t.Fragment,{children:[f.length?t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsx("h2",{children:S}),t.jsx("button",{type:"button",className:"wk-link",onClick:D,children:p.length?"Изменить":"Изменить план"})]}),B?.oneOff&&p.length>0&&t.jsxs("span",{className:"wk-day-card__tag",children:[$(n)," · разовое занятие"]}),t.jsxs("div",{className:"wk-session-stack",children:[f.map(N=>t.jsx(et,{app:e,session:N,resumeVariant:B?"primary":"secondary",action:h.length>1&&N.status==="missed"?t.jsx(q,{size:"compact",variant:"secondary",onClick:()=>Ze(e,N),children:"Сделать"}):N.status==="planned"?t.jsx(gs,{session:N,onClick:()=>y(N)}):void 0},N.id)),t.jsx(Kn,{app:e,day:g,items:k})]}),B?.status==="missed"&&t.jsx(q,{block:!0,onClick:()=>Ze(e,B),children:"Сделать сейчас"}),h.length>0&&t.jsx(q,{variant:"secondary",block:!0,onClick:T,children:h.length===1?"Перенести на другой день":h.length===2?"Перенести оба занятия":"Перенести все занятия"}),!b&&f.length<ae&&t.jsx(q,{block:!0,size:"medium",variant:"secondary",onClick:()=>o(g),children:"Добавить ещё занятие"})]}):t.jsxs(Ea,{title:S,onEdit:D,tag:$(n)+" · без тренировки",caption:s?"Обычные дни занятий · "+Ta(a.schedule.days):"Расписание ещё не составлено",children:[!b&&t.jsx(q,{variant:"secondary",block:!0,onClick:()=>o(g),children:"Добавить занятие"}),j&&t.jsxs(t.Fragment,{children:[t.jsx("hr",{className:"wk-divider"}),j]})]}),f.length>0&&j&&t.jsx("div",{className:"wk-card wk-group",children:j}),!f.length&&t.jsx(Tn,{app:e}),t.jsx(Mn,{app:e,profileFirst:p.length>0})]})}function di({app:e}){const{state:n,today:s,todayKey:a,notify:r,selected:u,setSelected:l,monthOffset:c,setMonthOffset:d,monthDir:y,setMonthDir:m,moving:o,setMoving:g,closeMonth:f,manageSession:b,moveSessions:E,selectSessions:h,openAdd:p,movedHint:B,setMovedHint:k}=e,F=x.useRef(null),S=Br()&&!e.sheet;fu(F,S,f);const D=new Date(s.getFullYear(),s.getMonth()+c,1),j=ie(D).slice(0,7),T=u?.startsWith(j)?u:c===0?a:ie(D),N=Yr(n,s,D.getFullYear(),D.getMonth()),v=M(T),C=te(n,v,s),V=C[0],K=On(n,T),R=C.length+K.length>1,H=R?null:V,Z=H&&De(H.entry),ne=H&&(H.status==="planned"&&T===a||H.status==="missed"),W=T>=a&&C.length<ae,de=K.length>0,me=Y=>{k(null),m(Y),d(c+Y);const ee=new Date(D.getFullYear(),D.getMonth()+Y,1),pe=new Date(ee.getFullYear(),ee.getMonth()+1,0).getDate();ee.setDate(Math.min(v.getDate(),pe)),l(ie(ee)),o&&g({...o,to:void 0,count:void 0})};function U(Y){if(k(null),o){if(Y.key<a||Y.key===o.day)return z.warning(),r("Выберите другой день"),!1;const ee=h(o.day,o.ids).length;if(Y.count+ee>ae)return z.warning(),r("На этот день можно запланировать до трёх занятий"),!1;g({...o,to:Y.key,count:Y.count})}return l(Y.key),!0}return t.jsxs(J.div,{ref:F,role:"dialog","aria-modal":S||void 0,"aria-label":"Календарь на месяц",inert:!S,"aria-hidden":!S||void 0,tabIndex:-1,className:"wk-month-layer",style:{"--wk-month-rows":N.length},"data-moving":!!o||void 0,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[t.jsx("div",{className:"wk-month-layer__backdrop",onClick:f,"aria-hidden":"true"}),t.jsxs(J.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:ge,children:[t.jsx(xe,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:f}),t.jsx(Rr,{surface:!0,onClick:()=>{m(-Math.sign(c)),d(0),o||k(null),U({key:a,count:e.todaysSessions.length})||(g({...o,to:void 0,count:void 0}),l(a))}})]}),t.jsx(ye,{children:o&&t.jsxs(_r,{onCancel:()=>g(null),children:["Выберите новый день для занятия ",$(M(o.day))]},"banner")}),t.jsxs(J.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:ge,children:[t.jsx(Pr,{title:qr[D.getMonth()]+" "+D.getFullYear(),weeks:N,selected:T,onSelect:U,direction:y,attention:B&&{day:B.day,text:"Перенесли с "+$(M(B.from))+" на "+$(M(B.day))},onPrev:c>-6?()=>me(-1):void 0,onNext:c<12?()=>me(1):void 0}),t.jsx(J.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(Y,ee)=>{(ee.offset.y<-50||ee.velocity.y<-400)&&(z.tap(),f())},children:t.jsx(Ar,{expanded:!0,onClick:f})})]}),t.jsx(ke,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:o?o.to&&t.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[o.count>0&&t.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",Te(o.count),"."]}),t.jsxs(q,{block:!0,onClick:()=>E(o,o.to),children:["Перенести на ",$(M(o.to))]})]}):t.jsx(Mr,{dayKey:T,variant:V?.status??"free",dateLabel:ue(v)+(T===a?" · сегодня":""),title:de?"Занятие отменено":"Свободный день",caption:de?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",iconActions:R,onStart:ne&&!Z?()=>Ze(e,H):void 0,onResume:Z?()=>e.resumeRun({...H.entry,sessionId:H.id}):void 0,onAdd:W?()=>p(T):void 0,children:(V||de)&&t.jsxs("div",{className:"wk-session-stack",children:[C.map(Y=>t.jsx(et,{app:e,session:Y,resume:!1,action:Y.status==="planned"||Y.status==="missed"||R&&De(Y.entry)?t.jsx(mi,{app:e,session:Y,compact:R}):void 0},Y.id)),t.jsx(Kn,{app:e,day:T,items:K,compact:!0})]})})})]})}function mi({app:e,session:n,compact:s}){const a=s&&De(n.entry),r=s&&(n.status==="missed"||n.status==="planned"&&n.day===e.todayKey),u=n.status==="planned"||n.status==="missed";return a||r||u?t.jsxs("div",{className:"wk-session-actions",children:[(a||r)&&t.jsx(xe,{icon:"play",label:(a?"Продолжить тренировку: ":"Начать тренировку: ")+O[n.key].title,onClick:()=>a?e.resumeRun({...n.entry,sessionId:n.id}):Ze(e,n)}),u&&t.jsx(gs,{session:n,onClick:()=>e.manageSession(n,n.status==="missed"?"move":"manage")})]}):null}function pi({app:e}){const{state:n,today:s,plan:a,back:r,setSheet:u,startRun:l,view:c,toggleSaved:d,notify:y,go:m}=e,o=O[c?.key]??a,g=c?.day?M(c.day):null,f=g&&te(n,g,s).find(S=>S.id===c.sessionId),b=f&&De(f.entry),E=f&&f.day>e.todayKey,h=x.useRef(null),{scrollY:p}=Hu({container:h}),B=Ce(p,[0,300],[0,90]),k=Ce(p,[-120,0,300],[1.15,1,1.04]),F=async()=>{try{if(Os.isEmbedded()){await Os.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:o.title,url:location.href});return}}catch{}y("Поделиться можно из приложения ВКонтакте")};return t.jsxs(be,{app:e,className:"wk-screen--complex",onBack:r,children:[t.jsxs(ke,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:h,children:[t.jsx(Or,{image:o.cover,title:o.title,onBack:r,onShare:F,liked:n.saved.includes(o.key),onLike:()=>d(o.key),overline:c?.forSchedule?"Подбор для расписания":g?ys(g,s):"Разовое занятие",imageStyle:{y:B,scale:k},tags:[{icon:"clock",label:o.minutes+" мин"},{label:o.moves.length+" "+Le(o.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),t.jsxs("section",{className:"wk-complex__sheet",children:[n.limits&&t.jsx(ds,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>m("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),t.jsxs("div",{className:"wk-complex__head",children:[t.jsx("h2",{children:"Упражнения"}),t.jsxs("span",{className:"wk-caption",children:[o.moves.length," · ",o.minutes," мин"]})]}),o.moves.map((S,D)=>t.jsx(Vr,{index:D,image:S.poster,title:S.name,dose:S.dose+" · ~"+S.estimate+" мин",onClick:()=>u("technique:"+S.id)},S.id))]})]}),t.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?t.jsx(q,{block:!0,onClick:()=>e.chooseScheduleComplex(o.key),children:"Выбрать для расписания"}):E?t.jsx(q,{block:!0,onClick:()=>e.manageSession(f),children:"Управлять занятием"}):b?t.jsx(q,{block:!0,onClick:()=>e.resumeRun({...f.entry,sessionId:f.id}),children:"Продолжить тренировку"}):t.jsx(q,{block:!0,onClick:()=>f?.status==="done"?l(o.key):l(o.key,c?.day??void 0,null,c?.sessionId),children:f?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function hi({app:e}){const{run:n,setRun:s,finishRun:a,setSheet:r,sheet:u,mediaState:l,plan:c,returnToComplex:d}=e,[y,m]=x.useState(l),[o,g]=x.useState(null),[f,b]=x.useState(null),E=O[n.key]??c,h=x.useMemo(()=>Yn(E),[E]),p=h[Math.min(n.step,h.length-1)],B=fs(h,n.completed,n.step,n.completedSides),k=h[B],{move:F}=p,S=n.phase==="rest",D=S?k??p:p,j=!!D.move.seconds,T=n.reps??da(F).value,N=n.left??(S?Be:F.seconds??0),v=D.move.poster,C=y??(f===v?"error":o===v?"ready":"loading"),V=n.paused||!!u||C!=="ready",K=()=>{m(void 0),b(null),g(null)},R=()=>d(E.key,n.day,n.sessionId),H=x.useRef(!1);x.useEffect(()=>{if(V||n.finished)return;const I=setTimeout(()=>s(se=>fi(se,h)),1e3);return()=>clearTimeout(I)},[n,V,h,s]),x.useEffect(()=>{n.done&&!n.finished&&a({...n,done:void 0})},[n,a]);const Z=I=>{z.select(),s(se=>yi(se,h,I))},ne=()=>{z.success(),s(I=>Ln(I,h,!0))},W=()=>s(I=>Ln(I,h,!1)),de=()=>{z.tap(),s(I=>({...I,phase:"work",step:B,left:null,reps:null,timedStarted:!1}))},me=I=>I.reduce((se,Ve)=>se+Ve.estimate,0),U=me(E.moves.slice(p.index+(S?1:0)))/me(E.moves),Y=Math.max(1,Math.round(Math.min(E.minutes-n.elapsed/60,E.minutes*U))),ee=!k||k.move.id===F.id&&p.index===E.moves.length-1,pe=E.moves.length+" "+Le(E.moves.length,"упражнение","упражнения","упражнений")+" · "+E.minutes+" мин",Fe=Pn(n.elapsed)+" · "+(ee&&!S?"почти готово":"осталось ~"+Y+" мин"),Ne=S?k?.index??p.index:p.index,Oe=n.completedSides.filter(I=>h[I]?.move.id===F.id).length,zn=S?0:j?(Oe+Math.max(0,1-N/F.seconds))/p.sides:.35,re=k,$n=re&&re.move.id===D.move.id?"Затем":"Далее";return t.jsxs(be,{app:e,className:"wk-screen--player"+(C==="ready"?"":" wk-screen--player-unavailable"),children:[(C==="ready"||C==="loading"&&!y)&&t.jsx("div",{className:"wk-player__artwork",hidden:C!=="ready",children:t.jsx($s,{image:v,playing:!V,alt:D.move.name,onLoad:()=>g(v),onError:()=>b(v)})}),t.jsx(Xr,{title:C!=="ready"?E.title:S?"Отдых":`Упражнение ${p.index+1} из ${E.moves.length}`,subtitle:C!=="ready"?pe:Fe,total:E.moves.length,current:Ne,value:zn,completed:E.moves.flatMap((I,se)=>n.completed.includes(I.id)?[se]:[]),onClose:C==="ready"?()=>r("pause"):R,onMore:C==="ready"?()=>r("pause"):void 0,closeLabel:C!=="ready"?"Закрыть":void 0}),t.jsxs(ke,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":C==="loading"||void 0,children:[t.jsxs(J.div,{className:"wk-player__stage",drag:C==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{H.current=!0},onDragEnd:(I,se)=>{setTimeout(()=>{H.current=!1},80),Cr(se.offset.x,se.velocity.x,70,500)&&(se.offset.x<0?S?de():k?Z(B):W():(n.step>0||S)&&Z(S?n.step:n.step-1))},onTap:()=>{H.current||C!=="ready"||(z.tap(),r("pause"))},children:[C!=="ready"&&t.jsx($s,{state:C}),S&&t.jsxs(J.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",D.index+1," из ",E.moves.length]}),re&&!S&&C==="ready"&&t.jsx(Jr,{label:$n,image:re.move.poster,title:re.move.id===D.move.id?re.side:re.move.name,dose:re.move.dose})]}),C==="loading"?t.jsx(Qr,{}):C==="error"?t.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[t.jsx("h2",{className:"wk-player__name",children:E.title}),t.jsx("p",{className:"wk-secondary-sm",children:pe})]}):t.jsx("section",{className:"wk-player__sheet",children:t.jsx(ye,{mode:"wait",initial:!1,children:t.jsx(J.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:S?t.jsxs(t.Fragment,{children:[t.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",D.move.dose]}),t.jsx("h2",{className:"wk-player__name",children:D.move.name}),t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Gs,{seconds:N,total:n.restTotal??Be,caption:"отдых"}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",D.move.prep?" "+D.move.prep:""]}),t.jsx(q,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(I=>({...I,left:(I.left??Be)+10,restTotal:(I.restTotal??Be)+10})),children:"10 сек"})]})]})]}):t.jsxs(t.Fragment,{children:[p.side&&t.jsx("span",{className:"wk-caption",children:p.side}),t.jsx("h2",{className:"wk-player__name",children:F.name}),j?t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Gs,{seconds:N,total:F.seconds,caption:"из "+Pn(F.seconds).replace(/^0/,"")}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsx("p",{className:"wk-secondary-sm",children:F.tip}),t.jsx(q,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(I=>({...I,left:(I.left??F.seconds)+10})),children:"10 сек"})]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Zr,{onClick:()=>r("technique:"+F.id),children:F.tip}),t.jsx(eu,{value:T,unit:"раз",label:da(F).label,onMinus:T>1?()=>s(I=>({...I,reps:T-1})):void 0,onPlus:()=>s(I=>({...I,reps:T+1}))})]})]})},n.step+n.phase)})})]}),C==="error"&&t.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[t.jsx(q,{block:!0,onClick:K,children:"Повторить"}),t.jsx(q,{block:!0,variant:"secondary",onClick:R,children:"Вернуться к комплексу"})]}),C==="ready"&&t.jsx("div",{className:"wk-player__footer",children:t.jsx(tu,{action:S?"Начать сейчас":j?n.paused?"Продолжить":"Пауза":ee&&!k?"Завершить":"Готово",variant:!S&&j&&!n.paused?"dark":"primary",onAction:S?de:j?()=>s(I=>({...I,paused:!I.paused})):ne,onPrev:n.step>0||S?()=>Z(S?n.step:n.step-1):void 0,onNext:S?de:k?()=>Z(B):W})})]})}function fi(e,n){const s={...e,elapsed:e.elapsed+1},a=n[e.step];if(e.phase==="rest"){const r=(e.left??Be)-1;return r===3&&z.tap(),r<=0?{...s,phase:"work",step:fs(n,e.completed,e.step,e.completedSides),left:null,reps:null,restTotal:null,timedStarted:!1}:{...s,left:r}}if(a.move.seconds){const r=(e.left??a.move.seconds)-1;return r<=0?(z.success(),Ln(s,n,!0)):{...s,left:r,timedStarted:!0}}return s}function Ln(e,n,s){const a=n[e.step],r=s?[...new Set([...e.completedSides,e.step])]:e.completedSides,l=s&&n.every((m,o)=>m.move.id!==a.move.id||r.includes(o))?[...new Set([...e.completed,a.move.id])]:e.completed,c=fs(n,l,e.step,r),d=n[c],y={...e,completed:l,completedSides:r,timedStarted:!1};return d?d.move.id===a.move.id?{...y,step:c,phase:"work",left:null,reps:null}:{...y,phase:"rest",left:Be,restTotal:Be,reps:null}:{...y,done:!0}}function yi(e,n,s){const a=Math.max(0,Math.min(n.length-1,s));return{...e,step:a,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}}function gi({app:e}){const{state:n,setState:s,home:a,run:r,resumeRun:u,toggleSaved:l,todaysSessions:c,weekDone:d,weekPlanned:y}=e,m=O[r.key],[o,g]=x.useState(null),[f,b]=x.useState([]),[E,h]=x.useState(!1),p=m.moves.length,B=r.completed.length,k=Ma(r),F={day:r.day,key:r.key,sessionId:r.sessionId,completed:B,total:p,checkpoint:k},S=B===p?"done":k?"partial":"none",D=M(r.day),j=d,T=c.find(R=>R.status==="planned"&&R.id!==r.sessionId),N=S==="done"?[{value:m.minutes,label:"минут"},{value:B+"/"+p,label:"упражнений"},{value:j+" из "+(y||1),label:"за неделю"}]:[{value:B+"/"+p,label:"упражнений"},{value:Math.round(B/p*100)+"%",label:"комплекса"},{value:j+" из "+(y||1),label:"за неделю"}],v=o==="hard"&&!E,C=(R=o,H=f)=>{h(!0),z.success(),s(Z=>({...Z,history:Z.history.map(ne=>(r.sessionId?ne.sessionId===r.sessionId:ne.day===r.day&&ne.key===r.key)?{...ne,load:R,reasons:H}:ne)}))},V=R=>{g(R),R!=="hard"&&setTimeout(()=>C(R,[]),450)},K=t.jsx(q,{block:!0,variant:"tertiary",onClick:()=>l(m.key),children:n.saved.includes(m.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return t.jsxs(be,{app:e,className:"wk-screen--result",onBack:a,children:[t.jsxs("header",{className:"wk-navbar",children:[t.jsx(xe,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:a}),t.jsx("h1",{children:"Результат"}),t.jsx("span",{})]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[t.jsxs("div",{className:"wk-screen__content",children:[t.jsx(ye,{initial:!1,children:!v&&t.jsxs(J.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:ge,children:[t.jsx(nu,{status:S,date:ue(D),plan:m.title,metrics:N,completed:B,total:p,note:S==="done"?"Тренировка отмечена в календаре.":S==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),k&&t.jsx(ja,{onResume:()=>u(F)})]},"card")}),!v&&S==="done"&&T&&t.jsxs("section",{className:"wk-card wk-result-next",children:[t.jsx("h2",{children:"Сегодня ещё одно занятие"}),t.jsx(et,{app:e,session:T,tone:"muted",overline:T.reminder&&T.reminder!=="off"?"Сегодня · в "+T.reminder+", можно раньше":"Сегодня"})]}),S!=="none"&&t.jsx(su,{state:E?"thanks":o==="hard"?"details":"question",load:o,onLoad:V,reasons:f,onReason:R=>b(H=>H.includes(R)?H.filter(Z=>Z!==R):[...H,R])})]}),!v&&t.jsx("div",{className:"wk-result__incomplete-actions",children:K})]}),(S==="done"||v)&&t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:v?t.jsx(q,{block:!0,onClick:()=>C(),children:"Готово"}):t.jsx(q,{block:!0,onClick:a,children:"К тренировкам"})})]})}function xi({app:e}){const{state:n,setState:s,today:a,sheet:r,setSheet:u,notify:l,draft:c,pickerDraft:d,go:y}=e,m=O[c.current?.planKey??n.schedule?.key]??e.plan,[o,g]=x.useState(c.current?.days??n.schedule?.days??[le(a)]),[f,b]=x.useState(!!(n.schedule||c.current)),E=r==="reminder-mode",h=D=>{b(!0),g(j=>j.includes(D)?j.filter(T=>T!==D):[...j,D])},p=()=>{c.current=null,u(null)},B={days:o.slice().sort(),key:m.key},{conflicts:k}=zs(n,B,a),F=()=>{!o.length||k.length||(s(D=>{const j=zs(D,B,a);return j.conflicts.length?D:{...j.next,focus:m.focus,minutes:m.minutes}}),p(),z.success(),n.schedule?l("Расписание сохранено: "+ei(o)):(e.expanded&&e.closeMonth(),e.screen!=="home"&&e.home(),e.setPlanNotice("progress")))},S=D=>{s(j=>({...j,reminderMode:D})),u("schedule")};return t.jsx(Se,{title:E?"Напоминания":"Расписание",onClose:p,divider:!1,onBack:E?()=>u("schedule"):void 0,footer:!E&&t.jsx(Ee,{primary:n.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:F,disabled:!o.length||k.length>0}),children:E?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Когда напомнить?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления». Настройка «Не напоминать» действует на все занятия."})]}),t.jsx(mu,{detailed:!0,selected:us(n).id,onSelect:S})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"В какие дни занимаемся?"}),t.jsx("p",{className:"wk-secondary-sm",children:n.schedule?"Сейчас "+n.schedule.days.length+" "+Le(n.schedule.days.length,"день","дня","дней")+" в неделю: "+Ta(n.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),t.jsxs("div",{className:"wk-weekday-block",children:[t.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:Vn.map((D,j)=>t.jsx(yu,{label:D,fullLabel:ms[j],selected:o.includes(j),onToggle:()=>h(j)},D))}),t.jsx(gu,{active:!f&&!E&&o.length===1,column:le(a)}),!o.length&&t.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),k.length>0&&t.jsxs("p",{className:"wk-move-warning",role:"status",children:["Уже есть 3 занятия ",k.map(D=>$(M(D))).join(", "),". Освободите место в календаре или выберите другие дни."]}),t.jsxs("div",{children:[t.jsx(Je,{label:"Комплекс",value:m.title+" · "+m.minutes+" мин",image:m.cover,onClick:()=>{c.current={days:o,planKey:m.key},d.current=null,u(null),y("schedule-picker")}}),t.jsx(Je,{label:"Напоминания",value:us(n).label,icon:"profile-bell",divider:!1,onClick:()=>u("reminder-mode")})]})]})})}function cs({options:e,selected:n,onSelect:s}){const a=x.useId();return t.jsx("div",{className:"wk-sheet-choices",children:e.map(r=>t.jsx(ba,{name:a,value:r.id,title:r.label??r.title,caption:r.caption,selected:n===r.id,onSelect:()=>{z.select(),s(r.id)},mark:!1},r.id))})}const xs=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(e,n)=>e.minutes-n.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(e,n)=>n.minutes-e.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(e,n)=>e.moves.length-n.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(e,n,s)=>Number(s.includes(n.key))-Number(s.includes(e.key))}];function Oa(e,n=e.sort){const{exploreFilter:s,state:a}=e,r=xs.find(u=>u.id===n).compare;return Hn.filter(u=>s===10?u.minutes<=10:!s||u.focus===s).sort((u,l)=>r(u,l,a.saved)||u.minutes-l.minutes||l.focus.localeCompare(u.focus))}const Va=e=>e+" "+Le(e,"комплекс","комплекса","комплексов");function Si({app:e}){const{back:n,go:s,setSheet:a,exploreFilter:r,setExploreFilter:u,sort:l,openComplex:c}=e,d=Oa(e),y=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:n,children:[t.jsx(hs,{title:"Подборки тренировок",onBack:n,action:t.jsx(xe,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>s("saved")})}),t.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[t.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>a("sort"),"aria-haspopup":"dialog",children:[t.jsx(Wn,{name:"sort",size:20}),xs.find(m=>m.id===l).label]}),t.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),y.map(([m,o])=>t.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":r===m,onClick:()=>u(m),children:o},m??"all"))]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:Va(d.length)})}),d.map(m=>t.jsx(wa,{image:m.thumb,title:m.title,caption:m.meta,right:m.focus==="balance",onClick:()=>c(m.key)},m.key))]}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Me,{icon:"info",title:"Как выбрать комплекс",onClick:()=>a("collection-help")})})]})]})}function ki({app:e}){const{state:n,back:s,openComplex:a,toggleSaved:r}=e,u=n.saved.map(l=>O[l]).filter(Boolean);return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:s,children:[t.jsx(hs,{title:"Сохранённые",onBack:s}),t.jsx(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:u.length?t.jsx("section",{className:"wk-section",children:u.map(l=>t.jsx(wa,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>a(l.key),action:t.jsx(xe,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>r(l.key)})},l.key))}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-saved-empty",children:[t.jsx(Wn,{name:"heart",size:32}),t.jsx("h2",{children:"Пока ничего не сохранено"}),t.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),t.jsx(q,{block:!0,variant:"secondary",onClick:s,children:"К подборкам"})]})})]})}function vi({app:e}){const[n,s]=x.useState(e.sort),a=()=>e.setSheet(null);return t.jsxs(Se,{title:"Сортировка",onClose:a,divider:!1,footer:t.jsx(Ee,{primary:"Показать "+Va(Oa(e,n).length),onPrimary:()=>{e.setSort(n),a()}}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Как показать комплексы?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),t.jsx(cs,{options:xs,selected:n,onSelect:s})]})}const ma=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],wi=e=>e.startsWith("0")?e.slice(1):e;function ji({app:e}){const{state:n,today:s,todayKey:a,selected:r,target:u,sheet:l,setSheet:c,commitExtra:d}=e,y=u?.day??r??a,m=M(y),o=y===a,g=te(n,m,s),f=g[0]&&O[g[0].key],b=o&&!f&&!n.schedule,[E,h]=x.useState(o&&f?.focus==="body"?"balance":e.plan.focus),[p,B]=x.useState(b&&e.plan.minutes===10),[k,F]=x.useState(o&&f?"19:00":"09:00"),S=Hn.find(R=>R.focus===E),D=p?O[E+"-10"]:S,j=l==="add-plan",T=l==="add-reminder",N=us(n).id==="off",v=o&&f,C=Ca.map(R=>v?{...R,caption:R.id===f.focus?"Повторить ещё раз":R.id==="balance"?"Мягко разгрузит после силового":R.caption}:R);o&&f?.focus==="body"&&C.reverse();const V=()=>c(null),K=b?"Разовое занятие":o?f?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+$(m);return t.jsx(Se,{title:T?"Напоминание":j?"Подобрать комплекс":K,onClose:V,onBack:T||j?()=>c("add"):void 0,divider:!1,footer:!T&&t.jsx(Ee,{primary:j?"Выбрать комплекс":b?"Добавить занятие":"Добавить на "+(o?"сегодня":$(m)),disabled:g.length>=ae,onPrimary:()=>j?c("add"):d(y,D.key,k)}),children:T?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Когда напомнить?"})}),t.jsx(cs,{options:ma,selected:k,onSelect:R=>{F(R),c("add")}})]}):b&&!j?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsxs("h3",{children:["Занятие на ",$(m),", ",ms[le(m)]]}),t.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),t.jsxs("div",{children:[t.jsx(Je,{label:"Комплекс",value:D.title+" · "+D.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),t.jsx(Je,{label:"Напоминание",trailing:N?"none":"chevron",value:N?"Выключены в настройках":ma.find(R=>R.id===k).label,icon:"profile-bell",onClick:N?void 0:()=>c("add-reminder"),divider:!1})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:j?"Что хотите потренировать?":o?"Что добавим на сегодня?":"Что потренируем?"}),t.jsx("p",{className:"wk-secondary-sm",children:j?"Все комплексы — дома и без инвентаря":f?"Уже есть: "+g.map(R=>O[R.key].title+" · "+O[R.key].minutes+" мин").join(", "):o?"Разовое занятие на сегодня":"Только "+Hr[le(m)]+" — недельный план не изменится"})]}),t.jsx(cs,{options:C,selected:E,onSelect:h}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[t.jsx("button",{type:"button","aria-pressed":p,onClick:()=>{z.select(),B(!0)},children:"10 минут"}),t.jsxs("button",{type:"button","aria-pressed":!p,onClick:()=>{z.select(),B(!1)},children:[S.minutes," минут"]})]}),!j&&t.jsx(Je,{label:"Напоминание",trailing:N?"none":"chevron",value:N?"Выключены в настройках":k==="off"?"Не напоминать":(o?"Сегодня":$(m))+" в "+wi(k),icon:"profile-bell",onClick:N?void 0:()=>c("add-reminder"),divider:!1})]})})}function Ei({app:e}){const{state:n,setSheet:s,openComplex:a}=e,[r,u]=x.useState(n.focus),[l,c]=x.useState(n.minutes),d=Hn.find(o=>o.focus===r),y=l===10?10:d.minutes,m=x.useId();return t.jsxs(Se,{title:"Подобрать комплекс",divider:!1,onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Посмотреть комплекс",onPrimary:()=>a(r+"-"+y,null)}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Что хотите потренировать?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),t.jsx("div",{children:[...Ca].reverse().map(o=>t.jsx(ba,{name:m,value:o.id,title:o.title,caption:o.caption,selected:r===o.id,onSelect:()=>{z.select(),u(o.id)}},o.id))}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-chip-row",children:[t.jsx(is,{selected:y===10,onClick:()=>c(10),children:"10 минут"}),t.jsxs(is,{selected:y!==10,onClick:()=>c(d.minutes),children:[d.minutes," минут"]})]})]})}function Di({app:e}){const{back:n,setSheet:s,openComplex:a,draft:r,pickerDraft:u}=e,[l,c]=x.useState(u.current?.key??r.current?.planKey??e.plan.key),[d,y]=x.useState(u.current?.filter??null),m=O[l],o=!d||m.minutes===d,g=x.useId(),f=()=>{n(),s("schedule")},b=p=>{y(p),u.current={key:l,filter:p}},E=p=>{c(p),u.current={key:p,filter:d}},h=()=>{r.current={...r.current,planKey:l},f()};return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:f,children:[t.jsx(hs,{onBack:f}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[t.jsxs("div",{className:"wk-schedule-picker__intro",children:[t.jsx("h1",{children:"Выберите комплекс"}),t.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),t.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(p=>t.jsx(is,{selected:d===p,onClick:()=>b(p),children:p?p+" мин":"Все"},p??"all"))}),t.jsx("div",{className:"wk-schedule-picker__list",children:Hn.filter(p=>!d||p.minutes===d).map(p=>t.jsx(Wr,{name:g,value:p.key,title:p.title,image:Ju[p.key],minutes:p.minutes,meta:p.meta.split(" · ")[1]+" · "+(p.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:p.key===l,onSelect:()=>E(p.key),onPreview:()=>a(p.key,null,null,!0)},p.key))})]}),t.jsx("div",{className:"wk-sticky-cta",children:t.jsx(q,{block:!0,disabled:!o,onClick:h,children:o?`Выбрать · ${m.minutes} мин`:"Выберите комплекс"})})]})}function bi({app:e}){const{state:n,today:s,todayKey:a,setSheet:r,sheet:u,target:l,setMoving:c,moveSessions:d,selectSessions:y,openMonth:m,expanded:o}=e,g=l?.day??a,f=M(g),b=u==="move",[E,h]=x.useState(null),p=y(g,l?.ids),B=p[0],k=B&&O[B.key],F={day:g,ids:p.map(C=>C.id)},S=p.length>1,D=g<a?s:Qe(f,1),j=Array.from({length:3},(C,V)=>Qe(D,V)),T=j.every(C=>_n(C,f)===0),N=E?te(n,M(E),s).length:0,v=()=>r(null);return t.jsxs(Se,{title:b?S?"Перенести занятия":"Перенести занятие":ue(f),onClose:v,divider:!1,onBack:b&&e.moveParent.current?()=>{h(null),r("manage")}:void 0,footer:b&&t.jsx(Ee,{primary:E?"Перенести на "+$(M(E)):"Выберите день",disabled:!E||!B,onPrimary:()=>d(F,E)}),children:[k?t.jsx(xu,{image:k.thumb,overline:b?ue(f):void 0,title:S?Te(p.length):k.title,caption:S?p.map(C=>O[C.key].title).join(" · "):(B.status==="missed"?"Пропущено · ":"Запланировано · ")+k.minutes+" мин"}):t.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),B&&(b?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"На какой день?"}),t.jsx("p",{className:"wk-secondary-sm",children:T?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),t.jsxs("div",{className:"wk-date-options",children:[j.map(C=>{const V=ie(C),K=te(n,C,s).length,R=K+p.length>ae;return t.jsx(Js,{weekday:Vn[le(C)],date:C.getDate(),state:R?"busy":E===V?"selected":"free",note:K?Te(K):void 0,onClick:()=>h(V)},V)}),t.jsx(Js,{state:"other",onClick:()=>{v(),c(F),o||m(g)}})]}),N>0&&t.jsxs("p",{className:"wk-move-warning",children:[t.jsx(Wn,{name:"info",size:18}),"На ",$(M(E))," уже запланировано ",Te(N),"."]})]}):t.jsxs("div",{className:"wk-action-list",children:[t.jsx(Qs,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>r("move")}),t.jsx(Qs,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>e.manageSession(B,"confirm-cancel")})]}))]})}function Ci({app:e}){const n=e.target?.day??e.todayKey,s=e.selectSessions(n,e.target?.ids)[0],a=()=>e.setSheet(null);return s?t.jsxs(Su,{title:"Отменить занятие "+$(M(n))+"?",onCancel:a,onConfirm:()=>e.cancelSession(n,s.id),children:[ue(M(n))," · ",O[s.key].title,". Остальные дни плана останутся."]}):null}function Bi({app:e}){const{run:n,setRun:s,setSheet:a,finishRun:r}=e,u=O[n.key],l=Yn(u),c=l[n.step],d=n.left??c.move.seconds,y=()=>{a(null),s(m=>({...m,paused:!1}))};return t.jsx(Se,{onClose:y,label:"Тренировка на паузе",header:t.jsxs("header",{className:"wk-pause-header",children:[t.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),t.jsx("h2",{children:"Тренировка на паузе"}),t.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",u.moves.length," · прошло ",Pn(n.elapsed),c.move.seconds&&n.phase==="work"?" · таймер остановлен на "+Pn(d).replace(/^0/,""):""]})]}),footer:t.jsxs(ke,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[t.jsx(q,{block:!0,onClick:y,children:"Продолжить"}),t.jsx(q,{block:!0,variant:"secondary",onClick:()=>{a(null),s(m=>({...m,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}))},children:"Начать упражнение заново"}),t.jsx(q,{block:!0,variant:"secondary",onClick:()=>{a(null),s(m=>({...Ln(m,l,!1),paused:!1}))},children:"Пропустить упражнение"}),t.jsx(q,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>r(n),children:"Завершить тренировку"})]})})}function Fi({app:e,id:n}){const{setSheet:s}=e,a=Object.values(O).flatMap(r=>r.moves).find(r=>r.id===n);return t.jsxs(Se,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>s(null)}),children:[t.jsxs("div",{className:"wk-technique__heading",children:[t.jsx("h3",{children:a.name}),t.jsx("p",{className:"wk-secondary-sm",children:a.dose})]}),t.jsx("img",{className:"wk-technique__media",src:a.poster,alt:a.name}),t.jsx("ol",{className:"wk-technique__steps",children:a.steps.map((r,u)=>t.jsx(J.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...ge,delay:.1+u*.05},children:r},r))})]})}La.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},initialPlanNotice:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const G="2026-12-03",_={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},Ss={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},Ni={..._,history:[]},ks={..._,history:[{day:G,key:"body-20",completed:5,total:5},..._.history]},vs={key:"body-20",day:G,sessionId:"schedule:"+G},Ie={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},We={..._,addedSessions:{[G]:[Ie]}},Ri={reminderUpdates:[{id:"streak-example",type:"streak",created:G,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:_.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},ce={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:G,sessionId:vs.sessionId,paused:!1,loading:!1},Un=e=>({...ce,completed:e,finished:!0,paused:!0}),Ui={title:"Сценарии/Мини-приложение",component:La,decorators:[Fr],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:G,persist:!1,insets:{top:47,bottom:34}}},P=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),lt={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:P("225-46")},ct={name:"1.2 · Главная до настройки",args:{initialState:{}}},dt={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Ke={name:"1.4 · Сегодня и завтра",args:{initialState:_},parameters:P("229-362")},mt={name:"1.8 · Виджет «План составлен»",args:{initialState:Ni,initialPlanNotice:"docked"},parameters:P("230-5867")},pt={name:"1.8 · Анимация сохранения плана",args:{initialState:{},initialSheet:"schedule"},parameters:P("1079-20486")},ht={name:"1.9 · Месяц",args:{initialState:_,initialScreen:"month"}},ft={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},yt={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:_},parameters:P("230-7038")},Ue={name:"2.1 · Комплекс",args:{initialState:_,initialScreen:"complex",initialView:vs},parameters:P("849-15315")},gt={name:"2.11 · Комплекс · прокрутка до упражнений",args:Ue.args,parameters:P("849-15430"),play:({canvasElement:e})=>{const n=e.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},ze={name:"2.2 · Упражнение на повторы",args:{initialState:_,initialScreen:"player",initialRun:ce}},xt={name:"2.3 · Отдых между упражнениями",args:{initialState:_,initialScreen:"player",initialRun:{...ce,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},St={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:1,elapsed:151,completed:["1689"]}},parameters:P("858-15747")},kt={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:2,elapsed:340,completed:["1689","3132"]}},parameters:P("858-15810")},vt={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:_,initialRun:{...ce,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:P("858-15874")},wt={name:"2.7 · Упражнение на время",args:{initialState:_,initialScreen:"player",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},jt={name:"2.18 · Пауза",args:{initialState:_,initialScreen:"player",initialSheet:"pause",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},Et={name:"2.13 · Тренировка загружается",args:{initialState:_,initialScreen:"player",initialRun:ce,mediaState:"loading"}},Dt={name:"2.12 · Тренировка не загрузилась",args:{initialState:_,initialScreen:"player",initialRun:ce,mediaState:"error"}},bt={name:"2.8 · Результат и оценка",args:{initialState:ks,initialScreen:"result",initialRun:Un(["1689","3132","0659","1373","1407"])}},Ct={name:"2.9 · Занятие выполнено",args:{initialState:ks}},Bt={name:"2.14 · Занятие без выполнения",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:Un([])}},Ft={name:"2.15 · Частично выполнено",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:Un(["1689","3132"])}},Nt={name:"3.2 · Свободный день",args:{initialState:_,initialScreen:"month",initialSelected:"2026-12-07"},parameters:P("846-14190")},Rt={name:"3.13 · Выбран свободный день",args:{initialState:_,initialSelected:"2026-12-05"}},_t={name:"3.11 · Следующая неделя",args:{initialState:_,initialSelected:"2026-12-10"}},Pt={name:"4.1 · Управление занятием",args:{initialState:_,initialSheet:"manage"}},$e={name:"4.2 · Перенос занятия",args:{initialState:_,initialSheet:"move"}},At={name:"6.3 · Техника упражнения",args:{initialState:_,initialScreen:"complex",initialView:vs,initialSheet:"technique:1689"},parameters:{...P("230-7284"),hideStatus:!0}},Mt={name:"Безопасные отступы VK",args:{initialState:_,insets:{top:44,bottom:34}}},Tt={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:"100vh"},children:t.jsx(e,{})})],args:{initialState:_,wide:!0,insets:{top:0,bottom:0}}},Ge={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:_},parameters:P("230-9759")},Lt={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:Ss}},It={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},Wt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Ot={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:Ss}},Vt={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Yt={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},qt={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},Ht={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:Ss}},Xe={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Ri},parameters:P("230-5320")},Kt={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:_},parameters:P("230-5373")},Ut={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...We,reminderMode:"off"}}},zt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},$t={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:_}},Gt={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{..._,moved:{[G]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:G,to:"2026-12-06",created:G}]}}},Xt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{..._,cancelled:[G],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:G,to:null,created:G}]}}},Jt={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{..._,history:[{day:G,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},Qt={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:560,maxWidth:360},children:t.jsx(e,{})})],args:{...ze.args,insets:{top:0,bottom:16}}},Zt={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:_,initialSheet:"add"},parameters:P("997-17653")},en={name:"1.19 · Два занятия сегодня",args:{initialState:We},parameters:P("998-17994")},tn={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:We,initialScreen:"month"},parameters:P("1003-18848")},nn={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...We,history:ks.history},initialScreen:"result",initialRun:Un(["1689","3132","0659","1373","1407"])},parameters:P("998-18257")},sn={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:_,initialSelected:"2026-12-05",initialSheet:"add"},parameters:P("997-17799")},an={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{..._,addedSessions:{"2026-12-05":[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:P("998-18362")},rn={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{..._,addedSessions:{"2026-12-10":[Ie]}}},parameters:P("998-18534")},un={name:"4.6 · Перенос на день с другим занятием",args:$e.args,parameters:P("229-1867"),play:async({canvas:e,userEvent:n})=>{const s=await e.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(s),s.blur()}},on={name:"4.8 · Подтверждение отмены занятия",args:{...Ke.args,initialSheet:"confirm-cancel"},parameters:P("229-2669")},je={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:_},parameters:P("230-8721")},ln={name:"6.15 · Подборки · до 10 минут",args:{...je.args,initialFilter:10},parameters:P("230-9515")},cn={name:"6.16 · Подборки · баланс",args:{...je.args,initialFilter:"balance"},parameters:P("230-9611")},dn={name:"6.18 · Сортировка подборок",args:{...je.args,initialSheet:"sort"},parameters:P("996-17708")},mn={name:"8.5 · Все уведомления прочитаны",args:Xe.args,parameters:P("1002-18873"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Прочитать все"})),await e.findByText("Все уведомления прочитаны")}},pn={name:"9.10 · Расписание из профиля",args:{...Ge.args,initialSheet:"schedule"},parameters:P("999-18599")},hn={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:P("230-8213")},fn={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[G]:[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:P("230-8361")},yn={name:"4.9 · Занятие отменено",args:{initialState:{..._,cancelled:[G]}},parameters:P("230-45")},gn={name:"6.17 · Как выбрать комплекс",args:{...je.args,initialSheet:"collection-help"},parameters:P("230-9707")},xn={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{..._,saved:["body-20","balance-10"]}},parameters:P("230-5182")},Sn={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:P("230-5287")},kn={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{..._,saved:["body-20"]}},parameters:P("230-5251"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Пока ничего не сохранено")}},In={parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:t.jsx(e,{})})]},Ya="2026-12-08",_i={day:Ya,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},qa={today:Ya,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[_i]}},vn={name:"2.17 · Месяц · продолжить или добавить",args:qa,parameters:P("859-16672")},wn={...In,name:"2.17 · Месяц · частичное занятие на компактном экране",args:qa},ws={...We,addedSessions:{[G]:[Ie,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},jn={name:"1.20 · Три занятия · статистика над списком",args:{initialState:ws},parameters:P("1040-78")},En={...In,name:"1.20 · Три занятия · прокрутка под календарём",args:{initialScreen:"month",initialState:ws,insets:{top:42,bottom:34}}},Dn={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Составить расписание"})),await n.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByRole("heading",{name:"План готов"}),await n.click(await e.findByRole("button",{name:"Добавить ещё занятие"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},Ha={...ws,history:[{day:G,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},bn={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:Ha},parameters:P("1040-78"),play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-section--sessions .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},Cn={...In,name:"1.20 · Несколько занятий · действия иконками",args:{initialScreen:"month",initialState:Ha,insets:{top:42,bottom:34}},parameters:{...In.parameters,...P("1053-19243")},play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку: Подвижность и баланс",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются иконки")}},Bn={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{..._,limits:"Без прыжков"}},parameters:P("1057-20355"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},Fn={name:"1.3 · Недельный план · дата уже заполнена",args:{initialSheet:"schedule",initialState:{..._,addedSessions:{"2026-12-05":[Ie,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},Nn={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...We,cancelledSessions:{[G]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:P("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},zi=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay"];lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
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
}`,...dt.parameters?.docs?.source}}};Ke.parameters={...Ke.parameters,docs:{...Ke.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...Ke.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Анимация сохранения плана',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  },
  parameters: layout('1079-20486')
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
}`,...yt.parameters?.docs?.source}}};Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...Ue.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...gt.parameters?.docs?.source}}};ze.parameters={...ze.parameters,docs:{...ze.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...ze.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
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
}`,...Ot.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Vt.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Yt.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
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
}`,...Xe.parameters?.docs?.source}}};Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: layout('230-5373')
}`,...Kt.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  }
}`,...Ut.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...zt.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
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
}`,...an.parameters?.docs?.source}}};rn.parameters={...rn.parameters,docs:{...rn.parameters?.docs,source:{originalSource:`{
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
}`,...rn.parameters?.docs?.source}}};un.parameters={...un.parameters,docs:{...un.parameters?.docs,source:{originalSource:`{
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
}`,...un.parameters?.docs?.source}}};on.parameters={...on.parameters,docs:{...on.parameters?.docs,source:{originalSource:`{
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
}`,...Nn.parameters?.docs?.source}}};export{Dn as AddAfterSchedule,sn as AddFuture,Zt as AddToday,an as AddedFuture,vt as CalfRaises,on as CancelWorkout,yn as CancelledDay,Ue as Complex,gt as ComplexExercises,rn as DoubleMissed,tn as DoubleMonth,en as DoubleToday,Qt as ExerciseElastic,je as Explore,cn as ExploreBalance,gn as ExploreHelp,ln as ExploreShort,dn as ExploreSort,hn as FirstOneOff,fn as FirstOneOffAdded,ct as FirstVisit,Rt as FreeDay,Bn as LimitsBeforeStart,Wt as LimitsEdit,It as LimitsEmpty,Vt as LimitsNone,Ot as LimitsSaved,Pt as Manage,qt as MeasurementsEdit,Yt as MeasurementsEmpty,Ht as MeasurementsSaved,ht as Month,vn as MonthPartial,wn as MonthPartialCompact,Cn as MonthWorkoutIcons,$e as Move,un as MoveOccupied,_t as NextWeek,Bt as None,Ft as Partial,jt as Pause,ft as Pick,mt as PlanReady,pt as PlanSaveFlow,ze as Player,Dt as PlayerError,Et as PlayerLoading,Ge as Profile,Lt as ProfileSaved,pn as ProfileSchedule,Xt as ReminderCancelled,$t as ReminderMode,Gt as ReminderMoved,Kt as ReminderSettings,Xe as Reminders,zt as RemindersEmpty,Ut as RemindersOff,mn as RemindersRead,xt as Rest,Nt as RestDay,Nn as RestoreInBusyDay,bt as Result,nn as ResultNext,xn as Saved,Sn as SavedEmpty,kn as SavedRemoved,dt as Schedule,Fn as ScheduleCapacityConflict,yt as SchedulePicker,St as Squat,At as Technique,wt as Timer,Ke as Today,Ct as TodayDone,Jt as TodayPartial,En as TripleMonthCompact,jn as TripleToday,Mt as VkInsets,kt as WallPushUp,lt as Welcome,Tt as Wide,bn as WorkoutActionPriority,zi as __namedExportsOrder,Ui as default};
