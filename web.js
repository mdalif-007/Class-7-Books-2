// অ্যাপের পরিবর্তনগুলো ওয়েবসাইটে। অ্যাপের ভেতরে এগুলো অ্যাপ নিজেই করে।
if(!window.App)(()=>{
const d=document.documentElement,reader=location.pathname.endsWith("reader.html");
d.classList.toggle("dark",localStorage.theme?localStorage.theme=="dark":matchMedia("(prefers-color-scheme: dark)").matches);
const css=document.createElement("style");
css.textContent=`html.dark header,html.dark #dr h2{background:#1b1b1b!important}
html.dark #dr{background:#1f1c22!important;color:#f3eff1}
html.dark #sh div{background:#1f1c22;color:#f3eff1}
html.dark #sh button:last-child{background:#332f38;color:#f3eff1}
html.dark #menu{background:#1f1c22}html.dark #menu button{color:#f3eff1}`;
document.head.append(css);
if(reader){
const h=document.querySelector("header");
document.getElementById("pages").addEventListener("click",()=>{if(innerWidth>innerHeight)h.hidden=!h.hidden;});
addEventListener("resize",()=>{if(innerWidth<=innerHeight)h.hidden=false;});
return;
}
css.textContent+=`*{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea{-webkit-user-select:text;user-select:text}
body{touch-action:pan-x pan-y}`;
document.querySelector("meta[name=viewport]").content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no";
addEventListener("contextmenu",e=>{if(!e.target.closest("input,textarea"))e.preventDefault();});
const dr=document.getElementById("dr");
if(dr){
const b=document.createElement("button");
b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>অ্যাপ ডাউনলোড';
b.onclick=()=>{document.body.classList.remove("open");location.href="class7-books.apk";};
dr.append(b);
}
})();
