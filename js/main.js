async function loadJSON(p){const r=await fetch(p,{cache:"no-store"});if(!r.ok)throw new Error(p);return r.json()}
const track=document.getElementById("marquee-track");
if(track){loadJSON("data/recipients.json").then(d=>{
  const names=d.recipients||[];
  const html=names.map(n=>`<span>${String(n).replace(/[<>&]/g,"")} received support</span>`).join("");
  track.innerHTML=html+html;
}).catch(()=>{track.parentElement.hidden=true})}
const form=document.getElementById("check-form");
if(form){
  const result=document.getElementById("result"),lookup=document.getElementById("lookup"),err=document.getElementById("err");
  async function check(code){
    const d=await loadJSON("data/approved.json");
    const hit=(d.approved||[]).find(a=>a.code.toLowerCase()===code.trim().toLowerCase());
    if(!hit){err.textContent="We could not find that reference code. Check it and try again.";return}
    document.getElementById("who").textContent=hit.name||"friend";
    lookup.classList.add("hidden");result.classList.remove("hidden");
  }
  form.addEventListener("submit",e=>{e.preventDefault();err.textContent="";check(form.code.value).catch(()=>err.textContent="Something went wrong. Please try again.")});
  const q=new URLSearchParams(location.search).get("code");
  if(q){form.code.value=q;check(q).catch(()=>{})}
}
