import{r as p,j as r,g as e,m as b}from"./index-Drw7r9O7.js";const f=e.div`
  position: relative;
`,h=e.label`
  display: block;
  font-family: ${({theme:o})=>o.fonts.ui};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({theme:o,$focused:s})=>s?o.colors.moss:o.colors.textMuted};
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
`,n=`
  width: 100%;
  padding: 0.85rem 1rem;
  border: 2px solid;
  border-radius: 8px;
  font-family: 'Lora', serif;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #FFFFFF;
  
  &::placeholder {
    color: #BDB4AA;
    font-style: italic;
  }
  
  &:focus {
    outline: none;
  }
`,v=e.input`
  ${n}
  border-color: ${({theme:o,$focused:s})=>s?o.colors.moss:o.colors.sand};
  
  &:focus {
    border-color: ${({theme:o})=>o.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`,$=e.textarea`
  ${n}
  border-color: ${({theme:o,$focused:s})=>s?o.colors.moss:o.colors.sand};
  min-height: 120px;
  resize: vertical;
  
  &:focus {
    border-color: ${({theme:o})=>o.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`,F=e.select`
  ${n}
  border-color: ${({theme:o,$focused:s})=>s?o.colors.moss:o.colors.sand};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238D7B6E' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  padding-right: 2.5rem;
  
  &:focus {
    border-color: ${({theme:o})=>o.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`,w=e(b.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: ${({theme:o})=>o.colors.gold};
  border-radius: 0 0 8px 8px;
`;function k({label:o,type:s="text",value:d,onChange:u,placeholder:x,required:m,options:a,...g}){const[l,i]=p.useState(!1),c={value:d,onChange:t=>u(t.target.value),onFocus:()=>i(!0),onBlur:()=>i(!1),placeholder:x,required:m,$focused:l,...g};return r.jsxs(f,{children:[o&&r.jsx(h,{$focused:l,children:o}),s==="textarea"?r.jsx($,{...c}):s==="select"?r.jsxs(F,{...c,children:[r.jsx("option",{value:"",children:"Select..."}),a==null?void 0:a.map(t=>r.jsx("option",{value:t.value,children:t.label},t.value))]}):r.jsx(v,{type:s,...c}),l&&r.jsx(w,{layoutId:"focus-line",initial:{scaleX:0},animate:{scaleX:1},exit:{scaleX:0},transition:{duration:.3}})]})}export{k as F};
