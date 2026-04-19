import{i as z,u as S,c as C,f as I,a as w,b as E,r as m,j as t,g as s,m as l,d as L,e as N}from"./index-Drw7r9O7.js";import{u as M,A as k,D as W,C as D}from"./react-three-fiber.esm-BmZDZNhZ.js";import{u as T,a as A,S as G}from"./ScrollProgress-CrYQu-yb.js";import{R as B}from"./RegistrationForm-DuCOlrd2.js";import"./index.esm-Bk2ndsdf.js";import"./FormField-DaP0jcPT.js";const H=e=>e&&typeof e=="object"&&e.mix,U=e=>H(e)?e.mix:void 0;function V(...e){const o=!Array.isArray(e[0]),n=o?0:-1,i=e[0+n],r=e[1+n],a=e[2+n],c=e[3+n],p=z(r,a,{mixer:U(a[0]),...c});return o?p(i):p}function F(e,o){const n=T(o()),i=()=>n.set(o());return i(),S(()=>{const r=()=>I.update(i,!1,!0),a=e.map(c=>c.on("change",r));return()=>{a.forEach(c=>c()),C(i)}}),n}function _(e){w.current=[],e();const o=F(w.current,e);return w.current=void 0,o}function f(e,o,n,i){if(typeof e=="function")return _(e);const r=typeof o=="function"?o:V(o,n,i);return Array.isArray(e)?R(e,r):R([e],([a])=>r(a))}function R(e,o){const n=E(()=>[]);return F(e,()=>{n.length=0;const i=e.length;for(let r=0;r<i;r++)n[r]=e[r].get();return o(n)})}function Y({count:e=200,scrollProgress:o}){const n=m.useRef(),i=m.useRef(0),[r,a,c,p]=m.useMemo(()=>{const u=new Float32Array(e*3),b=new Float32Array(e),x=new Float32Array(e),h=new Float32Array(e);for(let d=0;d<e;d++)u[d*3]=(Math.random()-.5)*20,u[d*3+1]=(Math.random()-.5)*12,u[d*3+2]=(Math.random()-.5)*10,b[d]=Math.random()*.15+.05,x[d]=Math.random()*.5+.2,h[d]=Math.random()*Math.PI*2;return[u,b,x,h]},[e]);return M((u,b)=>{var $;if(!n.current)return;i.current+=b;const x=i.current,h=n.current.geometry.attributes.position.array,d=(($=o==null?void 0:o.get)==null?void 0:$.call(o))||0;for(let y=0;y<e;y++){const g=y*3,j=c[y],v=p[y];h[g]=r[g]+Math.sin(x*j*.7+v)*2,h[g+1]=r[g+1]-(x*j*.3+v)%12+6,h[g+2]=r[g+2]+Math.cos(x*j*.5+v)*1,h[g]+=Math.sin(v)*d*5,h[g+1]+=Math.cos(v)*d*3}n.current.geometry.attributes.position.needsUpdate=!0}),t.jsxs("points",{ref:n,children:[t.jsx("bufferGeometry",{children:t.jsx("bufferAttribute",{attach:"attributes-position",count:e,array:r,itemSize:3})}),t.jsx("pointsMaterial",{size:.12,color:"#4A7A2B",transparent:!0,opacity:.6,sizeAttenuation:!0,depthWrite:!1,blending:k})]})}function O(){const e=m.useRef();return M(o=>{e.current&&(e.current.material.opacity=.05+Math.sin(o.clock.elapsedTime*.3)*.02,e.current.rotation.z=Math.sin(o.clock.elapsedTime*.1)*.1)}),t.jsxs("mesh",{ref:e,position:[2,3,-2],rotation:[0,0,-.5],children:[t.jsx("planeGeometry",{args:[4,15]}),t.jsx("meshBasicMaterial",{color:"#FFD54F",transparent:!0,opacity:.05,blending:k,side:W,depthWrite:!1})]})}function P({scrollProgress:e}){const o=m.useRef();return M(n=>{o.current&&(o.current.rotation.y=Math.sin(n.clock.elapsedTime*.1)*.05)}),t.jsxs("group",{ref:o,children:[t.jsx("ambientLight",{intensity:.3,color:"#B8D4A3"}),t.jsx("directionalLight",{position:[5,8,3],intensity:.8,color:"#FFF8E1"}),t.jsx("pointLight",{position:[-3,2,4],intensity:.4,color:"#81C784"}),t.jsxs("mesh",{position:[0,0,-8],children:[t.jsx("planeGeometry",{args:[30,20]}),t.jsx("shaderMaterial",{vertexShader:`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            varying vec2 vUv;
            void main() {
              vec3 topColor = vec3(0.05, 0.12, 0.05);
              vec3 bottomColor = vec3(0.02, 0.05, 0.02);
              vec3 color = mix(bottomColor, topColor, vUv.y);
              gl_FragColor = vec4(color, 1.0);
            }
          `})]}),t.jsx(Y,{scrollProgress:e,count:300}),t.jsx(O,{}),t.jsx("fog",{attach:"fog",args:["#1a2f1a",5,25]})]})}const X=s.section`
  position: relative;
  height: 300vh;
  overflow: visible;
`,q=s.div`
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,J=s.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`,K=s(l.div)`
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 900px;
  padding: 0 2rem;
`,Q=s(l.h1)`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: clamp(3rem, 8vw, 7.5rem);
  font-weight: 800;
  color: ${({theme:e})=>e.colors.cream};
  line-height: 0.95;
  letter-spacing: -0.04em;
  text-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
  margin-bottom: 1.5rem;
  
  .italic {
    font-style: italic;
    font-weight: 500;
    color: ${({theme:e})=>e.colors.goldLight};
  }
`,Z=s(l.p)`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: clamp(1rem, 2vw, 1.35rem);
  color: rgba(250, 245, 232, 0.8);
  line-height: 1.8;
  font-style: italic;
  max-width: 600px;
  margin: 0 auto;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
`,ee=s(l.div)`
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  z-index: 10;
  
  .label {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(250, 245, 232, 0.5);
  }
  
  .line {
    width: 1px;
    height: 60px;
    background: linear-gradient(to bottom, rgba(250, 245, 232, 0.5), transparent);
    position: relative;
    overflow: hidden;
    
    &::after {
      content: '';
      position: absolute;
      top: -100%;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${({theme:e})=>e.colors.gold};
      animation: scrollLine 2s ease-in-out infinite;
    }
  }
  
  @keyframes scrollLine {
    0% { top: -100%; }
    100% { top: 100%; }
  }
`;function te(){const e=m.useRef(null),{scrollYProgress:o}=A({target:e,offset:["start start","end start"]}),n=f(o,[0,.3,.6],[1,1,0]),i=f(o,[0,.5],["0%","-20%"]),r=f(o,[0,.5],[1,.9]),a=f(o,[0,1],[0,1]);return t.jsx(X,{ref:e,children:t.jsxs(q,{children:[t.jsx(J,{children:t.jsx(D,{camera:{position:[0,0,8],fov:60},gl:{antialias:!0,alpha:!0},dpr:[1,2],children:t.jsx(P,{scrollProgress:a})})}),t.jsxs(K,{style:{opacity:n,y:i,scale:r},children:[t.jsxs(Q,{initial:{opacity:0,y:60},animate:{opacity:1,y:0},transition:{duration:1.2,delay:.3,ease:[.16,1,.3,1]},children:["Where Nature",t.jsx("br",{}),"Meets ",t.jsx("span",{className:"italic",children:"Art"})]}),t.jsx(Z,{initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{duration:1,delay:.7,ease:[.16,1,.3,1]},children:"An immersive gallery experience connecting artists, collectors, and the timeless beauty of the natural world."})]}),t.jsxs(ee,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1.5},style:{opacity:n},children:[t.jsx("span",{className:"label",children:"Explore"}),t.jsx("div",{className:"line"})]})]})})}const oe=s.section`
  position: relative;
  min-height: 200vh;
`,ne=s.div`
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`,re=s(l.div)`
  width: 90vw;
  max-width: 800px;
  background: ${({theme:e})=>e.colors.cream};
  border-radius: 8px;
  box-shadow: ${({theme:e})=>e.shadows.xl};
  overflow: hidden;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url('/textures/paper-texture.jpg');
    background-size: cover;
    opacity: 0.08;
    pointer-events: none;
  }
`,ie=s.div`
  padding: 3rem 3.5rem;
  position: relative;
  z-index: 1;
`,se=s(l.h2)`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: clamp(2rem, 4vw, 3.5rem);
  color: ${({theme:e})=>e.colors.bark};
  margin-bottom: 0.75rem;
  font-weight: 700;
  
  .accent {
    color: ${({theme:e})=>e.colors.moss};
    font-style: italic;
  }
`,ae=s(l.p)`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 1.1rem;
  color: ${({theme:e})=>e.colors.textMuted};
  font-style: italic;
  margin-bottom: 2rem;
`,ce=s(l.div)`
  width: 80px;
  height: 2px;
  background: ${({theme:e})=>e.colors.gold};
  margin: 1.5rem 0;
`;function le({children:e}){const o=m.useRef(null),{scrollYProgress:n}=A({target:o,offset:["start end","end start"]}),i=f(n,[.1,.5],["0vh","85vh"]),r=f(n,[.1,.25],[0,1]),a=f(n,[.1,.4],["50%","8px"]),c=f(n,[.1,.45],[.7,1]),p=f(n,[.1,.35],[15,0]);return t.jsx(oe,{ref:o,children:t.jsx(ne,{children:t.jsx(re,{style:{height:i,opacity:r,borderRadius:a,scale:c,rotateX:p,perspective:"1200px"},children:t.jsxs(ie,{children:[t.jsxs(se,{children:["Begin Your ",t.jsx("span",{className:"accent",children:"Journey"})]}),t.jsx(ce,{}),t.jsx(ae,{children:"Choose your path in our gallery. Whether you create, curate, or collect — every role tells a story."}),e]})})})})}function de(e={}){const[o,n]=m.useState(!1),[i,r]=m.useState(!1),a=m.useRef(null);return m.useEffect(()=>{const c=a.current;if(!c)return;const p=new IntersectionObserver(([u])=>{n(u.isIntersecting),u.isIntersecting&&(r(!0),e.once&&p.unobserve(c))},{threshold:e.threshold||.1,rootMargin:e.rootMargin||"0px"});return p.observe(c),()=>p.disconnect()},[e.threshold,e.rootMargin,e.once]),{ref:a,isIntersecting:o,hasIntersected:i}}const me=s.div`
  position: relative;
`,pe=s.section`
  padding: 6rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 4rem 1.5rem;
  }
`,fe=s.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 3rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`,ue=s(l.div)`
  text-align: center;
  padding: 2.5rem 2rem;
  
  .number {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 3.5rem;
    font-weight: 800;
    color: rgba(45, 80, 22, 0.08);
    line-height: 1;
    margin-bottom: 1rem;
  }
  
  h3 {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 1.5rem;
    color: ${({theme:e})=>e.colors.bark};
    margin-bottom: 0.75rem;
  }
  
  p {
    font-family: ${({theme:e})=>e.fonts.body};
    font-size: 0.95rem;
    color: ${({theme:e})=>e.colors.textMuted};
    line-height: 1.7;
  }
`,he=s(l.h2)`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: ${({theme:e})=>e.colors.bark};
  text-align: center;
  
  .accent {
    color: ${({theme:e})=>e.colors.moss};
    font-style: italic;
  }
`,ge=s.footer`
  padding: 3rem 4rem;
  background: ${({theme:e})=>e.colors.bark};
  text-align: center;
  
  p {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.85rem;
    color: rgba(250, 245, 232, 0.5);
  }
  
  .logo {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.cream};
    margin-bottom: 0.5rem;
    
    span { color: ${({theme:e})=>e.colors.gold}; }
  }
`;function Me(){const{user:e}=L(),o=N(),{ref:n,hasIntersected:i}=de({threshold:.2,once:!0});return t.jsxs(me,{children:[t.jsx(G,{}),t.jsx(te,{}),t.jsx(le,{children:e?t.jsxs(l.div,{style:{textAlign:"center",padding:"2rem 0"},children:[t.jsxs("p",{style:{fontFamily:"'Lora', serif",fontSize:"1.1rem",marginBottom:"1rem"},children:["Welcome back, ",e.FULL_NAME||e.full_name]}),t.jsx(l.button,{onClick:()=>o(`/${e.ROLE||e.role}`),style:{fontFamily:"'Inter', sans-serif",fontSize:"0.9rem",fontWeight:600,letterSpacing:"0.06em",textTransform:"uppercase",padding:"0.8rem 2rem",borderRadius:"8px",border:"none",background:"linear-gradient(135deg, #1B4332, #2D5016)",color:"#FAF5E8",cursor:"pointer"},whileHover:{scale:1.05},whileTap:{scale:.95},children:"Go to Dashboard →"})]}):t.jsx(B,{})}),t.jsxs(pe,{ref:n,children:[t.jsxs(he,{initial:{opacity:0,y:30},animate:i?{opacity:1,y:0}:{},transition:{duration:.8},children:["A Gallery ",t.jsx("span",{className:"accent",children:"Reimagined"})]}),t.jsx(fe,{children:[{num:"01",title:"Immersive Display",desc:"Every artwork is presented in a realistic 3D frame, bringing gallery-quality presentation to your screen."},{num:"02",title:"Seamless Auctions",desc:"Real-time bidding with transparent processes. Every auction tells a story of connection between creator and collector."},{num:"03",title:"Artist-First",desc:"We celebrate the artists. Personal galleries, detailed profiles, and direct connections with admirers of their work."}].map((r,a)=>t.jsxs(ue,{initial:{opacity:0,y:40},animate:i?{opacity:1,y:0}:{},transition:{duration:.7,delay:.2+a*.15},children:[t.jsx("div",{className:"number",children:r.num}),t.jsx("h3",{children:r.title}),t.jsx("p",{children:r.desc})]},r.num))})]}),t.jsxs(ge,{children:[t.jsxs("div",{className:"logo",children:["Evergreen",t.jsx("span",{children:"."})]}),t.jsx("p",{children:"© 2024 Evergreen Gallery. Where nature meets art."})]})]})}export{Me as default};
