{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,wide=matchMedia("(min-width:800px) and (hover:hover)");
// example switch: starts by hand, turns automatic once when it is in view
document.querySelectorAll("[data-demo]").forEach(d=>{
  let touched=false;const bs=[...d.querySelectorAll("[data-set]")];
  const set=a=>{d.classList.toggle("auto",a);document.documentElement.classList.toggle("is-auto",a);bs.forEach(b=>b.setAttribute("aria-pressed",(b.dataset.set==="auto")===a));d.dispatchEvent(new CustomEvent("flip",{detail:a}))};
  d.flip=a=>{touched=true;set(a)};
  bs.forEach(b=>b.onclick=()=>d.flip(b.dataset.set==="auto"));set(calm);
  if(!calm){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>touched||set(true),1900)}},{threshold:.35});o.observe(d)}
});
// numbers slide up from behind an edge, only when they start below the fold
if(!calm){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const m=e.target;m.classList.add("in");o.unobserve(m);setTimeout(()=>m.classList.remove("mask","in"),900)}}),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(r=>{const p=r.parentElement;if(p.getBoundingClientRect().top>innerHeight){p.classList.add("mask");o.observe(p)}})}
// logos
const COS=window.COS||[];
document.querySelectorAll(".sky").forEach(sky=>{
  const L=[...sky.querySelectorAll(".lg")],tip=sky.querySelector(".tip"),mode=sky.dataset.mode,N=L.length;let hot=null,raf=0,seen=false,t=0,last=0,speed=1,mx=0,my=0,px=0,py=0;
  const show=b=>{hot=b;if(!b){tip.classList.remove("on");return}
    const c=COS[b.dataset.i];tip.replaceChildren();const n=document.createElement("b");n.textContent=c[0];tip.append(n,c[1],document.createElement("br"),c[2]);
    const r=b.getBoundingClientRect(),s=sky.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
    let x=r.left-s.left+r.width/2-w/2,y=r.bottom-s.top+6;if(y+h>s.height-4&&mode!=="still")y=r.top-s.top-h-6;
    tip.style.transform=`translate(${Math.max(8,Math.min(x,s.width-w-8))}px,${Math.max(mode==="still"?-120:4,y)}px)`;tip.classList.add("on")};
  L.forEach(b=>{b.onmouseenter=()=>wide.matches&&show(b);b.onmouseleave=()=>wide.matches&&show(null);b.onfocus=()=>b.matches(":focus-visible")&&show(b);b.onblur=()=>show(null);b.onclick=()=>show(hot===b&&!wide.matches?null:b)});
  const spots=[[-.40,-.30,.5],[-.14,-.36,-.5],[.13,-.27,.15],[.40,-.34,-.2],[-.30,.02,-.35],[-.05,.0,.75],[.25,.05,-.65],[.43,.06,.55],[-.42,.33,.1],[-.17,.31,.35],[.10,.35,-.15],[.34,.37,.3]];
  const cur=L.map(()=>null),want=[];const put=(b,x,y,s,z)=>{const i=L.indexOf(b);want[i]={b,x,y,s,z,w:(b.offsetWidth+16)*s/2,h:(b.offsetHeight+10)*s/2}};
  // keep logos from covering each other, then ease towards the free spot
  const settle=()=>{if(want.length<N)return;for(let n=0;n<5;n++)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=want[i],c=want[j],ox=a.w+c.w-Math.abs(a.x-c.x),oy=a.h+c.h-Math.abs(a.y-c.y);if(ox>0&&oy>0){if(ox<oy){const d=ox/2*(a.x<c.x?-1:1);a.x+=d;c.x-=d}else{const d=oy/2*(a.y<c.y?-1:1);a.y+=d;c.y-=d}}}
    want.forEach((q,i)=>{const o=cur[i],f=!o||Math.abs(q.x-o.x)>400?1:.07;const x=o?o.x+(q.x-o.x)*f:q.x,y=o?o.y+(q.y-o.y)*f:q.y;cur[i]={x,y};place(q.b,x,y,q.s,q.z)})};
  const place=(b,x,y,s,z)=>{b.style.transform=`translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;b.style.zIndex=Math.round(z*20)+30};
  const draw=()=>{const W=sky.clientWidth,H=sky.clientHeight,k=Math.min(1,W/1240+.12);
    L.forEach((b,i)=>{
      if(mode==="cloud"){const[a,c,z]=spots[i],d=1+z*.42;put(b,a*Math.min(W,1500)*.94+Math.sin(t*.42+i*1.9)*20*d-px*70*z,c*H*.92+Math.cos(t*.36+i*2.3)*16*d-py*44*z,(.86+z*.36)*k,z)}
      else if(mode==="ring"){const A=i/N*Math.PI*2+t*.13,z=Math.cos(A),R=Math.min(W*.42,640);put(b,Math.sin(A)*R,z*H*.24+Math.sin(A*2+t*.3)*14-py*20,(.88+z*.36)*k,z)}
      else if(mode==="belt"){const row=i%3,n=Math.ceil(N/3),j=Math.floor(i/3),v=[34,-24,46][row],s=[.82,1,1.14][row],G=Math.max(W+260,n*330),x=(((j/n)*G+t*v+row*110)%G+G)%G-G/2;put(b,x,(row-1)*H*.31,s,row)}
      else if(mode==="sphere"){const q=(i*5)%N,y=1-(q+.5)/N*2,r=Math.sqrt(1-y*y),A=q*2.39996+t*.12+px*.9,R=Math.min(W*.40,560);const z=Math.cos(A)*r;put(b,Math.sin(A)*r*R*1.15,y*H*.41+z*py*46,(.86+z*.34)*k,z)}
      else if(mode==="wave"){const G=Math.max(W+240,N*150),x=((i/N*G+t*30)%G+G)%G-G/2,p=x/W*6.2+t*.25,z=Math.cos(p);put(b,x,Math.sin(p)*H*.26+(i%2?40:-40),.92+z*.28,z)}
      else if(mode==="hang"){const[a,c,z]=spots[i];b.style.transformOrigin="50% -60px";b.style.transform=`translate(-50%,-50%) translate(${a*Math.min(W,1400)*.94}px,${c*H*.9}px) rotate(${(Math.sin(t*.8+i*1.7)*3.2-px*4).toFixed(2)}deg)`}
    });if(mode!=="hang")settle()};
  const tick=n=>{raf=0;const dt=Math.min(.05,(n-last)/1000||0);last=n;speed+=((hot?0:1)-speed)*.08;t+=dt*speed;px+=((hot?px:mx)-px)*.05;py+=((hot?py:my)-py)*.05;draw();if(seen&&wide.matches&&!document.hidden)raf=requestAnimationFrame(tick)};
  const go=()=>{const on=wide.matches&&!calm&&mode!=="still";sky.classList.toggle("live",on);if(!on){L.forEach(b=>b.style.transform="");return}draw();if(!raf&&seen){last=performance.now();raf=requestAnimationFrame(tick)}};
  sky.addEventListener("pointermove",e=>{const r=sky.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(sky);wide.addEventListener("change",go);document.addEventListener("visibilitychange",go);addEventListener("resize",go);go();
});
}
