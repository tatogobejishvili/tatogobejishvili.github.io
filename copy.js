{
// copy the email address, for visitors without an email app
const b=document.querySelector(".copy"),a=b.previousElementSibling,name=b.title;let t;
const say=(text,ok)=>{b.title=text;b.setAttribute("aria-label",text);b.classList.toggle("ok",ok)};
b.onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText(a.textContent)}catch{getSelection().selectAllChildren(a);try{ok=document.execCommand("copy")}catch{ok=false}if(ok)getSelection().removeAllRanges()}
 say(ok?"Copied":"Address selected",ok);clearTimeout(t);t=setTimeout(()=>say(name,false),2000)};
}
