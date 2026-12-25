export const read=k=>{try{return JSON.parse(localStorage["c_"+k])||{}}catch{return{}}};
export const save=(k,v)=>localStorage["c_"+k]=JSON.stringify(v);
export const elapsed=s=>(s.used||0)+(s.from?Date.now()-s.from:0);
export const fmt=ms=>[ms/60000,ms/1000%60].map(n=>String(Math.floor(n)).padStart(2,"0")).join(":");
export function tick(){
const t=read("timer"),w=read("watch");
if(t.from){
const left=(t.min||25)*60000-elapsed(t);
if(left>0)return fmt(left+999);
save("timer",{min:t.min});navigator.vibrate?.([500,200,500]);setTimeout(()=>alert("সময় শেষ!"),50);
}
return w.from?fmt(elapsed(w)):"";
}
