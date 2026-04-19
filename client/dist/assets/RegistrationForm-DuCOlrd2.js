import{j as t,g as r,m as s,r as m,e as F,d as z,R,z as x}from"./index-Drw7r9O7.js";import{F as A,a as B,b as I,A as N}from"./index.esm-Bk2ndsdf.js";import{F as n}from"./FormField-DaP0jcPT.js";const D=r(s.div)`
  position: relative;
  padding: 2rem 1.75rem;
  border-radius: 12px;
  border: 2px solid ${({$isSelected:e,$accent:i,theme:o})=>e?i:o.colors.sand};
  background: ${({$isSelected:e,theme:i})=>e?"rgba(45, 80, 22, 0.04)":i.colors.white};
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({$accent:e})=>e};
    transform: scaleX(${({$isSelected:e})=>e?1:0});
    transition: transform 0.4s ease;
  }
  
  &:hover {
    border-color: ${({$accent:e})=>e};
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
    
    &::before {
      transform: scaleX(1);
    }
  }
`,T=r.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${({$accent:e})=>`${e}15`};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  
  svg {
    width: 22px;
    height: 22px;
    color: ${({$accent:e})=>e};
  }
`,P=r.h3`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({theme:e})=>e.colors.bark};
  margin-bottom: 0.25rem;
`,E=r.span`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({$accent:e})=>e};
  display: block;
  margin-bottom: 0.75rem;
`,M=r.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.9rem;
  color: ${({theme:e})=>e.colors.textMuted};
  line-height: 1.7;
  margin-bottom: 1.25rem;
`,U=r.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`,G=r.li`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.3rem 0.75rem;
  border-radius: 100px;
  background: ${({$accent:e})=>`${e}12`};
  color: ${({$accent:e})=>e};
`,Y=r(s.div)`
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid ${({$accent:e,$isSelected:i})=>i?e:"#D7CCC8"};
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::after {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({$accent:e})=>e};
    transform: scale(${({$isSelected:e})=>e?1:0});
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
`,q={hidden:{opacity:0,y:30},visible:{opacity:1,y:0,transition:{duration:.6,ease:[.16,1,.3,1]}}};function V({role:e,isSelected:i,onSelect:o}){const u=e.icon;return t.jsxs(D,{variants:q,$isSelected:i,$accent:e.accent,onClick:o,whileTap:{scale:.98},layout:!0,children:[t.jsx(Y,{$accent:e.accent,$isSelected:i}),t.jsx(T,{$accent:e.accent,children:t.jsx(u,{})}),t.jsx(P,{children:e.title}),t.jsx(E,{$accent:e.accent,children:e.subtitle}),t.jsx(M,{children:e.description}),t.jsx(U,{children:e.features.map(p=>t.jsx(G,{$accent:e.accent,children:p},p))})]})}const W=r.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,H=[{id:"artist",title:"Artist",subtitle:"The Creator",description:"Share your vision with the world. Upload your masterpieces and connect with collectors who appreciate your craft.",icon:A,accent:"#4A7A2B",features:["Upload Artworks","Personal Gallery","3D Frame Display"]},{id:"auctioneer",title:"Auctioneer",subtitle:"The Curator",description:"Orchestrate extraordinary auctions. Bring together remarkable art and passionate collectors.",icon:B,accent:"#C6993F",features:["Create Auctions","Manage Bids","Set Reserves"]},{id:"bidder",title:"Bidder",subtitle:"The Collector",description:"Discover extraordinary pieces. Browse curated collections and acquire art that speaks to your soul.",icon:I,accent:"#8D6E63",features:["Browse Gallery","Place Bids","Collection Views"]}],L={hidden:{},visible:{transition:{staggerChildren:.15}}};function O({onSelectRole:e,selectedRole:i}){return t.jsx(W,{as:s.div,variants:L,initial:"hidden",animate:"visible",children:H.map(o=>t.jsx(V,{role:o,isSelected:i===o.id,onSelect:()=>e(o.id)},o.id))})}const X=r(s.div)`
  display: grid;
  gap: 1.25rem;
`,J=r.h4`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.25rem;
  color: ${({theme:e})=>e.colors.moss};
  margin-bottom: 0.5rem;
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: ${({theme:e})=>e.colors.gold};
    margin-top: 0.5rem;
  }
`,_=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;function K({formData:e,updateField:i}){return t.jsxs(X,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:[t.jsx(J,{children:"Artist Details"}),t.jsx(n,{label:"Studio Name",value:e.studioName,onChange:o=>i("studioName",o),placeholder:"Your studio or brand name"}),t.jsxs(_,{children:[t.jsx(n,{label:"Specialization",type:"select",value:e.specialization,onChange:o=>i("specialization",o),options:[{value:"painting",label:"Painting"},{value:"sculpture",label:"Sculpture"},{value:"photography",label:"Photography"},{value:"digital",label:"Digital Art"},{value:"mixed_media",label:"Mixed Media"},{value:"printmaking",label:"Printmaking"},{value:"textile",label:"Textile Art"},{value:"other",label:"Other"}]}),t.jsx(n,{label:"Years of Experience",type:"number",value:e.yearsExperience,onChange:o=>i("yearsExperience",o),placeholder:"e.g., 5"})]}),t.jsx(n,{label:"Portfolio URL",value:e.portfolioUrl,onChange:o=>i("portfolioUrl",o),placeholder:"https://your-portfolio.com"}),t.jsx(n,{label:"Artist Statement",type:"textarea",value:e.artistStatement,onChange:o=>i("artistStatement",o),placeholder:"Describe your artistic vision, inspirations, and the stories behind your work..."})]})}const Q=r(s.div)`
  display: grid;
  gap: 1.25rem;
`,Z=r.h4`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.25rem;
  color: ${({theme:e})=>e.colors.gold};
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: ${({theme:e})=>e.colors.gold};
    margin-top: 0.5rem;
  }
`,ee=r.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.9rem;
  font-style: italic;
  color: ${({theme:e})=>e.colors.textMuted};
  padding: 1rem;
  background: rgba(198, 153, 63, 0.06);
  border-left: 3px solid ${({theme:e})=>e.colors.gold};
  border-radius: 0 8px 8px 0;
`;function te({formData:e,updateField:i}){return t.jsxs(Q,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:[t.jsx(Z,{children:"Auctioneer Verification"}),t.jsx(ee,{children:"As an auctioneer, you'll be verified before gaining access to auction management. Please ensure your Government ID is accurate."}),t.jsx(n,{label:"Business Name (Optional)",value:e.bio,onChange:o=>i("bio",o),placeholder:"Your auction house or business name"})]})}const oe=r(s.div)`
  display: grid;
  gap: 1.25rem;
`,ie=r.h4`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.25rem;
  color: ${({theme:e})=>e.colors.clay};
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: ${({theme:e})=>e.colors.gold};
    margin-top: 0.5rem;
  }
`,re=r.p`
  font-family: ${({theme:e})=>e.fonts.body};
  font-size: 0.9rem;
  font-style: italic;
  color: ${({theme:e})=>e.colors.textMuted};
  padding: 1rem;
  background: rgba(141, 110, 99, 0.06);
  border-left: 3px solid ${({theme:e})=>e.colors.clay};
  border-radius: 0 8px 8px 0;
`;function ae({formData:e,updateField:i}){return t.jsxs(oe,{initial:{opacity:0},animate:{opacity:1},transition:{duration:.5},children:[t.jsx(ie,{children:"Collector Preferences"}),t.jsx(re,{children:"Welcome, collector! Your account gives you full access to browse the gallery, discover artists, and participate in auctions."}),t.jsx(n,{label:"Collecting Interests",type:"textarea",value:e.bio,onChange:o=>i("bio",o),placeholder:"What types of art are you most drawn to? (e.g., landscapes, abstract, portraits...)"})]})}const ne=r(s.div)`
  max-width: 700px;
  margin: 0 auto;
`,se=r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
`,le=r.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  .number {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.8rem;
    font-weight: 600;
    background: ${({$active:e,$completed:i,theme:o})=>i?o.colors.moss:e?o.colors.gold:o.colors.sand};
    color: ${({$active:e,$completed:i,theme:o})=>e||i?o.colors.white:o.colors.textMuted};
    transition: all 0.3s ease;
  }
  
  .label {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.8rem;
    font-weight: 500;
    color: ${({$active:e,theme:i})=>e?i.colors.bark:i.colors.textMuted};
  }
`,ce=r.div`
  width: 40px;
  height: 2px;
  background: ${({$completed:e,theme:i})=>e?i.colors.moss:i.colors.sand};
  transition: background 0.3s ease;
`,de=r(s.div)`
  display: grid;
  gap: 1.25rem;
  margin-top: 2rem;
`,f=r.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`,b=r(s.button)`
  width: 100%;
  padding: 1rem 2rem;
  margin-top: 2rem;
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.colors.cream};
  background: linear-gradient(135deg, ${({theme:e})=>e.colors.forest}, ${({theme:e})=>e.colors.moss});
  border: none;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, ${({theme:e})=>e.colors.moss}, ${({theme:e})=>e.colors.mossLight});
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  span {
    position: relative;
    z-index: 1;
  }
`,y=r(s.button)`
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.85rem;
  color: ${({theme:e})=>e.colors.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  margin-top: 1rem;
  
  &:hover {
    color: ${({theme:e})=>e.colors.bark};
  }
`,h={enter:{opacity:0,x:50},center:{opacity:1,x:0,transition:{duration:.5,ease:[.16,1,.3,1]}},exit:{opacity:0,x:-50,transition:{duration:.3}}};function he(){const[e,i]=m.useState(1),[o,u]=m.useState(""),[p,g]=m.useState(!1),[l,v]=m.useState({username:"",email:"",password:"",fullName:"",phone:"",governmentId:"",bio:"",studioName:"",specialization:"",portfolioUrl:"",yearsExperience:"",artistStatement:""}),$=F(),{register:j}=z(),c=(a,d)=>{v(S=>({...S,[a]:d}))},w=a=>{u(a),i(2)},k=async a=>{a.preventDefault(),g(!0);try{await j({...l,role:o}),x.success("Welcome to Evergreen Gallery!"),$(`/${o}`)}catch(d){x.error(d.message||"Registration failed")}finally{g(!1)}},C=["Choose Role","Basic Info","Details"];return t.jsxs(ne,{children:[t.jsx(se,{children:C.map((a,d)=>t.jsxs(R.Fragment,{children:[d>0&&t.jsx(ce,{$completed:e>d}),t.jsxs(le,{$active:e===d+1,$completed:e>d+1,children:[t.jsx("div",{className:"number",children:e>d+1?"✓":d+1}),t.jsx("span",{className:"label",children:a})]})]},a))}),t.jsx("form",{onSubmit:k,children:t.jsxs(N,{mode:"wait",children:[e===1&&t.jsx(s.div,{variants:h,initial:"enter",animate:"center",exit:"exit",children:t.jsx(O,{onSelectRole:w,selectedRole:o})},"step1"),e===2&&t.jsxs(s.div,{variants:h,initial:"enter",animate:"center",exit:"exit",children:[t.jsxs(de,{children:[t.jsx(n,{label:"Full Name",value:l.fullName,onChange:a=>c("fullName",a),placeholder:"Your full name",required:!0}),t.jsxs(f,{children:[t.jsx(n,{label:"Username",value:l.username,onChange:a=>c("username",a),placeholder:"Choose a username",required:!0}),t.jsx(n,{label:"Email",type:"email",value:l.email,onChange:a=>c("email",a),placeholder:"your@email.com",required:!0})]}),t.jsx(n,{label:"Password",type:"password",value:l.password,onChange:a=>c("password",a),placeholder:"Minimum 8 characters",required:!0}),t.jsxs(f,{children:[t.jsx(n,{label:"Phone",value:l.phone,onChange:a=>c("phone",a),placeholder:"+1 (555) 000-0000"}),t.jsx(n,{label:"Government ID",value:l.governmentId,onChange:a=>c("governmentId",a),placeholder:"ID number"})]}),t.jsx(n,{label:"Bio",type:"textarea",value:l.bio,onChange:a=>c("bio",a),placeholder:"Tell us about yourself..."})]}),t.jsx(b,{type:"button",onClick:()=>i(3),whileHover:{scale:1.02},whileTap:{scale:.98},children:t.jsx("span",{children:"Continue →"})}),t.jsx(y,{type:"button",onClick:()=>i(1),children:"← Change Role"})]},"step2"),e===3&&t.jsxs(s.div,{variants:h,initial:"enter",animate:"center",exit:"exit",children:[o==="artist"&&t.jsx(K,{formData:l,updateField:c}),o==="auctioneer"&&t.jsx(te,{formData:l,updateField:c}),o==="bidder"&&t.jsx(ae,{formData:l,updateField:c}),t.jsx(b,{type:"submit",disabled:p,whileHover:{scale:p?1:1.02},whileTap:{scale:p?1:.98},children:t.jsx("span",{children:p?"Creating Account...":"Join Evergreen Gallery"})}),t.jsx(y,{type:"button",onClick:()=>i(2),children:"← Back to Basic Info"})]},"step3")]})})]})}export{he as R};
