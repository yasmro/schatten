import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t}from"./iframe-D-UTIsE1.js";import{n,t as r}from"./Badge-C3-VZnXC.js";import{n as i,r as a,t as o}from"./CellGroup-UpS0V0BO.js";var s,c,l,u,d;function f(){return(f=e((()=>{n(),a(),s=t(),c={title:`Components/lv1/CellGroup`,component:o,parameters:{docs:{description:{component:"Parity stories — React `<CellGroup>` and hand-written vanilla HTML carrying\nthe matching `.st-cell-group` class chain must render pixel-identical. Backs\nthe VRT in `CellGroup.parity.vrt.spec.ts`.\n\nThe React imports pull in `CellGroup.css` and `Badge.css` as side effects, so\nthe rules are loaded for the vanilla half too."}},layout:`padded`}},l=`st-badge st-badge--success st-badge--subtle st-badge--sm`,u={name:`React vs Vanilla HTML`,render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,gap:`3rem`,alignItems:`flex-start`},children:[(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`,width:320},children:[(0,s.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`React`}),(0,s.jsxs)(o,{direction:`row`,as:`dl`,children:[(0,s.jsx)(i,{label:`Visitors`,value:`530`,badge:(0,s.jsx)(r,{variant:`success`,size:`sm`,children:`Up`})}),(0,s.jsx)(i,{label:`Likes`,value:`159`})]}),(0,s.jsxs)(o,{direction:`row`,variant:`unframed`,labelPosition:`bottom`,as:`dl`,children:[(0,s.jsx)(i,{label:`Visitors`,value:`530`}),(0,s.jsx)(i,{label:`Likes`,value:`159`})]}),(0,s.jsxs)(o,{children:[(0,s.jsx)(i,{badge:(0,s.jsx)(r,{variant:`success`,size:`sm`,children:`Up`}),children:`Free content beside a badge`}),(0,s.jsx)(i,{label:`Total`,value:`12`,children:`Content after the pair`})]})]}),(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`1.5rem`,width:320},children:[(0,s.jsx)(`p`,{className:`text-xs text-foreground-muted`,children:`Vanilla HTML`}),(0,s.jsxs)(`dl`,{className:`st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top`,children:[(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`dt`,{className:`st-cell-group__label`,children:`Visitors`}),(0,s.jsx)(`dd`,{className:`st-cell-group__value`,children:`530`}),(0,s.jsx)(`dd`,{className:`st-cell-group__badge`,children:(0,s.jsx)(`span`,{className:l,children:`Up`})})]}),(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`dt`,{className:`st-cell-group__label`,children:`Likes`}),(0,s.jsx)(`dd`,{className:`st-cell-group__value`,children:`159`})]})]}),(0,s.jsxs)(`dl`,{className:`st-cell-group st-cell-group--row st-cell-group--unframed st-cell-group--label-bottom`,children:[(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`dt`,{className:`st-cell-group__label`,children:`Visitors`}),(0,s.jsx)(`dd`,{className:`st-cell-group__value`,children:`530`})]}),(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`dt`,{className:`st-cell-group__label`,children:`Likes`}),(0,s.jsx)(`dd`,{className:`st-cell-group__value`,children:`159`})]})]}),(0,s.jsxs)(`div`,{className:`st-cell-group st-cell-group--column st-cell-group--framed st-cell-group--label-top`,children:[(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`div`,{className:`st-cell-group__content`,children:`Free content beside a badge`}),(0,s.jsx)(`div`,{className:`st-cell-group__badge`,children:(0,s.jsx)(`span`,{className:l,children:`Up`})})]}),(0,s.jsxs)(`div`,{className:`st-cell-group__item`,children:[(0,s.jsx)(`div`,{className:`st-cell-group__label`,children:`Total`}),(0,s.jsx)(`div`,{className:`st-cell-group__value`,children:`12`}),(0,s.jsx)(`div`,{className:`st-cell-group__content`,children:`Content after the pair`})]})]})]})]})},d=[`Parity`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'React vs Vanilla HTML',
  render: () => (
    <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
      <div style={{ display: 'grid', gap: '1.5rem', width: 320 }}>
        <p className="text-xs text-foreground-muted">React</p>
        <CellGroup direction="row" as="dl">
          <CellGroupItem
            label="Visitors"
            value="530"
            badge={
              <Badge variant="success" size="sm">
                Up
              </Badge>
            }
          />
          <CellGroupItem label="Likes" value="159" />
        </CellGroup>
        <CellGroup direction="row" variant="unframed" labelPosition="bottom" as="dl">
          <CellGroupItem label="Visitors" value="530" />
          <CellGroupItem label="Likes" value="159" />
        </CellGroup>
        <CellGroup>
          <CellGroupItem
            badge={
              <Badge variant="success" size="sm">
                Up
              </Badge>
            }
          >
            Free content beside a badge
          </CellGroupItem>
          <CellGroupItem label="Total" value="12">
            Content after the pair
          </CellGroupItem>
        </CellGroup>
      </div>
      <div style={{ display: 'grid', gap: '1.5rem', width: 320 }}>
        <p className="text-xs text-foreground-muted">Vanilla HTML</p>
        <dl className="st-cell-group st-cell-group--row st-cell-group--framed st-cell-group--label-top">
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Visitors</dt>
            <dd className="st-cell-group__value">530</dd>
            <dd className="st-cell-group__badge">
              <span className={BADGE}>Up</span>
            </dd>
          </div>
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Likes</dt>
            <dd className="st-cell-group__value">159</dd>
          </div>
        </dl>
        <dl className="st-cell-group st-cell-group--row st-cell-group--unframed st-cell-group--label-bottom">
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Visitors</dt>
            <dd className="st-cell-group__value">530</dd>
          </div>
          <div className="st-cell-group__item">
            <dt className="st-cell-group__label">Likes</dt>
            <dd className="st-cell-group__value">159</dd>
          </div>
        </dl>
        <div className="st-cell-group st-cell-group--column st-cell-group--framed st-cell-group--label-top">
          <div className="st-cell-group__item">
            <div className="st-cell-group__content">Free content beside a badge</div>
            <div className="st-cell-group__badge">
              <span className={BADGE}>Up</span>
            </div>
          </div>
          <div className="st-cell-group__item">
            <div className="st-cell-group__label">Total</div>
            <div className="st-cell-group__value">12</div>
            <div className="st-cell-group__content">Content after the pair</div>
          </div>
        </div>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Parity,d as __namedExportsOrder,c as default};