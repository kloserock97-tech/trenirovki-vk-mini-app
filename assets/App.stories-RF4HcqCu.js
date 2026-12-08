import{j as t}from"./jsx-runtime-u17CrQMm.js";import{r as v}from"./iframe-C_oSOKRA.js";import{M as Ps,r as dr,j as ia,o as oa,q as la,v as mr,i as pr,w as ca,x as ns,y as ut,z as As,A as hr,C as da,D as ma,E as fr,F as Ms,k as yr,g as ss,G as pa,H as Ne,e as gr,f as Ce,m as G,h as z,s as ye,B as Y,I as ge,b as xr,u as Sr,J as Ts}from"./Button-DmhfSnGZ.js";/* empty css            */import{I as In,p as kr}from"./Icon-BOZ7iAyO.js";import{W as vr,d as wr,M as jr,c as Er,C as Dr,a as br}from"./Calendar-DPEGBC2l.js";import{c as L,n as ue,x as ha,a as Ls,y as le,o as Qe,s as ne,N as ls,q as Is,p as Cr,r as ae,z as Ws,A as Os,B as Ys,G as Br,C as fa,L as Ae,i as Fr,g as Nr,E as Rr,R as ya,b as _r,t as Wn,H as Pr,I as Vs,w as On,d as cs,J as Ar,D as ga,f as Mr,W as Tr,e as Lr,P as Ir,v as Wr,k as Or,S as ds}from"./Cards-BVPl0Vno.js";import{g as _n,e as qs,P as Yr,N as Vr,f as qr,T as Hs,c as Hr,b as zr,d as Kr,R as Ur,F as $r}from"./Feedback-Ci6B4oY_.js";import{b as Xr,c as Jr,d as Gr,M as Qr,e as Zr,L as eu,f as tu,g as nu,S as be,w as zs,h as ms,R as su,i as Ze}from"./Account-DrlD9Tt7.js";import{g as au,h as ru,i as ts,j as uu,S as xe,c as Ee,E as Se,C as as,k as iu,W as ou,a as lu,b as Ge,O as xa,e as cu,D as Ks,A as Us,l as du}from"./Sheet-DAWDgkUy.js";import{A as fe}from"./index-6T5sm3-N.js";import{p as O,s as Yn,a as Le,f as Sa,c as mu}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";function pu({children:e,...n}){const s=v.useContext(Ps);n={...s,...n},n.transition=dr(n.transition,s.transition),n.isStatic=ia(()=>n.isStatic);const r=v.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations,n.isValidProp]);return t.jsx(Ps.Provider,{value:r,children:e})}const hu=50,$s=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),Xs=()=>({time:0,x:$s(),y:$s()}),Vn={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},Js=new WeakMap;function fu(e,n){const s=e===document.scrollingElement,r=s&&document.body||e;let a=Js.get(r);a||Js.set(r,a=getComputedStyle(r));const{writingMode:u,flexDirection:l}=a,c=n==="x"!==/^[vs]/.test(u);return(c?a.direction==="rtl"!=(u==="sideways-lr"):u.endsWith("rl"))!==(!s&&a.display.includes("flex")&&(c!==(l[0]==="c")?l:a.flexWrap).endsWith("reverse"))}function yu(e,n,s,r){const a=s[n],{length:u,position:l}=Vn[n],c=a.current,p=s.time,y=e[`scroll${l}`];a.current=fu(e,n)?-y||0:y,a.containerLength=e[`client${u}`],a.targetLength=e[`scroll${u}`],a.scrollLength=a.targetLength-a.containerLength,a.offset.length=0,a.offset[0]=0,a.offset[1]=a.scrollLength,a.progress=oa(0,1,la(0,a.scrollLength,a.current));const m=r-p;a.velocity=m>hu?0:mr(a.current-c,m)}function gu(e,n,s){for(const r in Vn)yu(e,r,n,s);n.time=s}const rs={start:0,center:.5,end:1};function Gs(e,n,s=0){let r=0;if(e in rs&&(e=rs[e]),typeof e=="string"){const a=parseFloat(e);e.endsWith("px")?r=a:e.endsWith("%")?e=a/100:e.endsWith("vw")?r=a/100*document.documentElement.clientWidth:e.endsWith("vh")?r=a/100*document.documentElement.clientHeight:e=a}return typeof e=="number"&&(r=n*e),s+r}const xu=[0,0];function Nn(e,n,s,r){let a=Array.isArray(e)?e:xu,u=0,l=0;return typeof e=="number"?a=[e,e]:typeof e=="string"&&(e=e.trim(),e.includes(" ")?a=e.split(" "):a=[e,rs[e]?e:"0"]),u=Gs(a[0],s,r),l=Gs(a[1],n),u-l}const ka={All:[[0,0],[1,1]]};function Su(e,n){const s=e.length-1;if(s<1)return 0;const r=e[0]>e[s],a=c=>e[r?s-c:c];if(e[0]===e[1]&&n<a(0))return r?1:0;let u=0;for(;u<s-1&&n>=a(u+1);)u++;const l=(u+la(a(u),a(u+1),n))/s;return r?1-l:l}function ku(e,{offset:n=ka.All}){for(const s in Vn){const r=e[s];r.offset.length=0;for(let a=0;a<n.length;a++)r.offset[a]=Nn(n[a],r.containerLength,r.targetLength,r.targetOffset);r.progress=oa(0,1,Su(r.offset,r.current))}}function vu(e,n){const s={x:0,y:0};let r=e;for(;r&&r!==n;)if(pr(r))s.x+=r.offsetLeft,s.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const a=r.getBoundingClientRect();r=r.parentElement;const u=r.getBoundingClientRect();s.x+=a.left-u.left,s.y+=a.top-u.top}else if(r instanceof SVGGraphicsElement){const{x:a,y:u}=r.getBBox();s.x+=a,s.y+=u;let l=null,c=r.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=r.parentNode;r=l}else break;return s}function wu(e){return"getBBox"in e&&e.tagName!=="svg"?e.getBBox():{width:e.clientWidth,height:e.clientHeight}}function ju(e,n,s,r={}){const{target:a}=r,u=a||r.offset;return{measure:l=>{if(u){s.time=l.time;for(const c in Vn){const p=c,{offset:y}=s[p];Object.assign(s[p],l[p]),s[p].offset=y}if(a&&a!==e){const c=vu(a,e),p=wu(a);s.x.targetOffset=c.x,s.y.targetOffset=c.y,s.x.targetLength=p.width,s.y.targetLength=p.height}ku(s,r)}},notify:l=>n(u?s:l)}}const Re=new WeakMap,Qs=new WeakMap,it=new WeakMap,ot=new WeakMap,Zs=e=>e===document.scrollingElement?window:e;function va(e,{container:n=document.scrollingElement,trackContentSize:s=!1,...r}={}){if(!n)return ca;let a=it.get(n);a||(a=new Set,it.set(n,a));const u=Xs(),l=ju(n,e,u,r);if(a.add(l),!Re.has(n)){const p=Xs(),y=()=>{gu(n,p,hr.timestamp);for(const f of a)f.measure(p);ut.preUpdate(m)},m=()=>{for(const f of a)f.notify(p)},o=()=>ut.read(y);Re.set(n,o);const h=Zs(n);window.addEventListener("resize",o),n!==document.documentElement&&Qs.set(n,ns(n,o)),h.addEventListener("scroll",o),o()}if(s&&!ot.has(n)){const p=Re.get(n),y={width:n.scrollWidth,height:n.scrollHeight},m=()=>{const h=n.scrollWidth,f=n.scrollHeight;(y.width!==h||y.height!==f)&&(p(),y.width=h,y.height=f)},o=ut.read(m,!0);ot.set(n,o)}const c=Re.get(n);return ut.read(c,!1,!0),()=>{As(c);const p=it.get(n);if(!p||(p.delete(l),p.size))return;it.delete(n);const y=Re.get(n);Re.delete(n),y&&(Zs(n).removeEventListener("scroll",y),Qs.get(n)?.(),window.removeEventListener("resize",y));const m=ot.get(n);m&&(As(m),ot.delete(n))}}function Eu(e){return typeof window>"u"?!1:e?da():ma()}const ea=new Map;function Du({container:e,target:n,axis:s}){let r=ea.get(e);r||(r=new Map,ea.set(e,r));const a=n??"self";let u=r.get(a);return u||(u={},r.set(a,u)),u[s]||(u[s]=n?new ViewTimeline({subject:n,axis:s}):new ScrollTimeline({source:e,axis:s}))}const bu=e=>{if(/v/u.test(e))return[];const n=Nn(e,0,0,0);return[Nn(e,0,1,0)-n,n-Nn(e,1,0,0),n]},ta=([e,n,s])=>!s&&(n===0||n===1)&&`${n?"entry":"exit"}-crossing ${e*100}%`;function wa(e=ka.All){if(e.length!==2)return;const[n,s]=e.map(bu),r=[ta(n),ta(s)],a=s[0]-n[0],u=n[1]-s[1];if(r[0]&&r[1]&&(a||u))return{points:r,a,b:u,cover:!n[0]&&a===1&&u===1}}function Cu(e,n){const{target:s,container:r,axis:a}=n,u=s&&wa(n.offset),l=Eu(s)&&(s?!!u:!n.offset),c=new Map,p=new Set;let y,m=!1;const o=(f,B)=>{const[d,k]=u.points;B.effect.updateTiming({direction:m?f==="normal"?"reverse":"alternate-reverse":f}),Object.assign(B,{rangeStart:m?k:d,rangeEnd:m?d:k}),B.play()},h=[e.attachTimeline({get timeline(){return l?Du(n):void 0},onAttach:u&&(f=>{const B=f.effect.getTiming().direction;c.set(f,B),o(B,f)}),observe:f=>(f.pause(),p.add(f),y||(y=va(B=>{p.forEach(d=>{d.time=d.iterationDuration*B[a].progress})},n)),()=>p.delete(f))})];if(l&&u){const{a:f,b:B}=u,d=a==="y"?"clientHeight":"clientWidth",k=()=>{m!==(m=f*s[d]+B*r[d]<0)&&c.forEach(o)};k(),f*B<0&&h.push(ns(k),ns([s,r],k))}return()=>{h.forEach(f=>f()),y?.()}}function ja(e,{axis:n="y",source:s,container:r=document.scrollingElement,...a}={}){if(!r)return ca;const u={axis:n,container:s||r,...a};if(typeof e=="function"){const l=fr(e);return Ms(va(c=>l(c[n].progress,c),u))}return Ms(Cu(e,u))}const Bu=()=>({scrollX:Ne(0),scrollY:Ne(0),scrollXProgress:Ne(0),scrollYProgress:Ne(0),scrollXLength:Ne(0),scrollYLength:Ne(0)}),Pe=e=>e?!e.current:!1;function na(e,n,s,r){return{factory:a=>{let u;const l=()=>{if(Pe(s)||Pe(r)){ss.read(l);return}u=ja(a,{...n,axis:e,container:s?.current||void 0,target:r?.current||void 0})};return ss.read(l),()=>{pa(l),u?.()}},times:[0,1],keyframes:[0,1],ease:a=>a,duration:1}}function Fu(e,n){return typeof window>"u"?!1:e?da()&&!!wa(n):ma()&&!n}function Nu({container:e,target:n,...s}={}){const r=ia(Bu);Fu(n,s.offset)&&(r.scrollXProgress.accelerate=na("x",s,e,n),r.scrollYProgress.accelerate=na("y",s,e,n));const a=v.useRef(null),u=v.useRef(!1),l=v.useCallback(()=>(a.current=ja((c,{x:p,y})=>{r.scrollX.set(p.current),r.scrollXProgress.set(p.progress),r.scrollXLength.set(p.scrollLength),r.scrollY.set(y.current),r.scrollYProgress.set(y.progress),r.scrollYLength.set(y.scrollLength)},{...s,container:e?.current||void 0,target:n?.current||void 0}),()=>{a.current?.()}),[e,n,JSON.stringify(s.offset)]);return yr(()=>{if(u.current=!1,Pe(e)||Pe(n)){u.current=!0;return}else return l()},[l]),v.useEffect(()=>{if(!u.current)return;let c;const p=()=>{const y=Pe(e),m=Pe(n);!y&&!m&&(c=l())};return ss.read(p),()=>{pa(p),c?.()}},[l]),r}const Ru=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,_u=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,sa=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,Pu=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,aa=84,Au=76,Pn=150,Mu=1100,Tu=e=>Pn*(1-Math.exp(-e/(Pn*1.15)));function Ea({progress:e,phase:n}){const s=ru(),r=n==="refreshing",a=Ce(e,p=>Math.max(.02,p)),u=Ce(e,p=>p*200-90),l=Ce(e,[0,.25,.6],[0,.5,1]),c=Ce(e,[0,1],[.55,1]);return t.jsxs("div",{className:"wk-ptr",role:"status",children:[t.jsx(G.span,{className:"wk-ptr__ring","data-phase":n,style:{opacity:r?1:l,scale:r?1:c},children:t.jsx(G.span,{className:"wk-ptr__pop",initial:n==="armed"?{scale:1}:!1,animate:{scale:n==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:r?t.jsxs(G.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:s?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):t.jsxs(G.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:u},children:[t.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),t.jsx(G.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:a}})]},"pull")},n==="armed"?"armed":"rest")}),t.jsx(fe,{children:r&&t.jsx(G.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function Da({onRefresh:e,className:n="",children:s}){const r=v.useRef(null),a=v.useRef(null),u=gr(0),l=Ce(u,[0,aa],[0,1],{clamp:!0}),[c,p]=v.useState("idle"),y=v.useRef({phase:"idle"}),m=v.useRef(e);return m.current=e,v.useEffect(()=>{const o=r.current,h={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let f=!0;const B=b=>{y.current.phase!==b&&(y.current.phase=b,p(b))},d=(b,C)=>{h.moved=!1,y.current.phase!=="refreshing"&&Object.assign(h,{active:!0,pulling:!1,x:b,startY:C,lastY:C,startedAtTop:o.scrollTop<=1})},k=(b,C,V)=>{if(!h.active)return;const X=b-h.x,_=C-h.startY,N=C-h.lastY;if(h.lastY=C,!h.pulling){if(Math.abs(X)>5&&Math.abs(X)>Math.abs(_)){h.active=!1;return}if(o.scrollTop>1){h.startedAtTop=!1;return}const q=u.get();if(!V.cancelable||Math.abs(_)<4||q<=.5&&(N<=0||_<0))return;u.stop(),h.position=-Pn*1.15*Math.log1p(-q/Pn),h.pulling=!0,h.startedAtTop&&(h.position+=_-N)}V.cancelable&&V.preventDefault(),h.moved=!0;const ee=Math.max(0,a.current.offsetHeight-o.clientHeight);h.position=Math.max(-ee,h.position+N),o.scrollTop=Math.max(0,-h.position);const Q=Tu(Math.max(0,h.position));u.set(Q),Q>=aa?(y.current.phase!=="armed"&&z.press(),B("armed")):B(Q>0?"pulling":"idle")},g=async(b=!1)=>{if(h.active&&(h.active=!1,!!h.pulling)){if(h.pulling=!1,b||y.current.phase!=="armed"){B("idle"),u.get()>0&&ts(u,0,ye);return}B("refreshing"),ts(u,Au,ye),await Promise.allSettled([Promise.resolve().then(()=>m.current?.()),new Promise(C=>setTimeout(C,Mu))]),f&&(B("idle"),ts(u,0,{...ye,delay:.05}))}},S=()=>g(!0),E=()=>g(),T=b=>{b.touches.length===1?d(b.touches[0].clientX,b.touches[0].clientY):S()},j=b=>{b.touches.length===1&&k(b.touches[0].clientX,b.touches[0].clientY,b)},D=b=>{b.pointerType==="mouse"&&b.button===0&&d(b.clientX,b.clientY)},w=b=>{b.pointerType==="mouse"&&k(b.clientX,b.clientY,b)},R=b=>{b.pointerType==="mouse"&&g()},F=b=>{h.moved&&b.detail!==0&&(b.stopPropagation(),b.preventDefault(),h.moved=!1)};return o.addEventListener("touchstart",T,{passive:!0}),o.addEventListener("touchmove",j,{passive:!1}),o.addEventListener("touchend",E),o.addEventListener("touchcancel",S),o.addEventListener("pointerdown",D),window.addEventListener("pointermove",w),window.addEventListener("pointerup",R),window.addEventListener("blur",S),window.addEventListener("pointercancel",S),o.addEventListener("click",F,!0),()=>{f=!1,u.stop(),window.removeEventListener("blur",S),window.removeEventListener("pointercancel",S),o.removeEventListener("touchstart",T),o.removeEventListener("touchmove",j),o.removeEventListener("touchend",E),o.removeEventListener("touchcancel",S),o.removeEventListener("pointerdown",D),window.removeEventListener("pointermove",w),window.removeEventListener("pointerup",R),o.removeEventListener("click",F,!0)}},[u]),au(r,a),t.jsxs("div",{ref:r,className:"wk-ptr-scroll "+n,"data-phase":c,children:[t.jsx(Ea,{progress:l,phase:c}),t.jsx(G.div,{ref:a,className:"wk-ptr-content",style:{y:u},children:s})]})}Ea.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};Da.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function ba(e){const n=O[e.key];if(!n||e.completed.length>=n.moves.length)return null;const s=Yn(n)[e.step],r=s?.move.seconds,a=e.phase==="work"&&r&&(e.timedStarted||e.left!=null&&e.left<r)&&!e.completed.includes(s.move.id);return!e.completed.length&&!e.completedSides?.length&&!a?null:{step:e.step,phase:e.phase,left:e.left,reps:e.reps,elapsed:e.elapsed,completed:e.completed,completedSides:e.completedSides,timedStarted:e.timedStarted}}function De(e){const n=O[e?.key];if(!n||e.completed>=e.total||!e.checkpoint&&e.completed<=0)return null;const s=e.checkpoint,r=s?.completed??n.moves.slice(0,e.completed).map(o=>o.id),a=Yn(n),u=s?.completedSides??[],l=(o,h)=>!r.includes(o.move.id)&&!u.includes(h),c=a[s?.step],p=s?.phase==="work"&&c&&l(c,s.step),y=s?.phase==="rest"?a.findIndex((o,h)=>h>s.step&&l(o,h)):-1,m=p?s.step:y>=0?y:a.findIndex(l);return m<0?null:{step:m,left:p?s.left:null,reps:p?s.reps:null,elapsed:s?.elapsed??0,completed:r,completedSides:u,timedStarted:!!(p&&s.timedStarted)}}function ps(e,n,s,r=[]){return e.findIndex((a,u)=>u>s&&!n.includes(a.move.id)&&!r.includes(u))}const us="wk-state-v1",_e={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],cancelledSessions:{},scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],fresh:!1,welcomed:!1},Be=20,qn=["body-20","balance-15","body-10","balance-10"].map(e=>O[e]),Lu={"body-20":_u,"body-10":Pu,"balance-15":sa,"balance-10":sa},Iu={profile:nu,limits:tu,"edit-limit":eu,measurements:Zr,"edit-measurements":Qr,reminders:Gr,"reminder-settings":Jr};function Wu(e,n){const[s,r]=v.useState(()=>{if(e)return{..._e,...e};if(!n)return _e;try{const a=JSON.parse(localStorage.getItem(us));return a?ha({..._e,welcomed:!0,...a,fresh:!1}):{..._e,scheduleCapacityVersion:1}}catch{return _e}});return v.useEffect(()=>{if(n)try{localStorage.setItem(us,JSON.stringify({...s,fresh:!1}))}catch{}},[s,n]),[s,r]}function ra(e){const n=e.dose.match(/^(\d+)\s*×\s*(\d+)/);if(n)return{value:Number(n[2]),label:e.label??(n[1]==="1"?"Один подход":n[1]+" подхода")+" · в своём темпе"};const s=e.dose.match(/^(\d+)\s*раз/);return{value:s?Number(s[1]):0,label:e.label??"В своём темпе"}}const Ou=e=>e.length?e.slice().sort().map(n=>On[n]).join(", "):"Дни не выбраны",Ca=e=>{const n=e.slice().sort().map(s=>cs[s]);return n.length>1?n.slice(0,-1).join(", ")+" и "+n.at(-1):n[0]??""},K=e=>e.getDate()+" "+Wr[e.getMonth()],re=e=>On[le(e)]+", "+K(e),Yu=e=>e+" "+Le(e,"тренировка","тренировки","тренировок")+" в неделю";function Vu(e,n){const s=Math.round((L(ue(e))-L(ue(n)))/864e5);return s===0?"Сегодня":s===1?"Завтра":s===-1?"Вчера":null}const hs=(e,n)=>{const s=Vu(e,n);return s?s+" · "+Or[le(e)]+", "+K(e):re(e)},Rn=(e,n)=>Math.round((Is(e)-Is(n))/(7*864e5));function Ba({today:e,initialState:n,initialScreen:s="home",initialSheet:r=null,initialRun:a,initialSelected:u=null,persist:l=!0,wide:c=!1,insets:p,mediaState:y,initialView:m=null,initialFilter:o=null,showWelcome:h=!1}){const[f,B]=v.useState(()=>new Date);v.useEffect(()=>{if(e)return;const i=()=>B(A=>{const I=new Date;return ue(I)===ue(A)?A:I}),x=setInterval(i,6e4);return document.addEventListener("visibilitychange",i),()=>{clearInterval(x),document.removeEventListener("visibilitychange",i)}},[e]);const d=v.useMemo(()=>e?typeof e=="string"?L(e):e:f,[e,f]),k=ue(d),g=l&&!n,[S,E]=Wu(n,g),T=v.useCallback(async()=>{if(g)try{const i=JSON.parse(localStorage.getItem(us));i&&E(x=>ha({..._e,...i,fresh:x.fresh}))}catch{}B(new Date)},[g,E]),[j,D]=v.useState(()=>s==="welcome"||h&&!S.welcomed?["welcome"]:s==="saved"?["home","explore","saved"]:s==="home"||s==="month"?["home"]:["home",s]),[w,R]=v.useState(0),F=j.at(-1),b=Iu[F],[C,V]=v.useState(s==="month"),[X,_]=u?.split("-").map(Number)??[d.getFullYear(),d.getMonth()+1],[N,ee]=v.useState(r),Q=v.useRef(r==="move");function q(i){i==="move"&&N!=="move"&&(Q.current=N==="manage"),ee(i)}const[se,de]=v.useState(null),[me,H]=v.useState(()=>u??(s==="month"?k:null)),[Z,ke]=v.useState(()=>u?Rn(L(u),d):0),[Kn,Oe]=v.useState(0),[Un,Fe]=v.useState(()=>(X-d.getFullYear())*12+_-1-d.getMonth()),[ie,Ye]=v.useState(0),[W,te]=v.useState(null),[Ve,qe]=v.useState(null);v.useEffect(()=>{if(!Ve)return;const i=setTimeout(()=>qe(null),5e3);return()=>clearTimeout(i)},[Ve]);const[Ma,$n]=v.useState(null),[Ta,La]=v.useState(o),[Ia,Wa]=v.useState("short"),[Oa,vs]=v.useState(m),[He,tt]=v.useState(null),[nt,st]=v.useState(()=>a?{step:0,phase:"work",elapsed:0,completed:[],completedSides:[],paused:!1,...a}:null),at=v.useRef(null),Ya=v.useRef(null),Xn=v.useCallback(i=>{R(1),D(x=>[...x,i])},[]),ws=v.useCallback(()=>{R(-1),D(i=>i.length>1?i.slice(0,-1):i)},[]),Jn=v.useCallback(()=>{R(-1),D(["home"])},[]),oe=v.useCallback((i,x,A)=>de({id:Date.now(),text:i,action:x,tone:A}),[]);v.useEffect(()=>{if(!se)return;const i=setTimeout(()=>de(null),se.action?4200:2600);return()=>clearTimeout(i)},[se]);const js=i=>H(i===k?null:i),Es=O[S.focus+"-"+S.minutes]??O["body-20"],Va=Ls(S,d,Z),Ds=Ls(S,d,0),qa=Ds[le(d)].sessions,Ha=Array.from({length:14},(i,x)=>Qe(d,x+1)).flatMap(i=>ne(S,i,d)).find(i=>i.status==="planned"),bs=Ds.flatMap(i=>i.sessions),za=bs.length,Ka=bs.filter(i=>i.status==="done").length,Cs={};for(const i of["top","bottom"])Number.isFinite(p?.[i])&&(Cs["--wk-safe-"+i]=p[i]+"px");function Ua(i,x,A,I){vs({key:i,day:x,sessionId:A,forSchedule:I}),q(null),V(!1),Xn("complex")}function $a(i){at.current={...at.current,planKey:i},R(-1),D(x=>x.slice(0,-2)),q("schedule")}function Bs(i=Es.key,x=k,A=null,I){const $=x&&x<=k?x:k,ve=ne(S,L($),d),pe=x===$&&I?ve.find(he=>he.id===I):ve.find(he=>he.key===i&&he.status==="planned")??ve.find(he=>he.key===i&&he.status==="partial");if(!pe&&ve.length>=ae){oe("На этот день уже есть 3 занятия");return}const we=A??De(pe?.entry),rt={key:i,day:$,sessionId:pe?.id??crypto.randomUUID(),step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],completedSides:[],paused:!1,...we};S.limits?(tt(rt),q("start-limits")):Fs(rt)}function Fs(i){tt(null),st(i),E(x=>({...x,fresh:!1})),q(null),V(!1),Xn("player")}function Xa(i){const x=De(i);x&&Bs(i.key,i.day,x,i.sessionId)}function Ja(i,x,A){vs({key:i,day:x,sessionId:A}),R(-1),D(I=>I.at(-2)==="complex"?I.slice(0,-1):[...I.slice(0,-1),"complex"])}function Ga(i){const x=O[i.key],A=ba(i);E(I=>{if(!i.completed.length&&!A)return{...I,fresh:!1};const $=ne(I,L(i.day),d).find(we=>we.id===i.sessionId)?.entry,ve=I.history.filter(we=>we!==$),pe={day:i.day,key:i.key,sessionId:i.sessionId,completed:i.completed.length,total:x.moves.length,checkpoint:A};return{...I,fresh:!1,history:[pe,...ve]}}),st({...i,finished:!0,paused:!0}),q(null),R(1),D(["home","result"])}function Qa(i=me??k){const x=L(i);qe(null),H(i),Ye(0),Fe((x.getFullYear()-d.getFullYear())*12+x.getMonth()-d.getMonth()),F!=="home"&&Jn(),V(!0)}function Ns(){V(!1),te(null),qe(null);const i=me===k?null:me;H(i);const x=i?Rn(L(i),d):0;Oe(Math.sign(x-Z)),ke(x)}function Za(i,x=null){const A=L(i);R(0),D(["home"]),H(i),qe(x?{day:i,from:x.from}:null),Ye(0),Fe((A.getFullYear()-d.getFullYear())*12+A.getMonth()-d.getMonth()),V(!0)}function Gn(i){const x=Rn(L(i),d);Oe(Math.sign(x-Z)),ke(x),js(i)}function Qn(i,x){return ne(S,L(i),d).filter(A=>(x?x.includes(A.id):A.status==="planned"||A.status==="missed")&&A.status!=="done")}function er(i,x="manage"){$n({day:i.day,ids:[i.id]}),q(x)}function Rs(i,x){E(A=>({...A,addedSessions:i.addedSessions,hiddenSessions:i.hiddenSessions,cancelledSessions:i.cancelledSessions,reminderUpdates:i.reminderUpdates,history:[...A.history.filter(I=>!x.some($=>$.entry&&(I===$.entry||I.sessionId===$.id))),...x.flatMap(I=>I.entry?[I.entry]:[])]}))}function tr(i,x){const A=S,I=Qn(i,x?[x]:null)[0];I&&(E($=>zs(Br(Os($,I),I),"cancelled",i,null,k,I)),q(null),z.warning(),oe("Занятие "+K(L(i))+" отменено",{label:"Вернуть",run:()=>Rs(A,[I])}))}function nr(i,x){if(!Ys(S,i,x,d)){i>=k&&ne(S,L(i),d).length>=ae&&oe("На этот день уже есть 3 занятия");return}E(A=>Ys(A,i,x,d)??A),z.success(),oe("Занятие возвращено",void 0,"success")}function sr(i,x){const A=S,I=Qn(i.day,i.ids);if(!I.length||x<k||x===i.day||ne(S,L(x),d).length+I.length>ae)return!1;if(E($=>I.reduce((ve,pe)=>{const{id:we,key:rt,oneOff:he,reminder:cr,entry:Zn}=pe,es=Ws(Os(ve,pe),x,{id:we,key:rt,oneOff:he,reminder:cr,movedFrom:i.day});return(Zn?.completed||Zn?.checkpoint)&&(es.history=[{...Zn,day:x,sessionId:we},...es.history]),zs(es,"moved",i.day,x,k,pe)},$)),q(null),te(null),Gn(x),C){const $=L(x);Fe(($.getFullYear()-d.getFullYear())*12+$.getMonth()-d.getMonth())}return z.success(),oe("Перенесли на "+re(L(x)).toLowerCase(),{label:"Вернуть",run:()=>Rs(A,I)}),!0}function ar(i){i<k||ne(S,L(i),d).length>=ae||($n({day:i}),q("add"))}function rr(i,x,A){if(i<k||ne(S,L(i),d).length>=ae){oe("Для этого дня нельзя добавить занятие");return}const I="one-off:"+crypto.randomUUID();E($=>ne($,L(i),d).length<ae?Ws({...$,fresh:!1},i,{id:I,key:x,oneOff:!0,reminder:A}):$),q(null),Gn(i),z.success(),oe("Занятие добавлено на "+K(L(i)))}function ur(i){const x=S.saved.includes(i);E(A=>({...A,saved:x?A.saved.filter(I=>I!==i):[...A.saved,i]})),oe(x?"Комплекс убран":"Комплекс сохранён",x?{label:"Вернуть",run:()=>E(A=>({...A,saved:A.saved.includes(i)?A.saved:[...A.saved,i]}))}:void 0,"success")}const _s=Xr(S,d);function ir(i){E(x=>x.readReminders.includes(i)?x:{...x,readReminders:[...x.readReminders.slice(-59),i]})}function or(){E(i=>({...i,readReminders:[...new Set([...i.readReminders,..._s.map(x=>x.id)])].slice(-100)})),oe("Все уведомления прочитаны",void 0,"success")}function lr(){if(N){N==="pause"&&st(x=>({...x,paused:!1})),N==="start-limits"&&tt(null);const i=N==="move"&&Q.current?"manage":{"reminder-mode":"schedule","add-plan":"add","add-reminder":"add"}[N];N==="schedule"&&(at.current=null),q(i??null);return}if(W){te(null);return}if(C){Ns();return}if(F==="player"){q("pause");return}if(F==="result"){Jn();return}ws(),F==="schedule-picker"&&q("schedule")}uu(g,!!(N||C||F!=="home"&&j.length>1),lr);const J={state:S,setState:E,today:d,todayKey:k,plan:Es,week:Va,todaysSessions:qa,upcoming:Ha,weekPlanned:za,weekDone:Ka,go:Xn,back:ws,home:Jn,sheet:N,setSheet:q,moveParent:Q,notify:oe,selected:me,setSelected:js,weekOffset:Z,setWeekOffset:ke,weekDir:Kn,setWeekDir:Oe,monthOffset:Un,setMonthOffset:Fe,monthDir:ie,setMonthDir:Ye,moving:W,setMoving:te,target:Ma,setTarget:$n,view:Oa,run:nt,setRun:st,startRun:Bs,resumeRun:Xa,finishRun:Ga,openComplex:Ua,chooseScheduleComplex:$a,returnToComplex:Ja,openMonth:Qa,closeMonth:Ns,manageSession:er,selectSessions:Qn,cancelSession:tr,restoreCancelled:nr,moveSessions:sr,openAdd:ar,commitExtra:rr,toggleSaved:ur,showWeekDay:Gn,exploreFilter:Ta,setExploreFilter:La,sort:Ia,setSort:Wa,mediaState:y,screen:F,expanded:C,draft:at,pickerDraft:Ya,dir:w,refresh:T,reminders:_s,readReminder:ir,readAllReminders:or,showCalendarDay:Za,movedHint:Ve,setMovedHint:qe};return t.jsx(pu,{reducedMotion:"user",children:t.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:Cs,children:t.jsxs("div",{className:"wk-app__frame",children:[t.jsxs(fe,{initial:!1,custom:w,children:[F==="home"&&t.jsx(Ku,{app:J},"home"),F==="welcome"&&t.jsx(qu,{app:J},"welcome"),F==="explore"&&t.jsx(ri,{app:J},"explore"),F==="saved"&&t.jsx(ui,{app:J},"saved"),F==="schedule-picker"&&t.jsx(di,{app:J},"schedule-picker"),F==="complex"&&t.jsx(Zu,{app:J},"complex"),F==="player"&&nt&&t.jsx(ei,{app:J},"player"),F==="result"&&nt&&t.jsx(si,{app:J},"result"),b&&t.jsx(b,{app:J},F)]}),t.jsx(fe,{children:C&&F==="home"&&t.jsx(Gu,{app:J},"month")}),t.jsxs(fe,{children:[(N==="schedule"||N==="reminder-mode")&&t.jsx(ai,{app:J},"schedule"),N==="pick"&&t.jsx(ci,{app:J},"pick"),(N==="manage"||N==="move")&&t.jsx(mi,{app:J},"manage"),N==="confirm-cancel"&&t.jsx(pi,{app:J},"confirm-cancel"),(N==="add"||N==="add-reminder"||N==="add-plan")&&t.jsx(li,{app:J},"add"),N==="sort"&&t.jsx(ii,{app:J},"sort"),N==="collection-help"&&t.jsx(xe,{title:"Как выбрать комплекс",onClose:()=>q(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>q(null)}),children:t.jsxs("div",{children:[t.jsxs("p",{children:["10 минут — 3 упражнения.",t.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),t.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),N==="start-limits"&&He&&t.jsxs(xe,{title:"Учтите ограничения",onClose:()=>{tt(null),q(null)},footer:t.jsx(Ee,{primary:He.completed.length||He.completedSides.length||He.left!=null?"Продолжить тренировку":"Начать тренировку",onPrimary:()=>Fs(He)}),children:[t.jsx(ls,{title:"Ваши ограничения",children:S.limits}),t.jsx("p",{className:"wk-secondary-sm",children:"Учитывайте их при выполнении упражнений. Ненужное упражнение можно пропустить."})]},"start-limits"),N==="pause"&&nt&&t.jsx(hi,{app:J},"pause"),N?.startsWith?.("technique:")&&t.jsx(fi,{app:J,id:N.split(":")[1]},N)]}),t.jsx(fe,{children:se&&t.jsx(Hu,{toast:se,onClose:()=>de(null)},se.id)})]})})})}function qu({app:e}){const n=()=>{e.setState(s=>({...s,welcomed:!0})),e.go("home")};return t.jsxs(be,{app:e,className:"wk-screen--welcome",children:[t.jsxs(Se,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[t.jsxs("div",{className:"wk-welcome__intro",children:[t.jsx("h1",{children:"Тренировки дома"}),t.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),t.jsxs("ul",{className:"wk-welcome__benefits",children:[t.jsx("li",{children:"10–20 минут"}),t.jsx("li",{children:"Без инвентаря"}),t.jsx("li",{children:"Дома"})]})]}),t.jsx("img",{className:"wk-welcome__image",src:Ru,alt:""})]}),t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:t.jsx(Y,{block:!0,onClick:n,children:"К тренировкам"})})]})}function Hu({toast:e,onClose:n}){return t.jsxs(G.div,{className:"wk-toast","data-tone":e.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:ye,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(s,r)=>{(r.offset.y>30||r.velocity.y>300)&&n()},children:[e.tone==="success"&&t.jsx("span",{className:"wk-toast__check",children:t.jsx(In,{name:"check",size:14})}),t.jsx("span",{children:e.text}),e.action&&t.jsx("button",{type:"button",onClick:()=>{z.tap(),e.action.run(),n()},children:e.action.label})]})}function zu({app:e}){return t.jsxs("div",{className:"wk-topbar",children:[t.jsxs("span",{className:"wk-topbar__side",children:[t.jsx(ge,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>e.go("profile")}),t.jsx(ge,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>e.go("reminders"),"data-unread":e.reminders.some(n=>n.unread)||void 0})]}),t.jsx("h1",{children:"Тренировки"}),t.jsx("span",{className:"wk-topbar__side"})]})}function Ku({app:e}){const{state:n,today:s,todayKey:r,week:a,weekOffset:u,setWeekOffset:l,weekDir:c,setWeekDir:p,selected:y,setSelected:m,openMonth:o}=e,h=!!n.schedule?.days?.length,f=!!$u(n,r),B=a.some(k=>k.key===y)?y:a.find(k=>k.today)?.key??a[le(s)].key,d=!!y||u!==0;return t.jsxs(be,{app:e,className:"wk-screen--home",children:[t.jsxs("div",{className:"wk-home__head",children:[t.jsx(zu,{app:e}),t.jsx(vr,{period:Cr(a.map(k=>k.date)),days:a,selected:B,direction:c,expanded:e.expanded,onSelect:k=>m(k.key),onExpand:()=>o(B),onPage:k=>{p(k),l(u+k);const g=a.find(S=>S.key===B)?.date??Qe(a[0].date,le(s));m(ue(Qe(g,k*7)))},showToday:d,onToday:()=>{p(-Math.sign(u)),l(0),m(r)}})]}),t.jsx(Da,{className:"wk-home__scroll",onRefresh:e.refresh,children:t.jsx("div",{className:"wk-screen__content",children:t.jsx(fe,{mode:"popLayout",initial:!1,children:t.jsx(G.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:ye,children:B!==r?t.jsx(Ju,{app:e,date:L(B),hasPlan:h}):h||f||e.todaysSessions.length>0?t.jsx(Xu,{app:e}):t.jsx(Uu,{app:e})},B===r?"today":B)})})})]})}function Uu({app:e}){const{go:n,setSheet:s,openAdd:r,todayKey:a}=e;return t.jsxs(t.Fragment,{children:[t.jsx(Ir,{image:mu.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>s("schedule"),onOneOff:()=>r(a)}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Ae,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>n("explore")})})]})}const Me=e=>e+" "+Le(e,"занятие","занятия","занятий"),Te=(e,n)=>e.startRun(n.key,n.day,null,n.id);function is(e,n){const s=L(e.day),r=ue(n)===e.day,a=O[e.key];return e.status==="done"?"Выполнено · "+(r?"сегодня":re(s).toLowerCase()):e.status==="partial"?"Выполнено "+e.entry.completed+" из "+a.moves.length+" · "+(r?"сегодня":K(s)):e.status==="missed"?"Пропущено · "+re(s).toLowerCase():e.movedFrom?"Перенесено · "+re(s).toLowerCase():r&&e.reminder&&e.reminder!=="off"?"Сегодня · "+(Number(e.reminder.split(":")[0])<12?"утром":"вечером")+", в "+e.reminder:e.oneOff&&!r?re(s)+" · разовое":hs(s,n)}function et({app:e,session:n,tone:s,overline:r,action:a,onClick:u,resume:l=!0,resumeVariant:c="secondary"}){const p=O[n.key],y=n.entry,m=l&&De(y),o=n.status==="done"?p.minutes+" мин · "+y.completed+" из "+y.total+" упражнений":p.meta;return t.jsxs("div",{className:"wk-session-progress",children:[t.jsx(ds,{image:p.thumb,overline:r??is(n,e.today),title:p.title,caption:o,status:n.status,tone:s,action:a,onClick:u??(()=>e.openComplex(n.key,n.day,n.id))}),m&&t.jsx(ya,{variant:c,onResume:()=>e.resumeRun({...y,sessionId:n.id})})]})}function fs({session:e,onClick:n}){const s=e.status==="missed",r=(s?"Перенести занятие: ":"Управлять занятием: ")+O[e.key].title;return t.jsx(ge,{icon:s?"calendar":"more",label:r,size:44,onClick:n})}function An({app:e,profileFirst:n=!1}){const{go:s,state:r,openComplex:a}=e,u=r.history.find(l=>l.completed>=l.total);return t.jsxs("div",{className:"wk-card wk-group",children:[t.jsx(Ae,{icon:n?"sort":"grid",title:n?"Подобрать другой комплекс":"Подборки тренировок",caption:n?void 0:"По времени и типу занятия",onClick:()=>s("explore")}),u&&!n&&t.jsx(Ae,{icon:"refresh",title:"Повторить последнее занятие",caption:O[u.key].title,onClick:()=>a(u.key)}),t.jsx(Ae,{icon:"profile",title:"Профиль и настройки",onClick:()=>s("profile")})]})}const $u=(e,n)=>Wn(e,n)[0];function Hn({app:e,day:n,items:s,compact:r=!1}){const a=n>=e.todayKey&&ne(e.state,L(n),e.today).length<ae;return s.map(u=>{const l=O[u.key];return t.jsx(ds,{image:l.thumb,title:l.title,overline:"Отменено",caption:l.meta,action:a&&(r?t.jsx(ge,{icon:"refresh",label:"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,u.sessionId)}):t.jsx(Y,{variant:"secondary",size:"small","aria-label":"Вернуть занятие: "+l.title,onClick:()=>e.restoreCancelled(n,u.sessionId),children:"Вернуть"}))},u.sessionId)})}function Fa({app:e,day:n,item:s,items:r=[s]}){const a=O[s.key],u=L(n);return t.jsxs(ga,{title:"Расписание",tag:"Отменено",onEdit:()=>e.setSheet("schedule"),editLabel:"Изменить",children:[t.jsx("h3",{className:"wk-title-sm",children:K(u)}),r.length===1?t.jsxs(t.Fragment,{children:[t.jsx(ds,{image:a.thumb,title:a.title,overline:"Отменено · "+re(u).toLowerCase(),caption:a.meta,tone:"muted"}),t.jsx("p",{className:"wk-secondary-sm",children:"Остальные занятия остаются в расписании."}),n>=e.todayKey&&t.jsx(Y,{variant:"secondary",block:!0,onClick:()=>e.restoreCancelled(n,s.sessionId),children:"Вернуть занятие"})]}):t.jsx("div",{className:"wk-session-stack",children:t.jsx(Hn,{app:e,day:n,items:r})})]})}function Mn({app:e}){return e.upcoming?t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:"Ближайшее занятие"})}),t.jsx(et,{app:e,session:e.upcoming})]}):null}function Xu({app:e}){const{state:n,today:s,todayKey:r,todaysSessions:a,upcoming:u,weekPlanned:l,weekDone:c,setSheet:p,go:y,openAdd:m,manageSession:o}=e,h=a.find(w=>w.status==="planned"),f=h,B=f?null:a.find(w=>De(w.entry)),d=Wn(n,r),k=a.length<ae&&t.jsx(Y,{variant:"secondary",size:"medium",block:!0,icon:"plus",onClick:()=>m(r),children:a.length?"Добавить ещё занятие":"Добавить занятие"}),g=!a.length&&d[0];if(g)return t.jsxs(t.Fragment,{children:[t.jsx(Fa,{app:e,day:r,item:g,items:d}),k,t.jsx(Mn,{app:e}),t.jsx(An,{app:e,profileFirst:!0})]});const S=h&&O[h.key],E=a.length>1,T=!n.schedule&&h?.oneOff&&!E,j=h??u;if(n.fresh&&n.schedule&&(!n.scheduleStart||n.scheduleStart===r)&&!E){const w=j&&O[j.key];return t.jsxs(t.Fragment,{children:[t.jsx(Mr,{days:n.schedule.days,perWeek:Yu(n.schedule.days.length),onEdit:()=>p("schedule"),session:w&&{image:w.thumb,overline:is(j,s),title:w.title,caption:w.meta},onOpen:w?()=>e.openComplex(w.key,j.day,j.id):void 0,reminder:Ze(n).id==="off"?"Напоминания выключены":"Напомним "+Ze(n).label.toLowerCase(),onStart:h?()=>Te(e,h):void 0}),k,t.jsx(Y,{block:!0,variant:"tertiary",size:"medium",onClick:()=>e.setState(R=>({...R,fresh:!1})),children:"К тренировкам"}),n.limits!==""&&t.jsx(ls,{title:n.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:n.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>y("limits"),children:n.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."})]})}const D=t.jsx(Tr,{done:c,total:l,kind:S?.focus,caption:E?"Сегодня "+Me(a.length)+" · "+a.reduce((w,R)=>w+O[R.key].minutes,0)+" минут":S?(c?"Следующее":"Первое")+" — сегодня, "+S.minutes+" минут":u?"Следующее — "+hs(L(u.day),s).toLowerCase():"На этой неделе всё"});return t.jsxs(t.Fragment,{children:[!T&&D,t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsxs("h2",{children:[T?"Расписание":"Сегодня",E?" · "+Me(a.length):""]}),t.jsx("button",{type:"button",className:"wk-link",onClick:()=>p("schedule"),children:T?"Изменить":"Изменить план"})]}),T&&t.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),f&&t.jsx(Lr,{image:S.thumb,overline:is(f,s),title:S.title,caption:S.meta,onOpen:()=>Te(e,f),onMore:()=>o(f)}),t.jsxs("div",{className:"wk-session-stack",children:[a.filter(w=>w!==f).map(w=>t.jsx(et,{app:e,session:w,resumeVariant:w===B?"primary":"secondary",action:w.status==="planned"?t.jsx(fs,{session:w,onClick:()=>o(w)}):void 0},w.id)),t.jsx(Hn,{app:e,day:r,items:d})]}),!a.length&&t.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),k]}),t.jsx(Mn,{app:e}),t.jsx(An,{app:e,profileFirst:T})]})}function Ju({app:e,date:n,hasPlan:s}){const{state:r,today:a,todayKey:u,todaysSessions:l,setSheet:c,setTarget:p,manageSession:y,showWeekDay:m,openAdd:o}=e,h=ue(n),f=ne(r,n,a),B=h<u,d=l.find(F=>F.status==="planned"),k=f.filter(F=>F.status==="missed"),g=f.filter(F=>F.status==="planned"),S=f.length===1?f[0]:null,E=Wn(r,h),T=!f.length&&E[0];if(T)return t.jsxs(t.Fragment,{children:[t.jsx(Fa,{app:e,day:h,item:T,items:E}),t.jsx(Mn,{app:e}),t.jsx(An,{app:e,profileFirst:!0})]});const j=g.length?"Расписание":K(n),D=()=>c("schedule"),w=d&&t.jsx(Ae,{icon:"body",title:"Тренировка сегодня",caption:O[d.key].title+" · "+O[d.key].minutes+" мин",onClick:()=>m(u)}),R=()=>{p({day:h,ids:k.map(F=>F.id)}),c("move")};return t.jsxs(t.Fragment,{children:[f.length?t.jsxs("section",{className:"wk-section wk-section--sessions",children:[t.jsxs("div",{className:"wk-section__head",children:[t.jsx("h2",{children:j}),t.jsx("button",{type:"button",className:"wk-link",onClick:D,children:g.length?"Изменить":"Изменить план"})]}),S?.oneOff&&g.length>0&&t.jsxs("span",{className:"wk-day-card__tag",children:[K(n)," · разовое занятие"]}),t.jsxs("div",{className:"wk-session-stack",children:[f.map(F=>t.jsx(et,{app:e,session:F,resumeVariant:S?"primary":"secondary",action:k.length>1&&F.status==="missed"?t.jsx(Y,{size:"compact",variant:"secondary",onClick:()=>Te(e,F),children:"Сделать"}):F.status==="planned"?t.jsx(fs,{session:F,onClick:()=>y(F)}):void 0},F.id)),t.jsx(Hn,{app:e,day:h,items:E})]}),S?.status==="missed"&&t.jsx(Y,{block:!0,onClick:()=>Te(e,S),children:"Сделать сейчас"}),k.length>0&&t.jsx(Y,{variant:"secondary",block:!0,onClick:R,children:k.length===1?"Перенести на другой день":k.length===2?"Перенести оба занятия":"Перенести все занятия"}),!B&&f.length<ae&&t.jsx(Y,{block:!0,size:"medium",variant:"secondary",onClick:()=>o(h),children:"Добавить ещё занятие"})]}):t.jsxs(ga,{title:j,onEdit:D,tag:K(n)+" · без тренировки",caption:s?"Обычные дни занятий · "+Ca(r.schedule.days):"Расписание ещё не составлено",children:[!B&&t.jsx(Y,{variant:"secondary",block:!0,onClick:()=>o(h),children:"Добавить занятие"}),w&&t.jsxs(t.Fragment,{children:[t.jsx("hr",{className:"wk-divider"}),w]})]}),f.length>0&&w&&t.jsx("div",{className:"wk-card wk-group",children:w}),!f.length&&t.jsx(Mn,{app:e}),t.jsx(An,{app:e,profileFirst:g.length>0})]})}function Gu({app:e}){const{state:n,today:s,todayKey:r,notify:a,selected:u,setSelected:l,monthOffset:c,setMonthOffset:p,monthDir:y,setMonthDir:m,moving:o,setMoving:h,closeMonth:f,manageSession:B,moveSessions:d,selectSessions:k,openAdd:g,movedHint:S,setMovedHint:E}=e,T=v.useRef(null),j=Sr()&&!e.sheet;iu(T,j,f);const D=new Date(s.getFullYear(),s.getMonth()+c,1),w=ue(D).slice(0,7),R=u?.startsWith(w)?u:c===0?r:ue(D),F=_r(n,s,D.getFullYear(),D.getMonth()),b=L(R),C=ne(n,b,s),V=C[0],X=Wn(n,R),_=C.length+X.length>1,N=_?null:V,ee=N&&De(N.entry),Q=N&&(N.status==="planned"&&R===r||N.status==="missed"),q=R>=r&&C.length<ae,se=X.length>0,de=H=>{E(null),m(H),p(c+H);const Z=new Date(D.getFullYear(),D.getMonth()+H,1),ke=new Date(Z.getFullYear(),Z.getMonth()+1,0).getDate();Z.setDate(Math.min(b.getDate(),ke)),l(ue(Z)),o&&h({...o,to:void 0,count:void 0})};function me(H){if(E(null),o){if(H.key<r||H.key===o.day)return z.warning(),a("Выберите другой день"),!1;const Z=k(o.day,o.ids).length;if(H.count+Z>ae)return z.warning(),a("На этот день можно запланировать до трёх занятий"),!1;h({...o,to:H.key,count:H.count})}return l(H.key),!0}return t.jsxs(G.div,{ref:T,role:"dialog","aria-modal":j||void 0,"aria-label":"Календарь на месяц",inert:!j,"aria-hidden":!j||void 0,tabIndex:-1,className:"wk-month-layer",style:{"--wk-month-rows":F.length},"data-moving":!!o||void 0,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[t.jsx("div",{className:"wk-month-layer__backdrop",onClick:f,"aria-hidden":"true"}),t.jsxs(G.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:ye,children:[t.jsx(ge,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:f}),t.jsx(wr,{surface:!0,onClick:()=>{m(-Math.sign(c)),p(0),o||E(null),me({key:r,count:e.todaysSessions.length})||(h({...o,to:void 0,count:void 0}),l(r))}})]}),t.jsx(fe,{children:o&&t.jsxs(jr,{onCancel:()=>h(null),children:["Выберите новый день для занятия ",K(L(o.day))]},"banner")}),t.jsxs(G.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:ye,children:[t.jsx(Er,{title:Pr[D.getMonth()]+" "+D.getFullYear(),weeks:F,selected:R,onSelect:me,direction:y,attention:S&&{day:S.day,text:"Перенесли с "+K(L(S.from))+" на "+K(L(S.day))},onPrev:c>-6?()=>de(-1):void 0,onNext:c<12?()=>de(1):void 0}),t.jsx(G.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(H,Z)=>{(Z.offset.y<-50||Z.velocity.y<-400)&&(z.tap(),f())},children:t.jsx(Dr,{expanded:!0,onClick:f})})]}),t.jsx(Se,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:o?o.to&&t.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[o.count>0&&t.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",Me(o.count),"."]}),t.jsxs(Y,{block:!0,onClick:()=>d(o,o.to),children:["Перенести на ",K(L(o.to))]})]}):t.jsx(br,{dayKey:R,variant:V?.status??"free",dateLabel:re(b)+(R===r?" · сегодня":""),title:se?"Занятие отменено":"Свободный день",caption:se?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",iconActions:_,onStart:Q&&!ee?()=>Te(e,N):void 0,onResume:ee?()=>e.resumeRun({...N.entry,sessionId:N.id}):void 0,onAdd:q?()=>g(R):void 0,children:(V||se)&&t.jsxs("div",{className:"wk-session-stack",children:[C.map(H=>t.jsx(et,{app:e,session:H,resume:!1,action:H.status==="planned"||H.status==="missed"||_&&De(H.entry)?t.jsx(Qu,{app:e,session:H,compact:_}):void 0},H.id)),t.jsx(Hn,{app:e,day:R,items:X,compact:!0})]})})})]})}function Qu({app:e,session:n,compact:s}){const r=s&&De(n.entry),a=s&&(n.status==="missed"||n.status==="planned"&&n.day===e.todayKey),u=n.status==="planned"||n.status==="missed";return r||a||u?t.jsxs("div",{className:"wk-session-actions",children:[(r||a)&&t.jsx(ge,{icon:"play",label:(r?"Продолжить тренировку: ":"Начать тренировку: ")+O[n.key].title,onClick:()=>r?e.resumeRun({...n.entry,sessionId:n.id}):Te(e,n)}),u&&t.jsx(fs,{session:n,onClick:()=>e.manageSession(n,n.status==="missed"?"move":"manage")})]}):null}function Zu({app:e}){const{state:n,today:s,plan:r,back:a,setSheet:u,startRun:l,view:c,toggleSaved:p,notify:y,go:m}=e,o=O[c?.key]??r,h=c?.day?L(c.day):null,f=h&&ne(n,h,s).find(j=>j.id===c.sessionId),B=f&&De(f.entry),d=f&&f.day>e.todayKey,k=v.useRef(null),{scrollY:g}=Nu({container:k}),S=Ce(g,[0,300],[0,90]),E=Ce(g,[-120,0,300],[1.15,1,1.04]),T=async()=>{try{if(Ts.isEmbedded()){await Ts.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:o.title,url:location.href});return}}catch{}y("Поделиться можно из приложения ВКонтакте")};return t.jsxs(be,{app:e,className:"wk-screen--complex",onBack:a,children:[t.jsxs(Se,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:k,children:[t.jsx(Nr,{image:o.cover,title:o.title,onBack:a,onShare:T,liked:n.saved.includes(o.key),onLike:()=>p(o.key),overline:c?.forSchedule?"Подбор для расписания":h?hs(h,s):"Разовое занятие",imageStyle:{y:S,scale:E},tags:[{icon:"clock",label:o.minutes+" мин"},{label:o.moves.length+" "+Le(o.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),t.jsxs("section",{className:"wk-complex__sheet",children:[n.limits&&t.jsx(ls,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>m("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),t.jsxs("div",{className:"wk-complex__head",children:[t.jsx("h2",{children:"Упражнения"}),t.jsxs("span",{className:"wk-caption",children:[o.moves.length," · ",o.minutes," мин"]})]}),o.moves.map((j,D)=>t.jsx(Rr,{index:D,image:j.poster,title:j.name,dose:j.dose+" · ~"+j.estimate+" мин",onClick:()=>u("technique:"+j.id)},j.id))]})]}),t.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?t.jsx(Y,{block:!0,onClick:()=>e.chooseScheduleComplex(o.key),children:"Выбрать для расписания"}):d?t.jsx(Y,{block:!0,onClick:()=>e.manageSession(f),children:"Управлять занятием"}):B?t.jsx(Y,{block:!0,onClick:()=>e.resumeRun({...f.entry,sessionId:f.id}),children:"Продолжить тренировку"}):t.jsx(Y,{block:!0,onClick:()=>f?.status==="done"?l(o.key):l(o.key,c?.day??void 0,null,c?.sessionId),children:f?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function ei({app:e}){const{run:n,setRun:s,finishRun:r,setSheet:a,sheet:u,mediaState:l,plan:c,returnToComplex:p}=e,[y,m]=v.useState(l),[o,h]=v.useState(null),[f,B]=v.useState(null),d=O[n.key]??c,k=v.useMemo(()=>Yn(d),[d]),g=k[Math.min(n.step,k.length-1)],S=ps(k,n.completed,n.step,n.completedSides),E=k[S],{move:T}=g,j=n.phase==="rest",D=j?E??g:g,w=!!D.move.seconds,R=n.reps??ra(T).value,F=n.left??(j?Be:T.seconds??0),b=D.move.poster,C=y??(f===b?"error":o===b?"ready":"loading"),V=n.paused||!!u||C!=="ready",X=()=>{m(void 0),B(null),h(null)},_=()=>p(d.key,n.day,n.sessionId),N=v.useRef(!1);v.useEffect(()=>{if(V||n.finished)return;const W=setTimeout(()=>s(te=>ti(te,k)),1e3);return()=>clearTimeout(W)},[n,V,k,s]),v.useEffect(()=>{n.done&&!n.finished&&r({...n,done:void 0})},[n,r]);const ee=W=>{z.select(),s(te=>ni(te,k,W))},Q=()=>{z.success(),s(W=>Tn(W,k,!0))},q=()=>s(W=>Tn(W,k,!1)),se=()=>{z.tap(),s(W=>({...W,phase:"work",step:S,left:null,reps:null,timedStarted:!1}))},de=W=>W.reduce((te,Ve)=>te+Ve.estimate,0),me=de(d.moves.slice(g.index+(j?1:0)))/de(d.moves),H=Math.max(1,Math.round(Math.min(d.minutes-n.elapsed/60,d.minutes*me))),Z=!E||E.move.id===T.id&&g.index===d.moves.length-1,ke=d.moves.length+" "+Le(d.moves.length,"упражнение","упражнения","упражнений")+" · "+d.minutes+" мин",Kn=_n(n.elapsed)+" · "+(Z&&!j?"почти готово":"осталось ~"+H+" мин"),Oe=j?E?.index??g.index:g.index,Un=n.completedSides.filter(W=>k[W]?.move.id===T.id).length,Fe=j?0:w?(Un+Math.max(0,1-F/T.seconds))/g.sides:.35,ie=E,Ye=ie&&ie.move.id===D.move.id?"Затем":"Далее";return t.jsxs(be,{app:e,className:"wk-screen--player"+(C==="ready"?"":" wk-screen--player-unavailable"),children:[(C==="ready"||C==="loading"&&!y)&&t.jsx("div",{className:"wk-player__artwork",hidden:C!=="ready",children:t.jsx(qs,{image:b,playing:!V,alt:D.move.name,onLoad:()=>h(b),onError:()=>B(b)})}),t.jsx(Yr,{title:C!=="ready"?d.title:j?"Отдых":`Упражнение ${g.index+1} из ${d.moves.length}`,subtitle:C!=="ready"?ke:Kn,total:d.moves.length,current:Oe,value:Fe,completed:d.moves.flatMap((W,te)=>n.completed.includes(W.id)?[te]:[]),onClose:C==="ready"?()=>a("pause"):_,onMore:C==="ready"?()=>a("pause"):void 0,closeLabel:C!=="ready"?"Закрыть":void 0}),t.jsxs(Se,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":C==="loading"||void 0,children:[t.jsxs(G.div,{className:"wk-player__stage",drag:C==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{N.current=!0},onDragEnd:(W,te)=>{setTimeout(()=>{N.current=!1},80),xr(te.offset.x,te.velocity.x,70,500)&&(te.offset.x<0?j?se():E?ee(S):q():(n.step>0||j)&&ee(j?n.step:n.step-1))},onTap:()=>{N.current||C!=="ready"||(z.tap(),a("pause"))},children:[C!=="ready"&&t.jsx(qs,{state:C}),j&&t.jsxs(G.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",D.index+1," из ",d.moves.length]}),ie&&!j&&C==="ready"&&t.jsx(Vr,{label:Ye,image:ie.move.poster,title:ie.move.id===D.move.id?ie.side:ie.move.name,dose:ie.move.dose})]}),C==="loading"?t.jsx(qr,{}):C==="error"?t.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[t.jsx("h2",{className:"wk-player__name",children:d.title}),t.jsx("p",{className:"wk-secondary-sm",children:ke})]}):t.jsx("section",{className:"wk-player__sheet",children:t.jsx(fe,{mode:"wait",initial:!1,children:t.jsx(G.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:j?t.jsxs(t.Fragment,{children:[t.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",D.move.dose]}),t.jsx("h2",{className:"wk-player__name",children:D.move.name}),t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Hs,{seconds:F,total:n.restTotal??Be,caption:"отдых"}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",D.move.prep?" "+D.move.prep:""]}),t.jsx(Y,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(W=>({...W,left:(W.left??Be)+10,restTotal:(W.restTotal??Be)+10})),children:"10 сек"})]})]})]}):t.jsxs(t.Fragment,{children:[g.side&&t.jsx("span",{className:"wk-caption",children:g.side}),t.jsx("h2",{className:"wk-player__name",children:T.name}),w?t.jsxs("div",{className:"wk-player__timer",children:[t.jsx(Hs,{seconds:F,total:T.seconds,caption:"из "+_n(T.seconds).replace(/^0/,"")}),t.jsxs("div",{className:"wk-player__aside",children:[t.jsx("p",{className:"wk-secondary-sm",children:T.tip}),t.jsx(Y,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>s(W=>({...W,left:(W.left??T.seconds)+10})),children:"10 сек"})]})]}):t.jsxs(t.Fragment,{children:[t.jsx(Hr,{onClick:()=>a("technique:"+T.id),children:T.tip}),t.jsx(zr,{value:R,unit:"раз",label:ra(T).label,onMinus:R>1?()=>s(W=>({...W,reps:R-1})):void 0,onPlus:()=>s(W=>({...W,reps:R+1}))})]})]})},n.step+n.phase)})})]}),C==="error"&&t.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[t.jsx(Y,{block:!0,onClick:X,children:"Повторить"}),t.jsx(Y,{block:!0,variant:"secondary",onClick:_,children:"Вернуться к комплексу"})]}),C==="ready"&&t.jsx("div",{className:"wk-player__footer",children:t.jsx(Kr,{action:j?"Начать сейчас":w?n.paused?"Продолжить":"Пауза":Z&&!E?"Завершить":"Готово",variant:!j&&w&&!n.paused?"dark":"primary",onAction:j?se:w?()=>s(W=>({...W,paused:!W.paused})):Q,onPrev:n.step>0||j?()=>ee(j?n.step:n.step-1):void 0,onNext:j?se:E?()=>ee(S):q})})]})}function ti(e,n){const s={...e,elapsed:e.elapsed+1},r=n[e.step];if(e.phase==="rest"){const a=(e.left??Be)-1;return a===3&&z.tap(),a<=0?{...s,phase:"work",step:ps(n,e.completed,e.step,e.completedSides),left:null,reps:null,restTotal:null,timedStarted:!1}:{...s,left:a}}if(r.move.seconds){const a=(e.left??r.move.seconds)-1;return a<=0?(z.success(),Tn(s,n,!0)):{...s,left:a,timedStarted:!0}}return s}function Tn(e,n,s){const r=n[e.step],a=s?[...new Set([...e.completedSides,e.step])]:e.completedSides,l=s&&n.every((m,o)=>m.move.id!==r.move.id||a.includes(o))?[...new Set([...e.completed,r.move.id])]:e.completed,c=ps(n,l,e.step,a),p=n[c],y={...e,completed:l,completedSides:a,timedStarted:!1};return p?p.move.id===r.move.id?{...y,step:c,phase:"work",left:null,reps:null}:{...y,phase:"rest",left:Be,restTotal:Be,reps:null}:{...y,done:!0}}function ni(e,n,s){const r=Math.max(0,Math.min(n.length-1,s));return{...e,step:r,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}}function si({app:e}){const{state:n,setState:s,home:r,run:a,resumeRun:u,toggleSaved:l,todaysSessions:c,weekDone:p,weekPlanned:y}=e,m=O[a.key],[o,h]=v.useState(null),[f,B]=v.useState([]),[d,k]=v.useState(!1),g=m.moves.length,S=a.completed.length,E=ba(a),T={day:a.day,key:a.key,sessionId:a.sessionId,completed:S,total:g,checkpoint:E},j=S===g?"done":E?"partial":"none",D=L(a.day),w=p,R=c.find(_=>_.status==="planned"&&_.id!==a.sessionId),F=j==="done"?[{value:m.minutes,label:"минут"},{value:S+"/"+g,label:"упражнений"},{value:w+" из "+(y||1),label:"за неделю"}]:[{value:S+"/"+g,label:"упражнений"},{value:Math.round(S/g*100)+"%",label:"комплекса"},{value:w+" из "+(y||1),label:"за неделю"}],b=o==="hard"&&!d,C=(_=o,N=f)=>{k(!0),z.success(),s(ee=>({...ee,history:ee.history.map(Q=>(a.sessionId?Q.sessionId===a.sessionId:Q.day===a.day&&Q.key===a.key)?{...Q,load:_,reasons:N}:Q)}))},V=_=>{h(_),_!=="hard"&&setTimeout(()=>C(_,[]),450)},X=t.jsx(Y,{block:!0,variant:"tertiary",onClick:()=>l(m.key),children:n.saved.includes(m.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return t.jsxs(be,{app:e,className:"wk-screen--result",onBack:r,children:[t.jsxs("header",{className:"wk-navbar",children:[t.jsx(ge,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:r}),t.jsx("h1",{children:"Результат"}),t.jsx("span",{})]}),t.jsxs(Se,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[t.jsxs("div",{className:"wk-screen__content",children:[t.jsx(fe,{initial:!1,children:!b&&t.jsxs(G.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:ye,children:[t.jsx(Ur,{status:j,date:re(D),plan:m.title,metrics:F,completed:S,total:g,note:j==="done"?"Тренировка отмечена в календаре.":j==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),E&&t.jsx(ya,{onResume:()=>u(T)})]},"card")}),!b&&j==="done"&&R&&t.jsxs("section",{className:"wk-card wk-result-next",children:[t.jsx("h2",{children:"Сегодня ещё одно занятие"}),t.jsx(et,{app:e,session:R,tone:"muted",overline:R.reminder&&R.reminder!=="off"?"Сегодня · в "+R.reminder+", можно раньше":"Сегодня"})]}),j!=="none"&&t.jsx($r,{state:d?"thanks":o==="hard"?"details":"question",load:o,onLoad:V,reasons:f,onReason:_=>B(N=>N.includes(_)?N.filter(ee=>ee!==_):[...N,_])})]}),!b&&t.jsx("div",{className:"wk-result__incomplete-actions",children:X})]}),(j==="done"||b)&&t.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:b?t.jsx(Y,{block:!0,onClick:()=>C(),children:"Готово"}):t.jsx(Y,{block:!0,onClick:r,children:"К тренировкам"})})]})}function ai({app:e}){const{state:n,setState:s,today:r,sheet:a,setSheet:u,notify:l,draft:c,pickerDraft:p,go:y}=e,m=O[c.current?.planKey??n.schedule?.key]??e.plan,[o,h]=v.useState(c.current?.days??n.schedule?.days??[le(r)]),[f,B]=v.useState(!!(n.schedule||c.current)),d=a==="reminder-mode",k=D=>{B(!0),h(w=>w.includes(D)?w.filter(R=>R!==D):[...w,D])},g=()=>{c.current=null,u(null)},S={days:o.slice().sort(),key:m.key},{conflicts:E}=Vs(n,S,r),T=()=>{!o.length||E.length||(s(D=>{const w=Vs(D,S,r);return w.conflicts.length?D:{...w.next,focus:m.focus,minutes:m.minutes,fresh:!D.schedule}}),g(),z.success(),l("Расписание сохранено: "+Ou(o)))},j=D=>{s(w=>({...w,reminderMode:D})),u("schedule")};return t.jsx(xe,{title:d?"Напоминания":"Расписание",onClose:g,divider:!1,onBack:d?()=>u("schedule"):void 0,footer:!d&&t.jsx(Ee,{primary:n.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:T,disabled:!o.length||E.length>0}),children:d?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Когда напомнить?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления». Настройка «Не напоминать» действует на все занятия."})]}),t.jsx(su,{detailed:!0,selected:Ze(n).id,onSelect:j})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"В какие дни занимаемся?"}),t.jsx("p",{className:"wk-secondary-sm",children:n.schedule?"Сейчас "+n.schedule.days.length+" "+Le(n.schedule.days.length,"день","дня","дней")+" в неделю: "+Ca(n.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),t.jsxs("div",{className:"wk-weekday-block",children:[t.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:On.map((D,w)=>t.jsx(ou,{label:D,fullLabel:cs[w],selected:o.includes(w),onToggle:()=>k(w)},D))}),t.jsx(lu,{active:!f&&!d&&o.length===1,column:le(r)}),!o.length&&t.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),E.length>0&&t.jsxs("p",{className:"wk-move-warning",role:"status",children:["Уже есть 3 занятия ",E.map(D=>K(L(D))).join(", "),". Освободите место в календаре или выберите другие дни."]}),t.jsxs("div",{children:[t.jsx(Ge,{label:"Комплекс",value:m.title+" · "+m.minutes+" мин",image:m.cover,onClick:()=>{c.current={days:o,planKey:m.key},p.current=null,u(null),y("schedule-picker")}}),t.jsx(Ge,{label:"Напоминания",value:Ze(n).label,icon:"profile-bell",divider:!1,onClick:()=>u("reminder-mode")})]})]})})}function os({options:e,selected:n,onSelect:s}){const r=v.useId();return t.jsx("div",{className:"wk-sheet-choices",children:e.map(a=>t.jsx(xa,{name:r,value:a.id,title:a.label??a.title,caption:a.caption,selected:n===a.id,onSelect:()=>{z.select(),s(a.id)},mark:!1},a.id))})}const ys=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(e,n)=>e.minutes-n.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(e,n)=>n.minutes-e.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(e,n)=>e.moves.length-n.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(e,n,s)=>Number(s.includes(n.key))-Number(s.includes(e.key))}];function Na(e,n=e.sort){const{exploreFilter:s,state:r}=e,a=ys.find(u=>u.id===n).compare;return qn.filter(u=>s===10?u.minutes<=10:!s||u.focus===s).sort((u,l)=>a(u,l,r.saved)||u.minutes-l.minutes||l.focus.localeCompare(u.focus))}const Ra=e=>e+" "+Le(e,"комплекс","комплекса","комплексов");function ri({app:e}){const{back:n,go:s,setSheet:r,exploreFilter:a,setExploreFilter:u,sort:l,openComplex:c}=e,p=Na(e),y=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:n,children:[t.jsx(ms,{title:"Подборки тренировок",onBack:n,action:t.jsx(ge,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>s("saved")})}),t.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[t.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>r("sort"),"aria-haspopup":"dialog",children:[t.jsx(In,{name:"sort",size:20}),ys.find(m=>m.id===l).label]}),t.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),y.map(([m,o])=>t.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":a===m,onClick:()=>u(m),children:o},m??"all"))]}),t.jsxs(Se,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[t.jsxs("section",{className:"wk-section",children:[t.jsx("div",{className:"wk-section__head",children:t.jsx("h2",{children:Ra(p.length)})}),p.map(m=>t.jsx(fa,{image:m.thumb,title:m.title,caption:m.meta,right:m.focus==="balance",onClick:()=>c(m.key)},m.key))]}),t.jsx("div",{className:"wk-card wk-group",children:t.jsx(Ae,{icon:"info",title:"Как выбрать комплекс",onClick:()=>r("collection-help")})})]})]})}function ui({app:e}){const{state:n,back:s,openComplex:r,toggleSaved:a}=e,u=n.saved.map(l=>O[l]).filter(Boolean);return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:s,children:[t.jsx(ms,{title:"Сохранённые",onBack:s}),t.jsx(Se,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:u.length?t.jsx("section",{className:"wk-section",children:u.map(l=>t.jsx(fa,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>r(l.key),action:t.jsx(ge,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>a(l.key)})},l.key))}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-saved-empty",children:[t.jsx(In,{name:"heart",size:32}),t.jsx("h2",{children:"Пока ничего не сохранено"}),t.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),t.jsx(Y,{block:!0,variant:"secondary",onClick:s,children:"К подборкам"})]})})]})}function ii({app:e}){const[n,s]=v.useState(e.sort),r=()=>e.setSheet(null);return t.jsxs(xe,{title:"Сортировка",onClose:r,divider:!1,footer:t.jsx(Ee,{primary:"Показать "+Ra(Na(e,n).length),onPrimary:()=>{e.setSort(n),r()}}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Как показать комплексы?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),t.jsx(os,{options:ys,selected:n,onSelect:s})]})}const ua=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],oi=e=>e.startsWith("0")?e.slice(1):e;function li({app:e}){const{state:n,today:s,todayKey:r,selected:a,target:u,sheet:l,setSheet:c,commitExtra:p}=e,y=u?.day??a??r,m=L(y),o=y===r,h=ne(n,m,s),f=h[0]&&O[h[0].key],B=o&&!f&&!n.schedule,[d,k]=v.useState(o&&f?.focus==="body"?"balance":e.plan.focus),[g,S]=v.useState(B&&e.plan.minutes===10),[E,T]=v.useState(o&&f?"19:00":"09:00"),j=qn.find(_=>_.focus===d),D=g?O[d+"-10"]:j,w=l==="add-plan",R=l==="add-reminder",F=Ze(n).id==="off",b=o&&f,C=Sa.map(_=>b?{..._,caption:_.id===f.focus?"Повторить ещё раз":_.id==="balance"?"Мягко разгрузит после силового":_.caption}:_);o&&f?.focus==="body"&&C.reverse();const V=()=>c(null),X=B?"Разовое занятие":o?f?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+K(m);return t.jsx(xe,{title:R?"Напоминание":w?"Подобрать комплекс":X,onClose:V,onBack:R||w?()=>c("add"):void 0,divider:!1,footer:!R&&t.jsx(Ee,{primary:w?"Выбрать комплекс":B?"Добавить занятие":"Добавить на "+(o?"сегодня":K(m)),disabled:h.length>=ae,onPrimary:()=>w?c("add"):p(y,D.key,E)}),children:R?t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Когда напомнить?"})}),t.jsx(os,{options:ua,selected:E,onSelect:_=>{T(_),c("add")}})]}):B&&!w?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsxs("h3",{children:["Занятие на ",K(m),", ",cs[le(m)]]}),t.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),t.jsxs("div",{children:[t.jsx(Ge,{label:"Комплекс",value:D.title+" · "+D.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),t.jsx(Ge,{label:"Напоминание",trailing:F?"none":"chevron",value:F?"Выключены в настройках":ua.find(_=>_.id===E).label,icon:"profile-bell",onClick:F?void 0:()=>c("add-reminder"),divider:!1})]})]}):t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:w?"Что хотите потренировать?":o?"Что добавим на сегодня?":"Что потренируем?"}),t.jsx("p",{className:"wk-secondary-sm",children:w?"Все комплексы — дома и без инвентаря":f?"Уже есть: "+h.map(_=>O[_.key].title+" · "+O[_.key].minutes+" мин").join(", "):o?"Разовое занятие на сегодня":"Только "+Ar[le(m)]+" — недельный план не изменится"})]}),t.jsx(os,{options:C,selected:d,onSelect:k}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[t.jsx("button",{type:"button","aria-pressed":g,onClick:()=>{z.select(),S(!0)},children:"10 минут"}),t.jsxs("button",{type:"button","aria-pressed":!g,onClick:()=>{z.select(),S(!1)},children:[j.minutes," минут"]})]}),!w&&t.jsx(Ge,{label:"Напоминание",trailing:F?"none":"chevron",value:F?"Выключены в настройках":E==="off"?"Не напоминать":(o?"Сегодня":K(m))+" в "+oi(E),icon:"profile-bell",onClick:F?void 0:()=>c("add-reminder"),divider:!1})]})})}function ci({app:e}){const{state:n,setSheet:s,openComplex:r}=e,[a,u]=v.useState(n.focus),[l,c]=v.useState(n.minutes),p=qn.find(o=>o.focus===a),y=l===10?10:p.minutes,m=v.useId();return t.jsxs(xe,{title:"Подобрать комплекс",divider:!1,onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Посмотреть комплекс",onPrimary:()=>r(a+"-"+y,null)}),children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"Что хотите потренировать?"}),t.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),t.jsx("div",{children:[...Sa].reverse().map(o=>t.jsx(xa,{name:m,value:o.id,title:o.title,caption:o.caption,selected:a===o.id,onSelect:()=>{z.select(),u(o.id)}},o.id))}),t.jsx("div",{className:"wk-sheet-section",children:t.jsx("h3",{children:"Сколько есть времени?"})}),t.jsxs("div",{className:"wk-chip-row",children:[t.jsx(as,{selected:y===10,onClick:()=>c(10),children:"10 минут"}),t.jsxs(as,{selected:y!==10,onClick:()=>c(p.minutes),children:[p.minutes," минут"]})]})]})}function di({app:e}){const{back:n,setSheet:s,openComplex:r,draft:a,pickerDraft:u}=e,[l,c]=v.useState(u.current?.key??a.current?.planKey??e.plan.key),[p,y]=v.useState(u.current?.filter??null),m=O[l],o=!p||m.minutes===p,h=v.useId(),f=()=>{n(),s("schedule")},B=g=>{y(g),u.current={key:l,filter:g}},d=g=>{c(g),u.current={key:g,filter:p}},k=()=>{a.current={...a.current,planKey:l},f()};return t.jsxs(be,{app:e,className:"wk-screen--account",onBack:f,children:[t.jsx(ms,{onBack:f}),t.jsxs(Se,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[t.jsxs("div",{className:"wk-schedule-picker__intro",children:[t.jsx("h1",{children:"Выберите комплекс"}),t.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),t.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(g=>t.jsx(as,{selected:p===g,onClick:()=>B(g),children:g?g+" мин":"Все"},g??"all"))}),t.jsx("div",{className:"wk-schedule-picker__list",children:qn.filter(g=>!p||g.minutes===p).map(g=>t.jsx(Fr,{name:h,value:g.key,title:g.title,image:Lu[g.key],minutes:g.minutes,meta:g.meta.split(" · ")[1]+" · "+(g.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:g.key===l,onSelect:()=>d(g.key),onPreview:()=>r(g.key,null,null,!0)},g.key))})]}),t.jsx("div",{className:"wk-sticky-cta",children:t.jsx(Y,{block:!0,disabled:!o,onClick:k,children:o?`Выбрать · ${m.minutes} мин`:"Выберите комплекс"})})]})}function mi({app:e}){const{state:n,today:s,todayKey:r,setSheet:a,sheet:u,target:l,setMoving:c,moveSessions:p,selectSessions:y,openMonth:m,expanded:o}=e,h=l?.day??r,f=L(h),B=u==="move",[d,k]=v.useState(null),g=y(h,l?.ids),S=g[0],E=S&&O[S.key],T={day:h,ids:g.map(C=>C.id)},j=g.length>1,D=h<r?s:Qe(f,1),w=Array.from({length:3},(C,V)=>Qe(D,V)),R=w.every(C=>Rn(C,f)===0),F=d?ne(n,L(d),s).length:0,b=()=>a(null);return t.jsxs(xe,{title:B?j?"Перенести занятия":"Перенести занятие":re(f),onClose:b,divider:!1,onBack:B&&e.moveParent.current?()=>{k(null),a("manage")}:void 0,footer:B&&t.jsx(Ee,{primary:d?"Перенести на "+K(L(d)):"Выберите день",disabled:!d||!S,onPrimary:()=>p(T,d)}),children:[E?t.jsx(cu,{image:E.thumb,overline:B?re(f):void 0,title:j?Me(g.length):E.title,caption:j?g.map(C=>O[C.key].title).join(" · "):(S.status==="missed"?"Пропущено · ":"Запланировано · ")+E.minutes+" мин"}):t.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),S&&(B?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"wk-sheet-section",children:[t.jsx("h3",{children:"На какой день?"}),t.jsx("p",{className:"wk-secondary-sm",children:R?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),t.jsxs("div",{className:"wk-date-options",children:[w.map(C=>{const V=ue(C),X=ne(n,C,s).length,_=X+g.length>ae;return t.jsx(Ks,{weekday:On[le(C)],date:C.getDate(),state:_?"busy":d===V?"selected":"free",note:X?Me(X):void 0,onClick:()=>k(V)},V)}),t.jsx(Ks,{state:"other",onClick:()=>{b(),c(T),o||m(h)}})]}),F>0&&t.jsxs("p",{className:"wk-move-warning",children:[t.jsx(In,{name:"info",size:18}),"На ",K(L(d))," уже запланировано ",Me(F),"."]})]}):t.jsxs("div",{className:"wk-action-list",children:[t.jsx(Us,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>a("move")}),t.jsx(Us,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>e.manageSession(S,"confirm-cancel")})]}))]})}function pi({app:e}){const n=e.target?.day??e.todayKey,s=e.selectSessions(n,e.target?.ids)[0],r=()=>e.setSheet(null);return s?t.jsxs(du,{title:"Отменить занятие "+K(L(n))+"?",onCancel:r,onConfirm:()=>e.cancelSession(n,s.id),children:[re(L(n))," · ",O[s.key].title,". Остальные дни плана останутся."]}):null}function hi({app:e}){const{run:n,setRun:s,setSheet:r,finishRun:a}=e,u=O[n.key],l=Yn(u),c=l[n.step],p=n.left??c.move.seconds,y=()=>{r(null),s(m=>({...m,paused:!1}))};return t.jsx(xe,{onClose:y,label:"Тренировка на паузе",header:t.jsxs("header",{className:"wk-pause-header",children:[t.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),t.jsx("h2",{children:"Тренировка на паузе"}),t.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",u.moves.length," · прошло ",_n(n.elapsed),c.move.seconds&&n.phase==="work"?" · таймер остановлен на "+_n(p).replace(/^0/,""):""]})]}),footer:t.jsxs(Se,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[t.jsx(Y,{block:!0,onClick:y,children:"Продолжить"}),t.jsx(Y,{block:!0,variant:"secondary",onClick:()=>{r(null),s(m=>({...m,phase:"work",left:null,reps:null,paused:!1,timedStarted:!1}))},children:"Начать упражнение заново"}),t.jsx(Y,{block:!0,variant:"secondary",onClick:()=>{r(null),s(m=>({...Tn(m,l,!1),paused:!1}))},children:"Пропустить упражнение"}),t.jsx(Y,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>a(n),children:"Завершить тренировку"})]})})}function fi({app:e,id:n}){const{setSheet:s}=e,r=Object.values(O).flatMap(a=>a.moves).find(a=>a.id===n);return t.jsxs(xe,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>s(null),footer:t.jsx(Ee,{primary:"Понятно",onPrimary:()=>s(null)}),children:[t.jsxs("div",{className:"wk-technique__heading",children:[t.jsx("h3",{children:r.name}),t.jsx("p",{className:"wk-secondary-sm",children:r.dose})]}),t.jsx("img",{className:"wk-technique__media",src:r.poster,alt:r.name}),t.jsx("ol",{className:"wk-technique__steps",children:r.steps.map((a,u)=>t.jsx(G.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...ye,delay:.1+u*.05},children:a},a))})]})}Ba.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const U="2026-12-03",P={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},gs={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},yi={...P,history:[],fresh:!0},xs={...P,history:[{day:U,key:"body-20",completed:5,total:5},...P.history]},Ss={key:"body-20",day:U,sessionId:"schedule:"+U},Ie={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},We={...P,addedSessions:{[U]:[Ie]}},gi={reminderUpdates:[{id:"streak-example",type:"streak",created:U,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:P.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},ce={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:U,sessionId:Ss.sessionId,paused:!1,loading:!1},zn=e=>({...ce,completed:e,finished:!0,paused:!0}),_i={title:"Сценарии/Мини-приложение",component:Ba,decorators:[kr],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:U,persist:!1,insets:{top:47,bottom:34}}},M=e=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+e+")"}}}),lt={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:M("225-46")},ct={name:"1.2 · Главная до настройки",args:{initialState:{}}},dt={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},ze={name:"1.4 · Сегодня и завтра",args:{initialState:P},parameters:M("229-362")},mt={name:"1.8 · План готов",args:{initialState:yi},parameters:M("230-5867")},pt={name:"1.9 · Месяц",args:{initialState:P,initialScreen:"month"}},ht={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},ft={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:P},parameters:M("230-7038")},Ke={name:"2.1 · Комплекс",args:{initialState:P,initialScreen:"complex",initialView:Ss},parameters:M("849-15315")},yt={name:"2.11 · Комплекс · прокрутка до упражнений",args:Ke.args,parameters:M("849-15430"),play:({canvasElement:e})=>{const n=e.querySelector(".wk-complex__scroll");n&&(n.scrollTop=n.scrollHeight)}},Ue={name:"2.2 · Упражнение на повторы",args:{initialState:P,initialScreen:"player",initialRun:ce}},gt={name:"2.3 · Отдых между упражнениями",args:{initialState:P,initialScreen:"player",initialRun:{...ce,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},xt={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:P,initialRun:{...ce,step:1,elapsed:151,completed:["1689"]}},parameters:M("858-15747")},St={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:P,initialRun:{...ce,step:2,elapsed:340,completed:["1689","3132"]}},parameters:M("858-15810")},kt={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:P,initialRun:{...ce,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:M("858-15874")},vt={name:"2.7 · Упражнение на время",args:{initialState:P,initialScreen:"player",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},wt={name:"2.18 · Пауза",args:{initialState:P,initialScreen:"player",initialSheet:"pause",initialRun:{...ce,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},jt={name:"2.13 · Тренировка загружается",args:{initialState:P,initialScreen:"player",initialRun:ce,mediaState:"loading"}},Et={name:"2.12 · Тренировка не загрузилась",args:{initialState:P,initialScreen:"player",initialRun:ce,mediaState:"error"}},Dt={name:"2.8 · Результат и оценка",args:{initialState:xs,initialScreen:"result",initialRun:zn(["1689","3132","0659","1373","1407"])}},bt={name:"2.9 · Занятие выполнено",args:{initialState:xs}},Ct={name:"2.14 · Занятие без выполнения",args:{initialState:{...P,history:[{day:U,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:zn([])}},Bt={name:"2.15 · Частично выполнено",args:{initialState:{...P,history:[{day:U,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:zn(["1689","3132"])}},Ft={name:"3.2 · Свободный день",args:{initialState:P,initialScreen:"month",initialSelected:"2026-12-07"},parameters:M("846-14190")},Nt={name:"3.13 · Выбран свободный день",args:{initialState:P,initialSelected:"2026-12-05"}},Rt={name:"3.11 · Следующая неделя",args:{initialState:P,initialSelected:"2026-12-10"}},_t={name:"4.1 · Управление занятием",args:{initialState:P,initialSheet:"manage"}},$e={name:"4.2 · Перенос занятия",args:{initialState:P,initialSheet:"move"}},Pt={name:"6.3 · Техника упражнения",args:{initialState:P,initialScreen:"complex",initialView:Ss,initialSheet:"technique:1689"},parameters:{...M("230-7284"),hideStatus:!0}},At={name:"Безопасные отступы VK",args:{initialState:P,insets:{top:44,bottom:34}}},Mt={name:"Широкое окно",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:"100vh"},children:t.jsx(e,{})})],args:{initialState:P,wide:!0,insets:{top:0,bottom:0}}},Xe={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:P},parameters:M("230-9759")},Tt={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:gs}},Lt={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},It={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Wt={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:gs}},Ot={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Yt={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},Vt={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},qt={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:gs}},Je={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:gi},parameters:M("230-5320")},Ht={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:P},parameters:M("230-5373")},zt={name:"8.3 · Напоминания о плане и разовых выключены",args:{initialScreen:"reminders",initialState:{...We,reminderMode:"off"}}},Kt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},Ut={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:P}},$t={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...P,moved:{[U]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:U,to:"2026-12-06",created:U}]}}},Xt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...P,cancelled:[U],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:U,to:null,created:U}]}}},Jt={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...P,history:[{day:U,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},Gt={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{height:560,maxWidth:360},children:t.jsx(e,{})})],args:{...Ue.args,insets:{top:0,bottom:16}}},Qt={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:P,initialSheet:"add"},parameters:M("997-17653")},Zt={name:"1.19 · Два занятия сегодня",args:{initialState:We},parameters:M("998-17994")},en={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:We,initialScreen:"month"},parameters:M("1003-18848")},tn={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...We,history:xs.history},initialScreen:"result",initialRun:zn(["1689","3132","0659","1373","1407"])},parameters:M("998-18257")},nn={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:P,initialSelected:"2026-12-05",initialSheet:"add"},parameters:M("997-17799")},sn={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...P,addedSessions:{"2026-12-05":[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:M("998-18362")},an={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...P,addedSessions:{"2026-12-10":[Ie]}}},parameters:M("998-18534")},rn={name:"4.6 · Перенос на день с другим занятием",args:$e.args,parameters:M("229-1867"),play:async({canvas:e,userEvent:n})=>{const s=await e.findByRole("button",{name:"Пт 4 1 занятие"});await n.click(s),s.blur()}},un={name:"4.8 · Подтверждение отмены занятия",args:{...ze.args,initialSheet:"confirm-cancel"},parameters:M("229-2669")},je={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:P},parameters:M("230-8721")},on={name:"6.15 · Подборки · до 10 минут",args:{...je.args,initialFilter:10},parameters:M("230-9515")},ln={name:"6.16 · Подборки · баланс",args:{...je.args,initialFilter:"balance"},parameters:M("230-9611")},cn={name:"6.18 · Сортировка подборок",args:{...je.args,initialSheet:"sort"},parameters:M("996-17708")},dn={name:"8.5 · Все уведомления прочитаны",args:Je.args,parameters:M("1002-18873"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Прочитать все"})),await e.findByText("Все уведомления прочитаны")}},mn={name:"9.10 · Расписание из профиля",args:{...Xe.args,initialSheet:"schedule"},parameters:M("999-18599")},pn={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:M("230-8213")},hn={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[U]:[{...Ie,key:"body-20",reminder:"09:00"}]}}},parameters:M("230-8361")},fn={name:"4.9 · Занятие отменено",args:{initialState:{...P,cancelled:[U],fresh:!1}},parameters:M("230-45")},yn={name:"6.17 · Как выбрать комплекс",args:{...je.args,initialSheet:"collection-help"},parameters:M("230-9707")},gn={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...P,saved:["body-20","balance-10"]}},parameters:M("230-5182")},xn={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:M("230-5287")},Sn={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...P,saved:["body-20"]}},parameters:M("230-5251"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await e.findByText("Пока ничего не сохранено")}},Ln={parameters:{phone:!1},decorators:[e=>t.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:t.jsx(e,{})})]},_a="2026-12-08",xi={day:_a,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},Pa={today:_a,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[xi]}},kn={name:"2.17 · Месяц · продолжить или добавить",args:Pa,parameters:M("859-16672")},vn={...Ln,name:"2.17 · Месяц · частичное занятие на компактном экране",args:Pa},ks={...We,addedSessions:{[U]:[Ie,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},wn={name:"1.20 · Три занятия · статистика над списком",args:{initialState:ks},parameters:M("1040-78")},jn={...Ln,name:"1.20 · Три занятия · прокрутка под календарём",args:{initialScreen:"month",initialState:ks,insets:{top:42,bottom:34}}},En={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Составить расписание"})),await n.click(await e.findByRole("button",{name:"Сохранить расписание"})),await e.findByRole("heading",{name:"План готов"}),await n.click(await e.findByRole("button",{name:"Добавить ещё занятие"})),await e.findByRole("dialog",{name:"Ещё одно занятие"})}},Aa={...ks,history:[{day:U,key:"body-10",sessionId:"extra-short",completed:2,total:3}]},Dn={name:"1.19.1 · Главное действие и вторичное продолжение",args:{initialState:Aa},parameters:M("1040-78"),play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку",exact:!0}),n.querySelectorAll(".wk-section--sessions .wk-button--primary").length!==1)throw new Error("На главной должно быть одно главное действие");if(!n.querySelector(".wk-resume-panel .wk-button--secondary"))throw new Error("Продолжение должно быть вторичным")}},bn={...Ln,name:"1.20 · Несколько занятий · действия иконками",args:{initialScreen:"month",initialState:Aa,insets:{top:42,bottom:34}},parameters:{...Ln.parameters,...M("1053-19243")},play:async({canvas:e,canvasElement:n})=>{if(await e.findByRole("button",{name:"Начать тренировку: Подвижность и баланс",exact:!0}),await e.findByRole("button",{name:"Продолжить тренировку: Занятие на всё тело",exact:!0}),n.querySelector(".wk-day-dock .wk-button--primary"))throw new Error("В доке с несколькими занятиями используются иконки")}},Cn={name:"6.8 · Предупреждение перед стартом с главной",args:{initialState:{...P,limits:"Без прыжков"}},parameters:M("1057-20355"),play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"Начать тренировку",exact:!0})),await e.findByRole("dialog",{name:"Учтите ограничения"})}},Bn={name:"1.3 · Недельный план · дата уже заполнена",args:{initialSheet:"schedule",initialState:{...P,addedSessions:{"2026-12-05":[Ie,{id:"extra-body",key:"body-20"},{id:"extra-short",key:"body-10"}]}}},play:async({canvas:e,userEvent:n})=>{await n.click(await e.findByRole("button",{name:"суббота",exact:!0})),await e.findByText(/Уже есть 3 занятия 5 декабря/)}},Fn={name:"4.9 · Отменённое занятие в занятом дне",args:{initialScreen:"month",initialState:{...We,cancelledSessions:{[U]:[{sessionId:"extra-short",key:"body-10",oneOff:!0}]}}},parameters:M("1057-19767"),play:async({canvas:e})=>{await e.findByRole("button",{name:"Вернуть занятие: Занятие на всё тело"})}},Pi=["Welcome","FirstVisit","Schedule","Today","PlanReady","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule","WorkoutActionPriority","MonthWorkoutIcons","LimitsBeforeStart","ScheduleCapacityConflict","RestoreInBusyDay"];lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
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
}`,...dt.parameters?.docs?.source}}};ze.parameters={...ze.parameters,docs:{...ze.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...ze.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '1.8 · План готов',
  args: {
    initialState: fresh
  },
  parameters: layout('230-5867')
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...pt.parameters?.docs?.source}}};ht.parameters={...ht.parameters,docs:{...ht.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...ht.parameters?.docs?.source}}};ft.parameters={...ft.parameters,docs:{...ft.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...ft.parameters?.docs?.source}}};Ke.parameters={...Ke.parameters,docs:{...Ke.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...Ke.parameters?.docs?.source}}};yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...yt.parameters?.docs?.source}}};Ue.parameters={...Ue.parameters,docs:{...Ue.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Ue.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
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
}`,...gt.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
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
}`,...xt.parameters?.docs?.source}}};St.parameters={...St.parameters,docs:{...St.parameters?.docs,source:{originalSource:`{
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
}`,...St.parameters?.docs?.source}}};kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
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
}`,...kt.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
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
}`,...vt.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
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
}`,...wt.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...jt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...Et.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...Dt.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...bt.parameters?.docs?.source}}};Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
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
}`,...Ct.parameters?.docs?.source}}};Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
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
}`,...Bt.parameters?.docs?.source}}};Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...Ft.parameters?.docs?.source}}};Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...Nt.parameters?.docs?.source}}};Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...Rt.parameters?.docs?.source}}};_t.parameters={..._t.parameters,docs:{..._t.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,..._t.parameters?.docs?.source}}};$e.parameters={...$e.parameters,docs:{...$e.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...$e.parameters?.docs?.source}}};Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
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
}`,...Pt.parameters?.docs?.source}}};At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...At.parameters?.docs?.source}}};Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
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
}`,...Mt.parameters?.docs?.source}}};Xe.parameters={...Xe.parameters,docs:{...Xe.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...Xe.parameters?.docs?.source}}};Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...Tt.parameters?.docs?.source}}};Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...Lt.parameters?.docs?.source}}};It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...It.parameters?.docs?.source}}};Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...Wt.parameters?.docs?.source}}};Ot.parameters={...Ot.parameters,docs:{...Ot.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Ot.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Yt.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...Vt.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...qt.parameters?.docs?.source}}};Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...Je.parameters?.docs?.source}}};Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  },
  parameters: layout('230-5373')
}`,...Ht.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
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
}`,...Kt.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...Ut.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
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
}`,...$t.parameters?.docs?.source}}};Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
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
}`,...Jt.parameters?.docs?.source}}};Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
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
}`,...Gt.parameters?.docs?.source}}};Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...Qt.parameters?.docs?.source}}};Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...Zt.parameters?.docs?.source}}};en.parameters={...en.parameters,docs:{...en.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...en.parameters?.docs?.source}}};tn.parameters={...tn.parameters,docs:{...tn.parameters?.docs,source:{originalSource:`{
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
}`,...tn.parameters?.docs?.source}}};nn.parameters={...nn.parameters,docs:{...nn.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...nn.parameters?.docs?.source}}};sn.parameters={...sn.parameters,docs:{...sn.parameters?.docs,source:{originalSource:`{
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
}`,...sn.parameters?.docs?.source}}};an.parameters={...an.parameters,docs:{...an.parameters?.docs,source:{originalSource:`{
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
}`,...an.parameters?.docs?.source}}};rn.parameters={...rn.parameters,docs:{...rn.parameters?.docs,source:{originalSource:`{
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
}`,...rn.parameters?.docs?.source}}};un.parameters={...un.parameters,docs:{...un.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...un.parameters?.docs?.source}}};je.parameters={...je.parameters,docs:{...je.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: layout('230-8721')
}`,...je.parameters?.docs?.source}}};on.parameters={...on.parameters,docs:{...on.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...on.parameters?.docs?.source}}};ln.parameters={...ln.parameters,docs:{...ln.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...ln.parameters?.docs?.source}}};cn.parameters={...cn.parameters,docs:{...cn.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: layout('996-17708')
}`,...cn.parameters?.docs?.source}}};dn.parameters={...dn.parameters,docs:{...dn.parameters?.docs,source:{originalSource:`{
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
}`,...dn.parameters?.docs?.source}}};mn.parameters={...mn.parameters,docs:{...mn.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: {
    ...Profile.args,
    initialSheet: 'schedule'
  },
  parameters: layout('999-18599')
}`,...mn.parameters?.docs?.source}}};pn.parameters={...pn.parameters,docs:{...pn.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Первое разовое занятие',
  args: {
    initialState: {},
    initialSheet: 'add'
  },
  parameters: layout('230-8213')
}`,...pn.parameters?.docs?.source}}};hn.parameters={...hn.parameters,docs:{...hn.parameters?.docs,source:{originalSource:`{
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
}`,...hn.parameters?.docs?.source}}};fn.parameters={...fn.parameters,docs:{...fn.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today],
      fresh: false
    }
  },
  parameters: layout('230-45')
}`,...fn.parameters?.docs?.source}}};yn.parameters={...yn.parameters,docs:{...yn.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: layout('230-9707')
}`,...yn.parameters?.docs?.source}}};gn.parameters={...gn.parameters,docs:{...gn.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...gn.parameters?.docs?.source}}};xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...xn.parameters?.docs?.source}}};Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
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
}`,...Sn.parameters?.docs?.source}}};kn.parameters={...kn.parameters,docs:{...kn.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...kn.parameters?.docs?.source}}};vn.parameters={...vn.parameters,docs:{...vn.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...vn.parameters?.docs?.source}}};wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...wn.parameters?.docs?.source}}};jn.parameters={...jn.parameters,docs:{...jn.parameters?.docs,source:{originalSource:`{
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
}`,...jn.parameters?.docs?.source}}};En.parameters={...En.parameters,docs:{...En.parameters?.docs,source:{originalSource:`{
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
}`,...En.parameters?.docs?.source}}};Dn.parameters={...Dn.parameters,docs:{...Dn.parameters?.docs,source:{originalSource:`{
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
}`,...Dn.parameters?.docs?.source}}};bn.parameters={...bn.parameters,docs:{...bn.parameters?.docs,source:{originalSource:`{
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
}`,...bn.parameters?.docs?.source}}};Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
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
}`,...Cn.parameters?.docs?.source}}};Bn.parameters={...Bn.parameters,docs:{...Bn.parameters?.docs,source:{originalSource:`{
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
}`,...Bn.parameters?.docs?.source}}};Fn.parameters={...Fn.parameters,docs:{...Fn.parameters?.docs,source:{originalSource:`{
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
}`,...Fn.parameters?.docs?.source}}};export{En as AddAfterSchedule,nn as AddFuture,Qt as AddToday,sn as AddedFuture,kt as CalfRaises,un as CancelWorkout,fn as CancelledDay,Ke as Complex,yt as ComplexExercises,an as DoubleMissed,en as DoubleMonth,Zt as DoubleToday,Gt as ExerciseElastic,je as Explore,ln as ExploreBalance,yn as ExploreHelp,on as ExploreShort,cn as ExploreSort,pn as FirstOneOff,hn as FirstOneOffAdded,ct as FirstVisit,Nt as FreeDay,Cn as LimitsBeforeStart,It as LimitsEdit,Lt as LimitsEmpty,Ot as LimitsNone,Wt as LimitsSaved,_t as Manage,Vt as MeasurementsEdit,Yt as MeasurementsEmpty,qt as MeasurementsSaved,pt as Month,kn as MonthPartial,vn as MonthPartialCompact,bn as MonthWorkoutIcons,$e as Move,rn as MoveOccupied,Rt as NextWeek,Ct as None,Bt as Partial,wt as Pause,ht as Pick,mt as PlanReady,Ue as Player,Et as PlayerError,jt as PlayerLoading,Xe as Profile,Tt as ProfileSaved,mn as ProfileSchedule,Xt as ReminderCancelled,Ut as ReminderMode,$t as ReminderMoved,Ht as ReminderSettings,Je as Reminders,Kt as RemindersEmpty,zt as RemindersOff,dn as RemindersRead,gt as Rest,Ft as RestDay,Fn as RestoreInBusyDay,Dt as Result,tn as ResultNext,gn as Saved,xn as SavedEmpty,Sn as SavedRemoved,dt as Schedule,Bn as ScheduleCapacityConflict,ft as SchedulePicker,xt as Squat,Pt as Technique,vt as Timer,ze as Today,bt as TodayDone,Jt as TodayPartial,jn as TripleMonthCompact,wn as TripleToday,At as VkInsets,St as WallPushUp,lt as Welcome,Mt as Wide,Dn as WorkoutActionPriority,Pi as __namedExportsOrder,_i as default};
