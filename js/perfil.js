// Perfil de jugador: skin en 3D (la misma vista de skinview3d de la pestaña Skin), nombre, horas totales, instancia y versión más jugadas,
// logros, platino y 3 logros favoritos (se guardan por cuenta). «Compartir» genera una imagen de 1080×1350 con todo y el logo de Nova.
// Todo sale de datos locales (stats.json, logros y la skin guardada): sin conexión funciona igual.
const PF={d:null,V:null,tk:0,skin:null};
const pfHrs=ms=>{const h=ms/36e5;return h>=10?Math.round(h)+" h":h>=1?h.toFixed(1).replace(".",",")+" h":Math.round(ms/6e4)+" min"};
const pfDate=t=>t?new Date(t).toLocaleDateString(undefined,{day:"2-digit",month:"2-digit",year:"numeric"}):"";
const PFT={b:"Bronce",s:"Plata",g:"Oro",p:"Platino"},PFC={b:"#d58a4a",s:"#c3ccda",g:"#f5c542",p:"#6fe3f2"};
const pfImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
/* La skin que se enseña: la elegida en el launcher, la guardada de la cuenta o, si hay conexión, la actual de Microsoft */
async function pfSkin(){
 const api=SKA();let sk=null;
 try{const L=await api.skinList();const s=L.skins.find(x=>x.id===L.sel);if(s)sk={data:s.data,model:skModelOf(s.model==="slim"?"slim":"")}}catch{}
 const a=curAcc();
 if(!sk&&a.skin){const im=await pfImg(a.skin);if(im&&im.width===64)sk={data:a.skin,model:"default"}}
 if(!sk&&A&&a.type==="microsoft"){try{const c=await A.skinCurrent();if(c&&c.skin&&c.skin.data)sk={data:c.skin.data,model:skModelOf(c.skin.variant)}}catch{}}
 return sk;
}
/* Cabeza (cara + capa) de una skin en un canvas pequeño, con píxeles nítidos */
async function pfHead(sk,px){
 const c=document.createElement("canvas");c.width=c.height=px;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 const im=sk&&await pfImg(sk.data);
 if(im&&im.width>=64){g.drawImage(im,8,8,8,8,0,0,px,px);g.drawImage(im,40,8,8,8,0,0,px,px)}
 else{g.fillStyle="#2a2a44";g.fillRect(0,0,px,px)}
 return c;
}
async function pfViewer(){
 if(PF.V)return PF.V;
 await lazyLoad("skin");await skBundle();
 try{
  const V=new skinview3d.SkinViewer({canvas:$("pfc"),width:300,height:420,preserveDrawingBuffer:true});
  V.controls.enableZoom=false;V.fov=40;V.zoom=.9;V.autoRotate=true;V.autoRotateSpeed=.6;
  V.animation=new skinview3d.WalkingAnimation();V.animation.speed=.7;PF.V=V;
 }catch{PF.V=null;$("pfh").textContent="Tu equipo no admite la vista 3D (WebGL), pero el resto del perfil funciona igual.";$("pfh").style.display=""}
 return PF.V;
}
function pfTile(l,v,s){return`<div class="pft card"><small>${l}</small><b>${esc(v)}</b>${s?`<span>${esc(s)}</span>`:""}</div>`}
function pfPaint(){
 const d=PF.d,el=$("pfp");if(!d||!el)return;
 $("pfn").textContent=d.name;$("pfk").textContent=d.type==="microsoft"?"Cuenta de Microsoft":"Cuenta sin conexión";
 const fv=d.favs||[],slots=[0,1,2].map(i=>{const x=fv[i];return x?`<div class="pff ${x.tier}" style="--tc:${PFC[x.tier]}"><svg class="ic"><use href="#i-trophy"/></svg><div><b>${esc(x.name)}</b><small>${PFT[x.tier]}${x.t?" · "+pfDate(x.t):""}</small></div></div>`:`<div class="pff no"><svg class="ic"><use href="#i-trophy"/></svg><div><b>Sin elegir</b><small>Elige un logro favorito</small></div></div>`}).join("");
 const pl=d.plat;
 el.innerHTML=`<div class="pfg">${pfTile("Horas totales",pfHrs(d.ms),d.sessions?d.sessions+" partidas":"Aún no hay partidas")}${pfTile("Logros",d.got+" / "+d.total,"")}${pfTile("Instancia más jugada",d.inst?d.inst.name:"—",d.inst?pfHrs(d.inst.ms):"")}${pfTile("Versión más jugada",d.ver?d.ver.name:"—",d.ver?pfHrs(d.ver.ms):"")}</div>
 <div class="pfp card ${pl&&pl.got?"got":""}"><div class="pfpi"><svg class="ic"><use href="#i-trophy"/></svg></div><div><b>${pl&&pl.got?"Platino conseguido":"Platino pendiente"}</b><small>${pl&&pl.got?pfDate(pl.t):"Consigue todos los logros del launcher"}</small></div></div>
 <div class="pfh2"><h3>Mis logros favoritos</h3><button class="btn sm" id="pfe" type="button">Elegir</button></div><div class="pfv3">${slots}</div>`;
 $("pfe").onclick=pfPick;
}
async function pfOpen(){
 const el=$("pfp");if(!el)return;const tk=++PF.tk;
 try{await lazyLoad("skin")}catch(e){flash(em(e))}
 let d;try{d=await(A?A.perfilGet():DA.perfilGet())}catch(e){el.innerHTML=`<p class="sub">${esc(em(e))}</p>`;return}
 if(tk!==PF.tk)return;PF.d=d;pfPaint();
 const sk=await pfSkin();if(tk!==PF.tk)return;PF.skin=sk;
 $("pfh").style.display=sk?"none":"";if(!sk)$("pfh").textContent="Esta cuenta aún no tiene una skin guardada: elígela en la pestaña Skin";
 const V=await pfViewer();
 if(V&&tk===PF.tk){try{if(sk)await V.loadSkin(sk.data,{model:sk.model});else V.resetSkin&&V.resetSkin()}catch{}}
 try{const h=await pfHead(sk,64);const a=$("pfa");a.width=a.height=64;a.getContext("2d").drawImage(h,0,0)}catch{}
}
/* Elegir hasta 3 logros favoritos entre los conseguidos */
async function pfPick(){
 let L=[];try{L=((await(A?A.logrosGet():DA.logrosGet())).list||[]).filter(x=>x.got&&x.tier!=="p"&&!x.bonus)}catch(e){flash(em(e));return}
 let sel=(PF.d&&PF.d.favs||[]).map(x=>x.id);
 const d=modal(`${hdr(null,"Logros favoritos","Elige hasta 3 de los que ya has conseguido")}<div class="pfl" id="pfl">${L.length?"":`<p class="sub">Aún no has conseguido ningún logro.</p>`}</div><div class="acts"><button class="btn" data-x>Cancelar</button><button class="btn pr" id="pfg" type="button">Guardar</button></div>`,"wide");
 const draw=()=>{$("pfl").innerHTML=L.map(x=>`<button type="button" class="pfo${sel.includes(x.id)?" on":""}" data-id="${esc(x.id)}" style="--tc:${PFC[x.tier]}"${!sel.includes(x.id)&&sel.length>=3?" disabled":""}><svg class="ic"><use href="#i-trophy"/></svg><span><b>${esc(x.name)}</b><small>${esc(x.desc)}</small></span><i>${sel.includes(x.id)?sel.indexOf(x.id)+1:""}</i></button>`).join("");
  $("pfl").querySelectorAll(".pfo").forEach(b=>b.onclick=()=>{const id=b.dataset.id;sel=sel.includes(id)?sel.filter(z=>z!==id):[...sel,id].slice(0,3);draw()})};
 draw();
 d.querySelectorAll("[data-x]").forEach(b=>b.onclick=closeModal);
 $("pfg").onclick=async()=>{$("pfg").disabled=true;try{await(A?A.perfilFav(sel):DA.perfilFav(sel));closeModal();await pfOpen();flash("Favoritos guardados ✓")}catch(e){flash(em(e));$("pfg").disabled=false}};
}
/* Imagen de 1080×1350: cabeza y skin, nombre, horas, instancia y versión, logros, platino, favoritos y el logo de Nova */
async function pfImage(){
 const d=PF.d;if(!d)return null;
 const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d"),ac=(getComputedStyle(document.documentElement).getPropertyValue("--ac")||"").trim()||"#8b6cff",F="system-ui,Segoe UI,sans-serif";
 const fit=(t,w,f)=>{g.font=f;let s=String(t);while(g.measureText(s).width>w&&s.length>3)s=s.slice(0,-2);return s===String(t)?s:s.trimEnd()+"…"};
 const bg=g.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,"#0b0d1c");bg.addColorStop(1,"#1d1442");g.fillStyle=bg;g.fillRect(0,0,1080,1350);
 g.fillStyle=ac;g.globalAlpha=.18;g.beginPath();g.arc(930,200,330,0,7);g.fill();g.globalAlpha=1;
 const logo=await pfImg("assets/tray.png");
 if(logo)g.drawImage(logo,80,70,96,96);g.fillStyle="#fff";g.font="700 44px "+F;g.fillText("Nova Launcher",logo?196:80,132);
 const hd=await pfHead(PF.skin,240);g.imageSmoothingEnabled=false;g.drawImage(hd,80,230);
 g.fillStyle="#fff";let f="800 76px "+F;g.font=f;g.fillText(fit(d.name,420,f),350,330);
 g.fillStyle=ac;g.font="600 36px "+F;g.fillText(trad(d.type==="microsoft"?"Cuenta de Microsoft":"Cuenta sin conexión"),350,394);
 // La figura 3D (una captura del visor, ya dibujado) a la derecha
 try{if(PF.V){PF.V.render();const cv=$("pfc");if(cv&&cv.width)g.drawImage(cv,780,170,220,308)}}catch{}
 const tile=(x,y,l,v,s)=>{g.fillStyle="rgba(255,255,255,.07)";g.beginPath();g.roundRect(x,y,450,190,28);g.fill();g.fillStyle="#9a9ac0";g.font="500 30px "+F;g.fillText(trad(l),x+36,y+58);const f="700 52px "+F;g.fillStyle="#fff";g.font=f;g.fillText(fit(v,380,f),x+36,y+122);if(s){g.fillStyle="#7c7ca6";g.font="500 28px "+F;g.fillText(s,x+36,y+166)}};
 tile(80,520,"Horas totales",pfHrs(d.ms),d.sessions?d.sessions+" "+trad("partidas"):"");tile(550,520,"Logros",d.got+" / "+d.total,"");
 tile(80,730,"Instancia más jugada",d.inst?d.inst.name:"—",d.inst?pfHrs(d.inst.ms):"");tile(550,730,"Versión más jugada",d.ver?d.ver.name:"—",d.ver?pfHrs(d.ver.ms):"");
 const pl=d.plat&&d.plat.got;g.fillStyle=pl?"rgba(111,227,242,.16)":"rgba(255,255,255,.05)";g.beginPath();g.roundRect(80,950,920,120,28);g.fill();
 if(pl){g.strokeStyle="#6fe3f2";g.lineWidth=3;g.beginPath();g.roundRect(80,950,920,120,28);g.stroke()}
 g.fillStyle=pl?"#6fe3f2":"#9a9ac0";g.font="700 44px "+F;g.fillText(trad(pl?"Platino conseguido":"Platino pendiente"),124,1026);
 if(pl&&d.plat.t){g.font="500 32px "+F;const t=pfDate(d.plat.t);g.fillText(t,956-g.measureText(t).width,1020)}
 g.fillStyle="#fff";g.font="700 38px "+F;g.fillText(trad("Mis logros favoritos"),80,1130);
 for(let i=0;i<3;i++){const x=80+i*312,fv=(d.favs||[])[i];g.fillStyle="rgba(255,255,255,.07)";g.beginPath();g.roundRect(x,1160,296,120,24);g.fill();
  if(fv){g.fillStyle=PFC[fv.tier]||ac;g.fillRect(x+24,1188,8,64);const f="700 30px "+F;g.fillStyle="#fff";g.font=f;g.fillText(fit(fv.name,230,f),x+48,1228);g.fillStyle="#9a9ac0";g.font="500 24px "+F;g.fillText(trad(PFT[fv.tier]||""),x+48,1262)}
  else{g.fillStyle="#6c6c92";g.font="500 28px "+F;g.fillText("—",x+48,1236)}}
 g.fillStyle="#6c6c92";g.font="500 28px "+F;g.fillText(trad("Hecho con Nova Launcher"),80,1328);
 return new Promise(r=>c.toBlob(r,"image/png"));
}
async function pfShare(){
 const b=$("pfs");if(b)b.disabled=true;
 try{
  const blob=await pfImage();if(!blob){flash("Aún no hay datos del perfil");return}
  const url=URL.createObjectURL(blob);
  const d=modal(`${hdr(null,"Compartir mi perfil","Imagen de 1080×1350")}<div class="pfi"><img src="${url}" alt="Mi perfil de Nova Launcher"></div><div class="acts"><button class="btn" data-x>Cerrar</button><button class="btn" id="pfsv" type="button">Guardar</button><button class="btn pr" id="pfcp" type="button">Copiar</button></div>`,"wide");
  const save=()=>{const a=document.createElement("a");a.href=url;a.download="nova-perfil.png";a.click()};
  d.querySelectorAll("[data-x]").forEach(x=>x.onclick=()=>{closeModal();setTimeout(()=>URL.revokeObjectURL(url),500)});
  $("pfsv").onclick=()=>{save();flash("Imagen guardada en Descargas ✓")};
  $("pfcp").onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({"image/png":blob})]);flash("Imagen copiada al portapapeles ✓")}catch{save();flash("No se pudo copiar: se ha descargado la imagen")}};
 }catch(e){flash(em(e))}finally{if(b)b.disabled=false}
}
$("pfs").onclick=pfShare;
