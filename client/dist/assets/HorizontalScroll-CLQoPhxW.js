import{r as i,j as o,g as s,m as x}from"./index-Drw7r9O7.js";function b(){const e=i.useRef(null),[c,d]=i.useState(!1),t=i.useRef({isDown:!1,startX:0,scrollLeft:0,velocity:0,lastX:0,lastTime:0,animationId:null}),a=i.useCallback(n=>{const r=e.current;r&&(d(!0),t.current.isDown=!0,t.current.startX=n.pageX-r.offsetLeft,t.current.scrollLeft=r.scrollLeft,t.current.lastX=n.pageX,t.current.lastTime=Date.now(),t.current.velocity=0,t.current.animationId&&cancelAnimationFrame(t.current.animationId),r.style.cursor="grabbing",r.style.userSelect="none")},[]),u=i.useCallback(n=>{if(!t.current.isDown)return;n.preventDefault();const r=e.current;if(!r)return;const l=(n.pageX-r.offsetLeft-t.current.startX)*1.5;r.scrollLeft=t.current.scrollLeft-l;const v=Date.now(),y=v-t.current.lastTime;y>0&&(t.current.velocity=(n.pageX-t.current.lastX)/y),t.current.lastX=n.pageX,t.current.lastTime=v},[]),m=i.useCallback(()=>{t.current.isDown=!1,d(!1);const n=e.current;if(!n)return;n.style.cursor="grab",n.style.userSelect="";let r=t.current.velocity*100;const h=.95;function l(){Math.abs(r)<.5||(n.scrollLeft-=r,r*=h,t.current.animationId=requestAnimationFrame(l))}l()},[]),g=i.useCallback(n=>{const r=e.current;r&&(t.current.isDown=!0,t.current.startX=n.touches[0].pageX-r.offsetLeft,t.current.scrollLeft=r.scrollLeft,t.current.lastX=n.touches[0].pageX,t.current.lastTime=Date.now(),t.current.animationId&&cancelAnimationFrame(t.current.animationId))},[]),f=i.useCallback(n=>{if(!t.current.isDown)return;const r=e.current;if(!r)return;const l=(n.touches[0].pageX-r.offsetLeft-t.current.startX)*1.5;r.scrollLeft=t.current.scrollLeft-l;const v=Date.now(),y=v-t.current.lastTime;y>0&&(t.current.velocity=(n.touches[0].pageX-t.current.lastX)/y),t.current.lastX=n.touches[0].pageX,t.current.lastTime=v},[]),p=i.useCallback(()=>{t.current.isDown=!1;const n=e.current;if(!n)return;let r=t.current.velocity*100;const h=.95;function l(){Math.abs(r)<.5||(n.scrollLeft-=r,r*=h,t.current.animationId=requestAnimationFrame(l))}l()},[]);return i.useEffect(()=>{const n=e.current;if(n)return n.style.cursor="grab",n.addEventListener("mousedown",a),window.addEventListener("mousemove",u),window.addEventListener("mouseup",m),n.addEventListener("touchstart",g,{passive:!0}),n.addEventListener("touchmove",f,{passive:!0}),n.addEventListener("touchend",p),()=>{n.removeEventListener("mousedown",a),window.removeEventListener("mousemove",u),window.removeEventListener("mouseup",m),n.removeEventListener("touchstart",g),n.removeEventListener("touchmove",f),n.removeEventListener("touchend",p),t.current.animationId&&cancelAnimationFrame(t.current.animationId)}},[a,u,m,g,f,p]),{containerRef:e,isDragging:c}}const w=s(x.div)`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: ${({theme:e})=>e.colors.white};
  box-shadow: ${({theme:e})=>e.shadows.md};
  cursor: pointer;
  user-select: none;
  
  &:hover .overlay {
    opacity: 1;
  }
  
  &:hover .image {
    transform: scale(1.05);
  }
`,L=s.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
`,I=s.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
`,j=s.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(44, 24, 16, 0.8) 0%,
    rgba(44, 24, 16, 0.2) 40%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem;
`,E=s.div`
  color: ${({theme:e})=>e.colors.cream};
  
  .view-label {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.7;
  }
`,T=s.div`
  padding: 1.25rem;
`,X=s.h4`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.bark};
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=s.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({theme:e})=>e.colors.textMuted};
  margin-bottom: 0.5rem;
`,$=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,M=s.span`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.colors.sage};
  padding: 0.2rem 0.6rem;
  background: rgba(143, 166, 142, 0.12);
  border-radius: 100px;
`,S=s.span`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.gold};
`;function A({artwork:e,onClick:c,isDragging:d}){const[t,a]=i.useState(!1),u=e.THUMBNAIL_PATH||e.IMAGE_PATH||e.thumbnail_path||e.image_path,m=e.TITLE||e.title,g=e.ARTIST_NAME||e.artist_name||"Unknown Artist",f=e.MEDIUM||e.medium,p=e.STARTING_PRICE||e.starting_price;return o.jsxs(w,{onClick:()=>!d&&(c==null?void 0:c()),whileHover:{y:-8,transition:{duration:.3}},layout:!0,children:[o.jsxs(L,{children:[o.jsx(I,{className:"image",src:u,alt:m,onLoad:()=>a(!0),style:{opacity:t?1:0},draggable:!1}),o.jsx(j,{className:"overlay",children:o.jsx(E,{children:o.jsx("span",{className:"view-label",children:"View Artwork →"})})})]}),o.jsxs(T,{children:[o.jsx(X,{children:m}),o.jsx(D,{children:g}),o.jsxs($,{children:[f&&o.jsx(M,{children:f}),p&&o.jsxs(S,{children:["$",parseFloat(p).toLocaleString()]})]})]})]})}const R=s.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  gap: 2rem;
  padding: 2rem 4rem;
  cursor: grab;
  
  /* Hide scrollbar but allow scrolling */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,_=s(x.div)`
  flex-shrink: 0;
  width: 340px;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    width: 280px;
  }
`,z=s.div`
  width: 100%;
  text-align: center;
  padding: 4rem 2rem;
  
  h3 {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 1.5rem;
    color: ${({theme:e})=>e.colors.bark};
    margin-bottom: 0.5rem;
  }
  
  p {
    font-family: ${({theme:e})=>e.fonts.body};
    font-style: italic;
    color: ${({theme:e})=>e.colors.textMuted};
  }
`;function C({artworks:e=[],onArtworkClick:c}){const{containerRef:d,isDragging:t}=b();return e.length===0?o.jsxs(z,{children:[o.jsx("h3",{children:"No Artworks Yet"}),o.jsx("p",{children:"Upload your first masterpiece to see it displayed here."})]}):o.jsx(R,{ref:d,children:e.map((a,u)=>o.jsx(_,{initial:{opacity:0,x:50},animate:{opacity:1,x:0},transition:{duration:.6,delay:u*.1,ease:[.16,1,.3,1]},children:o.jsx(A,{artwork:a,onClick:()=>!t&&(c==null?void 0:c(a)),isDragging:t})},a.ARTWORK_ID||a.artwork_id))})}export{A as G,C as H};
