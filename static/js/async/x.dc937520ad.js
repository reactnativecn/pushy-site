"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([["x"],{Ba(e,t,r){var l=r.r("JP");r.d(t,{},{H:function(e,t){var r=e.append("foreignObject").attr("width","100000"),a=r.append("xhtml:div");a.attr("xmlns","http://www.w3.org/1999/xhtml");var o=t.label;switch(typeof o){case"function":a.insert(o);break;case"object":a.insert(function(){return o});break;default:a.html(o)}l.A(a,t.labelStyle),a.style("display","inline-block"),a.style("white-space","nowrap");var i=a.node().getBoundingClientRect();return r.attr("width",i.width).attr("height",i.height),r}})},JP(e,t,r){var l=r.r("ON"),a=r.r("UR"),o=/:/g;function i(e){return e?String(e).replace(o,"\\:"):""}r.d(t,{},{A:function(e,t){t&&e.attr("style",t)},D:function(e,t){return!!e.children(t).length},c:function(e,t){var r=t.graph();if(l.A(r)){var o=r.transition;if(a.A(o))return o(e)}return e},g:function(e){return i(e.v)+":"+i(e.w)+":"+i(e.name)},n:function(e,t,r){t&&e.attr("class",t).attr("class",r+" "+e.attr("class"))}})},gjz(e,t,r){var l=r.r("Wq"),a=r.r("ja");t.A=(e,t)=>l.A.lang.round(a.A.parse(e)[t])},Hr(e,t,r){var l=r.r("w7"),a=r.r("Ev"),o=r.r("Yo");r.r("v2u"),r.r("oZ"),r.r("tD"),r.r("h0"),r.r("Lu");let i={parser:l.p,db:l.f,renderer:a.f,styles:a.a,init:e=>{e.flowchart||(e.flowchart={}),e.flowchart.arrowMarkerAbsolute=e.arrowMarkerAbsolute,(0,o.p)({flowchart:{arrowMarkerAbsolute:e.arrowMarkerAbsolute}}),a.f.setConf(e.flowchart),l.f.clear(),l.f.setGen("gen-2")}};r.d(t,{},{diagram:i})},Ev(e,t,r){var l=r.r("xC"),a=r.r("NK"),o=r.r("Ba"),i=r.r("v2u"),n=r.r("FK"),s=r.r("Yo"),d=r.r("gjz"),c=r.r("Cv");let p={},b=async function(e,t,r,l,a,i){let n=l.select(`[id="${r}"]`);for(let r of Object.keys(e)){let l,d=e[r],c="default";d.classes.length>0&&(c=d.classes.join(" ")),c+=" flowchart-label";let p=s.k(d.styles),b=void 0!==d.text?d.text:d.id;if(s.l.info("vertex",d,d.labelType),"markdown"===d.labelType)s.l.info("vertex",d,d.labelType);else if(s.m((0,s.c)().flowchart.htmlLabels)){let e={label:b};(l=o.H(n,e).node()).parentNode.removeChild(l)}else{let e=a.createElementNS("http://www.w3.org/2000/svg","text");for(let t of(e.setAttribute("style",p.labelStyle.replace("color:","fill:")),b.split(s.e.lineBreakRegex))){let r=a.createElementNS("http://www.w3.org/2000/svg","tspan");r.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve"),r.setAttribute("dy","1em"),r.setAttribute("x","1"),r.textContent=t,e.appendChild(r)}l=e}let w=0,u="";switch(d.type){case"round":w=5,u="rect";break;case"square":case"group":default:u="rect";break;case"diamond":u="question";break;case"hexagon":u="hexagon";break;case"odd":case"odd_right":u="rect_left_inv_arrow";break;case"lean_right":u="lean_right";break;case"lean_left":u="lean_left";break;case"trapezoid":u="trapezoid";break;case"inv_trapezoid":u="inv_trapezoid";break;case"circle":u="circle";break;case"ellipse":u="ellipse";break;case"stadium":u="stadium";break;case"subroutine":u="subroutine";break;case"cylinder":u="cylinder";break;case"doublecircle":u="doublecircle"}let f=await s.r(b,(0,s.c)());t.setNode(d.id,{labelStyle:p.labelStyle,shape:u,labelText:f,labelType:d.labelType,rx:w,ry:w,class:c,style:p.style,id:d.id,link:d.link,linkTarget:d.linkTarget,tooltip:i.db.getTooltip(d.id)||"",domId:i.db.lookUpDomId(d.id),haveCallback:d.haveCallback,width:"group"===d.type?500:void 0,dir:d.dir,type:d.type,props:d.props,padding:(0,s.c)().flowchart.padding}),s.l.info("setNode",{labelStyle:p.labelStyle,labelType:d.labelType,shape:u,labelText:f,rx:w,ry:w,class:c,style:p.style,id:d.id,domId:i.db.lookUpDomId(d.id),width:"group"===d.type?500:void 0,type:d.type,dir:d.dir,props:d.props,padding:(0,s.c)().flowchart.padding})}},w=async function(e,t,r){let a,o;s.l.info("abc78 edges = ",e);let i=0,n={};if(void 0!==e.defaultStyle){let t=s.k(e.defaultStyle);a=t.style,o=t.labelStyle}for(let r of e){i++;let d="L-"+r.start+"-"+r.end;void 0===n[d]?n[d]=0:n[d]++,s.l.info("abc78 new entry",d,n[d]);let c=d+"-"+n[d];s.l.info("abc78 new link id to be used is",d,c,n[d]);let b="LS-"+r.start,w="LE-"+r.end,u={style:"",labelStyle:""};switch(u.minlen=r.length||1,"arrow_open"===r.type?u.arrowhead="none":u.arrowhead="normal",u.arrowTypeStart="arrow_open",u.arrowTypeEnd="arrow_open",r.type){case"double_arrow_cross":u.arrowTypeStart="arrow_cross";case"arrow_cross":u.arrowTypeEnd="arrow_cross";break;case"double_arrow_point":u.arrowTypeStart="arrow_point";case"arrow_point":u.arrowTypeEnd="arrow_point";break;case"double_arrow_circle":u.arrowTypeStart="arrow_circle";case"arrow_circle":u.arrowTypeEnd="arrow_circle"}let f="",h="";switch(r.stroke){case"normal":f="fill:none;",void 0!==a&&(f=a),void 0!==o&&(h=o),u.thickness="normal",u.pattern="solid";break;case"dotted":u.thickness="normal",u.pattern="dotted",u.style="fill:none;stroke-width:2px;stroke-dasharray:3;";break;case"thick":u.thickness="thick",u.pattern="solid",u.style="stroke-width: 3.5px;fill:none;";break;case"invisible":u.thickness="invisible",u.pattern="solid",u.style="stroke-width: 0;fill:none;"}if(void 0!==r.style){let e=s.k(r.style);f=e.style,h=e.labelStyle}u.style=u.style+=f,u.labelStyle=u.labelStyle+=h,void 0!==r.interpolate?u.curve=s.n(r.interpolate,l.l):void 0!==e.defaultInterpolate?u.curve=s.n(e.defaultInterpolate,l.l):u.curve=s.n(p.curve,l.l),void 0===r.text?void 0!==r.style&&(u.arrowheadStyle="fill: #333"):(u.arrowheadStyle="fill: #333",u.labelpos="c"),u.labelType=r.labelType,u.label=await s.r(r.text.replace(s.e.lineBreakRegex,`
`),(0,s.c)()),void 0===r.style&&(u.style=u.style||"stroke: #333; stroke-width: 1.5px;fill:none;"),u.labelStyle=u.labelStyle.replace("color:","fill:"),u.id=c,u.classes="flowchart-link "+b+" "+w,t.setEdge(r.start,r.end,u,i)}};r.d(t,{},{a:e=>{var t;let r,l,a,o;return`.label {
    font-family: ${e.fontFamily};
    color: ${e.nodeTextColor||e.textColor};
  }
  .cluster-label text {
    fill: ${e.titleColor};
  }
  .cluster-label span,p {
    color: ${e.titleColor};
  }

  .label text,span,p {
    fill: ${e.nodeTextColor||e.textColor};
    color: ${e.nodeTextColor||e.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.mainBkg};
    stroke: ${e.nodeBorder};
    stroke-width: 1px;
  }
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .katex path {
    fill: #000;
    stroke: #000;
    stroke-width: 1px;
  }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${e.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${t=e.edgeLabelBackground,l=(r=d.A)(t,"r"),a=r(t,"g"),o=r(t,"b"),c.A(l,a,o,.5)};
    // background-color: 
  }

  .cluster rect {
    fill: ${e.clusterBkg};
    stroke: ${e.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${e.titleColor};
  }

  .cluster span,p {
    color: ${e.titleColor};
  }
  /* .cluster div {
    color: ${e.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${e.fontFamily};
    font-size: 12px;
    background: ${e.tertiaryColor};
    border: 1px solid ${e.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
`},f:{setConf:function(e){for(let t of Object.keys(e))p[t]=e[t]},addVertices:b,addEdges:w,getClasses:function(e,t){return t.db.getClasses()},draw:async function(e,t,r,l){let o,d;s.l.info("Drawing flowchart");let c=l.db.getDirection();void 0===c&&(c="TD");let{securityLevel:p,flowchart:u}=(0,s.c)(),f=u.nodeSpacing||50,h=u.rankSpacing||50;"sandbox"===p&&(o=a.L("#i"+t));let g="sandbox"===p?a.L(o.nodes()[0].contentDocument.body):a.L("body"),y="sandbox"===p?o.nodes()[0].contentDocument:document,k=new i.T({multigraph:!0,compound:!0}).setGraph({rankdir:c,nodesep:f,ranksep:h,marginx:0,marginy:0}).setDefaultEdgeLabel(function(){return{}}),x=l.db.getSubGraphs();s.l.info("Subgraphs - ",x);for(let e=x.length-1;e>=0;e--)d=x[e],s.l.info("Subgraph - ",d),l.db.addVertex(d.id,{text:d.title,type:d.labelType},"group",void 0,d.classes,d.dir);let v=l.db.getVertices(),m=l.db.getEdges();s.l.info("Edges",m);let S=0;for(S=x.length-1;S>=0;S--){d=x[S],a.U("cluster").append("text");for(let e=0;e<d.nodes.length;e++)s.l.info("Setting up subgraphs",d.nodes[e],d.id),k.setParent(d.nodes[e],d.id)}await b(v,k,t,g,y,l),await w(m,k);let T=g.select(`[id="${t}"]`),C=g.select("#"+t+" g");if(await n.r(C,k,["point","circle","cross"],"flowchart",t),s.u.insertTitle(T,"flowchartTitleText",u.titleTopMargin,l.db.getDiagramTitle()),s.o(k,T,u.diagramPadding,u.useMaxWidth),l.db.indexNodes("subGraph"+S),!u.htmlLabels)for(let e of y.querySelectorAll('[id="'+t+'"] .edgeLabel .label')){let t=e.getBBox(),r=y.createElementNS("http://www.w3.org/2000/svg","rect");r.setAttribute("rx",0),r.setAttribute("ry",0),r.setAttribute("width",t.width),r.setAttribute("height",t.height),e.insertBefore(r,e.firstChild)}Object.keys(v).forEach(function(e){let r=v[e];if(r.link){let l=a.L("#"+t+' [id="'+e+'"]');if(l){let e=y.createElementNS("http://www.w3.org/2000/svg","a");e.setAttributeNS("http://www.w3.org/2000/svg","class",r.classes.join(" ")),e.setAttributeNS("http://www.w3.org/2000/svg","href",r.link),e.setAttributeNS("http://www.w3.org/2000/svg","rel","noopener"),"sandbox"===p?e.setAttributeNS("http://www.w3.org/2000/svg","target","_top"):r.linkTarget&&e.setAttributeNS("http://www.w3.org/2000/svg","target",r.linkTarget);let t=l.insert(function(){return e},":first-child"),a=l.select(".label-container");a&&t.append(function(){return a.node()});let o=l.select(".label");o&&t.append(function(){return o.node()})}}})}}})}}]);