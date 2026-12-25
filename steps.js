{
// the red line and the four boxes: s.js calls these while it draws the line
const S=document.querySelector(".steps"),B=[...S.children],wide=()=>innerWidth>860;let span=[];
// where on the line each box begins and ends
window.stepSpans=(lp,L,O)=>{const s=S.getBoundingClientRect(),x=s.left-O.left,y=s.top-O.top,W=wide(),near=2,P=[];for(let l=0;l<=L;l+=5){const p=lp.getPointAtLength(l);if(p.y>y-90&&p.y<y+S.offsetHeight+90)P.push([l,p.x,p.y])}
 span=B.map(b=>{const l=x+b.offsetLeft,t=y+b.offsetTop,w=b.offsetWidth,h=b.offsetHeight,H=P.filter(p=>p[1]>=l-(W?0:near)&&p[1]<=l+w&&p[2]>=t-near&&p[2]<=t+h);
  return H.length?[H[0][0],H[H.length-1][0]]:[1e9,1e9]})};
window.stepLine=c=>B.forEach((b,i)=>{const s=span[i];if(!s)return;b.classList.toggle("on",c>s[0])});
// slower while it passes the boxes, so the eye can follow
window.stepSpeed=c=>span.length&&c>=span[0][0]-40&&c<=span[3][1]?(wide()?9:8):0;
}
