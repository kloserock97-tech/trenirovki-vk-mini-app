import{j as e}from"./jsx-runtime-u17CrQMm.js";import{r as w}from"./iframe-MxSc0Os1.js";import{M as fn,r as Xa,g as Wn,n as Vn,o as Yn,v as Ja,i as Ga,q as Hn,w as Ys,x as ze,y as yn,z as Qa,A as qn,C as Un,D as Za,E as gn,j as er,f as Hs,F as Kn,G as Ee,u as tr,e as ke,m as G,h as z,s as ue,B as U,I as ve,b as sr,H as xn}from"./Button-C9236ySG.js";/* empty css            */import{I as ks,p as nr}from"./Icon-CmDfNKNi.js";import{W as ar,d as rr,M as ir,c as or,C as ur,a as lr}from"./Calendar-DcCVzsJB.js";import{c as R,n as de,a as kn,u as me,o as qs,s as ee,q as Sn,p as cr,v as ae,x as Ws,y as vn,C as zn,L as Be,i as dr,g as mr,N as $n,E as pr,R as Xn,b as hr,z as fr,w as Ss,d as Js,A as yr,D as Jn,f as gr,W as xr,e as kr,P as Sr,t as vr,k as wr,S as Gn}from"./Cards-Rr97IFwU.js";import{g as ps,e as wn,P as jr,N as Er,f as br,T as jn,c as Dr,b as Cr,d as Br,R as Fr,F as Nr}from"./Feedback-Be6fE-e7.js";import{b as _r,c as Rr,d as Pr,M as Mr,e as Ar,L as Tr,f as Lr,g as Ir,S as pe,w as En,h as Gs,R as Or,i as hs}from"./Account-pt2XlGO7.js";import{g as Wr,h as Vr,i as Vs,S as he,c as we,E as le,C as Us,W as Yr,a as Hr,b as We,O as Qn,e as qr,D as bn,A as Dn,j as Ur}from"./Sheet-C0PSh0XH.js";import{A as oe}from"./index-C5Lcx-Op.js";import{p as V,s as vs,a as Ne,f as Zn,c as Kr}from"./data-QfM9WYtp.js";import"./preload-helper-PPVm8Dsz.js";function zr({children:t,...s}){const n=w.useContext(fn);s={...n,...s},s.transition=Xa(s.transition,n.transition),s.isStatic=Wn(()=>s.isStatic);const a=w.useMemo(()=>s,[JSON.stringify(s.transition),s.transformPagePoint,s.reducedMotion,s.skipAnimations,s.isValidProp]);return e.jsx(fn.Provider,{value:a,children:t})}const $r=50,Cn=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),Bn=()=>({time:0,x:Cn(),y:Cn()}),ws={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},Fn=new WeakMap;function Xr(t,s){const n=t===document.scrollingElement,a=n&&document.body||t;let r=Fn.get(a);r||Fn.set(a,r=getComputedStyle(a));const{writingMode:i,flexDirection:l}=r,c=s==="x"!==/^[vs]/.test(i);return(c?r.direction==="rtl"!=(i==="sideways-lr"):i.endsWith("rl"))!==(!n&&r.display.includes("flex")&&(c!==(l[0]==="c")?l:r.flexWrap).endsWith("reverse"))}function Jr(t,s,n,a){const r=n[s],{length:i,position:l}=ws[s],c=r.current,h=n.time,S=t[`scroll${l}`];r.current=Xr(t,s)?-S||0:S,r.containerLength=t[`client${i}`],r.targetLength=t[`scroll${i}`],r.scrollLength=r.targetLength-r.containerLength,r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=Vn(0,1,Yn(0,r.scrollLength,r.current));const f=a-h;r.velocity=f>$r?0:Ja(r.current-c,f)}function Gr(t,s,n){for(const a in ws)Jr(t,a,s,n);s.time=n}const Ks={start:0,center:.5,end:1};function Nn(t,s,n=0){let a=0;if(t in Ks&&(t=Ks[t]),typeof t=="string"){const r=parseFloat(t);t.endsWith("px")?a=r:t.endsWith("%")?t=r/100:t.endsWith("vw")?a=r/100*document.documentElement.clientWidth:t.endsWith("vh")?a=r/100*document.documentElement.clientHeight:t=r}return typeof t=="number"&&(a=s*t),n+a}const Qr=[0,0];function ds(t,s,n,a){let r=Array.isArray(t)?t:Qr,i=0,l=0;return typeof t=="number"?r=[t,t]:typeof t=="string"&&(t=t.trim(),t.includes(" ")?r=t.split(" "):r=[t,Ks[t]?t:"0"]),i=Nn(r[0],n,a),l=Nn(r[1],s),i-l}const ea={All:[[0,0],[1,1]]};function Zr(t,s){const n=t.length-1;if(n<1)return 0;const a=t[0]>t[n],r=c=>t[a?n-c:c];if(t[0]===t[1]&&s<r(0))return a?1:0;let i=0;for(;i<n-1&&s>=r(i+1);)i++;const l=(i+Yn(r(i),r(i+1),s))/n;return a?1-l:l}function ei(t,{offset:s=ea.All}){for(const n in ws){const a=t[n];a.offset.length=0;for(let r=0;r<s.length;r++)a.offset[r]=ds(s[r],a.containerLength,a.targetLength,a.targetOffset);a.progress=Vn(0,1,Zr(a.offset,a.current))}}function ti(t,s){const n={x:0,y:0};let a=t;for(;a&&a!==s;)if(Ga(a))n.x+=a.offsetLeft,n.y+=a.offsetTop,a=a.offsetParent;else if(a.tagName==="svg"){const r=a.getBoundingClientRect();a=a.parentElement;const i=a.getBoundingClientRect();n.x+=r.left-i.left,n.y+=r.top-i.top}else if(a instanceof SVGGraphicsElement){const{x:r,y:i}=a.getBBox();n.x+=r,n.y+=i;let l=null,c=a.parentNode;for(;!l;)c.tagName==="svg"&&(l=c),c=a.parentNode;a=l}else break;return n}function si(t){return"getBBox"in t&&t.tagName!=="svg"?t.getBBox():{width:t.clientWidth,height:t.clientHeight}}function ni(t,s,n,a={}){const{target:r}=a,i=r||a.offset;return{measure:l=>{if(i){n.time=l.time;for(const c in ws){const h=c,{offset:S}=n[h];Object.assign(n[h],l[h]),n[h].offset=S}if(r&&r!==t){const c=ti(r,t),h=si(r);n.x.targetOffset=c.x,n.y.targetOffset=c.y,n.x.targetLength=h.width,n.y.targetLength=h.height}ei(n,a)}},notify:l=>s(i?n:l)}}const be=new WeakMap,_n=new WeakMap,$e=new WeakMap,Xe=new WeakMap,Rn=t=>t===document.scrollingElement?window:t;function ta(t,{container:s=document.scrollingElement,trackContentSize:n=!1,...a}={}){if(!s)return Hn;let r=$e.get(s);r||(r=new Set,$e.set(s,r));const i=Bn(),l=ni(s,t,i,a);if(r.add(l),!be.has(s)){const h=Bn(),S=()=>{Gr(s,h,Qa.timestamp);for(const d of r)d.measure(h);ze.preUpdate(f)},f=()=>{for(const d of r)d.notify(h)},u=()=>ze.read(S);be.set(s,u);const p=Rn(s);window.addEventListener("resize",u),s!==document.documentElement&&_n.set(s,Ys(s,u)),p.addEventListener("scroll",u),u()}if(n&&!Xe.has(s)){const h=be.get(s),S={width:s.scrollWidth,height:s.scrollHeight},f=()=>{const p=s.scrollWidth,d=s.scrollHeight;(S.width!==p||S.height!==d)&&(h(),S.width=p,S.height=d)},u=ze.read(f,!0);Xe.set(s,u)}const c=be.get(s);return ze.read(c,!1,!0),()=>{yn(c);const h=$e.get(s);if(!h||(h.delete(l),h.size))return;$e.delete(s);const S=be.get(s);be.delete(s),S&&(Rn(s).removeEventListener("scroll",S),_n.get(s)?.(),window.removeEventListener("resize",S));const f=Xe.get(s);f&&(yn(f),Xe.delete(s))}}function ai(t){return typeof window>"u"?!1:t?qn():Un()}const Pn=new Map;function ri({container:t,target:s,axis:n}){let a=Pn.get(t);a||(a=new Map,Pn.set(t,a));const r=s??"self";let i=a.get(r);return i||(i={},a.set(r,i)),i[n]||(i[n]=s?new ViewTimeline({subject:s,axis:n}):new ScrollTimeline({source:t,axis:n}))}const ii=t=>{if(/v/u.test(t))return[];const s=ds(t,0,0,0);return[ds(t,0,1,0)-s,s-ds(t,1,0,0),s]},Mn=([t,s,n])=>!n&&(s===0||s===1)&&`${s?"entry":"exit"}-crossing ${t*100}%`;function sa(t=ea.All){if(t.length!==2)return;const[s,n]=t.map(ii),a=[Mn(s),Mn(n)],r=n[0]-s[0],i=s[1]-n[1];if(a[0]&&a[1]&&(r||i))return{points:a,a:r,b:i,cover:!s[0]&&r===1&&i===1}}function oi(t,s){const{target:n,container:a,axis:r}=s,i=n&&sa(s.offset),l=ai(n)&&(n?!!i:!s.offset),c=new Map,h=new Set;let S,f=!1;const u=(d,b)=>{const[m,j]=i.points;b.effect.updateTiming({direction:f?d==="normal"?"reverse":"alternate-reverse":d}),Object.assign(b,{rangeStart:f?j:m,rangeEnd:f?m:j}),b.play()},p=[t.attachTimeline({get timeline(){return l?ri(s):void 0},onAttach:i&&(d=>{const b=d.effect.getTiming().direction;c.set(d,b),u(b,d)}),observe:d=>(d.pause(),h.add(d),S||(S=ta(b=>{h.forEach(m=>{m.time=m.iterationDuration*b[r].progress})},s)),()=>h.delete(d))})];if(l&&i){const{a:d,b}=i,m=r==="y"?"clientHeight":"clientWidth",j=()=>{f!==(f=d*n[m]+b*a[m]<0)&&c.forEach(u)};j(),d*b<0&&p.push(Ys(j),Ys([n,a],j))}return()=>{p.forEach(d=>d()),S?.()}}function na(t,{axis:s="y",source:n,container:a=document.scrollingElement,...r}={}){if(!a)return Hn;const i={axis:s,container:n||a,...r};if(typeof t=="function"){const l=Za(t);return gn(ta(c=>l(c[s].progress,c),i))}return gn(oi(t,i))}const ui=()=>({scrollX:Ee(0),scrollY:Ee(0),scrollXProgress:Ee(0),scrollYProgress:Ee(0),scrollXLength:Ee(0),scrollYLength:Ee(0)}),Ce=t=>t?!t.current:!1;function An(t,s,n,a){return{factory:r=>{let i;const l=()=>{if(Ce(n)||Ce(a)){Hs.read(l);return}i=na(r,{...s,axis:t,container:n?.current||void 0,target:a?.current||void 0})};return Hs.read(l),()=>{Kn(l),i?.()}},times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function li(t,s){return typeof window>"u"?!1:t?qn()&&!!sa(s):Un()&&!s}function ci({container:t,target:s,...n}={}){const a=Wn(ui);li(s,n.offset)&&(a.scrollXProgress.accelerate=An("x",n,t,s),a.scrollYProgress.accelerate=An("y",n,t,s));const r=w.useRef(null),i=w.useRef(!1),l=w.useCallback(()=>(r.current=na((c,{x:h,y:S})=>{a.scrollX.set(h.current),a.scrollXProgress.set(h.progress),a.scrollXLength.set(h.scrollLength),a.scrollY.set(S.current),a.scrollYProgress.set(S.progress),a.scrollYLength.set(S.scrollLength)},{...n,container:t?.current||void 0,target:s?.current||void 0}),()=>{r.current?.()}),[t,s,JSON.stringify(n.offset)]);return er(()=>{if(i.current=!1,Ce(t)||Ce(s)){i.current=!0;return}else return l()},[l]),w.useEffect(()=>{if(!i.current)return;let c;const h=()=>{const S=Ce(t),f=Ce(s);!S&&!f&&(c=l())};return Hs.read(h),()=>{Kn(h),c?.()}},[l]),a}const di=""+new URL("welcome-C2QbyTVH.png",import.meta.url).href,mi=""+new URL("schedule-body-CbCsVp6C.png",import.meta.url).href,Tn=""+new URL("schedule-balance-TqUWuB0B.png",import.meta.url).href,pi=""+new URL("schedule-short-3IJfRBvl.png",import.meta.url).href,Ln=84,hi=76,fs=150,fi=1100,yi=t=>fs*(1-Math.exp(-t/(fs*1.15)));function aa({progress:t,phase:s}){const n=Vr(),a=s==="refreshing",r=ke(t,h=>Math.max(.02,h)),i=ke(t,h=>h*200-90),l=ke(t,[0,.25,.6],[0,.5,1]),c=ke(t,[0,1],[.55,1]);return e.jsxs("div",{className:"wk-ptr",role:"status",children:[e.jsx(G.span,{className:"wk-ptr__ring","data-phase":s,style:{opacity:a?1:l,scale:a?1:c},children:e.jsx(G.span,{className:"wk-ptr__pop",initial:s==="armed"?{scale:1}:!1,animate:{scale:s==="armed"?[1,1.16,1.04]:1},transition:{duration:.3},children:a?e.jsxs(G.svg,{width:"30",height:"30",viewBox:"0 0 30 30",animate:n?void 0:{rotate:[0,360]},transition:{repeat:1/0,ease:"linear",duration:.85},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",pathLength:"1",strokeDasharray:"0.7 0.3"})]},"spin"):e.jsxs(G.svg,{width:"30",height:"30",viewBox:"0 0 30 30",style:{rotate:i},children:[e.jsx("circle",{cx:"15",cy:"15",r:"12",className:"wk-ptr__track"}),e.jsx(G.circle,{cx:"15",cy:"15",r:"12",className:"wk-ptr__arc",style:{pathLength:r}})]},"pull")},s==="armed"?"armed":"rest")}),e.jsx(oe,{children:a&&e.jsx(G.span,{className:"wk-ptr__label",initial:{opacity:0,y:-4},animate:{opacity:1,y:0},exit:{opacity:0},children:"Обновление"},"label")})]})}function ra({onRefresh:t,className:s="",children:n}){const a=w.useRef(null),r=w.useRef(null),i=tr(0),l=ke(i,[0,Ln],[0,1],{clamp:!0}),[c,h]=w.useState("idle"),S=w.useRef({phase:"idle"}),f=w.useRef(t);return f.current=t,w.useEffect(()=>{const u=a.current,p={active:!1,pulling:!1,x:0,startY:0,lastY:0,position:0,startedAtTop:!1,moved:!1};let d=!0;const b=D=>{S.current.phase!==D&&(S.current.phase=D,h(D))},m=(D,T)=>{p.moved=!1,S.current.phase!=="refreshing"&&Object.assign(p,{active:!0,pulling:!1,x:D,startY:T,lastY:T,startedAtTop:u.scrollTop<=1})},j=(D,T,K)=>{if(!p.active)return;const I=D-p.x,H=T-p.startY,O=T-p.lastY;if(p.lastY=T,!p.pulling){if(Math.abs(I)>5&&Math.abs(I)>Math.abs(H)){p.active=!1;return}if(u.scrollTop>1){p.startedAtTop=!1;return}const Q=i.get();if(!K.cancelable||Math.abs(H)<4||Q<=.5&&(O<=0||H<0))return;i.stop(),p.position=-fs*1.15*Math.log1p(-Q/fs),p.pulling=!0,p.startedAtTop&&(p.position+=H-O)}K.cancelable&&K.preventDefault(),p.moved=!0;const q=Math.max(0,r.current.offsetHeight-u.clientHeight);p.position=Math.max(-q,p.position+O),u.scrollTop=Math.max(0,-p.position);const _=yi(Math.max(0,p.position));i.set(_),_>=Ln?(S.current.phase!=="armed"&&z.press(),b("armed")):b(_>0?"pulling":"idle")},y=async(D=!1)=>{if(p.active&&(p.active=!1,!!p.pulling)){if(p.pulling=!1,D||S.current.phase!=="armed"){b("idle"),i.get()>0&&Vs(i,0,ue);return}b("refreshing"),Vs(i,hi,ue),await Promise.allSettled([Promise.resolve().then(()=>f.current?.()),new Promise(T=>setTimeout(T,fi))]),d&&(b("idle"),Vs(i,0,{...ue,delay:.05}))}},x=()=>y(!0),v=()=>y(),F=D=>{D.touches.length===1?m(D.touches[0].clientX,D.touches[0].clientY):x()},k=D=>{D.touches.length===1&&j(D.touches[0].clientX,D.touches[0].clientY,D)},C=D=>{D.pointerType==="mouse"&&D.button===0&&m(D.clientX,D.clientY)},L=D=>{D.pointerType==="mouse"&&j(D.clientX,D.clientY,D)},E=D=>{D.pointerType==="mouse"&&y()},A=D=>{p.moved&&D.detail!==0&&(D.stopPropagation(),D.preventDefault(),p.moved=!1)};return u.addEventListener("touchstart",F,{passive:!0}),u.addEventListener("touchmove",k,{passive:!1}),u.addEventListener("touchend",v),u.addEventListener("touchcancel",x),u.addEventListener("pointerdown",C),window.addEventListener("pointermove",L),window.addEventListener("pointerup",E),window.addEventListener("blur",x),window.addEventListener("pointercancel",x),u.addEventListener("click",A,!0),()=>{d=!1,i.stop(),window.removeEventListener("blur",x),window.removeEventListener("pointercancel",x),u.removeEventListener("touchstart",F),u.removeEventListener("touchmove",k),u.removeEventListener("touchend",v),u.removeEventListener("touchcancel",x),u.removeEventListener("pointerdown",C),window.removeEventListener("pointermove",L),window.removeEventListener("pointerup",E),u.removeEventListener("click",A,!0)}},[i]),Wr(a,r),e.jsxs("div",{ref:a,className:"wk-ptr-scroll "+s,"data-phase":c,children:[e.jsx(aa,{progress:l,phase:c}),e.jsx(G.div,{ref:r,className:"wk-ptr-content",style:{y:i},children:n})]})}aa.__docgenInfo={description:"Circular progress: fills while pulling, pops when armed, spins while refreshing.",methods:[],displayName:"RefreshIndicator"};ra.__docgenInfo={description:`Pull-to-refresh scroll area. Only the content moves: whatever sits above this area (header, week) stays fixed,
the page background stays put and the indicator is revealed in the gap. Works with touch and with a mouse drag.`,methods:[],displayName:"PullToRefresh",props:{className:{defaultValue:{value:"''",computed:!1},required:!1}}};function ia(t){const s=V[t.key];if(!s||t.completed.length>=s.moves.length)return null;const n=vs(s)[t.step],a=n?.move.seconds,r=t.phase==="work"&&a&&(n.sideIndex>0||t.left!=null&&t.left<a)&&!t.completed.includes(n.move.id);return!t.completed.length&&!r?null:{step:t.step,phase:t.phase,left:t.left,reps:t.reps,elapsed:t.elapsed,completed:t.completed}}function js(t){const s=V[t?.key];if(!s||t.completed>=t.total||!t.checkpoint&&t.completed<=0)return null;const n=t.checkpoint,a=n?.completed??s.moves.slice(0,t.completed).map(c=>c.id),r=vs(s),i=r.findIndex(c=>!a.includes(c.move.id));if(i<0)return null;const l=n?.phase==="work"&&r[n.step]?.move.id===r[i].move.id;return{step:l?n.step:i,left:l?n.left:null,reps:l?n.reps:null,elapsed:n?.elapsed??0,completed:a}}function Qs(t,s,n){return t.findIndex((a,r)=>r>n&&!s.includes(a.move.id))}const zs="wk-state-v1",De={schedule:null,history:[],oneOff:{},cancelled:[],moved:{},addedSessions:{},hiddenSessions:[],scheduleVersions:[],reminderUpdates:[],readReminders:[],focus:"body",minutes:20,saved:[],fresh:!1,welcomed:!1},Se=20,Es=["body-20","balance-15","body-10","balance-10"].map(t=>V[t]),gi={"body-20":mi,"body-10":pi,"balance-15":Tn,"balance-10":Tn},xi={profile:Ir,limits:Lr,"edit-limit":Tr,measurements:Ar,"edit-measurements":Mr,reminders:Pr,"reminder-settings":Rr};function ki(t,s){const[n,a]=w.useState(()=>{if(t)return{...De,...t};if(!s)return De;try{const r=JSON.parse(localStorage.getItem(zs));return r?{...De,welcomed:!0,...r}:De}catch{return De}});return w.useEffect(()=>{if(s)try{localStorage.setItem(zs,JSON.stringify(n))}catch{}},[n,s]),[n,a]}function In(t){const s=t.dose.match(/^(\d+)\s*×\s*(\d+)/);if(s)return{value:Number(s[2]),label:t.label??(s[1]==="1"?"Один подход":s[1]+" подхода")+" · в своём темпе"};const n=t.dose.match(/^(\d+)\s*раз/);return{value:n?Number(n[1]):0,label:t.label??"В своём темпе"}}const Si=t=>t.length?t.slice().sort().map(s=>Ss[s]).join(", "):"Дни не выбраны",oa=t=>{const s=t.slice().sort().map(n=>Js[n]);return s.length>1?s.slice(0,-1).join(", ")+" и "+s.at(-1):s[0]??""},$=t=>t.getDate()+" "+vr[t.getMonth()],se=t=>Ss[me(t)]+", "+$(t),vi=t=>t+" "+Ne(t,"тренировка","тренировки","тренировок")+" в неделю";function wi(t,s){const n=Math.round((R(de(t))-R(de(s)))/864e5);return n===0?"Сегодня":n===1?"Завтра":n===-1?"Вчера":null}const Zs=(t,s)=>{const n=wi(t,s);return n?n+" · "+wr[me(t)]+", "+$(t):se(t)},ms=(t,s)=>Math.round((Sn(t)-Sn(s))/(7*864e5));function ua({today:t,initialState:s,initialScreen:n="home",initialSheet:a=null,initialRun:r,initialSelected:i=null,persist:l=!0,wide:c=!1,insets:h,mediaState:S,initialView:f=null,initialFilter:u=null,showWelcome:p=!1}){const[d,b]=w.useState(()=>new Date);w.useEffect(()=>{if(t)return;const o=()=>b(B=>{const P=new Date;return de(P)===de(B)?B:P}),g=setInterval(o,6e4);return document.addEventListener("visibilitychange",o),()=>{clearInterval(g),document.removeEventListener("visibilitychange",o)}},[t]);const m=w.useMemo(()=>t?typeof t=="string"?R(t):t:d,[t,d]),j=de(m),y=l&&!s,[x,v]=ki(s,y),F=w.useCallback(async()=>{if(y)try{const o=JSON.parse(localStorage.getItem(zs));o&&v({...De,...o})}catch{}b(new Date)},[y,v]),[k,C]=w.useState(()=>n==="welcome"||p&&!x.welcomed?["welcome"]:n==="saved"?["home","explore","saved"]:n==="home"||n==="month"?["home"]:["home",n]),[L,E]=w.useState(0),A=k.at(-1),D=xi[A],[T,K]=w.useState(n==="month"),[I,H]=i?.split("-").map(Number)??[m.getFullYear(),m.getMonth()+1],[O,q]=w.useState(a),[_,Q]=w.useState(null),[ie,fe]=w.useState(()=>i??(n==="month"?j:null)),[ye,_e]=w.useState(()=>i?ms(R(i),m):0),[Cs,Re]=w.useState(0),[ne,je]=w.useState(()=>(I-m.getFullYear())*12+H-1-m.getMonth()),[W,Z]=w.useState(0),[Bs,Fs]=w.useState(null),[Ns,Pe]=w.useState(null);w.useEffect(()=>{if(!Ns)return;const o=setTimeout(()=>Pe(null),5e3);return()=>clearTimeout(o)},[Ns]);const[ya,_s]=w.useState(null),[ga,xa]=w.useState(u),[ka,Sa]=w.useState("short"),[va,rn]=w.useState(f),[Ue,Rs]=w.useState(()=>r?{step:0,phase:"work",elapsed:0,completed:[],paused:!1,loading:!1,...r}:null),Ps=w.useRef(null),wa=w.useRef(null),Ms=w.useCallback(o=>{E(1),C(g=>[...g,o])},[]),ja=w.useCallback(()=>{E(-1),C(o=>o.length>1?o.slice(0,-1):o)},[]),Ea=w.useCallback(()=>{E(-1),C(["home"])},[]),ge=w.useCallback((o,g,B)=>Q({id:Date.now(),text:o,action:g,tone:B}),[]);w.useEffect(()=>{if(!_)return;const o=setTimeout(()=>Q(null),_.action?4200:2600);return()=>clearTimeout(o)},[_]);const on=o=>fe(o===j?null:o),un=V[x.focus+"-"+x.minutes]??V["body-20"],ba=kn(x,m,ye),ln=kn(x,m,0),Da=ln[me(m)].sessions,Ca=Array.from({length:14},(o,g)=>qs(m,g+1)).flatMap(o=>ee(x,o,m)).find(o=>o.status==="planned"),cn=ln.flatMap(o=>o.sessions),Ba=cn.length,Fa=cn.filter(o=>o.status==="done").length,dn={};for(const o of["top","bottom"])Number.isFinite(h?.[o])&&(dn["--wk-safe-"+o]=h[o]+"px");function Na(o,g,B,P){rn({key:o,day:g,sessionId:B,forSchedule:P}),q(null),K(!1),Ms("complex")}function _a(o){Ps.current={...Ps.current,planKey:o},E(-1),C(g=>g.slice(0,-2)),q("schedule")}function mn(o=un.key,g=j,B=null,P){const Y=g&&g<=j?g:j,xe=g===Y&&P?P:ee(x,R(Y),m).find(te=>te.key===o&&te.status!=="done")?.id??crypto.randomUUID();Rs({key:o,step:0,phase:"work",left:null,reps:null,elapsed:0,completed:[],day:Y,sessionId:xe,paused:!1,loading:!0,...B}),v(te=>({...te,fresh:!1})),q(null),K(!1),Ms("player")}function Ra(o){const g=js(o);g&&mn(o.key,o.day,g,o.sessionId)}function Pa(o,g,B){rn({key:o,day:g,sessionId:B}),E(-1),C(P=>P.at(-2)==="complex"?P.slice(0,-1):[...P.slice(0,-1),"complex"])}function Ma(o){const g=V[o.key];v(B=>{const P=ee(B,R(o.day),m).find(te=>te.id===o.sessionId)?.entry,Y=B.history.filter(te=>te!==P),xe={day:o.day,key:o.key,sessionId:o.sessionId,completed:o.completed.length,total:g.moves.length,checkpoint:ia(o)};return{...B,fresh:!1,history:[xe,...Y]}}),Rs({...o,finished:!0,paused:!0}),q(null),E(1),C(["home","result"])}function Aa(){Pe(null),ie||fe(j),Z(0),je(ie?(R(ie).getFullYear()-m.getFullYear())*12+R(ie).getMonth()-m.getMonth():0),K(!0)}function Ta(){K(!1),Fs(null),Pe(null);const o=ie===j?null:ie;fe(o);const g=o?ms(R(o),m):0;Re(Math.sign(g-ye)),_e(g)}function La(o,g=null){const B=R(o);E(0),C(["home"]),fe(o),Pe(g?{day:o,from:g.from}:null),Z(0),je((B.getFullYear()-m.getFullYear())*12+B.getMonth()-m.getMonth()),K(!0)}function As(o){const g=ms(R(o),m);Re(Math.sign(g-ye)),_e(g),on(o)}function Ts(o,g){return ee(x,R(o),m).filter(B=>(g?g.includes(B.id):B.status==="planned"||B.status==="missed")&&B.status!=="done")}function Ia(o,g="manage"){_s({day:o.day,ids:[o.id]}),q(g)}function pn(o,g){v(B=>({...B,addedSessions:o.addedSessions,hiddenSessions:o.hiddenSessions,reminderUpdates:o.reminderUpdates,history:[...B.history.filter(P=>!g.some(Y=>Y.entry&&(P===Y.entry||P.sessionId===Y.id))),...g.flatMap(P=>P.entry?[P.entry]:[])]}))}function Oa(o,g){const B=x,P=Ts(o,g?[g]:null)[0];P&&(v(Y=>En(vn(Y,P),"cancelled",o,null,j,P)),q(null),z.warning(),ge("Занятие "+$(R(o))+" отменено",{label:"Вернуть",run:()=>pn(B,[P])}))}function Wa(o){v(g=>{if(ee(g,R(o),m).length>=ae)return g;const B=He(g,o);if(!B)return g;const P={...g,cancelled:g.cancelled.filter(Y=>Y!==o),hiddenSessions:g.hiddenSessions.filter(Y=>Y!==B.sessionId),reminderUpdates:g.reminderUpdates.filter(Y=>Y.id!==B.id),fresh:!1};if(!ee(P,R(o),m).some(Y=>Y.id===B.sessionId)){const{sessionId:Y,key:xe,oneOff:te,reminder:Ke,movedFrom:Ls}=B;return Ws(P,o,{id:Y,key:xe,oneOff:te,reminder:Ke,movedFrom:Ls})}return P}),z.success(),ge("Занятие возвращено",void 0,"success")}function Va(o,g){const B=x,P=Ts(o.day,o.ids);if(!P.length||g<j||g===o.day||ee(x,R(g),m).length+P.length>ae)return!1;if(v(Y=>P.reduce((xe,te)=>{const{id:Ke,key:Ls,oneOff:za,reminder:$a,entry:Is}=te,Os=Ws(vn(xe,te),g,{id:Ke,key:Ls,oneOff:za,reminder:$a,movedFrom:o.day});return(Is?.completed||Is?.checkpoint)&&(Os.history=[{...Is,day:g,sessionId:Ke},...Os.history]),En(Os,"moved",o.day,g,j,te)},Y)),q(null),Fs(null),As(g),T){const Y=R(g);je((Y.getFullYear()-m.getFullYear())*12+Y.getMonth()-m.getMonth())}return z.success(),ge("Перенесли на "+se(R(g)).toLowerCase(),{label:"Вернуть",run:()=>pn(B,P)}),!0}function Ya(o){o<j||ee(x,R(o),m).length>=ae||(_s({day:o}),q("add"))}function Ha(o,g,B){const P="one-off:"+crypto.randomUUID();v(Y=>ee(Y,R(o),m).length<ae?Ws({...Y,fresh:!1},o,{id:P,key:g,oneOff:!0,reminder:B}):Y),q(null),As(o),z.success(),ge("Занятие добавлено на "+$(R(o)))}function qa(o){const g=x.saved.includes(o);v(B=>({...B,saved:g?B.saved.filter(P=>P!==o):[...B.saved,o]})),ge(g?"Комплекс убран":"Комплекс сохранён",g?{label:"Вернуть",run:()=>v(B=>({...B,saved:B.saved.includes(o)?B.saved:[...B.saved,o]}))}:void 0,"success")}const hn=_r(x,m);function Ua(o){v(g=>g.readReminders.includes(o)?g:{...g,readReminders:[...g.readReminders.slice(-59),o]})}function Ka(){v(o=>({...o,readReminders:[...new Set([...o.readReminders,...hn.map(g=>g.id)])].slice(-100)})),ge("Все уведомления прочитаны",void 0,"success")}const J={state:x,setState:v,today:m,todayKey:j,plan:un,week:ba,todaysSessions:Da,upcoming:Ca,weekPlanned:Ba,weekDone:Fa,go:Ms,back:ja,home:Ea,sheet:O,setSheet:q,notify:ge,selected:ie,setSelected:on,weekOffset:ye,setWeekOffset:_e,weekDir:Cs,setWeekDir:Re,monthOffset:ne,setMonthOffset:je,monthDir:W,setMonthDir:Z,moving:Bs,setMoving:Fs,target:ya,setTarget:_s,view:va,run:Ue,setRun:Rs,startRun:mn,resumeRun:Ra,finishRun:Ma,openComplex:Na,chooseScheduleComplex:_a,returnToComplex:Pa,openMonth:Aa,closeMonth:Ta,manageSession:Ia,selectSessions:Ts,cancelSession:Oa,restoreCancelled:Wa,moveSessions:Va,openAdd:Ya,commitExtra:Ha,toggleSaved:qa,showWeekDay:As,exploreFilter:ga,setExploreFilter:xa,sort:ka,setSort:Sa,mediaState:S,screen:A,expanded:T,draft:Ps,pickerDraft:wa,dir:L,refresh:F,reminders:hn,readReminder:Ua,readAllReminders:Ka,showCalendarDay:La,movedHint:Ns,setMovedHint:Pe};return e.jsx(zr,{reducedMotion:"user",children:e.jsx("div",{className:"wk-root wk-app","data-wide":c||void 0,style:dn,children:e.jsxs("div",{className:"wk-app__frame",children:[e.jsxs(oe,{initial:!1,custom:L,children:[A==="home"&&e.jsx(Di,{app:J},"home"),A==="welcome"&&e.jsx(ji,{app:J},"welcome"),A==="explore"&&e.jsx(Li,{app:J},"explore"),A==="saved"&&e.jsx(Ii,{app:J},"saved"),A==="schedule-picker"&&e.jsx(Hi,{app:J},"schedule-picker"),A==="complex"&&e.jsx(_i,{app:J},"complex"),A==="player"&&Ue&&e.jsx(Ri,{app:J},"player"),A==="result"&&Ue&&e.jsx(Ai,{app:J},"result"),D&&e.jsx(D,{app:J},A)]}),e.jsx(oe,{children:T&&A==="home"&&e.jsx(Ni,{app:J},"month")}),e.jsxs(oe,{children:[(O==="schedule"||O==="reminder-mode")&&e.jsx(Ti,{app:J},"schedule"),O==="pick"&&e.jsx(Yi,{app:J},"pick"),(O==="manage"||O==="move")&&e.jsx(qi,{app:J},"manage"),O==="confirm-cancel"&&e.jsx(Ui,{app:J},"confirm-cancel"),(O==="add"||O==="add-reminder"||O==="add-plan")&&e.jsx(Vi,{app:J},"add"),O==="sort"&&e.jsx(Oi,{app:J},"sort"),O==="collection-help"&&e.jsx(he,{title:"Как выбрать комплекс",onClose:()=>q(null),footer:e.jsx(we,{primary:"Понятно",onPrimary:()=>q(null)}),children:e.jsxs("div",{children:[e.jsxs("p",{children:["10 минут — 3 упражнения.",e.jsx("br",{}),"15–20 минут — 4–5 упражнений."]}),e.jsx("p",{children:"Перед началом можно посмотреть технику."})]})},"collection-help"),O==="pause"&&Ue&&e.jsx(Ki,{app:J},"pause"),O?.startsWith?.("technique:")&&e.jsx(zi,{app:J,id:O.split(":")[1]},O)]}),e.jsx(oe,{children:_&&e.jsx(Ei,{toast:_,onClose:()=>Q(null)},_.id)})]})})})}function ji({app:t}){const s=()=>{t.setState(n=>({...n,welcomed:!0})),t.go("home")};return e.jsxs(pe,{app:t,className:"wk-screen--welcome",children:[e.jsxs(le,{className:"wk-screen__scroll",contentClassName:"wk-welcome__content",children:[e.jsxs("div",{className:"wk-welcome__intro",children:[e.jsx("h1",{children:"Тренировки дома"}),e.jsx("p",{className:"wk-secondary",children:"Выберите удобные дни недели или начните с разовой тренировки."}),e.jsxs("ul",{className:"wk-welcome__benefits",children:[e.jsx("li",{children:"10–20 минут"}),e.jsx("li",{children:"Без инвентаря"}),e.jsx("li",{children:"Дома"})]})]}),e.jsx("img",{className:"wk-welcome__image",src:di,alt:""})]}),e.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:e.jsx(U,{block:!0,onClick:s,children:"К тренировкам"})})]})}function Ei({toast:t,onClose:s}){return e.jsxs(G.div,{className:"wk-toast","data-tone":t.tone,role:"status",initial:{y:80,opacity:0,scale:.96},animate:{y:0,opacity:1,scale:1},exit:{y:80,opacity:0},transition:ue,drag:"y",dragConstraints:{top:0,bottom:0},dragElastic:{top:.1,bottom:.8},onDragEnd:(n,a)=>{(a.offset.y>30||a.velocity.y>300)&&s()},children:[t.tone==="success"&&e.jsx("span",{className:"wk-toast__check",children:e.jsx(ks,{name:"check",size:14})}),e.jsx("span",{children:t.text}),t.action&&e.jsx("button",{type:"button",onClick:()=>{z.tap(),t.action.run(),s()},children:t.action.label})]})}function bi({app:t}){return e.jsxs("div",{className:"wk-topbar",children:[e.jsxs("span",{className:"wk-topbar__side",children:[e.jsx(ve,{icon:"profile",label:"Профиль",variant:"plain",onClick:()=>t.go("profile")}),e.jsx(ve,{icon:"profile-bell",label:"Уведомления",variant:"plain",onClick:()=>t.go("reminders"),"data-unread":t.reminders.some(s=>s.unread)||void 0})]}),e.jsx("h1",{children:"Тренировки"}),e.jsx("span",{className:"wk-topbar__side"})]})}function Di({app:t}){const{state:s,today:n,todayKey:a,week:r,weekOffset:i,setWeekOffset:l,weekDir:c,setWeekDir:h,selected:S,setSelected:f,openMonth:u}=t,p=!!s.schedule?.days?.length,d=!!He(s,a),b=S??a,m=!!S||i!==0;return e.jsxs(pe,{app:t,className:"wk-screen--home",children:[e.jsxs("div",{className:"wk-home__head",children:[e.jsx(bi,{app:t}),e.jsx(ar,{period:cr(r.map(j=>j.date)),days:r,selected:b,direction:c,expanded:t.expanded,onSelect:j=>f(j.key),onExpand:u,onPage:j=>{h(j),l(y=>y+j)},showToday:m,onToday:()=>{h(-Math.sign(i)),l(0),f(a)}})]}),e.jsx(ra,{className:"wk-home__scroll",onRefresh:t.refresh,children:e.jsx("div",{className:"wk-screen__content",children:e.jsx(oe,{mode:"popLayout",initial:!1,children:e.jsx(G.div,{className:"wk-home__day",initial:{opacity:0,x:c>=0?24:-24},animate:{opacity:1,x:0},exit:{opacity:0,scale:.98},transition:ue,children:b!==a?e.jsx(Fi,{app:t,date:R(b),hasPlan:p}):p||d||t.todaysSessions.length>0?e.jsx(Bi,{app:t}):e.jsx(Ci,{app:t})},b===a?"today":b)})})})]})}function Ci({app:t}){const{go:s,setSheet:n,openAdd:a,todayKey:r}=t;return e.jsxs(e.Fragment,{children:[e.jsx(Sr,{image:Kr.body,title:"Начните с трёх тренировок в неделю",description:"20 минут дома, без инвентаря",onSetup:()=>n("schedule"),onOneOff:()=>a(r)}),e.jsx("div",{className:"wk-card wk-group",children:e.jsx(Be,{icon:"grid",title:"Подборки тренировок",caption:"По времени и типу занятия",onClick:()=>s("explore")})})]})}const Fe=t=>t+" "+Ne(t,"занятие","занятия","занятий"),Ve=(t,s)=>t.startRun(s.key,s.day,null,s.id);function $s(t,s){const n=R(t.day),a=de(s)===t.day,r=V[t.key];return t.status==="done"?"Выполнено · "+(a?"сегодня":se(n).toLowerCase()):t.status==="partial"?"Выполнено "+t.entry.completed+" из "+r.moves.length+" · "+(a?"сегодня":$(n)):t.status==="missed"?"Пропущено · "+se(n).toLowerCase():t.movedFrom?"Перенесено · "+se(n).toLowerCase():a&&t.reminder&&t.reminder!=="off"?"Сегодня · "+(Number(t.reminder.split(":")[0])<12?"утром":"вечером")+", в "+t.reminder:t.oneOff&&!a?se(n)+" · разовое":Zs(n,s)}function Ye({app:t,session:s,tone:n,overline:a,action:r,onClick:i,resume:l=!0}){const c=V[s.key],h=s.entry,S=l&&js(h),f=s.status==="done"?c.minutes+" мин · "+h.completed+" из "+h.total+" упражнений":c.meta;return e.jsxs("div",{className:"wk-session-progress",children:[e.jsx(Gn,{image:c.thumb,overline:a??$s(s,t.today),title:c.title,caption:f,status:s.status,tone:n,action:r,onClick:i??(()=>t.openComplex(s.key,s.day,s.id))}),S&&e.jsx(Xn,{onResume:()=>t.resumeRun({...h,sessionId:s.id})})]})}function en({session:t,onClick:s}){const n=t.status==="missed",a=(n?"Перенести занятие: ":"Управлять занятием: ")+V[t.key].title;return e.jsx(ve,{icon:n?"calendar":"more",label:a,size:44,onClick:s})}function ys({app:t,profileFirst:s=!1}){const{go:n,state:a,openComplex:r}=t,i=a.history.find(l=>l.completed>=l.total);return e.jsxs("div",{className:"wk-card wk-group",children:[e.jsx(Be,{icon:s?"sort":"grid",title:s?"Подобрать другой комплекс":"Подборки тренировок",caption:s?void 0:"По времени и типу занятия",onClick:()=>n("explore")}),i&&!s&&e.jsx(Be,{icon:"refresh",title:"Повторить последнее занятие",caption:V[i.key].title,onClick:()=>r(i.key)}),e.jsx(Be,{icon:"profile",title:"Профиль и настройки",onClick:()=>n("profile")})]})}function He(t,s){return t.reminderUpdates.find(n=>n.type==="cancelled"&&n.from===s&&n.key)??(t.cancelled.includes(s)&&t.schedule?{sessionId:"schedule:"+s,key:t.schedule.key}:null)}function la({app:t,day:s,item:n}){const a=V[n.key],r=R(s);return e.jsxs(Jn,{title:"Расписание",tag:"Отменено",onEdit:()=>t.setSheet("schedule"),editLabel:"Изменить",children:[e.jsx("h3",{className:"wk-title-sm",children:$(r)}),e.jsx(Gn,{image:a.thumb,title:a.title,overline:"Отменено · "+se(r).toLowerCase(),caption:a.meta,tone:"muted",onClick:()=>t.openComplex(a.key)}),e.jsx("p",{className:"wk-secondary-sm",children:"Остальные занятия остаются в расписании."}),s>=t.todayKey&&e.jsx(U,{variant:"secondary",block:!0,onClick:()=>t.restoreCancelled(s),children:"Вернуть занятие"})]})}function gs({app:t}){return t.upcoming?e.jsxs("section",{className:"wk-section",children:[e.jsx("div",{className:"wk-section__head",children:e.jsx("h2",{children:"Ближайшее занятие"})}),e.jsx(Ye,{app:t,session:t.upcoming})]}):null}function Bi({app:t}){const{state:s,today:n,todayKey:a,todaysSessions:r,upcoming:i,weekPlanned:l,weekDone:c,setSheet:h,go:S,openAdd:f,manageSession:u}=t,p=r.find(k=>k.status==="planned"),d=r[0]?.status==="partial"?null:p,b=r.length<ae&&e.jsx(U,{variant:"secondary",size:"medium",block:!0,icon:"plus",onClick:()=>f(a),children:r.length?"Добавить ещё занятие":"Добавить занятие"}),m=!r.length&&He(s,a);if(m)return e.jsxs(e.Fragment,{children:[e.jsx(la,{app:t,day:a,item:m}),b,e.jsx(gs,{app:t}),e.jsx(ys,{app:t,profileFirst:!0})]});const j=p&&V[p.key],y=r.length>1,x=!s.schedule&&p?.oneOff&&!y,v=p??i;if(s.fresh&&s.schedule&&!y){const k=v&&V[v.key];return e.jsxs(e.Fragment,{children:[e.jsx(gr,{days:s.schedule.days,perWeek:vi(s.schedule.days.length),onEdit:()=>h("schedule"),session:k&&{image:k.thumb,overline:$s(v,n),title:k.title,caption:k.meta},onOpen:k?()=>t.openComplex(k.key,v.day,v.id):void 0,reminder:hs(s).id==="off"?"Напоминания выключены":"Напомним "+hs(s).label.toLowerCase(),onStart:p?()=>Ve(t,p):void 0}),b,s.limits!==""&&e.jsx($n,{title:s.limits?"У вас указаны физические ограничения":"Уточните физические ограничения",action:s.limits?"Посмотреть ограничения":"Уточнить ограничения",onAction:()=>S("limits"),children:s.limits?"Сверьте список упражнений с вашими ограничениями перед началом.":"Укажите травмы или движения, которых вам нужно избегать. Сверьте ограничения с упражнениями перед началом."})]})}const F=e.jsx(xr,{done:c,total:l,kind:j?.focus,caption:y?"Сегодня "+Fe(r.length)+" · "+r.reduce((k,C)=>k+V[C.key].minutes,0)+" минут":j?(c?"Следующее":"Первое")+" — сегодня, "+j.minutes+" минут":i?"Следующее — "+Zs(R(i.day),n).toLowerCase():"На этой неделе всё"});return e.jsxs(e.Fragment,{children:[!x&&F,e.jsxs("section",{className:"wk-section wk-section--sessions",children:[e.jsxs("div",{className:"wk-section__head",children:[e.jsxs("h2",{children:[x?"Расписание":"Сегодня",y?" · "+Fe(r.length):""]}),e.jsx("button",{type:"button",className:"wk-link",onClick:()=>h("schedule"),children:x?"Изменить":"Изменить план"})]}),x&&e.jsx("span",{className:"wk-day-card__tag",children:"Сегодня · разовое занятие"}),d&&e.jsx(kr,{image:j.thumb,overline:$s(d,n),title:j.title,caption:j.meta,onOpen:()=>Ve(t,d),onMore:()=>u(d)}),e.jsx("div",{className:"wk-session-stack",children:r.filter(k=>k!==d).map(k=>e.jsx(Ye,{app:t,session:k,action:k.status==="planned"?e.jsx(en,{session:k,onClick:()=>u(k)}):void 0},k.id))}),!r.length&&e.jsx("p",{className:"wk-secondary-sm",children:"Сегодня без тренировки"}),b]}),e.jsx(gs,{app:t}),e.jsx(ys,{app:t,profileFirst:x})]})}function Fi({app:t,date:s,hasPlan:n}){const{state:a,today:r,todayKey:i,todaysSessions:l,setSheet:c,setTarget:h,manageSession:S,showWeekDay:f,openAdd:u}=t,p=de(s),d=ee(a,s,r),b=p<i,m=l.find(E=>E.status==="planned"),j=d.filter(E=>E.status==="missed"),y=d.filter(E=>E.status==="planned"),x=d.length===1?d[0]:null,v=!d.length&&He(a,p);if(v)return e.jsxs(e.Fragment,{children:[e.jsx(la,{app:t,day:p,item:v}),e.jsx(gs,{app:t}),e.jsx(ys,{app:t,profileFirst:!0})]});const F=y.length?"Расписание":$(s),k=()=>c("schedule"),C=m&&e.jsx(Be,{icon:"body",title:"Тренировка сегодня",caption:V[m.key].title+" · "+V[m.key].minutes+" мин",onClick:()=>f(i)}),L=()=>{h({day:p,ids:j.map(E=>E.id)}),c("move")};return e.jsxs(e.Fragment,{children:[d.length?e.jsxs("section",{className:"wk-section wk-section--sessions",children:[e.jsxs("div",{className:"wk-section__head",children:[e.jsx("h2",{children:F}),e.jsx("button",{type:"button",className:"wk-link",onClick:k,children:y.length?"Изменить":"Изменить план"})]}),x?.oneOff&&y.length>0&&e.jsxs("span",{className:"wk-day-card__tag",children:[$(s)," · разовое занятие"]}),e.jsx("div",{className:"wk-session-stack",children:d.map(E=>e.jsx(Ye,{app:t,session:E,action:j.length>1&&E.status==="missed"?e.jsx(U,{size:"compact",variant:"secondary",onClick:()=>Ve(t,E),children:"Сделать"}):E.status==="planned"?e.jsx(en,{session:E,onClick:()=>S(E)}):void 0},E.id))}),x?.status==="missed"&&e.jsx(U,{block:!0,onClick:()=>Ve(t,x),children:"Сделать сейчас"}),j.length>0&&e.jsx(U,{variant:"secondary",block:!0,onClick:L,children:j.length===1?"Перенести на другой день":j.length===2?"Перенести оба занятия":"Перенести все занятия"}),!b&&d.length<ae&&e.jsx(U,{block:!0,size:"medium",variant:"secondary",onClick:()=>u(p),children:"Добавить ещё занятие"})]}):e.jsxs(Jn,{title:F,onEdit:k,tag:$(s)+" · без тренировки",caption:n?"Обычные дни занятий · "+oa(a.schedule.days):"Расписание ещё не составлено",children:[!b&&e.jsx(U,{variant:"secondary",block:!0,onClick:()=>u(p),children:"Добавить занятие"}),C&&e.jsxs(e.Fragment,{children:[e.jsx("hr",{className:"wk-divider"}),C]})]}),d.length>0&&C&&e.jsx("div",{className:"wk-card wk-group",children:C}),!d.length&&e.jsx(gs,{app:t}),e.jsx(ys,{app:t,profileFirst:y.length>0})]})}function Ni({app:t}){const{state:s,today:n,todayKey:a,notify:r,selected:i,setSelected:l,monthOffset:c,setMonthOffset:h,monthDir:S,setMonthDir:f,moving:u,setMoving:p,closeMonth:d,manageSession:b,moveSessions:m,selectSessions:j,openAdd:y,movedHint:x,setMovedHint:v}=t,F=i??a,k=new Date(n.getFullYear(),n.getMonth()+c,1),C=hr(s,n,k.getFullYear(),k.getMonth()),L=R(F),E=ee(s,L,n),A=E[0],D=E.length===1?A:null,T=D&&js(D.entry),K=A&&(A.status==="planned"&&F===a||D?.status==="missed"),I=F>=a&&E.length<ae,H=He(s,F)||s.reminderUpdates.some(_=>_.type==="cancelled"&&_.from===F),O=_=>{v(null),f(_),h(Q=>Q+_)};function q(_){if(v(null),u){if(_.key<a||_.key===u.day){z.warning(),r("Выберите другой день");return}const Q=j(u.day,u.ids).length;if(_.count+Q>ae){z.warning(),r("На этот день можно запланировать до трёх занятий");return}p({...u,to:_.key,count:_.count})}l(_.key)}return e.jsxs(G.div,{className:"wk-month-layer",style:{"--wk-month-rows":C.length},"data-moving":!!u||void 0,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2},children:[e.jsx("div",{className:"wk-month-layer__backdrop",onClick:d,"aria-hidden":"true"}),e.jsxs(G.div,{className:"wk-month-bar",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:-12,opacity:0},transition:ue,children:[e.jsx(ve,{icon:"close",label:"Свернуть календарь",variant:"surface",onClick:d}),e.jsx(rr,{surface:!0,onClick:()=>{f(-Math.sign(c)),h(0),u||v(null),q({key:a,count:t.todaysSessions.length})}})]}),e.jsx(oe,{children:u&&e.jsxs(ir,{onCancel:()=>p(null),children:["Выберите новый день для занятия ",$(R(u.day))]},"banner")}),e.jsxs(G.div,{className:"wk-month-card",style:{originY:0},initial:{opacity:0,y:-40,scaleY:.6},animate:{opacity:1,y:0,scaleY:1},exit:{opacity:0,y:-40,scaleY:.6},transition:ue,children:[e.jsx(or,{title:fr[k.getMonth()]+" "+k.getFullYear(),weeks:C,selected:F,onSelect:q,direction:S,attention:x&&{day:x.day,text:"Перенесли с "+$(R(x.from))+" на "+$(R(x.day))},onPrev:c>-6?()=>O(-1):void 0,onNext:c<12?()=>O(1):void 0}),e.jsx(G.div,{className:"wk-month-card__handle",style:{touchAction:"none"},onPanEnd:(_,Q)=>{(Q.offset.y<-50||Q.velocity.y<-400)&&(z.tap(),d())},children:e.jsx(ur,{expanded:!0,onClick:d})})]}),e.jsx(le,{className:"wk-month-layer__day",contentClassName:"wk-month-layer__dock",children:u?u.to&&e.jsxs("div",{className:"wk-day-dock wk-move-confirm",children:[u.count>0&&e.jsxs("p",{className:"wk-move-warning",children:["На этот день уже запланировано ",Fe(u.count),"."]}),e.jsxs(U,{block:!0,onClick:()=>m(u,u.to),children:["Перенести на ",$(R(u.to))]})]}):e.jsx(lr,{dayKey:F,variant:A?.status??"free",dateLabel:se(L)+(F===a?" · сегодня":""),title:H?"Занятие отменено":"Свободный день",caption:H?"Остальные занятия остаются в расписании":"Можно добавить разовое занятие",onStart:K&&!T?()=>Ve(t,A):void 0,onResume:T?()=>t.resumeRun({...D.entry,sessionId:D.id}):void 0,onAdd:I?()=>y(F):void 0,children:A&&e.jsx("div",{className:"wk-session-stack",children:E.map(_=>e.jsx(Ye,{app:t,session:_,resume:!D,action:_.status==="planned"||_.status==="missed"?e.jsx(en,{session:_,onClick:()=>b(_,_.status==="missed"?"move":"manage")}):void 0},_.id))})})})]})}function _i({app:t}){const{state:s,today:n,plan:a,back:r,setSheet:i,startRun:l,view:c,toggleSaved:h,notify:S,go:f}=t,u=V[c?.key]??a,p=c?.day?R(c.day):null,d=p&&ee(s,p,n).find(k=>k.id===c.sessionId),b=d&&js(d.entry),m=d&&d.day>t.todayKey,j=w.useRef(null),{scrollY:y}=ci({container:j}),x=ke(y,[0,300],[0,90]),v=ke(y,[-120,0,300],[1.15,1,1.04]),F=async()=>{try{if(xn.isEmbedded()){await xn.send("VKWebAppShare",{});return}if(navigator.share){await navigator.share({title:u.title,url:location.href});return}}catch{}S("Поделиться можно из приложения ВКонтакте")};return e.jsxs(pe,{app:t,className:"wk-screen--complex",onBack:r,children:[e.jsxs(le,{className:"wk-complex__scroll wk-screen__scroll",scrollRef:j,children:[e.jsx(mr,{image:u.cover,title:u.title,onBack:r,onShare:F,liked:s.saved.includes(u.key),onLike:()=>h(u.key),overline:c?.forSchedule?"Подбор для расписания":p?Zs(p,n):"Разовое занятие",imageStyle:{y:x,scale:v},tags:[{icon:"clock",label:u.minutes+" мин"},{label:u.moves.length+" "+Ne(u.moves.length,"упражнение","упражнения","упражнений")},{label:"Без инвентаря"}]}),e.jsxs("section",{className:"wk-complex__sheet",children:[s.limits&&e.jsx($n,{title:"У вас указаны физические ограничения",action:"Посмотреть ограничения",onAction:()=>f("limits"),children:"Сверьте список упражнений с вашими ограничениями перед началом."}),e.jsxs("div",{className:"wk-complex__head",children:[e.jsx("h2",{children:"Упражнения"}),e.jsxs("span",{className:"wk-caption",children:[u.moves.length," · ",u.minutes," мин"]})]}),u.moves.map((k,C)=>e.jsx(pr,{index:C,image:k.poster,title:k.name,dose:k.dose+" · ~"+k.estimate+" мин",onClick:()=>i("technique:"+k.id)},k.id))]})]}),e.jsx("div",{className:"wk-sticky-cta",children:c?.forSchedule?e.jsx(U,{block:!0,onClick:()=>t.chooseScheduleComplex(u.key),children:"Выбрать для расписания"}):m?e.jsx(U,{block:!0,onClick:()=>t.manageSession(d),children:"Управлять занятием"}):b?e.jsx(U,{block:!0,onClick:()=>t.resumeRun({...d.entry,sessionId:d.id}),children:"Продолжить тренировку"}):e.jsx(U,{block:!0,onClick:()=>d?.status==="done"?l(u.key):l(u.key,c?.day??void 0,null,c?.sessionId),children:d?.status==="done"?"Повторить тренировку":"Начать тренировку"})})]})}function Ri({app:t}){const{run:s,setRun:n,finishRun:a,setSheet:r,sheet:i,mediaState:l,plan:c,returnToComplex:h}=t,[S,f]=w.useState(l),[u,p]=w.useState(null),d=V[s.key]??c,b=w.useMemo(()=>vs(d),[d]),m=b[Math.min(s.step,b.length-1)],j=Qs(b,s.completed,s.step),y=b[j],{move:x}=m,v=s.phase==="rest",F=v?y??m:m,k=!!F.move.seconds,C=s.reps??In(x).value,L=s.left??(v?Se:x.seconds??0),E=S??(s.loading?"loading":u===F.move.poster?"error":"ready"),A=s.paused||!!i||E!=="ready",D=()=>{f(void 0),p(null),n(W=>({...W,loading:!0}))},T=()=>h(d.key,s.day,s.sessionId),K=w.useRef(!1);w.useEffect(()=>{if(!s.loading)return;const W=setTimeout(()=>n(Z=>({...Z,loading:!1})),600);return()=>clearTimeout(W)},[s.loading,n]),w.useEffect(()=>{if(A||s.finished)return;const W=setTimeout(()=>n(Z=>Pi(Z,b)),1e3);return()=>clearTimeout(W)},[s,A,b,n]),w.useEffect(()=>{s.done&&!s.finished&&a({...s,done:void 0})},[s,a]);const I=W=>{z.select(),n(Z=>Mi(Z,b,W))},H=()=>{z.success(),n(W=>xs(W,b,!0))},O=()=>n(W=>xs(W,b,!1)),q=()=>{z.tap(),n(W=>({...W,phase:"work",step:j,left:null,reps:null}))},_=W=>W.reduce((Z,Bs)=>Z+Bs.estimate,0),Q=_(d.moves.slice(m.index+(v?1:0)))/_(d.moves),ie=Math.max(1,Math.round(Math.min(d.minutes-s.elapsed/60,d.minutes*Q))),fe=!y||y.move.id===x.id&&m.index===d.moves.length-1,ye=d.moves.length+" "+Ne(d.moves.length,"упражнение","упражнения","упражнений")+" · "+d.minutes+" мин",_e=ps(s.elapsed)+" · "+(fe&&!v?"почти готово":"осталось ~"+ie+" мин"),Cs=v?y?.index??m.index:m.index,Re=v?0:k?(m.sideIndex+1-L/x.seconds)/m.sides:s.completed.includes(x.id)?1:.35,ne=y,je=ne&&ne.move.id===F.move.id?"Затем":"Далее";return e.jsxs(pe,{app:t,className:"wk-screen--player"+(E==="ready"?"":" wk-screen--player-unavailable"),children:[E==="ready"&&e.jsx("div",{className:"wk-player__artwork",children:e.jsx(wn,{image:F.move.poster,playing:!A,alt:F.move.name,onError:()=>p(F.move.poster)})}),e.jsx(jr,{title:E!=="ready"?d.title:v?"Отдых":`Упражнение ${m.index+1} из ${d.moves.length}`,subtitle:E!=="ready"?ye:_e,total:d.moves.length,current:Cs,value:Re,onClose:E==="ready"?()=>r("pause"):T,onMore:E==="ready"?()=>r("pause"):void 0,closeLabel:E!=="ready"?"Закрыть":void 0}),e.jsxs(le,{className:"wk-player__scroll wk-screen__scroll",contentClassName:"wk-player__scroll-content","data-loading":E==="loading"||void 0,children:[e.jsxs(G.div,{className:"wk-player__stage",drag:E==="ready"?"x":!1,dragConstraints:{left:0,right:0},dragElastic:.5,dragDirectionLock:!0,onDragStart:()=>{K.current=!0},onDragEnd:(W,Z)=>{setTimeout(()=>{K.current=!1},80),sr(Z.offset.x,Z.velocity.x,70,500)&&(Z.offset.x<0?v?q():y?I(j):O():(s.step>0||v)&&I(v?s.step:s.step-1))},onTap:()=>{K.current||E!=="ready"||(z.tap(),r("pause"))},children:[E!=="ready"&&e.jsx(wn,{state:E}),v&&e.jsxs(G.span,{className:"wk-player__badge",initial:{opacity:0,y:-6},animate:{opacity:1,y:0},children:["Далее · ",F.index+1," из ",d.moves.length]}),ne&&!v&&E==="ready"&&e.jsx(Er,{label:je,image:ne.move.poster,title:ne.move.id===F.move.id?ne.side:ne.move.name,dose:ne.move.dose})]}),E==="loading"?e.jsx(br,{}):E==="error"?e.jsxs("section",{className:"wk-player__sheet wk-player__error-details",children:[e.jsx("h2",{className:"wk-player__name",children:d.title}),e.jsx("p",{className:"wk-secondary-sm",children:ye})]}):e.jsx("section",{className:"wk-player__sheet",children:e.jsx(oe,{mode:"wait",initial:!1,children:e.jsx(G.div,{className:"wk-player__body",initial:{opacity:0,x:24},animate:{opacity:1,x:0},exit:{opacity:0,x:-24},transition:{duration:.18},children:v?e.jsxs(e.Fragment,{children:[e.jsxs("span",{className:"wk-caption",children:["Следующее упражнение · ",F.move.dose]}),e.jsx("h2",{className:"wk-player__name",children:F.move.name}),e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(jn,{seconds:L,total:s.restTotal??Se,caption:"отдых"}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsxs("p",{className:"wk-secondary-sm",children:["Восстановите дыхание.",F.move.prep?" "+F.move.prep:""]}),e.jsx(U,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>n(W=>({...W,left:(W.left??Se)+10,restTotal:(W.restTotal??Se)+10})),children:"10 сек"})]})]})]}):e.jsxs(e.Fragment,{children:[m.side&&e.jsx("span",{className:"wk-caption",children:m.side}),e.jsx("h2",{className:"wk-player__name",children:x.name}),k?e.jsxs("div",{className:"wk-player__timer",children:[e.jsx(jn,{seconds:L,total:x.seconds,caption:"из "+ps(x.seconds).replace(/^0/,"")}),e.jsxs("div",{className:"wk-player__aside",children:[e.jsx("p",{className:"wk-secondary-sm",children:x.tip}),e.jsx(U,{size:"small",variant:"secondary",icon:"plus",className:"wk-on-light",onClick:()=>n(W=>({...W,left:(W.left??x.seconds)+10})),children:"10 сек"})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(Dr,{onClick:()=>r("technique:"+x.id),children:x.tip}),e.jsx(Cr,{value:C,unit:"раз",label:In(x).label,onMinus:C>1?()=>n(W=>({...W,reps:C-1})):void 0,onPlus:()=>n(W=>({...W,reps:C+1}))})]})]})},s.step+s.phase)})})]}),E==="error"&&e.jsxs("div",{className:"wk-player__footer wk-player__error-actions",children:[e.jsx(U,{block:!0,onClick:D,children:"Повторить"}),e.jsx(U,{block:!0,variant:"secondary",onClick:T,children:"Вернуться к комплексу"})]}),E==="ready"&&e.jsx("div",{className:"wk-player__footer",children:e.jsx(Br,{action:v?"Начать сейчас":k?s.paused?"Продолжить":"Пауза":fe&&!y?"Завершить":"Готово",variant:!v&&k&&!s.paused?"dark":"primary",onAction:v?q:k?()=>n(W=>({...W,paused:!W.paused})):H,onPrev:s.step>0||v?()=>I(v?s.step:s.step-1):void 0,onNext:v?q:y?()=>I(j):O})})]})}function Pi(t,s){const n={...t,elapsed:t.elapsed+1},a=s[t.step];if(t.phase==="rest"){const r=(t.left??Se)-1;return r===3&&z.tap(),r<=0?{...n,phase:"work",step:Qs(s,t.completed,t.step),left:null,reps:null,restTotal:null}:{...n,left:r}}if(a.move.seconds){const r=(t.left??a.move.seconds)-1;return r<=0?(z.success(),xs(n,s,!0)):{...n,left:r}}return n}function xs(t,s,n){const a=s[t.step],r=a.sideIndex===a.sides-1,i=n&&r?[...new Set([...t.completed,a.move.id])]:t.completed,l=Qs(s,i,t.step),c=s[l];return c?c.move.id===a.move.id?{...t,completed:i,step:l,phase:"work",left:null,reps:null}:{...t,completed:i,phase:"rest",left:Se,restTotal:Se,reps:null}:{...t,completed:i,done:!0}}function Mi(t,s,n){const a=Math.max(0,Math.min(s.length-1,n));return{...t,step:a,phase:"work",left:null,reps:null,paused:!1}}function Ai({app:t}){const{state:s,setState:n,home:a,run:r,resumeRun:i,toggleSaved:l,todaysSessions:c,weekDone:h,weekPlanned:S}=t,f=V[r.key],[u,p]=w.useState(null),[d,b]=w.useState([]),[m,j]=w.useState(!1),y=f.moves.length,x=r.completed.length,v=ia(r),F={day:r.day,key:r.key,sessionId:r.sessionId,completed:x,total:y,checkpoint:v},k=x===y?"done":v?"partial":"none",C=R(r.day),L=h,E=c.find(H=>H.status==="planned"&&H.id!==r.sessionId),A=k==="done"?[{value:f.minutes,label:"минут"},{value:x+"/"+y,label:"упражнений"},{value:L+" из "+(S||1),label:"за неделю"}]:[{value:x+"/"+y,label:"упражнений"},{value:Math.round(x/y*100)+"%",label:"комплекса"},{value:L+" из "+(S||1),label:"за неделю"}],D=u==="hard"&&!m,T=(H=u,O=d)=>{j(!0),z.success(),n(q=>({...q,history:q.history.map(_=>(r.sessionId?_.sessionId===r.sessionId:_.day===r.day&&_.key===r.key)?{..._,load:H,reasons:O}:_)}))},K=H=>{p(H),H!=="hard"&&setTimeout(()=>T(H,[]),450)},I=e.jsx(U,{block:!0,variant:"tertiary",onClick:()=>l(f.key),children:s.saved.includes(f.key)?"Сохранено для следующего раза":"Сохранить для следующего раза"});return e.jsxs(pe,{app:t,className:"wk-screen--result",onBack:a,children:[e.jsxs("header",{className:"wk-navbar",children:[e.jsx(ve,{icon:"arrow-left",label:"К тренировкам",variant:"plain",onClick:a}),e.jsx("h1",{children:"Результат"}),e.jsx("span",{})]}),e.jsxs(le,{className:"wk-screen__scroll",contentClassName:"wk-result__body",children:[e.jsxs("div",{className:"wk-screen__content",children:[e.jsx(oe,{initial:!1,children:!D&&e.jsxs(G.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:ue,children:[e.jsx(Fr,{status:k,date:se(C),plan:f.title,metrics:A,completed:x,total:y,note:k==="done"?"Тренировка отмечена в календаре.":k==="partial"?"В календаре отмечено частичное выполнение.":"Можно вернуться к плану и попробовать позже."}),v&&e.jsx(Xn,{onResume:()=>i(F)})]},"card")}),!D&&k==="done"&&E&&e.jsxs("section",{className:"wk-card wk-result-next",children:[e.jsx("h2",{children:"Сегодня ещё одно занятие"}),e.jsx(Ye,{app:t,session:E,tone:"muted",overline:E.reminder&&E.reminder!=="off"?"Сегодня · в "+E.reminder+", можно раньше":"Сегодня"})]}),k!=="none"&&e.jsx(Nr,{state:m?"thanks":u==="hard"?"details":"question",load:u,onLoad:K,reasons:d,onReason:H=>b(O=>O.includes(H)?O.filter(q=>q!==H):[...O,H])})]}),!D&&e.jsx("div",{className:"wk-result__incomplete-actions",children:I})]}),(k==="done"||D)&&e.jsx("div",{className:"wk-sticky-cta wk-sticky-cta--plain",children:D?e.jsx(U,{block:!0,onClick:()=>T(),children:"Готово"}):e.jsx(U,{block:!0,onClick:a,children:"К тренировкам"})})]})}function Ti({app:t}){const{state:s,setState:n,today:a,sheet:r,setSheet:i,notify:l,draft:c,pickerDraft:h,go:S,todayKey:f}=t,u=V[c.current?.planKey??s.schedule?.key]??t.plan,[p,d]=w.useState(c.current?.days??s.schedule?.days??[me(a)]),[b,m]=w.useState(!!(s.schedule||c.current)),j=r==="reminder-mode",y=k=>{m(!0),d(C=>C.includes(k)?C.filter(L=>L!==k):[...C,k])},x=()=>{c.current=null,i(null)},v=()=>{const k=p.slice().sort();n(C=>{const L={days:k,key:u.key},E=C.schedule&&!C.scheduleVersions.some(A=>A.until===f)?[...C.scheduleVersions,{until:f,schedule:C.schedule}]:C.scheduleVersions;return{...C,schedule:L,scheduleVersions:E,scheduleStart:C.schedule?C.scheduleStart:f,focus:u.focus,minutes:u.minutes,fresh:!C.schedule}}),x(),z.success(),l("Расписание сохранено: "+Si(p))},F=k=>{n(C=>({...C,reminderMode:k})),i("schedule")};return e.jsx(he,{title:j?"Напоминания":"Расписание",onClose:x,divider:!1,onBack:j?()=>i("schedule"):void 0,footer:!j&&e.jsx(we,{primary:s.schedule?"Сохранить изменения":"Сохранить расписание",onPrimary:v,disabled:!p.length}),children:j?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Когда напомнить?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Напоминания появятся в разделе «Уведомления»."})]}),e.jsx(Or,{detailed:!0,selected:hs(s).id,onSelect:F})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"В какие дни занимаемся?"}),e.jsx("p",{className:"wk-secondary-sm",children:s.schedule?"Сейчас "+s.schedule.days.length+" "+Ne(s.schedule.days.length,"день","дня","дней")+" в неделю: "+oa(s.schedule.days)+". Изменения начнутся со следующего занятия.":"Рекомендуем 2–3 дня с перерывом между ними."})]}),e.jsxs("div",{className:"wk-weekday-block",children:[e.jsx("div",{className:"wk-weekdays",role:"group","aria-label":"Дни недели",children:Ss.map((k,C)=>e.jsx(Yr,{label:k,fullLabel:Js[C],selected:p.includes(C),onToggle:()=>y(C)},k))}),e.jsx(Hr,{active:!b&&!j&&p.length===1,column:me(a)}),!p.length&&e.jsx("p",{className:"wk-caption wk-weekday-note",role:"status",children:"Выберите хотя бы один день"})]}),e.jsxs("div",{children:[e.jsx(We,{label:"Комплекс",value:u.title+" · "+u.minutes+" мин",image:u.cover,onClick:()=>{c.current={days:p,planKey:u.key},h.current=null,i(null),S("schedule-picker")}}),e.jsx(We,{label:"Напоминания",value:hs(s).label,icon:"profile-bell",divider:!1,onClick:()=>i("reminder-mode")})]})]})})}function Xs({options:t,selected:s,onSelect:n}){const a=w.useId();return e.jsx("div",{className:"wk-sheet-choices",children:t.map(r=>e.jsx(Qn,{name:a,value:r.id,title:r.label??r.title,caption:r.caption,selected:s===r.id,onSelect:()=>{z.select(),n(r.id)},mark:!1},r.id))})}const tn=[{id:"short",label:"Сначала короткие",caption:"От 10 до 20 минут",compare:(t,s)=>t.minutes-s.minutes},{id:"long",label:"Сначала длинные",caption:"От 20 до 10 минут",compare:(t,s)=>s.minutes-t.minutes},{id:"easy",label:"Сначала простые",caption:"Меньше упражнений — легче начать",compare:(t,s)=>t.moves.length-s.moves.length},{id:"saved",label:"Сначала сохранённые",caption:"Комплексы, отмеченные сердечком",compare:(t,s,n)=>Number(n.includes(s.key))-Number(n.includes(t.key))}];function ca(t,s=t.sort){const{exploreFilter:n,state:a}=t,r=tn.find(i=>i.id===s).compare;return Es.filter(i=>n===10?i.minutes<=10:!n||i.focus===n).sort((i,l)=>r(i,l,a.saved)||i.minutes-l.minutes||l.focus.localeCompare(i.focus))}const da=t=>t+" "+Ne(t,"комплекс","комплекса","комплексов");function Li({app:t}){const{back:s,go:n,setSheet:a,exploreFilter:r,setExploreFilter:i,sort:l,openComplex:c}=t,h=ca(t),S=[[null,"Все"],[10,"До 10 мин"],["balance","Баланс"],["body","Всё тело"]];return e.jsxs(pe,{app:t,className:"wk-screen--account",onBack:s,children:[e.jsx(Gs,{title:"Подборки тренировок",onBack:s,action:e.jsx(ve,{icon:"heart",variant:"plain",size:40,label:"Сохранённые комплексы",onClick:()=>n("saved")})}),e.jsxs("div",{className:"wk-explore-filters",role:"group","aria-label":"Фильтры подборок",children:[e.jsxs("button",{type:"button",className:"wk-explore-filter wk-explore-filter--sort",onClick:()=>a("sort"),"aria-haspopup":"dialog",children:[e.jsx(ks,{name:"sort",size:20}),tn.find(f=>f.id===l).label]}),e.jsx("span",{className:"wk-explore-filters__divider","aria-hidden":"true"}),S.map(([f,u])=>e.jsx("button",{type:"button",className:"wk-explore-filter","aria-pressed":r===f,onClick:()=>i(f),children:u},f??"all"))]}),e.jsxs(le,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:[e.jsxs("section",{className:"wk-section",children:[e.jsx("div",{className:"wk-section__head",children:e.jsx("h2",{children:da(h.length)})}),h.map(f=>e.jsx(zn,{image:f.thumb,title:f.title,caption:f.meta,right:f.focus==="balance",onClick:()=>c(f.key)},f.key))]}),e.jsx("div",{className:"wk-card wk-group",children:e.jsx(Be,{icon:"info",title:"Как выбрать комплекс",onClick:()=>a("collection-help")})})]})]})}function Ii({app:t}){const{state:s,back:n,openComplex:a,toggleSaved:r}=t,i=s.saved.map(l=>V[l]).filter(Boolean);return e.jsxs(pe,{app:t,className:"wk-screen--account",onBack:n,children:[e.jsx(Gs,{title:"Сохранённые",onBack:n}),e.jsx(le,{className:"wk-screen__scroll",contentClassName:"wk-explore__content",children:i.length?e.jsx("section",{className:"wk-section",children:i.map(l=>e.jsx(zn,{image:l.thumb,title:l.title,caption:l.meta,right:l.focus==="balance",onClick:()=>a(l.key),action:e.jsx(ve,{icon:"heart",variant:"plain",label:"Убрать из сохранённых: "+l.title,size:40,className:"wk-collection-card__favorite",onClick:()=>r(l.key)})},l.key))}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-saved-empty",children:[e.jsx(ks,{name:"heart",size:32}),e.jsx("h2",{children:"Пока ничего не сохранено"}),e.jsx("p",{className:"wk-secondary-sm",children:"Нажмите на сердце в карточке комплекса, чтобы вернуться к нему позже."})]}),e.jsx(U,{block:!0,variant:"secondary",onClick:n,children:"К подборкам"})]})})]})}function Oi({app:t}){const[s,n]=w.useState(t.sort),a=()=>t.setSheet(null);return e.jsxs(he,{title:"Сортировка",onClose:a,divider:!1,footer:e.jsx(we,{primary:"Показать "+da(ca(t,s).length),onPrimary:()=>{t.setSort(s),a()}}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Как показать комплексы?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Фильтры останутся как есть"})]}),e.jsx(Xs,{options:tn,selected:s,onSelect:n})]})}const On=[{id:"09:00",label:"Утром, в 9:00"},{id:"19:00",label:"Вечером, в 19:00"},{id:"off",label:"Не напоминать"}],Wi=t=>t.startsWith("0")?t.slice(1):t;function Vi({app:t}){const{state:s,today:n,todayKey:a,selected:r,target:i,sheet:l,setSheet:c,commitExtra:h}=t,S=i?.day??r??a,f=R(S),u=S===a,p=ee(s,f,n),d=p[0]&&V[p[0].key],b=u&&!d&&!s.schedule,[m,j]=w.useState(u&&d?.focus==="body"?"balance":t.plan.focus),[y,x]=w.useState(b&&t.plan.minutes===10),[v,F]=w.useState(u&&d?"19:00":"09:00"),k=Es.find(I=>I.focus===m),C=y?V[m+"-10"]:k,L=l==="add-plan",E=l==="add-reminder",A=u&&d,D=Zn.map(I=>A?{...I,caption:I.id===d.focus?"Повторить ещё раз":I.id==="balance"?"Мягко разгрузит после силового":I.caption}:I);u&&d?.focus==="body"&&D.reverse();const T=()=>c(null),K=b?"Разовое занятие":u?d?"Ещё одно занятие":"Занятие на сегодня":"Занятие на "+$(f);return e.jsx(he,{title:E?"Напоминание":L?"Подобрать комплекс":K,onClose:T,onBack:E||L?()=>c("add"):void 0,divider:!1,footer:!E&&e.jsx(we,{primary:L?"Выбрать комплекс":b?"Добавить занятие":"Добавить на "+(u?"сегодня":$(f)),disabled:p.length>=ae,onPrimary:()=>L?c("add"):h(S,C.key,v)}),children:E?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Когда напомнить?"})}),e.jsx(Xs,{options:On,selected:v,onSelect:I=>{F(I),c("add")}})]}):b&&!L?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsxs("h3",{children:["Занятие на ",$(f),", ",Js[me(f)]]}),e.jsx("p",{className:"wk-secondary-sm",children:"Только на этот день. Недельный план не изменится."})]}),e.jsxs("div",{children:[e.jsx(We,{label:"Комплекс",value:C.title+" · "+C.minutes+" мин",icon:"body",onClick:()=>c("add-plan")}),e.jsx(We,{label:"Напоминание",value:On.find(I=>I.id===v).label,icon:"profile-bell",onClick:()=>c("add-reminder"),divider:!1})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:L?"Что хотите потренировать?":u?"Что добавим на сегодня?":"Что потренируем?"}),e.jsx("p",{className:"wk-secondary-sm",children:L?"Все комплексы — дома и без инвентаря":d?"Уже есть: "+p.map(I=>V[I.key].title+" · "+V[I.key].minutes+" мин").join(", "):u?"Разовое занятие на сегодня":"Только "+yr[me(f)]+" — недельный план не изменится"})]}),e.jsx(Xs,{options:D,selected:m,onSelect:j}),e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Сколько есть времени?"})}),e.jsxs("div",{className:"wk-segmented",role:"group","aria-label":"Длительность",children:[e.jsx("button",{type:"button","aria-pressed":y,onClick:()=>{z.select(),x(!0)},children:"10 минут"}),e.jsxs("button",{type:"button","aria-pressed":!y,onClick:()=>{z.select(),x(!1)},children:[k.minutes," минут"]})]}),!L&&e.jsx(We,{label:"Напоминание",value:v==="off"?"Не напоминать":(u?"Сегодня":$(f))+" в "+Wi(v),icon:"profile-bell",onClick:()=>c("add-reminder"),divider:!1})]})})}function Yi({app:t}){const{state:s,setSheet:n,openComplex:a}=t,[r,i]=w.useState(s.focus),[l,c]=w.useState(s.minutes),h=Es.find(u=>u.focus===r),S=l===10?10:h.minutes,f=w.useId();return e.jsxs(he,{title:"Подобрать комплекс",divider:!1,onClose:()=>n(null),footer:e.jsx(we,{primary:"Посмотреть комплекс",onPrimary:()=>a(r+"-"+S,null)}),children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"Что хотите потренировать?"}),e.jsx("p",{className:"wk-secondary-sm",children:"Все комплексы — дома и без инвентаря"})]}),e.jsx("div",{children:[...Zn].reverse().map(u=>e.jsx(Qn,{name:f,value:u.id,title:u.title,caption:u.caption,selected:r===u.id,onSelect:()=>{z.select(),i(u.id)}},u.id))}),e.jsx("div",{className:"wk-sheet-section",children:e.jsx("h3",{children:"Сколько есть времени?"})}),e.jsxs("div",{className:"wk-chip-row",children:[e.jsx(Us,{selected:S===10,onClick:()=>c(10),children:"10 минут"}),e.jsxs(Us,{selected:S!==10,onClick:()=>c(h.minutes),children:[h.minutes," минут"]})]})]})}function Hi({app:t}){const{back:s,setSheet:n,openComplex:a,draft:r,pickerDraft:i}=t,[l,c]=w.useState(i.current?.key??r.current?.planKey??t.plan.key),[h,S]=w.useState(i.current?.filter??null),f=V[l],u=!h||f.minutes===h,p=w.useId(),d=()=>{s(),n("schedule")},b=y=>{S(y),i.current={key:l,filter:y}},m=y=>{c(y),i.current={key:y,filter:h}},j=()=>{r.current={...r.current,planKey:l},d()};return e.jsxs(pe,{app:t,className:"wk-screen--account",onBack:d,children:[e.jsx(Gs,{onBack:d}),e.jsxs(le,{className:"wk-screen__scroll",contentClassName:"wk-schedule-picker",children:[e.jsxs("div",{className:"wk-schedule-picker__intro",children:[e.jsx("h1",{children:"Выберите комплекс"}),e.jsx("p",{className:"wk-secondary-sm",children:"Он будет в каждом занятии плана. Сменить можно в любой момент."})]}),e.jsx("div",{className:"wk-chip-row",role:"group","aria-label":"Длительность",children:[null,10,15,20].map(y=>e.jsx(Us,{selected:h===y,onClick:()=>b(y),children:y?y+" мин":"Все"},y??"all"))}),e.jsx("div",{className:"wk-schedule-picker__list",children:Es.filter(y=>!h||y.minutes===h).map(y=>e.jsx(dr,{name:p,value:y.key,title:y.title,image:gi[y.key],minutes:y.minutes,meta:y.meta.split(" · ")[1]+" · "+(y.focus==="body"?"всё тело":"баланс")+" · без инвентаря",selected:y.key===l,onSelect:()=>m(y.key),onPreview:()=>a(y.key,null,null,!0)},y.key))})]}),e.jsx("div",{className:"wk-sticky-cta",children:e.jsx(U,{block:!0,disabled:!u,onClick:j,children:u?`Выбрать · ${f.minutes} мин`:"Выберите комплекс"})})]})}function qi({app:t}){const{state:s,today:n,todayKey:a,setSheet:r,sheet:i,target:l,setMoving:c,moveSessions:h,selectSessions:S,openMonth:f,expanded:u}=t,p=l?.day??a,d=R(p),b=i==="move",[m,j]=w.useState(null),y=S(p,l?.ids),x=y[0],v=x&&V[x.key],F={day:p,ids:y.map(T=>T.id)},k=y.length>1,C=p<a?n:qs(d,1),L=Array.from({length:3},(T,K)=>qs(C,K)),E=L.every(T=>ms(T,d)===0),A=m?ee(s,R(m),n).length:0,D=()=>r(null);return e.jsxs(he,{title:b?k?"Перенести занятия":"Перенести занятие":se(d),onClose:D,divider:!1,onBack:b&&!k?()=>{j(null),r("manage")}:void 0,footer:b&&e.jsx(we,{primary:m?"Перенести на "+$(R(m)):"Выберите день",disabled:!m||!x,onPrimary:()=>h(F,m)}),children:[v?e.jsx(qr,{image:v.thumb,overline:b?se(d):void 0,title:k?Fe(y.length):v.title,caption:k?y.map(T=>V[T.key].title).join(" · "):(x.status==="missed"?"Пропущено · ":"Запланировано · ")+v.minutes+" мин"}):e.jsx("p",{className:"wk-secondary-sm",children:"Занятие уже недоступно."}),x&&(b?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"wk-sheet-section",children:[e.jsx("h3",{children:"На какой день?"}),e.jsx("p",{className:"wk-secondary-sm",children:E?"Ближайшие дни на этой неделе":"Ближайшие дни"})]}),e.jsxs("div",{className:"wk-date-options",children:[L.map(T=>{const K=de(T),I=ee(s,T,n).length,H=I+y.length>ae;return e.jsx(bn,{weekday:Ss[me(T)],date:T.getDate(),state:H?"busy":m===K?"selected":"free",note:I?Fe(I):void 0,onClick:()=>j(K)},K)}),e.jsx(bn,{state:"other",onClick:()=>{D(),c(F),u||f()}})]}),A>0&&e.jsxs("p",{className:"wk-move-warning",children:[e.jsx(ks,{name:"info",size:18}),"На ",$(R(m))," уже запланировано ",Fe(A),"."]})]}):e.jsxs("div",{className:"wk-action-list",children:[e.jsx(Dn,{icon:"reminder-calendar",title:"Перенести на другой день",caption:"Покажем ближайшие дни",onClick:()=>r("move")}),e.jsx(Dn,{icon:"trash",title:"Отменить занятие",caption:"Остальные дни плана не изменятся",destructive:!0,onClick:()=>t.manageSession(x,"confirm-cancel")})]}))]})}function Ui({app:t}){const s=t.target?.day??t.todayKey,n=t.selectSessions(s,t.target?.ids)[0],a=()=>t.setSheet(null);return n?e.jsxs(Ur,{title:"Отменить занятие "+$(R(s))+"?",onCancel:a,onConfirm:()=>t.cancelSession(s,n.id),children:[se(R(s))," · ",V[n.key].title,". Остальные дни плана останутся."]}):null}function Ki({app:t}){const{run:s,setRun:n,setSheet:a,finishRun:r}=t,i=V[s.key],l=vs(i),c=l[s.step],h=s.left??c.move.seconds,S=()=>{a(null),n(f=>({...f,paused:!1}))};return e.jsx(he,{onClose:S,label:"Тренировка на паузе",header:e.jsxs("header",{className:"wk-pause-header",children:[e.jsx("span",{className:"wk-sheet-header__grabber","aria-hidden":"true"}),e.jsx("h2",{children:"Тренировка на паузе"}),e.jsxs("p",{className:"wk-secondary-sm",children:["Упражнение ",c.index+1," из ",i.moves.length," · прошло ",ps(s.elapsed),c.move.seconds&&s.phase==="work"?" · таймер остановлен на "+ps(h).replace(/^0/,""):""]})]}),footer:e.jsxs(le,{className:"wk-pause-actions",contentClassName:"wk-pause-actions__content",children:[e.jsx(U,{block:!0,onClick:S,children:"Продолжить"}),e.jsx(U,{block:!0,variant:"secondary",onClick:()=>{a(null),n(f=>({...f,phase:"work",left:null,reps:null,paused:!1}))},children:"Начать упражнение заново"}),e.jsx(U,{block:!0,variant:"secondary",onClick:()=>{a(null),n(f=>({...xs(f,l,!1),paused:!1}))},children:"Пропустить упражнение"}),e.jsx(U,{block:!0,variant:"tertiary",className:"wk-button--danger-text",onClick:()=>r(s),children:"Завершить тренировку"})]})})}function zi({app:t,id:s}){const{setSheet:n}=t,a=Object.values(V).flatMap(r=>r.moves).find(r=>r.id===s);return e.jsxs(he,{title:"Техника упражнения",scrimClassName:"wk-technique__scrim",onClose:()=>n(null),footer:e.jsx(we,{primary:"Понятно",onPrimary:()=>n(null)}),children:[e.jsxs("div",{className:"wk-technique__heading",children:[e.jsx("h3",{children:a.name}),e.jsx("p",{className:"wk-secondary-sm",children:a.dose})]}),e.jsx("img",{className:"wk-technique__media",src:a.poster,alt:a.name}),e.jsx("ol",{className:"wk-technique__steps",children:a.steps.map((r,i)=>e.jsx(G.li,{initial:{opacity:0,x:-8},animate:{opacity:1,x:0},transition:{...ue,delay:.1+i*.05},children:r},r))})]})}ua.__docgenInfo={description:"«Тренировки» mini app. All screens are assembled from the workouts design-system components.",methods:[],displayName:"WorkoutsApp",props:{initialScreen:{defaultValue:{value:"'home'",computed:!1},required:!1},initialSheet:{defaultValue:{value:"null",computed:!1},required:!1},initialSelected:{defaultValue:{value:"null",computed:!1},required:!1},persist:{defaultValue:{value:"true",computed:!1},required:!1},wide:{defaultValue:{value:"false",computed:!1},required:!1},initialView:{defaultValue:{value:"null",computed:!1},required:!1},initialFilter:{defaultValue:{value:"null",computed:!1},required:!1},showWelcome:{defaultValue:{value:"false",computed:!1},required:!1}}};const X="2026-12-03",N={schedule:{days:[3,4],key:"body-20"},focus:"body",minutes:20,history:[{day:"2026-11-26",key:"body-20",completed:5,total:5},{day:"2026-11-27",key:"body-20",completed:3,total:5}]},sn={limits:"Без прыжков",measurements:{height:"170",weight:"65"}},$i={...N,history:[],fresh:!0},nn={...N,history:[{day:X,key:"body-20",completed:5,total:5},...N.history]},an={key:"body-20",day:X,sessionId:"schedule:"+X},qe={id:"extra-balance",key:"balance-15",oneOff:!0,reminder:"19:00"},bs={...N,addedSessions:{[X]:[qe]}},Xi={reminderUpdates:[{id:"streak-example",type:"streak",created:X,time:"08:30"},{id:"weekly-example",type:"weekly",created:"2026-11-30",total:2,done:2,minutes:40},{id:"moved-example",type:"moved",created:"2026-11-26",from:"2026-11-26",to:"2026-11-27"},{id:"collection-example",type:"collection",created:"2026-11-25",caption:"Подвижность и баланс за 10 минут"}],readReminders:["weekly-example","moved-example","collection-example"],schedule:N.schedule,hiddenSessions:["schedule:2026-12-04"],addedSessions:{"2026-12-04":[{id:"tomorrow-balance",key:"balance-15"}]},history:[]},re={key:"body-20",step:0,phase:"work",elapsed:42,completed:[],day:X,sessionId:an.sessionId,paused:!1,loading:!1},Ds=t=>({...re,completed:t,finished:!0,paused:!0}),co={title:"Сценарии/Мини-приложение",component:ua,decorators:[nr],parameters:{layout:"fullscreen",docs:{description:{component:"Жесты: свайп недели влево/вправо листает недели (месяц в заголовке меняется), ручку под неделей можно потянуть вниз — откроется месяц, а в месяце горизонтальный свайп листает месяцы, а свайп вверх по подсказке под календарём сворачивает его. Тап по дате оставляет на главной и показывает её занятие. Свайп карточки «Сегодня» влево или долгое нажатие — перенос и отмена. В плеере свайп картинки меняет упражнение, тап — пауза. Вертикальный свайп прокручивает карточку упражнения под закреплённым заголовком; кнопки остаются внизу. Шторки закрываются свайпом вниз, экраны — свайпом от левого края."}}},args:{today:X,persist:!1,insets:{top:47,bottom:34}}},M=t=>({docs:{description:{story:"[Экран в Figma](https://www.figma.com/design/Tcm3mDmHwKoAJoEAIdPzNF/?node-id="+t+")"}}}),Je={name:"1.1 · Первый вход",args:{initialScreen:"welcome"},parameters:M("225-46")},Ge={name:"1.2 · Главная до настройки",args:{initialState:{}}},Qe={name:"1.3 · Расписание · выбран сегодняшний день",args:{initialState:{},initialSheet:"schedule"}},Me={name:"1.4 · Сегодня и завтра",args:{initialState:N},parameters:M("229-362")},Ze={name:"1.8 · План готов",args:{initialState:$i}},et={name:"1.9 · Месяц",args:{initialState:N,initialScreen:"month"}},tt={name:"1.13 · Подбор комплекса",args:{initialState:{},initialSheet:"pick"}},st={name:"1.17 · Комплексы для расписания",args:{initialScreen:"schedule-picker",initialState:N},parameters:M("230-7038")},Ae={name:"2.1 · Комплекс",args:{initialState:N,initialScreen:"complex",initialView:an},parameters:M("849-15315")},nt={name:"2.11 · Комплекс · прокрутка до упражнений",args:Ae.args,parameters:M("849-15430"),play:({canvasElement:t})=>{const s=t.querySelector(".wk-complex__scroll");s&&(s.scrollTop=s.scrollHeight)}},Te={name:"2.2 · Упражнение на повторы",args:{initialState:N,initialScreen:"player",initialRun:re}},at={name:"2.3 · Отдых между упражнениями",args:{initialState:N,initialScreen:"player",initialRun:{...re,phase:"rest",left:20,restTotal:20,completed:["1689"],elapsed:118}}},rt={name:"2.4 · Приседания с опорой руками",args:{initialScreen:"player",initialState:N,initialRun:{...re,step:1,elapsed:151,completed:["1689"]}},parameters:M("858-15747")},it={name:"2.5 · Отжимания от стены",args:{initialScreen:"player",initialState:N,initialRun:{...re,step:2,elapsed:340,completed:["1689","3132"]}},parameters:M("858-15810")},ot={name:"2.6 · Подъём на носки",args:{initialScreen:"player",initialState:N,initialRun:{...re,step:3,elapsed:552,completed:["1689","3132","0659"]}},parameters:M("858-15874")},ut={name:"2.7 · Упражнение на время",args:{initialState:N,initialScreen:"player",initialRun:{...re,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},lt={name:"2.18 · Пауза",args:{initialState:N,initialScreen:"player",initialSheet:"pause",initialRun:{...re,step:4,left:14,elapsed:1025,completed:["1689","3132","0659","1373"]}}},ct={name:"2.13 · Тренировка загружается",args:{initialState:N,initialScreen:"player",initialRun:re,mediaState:"loading"}},dt={name:"2.12 · Тренировка не загрузилась",args:{initialState:N,initialScreen:"player",initialRun:re,mediaState:"error"}},mt={name:"2.8 · Результат и оценка",args:{initialState:nn,initialScreen:"result",initialRun:Ds(["1689","3132","0659","1373","1407"])}},pt={name:"2.9 · Занятие выполнено",args:{initialState:nn}},ht={name:"2.14 · Занятие без выполнения",args:{initialState:{...N,history:[{day:X,key:"body-20",completed:0,total:5}]},initialScreen:"result",initialRun:Ds([])}},ft={name:"2.15 · Частично выполнено",args:{initialState:{...N,history:[{day:X,key:"body-20",completed:2,total:5}]},initialScreen:"result",initialRun:Ds(["1689","3132"])}},yt={name:"3.2 · Свободный день",args:{initialState:N,initialScreen:"month",initialSelected:"2026-12-07"},parameters:M("846-14190")},gt={name:"3.13 · Выбран свободный день",args:{initialState:N,initialSelected:"2026-12-05"}},xt={name:"3.11 · Следующая неделя",args:{initialState:N,initialSelected:"2026-12-10"}},kt={name:"4.1 · Управление занятием",args:{initialState:N,initialSheet:"manage"}},Le={name:"4.2 · Перенос занятия",args:{initialState:N,initialSheet:"move"}},St={name:"6.3 · Техника упражнения",args:{initialState:N,initialScreen:"complex",initialView:an,initialSheet:"technique:1689"},parameters:{...M("230-7284"),hideStatus:!0}},vt={name:"Безопасные отступы VK",args:{initialState:N,insets:{top:44,bottom:34}}},wt={name:"Широкое окно",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:"100vh"},children:e.jsx(t,{})})],args:{initialState:N,wide:!0,insets:{top:0,bottom:0}}},Ie={name:"9.1 · Профиль",args:{initialScreen:"profile",initialState:N},parameters:M("230-9759")},jt={name:"9.1 · Профиль с заполненными данными",args:{initialScreen:"profile",initialState:sn}},Et={name:"9.2 · Физические ограничения не указаны",args:{initialScreen:"limits"}},bt={name:"9.3–9.4 · Ввод физических ограничений",args:{initialScreen:"edit-limit"}},Dt={name:"9.5 · Физические ограничения указаны",args:{initialScreen:"limits",initialState:sn}},Ct={name:"9.6 · Ограничений нет",args:{initialScreen:"limits",initialState:{limits:""}}},Bt={name:"9.7 · Измерений пока нет",args:{initialScreen:"measurements"}},Ft={name:"9.8 · Изменение измерений",args:{initialScreen:"edit-measurements"}},Nt={name:"9.9 · Измерения сохранены",args:{initialScreen:"measurements",initialState:sn}},Oe={name:"8.1 · Уведомления · есть непрочитанные",args:{initialScreen:"reminders",initialState:Xi},parameters:M("230-5320")},_t={name:"8.2 · Настройки напоминаний",args:{initialScreen:"reminder-settings",initialState:N}},Rt={name:"8.3 · Напоминания выключены",args:{initialScreen:"reminders",initialState:{reminderMode:"off"}}},Pt={name:"8.4 · Нет ближайших напоминаний",args:{initialScreen:"reminders"}},Mt={name:"1.12 · Шторка выбора напоминаний",args:{initialSheet:"reminder-mode",initialState:N}},At={name:"4.7 · Напоминание о переносе",args:{initialScreen:"reminders",initialState:{...N,moved:{[X]:"2026-12-06"},reminderUpdates:[{id:"move-demo",type:"moved",from:X,to:"2026-12-06",created:X}]}}},Tt={name:"4.11 · Напоминание об отмене",args:{initialScreen:"reminders",initialState:{...N,cancelled:[X],reminderUpdates:[{id:"cancel-demo",type:"cancelled",from:X,to:null,created:X}]}}},Lt={name:"2.16 · Продолжение частично выполненной тренировки",args:{initialState:{...N,history:[{day:X,key:"body-20",completed:2,total:5,checkpoint:{step:2,phase:"work",left:null,reps:6,elapsed:232,completed:["1689","3132"]}}]}}},It={name:"Плеер на компактном экране · нижняя граница прокрутки",parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{height:560,maxWidth:360},children:e.jsx(t,{})})],args:{...Te.args,insets:{top:0,bottom:16}}},Ot={name:"1.18 · Ещё одно занятие на сегодня",args:{initialState:N,initialSheet:"add"},parameters:M("997-17653")},Wt={name:"1.19 · Два занятия сегодня",args:{initialState:bs},parameters:M("998-17994")},Vt={name:"1.20 · Несколько занятий · месяц и док дня",args:{initialState:bs,initialScreen:"month"},parameters:M("1003-18848")},Yt={name:"2.8.3 · Результат и следующее занятие",args:{initialState:{...bs,history:nn.history},initialScreen:"result",initialRun:Ds(["1689","3132","0659","1373","1407"])},parameters:M("998-18257")},Ht={name:"3.18 · Разовое занятие на выбранную дату",args:{initialState:N,initialSelected:"2026-12-05",initialSheet:"add"},parameters:M("997-17799")},qt={name:"3.19 · Разовое занятие добавлено",args:{initialSelected:"2026-12-05",initialState:{...N,addedSessions:{"2026-12-05":[{...qe,key:"body-20",reminder:"09:00"}]}}},parameters:M("998-18362")},Ut={name:"3.20 · Два пропущенных занятия",args:{today:"2026-12-11",initialSelected:"2026-12-10",initialState:{...N,addedSessions:{"2026-12-10":[qe]}}},parameters:M("998-18534")},Kt={name:"4.6 · Перенос на день с другим занятием",args:Le.args,parameters:M("229-1867"),play:async({canvas:t,userEvent:s})=>{const n=await t.findByRole("button",{name:"Пт 4 1 занятие"});await s.click(n),n.blur()}},zt={name:"4.8 · Подтверждение отмены занятия",args:{...Me.args,initialSheet:"confirm-cancel"},parameters:M("229-2669")},ce={name:"6.14 · Подборки · все комплексы",args:{initialScreen:"explore",initialState:N},parameters:M("230-8721")},$t={name:"6.15 · Подборки · до 10 минут",args:{...ce.args,initialFilter:10},parameters:M("230-9515")},Xt={name:"6.16 · Подборки · баланс",args:{...ce.args,initialFilter:"balance"},parameters:M("230-9611")},Jt={name:"6.18 · Сортировка подборок",args:{...ce.args,initialSheet:"sort"},parameters:M("996-17708")},Gt={name:"8.5 · Все уведомления прочитаны",args:Oe.args,parameters:M("1002-18873"),play:async({canvas:t,userEvent:s})=>{await s.click(await t.findByRole("button",{name:"Прочитать все"})),await t.findByText("Все уведомления прочитаны")}},Qt={name:"9.10 · Расписание из профиля",args:{...Ie.args,initialSheet:"schedule"},parameters:M("999-18599")},Zt={name:"1.6 · Первое разовое занятие",args:{initialState:{},initialSheet:"add"},parameters:M("230-8213")},es={name:"1.7 · Разовое занятие сегодня добавлено",args:{initialState:{addedSessions:{[X]:[{...qe,key:"body-20",reminder:"09:00"}]}}},parameters:M("230-8361")},ts={name:"4.9 · Занятие отменено",args:{initialState:{...N,cancelled:[X],fresh:!1}},parameters:M("230-45")},ss={name:"6.17 · Как выбрать комплекс",args:{...ce.args,initialSheet:"collection-help"},parameters:M("230-9707")},ns={name:"7.1 · Сохранённые комплексы",args:{initialScreen:"saved",initialState:{...N,saved:["body-20","balance-10"]}},parameters:M("230-5182")},as={name:"7.3 · Сохранённых комплексов пока нет",args:{initialScreen:"saved"},parameters:M("230-5287")},rs={name:"7.2 · Последний комплекс убран",args:{initialScreen:"saved",initialState:{...N,saved:["body-20"]}},parameters:M("230-5251"),play:async({canvas:t,userEvent:s})=>{await s.click(await t.findByRole("button",{name:"Убрать из сохранённых: Занятие на всё тело"})),await t.findByText("Пока ничего не сохранено")}},ma={parameters:{phone:!1},decorators:[t=>e.jsx("div",{style:{width:"min(100vw, 360px)",height:594},children:e.jsx(t,{})})]},pa="2026-12-08",Ji={day:pa,key:"balance-15",completed:3,total:4,checkpoint:{step:3,phase:"work",left:12,reps:null,elapsed:494,completed:["1368","1689","1373"]}},ha={today:pa,initialScreen:"month",insets:{top:42,bottom:34},initialState:{schedule:{days:[1,4],key:"balance-15"},history:[Ji]}},is={name:"2.17 · Месяц · продолжить или добавить",args:ha,parameters:M("859-16672")},os={...ma,name:"2.17 · Месяц · частичное занятие на компактном экране",args:ha},fa={...bs,addedSessions:{[X]:[qe,{id:"extra-short",key:"body-10",reminder:"off",oneOff:!0}]}},us={name:"1.20 · Три занятия · статистика над списком",args:{initialState:fa},parameters:M("1040-78")},ls={...ma,name:"1.20 · Три занятия · прокрутка под календарём",args:{initialScreen:"month",initialState:fa,insets:{top:42,bottom:34}}},cs={name:"1.8 → 1.18 · Добавить занятие сразу после сохранения плана",args:{initialState:{}},play:async({canvas:t,userEvent:s})=>{await s.click(await t.findByRole("button",{name:"Составить расписание"})),await s.click(await t.findByRole("button",{name:"Сохранить расписание"})),await t.findByRole("heading",{name:"План готов"}),await s.click(await t.findByRole("button",{name:"Добавить ещё занятие"})),await t.findByRole("dialog",{name:"Ещё одно занятие"})}},mo=["Welcome","FirstVisit","Schedule","Today","PlanReady","Month","Pick","SchedulePicker","Complex","ComplexExercises","Player","Rest","Squat","WallPushUp","CalfRaises","Timer","Pause","PlayerLoading","PlayerError","Result","TodayDone","None","Partial","RestDay","FreeDay","NextWeek","Manage","Move","Technique","VkInsets","Wide","Profile","ProfileSaved","LimitsEmpty","LimitsEdit","LimitsSaved","LimitsNone","MeasurementsEmpty","MeasurementsEdit","MeasurementsSaved","Reminders","ReminderSettings","RemindersOff","RemindersEmpty","ReminderMode","ReminderMoved","ReminderCancelled","TodayPartial","ExerciseElastic","AddToday","DoubleToday","DoubleMonth","ResultNext","AddFuture","AddedFuture","DoubleMissed","MoveOccupied","CancelWorkout","Explore","ExploreShort","ExploreBalance","ExploreSort","RemindersRead","ProfileSchedule","FirstOneOff","FirstOneOffAdded","CancelledDay","ExploreHelp","Saved","SavedEmpty","SavedRemoved","MonthPartial","MonthPartialCompact","TripleToday","TripleMonthCompact","AddAfterSchedule"];Je.parameters={...Je.parameters,docs:{...Je.parameters?.docs,source:{originalSource:`{
  name: '1.1 · Первый вход',
  args: {
    initialScreen: 'welcome'
  },
  parameters: layout('225-46')
}`,...Je.parameters?.docs?.source}}};Ge.parameters={...Ge.parameters,docs:{...Ge.parameters?.docs,source:{originalSource:`{
  name: '1.2 · Главная до настройки',
  args: {
    initialState: {}
  }
}`,...Ge.parameters?.docs?.source}}};Qe.parameters={...Qe.parameters,docs:{...Qe.parameters?.docs,source:{originalSource:`{
  name: '1.3 · Расписание · выбран сегодняшний день',
  args: {
    initialState: {},
    initialSheet: 'schedule'
  }
}`,...Qe.parameters?.docs?.source}}};Me.parameters={...Me.parameters,docs:{...Me.parameters?.docs,source:{originalSource:`{
  name: '1.4 · Сегодня и завтра',
  args: {
    initialState: withPlan
  },
  parameters: layout('229-362')
}`,...Me.parameters?.docs?.source}}};Ze.parameters={...Ze.parameters,docs:{...Ze.parameters?.docs,source:{originalSource:`{
  name: '1.8 · План готов',
  args: {
    initialState: fresh
  }
}`,...Ze.parameters?.docs?.source}}};et.parameters={...et.parameters,docs:{...et.parameters?.docs,source:{originalSource:`{
  name: '1.9 · Месяц',
  args: {
    initialState: withPlan,
    initialScreen: 'month'
  }
}`,...et.parameters?.docs?.source}}};tt.parameters={...tt.parameters,docs:{...tt.parameters?.docs,source:{originalSource:`{
  name: '1.13 · Подбор комплекса',
  args: {
    initialState: {},
    initialSheet: 'pick'
  }
}`,...tt.parameters?.docs?.source}}};st.parameters={...st.parameters,docs:{...st.parameters?.docs,source:{originalSource:`{
  name: '1.17 · Комплексы для расписания',
  args: {
    initialScreen: 'schedule-picker',
    initialState: withPlan
  },
  parameters: layout('230-7038')
}`,...st.parameters?.docs?.source}}};Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  name: '2.1 · Комплекс',
  args: {
    initialState: withPlan,
    initialScreen: 'complex',
    initialView: scheduled
  },
  parameters: layout('849-15315')
}`,...Ae.parameters?.docs?.source}}};nt.parameters={...nt.parameters,docs:{...nt.parameters?.docs,source:{originalSource:`{
  name: '2.11 · Комплекс · прокрутка до упражнений',
  args: Complex.args,
  parameters: layout('849-15430'),
  play: ({
    canvasElement
  }) => {
    const list = canvasElement.querySelector('.wk-complex__scroll');
    if (list) list.scrollTop = list.scrollHeight;
  }
}`,...nt.parameters?.docs?.source}}};Te.parameters={...Te.parameters,docs:{...Te.parameters?.docs,source:{originalSource:`{
  name: '2.2 · Упражнение на повторы',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run
  }
}`,...Te.parameters?.docs?.source}}};at.parameters={...at.parameters,docs:{...at.parameters?.docs,source:{originalSource:`{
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
}`,...at.parameters?.docs?.source}}};rt.parameters={...rt.parameters,docs:{...rt.parameters?.docs,source:{originalSource:`{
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
}`,...rt.parameters?.docs?.source}}};it.parameters={...it.parameters,docs:{...it.parameters?.docs,source:{originalSource:`{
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
}`,...it.parameters?.docs?.source}}};ot.parameters={...ot.parameters,docs:{...ot.parameters?.docs,source:{originalSource:`{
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
}`,...ot.parameters?.docs?.source}}};ut.parameters={...ut.parameters,docs:{...ut.parameters?.docs,source:{originalSource:`{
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
}`,...ut.parameters?.docs?.source}}};lt.parameters={...lt.parameters,docs:{...lt.parameters?.docs,source:{originalSource:`{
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
}`,...lt.parameters?.docs?.source}}};ct.parameters={...ct.parameters,docs:{...ct.parameters?.docs,source:{originalSource:`{
  name: '2.13 · Тренировка загружается',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'loading'
  }
}`,...ct.parameters?.docs?.source}}};dt.parameters={...dt.parameters,docs:{...dt.parameters?.docs,source:{originalSource:`{
  name: '2.12 · Тренировка не загрузилась',
  args: {
    initialState: withPlan,
    initialScreen: 'player',
    initialRun: run,
    mediaState: 'error'
  }
}`,...dt.parameters?.docs?.source}}};mt.parameters={...mt.parameters,docs:{...mt.parameters?.docs,source:{originalSource:`{
  name: '2.8 · Результат и оценка',
  args: {
    initialState: doneToday,
    initialScreen: 'result',
    initialRun: finished(['1689', '3132', '0659', '1373', '1407'])
  }
}`,...mt.parameters?.docs?.source}}};pt.parameters={...pt.parameters,docs:{...pt.parameters?.docs,source:{originalSource:`{
  name: '2.9 · Занятие выполнено',
  args: {
    initialState: doneToday
  }
}`,...pt.parameters?.docs?.source}}};ht.parameters={...ht.parameters,docs:{...ht.parameters?.docs,source:{originalSource:`{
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
}`,...ht.parameters?.docs?.source}}};ft.parameters={...ft.parameters,docs:{...ft.parameters?.docs,source:{originalSource:`{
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
}`,...ft.parameters?.docs?.source}}};yt.parameters={...yt.parameters,docs:{...yt.parameters?.docs,source:{originalSource:`{
  name: '3.2 · Свободный день',
  args: {
    initialState: withPlan,
    initialScreen: 'month',
    initialSelected: '2026-12-07'
  },
  parameters: layout('846-14190')
}`,...yt.parameters?.docs?.source}}};gt.parameters={...gt.parameters,docs:{...gt.parameters?.docs,source:{originalSource:`{
  name: '3.13 · Выбран свободный день',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05'
  }
}`,...gt.parameters?.docs?.source}}};xt.parameters={...xt.parameters,docs:{...xt.parameters?.docs,source:{originalSource:`{
  name: '3.11 · Следующая неделя',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-10'
  }
}`,...xt.parameters?.docs?.source}}};kt.parameters={...kt.parameters,docs:{...kt.parameters?.docs,source:{originalSource:`{
  name: '4.1 · Управление занятием',
  args: {
    initialState: withPlan,
    initialSheet: 'manage'
  }
}`,...kt.parameters?.docs?.source}}};Le.parameters={...Le.parameters,docs:{...Le.parameters?.docs,source:{originalSource:`{
  name: '4.2 · Перенос занятия',
  args: {
    initialState: withPlan,
    initialSheet: 'move'
  }
}`,...Le.parameters?.docs?.source}}};St.parameters={...St.parameters,docs:{...St.parameters?.docs,source:{originalSource:`{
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
}`,...St.parameters?.docs?.source}}};vt.parameters={...vt.parameters,docs:{...vt.parameters?.docs,source:{originalSource:`{
  name: 'Безопасные отступы VK',
  args: {
    initialState: withPlan,
    insets: {
      top: 44,
      bottom: 34
    }
  }
}`,...vt.parameters?.docs?.source}}};wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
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
}`,...wt.parameters?.docs?.source}}};Ie.parameters={...Ie.parameters,docs:{...Ie.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль',
  args: {
    initialScreen: 'profile',
    initialState: withPlan
  },
  parameters: layout('230-9759')
}`,...Ie.parameters?.docs?.source}}};jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  name: '9.1 · Профиль с заполненными данными',
  args: {
    initialScreen: 'profile',
    initialState: health
  }
}`,...jt.parameters?.docs?.source}}};Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
  name: '9.2 · Физические ограничения не указаны',
  args: {
    initialScreen: 'limits'
  }
}`,...Et.parameters?.docs?.source}}};bt.parameters={...bt.parameters,docs:{...bt.parameters?.docs,source:{originalSource:`{
  name: '9.3–9.4 · Ввод физических ограничений',
  args: {
    initialScreen: 'edit-limit'
  }
}`,...bt.parameters?.docs?.source}}};Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
  name: '9.5 · Физические ограничения указаны',
  args: {
    initialScreen: 'limits',
    initialState: health
  }
}`,...Dt.parameters?.docs?.source}}};Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
  name: '9.6 · Ограничений нет',
  args: {
    initialScreen: 'limits',
    initialState: {
      limits: ''
    }
  }
}`,...Ct.parameters?.docs?.source}}};Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  name: '9.7 · Измерений пока нет',
  args: {
    initialScreen: 'measurements'
  }
}`,...Bt.parameters?.docs?.source}}};Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  name: '9.8 · Изменение измерений',
  args: {
    initialScreen: 'edit-measurements'
  }
}`,...Ft.parameters?.docs?.source}}};Nt.parameters={...Nt.parameters,docs:{...Nt.parameters?.docs,source:{originalSource:`{
  name: '9.9 · Измерения сохранены',
  args: {
    initialScreen: 'measurements',
    initialState: health
  }
}`,...Nt.parameters?.docs?.source}}};Oe.parameters={...Oe.parameters,docs:{...Oe.parameters?.docs,source:{originalSource:`{
  name: '8.1 · Уведомления · есть непрочитанные',
  args: {
    initialScreen: 'reminders',
    initialState: notificationExamples
  },
  parameters: layout('230-5320')
}`,...Oe.parameters?.docs?.source}}};_t.parameters={..._t.parameters,docs:{..._t.parameters?.docs,source:{originalSource:`{
  name: '8.2 · Настройки напоминаний',
  args: {
    initialScreen: 'reminder-settings',
    initialState: withPlan
  }
}`,..._t.parameters?.docs?.source}}};Rt.parameters={...Rt.parameters,docs:{...Rt.parameters?.docs,source:{originalSource:`{
  name: '8.3 · Напоминания выключены',
  args: {
    initialScreen: 'reminders',
    initialState: {
      reminderMode: 'off'
    }
  }
}`,...Rt.parameters?.docs?.source}}};Pt.parameters={...Pt.parameters,docs:{...Pt.parameters?.docs,source:{originalSource:`{
  name: '8.4 · Нет ближайших напоминаний',
  args: {
    initialScreen: 'reminders'
  }
}`,...Pt.parameters?.docs?.source}}};Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
  name: '1.12 · Шторка выбора напоминаний',
  args: {
    initialSheet: 'reminder-mode',
    initialState: withPlan
  }
}`,...Mt.parameters?.docs?.source}}};At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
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
}`,...At.parameters?.docs?.source}}};Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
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
}`,...Tt.parameters?.docs?.source}}};Lt.parameters={...Lt.parameters,docs:{...Lt.parameters?.docs,source:{originalSource:`{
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
}`,...Lt.parameters?.docs?.source}}};It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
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
}`,...It.parameters?.docs?.source}}};Ot.parameters={...Ot.parameters,docs:{...Ot.parameters?.docs,source:{originalSource:`{
  name: '1.18 · Ещё одно занятие на сегодня',
  args: {
    initialState: withPlan,
    initialSheet: 'add'
  },
  parameters: layout('997-17653')
}`,...Ot.parameters?.docs?.source}}};Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  name: '1.19 · Два занятия сегодня',
  args: {
    initialState: doubleToday
  },
  parameters: layout('998-17994')
}`,...Wt.parameters?.docs?.source}}};Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Несколько занятий · месяц и док дня',
  args: {
    initialState: doubleToday,
    initialScreen: 'month'
  },
  parameters: layout('1003-18848')
}`,...Vt.parameters?.docs?.source}}};Yt.parameters={...Yt.parameters,docs:{...Yt.parameters?.docs,source:{originalSource:`{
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
}`,...Yt.parameters?.docs?.source}}};Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  name: '3.18 · Разовое занятие на выбранную дату',
  args: {
    initialState: withPlan,
    initialSelected: '2026-12-05',
    initialSheet: 'add'
  },
  parameters: layout('997-17799')
}`,...Ht.parameters?.docs?.source}}};qt.parameters={...qt.parameters,docs:{...qt.parameters?.docs,source:{originalSource:`{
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
}`,...qt.parameters?.docs?.source}}};Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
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
}`,...Ut.parameters?.docs?.source}}};Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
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
}`,...Kt.parameters?.docs?.source}}};zt.parameters={...zt.parameters,docs:{...zt.parameters?.docs,source:{originalSource:`{
  name: '4.8 · Подтверждение отмены занятия',
  args: {
    ...Today.args,
    initialSheet: 'confirm-cancel'
  },
  parameters: layout('229-2669')
}`,...zt.parameters?.docs?.source}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  name: '6.14 · Подборки · все комплексы',
  args: {
    initialScreen: 'explore',
    initialState: withPlan
  },
  parameters: layout('230-8721')
}`,...ce.parameters?.docs?.source}}};$t.parameters={...$t.parameters,docs:{...$t.parameters?.docs,source:{originalSource:`{
  name: '6.15 · Подборки · до 10 минут',
  args: {
    ...Explore.args,
    initialFilter: 10
  },
  parameters: layout('230-9515')
}`,...$t.parameters?.docs?.source}}};Xt.parameters={...Xt.parameters,docs:{...Xt.parameters?.docs,source:{originalSource:`{
  name: '6.16 · Подборки · баланс',
  args: {
    ...Explore.args,
    initialFilter: 'balance'
  },
  parameters: layout('230-9611')
}`,...Xt.parameters?.docs?.source}}};Jt.parameters={...Jt.parameters,docs:{...Jt.parameters?.docs,source:{originalSource:`{
  name: '6.18 · Сортировка подборок',
  args: {
    ...Explore.args,
    initialSheet: 'sort'
  },
  parameters: layout('996-17708')
}`,...Jt.parameters?.docs?.source}}};Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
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
}`,...Gt.parameters?.docs?.source}}};Qt.parameters={...Qt.parameters,docs:{...Qt.parameters?.docs,source:{originalSource:`{
  name: '9.10 · Расписание из профиля',
  args: {
    ...Profile.args,
    initialSheet: 'schedule'
  },
  parameters: layout('999-18599')
}`,...Qt.parameters?.docs?.source}}};Zt.parameters={...Zt.parameters,docs:{...Zt.parameters?.docs,source:{originalSource:`{
  name: '1.6 · Первое разовое занятие',
  args: {
    initialState: {},
    initialSheet: 'add'
  },
  parameters: layout('230-8213')
}`,...Zt.parameters?.docs?.source}}};es.parameters={...es.parameters,docs:{...es.parameters?.docs,source:{originalSource:`{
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
}`,...es.parameters?.docs?.source}}};ts.parameters={...ts.parameters,docs:{...ts.parameters?.docs,source:{originalSource:`{
  name: '4.9 · Занятие отменено',
  args: {
    initialState: {
      ...withPlan,
      cancelled: [today],
      fresh: false
    }
  },
  parameters: layout('230-45')
}`,...ts.parameters?.docs?.source}}};ss.parameters={...ss.parameters,docs:{...ss.parameters?.docs,source:{originalSource:`{
  name: '6.17 · Как выбрать комплекс',
  args: {
    ...Explore.args,
    initialSheet: 'collection-help'
  },
  parameters: layout('230-9707')
}`,...ss.parameters?.docs?.source}}};ns.parameters={...ns.parameters,docs:{...ns.parameters?.docs,source:{originalSource:`{
  name: '7.1 · Сохранённые комплексы',
  args: {
    initialScreen: 'saved',
    initialState: {
      ...withPlan,
      saved: ['body-20', 'balance-10']
    }
  },
  parameters: layout('230-5182')
}`,...ns.parameters?.docs?.source}}};as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  name: '7.3 · Сохранённых комплексов пока нет',
  args: {
    initialScreen: 'saved'
  },
  parameters: layout('230-5287')
}`,...as.parameters?.docs?.source}}};rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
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
}`,...rs.parameters?.docs?.source}}};is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  name: '2.17 · Месяц · продолжить или добавить',
  args: compactMonth,
  parameters: layout('859-16672')
}`,...is.parameters?.docs?.source}}};os.parameters={...os.parameters,docs:{...os.parameters?.docs,source:{originalSource:`{
  ...compactPhone,
  name: '2.17 · Месяц · частичное занятие на компактном экране',
  args: compactMonth
}`,...os.parameters?.docs?.source}}};us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
  name: '1.20 · Три занятия · статистика над списком',
  args: {
    initialState: triple
  },
  parameters: layout('1040-78')
}`,...us.parameters?.docs?.source}}};ls.parameters={...ls.parameters,docs:{...ls.parameters?.docs,source:{originalSource:`{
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
}`,...ls.parameters?.docs?.source}}};cs.parameters={...cs.parameters,docs:{...cs.parameters?.docs,source:{originalSource:`{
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
}`,...cs.parameters?.docs?.source}}};export{cs as AddAfterSchedule,Ht as AddFuture,Ot as AddToday,qt as AddedFuture,ot as CalfRaises,zt as CancelWorkout,ts as CancelledDay,Ae as Complex,nt as ComplexExercises,Ut as DoubleMissed,Vt as DoubleMonth,Wt as DoubleToday,It as ExerciseElastic,ce as Explore,Xt as ExploreBalance,ss as ExploreHelp,$t as ExploreShort,Jt as ExploreSort,Zt as FirstOneOff,es as FirstOneOffAdded,Ge as FirstVisit,gt as FreeDay,bt as LimitsEdit,Et as LimitsEmpty,Ct as LimitsNone,Dt as LimitsSaved,kt as Manage,Ft as MeasurementsEdit,Bt as MeasurementsEmpty,Nt as MeasurementsSaved,et as Month,is as MonthPartial,os as MonthPartialCompact,Le as Move,Kt as MoveOccupied,xt as NextWeek,ht as None,ft as Partial,lt as Pause,tt as Pick,Ze as PlanReady,Te as Player,dt as PlayerError,ct as PlayerLoading,Ie as Profile,jt as ProfileSaved,Qt as ProfileSchedule,Tt as ReminderCancelled,Mt as ReminderMode,At as ReminderMoved,_t as ReminderSettings,Oe as Reminders,Pt as RemindersEmpty,Rt as RemindersOff,Gt as RemindersRead,at as Rest,yt as RestDay,mt as Result,Yt as ResultNext,ns as Saved,as as SavedEmpty,rs as SavedRemoved,Qe as Schedule,st as SchedulePicker,rt as Squat,St as Technique,ut as Timer,Me as Today,pt as TodayDone,Lt as TodayPartial,ls as TripleMonthCompact,us as TripleToday,vt as VkInsets,it as WallPushUp,Je as Welcome,wt as Wide,mo as __namedExportsOrder,co as default};
