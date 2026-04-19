import{o as k,e as w,d as $,r as a,j as t,m as h,k as A,z as N,g as o}from"./index-Drw7r9O7.js";import{F as E}from"./FramedArtwork-jWZOZ8St.js";import{S as T}from"./ScrollProgress-CrYQu-yb.js";import"./react-three-fiber.esm-BmZDZNhZ.js";const I=o.div`
  min-height: 100vh;
  padding: 100px 4rem 4rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 100px 1.5rem 2rem;
  }
`,S=o(h.button)`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.85rem;
  color: ${({theme:e})=>e.colors.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: 2rem;
  
  &:hover { color: ${({theme:e})=>e.colors.bark}; }
`,z=o.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`,M=o.div`
  border-radius: 16px;
  overflow: hidden;
  background: #1a1a1a;
`,D=o.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,P=o.h1`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.bark};
  line-height: 1.1;
`,_=o.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 1.1rem;
  font-style: italic;
  color: ${({theme:e})=>e.colors.moss};
`,R=o.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 1rem;
  color: ${({theme:e})=>e.colors.textLight};
  line-height: 1.8;
`,C=o.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`,i=o.div`
  .label {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({theme:e})=>e.colors.textMuted};
    margin-bottom: 0.25rem;
  }
  .value {
    font-family: ${({theme:e})=>e.fonts.body};
    font-size: 0.95rem;
    color: ${({theme:e})=>e.colors.bark};
  }
`,G=o.div`
  padding: 1.5rem;
  background: rgba(198, 153, 63, 0.06);
  border: 1px solid rgba(198, 153, 63, 0.2);
  border-radius: 12px;
  
  .label {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({theme:e})=>e.colors.textMuted};
  }
  
  .price {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 2rem;
    font-weight: 700;
    color: ${({theme:e})=>e.colors.gold};
    margin-top: 0.25rem;
  }
`,L=o.div`
  width: 50px;
  height: 2px;
  background: ${({theme:e})=>e.colors.gold};
`;function U(){const{id:e}=k(),s=w(),{user:B}=$(),[r,p]=a.useState(null),[x,u]=a.useState(!0);if(a.useEffect(()=>{async function b(){try{const g=await A.getArtwork(e);p(g.artwork)}catch{N.error("Artwork not found"),s(-1)}finally{u(!1)}}b()},[e,s]),x||!r)return null;const v=r.TITLE||r.title,y=r.ARTIST_NAME||r.artist_name,n=r.DESCRIPTION||r.description,l=r.MEDIUM||r.medium,c=r.DIMENSIONS||r.dimensions,d=r.YEAR_CREATED||r.year_created,m=r.STARTING_PRICE||r.starting_price,j=r.IMAGE_PATH||r.image_path,f=r.CATEGORY||r.category;return t.jsxs(I,{children:[t.jsx(T,{}),t.jsx(S,{onClick:()=>s(-1),whileHover:{x:-4},children:"← Back to Gallery"}),t.jsxs(z,{children:[t.jsx(M,{children:t.jsx(E,{imageUrl:j,height:"600px"})}),t.jsxs(D,{as:h.div,initial:{opacity:0,y:30},animate:{opacity:1,y:0},transition:{duration:.7,delay:.2},children:[t.jsxs("div",{children:[t.jsx(P,{children:v}),t.jsxs(_,{children:["by ",y]})]}),t.jsx(L,{}),n&&t.jsx(R,{children:n}),t.jsxs(C,{children:[l&&t.jsxs(i,{children:[t.jsx("div",{className:"label",children:"Medium"}),t.jsx("div",{className:"value",children:l})]}),c&&t.jsxs(i,{children:[t.jsx("div",{className:"label",children:"Dimensions"}),t.jsx("div",{className:"value",children:c})]}),d&&t.jsxs(i,{children:[t.jsx("div",{className:"label",children:"Year"}),t.jsx("div",{className:"value",children:d})]}),f&&t.jsxs(i,{children:[t.jsx("div",{className:"label",children:"Category"}),t.jsx("div",{className:"value",style:{textTransform:"capitalize"},children:f.replace("_"," ")})]})]}),m&&t.jsxs(G,{children:[t.jsx("div",{className:"label",children:"Starting Price"}),t.jsxs("div",{className:"price",children:["$",parseFloat(m).toLocaleString()]})]})]})]})]})}export{U as default};
