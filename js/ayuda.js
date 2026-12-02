// Ayuda: problemas típicos con su causa y los pasos para arreglarlos. Las entradas salen de assets/ayuda.json (traducidas en lang/)
// y se pueden actualizar a distancia con un ayuda.json firmado en la release «recursos». Buscador que filtra mientras escribes.
// Desde el aviso de cierre del juego y el Diagnóstico, «Cómo arreglarlo» abre directamente la entrada de la causa (openAyuda(id)).
const AY={d:null,q:"",open:"",tk:0};
const AYG={diag:()=>openDiag(),set:()=>show("set"),inst:()=>show("inst"),con:()=>show("con"),mods:()=>show("mods")};
const ayN=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
async function ayData(){
 if(AY.d)return AY.d;
 let j;try{j=A&&A.ayudaGet?await A.ayudaGet():await fetch("assets/ayuda.json").then(r=>r.json())}catch{j={items:[]}}
 AY.d=(j&&j.items)||[];return AY.d;
}
function ayMatch(x,q){
 if(!q)return true;
 const h=ayN([x.t,trad(x.t),trad(x.causa),...x.pasos.map(trad),...x.q].join(" "));
 return ayN(q).split(/\s+/).filter(Boolean).every(w=>h.includes(w));
}
function ayItem(x){
 const on=AY.open===x.id;
 return`<div class="ayi card${on?" on":""}" data-id="${esc(x.id)}"><button class="ayh" type="button" aria-expanded="${on}"><span class="ayc"><svg class="ic"><use href="#i-${esc(x.ic)}"/></svg></span><b>${esc(x.t)}</b><svg class="ic ayv"><use href="#i-down"/></svg></button>
 <div class="ayb"><div class="ayw"><h4>Causa</h4><p>${esc(x.causa)}</p><h4>Qué hacer</h4><ol>${x.pasos.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>${x.ir&&x.ir.length?`<div class="acts">${x.ir.map(g=>`<button class="btn sm" type="button" data-k="${esc(g.k)}">${esc(g.l)}</button>`).join("")}</div>`:""}</div></div></div>`;
}
function ayPaint(){
 const el=$("ayl");if(!el||!AY.d)return;
 const L=AY.d.filter(x=>ayMatch(x,AY.q));
 el.innerHTML=L.length?L.map(ayItem).join(""):`<p class="sub aye">No hay ningún problema que coincida. Prueba con otras palabras o abre el Diagnóstico.</p>`;
 el.querySelectorAll(".ayi").forEach(c=>{
  c.querySelector(".ayh").onclick=()=>{const id=c.dataset.id,was=AY.open===id;AY.open=was?"":id;el.querySelectorAll(".ayi").forEach(o=>{const on=o.dataset.id===AY.open;o.classList.toggle("on",on);o.querySelector(".ayh").setAttribute("aria-expanded",on)})};
  c.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const f=AYG[b.dataset.k];if(f)f()});
 });
 const o=el.querySelector(".ayi.on");if(o&&AY.scroll){AY.scroll=false;requestAnimationFrame(()=>o.scrollIntoView({block:"nearest",behavior:"smooth"}))}
}
async function ayOpen(){
 const q=$("ayq");if(!q)return;const tk=++AY.tk;
 await ayData();if(tk!==AY.tk)return;
 q.value=AY.q;q.oninput=()=>{AY.q=q.value.trim();ayPaint()};
 AY.scroll=!!AY.open;ayPaint();
}
/** Abre la pestaña Ayuda (con la entrada `id` desplegada, si se da). */
function openAyuda(id){
 if(id){AY.open=String(id);AY.q=""}
 if($("ayu").classList.contains("on")){AY.scroll=!!id;const q=$("ayq");if(q)q.value=AY.q;ayPaint()}else show("ayu");
}
