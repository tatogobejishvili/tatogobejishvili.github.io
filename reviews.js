{
// reviews on the phone: swipe, or use the arrows
const q=document.querySelector(".quotes"),[prev,next]=document.querySelectorAll(".arrows button"),step=()=>q.children[1].offsetLeft-q.children[0].offsetLeft;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,go=d=>q.scrollTo({left:(Math.round(q.scrollLeft/step())+d)*step(),behavior:calm?"instant":"smooth"});
const ends=()=>{prev.disabled=q.scrollLeft<8;next.disabled=q.scrollLeft>q.scrollWidth-q.clientWidth-8};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);q.addEventListener("scroll",ends,{passive:true});new ResizeObserver(ends).observe(q);ends();
}
