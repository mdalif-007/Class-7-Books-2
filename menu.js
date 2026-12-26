(()=>{
const FORM="",RATE=""; // মতামতের Google Form ও Play Store লিংক
if(localStorage.theme=="dark")document.documentElement.classList.add("dark");
const css=document.createElement("style");
css.textContent=`#ov{position:fixed;inset:0;background:#0007;z-index:9;opacity:0;pointer-events:none;transition:.25s}
#dr{position:fixed;top:0;bottom:0;left:0;width:80%;max-width:320px;background:#fff;color:#2b262d;z-index:10;transform:translateX(-105%);transition:.25s;overflow:auto;border-radius:0 24px 24px 0}
#dr h2{margin:0 0 8px;padding:28px 22px 18px;background:#e53935;color:#fff;font-size:21px}
#dr button{display:flex;gap:18px;align-items:center;width:100%;padding:13px 22px;border:0;background:none;color:inherit;font:inherit;text-align:left}
#dr svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.open #ov{opacity:1;pointer-events:auto}.open #dr{transform:none}
html.dark body{background:#141216;color:#f3eff1}html.dark #dr{background:#1f1c22;color:#f3eff1}
html.dark .ring b{background:#141216;color:#fff}`;html.dark .dl .ring svg{stroke:#3a3640}html.dark .dl .ring .v{stroke:#ff5a52}html.dark #s{background:#1f1c22;color:#f3eff1}`;
css.textContent+=`#dr,#sh{font-family:"Hind Siliguri",sans-serif}#dr button{font-size:18px;font-weight:600}#dr svg{stroke:#e53935}
#sh{position:fixed;inset:0;z-index:11;background:#0008;display:flex;align-items:flex-end}
#sh div{width:100%;background:#fff;color:#1d1a1f;border-radius:24px 24px 0 0;padding:8px 20px 24px;text-align:center}
#sh button{display:block;width:100%;margin-top:10px;padding:13px;border:0;border-radius:30px;background:#e53935;color:#fff;font:600 17px "Hind Siliguri",sans-serif}
#sh button:last-child{background:#eee;color:#333}`;
document.head.append(css,Object.assign(document.createElement("link"),{rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&display=swap"}));
const send=url=>navigator.share?navigator.share({title:"৭ম শ্রেণীর বই",url}).catch(()=>{}):prompt("লিংক কপি করুন",url);
function sheet(){
const s=document.createElement("section");s.id="sh";
s.innerHTML="<div><h3>শেয়ার করুন</h3><button>অ্যাপ (APK) লিংক</button><button>ওয়েবসাইট লিংক</button><button>বন্ধ করুন</button></div>";
const[a,w]=s.querySelectorAll("button");
a.onclick=()=>send(new URL("class7-books.apk",location.href).href);
w.onclick=()=>send(new URL("./",location.href).href);
s.onclick=e=>{if(e.target==s||e.target.textContent=="বন্ধ করুন")s.remove();};
document.body.append(s);
}
const go=u=>u?location.href=u:alert("শিগগিরই আসছে");
const ver=v=>{localStorage.setItem("ver",v);location.reload();};
const items=[
["বাংলা ভার্শন","M3 11l9-8 9 8M5 10v10h14V10",()=>ver("bn")],
["English Version","M4 8h15l-4-4M20 16H5l4 4",()=>ver("en")],
["পড়ার লিস্ট","M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",()=>go("tools.html#list")],
["ক্যালকুলেটর","M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",()=>go("tools.html#calc")],
["স্টপওয়াচ","M12 21a8 8 0 100-16 8 8 0 000 16zM12 9v4l3 2M10 2h4",()=>go("tools.html#watch")],
["স্টাডি টাইমার","M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9",()=>go("tools.html#timer")],
["লাইট/ডার্ক থিম","M20 14A8 8 0 1110 4a7 7 0 0010 10z",()=>{localStorage.theme=document.documentElement.classList.toggle("dark")?"dark":"light";}],
["মতামত দিন","M4 4h16v12H9l-5 4z",()=>go("tools.html#feedback")],
["৫ স্টার দিন","M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2-5.500-2.9-5.500 2.9 1-6.2L3 9.700l6.200-.9z",()=>go("tools.html#rate")],
["শেয়ার","M8.600 13.500l6.800 4M15.400 6.500l-6.800 4M18 2a3 3 0 100 6 3 3 0 000-6zM6 9a3 3 0 100 6 3 3 0 000-6zM18 16a3 3 0 100 6 3 3 0 000-6z",()=>sheet()]];
const ov=document.createElement("div"),dr=document.createElement("nav");
ov.id="ov";dr.id="dr";dr.innerHTML="<h2>৭ম শ্রেণীর বই</h2>";
const close=()=>document.body.classList.remove("open");
for(const[name,d,f]of items){
const b=document.createElement("button");
b.innerHTML=`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>${name}`;
b.onclick=()=>{close();f();};
dr.append(b);
}
document.body.append(ov,dr);
ov.onclick=close;
document.querySelector('[aria-label="Menu"]').onclick=()=>document.body.classList.add("open");
})();
