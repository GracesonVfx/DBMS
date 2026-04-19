import{d as f,j as r,N as j,l as T,n as v,r as c,k as u,g as s,m as h,z as p}from"./index-Drw7r9O7.js";import{F as a}from"./FormField-DaP0jcPT.js";import{S as w}from"./ScrollProgress-CrYQu-yb.js";const A=s.div`
  min-height: 100vh;
  padding: 120px 4rem 4rem;
  max-width: 1000px;
  margin: 0 auto;
  
  @media (max-width: ${({theme:e})=>e.breakpoints.md}) {
    padding: 100px 1.5rem 2rem;
  }
`,I=s.h1`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 2.5rem;
  color: ${({theme:e})=>e.colors.bark};
  margin-bottom: 2rem;
  
  .accent {
    color: ${({theme:e})=>e.colors.gold};
    font-style: italic;
  }
`,$=s(h.form)`
  background: ${({theme:e})=>e.colors.white};
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: ${({theme:e})=>e.shadows.md};
  display: grid;
  gap: 1.25rem;
  margin-bottom: 3rem;
`,C=s.h3`
  font-family: ${({theme:e})=>e.fonts.heading};
  font-size: 1.5rem;
  color: ${({theme:e})=>e.colors.bark};
`,g=s.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`,k=s(h.button)`
  padding: 0.9rem 2rem;
  font-family: ${({theme:e})=>e.fonts.ui};
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.colors.cream};
  background: linear-gradient(135deg, #C6993F, #D4AF57);
  border: none;
  border-radius: 8px;
  cursor: pointer;
`,F=s.div`
  display: grid;
  gap: 1rem;
`,B=s.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: ${({theme:e})=>e.colors.white};
  border-radius: 12px;
  border-left: 4px solid ${({$status:e,theme:o})=>e==="active"?o.colors.moss:e==="ended"?o.colors.textMuted:o.colors.gold};
  box-shadow: ${({theme:e})=>e.shadows.sm};
  
  .info h4 {
    font-family: ${({theme:e})=>e.fonts.heading};
    font-size: 1.1rem;
    color: ${({theme:e})=>e.colors.bark};
  }
  
  .info p {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.85rem;
    color: ${({theme:e})=>e.colors.textMuted};
  }
  
  .status {
    font-family: ${({theme:e})=>e.fonts.ui};
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.4rem 0.8rem;
    border-radius: 100px;
    background: ${({$status:e})=>e==="active"?"rgba(45, 80, 22, 0.1)":e==="ended"?"rgba(0,0,0,0.05)":"rgba(198, 153, 63, 0.1)"};
    color: ${({$status:e,theme:o})=>e==="active"?o.colors.moss:e==="ended"?o.colors.textMuted:o.colors.gold};
  }
`;function S(){const{user:e}=f(),[o,x]=c.useState([]),[n,m]=c.useState({artworkId:"",startTime:"",endTime:"",startingBid:"",reservePrice:"",bidIncrement:"10"}),d=c.useCallback(async()=>{try{const t=await u.getAuctions();x(t.auctions)}catch(t){console.error("Failed to fetch auctions:",t)}},[]);c.useEffect(()=>{d()},[d]);const b=async t=>{t.preventDefault();try{await u.createAuction({artworkId:parseInt(n.artworkId),startTime:n.startTime,endTime:n.endTime,startingBid:n.startingBid,reservePrice:n.reservePrice||void 0,bidIncrement:n.bidIncrement}),p.success("Auction created successfully!"),m({artworkId:"",startTime:"",endTime:"",startingBid:"",reservePrice:"",bidIncrement:"10"}),d()}catch(l){p.error(l.message||"Failed to create auction")}},i=(t,l)=>{m(y=>({...y,[t]:l}))};return r.jsxs(A,{children:[r.jsxs(I,{children:["Auction ",r.jsx("span",{className:"accent",children:"Management"})]}),r.jsxs($,{onSubmit:b,children:[r.jsx(C,{children:"Create New Auction"}),r.jsx(a,{label:"Artwork ID",type:"number",value:n.artworkId,onChange:t=>i("artworkId",t),placeholder:"Enter artwork ID",required:!0}),r.jsxs(g,{children:[r.jsx(a,{label:"Start Time",type:"datetime-local",value:n.startTime,onChange:t=>i("startTime",t),required:!0}),r.jsx(a,{label:"End Time",type:"datetime-local",value:n.endTime,onChange:t=>i("endTime",t),required:!0})]}),r.jsxs(g,{children:[r.jsx(a,{label:"Starting Bid ($)",type:"number",value:n.startingBid,onChange:t=>i("startingBid",t),placeholder:"100",required:!0}),r.jsx(a,{label:"Reserve Price ($)",type:"number",value:n.reservePrice,onChange:t=>i("reservePrice",t),placeholder:"Optional"})]}),r.jsx(a,{label:"Bid Increment ($)",type:"number",value:n.bidIncrement,onChange:t=>i("bidIncrement",t),placeholder:"10"}),r.jsx(k,{type:"submit",whileHover:{scale:1.02},whileTap:{scale:.98},children:"Create Auction"})]}),r.jsx("h3",{style:{fontFamily:"'Playfair Display', serif",marginBottom:"1rem"},children:"Active Auctions"}),r.jsxs(F,{children:[o.map(t=>r.jsxs(B,{$status:t.STATUS||"pending",children:[r.jsxs("div",{className:"info",children:[r.jsx("h4",{children:t.ARTWORK_TITLE||"Artwork"}),r.jsxs("p",{children:["Current Bid: $",t.CURRENT_BID||t.STARTING_BID," •"," ",t.BID_COUNT||0," bids"]})]}),r.jsx("span",{className:"status",children:t.STATUS||"pending"})]},t.AUCTION_ID)),o.length===0&&r.jsx("p",{style:{fontFamily:"'Lora', serif",fontStyle:"italic",color:"#8D7B6E"},children:"No auctions yet. Create your first one above."})]})]})}function E(){const{user:e,loading:o}=f();return o?null:!e||(e.ROLE||e.role)!=="auctioneer"?r.jsx(j,{to:"/",replace:!0}):r.jsxs(r.Fragment,{children:[r.jsx(w,{}),r.jsx(T,{children:r.jsx(v,{index:!0,element:r.jsx(S,{})})})]})}export{E as default};
