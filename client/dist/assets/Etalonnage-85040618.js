import{c as f,u as k,r as l,j as e,g as N,d as E,D as q,x as y,L as A,z as C,A as R,R as L,P as F,s as O,M as B}from"./index-eea8938a.js";import{S as X,a as u}from"./autoplay-a91c00a2.js";import{A as _}from"./autoplay-0ad5384d.js";import{E as V}from"./effect-fade-b8050fe2.js";import{S as Y,a as Z}from"./SEOHead-2e025d2d.js";import{A as m}from"./activity-a09be36e.js";import{S as w}from"./shield-1aaf0bbe.js";import{Z as T}from"./zap-77109087.js";import{T as $}from"./thermometer-2622c26f.js";import{R as W}from"./ruler-dbc9463c.js";import{C as t}from"./circle-check-big-2bbfd0a2.js";import{F as G}from"./flame-5ccedae6.js";import{B as H}from"./building-2-2eb6b5f5.js";import{F as K}from"./factory-0341c42b.js";import{A as U}from"./arrow-right-7c7ddb77.js";/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=[["path",{d:"M4.5 3h15",key:"c7n0jr"}],["path",{d:"M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3",key:"m1uhx7"}],["path",{d:"M6 14h12",key:"4cwo0f"}]],Q=f("beaker",J);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],z=f("target",ee);/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["circle",{cx:"12",cy:"5",r:"3",key:"rqqgnr"}],["path",{d:"M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z",key:"56o5sh"}]],S=f("weight",ae),se=`
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@500;700&display=swap');

.mm-container-box {
  width: 100%;
  height: 450px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  font-family: 'Rajdhani', sans-serif;
  cursor: grab;
}

.mm-container-box:active { cursor: grabbing; }

.mm-container-box::before {
  content:'';
  position:absolute; inset:0;
  background-image:
    linear-gradient(rgba(253,185,19,.03) 1px,transparent 1px),
    linear-gradient(90deg,rgba(253,185,19,.03) 1px,transparent 1px);
  background-size:40px 40px;
  pointer-events:none;
}

/* ── Scene ── */
.mm-scene {
  perspective: 1200px;
  scale: 1.1;
}

.mm-body {
  width: 200px;
  height: 320px;
  border-radius: 18px 18px 28px 28px;
  background: linear-gradient(160deg, #FDB913 0%, #e0a010 60%, #c58d0d 100%);
  box-shadow:
    0 0 0 2px #d49a0e,
    0 30px 80px rgba(0,0,0,.5),
    inset 0 1px 0 rgba(255,255,255,.3);
  position: relative;
  transform-style: preserve-3d;
  transform: rotateY(var(--ry,0deg)) rotateX(var(--rx,0deg));
  transition: transform .05s linear;
  user-select: none;
}

/* Display */
.mm-display {
  position: absolute;
  top: 14px; left: 50%;
  transform: translateX(-50%);
  width: 140px; height: 42px;
  background: #b8c8a0;
  border-radius: 6px;
  border: 3px solid #6c4b00;
  box-shadow: inset 0 2px 8px rgba(0,0,0,.3), 0 2px 4px rgba(0,0,0,.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.mm-display-inner {
  font-family: 'Share Tech Mono', monospace;
  font-size: 22px;
  color: #1a2a10;
  letter-spacing: 3px;
  transition: all .3s ease;
}

/* Dial area */
.mm-dial-area {
  position: absolute;
  top: 70px; left: 50%;
  transform: translateX(-50%);
  width: 160px; height: 160px;
}

.mm-range-ring {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 2px solid #a67300;
  background: #1a1a1a;
}

.mm-range-labels {
  position: absolute; inset: -10px;
}
.mm-range-label {
  position: absolute;
  font-size: 5.5px;
  color: #2a2a2a;
  font-weight: 700;
  white-space: nowrap;
  transform-origin: center;
}

/* Knob */
.mm-knob {
  position: absolute;
  top: 50%; left: 50%;
  width: 72px; height: 72px;
  transform: translate(-50%,-50%) rotate(var(--kdeg,0deg));
  border-radius: 50%;
  background: radial-gradient(circle at 38% 38%, #333 0%, #111 60%, #000 100%);
  box-shadow: 0 4px 12px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,0.1);
  transition: transform .5s cubic-bezier(.34,1.56,.64,1);
  z-index: 10;
}
.mm-knob::after {
  content:'';
  position:absolute; top:8px; left:50%; transform:translateX(-50%);
  width:4px; height:10px; background:white; border-radius:2px;
}

/* Ports */
.mm-ports {
  position: absolute; top: 245px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 10px;
}
.mm-port {
  width: 14px; height: 14px; border-radius: 50%; border: 2px solid #555; background: #222;
}
.mm-port::after {
  content: attr(data-label); position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%);
  font-size: 5px; color: #444; font-weight: 700; white-space: nowrap; font-family: 'Rajdhani', sans-serif;
}
.mm-port.port-10a { border-color: #933; }
.mm-port.port-v  { border-color: #550; }
.mm-port.port-com { border-color: #333; }

.mm-brand {
  position: absolute; bottom: 14px; right: 10px; text-align: right; line-height: 1.15;
}
.mm-brand span { display: block; font-size: 8px; font-weight: 800; color: #333; }

.mm-visual-badge {
  position: absolute; top: 24px; right: 24px; background: var(--second-color);
  color: var(--primary-color); padding: 8px 20px; border-radius: 100px;
  font-weight: 800; font-size: 0.75rem; letter-spacing: 1px;
}
`,ne=[{text:"1000",ang:-148,r:72},{text:"200",ang:-133,r:72},{text:"20",ang:-120,r:72},{text:"OFF",ang:-155,r:68},{text:"750",ang:175,r:72},{text:"200",ang:162,r:72},{text:"hFE",ang:80,r:72},{text:"►|",ang:65,r:72},{text:"200",ang:50,r:72},{text:"10A",ang:96,r:72}];function te(){const{t:a}=k(),[x,h]=l.useState(-15),[p,n]=l.useState(8),[r,j]=l.useState(-155),[v,I]=l.useState("188.8"),b=l.useRef(!1),g=l.useRef({x:0,y:0});l.useEffect(()=>{const s="mm3d-styles";if(!document.getElementById(s)){const i=document.createElement("style");i.id=s,i.textContent=se,document.head.appendChild(i)}},[]),l.useEffect(()=>{const s=setInterval(()=>{j(c=>(c+45)%360);const i=(Math.random()*200).toFixed(1);I(i)},2e3);return()=>clearInterval(s)},[]);const D=s=>{b.current=!0,g.current={x:s.clientX,y:s.clientY},s.currentTarget.setPointerCapture(s.pointerId)},M=s=>{if(!b.current)return;const i=s.clientX-g.current.x,c=s.clientY-g.current.y;h(o=>{const d=o+i*.4;return Math.max(-45,Math.min(45,d))}),n(o=>{const d=o-c*.3;return Math.max(-30,Math.min(30,d))}),g.current={x:s.clientX,y:s.clientY}},P=()=>b.current=!1;return e.jsx("div",{className:"mm-container-box",onPointerDown:D,onPointerMove:M,onPointerUp:P,onPointerLeave:P,children:e.jsx("div",{className:"mm-scene",children:e.jsxs("div",{className:"mm-body",style:{"--ry":x+"deg","--rx":p+"deg"},children:[e.jsx("div",{className:"mm-display",children:e.jsx("div",{className:"mm-display-inner",children:v})}),e.jsxs("div",{className:"mm-dial-area",children:[e.jsx("div",{className:"mm-range-ring"}),e.jsx("div",{className:"mm-range-labels",children:ne.map((s,i)=>{const c=s.ang*Math.PI/180,o=80+s.r*Math.cos(c),d=80+s.r*Math.sin(c);return e.jsx("span",{className:"mm-range-label",style:{left:o+"px",top:d+"px",transform:`translate(-50%,-50%) rotate(${s.ang+90}deg)`},children:s.text},i)})}),e.jsx("div",{className:"mm-knob",style:{"--kdeg":r+"deg"}})]}),e.jsxs("div",{className:"mm-ports",children:[e.jsx("div",{className:"mm-port port-10a","data-label":"10A"}),e.jsx("div",{className:"mm-port port-v","data-label":"VΩmA"}),e.jsx("div",{className:"mm-port port-com","data-label":"COM"})]}),e.jsxs("div",{className:"mm-brand",children:[e.jsx("span",{children:a("auto_digital")}),e.jsx("span",{children:a("auto_multimeter")})]})]})})})}N.registerPlugin(E);function Ne(){const{t:a}=k(),x=Z("Laboratoire National de Métrologie & Étalonnage (ISO/CEI 17025)","Services d'étalonnage, métrologie industrielle et vérification d'instruments de mesure certifiés ISO 17025 par ENIE.");l.useEffect(()=>{[".why-metrology-section",".our-labs-section",".equipments-section",".missions-section",".etal-services-section"].forEach(r=>{N.fromTo(r,{y:50,opacity:0},{y:0,opacity:1,duration:.8,scrollTrigger:{trigger:r,start:"top 85%"}})}),N.fromTo(".etal-domain-card, .mission-card",{y:40,opacity:0},{y:0,opacity:1,duration:.6,stagger:.1,scrollTrigger:{trigger:".our-labs-grid",start:"top 85%"}})},[]);const h=[{icon:e.jsx(m,{className:"card-icon"}),title:a("etalonnagePage.service1Title"),desc:a("etalonnagePage.service1Desc")},{icon:e.jsx(w,{className:"card-icon"}),title:a("etalonnagePage.service2Title"),desc:a("etalonnagePage.service2Desc")},{icon:e.jsx(T,{className:"card-icon"}),title:a("etalonnagePage.service3Title"),desc:a("etalonnagePage.service3Desc")},{icon:e.jsx(Q,{className:"card-icon"}),title:a("etalonnagePage.service4Title"),desc:a("etalonnagePage.service4Desc")},{icon:e.jsx(S,{className:"card-icon"}),title:a("etalonnagePage.service5Title"),desc:a("etalonnagePage.service5Desc")},{icon:e.jsx(q,{className:"card-icon"}),title:a("etalonnagePage.service6Title"),desc:a("etalonnagePage.service6Desc")},{icon:e.jsx($,{className:"card-icon"}),title:a("etalonnagePage.service7Title"),desc:a("etalonnagePage.service7Desc")},{icon:e.jsx(W,{className:"card-icon"}),title:a("etalonnagePage.service8Title"),desc:a("etalonnagePage.service8Desc")}],p=[{icon:e.jsx(T,{size:36}),title:a("etalonnagePage.lab1Title"),desc:a("etalonnagePage.lab1Desc"),items:[a("etalonnagePage.lab1Item1"),a("etalonnagePage.lab1Item2"),a("etalonnagePage.lab1Item3"),a("etalonnagePage.lab1Item4")]},{icon:e.jsx(y,{size:36}),title:a("etalonnagePage.lab2Title"),desc:a("etalonnagePage.lab2Desc"),items:[a("etalonnagePage.lab2Item1"),a("etalonnagePage.lab2Item2"),a("etalonnagePage.lab2Item3"),a("etalonnagePage.lab2Item4"),a("etalonnagePage.lab2Item5")]},{icon:e.jsx(S,{size:36}),title:a("etalonnagePage.lab3Title"),desc:a("etalonnagePage.lab3Desc"),items:[a("etalonnagePage.lab3Item1"),a("etalonnagePage.lab3Item2"),a("etalonnagePage.lab3Item3"),a("etalonnagePage.lab3Item4")]}];return e.jsxs("div",{className:"etal-page",children:[e.jsx(Y,{title:"Laboratoire de Métrologie & Étalonnage",description:"Seul laboratoire national en Algérie bénéficiant d'une accréditation ISO/CEI 17025. Étalonnage en électricité, pression, température, masses et pesage.",schemaData:x}),e.jsxs("section",{className:"etal-ultra-hero",children:[e.jsxs("div",{className:"etal-hero-bg",children:[e.jsx("div",{className:"etal-hero-media",style:{backgroundImage:"url('/images/etalonnages/cover.png')"}}),e.jsx("div",{className:"etal-hero-overlay"})]}),e.jsxs("div",{className:"etal-hero-content",children:[e.jsxs("h1",{className:"etal-hero-title",children:[a("etalonnagePage.unitTitle").split(" ").slice(0,-1).join(" ")," ",e.jsx("span",{className:"gold-accent",children:a("etalonnagePage.unitTitle").split(" ").slice(-1)})]}),e.jsxs("div",{className:"etal-hero-actions",children:[e.jsx(A,{to:"/contactnous",className:"etal-glass-btn primary",children:a("etalonnagePage.planIntervention")}),e.jsx("a",{href:"#labs",className:"etal-glass-btn secondary",children:a("etalonnagePage.ourLabsTitle")})]})]}),e.jsx("div",{className:"hero-premium-scroll",children:e.jsx("div",{className:"scroll-mouse",children:e.jsx("div",{className:"scroll-wheel"})})})]}),e.jsx("section",{className:"etal-intro-gallery-section",style:{overflow:"hidden"},children:e.jsxs("div",{className:"etal-intro-container container",children:[e.jsxs("div",{className:"etal-intro-text",children:[e.jsxs("h2",{children:[a("etalonnagePage.introTitle")," ",e.jsx("span",{children:a("etalonnagePage.introTitleAccent")})]}),e.jsx("p",{children:a("etalonnagePage.introDesc")}),e.jsxs("div",{className:"etal-intro-features",children:[e.jsxs("div",{className:"feat-item",children:[e.jsx(t,{size:16})," ",a("etalonnagePage.feat1")]}),e.jsxs("div",{className:"feat-item",children:[e.jsx(t,{size:16})," ",a("etalonnagePage.feat2")]}),e.jsxs("div",{className:"feat-item",children:[e.jsx(t,{size:16})," ",a("etalonnagePage.feat3")]})]})]}),e.jsx("div",{className:"etal-intro-gallery",children:e.jsxs(X,{modules:[_,V],effect:"fade",autoplay:{delay:3500,disableOnInteraction:!1},loop:!0,speed:1e3,className:"etal-gallery-swiper",children:[e.jsx(u,{children:e.jsxs("div",{className:"etal-slide-wrap",children:[e.jsx("img",{src:"/images/etalonnages/etalonnage01.png",alt:a("etalonnage.lab1")}),e.jsx("div",{className:"slide-overlay",children:e.jsx("span",{children:a("etalonnagePage.labOverlay1")})})]})}),e.jsx(u,{children:e.jsxs("div",{className:"etal-slide-wrap",children:[e.jsx("img",{src:"/images/etalonnages/etalonnage02.png",alt:a("etalonnage.lab2")}),e.jsx("div",{className:"slide-overlay",children:e.jsx("span",{children:a("etalonnagePage.labOverlay2")})})]})}),e.jsx(u,{children:e.jsxs("div",{className:"etal-slide-wrap",children:[e.jsx("img",{src:"/images/etalonnages/etalonnage03.png",alt:a("etalonnage.lab3")}),e.jsx("div",{className:"slide-overlay",children:e.jsx("span",{children:a("etalonnagePage.labOverlay3")})})]})})]})})]})}),e.jsx("section",{className:"why-metrology-section",children:e.jsxs("div",{className:"why-met-container",children:[e.jsxs("div",{className:"why-card",children:[e.jsxs("div",{className:"icon-header",children:[e.jsx(z,{className:"section-icon"}),e.jsx("h2",{children:a("etalonnagePage.whyCalibrateTitle")})]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.why1")]}),e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.why2")]}),e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.why3")]})]})]}),e.jsxs("div",{className:"why-card",children:[e.jsxs("div",{className:"icon-header",children:[e.jsx(C,{className:"section-icon"}),e.jsx("h2",{children:a("etalonnagePage.metrologyTitle")})]}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.metrology1")]}),e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.metrology2")]}),e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.metrology3")]}),e.jsxs("li",{children:[e.jsx(t,{size:18})," ",a("etalonnagePage.metrology4")]})]})]})]})}),e.jsxs("section",{className:"our-labs-section",id:"labs",children:[e.jsxs("div",{className:"etal-section-header",children:[e.jsx("span",{className:"etal-section-badge",children:a("etalonnagePage.porteeTechnique")}),e.jsxs("h2",{children:[a("etalonnagePage.ourLabsTitle").split(" ").slice(0,-1).join(" ")," ",e.jsx("span",{children:a("etalonnagePage.ourLabsTitle").split(" ").slice(-1)})]})]}),e.jsx("div",{className:"our-labs-grid",children:p.map((n,r)=>e.jsxs("div",{className:"etal-domain-card",children:[e.jsxs("div",{className:"domain-card-top",children:[e.jsx("div",{className:"domain-icon-wrap",children:n.icon}),e.jsx("h3",{children:n.title}),e.jsx("p",{children:n.desc})]}),e.jsx("div",{className:"domain-card-bottom",children:e.jsx("ul",{className:"domain-topics",children:n.items.map((j,v)=>e.jsxs("li",{className:"domain-topic-item",children:[e.jsx("span",{className:"domain-topic-dot"}),j]},v))})})]},r))})]}),e.jsx("section",{className:"equipments-section",children:e.jsxs("div",{className:"equip-container",children:[e.jsxs("div",{className:"equip-info",children:[e.jsx("h2",{children:a("etalonnagePage.equipmentsTitle")}),e.jsxs("div",{className:"equip-grid",children:[e.jsxs("div",{className:"equip-item",children:[e.jsx(m,{size:24,color:"var(--second-color)"}),e.jsx("span",{children:a("etalonnagePage.eq1")})]}),e.jsxs("div",{className:"equip-item",children:[e.jsx(m,{size:24,color:"var(--second-color)"}),e.jsx("span",{children:a("etalonnagePage.eq2")})]}),e.jsxs("div",{className:"equip-item",children:[e.jsx(m,{size:24,color:"var(--second-color)"}),e.jsx("span",{children:a("etalonnagePage.eq3")})]}),e.jsxs("div",{className:"equip-item",children:[e.jsx(m,{size:24,color:"var(--second-color)"}),e.jsx("span",{children:a("etalonnagePage.eq4")})]})]})]}),e.jsx("div",{className:"equip-visual-placeholder",children:e.jsx(te,{})})]})}),e.jsxs("section",{className:"missions-section",children:[e.jsxs("div",{className:"etal-section-header",children:[e.jsx("span",{className:"etal-section-badge",children:a("etalonnagePage.protocoles")}),e.jsx("h2",{children:a("etalonnagePage.missionsTitle")})]}),e.jsxs("div",{className:"missions-grid",children:[e.jsxs("div",{className:"mission-card",children:[e.jsx("div",{className:"mission-icon-box",children:e.jsx(z,{size:30})}),e.jsx("p",{children:a("etalonnagePage.miss1")})]}),e.jsxs("div",{className:"mission-card",children:[e.jsx("div",{className:"mission-icon-box",children:e.jsx(R,{size:30})}),e.jsx("p",{children:a("etalonnagePage.miss2")})]}),e.jsxs("div",{className:"mission-card",children:[e.jsx("div",{className:"mission-icon-box",children:e.jsx(w,{size:30})}),e.jsx("p",{children:a("etalonnagePage.miss3")})]})]})]}),e.jsxs("section",{className:"etal-services-section",id:"technical-details",children:[e.jsxs("div",{className:"etal-section-header",children:[e.jsx("span",{className:"etal-section-badge",children:a("etalonnagePage.porteeTechnique")}),e.jsxs("h2",{children:[a("etalonnagePage.domainesCompetences").split(" ").slice(0,-1).join(" ")," ",e.jsx("span",{children:a("etalonnagePage.domainesCompetences").split(" ").slice(-1)})]})]}),e.jsx("div",{className:"etal-services-grid",children:h.map((n,r)=>e.jsxs("div",{className:"etal-service-item",children:[e.jsx("div",{className:"item-icon",children:n.icon}),e.jsx("h3",{children:n.title}),e.jsx("p",{children:n.desc}),e.jsx("div",{className:"etal-service-item-bg",children:L.cloneElement(n.icon,{size:100})})]},r))})]}),e.jsx("section",{className:"etal-partners-section",children:e.jsxs("div",{className:"partners-container container",children:[e.jsxs("div",{className:"etal-section-header",children:[e.jsx("span",{className:"etal-section-badge",children:a("etalonnagePage.partnersBadge")}),e.jsxs("h2",{children:[a("etalonnagePage.partnersTitle")," ",e.jsx("span",{children:a("etalonnagePage.partnersTitleAccent")})]}),e.jsx("p",{className:"partners-subtitle",children:a("etalonnagePage.partnersDesc")})]}),e.jsxs("div",{className:"partners-grid",children:[e.jsxs("div",{className:"partner-card featured-sector",children:[e.jsx("div",{className:"partner-icon-wrap gold-icon",children:e.jsx(G,{size:32})}),e.jsx("h3",{children:a("etalonnagePage.sector1Title")}),e.jsx("p",{children:a("etalonnagePage.sector1Desc")}),e.jsx("div",{className:"partner-tag",children:"Raffineries & Pétrole"})]}),e.jsxs("div",{className:"partner-card featured-sector",children:[e.jsx("div",{className:"partner-icon-wrap gold-icon",children:e.jsx(H,{size:32})}),e.jsx("h3",{children:a("etalonnagePage.sector2Title")}),e.jsx("p",{children:a("etalonnagePage.sector2Desc")}),e.jsx("div",{className:"partner-tag",children:"Cimenteries & Grand Poids"})]}),e.jsxs("div",{className:"partner-card",children:[e.jsx("div",{className:"partner-icon-wrap navy-icon",children:e.jsx(K,{size:32})}),e.jsx("h3",{children:a("etalonnagePage.sector3Title")}),e.jsx("p",{children:a("etalonnagePage.sector3Desc")}),e.jsx("div",{className:"partner-tag",children:"Mines & Sidérurgie"})]}),e.jsxs("div",{className:"partner-card",children:[e.jsx("div",{className:"partner-icon-wrap navy-icon",children:e.jsx(y,{size:32})}),e.jsx("h3",{children:a("etalonnagePage.sector4Title")}),e.jsx("p",{children:a("etalonnagePage.sector4Desc")}),e.jsx("div",{className:"partner-tag",children:"Agroalimentaire & Santé"})]})]})]})}),e.jsx("section",{className:"etal-contact-section",children:e.jsxs("div",{className:"etal-contact-container",children:[e.jsxs("div",{className:"etal-contact-header",children:[e.jsx("div",{className:"header-badge",children:a("etalonnagePage.labelBadge")}),e.jsx("h2",{children:a("etalonnagePage.contactTitle")}),e.jsx("p",{children:a("etalonnagePage.contactSubtitle")})]}),e.jsxs("div",{className:"etal-contact-grid",children:[e.jsxs("div",{className:"contact-card",children:[e.jsx("div",{className:"card-icon",children:e.jsx(F,{size:24})}),e.jsxs("div",{className:"card-info",children:[e.jsx("h4",{children:a("etalonnagePage.contactPhone")}),e.jsx("a",{href:"tel:048759005",children:"048 75 90 05"}),e.jsx("span",{children:a("etalonnagePage.contactExtension")})]})]}),e.jsxs("div",{className:"contact-card",children:[e.jsx("div",{className:"card-icon",children:e.jsx(O,{size:24})}),e.jsxs("div",{className:"card-info",children:[e.jsx("h4",{children:a("etalonnagePage.contactEmail")}),e.jsx("a",{href:"mailto:dlme@enie.dz",children:"dlme@enie.dz"}),e.jsx("span",{children:a("etalonnagePage.contactResponse")})]})]}),e.jsxs("div",{className:"contact-card",children:[e.jsx("div",{className:"card-icon",children:e.jsx(B,{size:24})}),e.jsxs("div",{className:"card-info",children:[e.jsx("h4",{children:a("etalonnagePage.contactLocation")}),e.jsx("p",{children:a("common.industrialZone")}),e.jsx("span",{children:a("etalonnagePage.unitSubtitle")})]})]})]}),e.jsx("div",{className:"etal-contact-cta",children:e.jsxs("a",{href:"/contactnous",className:"btn-contact-premium",children:[a("etalonnagePage.openContactForm")," ",e.jsx(U,{size:18})]})})]})})]})}export{Ne as default};
