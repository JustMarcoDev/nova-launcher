// =====================================================================================
// Nova Launcher · js/perfiles.js
// Perfiles por persona en el mismo PC: selector al abrir el launcher (con PIN opcional), botón «Cambiar de perfil» en la barra superior
// y la ventana para gestionarlos (crear, renombrar, color, PIN, borrar, ocultar instancias). La lógica está en main/perfiles.js.
// =====================================================================================
let PFL=null,PFSEL=null;
const pfApi=()=>A||DA;
const pfCol=c=>/^#[0-9a-f]{6}$/i.test(c||"")?c:"#2ee06f";
const pfAv=(p,sz)=>`<span class="pfa" style="--c:${pfCol(p.color)};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.46)}px">${esc((p.name||"?").trim().charAt(0).toUpperCase())}</span>`;
const pfMsg=e=>trad(String((e&&e.message)||e||"").replace(/^Error invoking remote method '[^']+': (Error: )?/,""));
async function pfLoad(){try{PFL=await pfApi().perfilesList()}catch{PFL=null}pfTop();return PFL}
function pfTop(){const b=$("pfsw");if(!b||!PFL)return;const me=PFL.list.find(p=>p.id===PFL.me)||PFL.list[0];if(!me)return;b.innerHTML=pfAv(me,18)+"<b>"+esc(me.name)+"</b>";b.title=trad("Cambiar de perfil");b.hidden=false}
function pfClose(){if(PFSEL){PFSEL.remove();PFSEL=null}}
// Selector: «¿Quién juega?». Con mustPick (al abrir) no se puede cerrar hasta elegir; si el perfil tiene PIN, se pide aquí.
function pfSelector(mustPick){
if(!PFL)return;pfClose();
const o=document.createElement("div");o.id="pfsel";PFSEL=o;
o.innerHTML=`<div class="pfbox">${mustPick?"":'<button class="pfx" type="button" aria-label="Cerrar">✕</button>'}<svg class="ic lgm"><use href="#logo"/></svg><h2>${esc(trad("¿Quién juega?"))}</h2><div class="psg">${PFL.list.map(p=>`<button class="pfc${p.id===PFL.me?" on":""}" data-id="${esc(p.id)}">${pfAv(p,64)}<b>${esc(p.name)}</b>${p.pin?'<i class="psl">'+IC("lock")+"</i>":""}</button>`).join("")}</div><div class="psp" hidden><b id="pfpn"></b><input id="pfpi" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"><small id="pfpe"></small></div>${mustPick?"":'<button class="btn sm" id="pfmg">'+esc(trad("Gestionar perfiles"))+"</button>"}</div>`;
document.body.appendChild(o);
const pin=o.querySelector(".psp"),inp=o.querySelector("#pfpi"),err=o.querySelector("#pfpe");let cur=null;
async function go(p,code){err.textContent="";try{const r=await pfApi().perfilesSelect({id:p.id,pin:code});if(r&&r.same){PFL.locked=false;pfClose();pfTop()}else if(r&&r.relaunch)o.querySelector(".pfbox").innerHTML='<div class="psw">'+esc(trad("Cambiando de perfil…"))+"</div>"}catch(e){err.textContent=pfMsg(e);inp.value="";inp.focus()}}
o.onclick=e=>{
if(e.target.closest(".pfx")||(e.target===o&&!mustPick))return pfClose();
if(e.target.closest("#pfmg")){pfClose();return pfManage()}
const c=e.target.closest(".pfc");if(!c)return;const p=PFL.list.find(x=>x.id===c.dataset.id);if(!p)return;cur=p;
if(p.pin){pin.hidden=false;o.querySelector("#pfpn").textContent=trad("PIN de {0}").replace("{0}",p.name);inp.value="";err.textContent="";inp.focus()}else go(p,"")};
inp.oninput=()=>{inp.value=inp.value.replace(/\D/g,"").slice(0,4);if(inp.value.length===4&&cur)go(cur,inp.value)};
o.onkeydown=e=>{if(e.key==="Escape"&&!mustPick)pfClose()};
}
// Gestionar: lista, crear, renombrar, color, PIN, borrar y qué instancias ve este perfil
async function pfManage(){
await pfLoad();if(!PFL)return;
const L=PFL.list,mine=PFL.me;
const row=p=>`<div class="pfr" data-id="${esc(p.id)}">${pfAv(p,34)}<div class="pfn"><input class="pfin" maxlength="20" value="${esc(p.name)}" aria-label="${esc(trad("Nombre"))}"><div class="pfk">${["#2ee06f","#4fa8ff","#ff9f2e","#a78bfa","#f472b6","#22d3ee","#f5c542","#ef4444"].map(c=>`<button type="button" class="pfd${c===pfCol(p.color)?" on":""}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div></div><button class="btn sm" data-a="pin">${esc(trad(p.pin?"Cambiar PIN":"Poner PIN"))}</button>${p.id===mine?`<small class="pfme">${esc(trad("En uso"))}</small>`:`<button class="btn sm dg" data-a="del" title="${esc(trad("Borrar perfil"))}">✕</button>`}</div>`;
const ins=PFL.insts.map(i=>`<label class="pfh"><input type="checkbox" data-h="${esc(i.id)}"${PFL.hiddenInst.includes(i.id)?" checked":""}><span>${esc(i.name)}</span></label>`).join("");
const d=modal(`<h3>${esc(trad("Perfiles"))}</h3><p class="pfs">${esc(trad("Cada perfil tiene sus cuentas, tema, ajustes, logros y estadísticas. Las instancias y las versiones descargadas se comparten para no ocupar disco dos veces."))}</p><div class="pfls">${L.map(row).join("")}</div><div class="pfadd"><input id="pfnew" maxlength="20" placeholder="${esc(trad("Nombre del perfil nuevo"))}"><button class="btn sm" data-a="add">${esc(trad("Crear perfil"))}</button></div><small id="pfer" class="pfe"></small><label class="pfh"><input type="checkbox" id="pfho"${PFL.hideOthers?" checked":""}><span>${esc(trad("Ocultar las instancias de los demás perfiles"))}</span></label>${ins?`<b class="pfsub">${esc(trad("Ocultar en este perfil"))}</b><div class="pfhl">${ins}</div>`:""}<p class="pfs">${esc(trad("El PIN impide abrir el perfil desde el launcher, pero no cifra los archivos del disco."))}</p>`,"w");
const er=d.querySelector("#pfer"),show=m=>{er.textContent=m||""};
const redo=async o=>{PFL=o;pfTop();await pfManage()};
d.onchange=async e=>{
if(e.target.id==="pfho"||e.target.dataset.h!==undefined){const hid=[...d.querySelectorAll("[data-h]:checked")].map(x=>x.dataset.h);try{PFL=await pfApi().perfilesHide({hideOthers:d.querySelector("#pfho").checked,hiddenInst:hid});if(typeof loadI==="function")try{loadI()}catch{}}catch(x){show(pfMsg(x))}}
else if(e.target.classList.contains("pfin")){const id=e.target.closest(".pfr").dataset.id;try{await redo(await pfApi().perfilesEdit({id,name:e.target.value}))}catch(x){show(pfMsg(x))}}};
d.onclick=async e=>{
const dot=e.target.closest(".pfd");if(dot){try{await redo(await pfApi().perfilesEdit({id:dot.closest(".pfr").dataset.id,color:dot.dataset.c}))}catch(x){show(pfMsg(x))}return}
const b=e.target.closest("button[data-a]");if(!b)return;const r=b.closest(".pfr"),id=r&&r.dataset.id,p=L.find(x=>x.id===id);
try{
if(b.dataset.a==="add"){await redo(await pfApi().perfilesAdd({name:d.querySelector("#pfnew").value}))}
else if(b.dataset.a==="del"){if(!confirm(trad("¿Borrar el perfil «{0}»? Se pierden sus cuentas, ajustes, logros y estadísticas (las instancias se quedan).").replace("{0}",p.name)))return;let pin="";if(p.pin)pin=await pfAsk(trad("PIN de {0}").replace("{0}",p.name));if(p.pin&&pin==null)return;await redo(await pfApi().perfilesDel({id,pin}))}
else if(b.dataset.a==="pin"){let old="";if(p.pin){old=await pfAsk(trad("PIN actual"));if(old==null)return}const nw=await pfAsk(trad("PIN nuevo de 4 cifras (vacío = sin PIN)"),true);if(nw==null)return;if(nw&&!/^\d{4}$/.test(nw))return show(trad("El PIN son 4 cifras"));await redo(await pfApi().perfilesPin({id,old,pin:nw}))}
}catch(x){show(pfMsg(x))}};
}
// Pequeña ventana para pedir un PIN (en Electron no existe prompt())
function pfAsk(t,opt){return new Promise(res=>{const o=document.createElement("div");o.className="pfask";o.innerHTML=`<div class="pfb2"><b>${esc(t)}</b><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"><div><button class="btn sm" data-x="0">${esc(trad("Cancelar"))}</button><button class="btn sm pri" data-x="1">${esc(trad("Aceptar"))}</button></div></div>`;document.body.appendChild(o);const i=o.querySelector("input");i.focus();const end=v=>{o.remove();res(v)};i.oninput=()=>{i.value=i.value.replace(/\D/g,"").slice(0,4)};i.onkeydown=e=>{if(e.key==="Enter")end(i.value);if(e.key==="Escape")end(null)};o.onclick=e=>{const x=e.target.closest("[data-x]");if(x)end(x.dataset.x==="1"?i.value:null)}})}
// Al abrir: si hay que elegir perfil, se enseña el selector encima de todo
(async()=>{const b=$("pfsw");if(b)b.onclick=async()=>{await pfLoad();pfSelector(false)};await pfLoad();if(PFL&&PFL.locked)pfSelector(true)})();
