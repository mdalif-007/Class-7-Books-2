// ওয়েবসাইটে অ্যাপ ডাউনলোডের পপ-আপ। অ্যাপের ভেতরে দেখায় না।
(()=>{
if(window.App||!/Android/i.test(navigator.userAgent))return;
// শুধু বাইরে থেকে ওয়েবসাইটে ঢুকলে দেখাবে; রিফ্রেশ, ব্যাক বা সাইটের ভেতরের পেজ থেকে ফিরলে নয়
const nav=performance.getEntriesByType("navigation")[0];
if(nav&&nav.type!="navigate")return;
if(document.referrer.startsWith(new URL("./",location.href).href))return;
let theme;
try{theme=localStorage.theme;}catch(e){}
const dark=theme?theme=="dark":matchMedia("(prefers-color-scheme: dark)").matches;
const c=dark?{sheet:"#26222b",ink:"#f3eff1",mute:"#b9b3bd",soft:"#39343f",dim:"#000b"}
            :{sheet:"#fff",ink:"#17131d",mute:"#5b5860",soft:"#eee",dim:"#0008"};
const o=document.createElement("div");
o.style.cssText=`position:fixed;inset:0;z-index:12;display:flex;align-items:flex-end;justify-content:center;background:${c.dim}`;
o.innerHTML=`<div role="dialog" aria-modal="true" aria-label="অ্যাপ ডাউনলোড করুন" style="box-sizing:border-box;width:100%;max-width:480px;padding:22px 20px 24px;border-radius:24px 24px 0 0;text-align:center;font-family:'Hind Siliguri',sans-serif;background:${c.sheet};color:${c.ink}">
<div style="font-size:21px;font-weight:700">অ্যাপ ডাউনলোড করুন</div>
<div style="margin:4px 0 14px;font-size:15px;color:${c.mute}">বই একবার নামিয়ে ইন্টারনেট ছাড়াই পড়ুন</div>
<button style="display:block;width:100%;padding:12px;border:0;border-radius:30px;font:600 17px 'Hind Siliguri',sans-serif;background:#e53935;color:#fff">ডাউনলোড করুন</button>
<button style="display:block;width:100%;margin-top:10px;padding:12px;border:0;border-radius:30px;font:600 17px 'Hind Siliguri',sans-serif;background:${c.soft};color:${c.ink}">পরে</button>
</div>`;
const [get,later]=o.querySelectorAll("button");
const close=()=>o.remove();
get.onclick=()=>{close();location.href="class7-books.apk";};
later.onclick=close;
document.body.append(o);
})();
