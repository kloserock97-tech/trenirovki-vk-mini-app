import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as S}from"./iframe-5PC_o1S7.js";import{g as wa,i as $e,L as zs,M as Us,r as Pu,j as va,k as ja,l as Ea,v as _u,n as Au,o as Da,q as ys,w as $s,x as Mu,y as Ca,z as ba,C as Tu,D as Gs,E as gs,F as Ba,G as Te,e as Lu,f as Fe,m as Q,A as xe,h as $,s as Se,B as K,I as Re,b as Iu,u as Wu,H as Xs}from"./Button-uCiPrj1t.js";/* empty css            */import{I as rt,p as Ou}from"./Icon-Cw6dbHv9.js";import{W as Yu,d as Vu,M as qu,c as Hu,C as Ku,a as zu}from"./Calendar-DMR5y3HV.js";import{c as A,o as oe,y as Fa,a as Js,z as me,q as Ye,s as Z,N as vs,r as Qs,p as Uu,f as Zs,t as ue,A as ea,B as ta,G as $u,H as Gu,I as na,J as Xu,g as Na,L as Oe,j as Ju,h as Qu,E as Zu,R as Ra,b as er,u as es,K as tr,M as sa,w as ot,d as js,O as nr,D as sr,W as ar,e as ur,P as rr,x as or,l as ir,S as lr,C as cr}from"./Cards-CeWDdl0o.js";import{g as $n,e as aa,P as dr,N as mr,f as pr,T as ua,c as hr,b as fr,d as yr,R as gr,F as xr}from"./Feedback-CUx3W9nx.js";import{b as Sr,c as kr,d as wr,M as vr,e as jr,L as Er,f as Dr,g as Cr,S as be,w as ra,h as Es,R as br,i as Gn}from"./Account-XRdYLxb_.js";import{g as Br,h as Pa,i as hs,j as Fr,S as pe,c as he,E as ke,C as xs,k as Nr,W as Rr,a as Pr,b as at,O as Ds,e as _a,D as Xn,A as fs,l as _r}from"./Sheet-BCVNiLzQ.js";import{p as W,s as ts,a as Ve,f as Aa,c as Ar}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";const Mr=e=>!e.isLayoutDirty&&e.willUpdate(!1);function oa(){const e=new Set,n=new WeakMap,s=()=>e.forEach(Mr);return{add:a=>{e.add(a),n.set(a,a.addEventListener("willUpdate",s))},remove:a=>{e.delete(a);const u=n.get(a);u&&(u(),n.delete(a)),s()},dirty:s}}const Tr=S.createContext(null);function Lr(){const e=S.useRef(!1);return wa(()=>(e.current=!0,()=>{e.current=!1}),[]),e}function Ir(){const e=Lr(),[n,s]=S.useState(0),a=S.useCallback(()=>{e.current&&s(n+1)},[n]);return[S.useCallback(()=>$e.postRender(a),[a]),n]}const Ma=e=>e===!0,Wr=e=>Ma(e===!0)||e==="id",Or=({children:e,id:n,inherit:s=!0})=>{const a=S.useContext(zs),u=S.useContext(Tr),[r,l]=Ir(),c=S.useRef(null),d=a.id||u;c.current===null&&(Wr(s)&&d&&(n=n?d+"-"+n:d),c.current={id:n,group:Ma(s)&&a.group||oa()});const m=S.useMemo(()=>({...c.current,forceRender:r}),[l]);return t.jsx(zs.Provider,{value:m,children:e})};function Yr({children:e,...n}){const s=S.useContext(Us);n={...s,...n},n.transition=Pu(n.transition,s.transition),n.isStatic=va(()=>n.isStatic);const a=S.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations,n.isValidProp]);return t.jsx(Us.Provider,{value:a,children:e})}const Vr=50,ia=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),la=()=>({time:0,x:ia(),y:ia()}),ns={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},ca=new WeakMap;function qr(e,n){const s=e===document.scrollingElement,a=s&&document.body||e;let u=ca.get(a);u||ca.set(a,u=getComputedStyle(a));const{writingMode:r,flexDirection:l}=u,c=n==="x"!==/^[vs]/.test(r);return(c?u.direction==="rtl"!=(r==="sideways-lr"):r.endsWith("rl"))!==(!s&&u.display.includes("flex")&&(c!==(l[0]==="c")?l:u.flexWrap).endsWith("reverse"))}function Hr(e,n,s,a){const u=s[n],{length:r,position:l}=ns[n],c=u.current,d=s.time,m=e[`scroll${l}`];u.current=qr(e,n)?-m||0:m,u.containerLength=e[`client${r}`],u.targetLength=e[`scroll${r}`],u.scrollLength=u.targetLength-u.containerLength,u.offset.length=0,u.offset[0]=0,u.offset[1]=u.scrollLength,u.progress=ja(0,1,Ea(0,u.scrollLength,u.current));const f=a-d;u.velocity=f>Vr?0:_u(u.current-c,f)}function Kr(e,n,s){for(const a in ns)Hr(e,a,n,s);n.time=s}const Ss={start:0,center:.5,end:1};function da(e,n,s=0){let a=0;if(e in Ss&&(e=Ss[e]),typeof e=="string"){const u=parseFloat(e);e.endsWith("px")?a=u:e.endsWith("%")?e=u/100:e.endsWith("vw")?a=u/100*document.documentElement.clientWidth:e.endsWith("vh")?a=u/100*document.documentElement.clientHeight:e=u}return typeof e=="number"&&(a=n*e),s+a}const zr=[0,0];function zn(e,n,s,a){let u=Array.isArray(e)?e:zr,r=0,l=0;return typeof e=="number"?u=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?u=e.split(" "):u=[e,Ss[e]?e:"0"]),r=da(u[0],s,a),l=da(u[1],n),r-l}const Ta={All:[[0,0],[1,1]]};function Ur(e,n){const s=e.length-1;if(s<1)return 0;const a=e[0]>e[s],u=c=>e[a?s-c:c];if(e[0]===e[1]&&n<u(0))return a?1:0;let r=0;for(;r<s-1&&n>=u(r+1);)r++;const l=(r+Ea(u(r),u(r+1),n))/s;return a?1-l:l}function $r(e,{offset:n=Ta.All}){for(const s in ns){const a=e[s];a.offset.length=0;for(let u=0;u<n.length;u++)a.offset[u]=zn(n[u],a.containerLength,a.targetLength,a.targetOffset);a.progress=ja(0,1,Ur(a.offset,a.current))}}function Gr(e,n){const s={x:0,y:0};let a=e;for(;a&&a!==n;)if(Au(a))s.x+=a.offsetLeft,s.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const u=a.getBoundingClientRect();a=a.parentElement;const r=a.getBoundingClientRect();s.x+=u.left-r.left,s.y+=u.top-r.top}else if(a instanceof SVGGraphicsElement){const{x:u,y:r}=a.getBBox();s.x+=u,s.y+=r;let l=null,c=a.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=a.parentNode;a=l}else break;return s}function Xr(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function Jr(e,n,s,a={}){const{target:u}=a,r=u||a.offset;return{measure:l=>{if(r){s.time=l.time;for(const c in ns){const d=c,{offset:m}=s[d];Object.assign(s[d],l[d]),s[d].offset=m}if(u&&u!==e){const c=Gr(u,e),d=Xr(u);s.x.targetOffset=c.x,s.y.targetOffset=c.y,s.x.targetLength=d.width,s.y.targetLength=d.height}$r(s,a)}},notify:l=>n(r?s:l)}}const Le=new WeakMap,ma=new WeakMap,xt=new WeakMap,St=new WeakMap,pa=e=>e===document.scrollingElement?window:e;function La(e,{container:n=document.scrollingElement,trackContentSize:s=!1,...a}={}){if(!n)return Da;let u=xt.get(n);u||(u=new Set,xt.set(n,u));const r=la(),l=Jr(n,e,r,a);if(u.add(l),!Le.has(n)){const d=la(),m=()=>{Kr(n,d,Mu.timestamp);for(const p of u)p.measure(d);$e.preUpdate(f)},f=()=>{for(const p of u)p.notify(d)},i=()=>$e.read(m);Le.set(n,i);const g=pa(n);window.addEventListener("resize",i),n!==document.documentElement&&ma.set(n,ys(n,i)),g.addEventListener("scroll",i),i()}if(s&&!St.has(n)){const d=Le.get(n),m={width:n.scrollWidth,height:n.scrollHeight},f=()=>{const g=n.scrollWidth,p=n.scrollHeight;(m.width!==g||m.height!==p)&&(d(),m.width=g,m.height=p)},i=$e.read(f,!0);St.set(n,i)}const c=Le.get(n);return $e.read(c,!1,!0),()=>{$s(c);const d=xt.get(n);if(!d||(d.delete(l),d.size))return;xt.delete(n);const m=Le.get(n);Le.delete(n),m&&(pa(n).removeEventListener("scroll",m),ma.get(n)?.(),window.removeEventListener("resize",m));const f=St.get(n);f&&($s(f),St.delete(n))}}function Qr(e){return typeof window>"u"?!1:e?Ca():ba()}const ha=new Map;function Zr({container:e,target:n,axis:s}){let a=ha.get(e);a||(a=new Map,ha.set(e,a));const u=n??"self";let r=a.get(u);return r||(r={},a.set(u,r)),r[s]||(r[s]=n?new ViewTimeline({subject:n,axis:s}):new ScrollTimeline({source:e,axis:s}))}const eo=e=>{if(/v/u.test(e))return[];const n=zn(e,0,0,0);return[zn(e,0,1,0)-n,n-zn(e,1,0,0),n]},fa=([e,n,s])=>!s&&(n===0||n===1)&&`${n?"entry":"exit"}-crossing ${e*100}%`;function Ia(e=Ta.All){if(e.length!==2)return;const[n,s]=e.map(eo),a=[fa(n),fa(s)],u=s[0]-n[0],r=n[1]-s[1];if(a[0]&&a[1]&&(u||r))return{points:a,a:u,b:r,cover:!n[0]&&u===1&&r===1}}function to(e,n){const{target:s,container:a,axis:u}=n,r=s&&Ia(n.offset),l=Qr(s)&&(s?!!r:!n.offset),c=new Map,d=new Set;let m,f=!1;const i=(p,b)=>{const[w,y]=r.points;b.effect.updateTiming({direction:f?p==="normal"?"reverse":"alternate-reverse":p}),Object.assign(b,{rangeStart:f?y:w,rangeEnd:f?w:y}),b.play()},g=[e.attachTimeline({get timeline(){return l?Zr(n):void 0},onAttach:r&&(p=>{const b=p.effect.getTiming().direction;c.set(p,b),i(b,p)}),observe:p=>(p.pause(),d.add(p),m||(m=La(b=>{d.forEach(w=>{w.time=w.iterationDuration*b[u].progress})},n)),()=>d.delete(p))})];if(l&&r){const{a:p,b}=r,w=u==="y"?"clientHeight":"clientWidth",y=()=>{f!==(f=p*s[w]+b*a[w]<0)&&c.forEach(i)};y(),p*b<0&&g.push(ys(y),ys([s,a],y))}return()=>{g.forEach(p=>p()),m?.()}}function Wa(e,{axis:n="y",source:s,container:a=document.scrollingElement,...u}={}){if(!a)return Da;const r={axis:n,container:s||a,...u};if(typeof e=="function"){const l=Tu(e);return Gs(La(c=>l(c[n].progress,c),r))}return Gs(to(e,r))}const no=()=>({scrollX:Te(0),scrollY:Te(0),scrollXProgress:Te(0),scrollYProgress:Te(0),scrollXLength:Te(0),scrollYLength:Te(0)}),We=e=>e?!e.current:!1;function ya(e,n,s,a){return{factory:u=>{let r;const l=()=>{if(We(s)||We(a)){gs.read(l);return}r=Wa(u,{...n,axis:e,container:s?.current||void 0,target:a?.current||void 0})};return gs.read(l),()=>{Ba(l),r?.()}},times:[0,1],keyframes:[0,1],ease:u=>u,duration:1}}function so(e,n){return typeof window>"u"?!1:e?Ca()&&!!Ia(n):ba()&&!n}function ao({container:e,target:n,...s}={}){const a=va(no);so(n,s.offset)&&(a.scrollXProgress.accelerate=ya("x",s,e,n),a.scrollYProgress.accelerate=ya("y",s,e,n));const u=S.useRef(null),r=S.useRef(!1),l=S.useCallback(()=>(u.current=Wa((c,{x:d,y:m})=>{a.scrollX.set(d.current),a.scrollXProgress.set(d.progress),a.scrollXLength.set(d.scrollLength),a.scrollY.set(m.current),a.scrollYProgress.set(m.progress),a.scrollYLength.set(m.scrollLength)},{...s,container:e?.current||void 0,target:n?.current||void 0}),()=>{u.current?.()}),[e,n,JSON.stringify(s.offset)]);return wa(()=>{if(r.current=!1,We(e)||We(n)){r.current=!0;return}else return l()},[l]),S.useEffect(()=>{if(!r.current)return;let c;const d=()=>{const m=We(e),f=We(n);!m&&!f&&(c=l())};return gs.read(d),()=>{Ba(d),c?.()}},[l]),a}const uo=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,ro=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,ga=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,oo=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,xa=84,io=76,Jn=150,lo=1100,co=e=>Jn*(1-Math.exp(-e/(Jn*1.15)));function Oa({progress:e,phase:n}){const s=Pa(),a=n==="refreshing",u=Fe(e,d=>Math.max(.02,d)),r=Fe(e,d=>d*200-90),l=Fe(e,[0,.25,.6],[0,.5,1]),c=Fe(e,[0,1],[.55,1]);return t.jsxs("div",{className:"wk-ptr",role:"status",children:[t.jsx(Q.span,{className:"wk-ptr__ring","data-phase":n,style:{opacity:a?1:l,scale:a?1:c},children:t.jsx(Q.span,{className:"wk-ptr__pop",initial:n==="armed"?{scale:1}:!1,animate:{scale:n==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:a?t.jsxs(Q.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:s?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):t.jsxs(Q.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:r},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx(Q.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:u}})]},"pull")},n==="armed"?"armed":"rest")}),t.jsx(xe,{children:a&&t.jsx(Q.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Ya({onRefresh:e,className:n="",children:s}){const a=S.useRef(null),u=S.useRef(null),r=Lu(0),l=Fe(r,[0,xa],[0,1],{clamp:!0}),[c,d]=S.useState("idle"),m=S.useRef({phase:"idle"}),f=S.useRef(e);return f.current=e,S.useEffect(()=>{const i=a.current,g={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let p=!0;const b=v=>{m.current.phase!==v&&(m.current.phase=v,d(v))},w=(v,F)=>{g.moved=!1,m.current.phase!=="refreshing"&&Object.assign(g,{active:!0,pulling:!1,x:v,startY:F,lastY:F,startedAtTop:i.scrollTop<=1})},y=(v,F,O)=>{if(!g.active)return;const G=v-g.x,M=F-g.startY,z=F-g.lastY;if(g.lastY=F,!g.pulling){if(Math.abs(G)>5&&Math.abs(G)>Math.abs(M)){g.active=!1;return}if(i.scrollTop>1){g.startedAtTop=!1;return}const I=r.get();if(!O.cancelable||Math.abs(M)<4||I<=.5&&(z<=0||M<0))return;r.stop(),g.position=-Jn*1.15*Math.log1p(-I/Jn),g.pulling=!0,g.startedAtTop&&(g.position+=M-z)}O.cancelable&&O.preventDefault(),g.moved=!0;const ae=Math.max(0,u.current.offsetHeight-i.clientHeight);g.position=Math.max(-ae,g.position+z),i.scrollTop=Math.max(0,-g.position);const ne=co(Math.max(0,g.position));r.set(ne),ne>=xa?(m.current.phase!=="armed"&&$.press(),b("armed")):b(ne>0?"pulling":"idle")},h=async(v=!1)=>{if(g.active&&(g.active=!1,!!g.pulling)){if(g.pulling=!1,v||m.current.phase!=="armed"){b("idle"),r.get()>0&&hs(r,0,Se);return}b("refreshing"),hs(r,io,Se),await Promise.allSettled([Promise.resolve().then(()=>f.current?.()),new Promise(F=>setTimeout(F,lo))]),p&&(b("idle"),hs(r,0,{...Se,delay:.05}))}},C=()=>h(!0),E=()=>h(),D=v=>{v.touches.length===1?w(v.touches[0].clientX,v.touches[0].clientY):C()},B=v=>{v.touches.length===1&&y(v.touches[0].clientX,v.touches[0].clientY,v)},x=v=>{v.pointerType==="mouse"&&v.button===0&&w(v.clientX,v.clientY)},j=v=>{v.pointerType==="mouse"&&y(v.clientX,v.clientY,v)},T=v=>{v.pointerType==="mouse"&&h()},V=v=>{g.moved&&v.detail!==0&&(v.stopPropagation(),v.preventDefault(),g.moved=!1)};return i.addEventListener("touchstart",D,{passive:!0}),i.addEventListener("touchmove",B,{passive:!1}),i.addEventListener("touchend",E),i.addEventListener("touchcancel",C),i.addEventListener("pointerdown",x),window.addEventListener("pointermove",j),window.addEventListener("pointerup",T),window.addEventListener("blur",C),window.addEventListener("pointercancel",C),i.addEventListener("click",V,!0),()=>{p=!1,r.stop(),window.removeEventListener("blur",C),window.removeEventListener("pointercancel",C),i.removeEventListener("touchstart",D),i.removeEventListener("touchmove",B),i.removeEventListener("touchend",E),i.removeEventListener("touchcancel",C),i.removeEventListener("pointerdown",x),window.removeEventListener("pointermove",j),window.removeEventListener("pointerup",T),i.removeEventListener("click",V,!0)}},[r]),Br(a,u),t.jsxs(Q.div,{layoutScroll:!0,ref:a,className:"wk-ptr-scroll "+n,"data-phase":c,children:[t.jsx(Oa,{progress:l,phase:c}),t.jsx(Q.div,{ref:u,className:"wk-ptr-content",style:{y:r},children:s})]})}Oa.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Ya.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function Va(e){const n=W[e.key];if(!n||e.completed.length>=n.moves.length)return null;const s=ts(n)[e.step],a=s?.move.seconds,u=e.phase==="work"&&a&&(e.timedStarted||e.left!=null&&e.left<a)&&!e.completed.includes(s.move.id);return!e.completed.length&&!e.completedSides?.length&&!u?null:{step:e.step,phase:e.phase,left:e.left,reps:e.reps,elapsed:e.elapsed,completed:e.completed,completedSides:e.completedSides,timedStarted:e.timedStarted}}function Ce(e){const n=W[e?.key];if(!n||e.completed>=e.total||!e.checkpoint&&e.completed<=0)return null;const s=e.checkpoint,a=s?.completed??n.moves.slice(0,e.completed).map(i=>i.id),u=ts(n),r=s?.completedSides??[],l=(i,g)=>!a.includes(i.move.id)&&!r.includes(g),c=u[s?.step],d=s?.phase==="work"&&c&&l(c,s.step),m=s?.phase==="rest"?u.findIndex((i,g)=>g>s.step&&l(i,g)):-1,f=d?s.step:m>=0?m:u.findIndex(l);return f<0?null:{step:f,left:d?s.left:null,reps:d?s.reps:null,elapsed:s?.elapsed??0,completed:a,completedSides:r,timedStarted:!!(d&&s.timedStarted)}}function Cs(e,n,s,a=[]){return e.findIndex((u,r)=>r>s&&!n.includes(u.move.id)&&!a.includes(r))}const ks="wk-state-v1",Ie={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],cancelledSessions:{},swapped:{},scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],welcomed:!1},Ne=20,it=["body-20","balance-15","body-10","balance-10"].map(e=>W[e]),mo={"body-20":ro,"body-10":oo,"balance-15":ga,"balance-10":ga},po={profile:Cr,limits:Dr,"edit-limit":Er,measurements:jr,"edit-measurements":vr,reminders:wr,"reminder-settings":kr};function ho(e,n){const[s,a]=S.useState(()=>{if(e)return{...Ie,...e};if(!n)return Ie;try{const u=JSON.parse(localStorage.getItem(ks));return u?Fa({...Ie,welcomed:!0,...u}):{...Ie,scheduleCapacityVersion:1}}catch{return Ie}});return S.useEffect(()=>{if(n)try{localStorage.setItem(ks,JSON.stringify(s))}catch{}},[s,n]),[s,a]}function Sa(e){const n=e.dose.match(/^(\d+)\s*×\s*(\d+)/);if(n)return{value:Number(n[2]),label:e.label??(n[1]==="1"?"Один подход":n[1]+" подхода")+" · в своём темпе"};const s=e.dose.match(/^(\d+)\s*раз/);return{value:s?Number(s[1]):0,label:e.label??"В своём темпе"}}const fo=e=>e.length?e.slice().sort().map(n=>ot[n]).join(", "):"Дни не выбраны",qa=e=>{const n=e.slice().sort().map(s=>js[s]);return n.length>1?n.slice(0,-1).join(", ")+" и "+n.at(-1):n[0]??""},U=e=>e.getDate()+" "+or[e.getMonth()],de=e=>ot[me(e)]+", "+U(e),yo=e=>e+" "+Ve(e,"тренировка","тренировки","тренировок")+" в неделю";function go(e,n){const s=Math.round((A(oe(e))-A(oe(n)))/864e5);return s===0?"Сегодня":s===1?"Завтра":s===-1?"Вчера":null}const bs=(e,n)=>{const s=go(e,n);return s?s+" · "+ir[me(e)]+", "+U(e):de(e)},Un=(e,n)=>Math.round((Qs(e)-Qs(n))/(7*864e5));function Ha({today:e,initialState:n,initialScreen:s="home",initialSheet:a=null,initialRun:u,initialSelected:r=null,persist:l=!0,wide:c=!1,insets:d,mediaState:m,initialView:f=null,initialFilter:i=null,initialPlanNotice:g=null,showWelcome:p=!1}){const[b,w]=S.useState(()=>new Date);S.useEffect(()=>{if(e)return;const o=()=>w(N=>{const _=new Date;return oe(_)===oe(N)?N:_}),k=setInterval(o,6e4);return document.addEventListener("visibilitychange",o),()=>{clearInterval(k),document.removeEventListener("visibilitychange",o)}},[e]);const y=S.useMemo(()=>e?typeof e=="string"?A(e):e:b,[e,b]),h=oe(y),C=l&&!n,[E,D]=ho(n,C),B=S.useCallback(async()=>{if(C)try{const o=JSON.parse(localStorage.getItem(ks));o&&D(Fa({...Ie,...o}))}catch{}w(new Date)},[C,D]),[x,j]=S.useState(()=>s==="welcome"||p&&!E.welcomed?["welcome"]:s==="saved"?["home","explore","saved"]:s==="home"||s==="month"?["home"]:["home",s]),[T,V]=S.useState(0),v=x.at(-1),F=po[v],[O,G]=S.useState(s==="month"),[M,z]=S.useState(g);S.useEffect(()=>{(v!=="home"||O)&&z(null)},[v,O]);const[ae,ne]=r?.split("-").map(Number)??[y.getFullYear(),y.getMonth()+1],[I,Be]=S.useState(a),we=S.useRef(a==="move");function q(o){o==="move"&&I!=="move"&&(we.current=I==="manage"),Be(o)}const[ce,ye]=S.useState(null),[Y,te]=S.useState(()=>r??(s==="month"?h:null)),[ve,Ke]=S.useState(()=>r?Un(A(r),y):0),[as,ie]=S.useState(0),[us,L]=S.useState(()=>(ae-y.getFullYear())*12+ne-1-y.getMonth()),[re,Pe]=S.useState(0),[_e,Ae]=S.useState(null),[rs,Me]=S.useState(null);S.useEffect(()=>{if(!rs)return;const o=setTimeout(()=>Me(null),5e3);return()=>clearTimeout(o)},[rs]);const[Za,os]=S.useState(null),[is,ct]=S.useState(null);S.useEffect(()=>{if(!is)return;const o=setTimeout(()=>ct(null),2600);return()=>clearTimeout(o)},[is]);const[eu,tu]=S.useState(i),[nu,su]=S.useState("short"),[au,Ms]=S.useState(f),[ze,dt]=S.useState(null),[mt,pt]=S.useState(()=>u?{step:0,phase:"work",elapsed:0,completed:[],completedSides:[],paused:!1,...u}:null),ht=S.useRef(null),uu=S.useRef(null),ft=S.useCallback(o=>{V(1),j(k=>[...k,o])},[]),ls=S.useCallback(()=>{V(-1),j(o=>o.length>1?o.slice(0,-1):o)},[]),Ue=S.useCallback(()=>{V(-1),j(["home"])},[]),le=S.useCallback((o,k,N)=>ye({id:Date.now(),text:o,action:k,tone:N}),[]);S.useEffect(()=>{if(!ce)return;const o=setTimeout(()=>ye(null),ce.action?4200:2600);return()=>clearTimeout(o)},[ce]);const cs=o=>te(o===h?null:o),Ts=W[E.focus+"-"+E.minutes]??W["body-20"],ru=Js(E,y,ve),Ls=Js(E,y,0),ou=Ls[me(y)].sessions,iu=Array.from({length:14},(o,k)=>Ye(y,k+1)).flatMap(o=>Z(E,o,y)).find(o=>o.status==="planned"),Is=Ls.flatMap(o=>o.sessions),lu=Is.length,cu=Is.filter(o=>o.status==="done").length,Ws={};for(const o of["top","bottom"])Number.isFinite(d?.[o])&&(Ws["--wk-safe-"+o]=d[o]+"px");function du(o,k,N,_,H){Ms({key:o,day:k,sessionId:N,forSchedule:_,source:H}),q(null),G(!1),ft("complex")}function mu(o){ht.current={...ht.current,planKey:o},V(-1),j(k=>k.slice(0,-2)),q("schedule")}function Os(o=Ts.key,k=h,N=null,_){const H=k&&k<=h?k:h,ee=Z(E,A(H),y),se=k===H&&_?ee.find(ge=>ge.id===_):ee.find(ge=>ge.key===o&&ge.status==="planned")??ee.find(ge=>ge.key===o&&ge.status==="partial");if(!se&&ee.length>=ue){le("На этот день уже есть 3 занятия");return}const je=N??Ce(se?.entry),gt={key:o,day:H,sessionId:se?.id??crypto.randomUUID(),step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],completedSides:[],paused:!1,...je};E.limits?(dt(gt),q("start-limits")):Ys(gt)}function Ys(o){dt(null),pt(o),q(null),G(!1),ft("player")}function pu(o){const k=Ce(o);k&&Os(o.key,o.day,k,o.sessionId)}function hu(o,k,N){Ms({key:o,day:k,sessionId:N}),V(-1),j(_=>_.at(-2)==="complex"?_.slice(0,-1):[..._.slice(0,-1),"complex"])}function fu(o){const k=W[o.key],N=Va(o);D(_=>{if(!o.completed.length&&!N)return _;const H=Z(_,A(o.day),y).find(je=>je.id===o.sessionId)?.entry,ee=_.history.filter(je=>je!==H),se={day:o.day,key:o.key,sessionId:o.sessionId,completed:o.completed.length,total:k.moves.length,checkpoint:N};return{..._,history:[se,...ee]}}),pt({...o,finished:!0,paused:!0}),q(null),V(1),j(["home","result"])}function yu(o=Y??h){const k=A(o);Me(null),te(o),Pe(0),L((k.getFullYear()-y.getFullYear())*12+k.getMonth()-y.getMonth()),v!=="home"&&Ue(),G(!0)}function Vs(){if(G(!1),Ae(null),Me(null),_e?.placeKey){te(_e.returnDay),ls(),q("place");return}const o=Y===h?null:Y;te(o);const k=o?Un(A(o),y):0;ie(Math.sign(k-ve)),Ke(k)}function gu(o,k=null){const N=A(o);V(0),j(["home"]),te(o),Me(k?{day:o,from:k.from}:null),Pe(0),L((N.getFullYear()-y.getFullYear())*12+N.getMonth()-y.getMonth()),G(!0)}function yt(o){const k=Un(A(o),y);ie(Math.sign(k-ve)),Ke(k),cs(o)}function ds(o,k){return Z(E,A(o),y).filter(N=>(k?k.includes(N.id):N.status==="planned"||N.status==="missed")&&N.status!=="done")}function xu(o,k="manage"){os({day:o.day,ids:[o.id]}),q(k)}function qs(o,k){D(N=>({...N,addedSessions:o.addedSessions,hiddenSessions:o.hiddenSessions,cancelledSessions:o.cancelledSessions,reminderUpdates:o.reminderUpdates,history:[...N.history.filter(_=>!k.some(H=>H.entry&&(_===H.entry||_.sessionId===H.id))),...k.flatMap(_=>_.entry?[_.entry]:[])]}))}function Su(o,k){const N=E,_=ds(o,k?[k]:null)[0];_&&(D(H=>ra(Xu(ta(H,_),_),"cancelled",o,null,h,_)),q(null),$.warning(),le("Занятие "+U(A(o))+" отменено",{label:"Вернуть",run:()=>qs(N,[_])}))}function ku(o,k){if(!na(E,o,k,y)){o>=h&&Z(E,A(o),y).length>=ue&&le("На этот день уже есть 3 занятия");return}D(N=>na(N,o,k,y)??N),ct(k),$.success(),le("Занятие возвращено",void 0,"success")}function wu(o,k){const N=E;D(_=>$u(_,o,k)??_),le("Отменённое занятие удалено",{label:"Вернуть",run:()=>D(_=>Gu(_,N,o,k))})}function vu(o,k){if(o?.status!=="planned"||!W[k]||k===o.key)return;const{id:N,day:_}=o,H=E.swapped[N];D(ee=>Z(ee,A(_),y).some(se=>se.id===N&&se.status==="planned")?{...ee,swapped:{...ee.swapped,[N]:k}}:ee),q(null),v!=="home"&&Ue(),yt(_),ct(N),$.success(),le("На "+U(A(_))+" — "+W[k].title.toLowerCase(),{label:"Вернуть",run:()=>{D(ee=>{if(ee.swapped[N]!==k)return ee;const se={...ee.swapped};return H?se[N]=H:delete se[N],{...ee,swapped:se}})}})}function ju(o){q(null),ft("home"),Me(null),cs(h),Pe(0),L(0),Ae({placeKey:o,returnDay:Y}),G(!0)}function Eu(o,k){const N=E,_=ds(o.day,o.ids);if(!_.length||k<h||k===o.day||Z(E,A(k),y).length+_.length>ue)return!1;if(D(H=>_.reduce((ee,se)=>{const{id:je,key:gt,oneOff:ge,reminder:Ru,entry:ms}=se,ps=ea(ta(ee,se),k,{id:je,key:gt,oneOff:ge,reminder:Ru,movedFrom:o.day});return(ms?.completed||ms?.checkpoint)&&(ps.history=[{...ms,day:k,sessionId:je},...ps.history]),ra(ps,"moved",o.day,k,h,se)},H)),q(null),Ae(null),yt(k),O){const H=A(k);L((H.getFullYear()-y.getFullYear())*12+H.getMonth()-y.getMonth())}return $.success(),le("Перенесли на "+de(A(k)).toLowerCase(),{label:"Вернуть",run:()=>qs(N,_)}),!0}function Du(o){o<h||Z(E,A(o),y).length>=ue||(os({day:o}),q("add"))}function Hs(o,k,N){if(o<h||Z(E,A(o),y).length>=ue){le("Для этого дня нельзя добавить занятие");return}const _="one-off:"+crypto.randomUUID();if(D(H=>Z(H,A(o),y).length<ue?ea(H,o,{id:_,key:k,oneOff:!0,reminder:N}):H),(v!=="home"||_e?.placeKey)&&Ue(),q(null),Ae(null),yt(o),ct(_),O){const H=A(o);L((H.getFullYear()-y.getFullYear())*12+H.getMonth()-y.getMonth())}$.success(),le("Занятие добавлено на "+U(A(o)))}function Cu(o,k){Hs(k,o,k===h?"off":"09:00")}function bu(o){const k=E.saved.includes(o);D(N=>({...N,saved:k?N.saved.filter(_=>_!==o):[...N.saved,o]})),le(k?"Комплекс убран":"Комплекс сохранён",k?{label:"Вернуть",run:()=>D(N=>({...N,saved:N.saved.includes(o)?N.saved:[...N.saved,o]}))}:void 0,"success")}const Ks=Sr(E,y);function Bu(o){D(k=>k.readReminders.includes(o)?k:{...k,readReminders:[...k.readReminders.slice(-59),o]})}function Fu(){D(o=>({...o,readReminders:[...new Set([...o.readReminders,...Ks.map(k=>k.id)])].slice(-100)})),le("Все уведомления прочитаны",void 0,"success")}function Nu(){if(I){I==="pause"&&pt(k=>({...k,paused:!1})),I==="start-limits"&&dt(null);const o=I==="move"&&we.current?"manage":{replace:"manage","reminder-mode":"schedule","add-plan":"add","add-reminder":"add"}[I];I==="schedule"&&(ht.current=null),q(o??null);return}if(_e&&!_e.placeKey){Ae(null);return}if(O){Vs();return}if(v==="player"){q("pause");return}if(v==="result"){Ue();return}ls(),v==="schedule-picker"&&q("schedule")}Fr(C,!!(I||O||v!=="home"&&x.length>1),Nu);const J={state:E,setState:D,today:y,todayKey:h,plan:Ts,week:ru,todaysSessions:ou,upcoming:iu,weekPlanned:lu,weekDone:cu,go:ft,back:ls,home:Ue,sheet:I,setSheet:q,moveParent:we,notify:le,selected:Y,setSelected:cs,weekOffset:ve,setWeekOffset:Ke,weekDir:as,setWeekDir:ie,monthOffset:us,setMonthOffset:L,monthDir:re,setMonthDir:Pe,moving:_e,setMoving:Ae,target:Za,setTarget:os,view:au,run:mt,setRun:pt,startRun:Os,resumeRun:pu,finishRun:fu,openComplex:du,chooseScheduleComplex:mu,returnToComplex:hu,openMonth:yu,closeMonth:Vs,manageSession:xu,selectSessions:ds,cancelSession:Su,restoreCancelled:ku,deleteCancelled:wu,replaceComplex:vu,placeComplex:Cu,pickPlaceDay:ju,flash:is,moveSessions:Eu,openAdd:Du,commitExtra:Hs,toggleSaved:bu,showWeekDay:yt,exploreFilter:eu,setExploreFilter:tu,sort:nu,setSort:su,mediaState:m,screen:v,expanded:O,draft:ht,pickerDraft:uu,dir:T,refresh:B,reminders:Ks,readReminder:Bu,readAllReminders:Fu,showCalendarDay:gu,movedHint:rs,setMovedHint:Me,planNotice:M,setPlanNotice:z};return t.jsx(Yr,{reducedMotion:"user",children:t.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:Ws,children:t.jsxs("div",{className:"wk-app__frame",children:[t.jsxs(xe,{initial:!1,custom:T,children:[v==="home"&&t.jsx(wo,{app:J},"home"),v==="welcome"&&t.jsx(xo,{app:J},"welcome"),v==="explore"&&t.jsx(Ao,{app:J},"explore"),v==="saved"&&t.jsx(Mo,{app:J},"saved"),v==="schedule-picker"&&t.jsx(Oo,{app:J},"schedule-picker"),v==="complex"&&t.jsx(Bo,{app:J},"complex"),v==="player"&&mt&&t.jsx(Fo,{app:J},"player"),v==="result"&&mt&&t.jsx(Po,{app:J},"result"),F&&t.jsx(F,{app:J},v)]}),t.jsx(xe,{children:O&&v==="home"&&t.jsx(Co,{app:J},"month")}),t.jsxs(xe,{children:[(I==="schedule"||I==="reminder-mode")&&t.jsx(_o,{app:J},"schedule"),I==="pick"&&t.jsx(Wo,{app:J},"pick"),(I==="manage"||I==="move")&&t.jsx(Yo,{app:J},"manage"),I==="replace"&&t.jsx(Vo,{app:J},"replace"),I==="place"&&t.jsx(qo,{app:J},"place"),I==="confirm-cancel"&&t.jsx(Ho,{app:J},"confirm-cancel"),(I==="add"||I==="add-reminder"||I==="add-plan")&&t.jsx(Io,{app:J},"add"),I==="sort"&&t.jsx(To,{app:J},"sort"),I==="collection-help"&&t.jsx(pe,{title:"Как выбрать комплекс",onClose:()=>q(null),footer:t.jsx(he,{primary:"Понятно",onPrimary:()=>q(null)}),children:t.jsxs("div",{children:[t.jsxs("p",{children:["10 минут — 3 упражнения.",t.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),t.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),I==="start-limits"&&ze&&t.jsxs(pe,{title:"Учтите ограничения",onClose:()=>{dt(null),q(null)},footer:t.jsx(he,{primary:ze.completed.length||ze.completedSides.length||ze.left!=null?"Продолжить тренировку":"Начать тренировку",onPrimary:()=>Ys(ze)}),children:[t.jsx(vs,{title:"Ваши ограничения",children:E.limits}),t.jsx("p",{className:"wk-secondary-sm",children:"Учитывайте их при выполнении упражнений. Ненужное упражнение можно пропустить."})]},"start-limits"),I==="pause"&&mt&&t.jsx(Ko,{app:J},"pause"),I?.startsWith?.("technique:")&&t.jsx(zo,{app:J,id:I.split(":")[1]},I)]}),t.jsx(xe,{children:ce&&t.jsx(So,{toast:ce,onClose:()=>ye(null)},ce.id)})]})})})}function xo({app:e}){const n=()=>{e.setState(s=>({...s,welcomed:!0})),e.go("home")};return t.jsxs(be,{app:e,className:"wk-screen--welcome",children:[t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[t.jsxs("div",{className:"wk-welcome__intro",children:[t.jsx("h1",{children:"Тренировки дома"}),t.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),t.jsxs("ul",{className:"wk-welcome__benefits",children:[t.jsx("li",{children:"10–20 минут"}),t.jsx("li",{children:"Без инвентаря"}),t.jsx("li",{children:"Дома"})]})]}),t.jsx("img",{className:"wk-welcome__image",src:uo,alt:""})]}),t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:t.jsx(K,{block:!0,onClick:n,children:"К тренировкам"})})]})}function So({toast:e,onClose:n}){return t.jsxs(Q.div,{className:"wk-toast","data-tone":e.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:Se,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(s,a)=>{(a.offset.y>30||a.velocity.y>300)&&n()},children:[e.tone==="success"&&t.jsx("span",{className:"wk-toast__check",children:t.jsx(rt,{name:"check",size:14})}),t.jsx("span",{children:e.text}),e.action&&t.jsx("button",{type:"button",onClick:()=>{$.tap(),e.action.run(),n()},children:e.action.label})]})}function ko({app:e}){return t.jsxs("div",{className:"wk-topbar",children:[t.jsxs("span",{className:"wk-topbar__side",children:[t.jsx(Re,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>e.go("profile")}),t.jsx(Re,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>e.go("reminders"),"data-unread":e.reminders.some(n=>n.unread)||void 0})]}),t.jsx("h1",{children:"Тренировки"}),t.jsx("span",{className:"wk-topbar__side"})]})}function wo({app:e}){const{state:n,today:s,todayKey:a,week:u,weekOffset:r,setWeekOffset:l,weekDir:c,setWeekDir:d,selected:m,setSelected:f,openMonth:i}=e,{planNotice:g,setPlanNotice:p}=e,b=Pa(),w=S.useId(),y=e.expanded||!n.schedule||!g?null:b?"docked":g,h=()=>p(x=>x===y?x==="progress"?"success":"docked":x),C=!!n.schedule?.days?.length,E=!!jo(n,a),D=u.some(x=>x.key===m)?m:u.find(x=>x.today)?.key??u[me(s)].key,B=!!m||r!==0;return t.jsxs(be,{app:e,className:"wk-screen--home",children:[t.jsxs("div",{className:"wk-home__head",children:[t.jsx(ko,{app:e}),t.jsx(Yu,{period:Uu(u.map(x=>x.date)),days:u,selected:D,direction:c,expanded:e.expanded,onSelect:x=>f(x.key),onExpand:()=>i(D),onPage:x=>{d(x),l(r+x);const j=u.find(T=>T.key===D)?.date??Ye(u[0].date,me(s));f(oe(Ye(j,x*7)))},showToday:B,onToday:()=>{d(-Math.sign(r)),l(0),f(a)}})]}),t.jsx(Or,{id:w,children:t.jsxs("div",{className:"wk-home__main",children:[t.jsx("p",{className:"wk-sr-only",role:"status","aria-atomic":"true",children:y?y==="progress"?"Сохраняем план…":"План составлен":""}),t.jsx(Ya,{className:"wk-home__scroll",onRefresh:e.refresh,children:t.jsxs("div",{className:"wk-screen__content wk-home__content",children:[y==="docked"&&t.jsx(Q.div,{className:"wk-home__notice",initial:b?!1:{height:0},animate:{height:"auto"},transition:{duration:.35,ease:[.22,.61,.36,1]},children:t.jsx("div",{className:"wk-home__notice-inner",children:t.jsx(Zs,{caption:yo(n.schedule.days.length),layoutId:"plan-saved"})})}),t.jsx(xe,{mode:"popLayout",initial:!1,children:t.jsx(Q.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:Se,children:D!==a?t.jsx(Do,{app:e,date:A(D),hasPlan:C}):C||E||e.todaysSessions.length>0?t.jsx(Eo,{app:e,planSaved:y==="docked"}):t.jsx(vo,{app:e})},D===a?"today":D)})]})}),y&&y!=="docked"&&t.jsx("div",{className:"wk-home__notice-float",children:t.jsx(Zs,{phase:y,layoutId:"plan-saved",onPhaseComplete:h})})]})})]})}function vo({app:e}){const{go:n,setSheet:s,openAdd:a,todayKey:u}=e;return t.jsxs(t.Fragment,{children:[t.jsx(rr,{image:Ar.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>s("schedule"),onOneOff:()=>a(u)}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Oe,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>n("explore")})})]})}const De=e=>e+" "+Ve(e,"занятие","занятия","занятий"),ut=(e,n)=>e.startRun(n.key,n.day,null,n.id);function Ka(e,n){const s=A(e.day),a=oe(n)===e.day,u=W[e.key];return e.status==="done"?"Выполнено · "+(a?"сегодня":de(s).toLowerCase()):e.status==="partial"?"Выполнено "+e.entry.completed+" из "+u.moves.length+" · "+(a?"сегодня":U(s)):e.status==="missed"?"Пропущено · "+de(s).toLowerCase():e.movedFrom?"Перенесено · "+de(s).toLowerCase():a&&e.reminder&&e.reminder!=="off"?"Сегодня · "+(Number(e.reminder.split(":")[0])<12?"утром":"вечером")+", в "+e.reminder:e.oneOff&&!a?de(s)+" · разовое":bs(s,n)}function lt({app:e,session:n,tone:s,overline:a,action:u,onClick:r,resume:l=!0,resumeVariant:c="secondary"}){const d=W[n.key],m=n.entry,f=l&&Ce(m),i=n.status==="done"?d.minutes+" мин · "+m.completed+" из "+m.total+" упражнений":d.meta;return t.jsxs("div",{className:"wk-session-progress","data-flash":e.flash===n.id||void 0,children:[t.jsx(lr,{image:d.thumb,overline:a??Ka(n,e.today),title:d.title,caption:i,status:n.status,tone:s,action:u,onClick:r??(()=>e.openComplex(n.key,n.day,n.id))}),f&&t.jsx(Ra,{variant:c,onResume:()=>e.resumeRun({...m,sessionId:n.id})})]})}function Bs({session:e,onClick:n}){const s=e.status==="missed",a=(s?"Перенести занятие: ":"Управлять занятием: ")+W[e.key].title;return t.jsx(Re,{icon:s?"calendar":"more",label:a,size:44,onClick:n})}function za({app:e,compact:n=!1}){const{go:s,state:a,openComplex:u}=e,r=a.history.find(l=>l.completed>=l.total);return t.jsxs("div",{className:"wk-card wk-group",children:[t.jsx(Oe,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>s("explore")}),r&&!n&&t.jsx(Oe,{icon:"refresh",title:"Повторить последнее занятие",caption:W[r.key].title,onClick:()=>u(r.key)}),t.jsx(Oe,{icon:"profile",title:"Профиль и настройки",onClick:()=>s("profile")})]})}const jo=(e,n)=>es(e,n)[0];function Fs({app:e,day:n,items:s=es(e.state,n)}){const a=Z(e.state,A(n),e.today).length>=ue;return t.jsx(cr,{items:s.map(u=>{const r=W[u.key];return{id:u.sessionId,image:r.thumb,title:r.title,caption:r.minutes+" мин",restoreDisabled:a,onRestore:n>=e.todayKey?()=>e.restoreCancelled(n,u.sessionId):void 0,onDelete:()=>e.deleteCancelled(n,u.sessionId)}})})}function Ua({app:e}){return e.upcoming?t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:"Ближайшее занятие"})}),t.jsx(lt,{app:e,session:e.upcoming})]}):null}function Eo({app:e,planSaved:n}){const{state:s,today:a,todayKey:u,todaysSessions:r,upcoming:l,weekPlanned:c,weekDone:d,setSheet:m,go:f,openAdd:i,manageSession:g}=e,p=r.find(x=>x.status==="planned"),b=p,w=b?null:r.find(x=>Ce(x.entry)),y=es(s,u),h=r.length<ue&&t.jsx(K,{variant:"secondary",size:"medium",block:!0,icon:"plus",onClick:()=>i(u),children:r.length?"Добавить ещё занятие":"Добавить занятие"}),C=p&&W[p.key],E=r.length>1,D=!s.schedule&&p?.oneOff&&!E,B=t.jsx(ar,{done:d,total:c,kind:C?.focus,caption:E?"Сегодня "+De(r.length)+" · "+r.reduce((x,j)=>x+W[j.key].minutes,0)+" минут":C?(d?"Следующее":"Первое")+" — сегодня, "+C.minutes+" минут":l?"Следующее — "+bs(A(l.day),a).toLowerCase():"На этой неделе всё"});return t.jsxs(t.Fragment,{children:[!D&&B,t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsxs("h2",{children:[D?"Расписание":"Сегодня",E?" · "+De(r.length):""]}),t.jsx("button",{type:"button",className:"wk-link",onClick:()=>m("schedule"),children:D?"Изменить":"Изменить план"})]}),D&&t.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),b&&t.jsx("div",{"data-flash":e.flash===b.id||void 0,children:t.jsx(ur,{image:C.thumb,overline:Ka(b,a),title:C.title,caption:C.meta,onOpen:()=>ut(e,b),onMore:()=>g(b)})}),t.jsx("div",{className:"wk-session-stack",children:r.filter(x=>x!==b).map(x=>t.jsx(lt,{app:e,session:x,resumeVariant:x===w?"primary":"secondary",action:x.status==="planned"?t.jsx(Bs,{session:x,onClick:()=>g(x)}):void 0},x.id))}),!r.length&&t.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),h]}),t.jsx(Fs,{app:e,day:u,items:y}),n&&s.limits!==""&&t.jsx(vs,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>f("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."}),t.jsx(Ua,{app:e}),t.jsx(za,{app:e,compact:D})]})}function Do({app:e,date:n,hasPlan:s}){const{state:a,today:u,todayKey:r,todaysSessions:l,setSheet:c,setTarget:d,manageSession:m,showWeekDay:f,openAdd:i}=e,g=oe(n),p=Z(a,n,u),b=g<r,w=l.find(j=>j.status==="planned"),y=p.filter(j=>j.status==="missed"),h=p.filter(j=>j.status==="planned"),C=p.length===1?p[0]:null,E=h.length?"Расписание":U(n),D=()=>c("schedule"),B=w&&t.jsx(Oe,{icon:"body",title:"Тренировка сегодня",caption:W[w.key].title+" · "+W[w.key].minutes+" мин",onClick:()=>f(r)}),x=()=>{d({day:g,ids:y.map(j=>j.id)}),c("move")};return t.jsxs(t.Fragment,{children:[p.length?t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsx("h2",{children:E}),t.jsx("button",{type:"button",className:"wk-link",onClick:D,children:h.length?"Изменить":"Изменить план"})]}),C?.oneOff&&h.length>0&&t.jsxs("span",{className:"wk-day-card__tag",children:[U(n)," · разовое занятие"]}),t.jsx("div",{className:"wk-session-stack",children:p.map(j=>t.jsx(lt,{app:e,session:j,resumeVariant:C?"primary":"secondary",action:y.length>1&&j.status==="missed"?t.jsx(K,{size:"compact",variant:"secondary",onClick:()=>ut(e,j),children:"Сделать"}):j.status==="planned"?t.jsx(Bs,{session:j,onClick:()=>m(j)}):void 0},j.id))}),C?.status==="missed"&&t.jsx(K,{block:!0,onClick:()=>ut(e,C),children:"Сделать сейчас"}),y.length>0&&t.jsx(K,{variant:"secondary",block:!0,onClick:x,children:y.length===1?"Перенести на другой день":y.length===2?"Перенести оба занятия":"Перенести все занятия"}),!b&&p.length<ue&&t.jsx(K,{block:!0,size:"medium",variant:"secondary",onClick:()=>i(g),children:"Добавить ещё занятие"})]}):t.jsxs(sr,{title:E,onEdit:D,tag:U(n)+" · без тренировки",caption:s?"Обычные дни занятий · "+qa(a.schedule.days):"Расписание ещё не составлено",children:[!b&&t.jsx(K,{variant:"secondary",block:!0,onClick:()=>i(g),children:"Добавить занятие"}),B&&t.jsxs(t.Fragment,{children:[t.jsx("hr",{className:"wk-divider"}),B]})]}),t.jsx(Fs,{app:e,day:g}),p.length>0&&B&&t.jsx("div",{className:"wk-card wk-group",children:B}),!p.length&&t.jsx(Ua,{app:e}),t.jsx(za,{app:e,compact:h.length>0})]})}function Co({app:e}){const{state:n,today:s,todayKey:a,notify:u,selected:r,setSelected:l,monthOffset:c,setMonthOffset:d,monthDir:m,setMonthDir:f,moving:i,setMoving:g,closeMonth:p,moveSessions:b,selectSessions:w,openAdd:y,movedHint:h,setMovedHint:C,placeComplex:E}=e,D=S.useRef(null),B=Wu()&&!e.sheet;Nr(D,B,p);const x=new Date(s.getFullYear(),s.getMonth()+c,1),j=oe(x).slice(0,7),T=r?.startsWith(j)?r:c===0?a:oe(x),V=er(n,s,x.getFullYear(),x.getMonth()),v=A(T),F=Z(n,v,s),O=F[0],G=es(n,T),M=F.length>1,z=M?null:O,ae=T===a?F.find(Y=>Y.status==="planned"):null,ne=z&&Ce(z.entry),I=z&&(z.status==="planned"&&T===a||z.status==="missed"),Be=T>=a&&F.length<ue,we=G.length>0,q=i?.placeKey,ce=Y=>{C(null),f(Y),d(c+Y);const te=new Date(x.getFullYear(),x.getMonth()+Y,1),ve=new Date(te.getFullYear(),te.getMonth()+1,0).getDate();te.setDate(Math.min(v.getDate(),ve)),l(oe(te)),i&&g({...i,to:void 0,count:void 0})};function ye(Y){if(C(null),i){if(Y.key<a||Y.key===i.day)return $.warning(),u(q?"Выберите сегодня или день позже":"Выберите другой день"),!1;const te=q?1:w(i.day,i.ids).length;if(Y.count+te>ue)return $.warning(),u("На этот день можно запланировать до трёх занятий"),!1;g({...i,to:Y.key,count:Y.count})}return l(Y.key),!0}return t.jsxs(Q.div,{ref:D,role:"dialog","aria-modal":B||void 0,"aria-label":"Календарь на месяц",inert:!B,"aria-hidden":!B||void 0,tabIndex:-1,className:"wk-month-layer",style:{"--wk-month-rows":V.length},"data-moving":!!i||void 0,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[t.jsx("div",{className:"wk-month-layer__backdrop",onClick:p,"aria-hidden":"true"}),t.jsxs(Q.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:Se,children:[t.jsx(Re,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:p}),t.jsx(Vu,{surface:!0,onClick:()=>{f(-Math.sign(c)),d(0),i||C(null),ye({key:a,count:e.todaysSessions.length})||(g({...i,to:void 0,count:void 0}),l(a))}})]}),t.jsx(xe,{children:i&&t.jsx(qu,{onCancel:q?p:()=>g(null),children:q?"Выберите день для занятия":"Выберите новый день для занятия "+U(A(i.day))},"banner")}),t.jsxs(Q.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:Se,children:[t.jsx(Hu,{title:tr[x.getMonth()]+" "+x.getFullYear(),weeks:V,selected:T,onSelect:ye,direction:m,attention:h&&{day:h.day,text:"Перенесли с "+U(A(h.from))+" на "+U(A(h.day))},onPrev:c>-6?()=>ce(-1):void 0,onNext:c<12?()=>ce(1):void 0}),t.jsx(Q.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(Y,te)=>{(te.offset.y<-50||te.velocity.y<-400)&&($.tap(),p())},children:t.jsx(Ku,{expanded:!0,onClick:p})})]}),t.jsx(ke,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:i?i.to&&t.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[i.count>0&&t.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",De(i.count),"."]}),q?t.jsxs(K,{block:!0,onClick:()=>E(q,i.to),children:["Добавить на ",i.to===a?"сегодня":U(A(i.to))]}):t.jsxs(K,{block:!0,onClick:()=>b(i,i.to),children:["Перенести на ",U(A(i.to))]})]}):t.jsxs("div",{className:"wk-month-layer__sessions",children:[t.jsx(zu,{dayKey:T,variant:O?.status??"free",dateLabel:de(v)+(T===a?" · сегодня":""),title:"Свободный день",caption:we?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",iconActions:M,onStart:I&&!ne?()=>ut(e,z):void 0,onResume:ne?()=>e.resumeRun({...z.entry,sessionId:z.id}):void 0,onAdd:Be?()=>y(T):void 0,children:O&&t.jsx("div",{className:"wk-session-stack",children:F.map(Y=>t.jsx(lt,{app:e,session:Y,resume:!1,action:Y.status==="planned"||Y.status==="missed"||M&&Ce(Y.entry)?t.jsx(bo,{app:e,session:Y,compact:M,next:Y===ae}):void 0},Y.id))})}),t.jsx(Fs,{app:e,day:T,items:G})]})})]})}function bo({app:e,session:n,compact:s,next:a}){const u=s&&Ce(n.entry),r=s&&(n.status==="missed"||a),l=n.status==="planned"||n.status==="missed";return u||r||l?t.jsxs("div",{className:"wk-session-actions",children:[(u||r)&&t.jsx(K,{variant:"secondary",size:"compact","aria-label":(u?"Продолжить тренировку: ":"Начать тренировку: ")+W[n.key].title,onClick:()=>u?e.resumeRun({...n.entry,sessionId:n.id}):ut(e,n),children:u?"Продолжить":n.status==="missed"?"Сделать":"Начать"}),l&&t.jsx(Bs,{session:n,onClick:()=>e.manageSession(n,n.status==="missed"?"move":"manage")})]}):null}function Bo({app:e}){const{state:n,today:s,plan:a,back:u,setSheet:r,startRun:l,view:c,toggleSaved:d,notify:m,go:f}=e,i=W[c?.key]??a,g=c?.day?A(c.day):null,p=g&&Z(n,g,s).find(x=>x.id===c.sessionId),b=p&&Ce(p.entry),w=p&&p.day>e.todayKey,y=c?.source==="catalog",h=S.useRef(null),{scrollY:C}=ao({container:h}),E=Fe(C,[0,300],[0,90]),D=Fe(C,[-120,0,300],[1.15,1,1.04]),B=async()=>{try{if(Xs.isEmbedded()){await Xs.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:i.title,url:location.href});return}}catch{}m("Поделиться можно из приложения ВКонтакте")};return t.jsxs(be,{app:e,className:"wk-screen--complex",onBack:u,children:[t.jsxs(ke,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:h,children:[t.jsx(Qu,{image:i.cover,title:i.title,onBack:u,onShare:B,liked:n.saved.includes(i.key),onLike:()=>d(i.key),overline:c?.forSchedule?"Подбор для расписания":y?"Подборки тренировок":g?bs(g,s):"Разовое занятие",imageStyle:{y:E,scale:D},tags:[{icon:"clock",label:i.minutes+" мин"},{label:i.moves.length+" "+Ve(i.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),t.jsxs("section",{className:"wk-complex__sheet",children:[n.limits&&t.jsx(vs,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>f("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),t.jsxs("div",{className:"wk-complex__head",children:[t.jsx("h2",{children:"Упражнения"}),t.jsxs("span",{className:"wk-caption",children:[i.moves.length," · ",i.minutes," мин"]})]}),i.moves.map((x,j)=>t.jsx(Zu,{index:j,image:x.poster,title:x.name,dose:x.dose+" · ~"+x.estimate+" мин",onClick:()=>r("technique:"+x.id)},x.id))]})]}),t.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?t.jsx(K,{block:!0,onClick:()=>e.chooseScheduleComplex(i.key),children:"Выбрать для расписания"}):y?t.jsx(K,{block:!0,icon:"calendar",onClick:()=>r("place"),children:"Добавить в календарь"}):w?t.jsx(K,{block:!0,onClick:()=>e.manageSession(p),children:"Управлять занятием"}):b?t.jsx(K,{block:!0,onClick:()=>e.resumeRun({...p.entry,sessionId:p.id}),children:"Продолжить тренировку"}):t.jsx(K,{block:!0,onClick:()=>p?.status==="done"?l(i.key):l(i.key,c?.day??void 0,null,c?.sessionId),children:p?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function Fo({app:e}){const{run:n,setRun:s,finishRun:a,setSheet:u,sheet:r,mediaState:l,plan:c,returnToComplex:d}=e,[m,f]=S.useState(l),[i,g]=S.useState(null),[p,b]=S.useState(null),w=W[n.key]??c,y=S.useMemo(()=>ts(w),[w]),h=y[Math.min(n.step,y.length-1)],C=Cs(y,n.completed,n.step,n.completedSides),E=y[C],{move:D}=h,B=n.phase==="rest",x=B?E??h:h,j=!!x.move.seconds,T=n.reps??Sa(D).value,V=n.left??(B?Ne:D.seconds??0),v=x.move.poster,F=m??(p===v?"error":i===v?"ready":"loading"),O=n.paused||!!r||F!=="ready",G=()=>{f(void 0),b(null),g(null)},M=()=>d(w.key,n.day,n.sessionId),z=S.useRef(!1);S.useEffect(()=>{if(O||n.finished)return;const L=setTimeout(()=>s(re=>No(re,y)),1e3);return()=>clearTimeout(L)},[n,O,y,s]),S.useEffect(()=>{n.done&&!n.finished&&a({...n,done:void 0})},[n,a]);const ae=L=>{$.select(),s(re=>Ro(re,y,L))},ne=()=>{$.success(),s(L=>Qn(L,y,!0))},I=()=>s(L=>Qn(L,y,!1)),Be=()=>{$.tap(),s(L=>({...L,phase:"work",step:C,left:null,reps:null,timedStarted:!1}))},we=L=>L.reduce((re,Pe)=>re+Pe.estimate,0),q=we(w.moves.slice(h.index+(B?1:0)))/we(w.moves),ce=Math.max(1,Math.round(Math.min(w.minutes-n.elapsed/60,w.minutes*q))),ye=!E||E.move.id===D.id&&h.index===w.moves.length-1,Y=w.moves.length+" "+Ve(w.moves.length,"упражнение","упражнения","упражнений")+" · "+w.minutes+" мин",te=$n(n.elapsed)+" · "+(ye&&!B?"почти готово":"осталось ~"+ce+" мин"),ve=B?E?.index??h.index:h.index,Ke=n.completedSides.filter(L=>y[L]?.move.id===D.id).length,as=B?0:j?(Ke+Math.max(0,1-V/D.seconds))/h.sides:.35,ie=E,us=ie&&ie.move.id===x.move.id?"Затем":"Далее";return t.jsxs(be,{app:e,className:"wk-screen--player"+(F==="ready"?"":" wk-screen--player-unavailable"),children:[(F==="ready"||F==="loading"&&!m)&&t.jsx("div",{className:"wk-player__artwork",hidden:F!=="ready",children:t.jsx(aa,{image:v,playing:!O,alt:x.move.name,onLoad:()=>g(v),onError:()=>b(v)})}),t.jsx(dr,{title:F!=="ready"?w.title:B?"Отдых":`Упражнение ${h.index+1} из ${w.moves.length}`,subtitle:F!=="ready"?Y:te,total:w.moves.length,current:ve,value:as,completed:w.moves.flatMap((L,re)=>n.completed.includes(L.id)?[re]:[]),onClose:F==="ready"?()=>u("pause"):M,onMore:F==="ready"?()=>u("pause"):void 0,closeLabel:F!=="ready"?"Закрыть":void 0}),t.jsxs(ke,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":F==="loading"||void 0,children:[t.jsxs(Q.div,{className:"wk-player__stage",drag:F==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{z.current=!0},onDragEnd:(L,re)=>{setTimeout(()=>{z.current=!1},80),Iu(re.offset.x,re.velocity.x,70,500)&&(re.offset.x<0?B?Be():E?ae(C):I():(n.step>0||B)&&ae(B?n.step:n.step-1))},onTap:()=>{z.current||F!=="ready"||($.tap(),u("pause"))},children:[F!=="ready"&&t.jsx(aa,{state:F}),B&&t.jsxs(Q.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",x.index+1," из ",w.moves.length]}),ie&&!B&&F==="ready"&&t.jsx(mr,{label:us,image:ie.move.poster,title:ie.move.id===x.move.id?ie.side:ie.move.name,dose:ie.move.dose})]}),F==="loading"?t.jsx(pr,{}):F==="error"?t.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[t.jsx("h2",{className:"wk-player__name",children:w.title}),t.jsx("p",{className:"wk-secondary-sm",children:Y})]}):t.jsx("section",{className:"wk-player__sheet",children:t.jsx(xe,{mode:"wait",initial:!1,children:t.jsx(Q.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:B?t.jsxs(t.Fragment,{children:[t.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",x.move.dose]}),t.jsx("h2",{className:"wk-player__name",children:x.move.name}),t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(ua,{seconds:V,total:n.restTotal??Ne,caption:"отдых"}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",x.move.prep?" "+x.move.prep:""]}),t.jsx(K,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(L=>({...L,left:(L.left??Ne)+10,restTotal:(L.restTotal??Ne)+10})),children:"10 сек"})]})]})]}):t.jsxs(t.Fragment,{children:[h.side&&t.jsx("span",{className:"wk-caption",children:h.side}),t.jsx("h2",{className:"wk-player__name",children:D.name}),j?t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(ua,{seconds:V,total:D.seconds,caption:"из "+$n(D.seconds).replace(/^0/,"")}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsx("p",{className:"wk-secondary-sm",children:D.tip}),t.jsx(K,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(L=>({...L,left:(L.left??D.seconds)+10})),children:"10 сек"})]})]}):t.jsxs(t.Fragment,{children:[t.jsx(hr,{onClick:()=>u("technique:"+D.id),children:D.tip}),t.jsx(fr,{value:T,unit:"раз",label:Sa(D).label,onMinus:T>1?()=>s(L=>({...L,reps:T-1})):void 0,onPlus:()=>s(L=>({...L,reps:T+1}))})]})]})},n.step+n.phase)})})]}),F==="error"&&t.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[t.jsx(K,{block:!0,onClick:G,children:"Повторить"}),t.jsx(K,{block:!0,variant:"secondary",onClick:M,children:"Вернуться к комплексу"})]}),F==="ready"&&t.jsx("div",{className:"wk-player__footer",children:t.jsx(yr,{action:B?"Начать сейчас":j?n.paused?"Продолжить":"Пауза":ye&&!E?"Завершить":"Готово",variant:!B&&j&&!n.paused?"dark":"primary",onAction:B?Be:j?()=>s(L=>({...L,paused:!L.paused})):ne,onPrev:n.step>0||B?()=>ae(B?n.step:n.step-1):void 0,onNext:B?Be:E?()=>ae(C):I})})]})}function No(e,n){const s={...e,elapsed:e.elapsed+1},a=n[e.step];if(e.phase==="rest"){const u=(e.left??Ne)-1;return u===3&&$.tap(),u<=0?{...s,phase:"work",step:Cs(n,e.completed,e.step,e.completedSides),left:null,reps:null,restTotal:null,timedStarted:!1}:{...s,left:u}}if(a.move.seconds){const u=(e.left??a.move.seconds)-1;return u<=0?($.success(),Qn(s,n,!0)):{...s,left:u,timedStarted:!0}}return s}function Qn(e,n,s){const a=n[e.step],u=s?[...new Set([...e.completedSides,e.step])]:e.completedSides,l=s&&n.every((f,i)=>f.move.id!==a.move.id||u.includes(i))?[...new Set([...e.completed,a.move.id])]:e.completed,c=Cs(n,l,e.step,u),d=n[c],m={...e,completed:l,completedSides:u,timedStarted:!1};return d?d.move.id===a.move.id?{...m,step:c,phase:"work",left:null,reps:null}:{...m,phase:"rest",left:Ne,restTotal:Ne,reps:null}:{...m,done:!0}}function Ro(e,n,s){const a=Math.max(0,Math.min(n.length-1,s));return{...e,step:a,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}}function Po({app:e}){const{state:n,setState:s,home:a,run:u,resumeRun:r,toggleSaved:l,todaysSessions:c,weekDone:d,weekPlanned:m}=e,f=W[u.key],[i,g]=S.useState(null),[p,b]=S.useState([]),[w,y]=S.useState(!1),h=f.moves.length,C=u.completed.length,E=Va(u),D={day:u.day,key:u.key,sessionId:u.sessionId,completed:C,total:h,checkpoint:E},B=C===h?"done":E?"partial":"none",x=A(u.day),j=d,T=c.find(M=>M.status==="planned"&&M.id!==u.sessionId),V=B==="done"?[{value:f.minutes,label:"минут"},{value:C+"/"+h,label:"упражнений"},{value:j+" из "+(m||1),label:"за неделю"}]:[{value:C+"/"+h,label:"упражнений"},{value:Math.round(C/h*100)+"%",label:"комплекса"},{value:j+" из "+(m||1),label:"за неделю"}],v=i==="hard"&&!w,F=(M=i,z=p)=>{y(!0),$.success(),s(ae=>({...ae,history:ae.history.map(ne=>(u.sessionId?ne.sessionId===u.sessionId:ne.day===u.day&&ne.key===u.key)?{...ne,load:M,reasons:z}:ne)}))},O=M=>{g(M),M!=="hard"&&setTimeout(()=>F(M,[]),450)},G=t.jsx(K,{block:!0,variant:"tertiary",onClick:()=>l(f.key),children:n.saved.includes(f.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return t.jsxs(be,{app:e,className:"wk-screen--result",onBack:a,children:[t.jsxs("header",{className:"wk-navbar",children:[t.jsx(Re,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:a}),t.jsx("h1",{children:"Результат"}),t.jsx("span",{})]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[t.jsxs("div",{className:"wk-screen__content",children:[t.jsx(xe,{initial:!1,children:!v&&t.jsxs(Q.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:Se,children:[t.jsx(gr,{status:B,date:de(x),plan:f.title,metrics:V,completed:C,total:h,note:B==="done"?"Тренировка отмечена в календаре.":B==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),E&&t.jsx(Ra,{onResume:()=>r(D)})]},"card")}),!v&&B==="done"&&T&&t.jsxs("section",{className:"wk-card wk-result-next",children:[t.jsx("h2",{children:"Сегодня ещё одно занятие"}),t.jsx(lt,{app:e,session:T,tone:"muted",overline:T.reminder&&T.reminder!=="off"?"Сегодня · в "+T.reminder+", можно раньше":"Сегодня"})]}),B!=="none"&&t.jsx(xr,{state:w?"thanks":i==="hard"?"details":"question",load:i,onLoad:O,reasons:p,onReason:M=>b(z=>z.includes(M)?z.filter(ae=>ae!==M):[...z,M])})]}),!v&&t.jsx("div",{className:"wk-result__incomplete-actions",children:G})]}),(B==="done"||v)&&t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:v?t.jsx(K,{block:!0,onClick:()=>F(),children:"Готово"}):t.jsx(K,{block:!0,onClick:a,children:"К тренировкам"})})]})}function _o({app:e}){const{state:n,setState:s,today:a,sheet:u,setSheet:r,notify:l,draft:c,pickerDraft:d,go:m}=e,f=W[c.current?.planKey??n.schedule?.key]??e.plan,[i,g]=S.useState(c.current?.days??n.schedule?.days??[me(a)]),[p,b]=S.useState(!!(n.schedule||c.current)),w=u==="reminder-mode",y=x=>{b(!0),g(j=>j.includes(x)?j.filter(T=>T!==x):[...j,x])},h=()=>{c.current=null,r(null)},C={days:i.slice().sort(),key:f.key},{conflicts:E}=sa(n,C,a),D=()=>{!i.length||E.length||(s(x=>{const j=sa(x,C,a);return j.conflicts.length?x:{...j.next,focus:f.focus,minutes:f.minutes}}),h(),$.success(),n.schedule?l("Расписание сохранено: "+fo(i)):(e.expanded&&e.closeMonth(),e.screen!=="home"&&e.home(),e.setPlanNotice("progress")))},B=x=>{s(j=>({...j,reminderMode:x})),r("schedule")};return t.jsx(pe,{title:w?"Напоминания":"Расписание",onClose:h,divider:!1,onBack:w?()=>r("schedule"):void 0,footer:!w&&t.jsx(he,{primary:n.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:D,disabled:!i.length||E.length>0}),children:w?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Когда напомнить?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления». Настройка «Не напоминать» действует на все занятия."})]}),t.jsx(br,{detailed:!0,selected:Gn(n).id,onSelect:B})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"В какие дни занимаемся?"}),t.jsx("p",{className:"wk-secondary-sm",children:n.schedule?"Сейчас "+n.schedule.days.length+" "+Ve(n.schedule.days.length,"день","дня","дней")+" в неделю: "+qa(n.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),t.jsxs("div",{className:"wk-weekday-block",children:[t.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:ot.map((x,j)=>t.jsx(Rr,{label:x,fullLabel:js[j],selected:i.includes(j),onToggle:()=>y(j)},x))}),t.jsx(Pr,{active:!p&&!w&&i.length===1,column:me(a)}),!i.length&&t.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),E.length>0&&t.jsxs("p",{className:"wk-move-warning",role:"status",children:["Уже есть 3 занятия ",E.map(x=>U(A(x))).join(", "),". Освободите место в календаре или выберите другие дни."]}),t.jsxs("div",{children:[t.jsx(at,{label:"Комплекс",value:f.title+" · "+f.minutes+" мин",image:f.cover,onClick:()=>{c.current={days:i,planKey:f.key},d.current=null,r(null),m("schedule-picker")}}),t.jsx(at,{label:"Напоминания",value:Gn(n).label,icon:"profile-bell",divider:!1,onClick:()=>r("reminder-mode")})]})]})})}function ws({options:e,selected:n,onSelect:s}){const a=S.useId();return t.jsx("div",{className:"wk-sheet-choices",children:e.map(u=>t.jsx(Ds,{name:a,value:u.id,title:u.label??u.title,caption:u.caption,selected:n===u.id,onSelect:()=>{$.select(),s(u.id)},mark:!1},u.id))})}const Ns=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(e,n)=>e.minutes-n.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(e,n)=>n.minutes-e.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(e,n)=>e.moves.length-n.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(e,n,s)=>Number(s.includes(n.key))-Number(s.includes(e.key))}];function $a(e,n=e.sort){const{exploreFilter:s,state:a}=e,u=Ns.find(r=>r.id===n).compare;return it.filter(r=>s===10?r.minutes<=10:!s||r.focus===s).sort((r,l)=>u(r,l,a.saved)||r.minutes-l.minutes||l.focus.localeCompare(r.focus))}const Ga=e=>e+" "+Ve(e,"комплекс","комплекса","комплексов");function Ao({app:e}){const{back:n,go:s,setSheet:a,exploreFilter:u,setExploreFilter:r,sort:l,openComplex:c}=e,d=$a(e),m=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:n,children:[t.jsx(Es,{title:"Подборки тренировок",onBack:n,action:t.jsx(Re,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>s("saved")})}),t.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[t.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>a("sort"),"aria-haspopup":"dialog",children:[t.jsx(rt,{name:"sort",size:20}),Ns.find(f=>f.id===l).label]}),t.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),m.map(([f,i])=>t.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":u===f,onClick:()=>r(f),children:i},f??"all"))]}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:Ga(d.length)})}),d.map(f=>t.jsx(Na,{image:f.thumb,title:f.title,caption:f.meta,right:f.focus==="balance",onClick:()=>c(f.key,null,null,!1,"catalog")},f.key))]}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Oe,{icon:"info",title:"Как выбрать комплекс",onClick:()=>a("collection-help")})})]})]})}function Mo({app:e}){const{state:n,back:s,openComplex:a,toggleSaved:u}=e,r=n.saved.map(l=>W[l]).filter(Boolean);return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:s,children:[t.jsx(Es,{title:"Сохранённые",onBack:s}),t.jsx(ke,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:r.length?t.jsx("section",{className:"wk-section",children:r.map(l=>t.jsx(Na,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>a(l.key,null,null,!1,"catalog"),action:t.jsx(Re,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>u(l.key)})},l.key))}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-saved-empty",children:[t.jsx(rt,{name:"heart",size:32}),t.jsx("h2",{children:"Пока ничего не сохранено"}),t.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),t.jsx(K,{block:!0,variant:"secondary",onClick:s,children:"К подборкам"})]})})]})}function To({app:e}){const[n,s]=S.useState(e.sort),a=()=>e.setSheet(null);return t.jsxs(pe,{title:"Сортировка",onClose:a,divider:!1,footer:t.jsx(he,{primary:"Показать "+Ga($a(e,n).length),onPrimary:()=>{e.setSort(n),a()}}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Как показать комплексы?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),t.jsx(ws,{options:Ns,selected:n,onSelect:s})]})}const ka=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],Lo=e=>e.startsWith("0")?e.slice(1):e;function Io({app:e}){const{state:n,today:s,todayKey:a,selected:u,target:r,sheet:l,setSheet:c,commitExtra:d}=e,m=r?.day??u??a,f=A(m),i=m===a,g=Z(n,f,s),p=g[0]&&W[g[0].key],b=i&&!p&&!n.schedule,[w,y]=S.useState(i&&p?.focus==="body"?"balance":e.plan.focus),[h,C]=S.useState(b&&e.plan.minutes===10),[E,D]=S.useState(i&&p?"19:00":"09:00"),B=it.find(M=>M.focus===w),x=h?W[w+"-10"]:B,j=l==="add-plan",T=l==="add-reminder",V=Gn(n).id==="off",v=i&&p,F=Aa.map(M=>v?{...M,caption:M.id===p.focus?"Повторить ещё раз":M.id==="balance"?"Мягко разгрузит после силового":M.caption}:M);i&&p?.focus==="body"&&F.reverse();const O=()=>c(null),G=b?"Разовое занятие":i?p?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+U(f);return t.jsx(pe,{title:T?"Напоминание":j?"Подобрать комплекс":G,onClose:O,onBack:T||j?()=>c("add"):void 0,divider:!1,footer:!T&&t.jsx(he,{primary:j?"Выбрать комплекс":b?"Добавить занятие":"Добавить на "+(i?"сегодня":U(f)),disabled:g.length>=ue,onPrimary:()=>j?c("add"):d(m,x.key,E)}),children:T?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Когда напомнить?"})}),t.jsx(ws,{options:ka,selected:E,onSelect:M=>{D(M),c("add")}})]}):b&&!j?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsxs("h3",{children:["Занятие на ",U(f),", ",js[me(f)]]}),t.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),t.jsxs("div",{children:[t.jsx(at,{label:"Комплекс",value:x.title+" · "+x.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),t.jsx(at,{label:"Напоминание",trailing:V?"none":"chevron",value:V?"Выключены в настройках":ka.find(M=>M.id===E).label,icon:"profile-bell",onClick:V?void 0:()=>c("add-reminder"),divider:!1})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:j?"Что хотите потренировать?":i?"Что добавим на сегодня?":"Что потренируем?"}),t.jsx("p",{className:"wk-secondary-sm",children:j?"Все комплексы — дома и без инвентаря":p?"Уже есть: "+g.map(M=>W[M.key].title+" · "+W[M.key].minutes+" мин").join(", "):i?"Разовое занятие на сегодня":"Только "+nr[me(f)]+" — недельный план не изменится"})]}),t.jsx(ws,{options:F,selected:w,onSelect:y}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[t.jsx("button",{type:"button","aria-pressed":h,onClick:()=>{$.select(),C(!0)},children:"10 минут"}),t.jsxs("button",{type:"button","aria-pressed":!h,onClick:()=>{$.select(),C(!1)},children:[B.minutes," минут"]})]}),!j&&t.jsx(at,{label:"Напоминание",trailing:V?"none":"chevron",value:V?"Выключены в настройках":E==="off"?"Не напоминать":(i?"Сегодня":U(f))+" в "+Lo(E),icon:"profile-bell",onClick:V?void 0:()=>c("add-reminder"),divider:!1})]})})}function Wo({app:e}){const{state:n,setSheet:s,openComplex:a}=e,[u,r]=S.useState(n.focus),[l,c]=S.useState(n.minutes),d=it.find(i=>i.focus===u),m=l===10?10:d.minutes,f=S.useId();return t.jsxs(pe,{title:"Подобрать комплекс",divider:!1,onClose:()=>s(null),footer:t.jsx(he,{primary:"Посмотреть комплекс",onPrimary:()=>a(u+"-"+m,null)}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Что хотите потренировать?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),t.jsx("div",{children:[...Aa].reverse().map(i=>t.jsx(Ds,{name:f,value:i.id,title:i.title,caption:i.caption,selected:u===i.id,onSelect:()=>{$.select(),r(i.id)}},i.id))}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-chip-row",children:[t.jsx(xs,{selected:m===10,onClick:()=>c(10),children:"10 минут"}),t.jsxs(xs,{selected:m!==10,onClick:()=>c(d.minutes),children:[d.minutes," минут"]})]})]})}function Oo({app:e}){const{back:n,setSheet:s,openComplex:a,draft:u,pickerDraft:r}=e,[l,c]=S.useState(r.current?.key??u.current?.planKey??e.plan.key),[d,m]=S.useState(r.current?.filter??null),f=W[l],i=!d||f.minutes===d,g=S.useId(),p=()=>{n(),s("schedule")},b=h=>{m(h),r.current={key:l,filter:h}},w=h=>{c(h),r.current={key:h,filter:d}},y=()=>{u.current={...u.current,planKey:l},p()};return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:p,children:[t.jsx(Es,{onBack:p}),t.jsxs(ke,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[t.jsxs("div",{className:"wk-schedule-picker__intro",children:[t.jsx("h1",{children:"Выберите комплекс"}),t.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),t.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(h=>t.jsx(xs,{selected:d===h,onClick:()=>b(h),children:h?h+" мин":"Все"},h??"all"))}),t.jsx("div",{className:"wk-schedule-picker__list",children:it.filter(h=>!d||h.minutes===d).map(h=>t.jsx(Ju,{name:g,value:h.key,title:h.title,image:mo[h.key],minutes:h.minutes,meta:h.meta.split(" · ")[1]+" · "+(h.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:h.key===l,onSelect:()=>w(h.key),onPreview:()=>a(h.key,null,null,!0)},h.key))})]}),t.jsx("div",{className:"wk-sticky-cta",children:t.jsx(K,{block:!0,disabled:!i,onClick:y,children:i?`Выбрать · ${f.minutes} мин`:"Выберите комплекс"})})]})}function Yo({app:e}){const{state:n,today:s,todayKey:a,setSheet:u,sheet:r,target:l,setMoving:c,moveSessions:d,selectSessions:m,openMonth:f,expanded:i}=e,g=l?.day??a,p=A(g),b=r==="move",[w,y]=S.useState(null),h=m(g,l?.ids),C=h[0],E=C&&W[C.key],D={day:g,ids:h.map(F=>F.id)},B=h.length>1,x=g<a?s:Ye(p,1),j=Array.from({length:3},(F,O)=>Ye(x,O)),T=j.every(F=>Un(F,p)===0),V=w?Z(n,A(w),s).length:0,v=()=>u(null);return t.jsxs(pe,{title:b?B?"Перенести занятия":"Перенести занятие":de(p),onClose:v,divider:!1,onBack:b&&e.moveParent.current?()=>{y(null),u("manage")}:void 0,footer:b&&t.jsx(he,{primary:w?"Перенести на "+U(A(w)):"Выберите день",disabled:!w||!C,onPrimary:()=>d(D,w)}),children:[E?t.jsx(_a,{image:E.thumb,overline:b?de(p):void 0,title:B?De(h.length):E.title,caption:B?h.map(F=>W[F.key].title).join(" · "):(C.status==="missed"?"Пропущено · ":"Запланировано · ")+E.minutes+" мин"}):t.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),C&&(b?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"На какой день?"}),t.jsx("p",{className:"wk-secondary-sm",children:T?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),t.jsxs("div",{className:"wk-date-options",children:[j.map(F=>{const O=oe(F),G=Z(n,F,s).length,M=G+h.length>ue;return t.jsx(Xn,{weekday:ot[me(F)],date:F.getDate(),state:M?"busy":w===O?"selected":"free",note:G?De(G):void 0,onClick:()=>y(O)},O)}),t.jsx(Xn,{state:"other",onClick:()=>{v(),c(D),i||f(g)}})]}),V>0&&t.jsxs("p",{className:"wk-move-warning",children:[t.jsx(rt,{name:"info",size:18}),"На ",U(A(w))," уже запланировано ",De(V),"."]})]}):t.jsxs("div",{className:"wk-action-list",children:[C.status==="planned"&&!B&&t.jsx(fs,{icon:"sort",title:"Заменить комплекс",caption:"Только на этот день",onClick:()=>u("replace")}),t.jsx(fs,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>u("move")}),t.jsx(fs,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>e.manageSession(C,"confirm-cancel")})]}))]})}function Vo({app:e}){const{selected:n,target:s,todayKey:a,selectSessions:u,setSheet:r,replaceComplex:l}=e,c=s?.day??n??a,d=u(c,s?.ids).find(p=>p.status==="planned"),[m,f]=S.useState(d?.key),i=S.useId(),g=U(A(c));return t.jsx(pe,{title:"Заменить комплекс",onClose:()=>r(null),onBack:()=>r("manage"),divider:!1,footer:t.jsx(he,{primary:"Заменить на "+g,disabled:!d||!m||m===d.key,onPrimary:()=>l(d,m)}),children:d?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsxs("h3",{children:["Что будет ",g,"?"]}),t.jsx("p",{className:"wk-secondary-sm",children:"Комплекс изменится только на эту дату."})]}),t.jsx("div",{className:"wk-sheet-choices",children:it.map(p=>t.jsx(Ds,{name:i,value:p.key,image:p.thumb,title:p.title,caption:p.key===d.key?"Сейчас в этот день · "+p.minutes+" мин":p.meta,selected:m===p.key,mark:!1,onSelect:()=>{$.select(),f(p.key)}},p.key))})]}):t.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."})})}function qo({app:e}){const{state:n,today:s,todayKey:a,view:u,setSheet:r,placeComplex:l,pickPlaceDay:c}=e,d=W[u?.key]??e.plan,[m,f]=S.useState(null),i=Array.from({length:3},(w,y)=>Ye(s,y)),g=m?Z(n,A(m),s).length:0,p=w=>w===a?"сегодня":U(A(w)),b=Gn(n).id;return t.jsxs(pe,{title:"Добавить в календарь",onClose:()=>r(null),divider:!1,footer:t.jsx(he,{primary:m?"Добавить на "+p(m):"Выберите день",disabled:!m||g>=ue,onPrimary:()=>l(d.key,m)}),children:[t.jsx(_a,{image:d.thumb,overline:"Разовое занятие",title:d.title,caption:d.meta}),t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"На какой день?"}),t.jsx("p",{className:"wk-secondary-sm",children:m&&m!==a&&b!=="off"?"Напомним в 9:00 в день занятия.":"Добавим отдельное занятие в расписание."})]}),t.jsxs("div",{className:"wk-date-options",children:[i.map((w,y)=>{const h=oe(w),C=Z(n,w,s).length;return t.jsx(Xn,{weekday:y===0?"Сегодня":ot[me(w)],date:w.getDate(),state:C>=ue?"busy":m===h?"selected":"free",note:C?De(C):void 0,onClick:()=>f(h)},h)}),t.jsx(Xn,{state:"other",onClick:()=>c(d.key)})]}),g>0&&t.jsxs("p",{className:"wk-move-warning",children:[t.jsx(rt,{name:"info",size:18}),m===a?"Сегодня":U(A(m))," уже запланировано ",De(g),"."]})]})}function Ho({app:e}){const n=e.target?.day??e.todayKey,s=e.selectSessions(n,e.target?.ids)[0],a=()=>e.setSheet(null);return s?t.jsxs(_r,{title:"Отменить занятие "+U(A(n))+"?",onCancel:a,onConfirm:()=>e.cancelSession(n,s.id),children:[de(A(n))," · ",W[s.key].title,". Остальные дни плана останутся."]}):null}function Ko({app:e}){const{run:n,setRun:s,setSheet:a,finishRun:u}=e,r=W[n.key],l=ts(r),c=l[n.step],d=n.left??c.move.seconds,m=()=>{a(null),s(f=>({...f,paused:!1}))};return t.jsx(pe,{onClose:m,label:"Тренировка на паузе",header:t.jsxs("header",{className:"wk-pause-header",children:[t.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),t.jsx("h2",{children:"Тренировка на паузе"}),t.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",r.moves.length," · прошло ",$n(n.elapsed),c.move.seconds&&n.phase==="work"?" · таймер остановлен на "+$n(d).replace(/^0/,""):""]})]}),footer:t.jsxs(ke,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[t.jsx(K,{block:!0,onClick:m,children:"Продолжить"}),t.jsx(K,{block:!0,variant:"secondary",onClick:()=>{a(null),s(f=>({...f,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}))},children:"Начать упражнение заново"}),t.jsx(K,{block:!0,variant:"secondary",onClick:()=>{a(null),s(f=>({...Qn(f,l,!1),paused:!1}))},children:"Пропустить упражнение"}),t.jsx(K,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>u(n),children:"Завершить тренировку"})]})})}function zo({app:e,id:n}){const{setSheet:s}=e,a=Object.values(W).flatMap(u=>u.moves).find(u=>u.id===n);return t.jsxs(pe,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>s(null),footer:t.jsx(he,{primary:"Понятно",onPrimary:()=>s(null)}),children:[t.jsxs("div",{className:"wk-technique__heading",children:[t.jsx("h3",{children:a.name}),t.jsx("p",{className:"wk-secondary-sm",children:a.dose})]}),t.jsx("img",{className:"wk-technique__media",src:a.poster,alt:a.name}),t.jsx("ol",{className:"wk-technique__steps",children:a.steps.map((u,r)=>t.jsx(Q.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...Se,delay:.1+r*.05},children:u},u))})]})}Ha.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},initialPlanNotice:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const X="2026-12-03",R={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},Rs={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},Uo={...R,history:[]},Ps={...R,history:[{day:X,key:"body-20",completed:5,total:5},...R.history]},_s={key:"body-20",day:X,sessionId:"schedule:"+X},qe={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},He={...R,addedSessions:{[X]:[qe]}},$o={reminderUpdates:[{id:"streak-example",type:"streak",created:X,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:R.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},fe={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:X,sessionId:_s.sessionId,paused:!1,loading:!1},ss=e=>({...fe,completed:e,finished:!0,paused:!0}),ii={title:"Сценарии/Мини-приложение",component:Ha,decorators:[Ou],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:X,persist:!1,insets:{top:47,bottom:34}}},P=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),kt={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:P("225-46")},wt={name:"1.2 · Главная до настройки",args:{initialState:{}}},vt={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Ge={name:"1.4 · Сегодня и завтра",args:{initialState:R},parameters:P("229-362")},jt={name:"1.8 · Виджет «План составлен»",args:{initialState:Uo,initialPlanNotice:"docked"},parameters:P("230-5867")},Et={name:"1.8 · Сохранение плана · отскок",args:{initialState:{},initialSheet:"schedule"},parameters:{fitPhone:!0,docs:{description:{story:"Нажмите «Сохранить расписание», чтобы увидеть, как кольцо замыкается, а зелёная галочка подпрыгивает и опускается на место виджета."}}}},Dt={name:"1.9 · Месяц",args:{initialState:R,initialScreen:"month"}},Ct={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},bt={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:R},parameters:P("230-7038")},Xe={name:"2.1 · Комплекс",args:{initialState:R,initialScreen:"complex",initialView:_s},parameters:P("849-15315")},Bt={name:"2.11 · Комплекс · прокрутка до упражнений",args:Xe.args,parameters:P("849-15430"),play:({canvasElement:e})=>{const n=e.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},Je={name:"2.2 · Упражнение на повторы",args:{initialState:R,initialScreen:"player",initialRun:fe}},Ft={name:"2.3 · Отдых между упражнениями",args:{initialState:R,initialScreen:"player",initialRun:{...fe,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},Nt={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:R,initialRun:{...fe,step:1,elapsed:151,completed:["1689"]}},parameters:P("858-15747")},Rt={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:R,initialRun:{...fe,step:2,elapsed:340,completed:["1689","3132"]}},parameters:P("858-15810")},Pt={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:R,initialRun:{...fe,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:P("858-15874")},_t={name:"2.7 · Упражнение на время",args:{initialState:R,initialScreen:"player",initialRun:{...fe,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},At={name:"2.18 · Пауза",args:{initialState:R,initialScreen:"player",initialSheet:"pause",initialRun:{...fe,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},Mt={name:"2.13 · Тренировка загружается",args:{initialState:R,initialScreen:"player",initialRun:fe,mediaState:"loading"}},Tt={name:"2.12 · Тренировка не загрузилась",args:{initialState:R,initialScreen:"player",initialRun:fe,mediaState:"error"}},Lt={name:"2.8 · Результат и оценка",args:{initialState:Ps,initialScreen:"result",initialRun:ss(["1689","3132","0659","1373","1407"])}},It={name:"2.9 · Занятие выполнено",args:{initialState:Ps}},Wt={name:"2.14 · Занятие без выполнения",args:{initialState:{...R,history:[{day:X,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:ss([])}},Ot={name:"2.15 · Частично выполнено",args:{initialState:{...R,history:[{day:X,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:ss(["1689","3132"])}},Yt={name:"3.2 · Свободный день",args:{initialState:R,initialScreen:"month",initialSelected:"2026-12-07"},parameters:P("846-14190")},Vt={name:"3.13 · Выбран свободный день",args:{initialState:R,initialSelected:"2026-12-05"}},qt={name:"3.11 · Следующая неделя",args:{initialState:R,initialSelected:"2026-12-10"}},Ht={name:"4.1 · Управление занятием",args:{initialState:R,initialSheet:"manage"}},Qe={name:"4.2 · Перенос занятия",args:{initialState:R,initialSheet:"move"}},Kt={name:"6.3 · Техника упражнения",args:{initialState:R,initialScreen:"complex",initialView:_s,initialSheet:"technique:1689"},parameters:{...P("230-7284"),hideStatus:!0}},zt={name:"Безопасные отступы VK",args:{initialState:R,insets:{top:44,bottom:34}}},Ut={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:"100vh"},children:t.jsx(e,{})})],args:{initialState:R,wide:!0,insets:{top:0,bottom:0}}},Ze={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:R},parameters:P("230-9759")},$t={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:Rs}},Gt={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},Xt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Jt={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:Rs}},Qt={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Zt={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},en={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},tn={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:Rs}},et={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:$o},parameters:P("230-5320")},nn={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:R},parameters:P("230-5373")},sn={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...He,reminderMode:"off"}}},an={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},un={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:R}},rn={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...R,moved:{[X]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:X,to:"2026-12-06",created:X}]}}},on={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...R,cancelled:[X],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:X,to:null,created:X}]}}},ln={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...R,history:[{day:X,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},cn={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:560,maxWidth:360},children:t.jsx(e,{})})],args:{...Je.args,insets:{top:0,bottom:16}}},dn={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:R,initialSheet:"add"},parameters:P("997-17653")},mn={name:"1.19 · Два занятия сегодня",args:{initialState:He},parameters:P("998-17994")},pn={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:He,initialScreen:"month"},parameters:P("1003-18848")},hn={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...He,history:Ps.history},initialScreen:"result",initialRun:ss(["1689","3132","0659","1373","1407"])},parameters:P("998-18257")},fn={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:R,initialSelected:"2026-12-05",initialSheet:"add"},parameters:P("997-17799")},yn={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...R,addedSessions:{"2026-12-05":[{...qe,key:"body-20",reminder:"09:00"}]}}},parameters:P("998-18362")},gn={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...R,addedSessions:{"2026-12-10":[qe]}}},parameters:P("998-18534")},xn={name:"4.6 · Перенос на день с другим занятием",args:Qe.args,parameters:P("229-1867"),play:async({canvas:e,userEvent:n})=>{const s=await e.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(s),s.blur()}},Sn={name:"4.8 · Подтверждение отмены занятия",args:{...Ge.args,initialSheet:"confirm-cancel"},parameters:P("229-2669")},Ee={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:R},parameters:P("230-8721")},kn={name:"6.15 · Подборки · до 10 минут",args:{...Ee.args,initialFilter:10},parameters:P("230-9515")},wn={name:"6.16 · Подборки · баланс",args:{...Ee.args,initialFilter:"balance"},parameters:P("230-9611")},vn={name:"6.18 · Сортировка подборок",args:{...Ee.args,initialSheet:"sort"},parameters:P("996-17708")},jn={name:"8.5 · Все уведомления прочитаны",args:et.args,parameters:P("1002-18873"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Прочитать все"})),await e.findByText("Все уведомления прочитаны")}},En={name:"9.10 · Расписание из профиля",args:{...Ze.args,initialSheet:"schedule"},parameters:P("999-18599")},Dn={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:P("230-8213")},Cn={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[X]:[{...qe,key:"body-20",reminder:"09:00"}]}}},parameters:P("230-8361")},tt={name:"4.9 · Занятие отменено · отдельный блок",args:{initialState:{...R,cancelled:[X]}},parameters:P("230-45")},bn={name:"6.17 · Как выбрать комплекс",args:{...Ee.args,initialSheet:"collection-help"},parameters:P("230-9707")},Bn={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...R,saved:["body-20","balance-10"]}},parameters:P("230-5182")},Fn={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:P("230-5287")},Nn={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...R,saved:["body-20"]}},parameters:P("230-5251"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Пока ничего не сохранено")}},Zn={parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:t.jsx(e,{})})]},Xa="2026-12-08",Go={day:Xa,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},Ja={today:Xa,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[Go]}},Rn={name:"2.17 · Месяц · продолжить или добавить",args:Ja,parameters:P("859-16672")},Pn={...Zn,name:"2.17 · Месяц · частичное занятие на компактном экране",args:Ja},As={...He,addedSessions:{[X]:[qe,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},_n={name:"1.20 · Три занятия · статистика над списком",args:{initialState:As},parameters:P("1040-78")},An={...Zn,name:"1.20 · Три занятия · прокрутка под календарём",args:{initialScreen:"month",initialState:As,insets:{top:42,bottom:34}}},Mn={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Составить расписание"})),await n.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByText("План составлен",{selector:".wk-plan-saved strong"}),await n.click(await e.findByRole("button",{name:"Добавить ещё занятие"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},Qa={...As,history:[{day:X,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},Tn={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:Qa},parameters:P("1040-78"),play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-section--sessions .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},Ln={...Zn,name:"1.20 · Несколько занятий · компактные действия",args:{initialScreen:"month",initialState:Qa,insets:{top:42,bottom:34}},parameters:{...Zn.parameters,...P("1053-19243")},play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку: Занятие на всё тело",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются компактные действия")}},In={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{...R,limits:"Без прыжков"}},parameters:P("1057-20355"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},Wn={name:"1.3 · Недельный план · дата уже заполнена",args:{initialSheet:"schedule",initialState:{...R,addedSessions:{"2026-12-05":[qe,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},On={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...He,cancelledSessions:{[X]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:P("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},Yn={name:"4.9.2 · Отменённое занятие удалено",args:tt.args,play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Удалить отменённое занятие: Занятие на всё тело"})),await e.findByText("Отменённое занятие удалено")}},Vn={name:"4.13 · Заменить комплекс на день",args:{initialState:R,initialSelected:"2026-12-04",initialSheet:"replace"},parameters:P("1105-20818")},qn={name:"4.14 · Комплекс заменён на одну дату",args:{initialSelected:"2026-12-04",initialState:{...R,swapped:{"schedule:2026-12-04":"balance-15"}}},parameters:P("1105-20886")},nt={name:"6.19 · Комплекс из подборки",args:{initialState:R,initialScreen:"complex",initialView:{key:"balance-15",source:"catalog"}},parameters:P("1107-21856")},st={name:"6.20 · Добавить в календарь",args:{...nt.args,initialSheet:"place"},parameters:P("1105-20919")},Hn={name:"6.20.1 · Выбрать дату в календаре",args:st.args,parameters:P("1105-20984"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Другой",exact:!0})),await e.findByRole("dialog",{name:"Календарь на месяц"})}},Kn={name:"6.21 · Комплекс из подборки добавлен",args:{initialSelected:"2026-12-05",initialState:{...R,addedSessions:{"2026-12-05":[{id:"one-off:catalog",key:"balance-15",oneOff:!0,reminder:"09:00"}]}}},parameters:P("1105-21031")},li=["Welcome","FirstVisit","Schedule","Today","PlanReady","PlanSaveFlow","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay","CancelledDeleted","ReplaceWorkoutForDate","ReplacedWorkoutForDate","CatalogComplex","CatalogPlace","CatalogPlaceMonth","CatalogPlaced"];kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
  name: '1.1 · Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: layout('225-46')
}`,...kt.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...wt.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...vt.parameters?.docs?.source}}};Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...Ge.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · Виджет «План составлен»',
  args: {
    initialState: newPlan,
    initialPlanNotice: 'docked'
  },
  parameters: layout('230-5867')
}`,...jt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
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
}`,...Et.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...Dt.parameters?.docs?.source}}};Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...Ct.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...bt.parameters?.docs?.source}}};Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...Xe.parameters?.docs?.source}}};Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...Bt.parameters?.docs?.source}}};Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Je.parameters?.docs?.source}}};Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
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
}`,...Ft.parameters?.docs?.source}}};Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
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
}`,...Nt.parameters?.docs?.source}}};Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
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
}`,...Rt.parameters?.docs?.source}}};Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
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
}`,...Pt.parameters?.docs?.source}}};_t.parameters={..._t.parameters,docs:{..._t.parameters?.docs,source:{originalSource:`{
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
}`,..._t.parameters?.docs?.source}}};At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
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
}`,...At.parameters?.docs?.source}}};Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...Mt.parameters?.docs?.source}}};Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...Tt.parameters?.docs?.source}}};Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...Lt.parameters?.docs?.source}}};It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...It.parameters?.docs?.source}}};Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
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
}`,...Wt.parameters?.docs?.source}}};Ot.parameters={...Ot.parameters,docs:{...Ot.parameters?.docs,source:{originalSource:`{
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
}`,...Ot.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...Yt.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...Vt.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...qt.parameters?.docs?.source}}};Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...Ht.parameters?.docs?.source}}};Qe.parameters={...Qe.parameters,docs:{...Qe.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...Qe.parameters?.docs?.source}}};Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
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
}`,...Kt.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...zt.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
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
}`,...Ut.parameters?.docs?.source}}};Ze.parameters={...Ze.parameters,docs:{...Ze.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...Ze.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...$t.parameters?.docs?.source}}};Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...Gt.parameters?.docs?.source}}};Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...Xt.parameters?.docs?.source}}};Jt.parameters={...Jt.parameters,docs:{...Jt.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...Jt.parameters?.docs?.source}}};Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Qt.parameters?.docs?.source}}};Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Zt.parameters?.docs?.source}}};en.parameters={...en.parameters,docs:{...en.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...en.parameters?.docs?.source}}};tn.parameters={...tn.parameters,docs:{...tn.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...tn.parameters?.docs?.source}}};et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...et.parameters?.docs?.source}}};nn.parameters={...nn.parameters,docs:{...nn.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: layout('230-5373')
}`,...nn.parameters?.docs?.source}}};sn.parameters={...sn.parameters,docs:{...sn.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания о плане и разовых выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      ...doubleToday,
      reminderMode: 'off'
    }
  }
}`,...sn.parameters?.docs?.source}}};an.parameters={...an.parameters,docs:{...an.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...an.parameters?.docs?.source}}};un.parameters={...un.parameters,docs:{...un.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...un.parameters?.docs?.source}}};rn.parameters={...rn.parameters,docs:{...rn.parameters?.docs,source:{originalSource:`{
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
}`,...rn.parameters?.docs?.source}}};on.parameters={...on.parameters,docs:{...on.parameters?.docs,source:{originalSource:`{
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
}`,...on.parameters?.docs?.source}}};ln.parameters={...ln.parameters,docs:{...ln.parameters?.docs,source:{originalSource:`{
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
}`,...ln.parameters?.docs?.source}}};cn.parameters={...cn.parameters,docs:{...cn.parameters?.docs,source:{originalSource:`{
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
}`,...cn.parameters?.docs?.source}}};dn.parameters={...dn.parameters,docs:{...dn.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...dn.parameters?.docs?.source}}};mn.parameters={...mn.parameters,docs:{...mn.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...mn.parameters?.docs?.source}}};pn.parameters={...pn.parameters,docs:{...pn.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...pn.parameters?.docs?.source}}};hn.parameters={...hn.parameters,docs:{...hn.parameters?.docs,source:{originalSource:`{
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
}`,...hn.parameters?.docs?.source}}};fn.parameters={...fn.parameters,docs:{...fn.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...fn.parameters?.docs?.source}}};yn.parameters={...yn.parameters,docs:{...yn.parameters?.docs,source:{originalSource:`{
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
}`,...yn.parameters?.docs?.source}}};gn.parameters={...gn.parameters,docs:{...gn.parameters?.docs,source:{originalSource:`{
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
}`,...gn.parameters?.docs?.source}}};xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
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
}`,...xn.parameters?.docs?.source}}};Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...Sn.parameters?.docs?.source}}};Ee.parameters={...Ee.parameters,docs:{...Ee.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: layout('230-8721')
}`,...Ee.parameters?.docs?.source}}};kn.parameters={...kn.parameters,docs:{...kn.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...kn.parameters?.docs?.source}}};wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...wn.parameters?.docs?.source}}};vn.parameters={...vn.parameters,docs:{...vn.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: layout('996-17708')
}`,...vn.parameters?.docs?.source}}};jn.parameters={...jn.parameters,docs:{...jn.parameters?.docs,source:{originalSource:`{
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
}`,...jn.parameters?.docs?.source}}};En.parameters={...En.parameters,docs:{...En.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: {
    ...Profile.args,
    initialSheet: 'schedule'
  },
  parameters: layout('999-18599')
}`,...En.parameters?.docs?.source}}};Dn.parameters={...Dn.parameters,docs:{...Dn.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Первое разовое занятие',
  args: {
    initialState: {},
    initialSheet: 'add'
  },
  parameters: layout('230-8213')
}`,...Dn.parameters?.docs?.source}}};Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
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
}`,...Cn.parameters?.docs?.source}}};tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено · отдельный блок',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today]
    }
  },
  parameters: layout('230-45')
}`,...tt.parameters?.docs?.source}}};bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: layout('230-9707')
}`,...bn.parameters?.docs?.source}}};Bn.parameters={...Bn.parameters,docs:{...Bn.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...Bn.parameters?.docs?.source}}};Fn.parameters={...Fn.parameters,docs:{...Fn.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...Fn.parameters?.docs?.source}}};Nn.parameters={...Nn.parameters,docs:{...Nn.parameters?.docs,source:{originalSource:`{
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
}`,...Nn.parameters?.docs?.source}}};Rn.parameters={...Rn.parameters,docs:{...Rn.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...Rn.parameters?.docs?.source}}};Pn.parameters={...Pn.parameters,docs:{...Pn.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...Pn.parameters?.docs?.source}}};_n.parameters={..._n.parameters,docs:{..._n.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,..._n.parameters?.docs?.source}}};An.parameters={...An.parameters,docs:{...An.parameters?.docs,source:{originalSource:`{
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
}`,...An.parameters?.docs?.source}}};Mn.parameters={...Mn.parameters,docs:{...Mn.parameters?.docs,source:{originalSource:`{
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
    await canvas.findByText('План составлен', {
      selector: '.wk-plan-saved strong'
    });
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Добавить ещё занятие'
    }));
    await canvas.findByRole('dialog', {
      name: 'Ещё одно занятие'
    });
  }
}`,...Mn.parameters?.docs?.source}}};Tn.parameters={...Tn.parameters,docs:{...Tn.parameters?.docs,source:{originalSource:`{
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
}`,...Tn.parameters?.docs?.source}}};Ln.parameters={...Ln.parameters,docs:{...Ln.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '1.20 · Несколько занятий · компактные действия',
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
      name: 'Начать тренировку: Занятие на всё тело',
      exact: true
    });
    await canvas.findByRole('button', {
      name: 'Продолжить тренировку: Занятие на всё тело',
      exact: true
    });
    if (canvasElement.querySelector('.wk-day-dock .wk-button--primary')) throw new Error('В доке с несколькими занятиями используются компактные действия');
  }
}`,...Ln.parameters?.docs?.source}}};In.parameters={...In.parameters,docs:{...In.parameters?.docs,source:{originalSource:`{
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
}`,...In.parameters?.docs?.source}}};Wn.parameters={...Wn.parameters,docs:{...Wn.parameters?.docs,source:{originalSource:`{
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
}`,...Wn.parameters?.docs?.source}}};On.parameters={...On.parameters,docs:{...On.parameters?.docs,source:{originalSource:`{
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
}`,...On.parameters?.docs?.source}}};Yn.parameters={...Yn.parameters,docs:{...Yn.parameters?.docs,source:{originalSource:`{
  name: '4.9.2 · Отменённое занятие удалено',
  args: CancelledDay.args,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Удалить отменённое занятие: Занятие на всё тело'
    }));
    await canvas.findByText('Отменённое занятие удалено');
  }
}`,...Yn.parameters?.docs?.source}}};Vn.parameters={...Vn.parameters,docs:{...Vn.parameters?.docs,source:{originalSource:`{
  name: '4.13 · Заменить комплекс на день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-04',
    initialSheet: 'replace'
  },
  parameters: layout('1105-20818')
}`,...Vn.parameters?.docs?.source}}};qn.parameters={...qn.parameters,docs:{...qn.parameters?.docs,source:{originalSource:`{
  name: '4.14 · Комплекс заменён на одну дату',
  args: {
    initialSelected: '2026-12-04',
    initialState: {
      ...withPlan,
      swapped: {
        'schedule:2026-12-04': 'balance-15'
      }
    }
  },
  parameters: layout('1105-20886')
}`,...qn.parameters?.docs?.source}}};nt.parameters={...nt.parameters,docs:{...nt.parameters?.docs,source:{originalSource:`{
  name: '6.19 · Комплекс из подборки',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: {
      key: 'balance-15',
      source: 'catalog'
    }
  },
  parameters: layout('1107-21856')
}`,...nt.parameters?.docs?.source}}};st.parameters={...st.parameters,docs:{...st.parameters?.docs,source:{originalSource:`{
  name: '6.20 · Добавить в календарь',
  args: {
    ...CatalogComplex.args,
    initialSheet: 'place'
  },
  parameters: layout('1105-20919')
}`,...st.parameters?.docs?.source}}};Hn.parameters={...Hn.parameters,docs:{...Hn.parameters?.docs,source:{originalSource:`{
  name: '6.20.1 · Выбрать дату в календаре',
  args: CatalogPlace.args,
  parameters: layout('1105-20984'),
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Другой',
      exact: true
    }));
    await canvas.findByRole('dialog', {
      name: 'Календарь на месяц'
    });
  }
}`,...Hn.parameters?.docs?.source}}};Kn.parameters={...Kn.parameters,docs:{...Kn.parameters?.docs,source:{originalSource:`{
  name: '6.21 · Комплекс из подборки добавлен',
  args: {
    initialSelected: '2026-12-05',
    initialState: {
      ...withPlan,
      addedSessions: {
        '2026-12-05': [{
          id: 'one-off:catalog',
          key: 'balance-15',
          oneOff: true,
          reminder: '09:00'
        }]
      }
    }
  },
  parameters: layout('1105-21031')
}`,...Kn.parameters?.docs?.source}}};export{Mn as AddAfterSchedule,fn as AddFuture,dn as AddToday,yn as AddedFuture,Pt as CalfRaises,Sn as CancelWorkout,tt as CancelledDay,Yn as CancelledDeleted,nt as CatalogComplex,st as CatalogPlace,Hn as CatalogPlaceMonth,Kn as CatalogPlaced,Xe as Complex,Bt as ComplexExercises,gn as DoubleMissed,pn as DoubleMonth,mn as DoubleToday,cn as ExerciseElastic,Ee as Explore,wn as ExploreBalance,bn as ExploreHelp,kn as ExploreShort,vn as ExploreSort,Dn as FirstOneOff,Cn as FirstOneOffAdded,wt as FirstVisit,Vt as FreeDay,In as LimitsBeforeStart,Xt as LimitsEdit,Gt as LimitsEmpty,Qt as LimitsNone,Jt as LimitsSaved,Ht as Manage,en as MeasurementsEdit,Zt as MeasurementsEmpty,tn as MeasurementsSaved,Dt as Month,Rn as MonthPartial,Pn as MonthPartialCompact,Ln as MonthWorkoutIcons,Qe as Move,xn as MoveOccupied,qt as NextWeek,Wt as None,Ot as Partial,At as Pause,Ct as Pick,jt as PlanReady,Et as PlanSaveFlow,Je as Player,Tt as PlayerError,Mt as PlayerLoading,Ze as Profile,$t as ProfileSaved,En as ProfileSchedule,on as ReminderCancelled,un as ReminderMode,rn as ReminderMoved,nn as ReminderSettings,et as Reminders,an as RemindersEmpty,sn as RemindersOff,jn as RemindersRead,Vn as ReplaceWorkoutForDate,qn as ReplacedWorkoutForDate,Ft as Rest,Yt as RestDay,On as RestoreInBusyDay,Lt as Result,hn as ResultNext,Bn as Saved,Fn as SavedEmpty,Nn as SavedRemoved,vt as Schedule,Wn as ScheduleCapacityConflict,bt as SchedulePicker,Nt as Squat,Kt as Technique,_t as Timer,Ge as Today,It as TodayDone,ln as TodayPartial,An as TripleMonthCompact,_n as TripleToday,zt as VkInsets,Rt as WallPushUp,kt as Welcome,Ut as Wide,Tn as WorkoutActionPriority,li as __namedExportsOrder,ii as default};
