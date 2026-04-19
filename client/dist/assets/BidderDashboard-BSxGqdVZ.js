import{j as t,m as n,g as o,e as $,r as a,k as T,d as w,N as I,l as S,n as C}from"./index-Drw7r9O7.js";import{G as A,H as L}from"./HorizontalScroll-CLQoPhxW.js";import{f as R,g as _,h as z,A as M}from"./index.esm-Bk2ndsdf.js";import{F}from"./FormField-DaP0jcPT.js";import{S as E}from"./ScrollProgress-CrYQu-yb.js";const N=o(n.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 0 4rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    padding: 0 1.5rem;
    gap: 1.25rem;
  }
`,G={hidden:{},visible:{transition:{staggerChildren:.08}}},D={hidden:{opacity:0,y:30,scale:.95},visible:{opacity:1,y:0,scale:1,transition:{duration:.5,ease:[.16,1,.3,1]}}};function H({artworks:e=[],onArtworkClick:i}){return t.jsx(N,{variants:G,initial:"hidden",animate:"visible",children:e.map(s=>t.jsx(n.div,{variants:D,children:t.jsx(A,{artwork:s,onClick:()=>i==null?void 0:i(s)})},s.ARTWORK_ID||s.artwork_id))})}const P=o(n.div)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0 4rem;
  max-width: 900px;
  margin: 0 auto;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 0 1.5rem;
  }
`,O=o(n.div)`
  display: flex;
  gap: 1.5rem;
  padding: 1.25rem;
  background: ${({theme:e})=>e.colors.white};
  border-radius: 12px;
  border: 1px solid ${({theme:e})=>e.colors.sand};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: ${({theme:e})=>e.shadows.md};
    border-color: ${({theme:e})=>e.colors.sage};
    transform: translateX(4px);
  }
`,k=o.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`,B=o.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
`,V=o.h4`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.15rem;
  color: ${({theme:e})=>e.colors.bark};
  margin-bottom: 0.25rem;
`,W=o.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({theme:e})=>e.colors.textMuted};
`,K=o.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
  
  span {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.75rem;
    color: ${({theme:e})=>e.colors.sage};
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
`,U=o.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({theme:e})=>e.colors.gold};
`;function X({artworks:e=[],onArtworkClick:i}){return t.jsx(P,{initial:"hidden",animate:"visible",variants:{visible:{transition:{staggerChildren:.06}}},children:e.map(s=>{const l=s.ARTWORK_ID||s.artwork_id,d=s.TITLE||s.title,m=s.ARTIST_NAME||s.artist_name,p=s.MEDIUM||s.medium,c=s.DIMENSIONS||s.dimensions,x=s.STARTING_PRICE||s.starting_price,f=s.THUMBNAIL_PATH||s.IMAGE_PATH||s.thumbnail_path||s.image_path;return t.jsxs(O,{onClick:()=>i==null?void 0:i(s),variants:{hidden:{opacity:0,x:-20},visible:{opacity:1,x:0,transition:{duration:.5,ease:[.16,1,.3,1]}}},children:[t.jsx(k,{src:f,alt:d}),t.jsxs(B,{children:[t.jsx(V,{children:d}),t.jsx(W,{children:m}),t.jsxs(K,{children:[p&&t.jsx("span",{children:p}),c&&t.jsx("span",{children:c})]})]}),x&&t.jsxs(U,{children:["$",parseFloat(x).toLocaleString()]})]},l)})})}const q=o.div`
  display: flex;
  background: ${({theme:e})=>e.colors.white};
  border-radius: 8px;
  border: 1px solid ${({theme:e})=>e.colors.sand};
  overflow: hidden;
`,J=o(n.button)`
  padding: 0.6rem 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({$active:e,theme:i})=>e?i.colors.forest:"transparent"};
  color: ${({$active:e,theme:i})=>e?i.colors.cream:i.colors.textMuted};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({$active:e,theme:i})=>e?i.colors.forest:i.colors.sandLight};
  }
  
  svg {
    width: 18px;
    height: 18px;
  }
`,Q=[{id:"horizontal",icon:R,label:"Horizontal"},{id:"grid",icon:_,label:"Grid"},{id:"list",icon:z,label:"List"}];function Y({activeLayout:e,onLayoutChange:i}){return t.jsx(q,{children:Q.map(({id:s,icon:l,label:d})=>t.jsx(J,{$active:e===s,onClick:()=>i(s),whileTap:{scale:.95},title:d,children:t.jsx(l,{})},s))})}const Z=o.div`
  min-height: 100vh;
  padding-top: 100px;
`,ee=o.div`
  padding: 2rem 4rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 2rem 1.5rem;
  }
`,te=o.h1`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  color: ${({theme:e})=>e.colors.bark};
  
  .accent {
    color: ${({theme:e})=>e.colors.moss};
    font-style: italic;
    font-weight: 500;
  }
`,ie=o.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 1.1rem;
  color: ${({theme:e})=>e.colors.textMuted};
  font-style: italic;
  margin-top: 0.5rem;
`,se=o.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 4rem;
  flex-wrap: wrap;
  gap: 1rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 1rem 1.5rem;
  }
`,oe=o.div`
  flex: 1;
  max-width: 400px;
`,j=o.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`,re=o(n.button)`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  border: 1px solid ${({$active:e,theme:i})=>e?i.colors.moss:i.colors.sand};
  background: ${({$active:e,theme:i})=>e?i.colors.moss:"transparent"};
  color: ${({$active:e,theme:i})=>e?i.colors.cream:i.colors.textMuted};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${({theme:e})=>e.colors.moss};
  }
`,ae=o.span`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.85rem;
  color: ${({theme:e})=>e.colors.textMuted};
`,ne=o.div`
  padding: 1.5rem 0 4rem;
`,le=[{id:"",label:"All"},{id:"landscape",label:"Landscape"},{id:"portrait",label:"Portrait"},{id:"abstract",label:"Abstract"},{id:"nature",label:"Nature"},{id:"contemporary",label:"Contemporary"}];function ce(){const e=$(),[i,s]=a.useState([]),[l,d]=a.useState("grid"),[m,p]=a.useState(""),[c,x]=a.useState(""),[f,de]=a.useState("newest"),[me,g]=a.useState(!0),[y,v]=a.useState(0),b=a.useCallback(async()=>{g(!0);try{const r={sort:f};m&&(r.category=m),c&&(r.search=c);const h=await T.getAllArtworks(r);s(h.artworks),v(h.total)}catch(r){console.error("Failed to fetch artworks:",r)}finally{g(!1)}},[m,c,f]);a.useEffect(()=>{const r=setTimeout(b,300);return()=>clearTimeout(r)},[b]);const u=r=>{const h=r.ARTWORK_ID||r.artwork_id;e(`/artwork/${h}`)};return t.jsxs(Z,{children:[t.jsxs(ee,{children:[t.jsxs(te,{children:["The ",t.jsx("span",{className:"accent",children:"Collection"})]}),t.jsx(ie,{children:"Discover extraordinary works from artists around the world"})]}),t.jsxs(se,{children:[t.jsx(oe,{children:t.jsx(F,{value:c,onChange:x,placeholder:"Search artworks, artists, styles..."})}),t.jsx(j,{children:le.map(r=>t.jsx(re,{$active:m===r.id,onClick:()=>p(r.id),whileTap:{scale:.95},children:r.label},r.id))}),t.jsxs(j,{children:[t.jsxs(ae,{children:[y," artwork",y!==1?"s":""]}),t.jsx(Y,{activeLayout:l,onLayoutChange:d})]})]}),t.jsx(ne,{children:t.jsxs(M,{mode:"wait",children:[l==="horizontal"&&t.jsx(n.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:t.jsx(L,{artworks:i,onArtworkClick:u})},"horizontal"),l==="grid"&&t.jsx(n.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:t.jsx(H,{artworks:i,onArtworkClick:u})},"grid"),l==="list"&&t.jsx(n.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:t.jsx(X,{artworks:i,onArtworkClick:u})},"list")]})})]})}function ge(){const{user:e,loading:i}=w();return i?null:!e||(e.ROLE||e.role)!=="bidder"?t.jsx(I,{to:"/",replace:!0}):t.jsxs(t.Fragment,{children:[t.jsx(E,{}),t.jsx(S,{children:t.jsx(C,{index:!0,element:t.jsx(ce,{})})})]})}export{ge as default};
