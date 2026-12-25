{
const $=(q,e=document)=>e.querySelector(q),all=(q,e=document)=>[...e.querySelectorAll(q)],calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// pickers: choose on one side, read on the other
all("[data-pick]").forEach(p=>{const T=all("[role=tab]",p),P=all("[role=tabpanel]",p),on=(i,f)=>{T.forEach((t,j)=>{t.setAttribute("aria-selected",i===j);t.tabIndex=i===j?0:-1;P[j].hidden=i!==j;P[j].classList.toggle("go",i===j&&!calm)});if(f)T[i].focus()};
 T.forEach((t,i)=>{t.onclick=()=>on(i);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();on((i+d+T.length)%T.length,true)}}})});
// the tangle in the hero, every fifth point carries a step
const d=$(".demo"),k=$(".knot"),kp=$("path",k),li=all("li",k),m=$("main"),lp=$("#line path");
const M=[[.12,.10],[.5,-.03],[.9,.2],[.55,.5],[.08,.3],[.44,.20],[.86,.02],[.98,.45],[.3,.72],[.02,.5],[.10,.44],[.55,.05],[.98,.62],[.6,.95],[.2,.6],[.50,.38],[.8,.7],[.4,1],[-.02,.8],[.3,.4],[.30,.62],[.9,.35],[1,.85],[.5,.6],[.05,1],[.16,.90],[.4,.75],[.7,1.02],[.95,.9],[.8,.6],[.52,.80]];
const flat=()=>k.dataset.dir==="h"&&innerWidth>860,X0=()=>+(k.dataset.x||14);
const tidy=(i,W,H)=>flat()?[13+(W-13)*i/30,H*.36]:[X0(),12+(H-12)*i/30];
let v=calm?1:0,to=v,raf=0,cur=0,tl=0,TB=[],L=0;
const curve=P=>{let s="M"+P[0];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;s+="C"+[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(n=>n.toFixed(1))}return s};
const draw=()=>{const W=k.clientWidth,H=k.clientHeight,P=M.map((p,i)=>{const e=Math.max(0,Math.min(1,v*1.6-i/M.length*.6)),q=e*e*(3-2*e),t=tidy(i,W,H);return[p[0]*W+(t[0]-p[0]*W)*q,p[1]*H+(t[1]-p[1]*H)*q]});kp.setAttribute("d",curve(P));k.classList.toggle("row",flat()&&v>.55);
 li.forEach((l,i)=>{const p=P[i*5],w=l.firstElementChild.offsetWidth+$(".t",l).offsetWidth+16;l.style.transform=`translate(${flat()&&v>.55?p[0]:Math.min(p[0],W-w+13)}px,${p[1]-l.firstElementChild.offsetHeight/2}px)`})};
// one line down the page: way points sit in the markup, bends are added here
const route=()=>{const O=m.getBoundingClientRect(),K=k.getBoundingClientRect(),e=tidy(30,k.clientWidth,k.clientHeight),R=innerWidth>860?44:20;let P=[[K.left-O.left+e[0],K.top-O.top+e[1],0]];
 const last=()=>P[P.length-1],push=(x,y,h)=>{const a=last();if(Math.abs(a[0]-x)>1&&Math.abs(a[1]-y)>1)P.push(h?[x,a[1],R]:[a[0],y,R]);P.push([x,y,R])};
 all(".wp",m).forEach(w=>{const b=w.getBoundingClientRect();if(getComputedStyle(w).display==="none")return;const x=b.left-O.left,y=b.top-O.top;
  push(x,y,w.dataset.bend==="h")});
 const B=$(".end .btn").getBoundingClientRect(),bx=last()[0]>B.left-O.left+B.width/2?B.right-O.left-2:B.left-O.left+2;push(bx,B.top-O.top+B.height/2);
 P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>.5);
 let s=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<P.length;i++){const a=P[i-1],p=P[i],c=P[i+1];if(!c){s+=`L${p[0]} ${p[1]}`;break}const l1=Math.hypot(p[0]-a[0],p[1]-a[1]),l2=Math.hypot(c[0]-p[0],c[1]-p[1]),r=Math.min(p[2],l1/2,l2/2);s+=`L${p[0]+(a[0]-p[0])/l1*r} ${p[1]+(a[1]-p[1])/l1*r}Q${p[0]} ${p[1]} ${p[0]+(c[0]-p[0])/l2*r} ${p[1]+(c[1]-p[1])/l2*r}`}
 lp.setAttribute("d",s);L=lp.getTotalLength();TB=[];let top=0;for(let l=0;l<=L;l+=14){top=Math.max(top,lp.getPointAtLength(l).y);TB.push(top)}lp.style.strokeDasharray=`${L} ${L}`;window.stepSpans&&stepSpans(lp,L,O);aim()};
// a visitor who jumps past the example still gets the clear line
const aim=()=>{if(to<1&&d.flip&&k.getBoundingClientRect().bottom<0){d.flip(true);return}const y=innerHeight*.64-m.getBoundingClientRect().top;if(v<1)tl=0;else if(calm||scrollY+innerHeight>=document.documentElement.scrollHeight-4)tl=L;else{let a=0,b=TB.length;while(a<b){const c=(a+b)>>1;TB[c]>y?b=c:a=c+1}tl=Math.min(L,a*14)}if(calm){cur=tl;put()}else if(!raf)raf=requestAnimationFrame(run)};
const put=()=>{lp.style.strokeDashoffset=L-cur;lp.style.visibility=cur<2?"hidden":"";window.stepLine&&stepLine(cur)};
const run=()=>{raf=0;let more=false;if(v!==to){v+=Math.sign(to-v)*Math.min(.016,Math.abs(to-v));draw();more=true;if(v===1||to===0)aim()}
 if(v===1&&tl>cur){const T=-m.getBoundingClientRect().top-40;let i=Math.floor(cur/14);if(TB[i]<T){while(i<TB.length&&TB[i]<T)i++;cur=Math.min(tl,i*14)}}
 const g=tl-cur;if(Math.abs(g)>.6){cur+=Math.sign(g)*Math.min(Math.abs(g)*.13+.5,Math.abs(g),g<0?400:window.stepSpeed&&stepSpeed(cur)||Math.max(26,g*.04));put();more=true}if(more&&!raf)raf=requestAnimationFrame(run)};
d.addEventListener("flip",e=>{to=e.detail?1:0;if(calm){v=to;draw();aim()}else if(!raf)raf=requestAnimationFrame(run)});
addEventListener("reroute",route);addEventListener("scroll",aim,{passive:true});new ResizeObserver(()=>{draw();route()}).observe(m);document.fonts.ready.then(()=>{draw();route()});draw();route();put();
}
