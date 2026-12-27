{
const K='hucha-v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const today=()=>ds(new Date());
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ds(d)};
const monday=s=>{const d=pd(s);d.setDate(d.getDate()-(d.getDay()+6)%7);return ds(d)};
const eur=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
const eur0=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0});
const f=n=>eur.format(n),f0=n=>eur0.format(n);
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIA=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const nid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
/* vibración: iPhone (iOS 18+, truco del interruptor nativo) y Android */
const hap=(()=>{let l=null;const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const tick=()=>{if(!l){l=document.createElement('label');l.setAttribute('aria-hidden','true');l.style.cssText='position:fixed;left:-200px;top:0;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;l.append(i);document.body.append(l)}l.click()};
  return(k='light')=>{try{if(ios){tick();if(k==='success')setTimeout(tick,110)}else if(navigator.vibrate)navigator.vibrate(k==='success'?[8,60,12]:k==='heavy'?20:8)}catch(_){}}})();
const P=d=>`<path d="${d}"/>`;
const I={
comida:P('M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2 1.5-3 4-3 7v3h3'),
super:P('M3 4h2.5l2.2 10.5h10L20 7H6.4')+'<circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
transporte:P('M5 17v-6l2-5h10l2 5v6zM3 17h18M5 11h14M7.5 20v-3M16.5 20v-3'),
casa:P('M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6'),
ocio:P('M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM14 6v12'),
compras:P('M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2'),
salud:P('M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z'),
subs:P('M4 12V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 12v3a3 3 0 0 1-3 3H5M8 21l-3-3 3-3'),
deudas:P('M3 10l9-6 9 6M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20h18'),
otros:'<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
nomina:P('M4 8h16v11H4zM9 8V5h6v3M4 13h16'),
extra:P('M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'),
regalo:P('M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7C10 3 6 4 7.5 7M12 7c2-4 6-3 4.5 0'),
invers:P('M3 17l6-6 4 4 8-8M15 7h6v6'),
home:P('M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10'),
list:P('M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01'),
trophy:P('M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M10 17h4'),
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
flame:P('M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-3 2-4.2 2-6.5 1.2 1 2 2.3 2 4 1.3-2.4 1.5-5 1-8z'),
star:P('M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'),
left:P('M15 5l-7 7 7 7'),coin:'<circle cx="12" cy="12" r="9"/>'+P('M15 8.8a4 4 0 1 0 0 6.4M7.5 11h6M7.5 13.2h6'),close:P('M6 6l12 12M18 6L6 18'),gift2:P('M12 3v4M5 7h14v4H5zM6 11h12v9H6zM12 7v13'),cal2:P('M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15h6'),plus:P('M12 5v14M5 12h14'),minus:P('M5 12h14'),gear:P('M4 7h9M17 7h3M4 17h3M11 17h9')+'<circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',right:P('M9 5l7 7-7 7'),
cal:P('M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'),
pig:P('M9 3.5h6l-1.6 3.3h-2.8zM10.6 6.8C6.6 8.6 4.5 12.4 5 16c.4 3 3.2 5 7 5s6.6-2 7-5c.5-3.6-1.6-7.4-5.6-9.2M12 12.3a2.1 2.1 0 1 0 0 4.2a2.1 2.1 0 1 0 0-4.2')
};
const ic=(n,c='')=>{if(n==='flame'&&document.documentElement.dataset.skin==='rosa')n='salud';return icRaw(n,c)};
const icRaw=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||I.otros}</svg>`;
const CAT={
comida:{n:'Restaurantes',c:'#ff7a45',t:'out'},super:{n:'Súper',c:'#30b55c',t:'out'},transporte:{n:'Transporte',c:'#0a84ff',t:'out'},
casa:{n:'Hogar',c:'#5e5ce6',t:'out'},ocio:{n:'Ocio',c:'#ff375f',t:'out'},compras:{n:'Compras',c:'#ff9f0a',t:'out'},
salud:{n:'Salud',c:'#30b0c7',t:'out'},subs:{n:'Suscripciones',c:'#bf5af2',t:'out'},deudas:{n:'Deudas',c:'#a2845e',t:'out'},otros:{n:'Otros',c:'#8e8e93',t:'out'},
nomina:{n:'Nómina',c:'#12a865',t:'in'},extra:{n:'Extra',c:'#30b0c7',t:'in'},regalo:{n:'Regalo',c:'#ff9f0a',t:'in'},
invers:{n:'Inversión',c:'#0a84ff',t:'in'},otrosin:{n:'Otros',c:'#8e8e93',t:'in'}};
const cat=k=>CAT[k]||CAT.otros;
const icn=k=>k==='otrosin'?'otros':CAT[k]&&CAT[k].e?'otros':k;
/* categorías propias */
const CPAL=['#ff6b6b','#f59f00','#20c997','#339af0','#845ef7','#e64980','#94d82d','#15aabf','#fd7e14','#7950f2'];
const EMO=['🍕','☕','🍺','🛒','🏠','🚗','⛽','✈️','🎮','🎬','🎁','👕','💄','🐶','👶','📚','💊','🏋️','💡','📱','💼','💰','📈','🏦','🎓','🧾','🎉','❤️'];
const catIc=k=>CAT[k]&&CAT[k].e?`<span class="emo">${CAT[k].e}</span>`:ic(icn(k));
const cleanName=v=>String(v==null?'':v).replace(/[<>&"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,20);
function oneEmoji(v){const x=String(v==null?'':v).replace(/[<>&"'`\\\s]/g,'');if(!x)return'';try{if(Intl.Segmenter){const it=new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(x)[Symbol.iterator]().next();return it.value?it.value.segment:''}}catch(_){}return Array.from(x)[0]||''}
const BASECAT=JSON.parse(JSON.stringify(CAT));
function syncCats(){for(const k in BASECAT){CAT[k]=Object.assign({},BASECAT[k]);const o=state&&state.catEdit&&state.catEdit[k];if(o){if(o.n)CAT[k].n=o.n;if(o.e)CAT[k].e=o.e;if(o.c)CAT[k].c=o.c}}for(const k of Object.keys(CAT))if(k.startsWith('u_'))delete CAT[k];for(const c of (state&&state.cats)||[])if(c&&c.k&&c.n)CAT[c.k]={n:c.n,c:c.c||'#8e8e93',t:c.t==='in'?'in':'out',e:c.e||'🏷️'}}
function editCat(k,n,e,c){n=cleanName(n);if(!CAT[k]||!n)return false;e=oneEmoji(e);
  if(k.startsWith('u_')){const x=(state.cats||[]).find(z=>z.k===k);if(!x)return false;x.n=n;if(e)x.e=e;if(c)x.c=c}
  else{state.catEdit=state.catEdit||{};const o={};if(n!==BASECAT[k].n)o.n=n;if(e)o.e=e;if(c&&c!==BASECAT[k].c)o.c=c;if(Object.keys(o).length)state.catEdit[k]=o;else delete state.catEdit[k]}
  syncCats();return true}
const ceditPanel=k=>{const c=CAT[k];return `<div class="ncat cedit" id="cedit" data-k="${k}">
  <div class="ncrow"><input id="ce-e" class="field emo-in" maxlength="16" value="${c.e||''}" placeholder="${c.e?'':'🙂'}" aria-label="Emoji" autocomplete="off"><input id="ce-n" class="field" maxlength="20" value="${esc(c.n)}" aria-label="Nombre" autocomplete="off"></div>
  <div class="cpal" role="radiogroup" aria-label="Color">${[c.c,...CPAL.filter(x=>x!==c.c)].slice(0,9).map(x=>`<button type="button" role="radio" data-cpc="${x}" aria-checked="${x===c.c}" aria-label="Color" class="${x===c.c?'on':''}" style="background:${x}"></button>`).join('')}</div>
  <div class="emosug">${EMO.map(e=>`<button type="button" data-emo2="${e}" aria-label="${e}">${e}</button>`).join('')}</div>
  <div class="duo" style="margin-top:6px"><button type="button" class="btn ghost" data-act="cecancel">Cancelar</button><button type="button" class="btn" data-act="cesave">Guardar</button></div></div>`};
const PI={eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeoff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.4-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  starf:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>'};
function catPop(chip){document.querySelectorAll('.cpop').forEach(x=>x.remove());const k=chip.dataset.k||chip.querySelector('input').value,H=state.catHide||{},P=state.catPin||{};
  const el=document.createElement('div');el.className='cpop';el.setAttribute('role','menu');el.dataset.k=k;
  el.innerHTML=`<button type="button" role="menuitem" data-cpa="hide" aria-label="${H[k]?'Mostrar':'Ocultar'}">${H[k]?PI.eye:PI.eyeoff}</button><button type="button" role="menuitem" data-cpa="pin" aria-label="${P[k]?'Quitar de favoritas':'Favorita'}" class="${P[k]?'on':''}">${P[k]?PI.starf:PI.star}</button><button type="button" role="menuitem" data-cpa="edit" aria-label="Editar">${PI.pen}</button>`;
  sheet.append(el);const r=chip.getBoundingClientRect(),sr=sheet.getBoundingClientRect();
  el.style.left=Math.max(8,Math.min(sr.width-el.offsetWidth-8,r.left-sr.left+r.width/2-el.offsetWidth/2))+'px';el.style.top=(r.top-sr.top+sheet.scrollTop-el.offsetHeight-6)+'px';hap();
  setTimeout(()=>el.querySelector('button').focus({preventScroll:true}),30)}
function chipsRefresh(sel){const fm=$('#txf');if(!fm)return;const ty=fm.querySelector('input[name=t]:checked').value,cur=sel||((fm.querySelector('#chips input:checked')||{}).value);
  const H=state.catHide||{};$('#chips').innerHTML=catChips(ty,cur&&!H[cur]?cur:null)}
(()=>{let T=0,X=0,Y=0,blk=0;
  const LP='#chips label.chip,.cmrow[data-k]';
  const start=(e,x,y)=>{if(e.target.closest('button'))return;const ch=e.target.closest(LP);if(!ch)return;X=x;Y=y;clearTimeout(T);T=setTimeout(()=>{blk=Date.now();catPop(ch)},450)};
  document.addEventListener('touchstart',e=>{const t=e.touches[0];start(e,t.clientX,t.clientY)},{passive:true});
  document.addEventListener('touchmove',e=>{const t=e.touches[0];if(Math.abs(t.clientX-X)>8||Math.abs(t.clientY-Y)>8)clearTimeout(T)},{passive:true});
  document.addEventListener('touchend',()=>clearTimeout(T));document.addEventListener('touchcancel',()=>clearTimeout(T));
  document.addEventListener('contextmenu',e=>{const ch=e.target.closest(LP);if(ch){e.preventDefault();blk=Date.now();catPop(ch)}});
  document.addEventListener('click',e=>{if(!e.isTrusted)return;if(Date.now()-blk<500&&e.target.closest(LP)){e.preventDefault();e.stopPropagation();return}
    const pop=document.querySelector('.cpop');if(pop&&!e.target.closest('.cpop'))pop.remove()},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=document.querySelector('.cpop');if(p){p.remove();e.stopPropagation()}}},true);
})();
function addCat(n,e,t){n=cleanName(n);if(!n)return null;t=t==='in'?'in':'out';state.cats=state.cats||[];
  const f=k=>String(k).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const ex=Object.keys(CAT).find(k=>CAT[k].t===t&&f(CAT[k].n)===f(n));if(ex)return ex;
  const k='u_'+nid();state.cats.push({k,n,e:oneEmoji(e)||'🏷️',t,c:CPAL[state.cats.length%CPAL.length]});syncCats();return k}
function delCat(k){const c=CAT[k];if(!c||!k.startsWith('u_'))return;const to=c.t==='in'?'otrosin':'otros';
  for(const t of state.tx)if(t.c===k)t.c=to;for(const r of state.rec)if(r.c===k)r.c=to;state.cats=(state.cats||[]).filter(x=>x.k!==k);if(state.budgets)delete state.budgets[k];if(state.catPin)delete state.catPin[k];if(state.catHide)delete state.catHide[k];syncCats()}
const ncatPanel=(withType,ty)=>`<div class="ncat" id="ncat" ${withType?'':'hidden'}>
  ${withType?`<div class="seg" style="margin-bottom:10px"><label class="ty-out"><input type="radio" name="nct" value="out" ${ty!=='in'?'checked':''}><span>Gasto</span></label><label class="ty-in"><input type="radio" name="nct" value="in" ${ty==='in'?'checked':''}><span>Ingreso</span></label></div>`:''}
  <div class="ncrow"><input id="nc-e" class="field emo-in" maxlength="16" placeholder="🙂" aria-label="Emoji de la categoría" autocomplete="off"><input id="nc-n" class="field" maxlength="20" placeholder="Nombre de la categoría" aria-label="Nombre de la categoría" autocomplete="off"></div>
  <div class="emosug" aria-label="Emojis sugeridos">${EMO.map(e=>`<button type="button" data-emo="${e}" aria-label="${e}">${e}</button>`).join('')}</div>
  <p class="note" id="nc-err" style="color:var(--red);margin:0;min-height:0"></p>
  <button type="button" class="btn" data-act="mkcat" style="margin-top:4px">Crear categoría</button></div>`;
let catTy='out';
function vCats(){const H=state.catHide||{},P=state.catPin||{},U=catUse(catTy),E=Object.entries(CAT).filter(([,c])=>c.t===catTy);
  E.sort((a,b)=>(P[b[0]]?1:0)-(P[a[0]]?1:0)||(H[a[0]]?1:0)-(H[b[0]]?1:0)||(U[b[0]]||0)-(U[a[0]]||0));
  const cnt=k=>state.tx.filter(t=>t.c===k).length;
  return `<h3>Categorías</h3>
  <div class="seg" style="margin-bottom:10px">${[['out','Gastos'],['in','Ingresos']].map(([k,l])=>`<button data-cty="${k}" class="${catTy===k?'on':''}">${l}</button>`).join('')}</div>
  <p class="note" style="margin:0 0 8px">Fija con ★ las que quieres ver siempre arriba al añadir; si no fijas ninguna, salen las que más usas. Oculta las que no uses: sus movimientos no se pierden.</p>
  <section class="card" style="padding:2px 12px;margin-bottom:12px">${E.map(([k,c])=>{const n=cnt(k),u=k.startsWith('u_');return `<div class="cmrow ${H[k]?'hid':''}" data-k="${k}"><span class="ci" style="background:${c.c}">${catIc(k)}</span><span><b>${esc(c.n)}</b><small>${n===1?'1 movimiento':n+' movimientos'}${H[k]?' · oculta':P[k]?' · fijada':''}</small></span>
    ${H[k]?'':`<button class="cmb pin" data-cpin="${k}" aria-pressed="${!!P[k]}" aria-label="${P[k]?'Quitar de arriba':'Fijar arriba'} ${esc(c.n)}">${P[k]?'★':'☆'}</button>`}
    <button class="cmb" data-cedit="${k}" aria-label="Editar ${esc(c.n)}">✎</button>
    <button class="cmb" data-chide="${k}" aria-label="${H[k]?'Mostrar':'Ocultar'} ${esc(c.n)}">${H[k]?'Mostrar':'Ocultar'}</button>
    ${u?`<button class="cmb del" data-delcat="${k}">Borrar</button>`:''}</div>`}).join('')}</section>
  <div id="cedit-slot"></div>
  <div class="lbl" style="margin-bottom:6px">Nueva categoría</div>
  ${ncatPanel(true,catTy)}
  <p class="note">Borrar solo está en las que has creado tú; sus movimientos pasan a Otros.</p>
  <button class="btn ghost" data-act="settings">Volver a Ajustes</button>`}
function cpRef(){if(!$('#txf')&&document.querySelector('.cmrow'))refreshCats()}
function refreshCats(){const y=sheet.scrollTop;sheet.innerHTML='<div class="grab"></div>'+vCats();sheet.scrollTop=y}
function mkCat(){const n=cleanName($('#nc-n')&&$('#nc-n').value),e=oneEmoji($('#nc-e')&&$('#nc-e').value),er=$('#nc-err');
  if(!n){if(er)er.textContent='Ponle un nombre.';return}if(!e){if(er)er.textContent='Elige un emoji.';return}
  const tsel=document.querySelector('input[name=nct]:checked')||document.querySelector('#txf input[name=t]:checked'),ty=tsel?tsel.value:'out';
  const k=addCat(n,e,ty);save();
  if($('#txf')){$('#chips').innerHTML=catChips(ty,k);$('#ncat').hidden=true;$('#nc-n').value='';$('#nc-e').value='';snack(`Categoría ${n} creada`)}
  else{catTy=ty;render();close();open(vCats());snack(`Categoría ${n} creada`)}}
const TITLES=['Novato','Aprendiz','Ahorrador','Estratega','Planificador','Gurú del euro','Maestro financiero','Leyenda','Mente de hierro','Gran ahorrador','Arquitecto financiero','Oráculo del euro','Titán del ahorro','Leyenda viva','Nerito supremo'];
const lvlOf=xp=>{let L=1,base=0,need=100;while(xp>=base+need){base+=need;L++;need=100*L}return{L,base,need,into:xp-base}};

const ACH=[
{id:'first',n:'Primer paso',d:'Registra tu primer movimiento',x:20,i:'star',ok:c=>c.n>=1},
{id:'r3',n:'En racha',d:'3 días seguidos registrando',x:30,i:'flame',ok:c=>c.best>=3},
{id:'r7',n:'Semana perfecta',d:'7 días seguidos registrando',x:70,i:'flame',ok:c=>c.best>=7},
{id:'r30',n:'Hábito de acero',d:'30 días seguidos registrando',x:300,i:'flame',ok:c=>c.best>=30},
{id:'cats5',n:'Organizado',d:'Usa 5 categorías distintas',x:40,i:'list',ok:c=>c.cats>=5},
{id:'tx50',n:'Contable',d:'Registra 50 movimientos',x:100,i:'list',ok:c=>c.n>=50},
{id:'green',n:'Mes en verde',d:'Cierra un mes ganando más de lo que gastas',x:80,i:'invers',ok:c=>c.green},
{id:'save20',n:'Ahorro del 20 %',d:'Ahorra el 20 % de tus ingresos en un mes',x:120,i:'pig',ok:c=>c.s20},
{id:'goal1',n:'Primera hucha',d:'Crea una meta de ahorro',x:20,i:'target',ok:c=>c.goals>=1},
{id:'goalok',n:'Meta cumplida',d:'Completa una hucha',x:150,i:'trophy',ok:c=>c.goalDone},
{id:'lvl5',n:'Nivel 5',d:'Llega al nivel 5',x:50,i:'star',ok:c=>c.L>=5},
{id:'ch3',n:'Retador',d:'Supera 3 retos semanales',x:60,i:'trophy',ok:c=>c.chs>=3},
{id:'r14',n:'Quincena de fuego',d:'14 días seguidos registrando',x:120,i:'flame',ok:c=>c.best>=14},
{id:'tx100',n:'Archivista',d:'Registra 100 movimientos',x:150,i:'list',ok:c=>c.n>=100},
{id:'tx250',n:'Maestro del registro',d:'Registra 250 movimientos',x:250,i:'list',ok:c=>c.n>=250},
{id:'in10',n:'Lluvia de ingresos',d:'Anota 10 ingresos',x:60,i:'nomina',ok:c=>c.ins>=10},
{id:'rec1',n:'Piloto automático',d:'Crea un movimiento recurrente',x:30,i:'subs',ok:c=>c.recs>=1},
{id:'save40',n:'Hormiguita',d:'Ahorra el 40 % de tus ingresos en un mes',x:200,i:'pig',ok:c=>c.s40},
{id:'wrap1',n:'Mirada atrás',d:'Abre tu primer resumen mensual',x:30,i:'cal2',ok:c=>c.wraps>=1},
{id:'gacha1',n:'Primera cápsula',d:'Gira el gachapón',x:20,i:'gift2',ok:c=>c.spins>=1},
{id:'stk10',n:'Pegatinero',d:'Consigue 10 pegatinas distintas',x:100,i:'star',ok:c=>c.stk>=10},
{id:'stkall',n:'Álbum completo',d:'Completa el álbum Nerito 1ª Edición',x:400,i:'trophy',ok:c=>c.stkb>=inCol('bas').length},
{id:'lvl10',n:'Leyenda',d:'Llega al nivel 10',x:200,i:'star',ok:c=>c.L>=10},
{id:'ms10',n:'Misionero',d:'Completa 10 misiones',x:80,i:'cal',ok:c=>c.ms>=10},
{id:'ms50',n:'Incansable',d:'Completa 50 misiones',x:250,i:'cal',ok:c=>c.ms>=50},
{id:'sv1',n:'Reto superado',d:'Supera un reto de ahorro',x:120,i:'trophy',ok:c=>c.sv>=1},
{id:'sv3',n:'Disciplina',d:'Supera 3 retos de ahorro',x:300,i:'trophy',ok:c=>c.sv>=3},
{id:'gr3',n:'Trimestre verde',d:'3 meses seguidos ingresando más de lo que gastas',x:250,i:'invers',ok:c=>c.gbest>=3},
{id:'gr6',n:'Medio año verde',d:'6 meses seguidos en verde',x:500,i:'invers',ok:c=>c.gbest>=6},
{id:'bud1',n:'Bajo control',d:'Cierra un mes cumpliendo todos tus presupuestos',x:150,i:'target',ok:c=>c.budok>=1},
{id:'acc2',n:'Bolsillos',d:'Ten 2 cuentas o más',x:30,i:'pig',ok:c=>c.accs>=2},
{id:'debt0',n:'Libre de deudas',d:'Salda una deuda o préstamo',x:250,i:'coin',ok:c=>c.debt0},
{id:'nero',n:'Buena pregunta',d:'Pregúntale algo a Nerito',x:15,i:'star',ok:c=>c.nero},
{id:'lvl15',n:'Nerito supremo',d:'Llega al nivel 15',x:500,i:'star',ok:c=>c.L>=15}];
const tierOf=x=>x<60?'rb':x<150?'rs':'rg';
function medalSvg(a,on,sz){return `<svg class="medal" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 4h16l10 30H40z" fill="var(--blue)"/><path d="M70 4H54L44 34h16z" fill="var(--acc2)"/><circle cx="50" cy="60" r="34" fill="url(#${on?tierOf(a.x):'rx'})"/><circle cx="50" cy="60" r="25" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/><g transform="translate(35 45) scale(1.25)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${I[a.i]||I.star}</g></svg>`}

const CH=[
{id:'days',n:'Registra 5 días esta semana',x:60,goal:5,u:'días',i:'cal',v:w=>state.act.filter(d=>d>=w).length},
{id:'tx',n:'Anota 10 movimientos',x:50,goal:10,u:'mov.',i:'list',v:w=>state.tx.filter(t=>ds(new Date(t.ts))>=w).length},
{id:'save',n:'Aporta 30 € a tus huchas',x:50,goal:30,u:'€',i:'pig',v:w=>state.contrib.filter(c=>c.d>=w).reduce((s,c)=>s+c.a,0)}];

const THEMES={
azul:{n:'Azul',bg:['#eaf1fc','#04070f'],a:'#0a84ff',a2:'#5ac8fa',w:['#3ee0a8','#4a9bff','#ff9a76'],d:['#0d8a63','#1d4fd6','#b2412a']},
menta:{n:'Menta',bg:['#e8f7f1','#03100c'],a:'#00a383',a2:'#4fe0b6',w:['#7ef0c9','#3dd6c2','#b8f06a'],d:['#06705a','#0a6f7a','#4c7a12']},
rosa:{n:'Rosa',bg:['#fff0f6','#1a0812'],a:'#e5407a',a2:'#ff8fb5',w:['#ffb3d1','#ffd1e3','#e2b8ff'],d:['#8a1f4c','#6a1f45','#4e2a8a']},
/* temas exclusivos de la tienda (x:1). dk:1 = siempre en oscuro */
oro:{n:'Medianoche dorada',x:1,dk:1,bg:['#0a0d1c','#0a0d1c'],a:'#e0b13a',a2:'#ffd98a',w:['#5a4510','#1b2a6a','#3a2a08'],d:['#5a4510','#1b2a6a','#3a2a08']},
algodon:{n:'Algodón de azúcar',x:1,bg:['#fdf2ff','#1c1024'],a:'#c86bfa',a2:'#7cc8ff',w:['#ffc4e6','#c9e7ff','#e4ccff'],d:['#6b2a66','#1f3d6b','#4b2a7a']},
atardecer:{n:'Atardecer',x:1,bg:['#fff4ec','#1a0d14'],a:'#ff6a3d',a2:'#ffb347',w:['#ffb38a','#ff7eb3','#ffd27a'],d:['#8a3a1a','#7a1f4c','#7a5a12']},
galaxia:{n:'Galaxia',x:1,dk:1,bg:['#070818','#070818'],a:'#8b7bff',a2:'#4fd8ff',w:['#3a2a9a','#0f4a8a','#6a1f8a'],d:['#3a2a9a','#0f4a8a','#6a1f8a']},
arcade:{n:'Arcade neón',x:1,dk:1,bg:['#120a1f','#120a1f'],a:'#ff2bd6',a2:'#00f0ff',w:['#5a0a7a','#05506a','#7a0a4a'],d:['#5a0a7a','#05506a','#7a0a4a']},
/* regalo del 25 de diciembre: no se vende, solo lo ve quien lo tiene */
navidad:{n:'Navidad',x:1,gift:1,dk:1,bg:['#0b3a25','#0b3a25'],a:'#f2505e',a2:'#ffd27a',w:['#1c8a50','#0f6b4a','#8a1a2c'],d:['#1c8a50','#0f6b4a','#8a1a2c']},
/* premio de las uvas del 1 de enero: igual, solo lo ve quien lo tiene */
nochevieja:{n:'Nochevieja',x:1,gift:1,dk:1,bg:['#170a26','#170a26'],a:'#549c2c',a2:'#c5ec6b',w:['#4a1f78','#7a1f5c','#2a3f8a'],d:['#4a1f78','#7a1f5c','#2a3f8a']},
};
/* gorro de Papá Noel de Nerito, en las coordenadas de su dibujo */
const HAT=`<g class="hat" stroke="#360a01" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M365 250C390 90 490-62 640-70c125-6 205 80 214 200-34-48-72-62-104-44 26 48 38 100 40 164z" fill="#e0243a"/><path d="M750 86c-26-34-60-54-100-58" fill="none" stroke-width="11"/><rect x="330" y="196" width="490" height="112" rx="56" fill="#fff"/><circle cx="858" cy="146" r="54" fill="#fff"/></g>`;
/* gorro de fiesta (uvas de Nochevieja). state.hat: 0 ninguno, 1 Papá Noel, 'fiesta' */
const HATNY=`<g class="hat" stroke="#360a01" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M432 236L590-92 742 214C650 262 520 270 432 236z" fill="#7b3fc4"/><path d="M498 98C560 128 630 122 682 92L714 156C640 190 540 192 468 160z" fill="#c5ec6b" stroke-width="9"/><path d="M552-14c26 12 52 10 76 0" fill="none" stroke="#ffd76a" stroke-width="16"/><path d="M432 236c90 34 218 26 310-22" fill="none" stroke="#360a01" stroke-width="40"/><path d="M432 236c90 34 218 26 310-22" fill="none" stroke="#ffd76a" stroke-width="18"/><path d="M590-168l16 42 44-16-20 42 42 20-44 12 8 46-38-28-32 34-4-46-46-4 34-32-28-38 46 8z" fill="#ffd76a" stroke-width="11"/></g>`;
const hatOn=()=>!state||!state.hat?'':state.hat==='fiesta'?(owns('fiesta')?HATNY:''):owns('gorro')?HAT:'';
function applyTheme(){
  const th=state.theme||{};let ak=th.acc;try{if(themeLocked(ak)&&shopTryPrev===null)ak='rosa'}catch(e){}
  const t=THEMES[ak]||THEMES.azul,r=document.documentElement.style;
  r.setProperty('--blue',t.da?`light-dark(${t.a},${t.da})`:t.a);r.setProperty('--acc2',t.da2?`light-dark(${t.a2},${t.da2})`:t.a2);
  t.w.forEach((c,i)=>r.setProperty('--b'+(i+1),`light-dark(${c},${t.d[i]})`));
  document.documentElement.dataset.skin=ak in THEMES?ak:'azul';r.setProperty('--bg',`light-dark(${t.bg[0]},${t.bg[1]})`);
  const m=t.dk?'dark':th.mode;if(m==='light'||m==='dark'){document.documentElement.dataset.theme=m;document.documentElement.dataset.own='1'}else if(document.documentElement.dataset.own){delete document.documentElement.dataset.theme;delete document.documentElement.dataset.own}
  const mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=t.a;
}
const RAR={bronce:{n:'Bronce',g:'rb'},plata:{n:'Plata',g:'rs'},oro:{n:'Oro',g:'rg'},leyenda:{n:'Legendario',g:'rl'}};
const SHP={circle:'<circle cx="50" cy="50" r="46"/>',hex:'<path d="M50 4l40 23v46L50 96 10 73V27z"/>',shield:'<path d="M50 4l40 12v30c0 26-18 42-40 50C28 88 10 72 10 46V16z"/>',diamond:'<rect x="17" y="17" width="66" height="66" rx="14" transform="rotate(45 50 50)"/>'};
const lvP=n=>({ok:c=>c.L>=n,pr:c=>`Nivel ${Math.min(c.L,n)} de ${n}`,d:`Llega al nivel ${n}`});
const achP=(id)=>({ok:c=>!!state.ach[id],d:'Logro: '+(ACH.find(a=>a.id===id)||{}).d});
const chP=n=>({ok:c=>c.chs>=n,pr:c=>`${Math.min(c.chs,n)} de ${n} retos`,d:`Supera ${n} ${n===1?'reto semanal':'retos semanales'}`});
const PINS=[
{id:'p_l2',n:'Primeros pasos',r:'bronce',s:'circle',c:'#34c759',i:'star',...lvP(2)},
{id:'p_first',n:'Libreta',r:'bronce',s:'circle',c:'#0a84ff',i:'list',...achP('first')},
{id:'p_ch1',n:'Retador',r:'bronce',s:'hex',c:'#ff9f0a',i:'cal',...chP(1)},
{id:'p_extra',n:'Dinero extra',r:'bronce',s:'diamond',c:'#30b0c7',i:'extra',ok:c=>state.tx.some(t=>t.c==='extra'),d:'Misión: registra un ingreso extra'},
{id:'p_l3',n:'Hucha de barro',r:'bronce',s:'circle',c:'#ff7a45',i:'pig',...lvP(3)},
{id:'p_r7',n:'Llama semanal',r:'plata',s:'shield',c:'#ff6a3d',i:'flame',...achP('r7')},
{id:'p_green',n:'Mes en verde',r:'plata',s:'circle',c:'#12a865',i:'invers',...achP('green')},
{id:'p_cats',n:'Todo en orden',r:'plata',s:'hex',c:'#5e5ce6',i:'list',...achP('cats5')},
{id:'p_goals3',n:'Tres huchas',r:'plata',s:'diamond',c:'#e5407a',i:'target',ok:c=>c.goals>=3,pr:c=>`${Math.min(c.goals,3)} de 3 huchas`,d:'Misión: ten 3 huchas a la vez'},
{id:'p_l5',n:'Estratega',r:'plata',s:'shield',c:'#0a84ff',i:'trophy',...lvP(5)},
{id:'p_ch5',n:'Cazarretos',r:'plata',s:'hex',c:'#bf5af2',i:'cal',...chP(5)},
{id:'p_tx50',n:'Contable',r:'oro',s:'circle',c:'#1c7ed6',i:'nomina',...achP('tx50')},
{id:'p_s20',n:'Ahorrador nato',r:'oro',s:'shield',c:'#12a865',i:'pig',...achP('save20')},
{id:'p_goal',n:'Meta cumplida',r:'oro',s:'diamond',c:'#ff375f',i:'target',...achP('goalok')},
{id:'p_l7',n:'Mano firme',r:'oro',s:'hex',c:'#5e5ce6',i:'star',...lvP(7)},
{id:'p_ch12',n:'Imparable',r:'oro',s:'shield',c:'#ff9f0a',i:'trophy',...chP(12)},
{id:'p_r30',n:'Fuego eterno',r:'leyenda',s:'shield',c:'#ff375f',i:'flame',...achP('r30')},
{id:'p_l10',n:'Leyenda del euro',r:'leyenda',s:'diamond',c:'#0b0d12',i:'star',...lvP(10)},
{id:'p_all',n:'Coleccionista',r:'leyenda',s:'hex',c:'#7a5cf0',i:'trophy',ok:c=>Object.keys(state.pins).length>=12,pr:()=>`${Math.min(Object.keys(state.pins).length,12)} de 12 pines`,d:'Misión: consigue 12 pines'}];
const RARS={c:{n:'Común',w:60,col:'#2fae6a'},r:{n:'Rara',w:28,col:'#0a84ff'},e:{n:'Épica',w:10,col:'#a05ee0'},l:{n:'Legendaria',w:2,col:'#e0a100'}};
const STK=[
['s_pig','Nerito Feliz','c','st/comun_nerito_feliz.webp'],['s_coin','Di Nerito','c','st/comun_di_nerito.webp'],['s_cart','Nerito Bailongo','c','st/comun_nerito_bailongo.webp'],
['s_cafe','Nerito Cantarín','c','st/comun_nerito_cantarin.webp'],['s_bus','Nerito Dormilón','c','st/comun_nerito_dormilon.webp'],['s_home','Nerito Enamorado','c','st/comun_nerito_enamorado.webp'],
['s_ticket','Nerito Guay','c','st/comun_nerito_guay.webp'],['s_bag','Nerito Guiñando','c','st/comun_nerito_guinando.webp'],['s_cal','Nerito Runner','c','st/comun_nerito_runner.webp'],
['s_target','Nerito Triste','c','st/comun_nerito_triste.webp'],
['s_heart','Besito de Nerito','r','st/rara_besito_de_nerito.webp'],['s_up','Nerito en la Basura','r','st/rara_nerito_en_la_basura.webp'],['s_gift','Nerito Espacial','r','st/rara_nerito_espacial.webp'],
['s_spark','Nerito Forzudo','r','st/rara_nerito_forzudo.webp'],['s_trophy','Nerito Oficinista','r','st/rara_nerito_oficinista.webp'],['s_flame','Super Nerito','r','st/rara_super_nerito.webp'],
['s_gpig','Abducción de Nerito','e','st/epica_abduccion_de_nerito.webp'],['s_gheart','DJ Nerito','e','st/epica_dj_nerito.webp'],['s_star','Nerito Crossfitero','e','st/epica_nerito_crossfitero_v2.webp'],
['s_hpig','Rey Nerito','l','st/legendaria_rey_nerito.webp']
].map(([id,n,r,img])=>({id,n,r,sh:'circle',c:'#e8bf8e',i:'pig',img,col:'bas'}));
/* colecciones: Básica siempre; Navidad del 1 dic al 6 ene */
const COLS={bas:{n:'Nerito 1ª Edición',ed:'Primera edición',c:'var(--blue)',c2:'var(--acc2)'},nav:{n:'Navidad 2026',ed:'Edición de temporada',c:'#1f8a4c',c2:'#2fb36a',from:[11,1],to:[0,6],w:{c:45,r:30,e:17,l:8},pityL:20,newBias:.5}};
/* probabilidades por colección: las de temporada son más generosas para poder completarlas a tiempo */
const colW=k=>(COLS[k]&&COLS[k].w)||{c:RARS.c.w,r:RARS.r.w,e:RARS.e.w,l:RARS.l.w};
function seasonOpen(k){const o=COLS[k];if(!o.from)return true;if(state&&state.seasonOff)return false;const d=new Date(),m=d.getMonth(),day=d.getDate();const a=o.from,b=o.to;
  const v=m*100+day,va=a[0]*100+a[1],vb=b[0]*100+b[1];return va<=vb?(v>=va&&v<=vb):(v>=va||v<=vb)}
function seasonLeft(k){const o=COLS[k],d=new Date();let e=new Date(d.getFullYear()+(d.getMonth()>o.to[0]?1:0),o.to[0],o.to[1],23,59);return Math.max(0,Math.ceil((e-d)/864e5))}
const XG={
tree:'<rect x="44" y="72" width="12" height="14" rx="2" fill="#8a5a2b"/><path d="M50 16L26 48h10L20 72h60L64 48h10z" fill="#1f8a4c"/><path d="M34 58q16 8 32-4" stroke="#ffd25e" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="46" r="4" fill="#d6283c"/><circle cx="60" cy="64" r="4" fill="#4a9bff"/><circle cx="56" cy="40" r="3.5" fill="#ffd25e"/><path d="M50 6l3.5 7 7.5 1-5.5 5 1.5 7.5L50 23l-7 3.5 1.5-7.5-5.5-5 7.5-1z" fill="#ffc83d"/>',
gift:'<rect x="20" y="40" width="60" height="44" rx="5" fill="#d6283c"/><rect x="16" y="30" width="68" height="14" rx="4" fill="#ef4256"/><rect x="45" y="30" width="10" height="54" fill="#ffd25e"/><path d="M50 30c-10-14-26-12-22-2 2 4 14 3 22 2zm0 0c10-14 26-12 22-2-2 4-14 3-22 2z" fill="#ffd25e" stroke="#e8b030" stroke-width="2"/>',
cane:'<path d="M58 88V34a14 14 0 0 0-28 0v4" fill="none" stroke="#b81f31" stroke-width="15" stroke-linecap="round"/><path d="M58 88V34a14 14 0 0 0-28 0v4" fill="none" stroke="url(#cn)" stroke-width="12" stroke-linecap="round"/>',
mug:'<rect x="22" y="32" width="44" height="50" rx="8" fill="#fff" stroke="#d8dde6" stroke-width="2"/><path d="M66 44h6a10 10 0 0 1 0 20h-6" fill="none" stroke="#d8dde6" stroke-width="6"/><rect x="22" y="44" width="44" height="10" fill="#d6283c"/><path d="M34 26q-4-8 2-14M46 26q-4-8 2-14M58 26q-4-8 2-14" stroke="#c9ced8" stroke-width="3" fill="none" stroke-linecap="round"/>',
sock:'<path d="M34 12h30v42l10 12a12 12 0 0 1-8 20H50a14 14 0 0 1-12-8l-4-8z" fill="#d6283c"/><rect x="30" y="10" width="38" height="16" rx="4" fill="#fff" stroke="#e2e6ee" stroke-width="2"/><path d="M38 40h22M38 48h22" stroke="#fff" stroke-width="3" stroke-dasharray="3 4"/>',
bell:'<path d="M50 18c-14 0-22 12-22 26v14l-8 12h60l-8-12V44c0-14-8-26-22-26z" fill="#f2c14e" stroke="#d49a1a" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="76" r="7" fill="#d49a1a"/><path d="M36 14q14-8 28 0l-6 8h-16z" fill="#1f8a4c"/><circle cx="50" cy="16" r="5" fill="#d6283c"/><path d="M36 40q2-10 10-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>',
snow:'<circle cx="50" cy="50" r="38" fill="#4a9bff"/><g stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M50 20v60M24 35l52 30M24 65l52-30"/><path d="M43 24l7 6 7-6M43 76l7-6 7 6M25 44l9-1-3-8M75 56l-9 1 3 8M25 56l9 1-3 8M75 44l-9-1 3-8"/></g>',
orn:'<rect x="42" y="12" width="16" height="10" rx="2" fill="#c9a23a"/><circle cx="50" cy="56" r="32" fill="#d6283c"/><path d="M20 50q30 12 60 0" stroke="#ffd25e" stroke-width="5" fill="none"/><path d="M22 64q28 10 56 0" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M34 40q4-8 12-10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>',
ginger:'<path d="M50 14a13 13 0 0 1 13 13c0 4-1 6-3 9h16a7 7 0 0 1 0 14H64v8l10 16a7 7 0 0 1-12 7L50 72 38 81a7 7 0 0 1-12-7l10-16v-8H24a7 7 0 0 1 0-14h16c-2-3-3-5-3-9a13 13 0 0 1 13-13z" fill="#c47a3a"/><g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M22 43h6M72 43h6M30 76l4 3M70 76l-4 3"/><path d="M45 31q5 4 10 0"/></g><circle cx="45" cy="25" r="2.4" fill="#3a1d08"/><circle cx="55" cy="25" r="2.4" fill="#3a1d08"/><circle cx="50" cy="48" r="3" fill="#d6283c"/><circle cx="50" cy="58" r="3" fill="#1f8a4c"/>',
deer:'<g stroke="#8a5a2b" stroke-width="5" stroke-linecap="round" fill="none"><path d="M36 34L26 14M30 22l-8 2M64 34l10-20M70 22l8 2"/></g><ellipse cx="50" cy="56" rx="22" ry="26" fill="#b87a44"/><ellipse cx="50" cy="70" rx="13" ry="10" fill="#e8c49a"/><circle cx="50" cy="66" r="7" fill="#e5283c"/><circle cx="41" cy="50" r="3" fill="#2a1406"/><circle cx="59" cy="50" r="3" fill="#2a1406"/>',
hat:'<path d="M18 70C26 40 42 18 66 22c10 2 14 14 12 26l-6 22z" fill="#d6283c"/><circle cx="80" cy="52" r="9" fill="#fff" stroke="#e2e6ee" stroke-width="2"/><rect x="12" y="64" width="70" height="18" rx="9" fill="#fff" stroke="#e2e6ee" stroke-width="2"/>',
snowman:'<circle cx="50" cy="70" r="22" fill="#fff" stroke="#d8e2ee" stroke-width="2"/><circle cx="50" cy="38" r="15" fill="#fff" stroke="#d8e2ee" stroke-width="2"/><rect x="38" y="12" width="24" height="15" rx="2" fill="#2a2d35"/><rect x="32" y="25" width="36" height="5" rx="2" fill="#2a2d35"/><rect x="38" y="21" width="24" height="3.5" fill="#d6283c"/><circle cx="45" cy="36" r="2.2" fill="#2a2d35"/><circle cx="55" cy="36" r="2.2" fill="#2a2d35"/><path d="M50 40l12 3-12 2z" fill="#ff8a1e"/><path d="M35 50q15 6 30 0l-2 6q-13 4-26 0z" fill="#d6283c"/><circle cx="50" cy="65" r="2.5" fill="#2a2d35"/><circle cx="50" cy="75" r="2.5" fill="#2a2d35"/>',
mitten:'<path d="M34 60V32a16 16 0 0 1 32 0v8l6-6a7 7 0 0 1 10 10L66 60z" fill="#d6283c"/><rect x="30" y="60" width="40" height="22" rx="5" fill="#fff" stroke="#e2e6ee" stroke-width="2"/><path d="M40 40l5 5 5-5 5 5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
holly:'<path d="M50 52C40 30 22 30 12 36c8 2 6 10 14 10-4 6 2 12 8 8 2 8 10 6 16-2z" fill="#1f8a4c"/><path d="M50 52c10-22 28-22 38-16-8 2-6 10-14 10 4 6-2 12-8 8-2 8-10 6-16-2z" fill="#2fb36a"/><circle cx="43" cy="58" r="8" fill="#d6283c"/><circle cx="57" cy="58" r="8" fill="#e5283c"/><circle cx="50" cy="69" r="8" fill="#b81f31"/><circle cx="40" cy="55" r="2.5" fill="#fff" opacity=".6"/>',
candle:'<rect x="38" y="36" width="24" height="46" rx="4" fill="#fff" stroke="#e2e6ee" stroke-width="2"/><path d="M38 46h24M38 58h24M38 70h24" stroke="#d6283c" stroke-width="4"/><path d="M50 10c8 8 8 16 0 21-8-5-8-13 0-21z" fill="#ffb02e"/><path d="M50 19c4 4 4 8 0 10-4-2-4-6 0-10z" fill="#fff3a6"/><path d="M50 31v5" stroke="#2a2d35" stroke-width="2"/><path d="M28 84h44" stroke="#1f8a4c" stroke-width="6" stroke-linecap="round"/>',
lolli:'<rect x="47" y="52" width="6" height="38" rx="3" fill="#e8e1d4"/><circle cx="50" cy="38" r="26" fill="#fff"/><path d="M50 16a22 22 0 0 1 0 44 11 11 0 0 1 0-22 11 11 0 0 0 0-22z" fill="#d6283c"/><circle cx="50" cy="38" r="26" fill="none" stroke="#2fb36a" stroke-width="3"/><path d="M42 82h16" stroke="#d6283c" stroke-width="6" stroke-linecap="round"/>',
wreath:'<circle cx="50" cy="46" r="27" fill="none" stroke="#1f6a3a" stroke-width="16"/><circle cx="50" cy="46" r="27" fill="none" stroke="#2fb36a" stroke-width="8" stroke-dasharray="6 6"/><circle cx="30" cy="32" r="4" fill="#d6283c"/><circle cx="73" cy="38" r="4" fill="#d6283c"/><circle cx="70" cy="64" r="4" fill="#d6283c"/><path d="M50 72l-14 14 3-15zm0 0l14 14-3-15z" fill="#d6283c"/><circle cx="50" cy="72" r="6" fill="#ef4256"/>',
house:'<rect x="62" y="20" width="9" height="18" fill="#8a5a2b"/><rect x="24" y="46" width="52" height="38" rx="3" fill="#c47a3a"/><path d="M14 50L50 18l36 32z" fill="#d6283c"/><path d="M14 50L50 18l36 32" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" fill="none"/><rect x="31" y="56" width="13" height="12" rx="2" fill="#ffd25e"/><rect x="54" y="60" width="13" height="24" rx="2" fill="#7a4520"/><circle cx="64" cy="72" r="1.5" fill="#ffd25e"/>',
sled:'<path d="M14 68h64a9 9 0 0 0 9-9" stroke="#c9a23a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M28 68v-10M66 68v-10" stroke="#c9a23a" stroke-width="5"/><path d="M18 42h62l-6 17H24z" fill="#d6283c"/><path d="M24 47h52" stroke="#ffd25e" stroke-width="3"/><rect x="30" y="24" width="18" height="18" rx="2" fill="#1f8a4c"/><rect x="51" y="29" width="16" height="13" rx="2" fill="#4a9bff"/><path d="M39 24v18M59 29v13" stroke="#ffd25e" stroke-width="3"/>',
star:'<path d="M50 8l11.8 24.4 26.8 3.6-19.6 18.6 4.8 26.6L50 68.4 26.2 81.2 31 54.6 11.4 36l26.8-3.6z" fill="#ffc83d" stroke="#e8a30c" stroke-width="3" stroke-linejoin="round"/><path d="M50 22l5 11 12 1.6-8.8 8.2 2.2 11.8L50 49l-10.4 5.6 2.2-11.8L33 34.6l12-1.6z" fill="#fff3c4" opacity=".8"/><path d="M50 70v22" stroke="#e8a30c" stroke-width="3" stroke-linecap="round"/>'};
const xImg=k=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="336" height="336" viewBox="-6 -6 112 112"><defs><filter id="c" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="d" stdDeviation=".9"/><feOffset dy=".9" result="o"/><feFlood flood-color="#1a1f33" flood-opacity=".14"/><feComposite in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="cn" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="16" height="16" fill="#fff"/><rect width="8" height="16" fill="#d6283c"/></pattern></defs><g filter="url(#c)" transform="translate(50 50) scale(.9) translate(-50 -50)">${XG[k]}</g></svg>`);
[['n_tree','Nerito Esquiador','c','comun_nerito_esquiador'],['n_gift','Nerito Golosito','c','comun_nerito_golosito'],['n_cane','Nerito Juguetón','c','comun_nerito_jugueton'],['n_mug','Regalito de Nerito','c','comun_regalito_de_nerito'],
 ['n_bell','Elfo Nerito','r','rara_elfo_nerito'],['n_snow','Nerito Atascado','r','rara_nerito_atascado'],['n_orn','Renito Nerito','r','rara_renito_nerito'],
 ['n_ginger','Nerito de Nieve','e','epica_nerito_de_nieve'],['n_deer','Tree Nerito','e','epica_tree_nerito'],
 ['n_star','Santa Nerito','l','legendaria_santa_nerito']].forEach(([id,n,r,k])=>STK.push({id,n,r,sh:'circle',c:'#1f8a4c',i:'star',img:'st/nav_'+k+'.webp',col:'nav'}));
const inCol=k=>STK.filter(x=>x.col===k);
function sealSvg(k,sz){const c=k==='nav'?['#2fb36a','#146b3a']:['#ffd25e','#c98a0b'],id='sl'+k+sz;let d='';for(let i=0;i<24;i++){const a=i/24*Math.PI*2,R=i%2?44:48;d+=(i?'L':'M')+(50+R*Math.cos(a)).toFixed(1)+' '+(50+R*Math.sin(a)).toFixed(1)}
  return `<svg class="seal" width="${sz}" height="${sz}" viewBox="0 0 100 100" role="img" aria-label="Álbum completado"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient><path id="${id}p" d="M50 50m-30 0a30 30 0 1 1 60 0a30 30 0 1 1-60 0"/></defs>
  <path d="${d}z" fill="url(#${id})" stroke="rgba(0,0,0,.12)" stroke-width="1"/><circle cx="50" cy="50" r="38" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 3" opacity=".7"/>
  <text font-size="10.5" font-weight="900" fill="#fff" letter-spacing="2" font-family="-apple-system,system-ui,sans-serif"><textPath href="#${id}p" startOffset="2%">COMPLETADO · COMPLETADO ·</textPath></text>
  <path d="M38 51l8 8 16-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
const SNOW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>';
let mach=(()=>{try{const v=localStorage.getItem('hucha-v1-mach');return v==='nav'?'nav':'bas'}catch(e){return 'bas'}})();
/* Las pegatinas se descargan solo al entrar en Premios (antes se bajaban todas al abrir la app) */
const IMGS={};let imgsOn=false;function preloadStk(){if(imgsOn)return;imgsOn=true;for(const x of STK)if(x.img&&!IMGS[x.img]){const im=new Image();im.decoding='async';im.src=x.img;IMGS[x.img]=im}}
const starPath=(()=>{let d='';for(let k=0;k<10;k++){const R=k%2?24:47,a=-Math.PI/2+k*Math.PI/5;d+=(k?'L':'M')+(50+R*Math.cos(a)).toFixed(1)+' '+(52+R*Math.sin(a)).toFixed(1)}return d+'z'})();
const SSH={circle:'<circle cx="50" cy="50" r="44"/>',blob:'<path d="M50 7c24 0 42 15 42 40S74 93 50 93 8 76 8 49 26 7 50 7z"/>',rsq:'<rect x="8" y="8" width="84" height="84" rx="24"/>',heart:'<path d="M50 90C18 68 6 52 6 34a21 21 0 0 1 44-10 21 21 0 0 1 44 10c0 18-12 34-44 56z"/>',star:`<path d="${starPath}" stroke-linejoin="round"/>`};
function stkSvg(s,on,sz){const sh=SSH[s.sh];if(s.img)return imgStkSvg(s,on,sz);return `<svg class="pin ${on?'':'lk'}" width="${sz}" height="${sz}" viewBox="-6 -6 112 112" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round">${sh}</g><g fill="${on?s.c:'#c4c9d0'}">${sh}</g>${on?`<ellipse cx="38" cy="30" rx="16" ry="8" fill="#fff" opacity=".3" transform="rotate(-25 38 30)"/><g transform="translate(29 30) scale(1.75)" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${I[s.i]||I.star}</g>`:'<text x="50" y="66" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" font-family="-apple-system,system-ui,sans-serif">?</text>'}${on?stkFx(s):''}</svg>`}
function imgStkSvg(s,on,sz){const im=`<image href="${s.img}" x="-6" y="-6" width="112" height="112" preserveAspectRatio="xMidYMid meet"/>`;
  if(!on)return `<svg class="pin lk" width="${sz}" height="${sz}" viewBox="-6 -6 112 112" aria-hidden="true"><g filter="url(#sil)">${im}</g><text x="50" y="62" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" font-family="-apple-system,system-ui,sans-serif">?</text></svg>`;
  return `<svg class="pin" width="${sz}" height="${sz}" viewBox="-6 -6 112 112" aria-hidden="true">${im}${stkFx(s)}</svg>`}
let fxN=0;const SPK='M0 -6L1.6 -1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6 -1.6Z';
const FXN={r:'Satinado brillante',e:'Holográfico',l:'Polvo de hada'};
function stkFx(s){if(s.r==='c')return '';const id='fx'+(++fxN),sh=SSH[s.sh];
  let o=s.img?`<mask id="${id}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-6" y="-6" width="112" height="112"><image href="${s.img}" x="-6" y="-6" width="112" height="112"/></mask><g mask="url(#${id})">`:`<clipPath id="${id}">${sh}</clipPath><g clip-path="url(#${id})">`;
  if(s.r==='r')o+=`<rect x="-6" y="-6" width="112" height="112" fill="url(#gloss)"/>`;
  if(s.r!=='r')o+=`<g style="mix-blend-mode:overlay" opacity="${(s.r==='l'?.5:.62)*(s.img?.65:1)}"><rect class="fx-ho" x="-250" y="-250" width="600" height="600" fill="url(#holo)"/></g>`;
  if(s.r==='l')o+=`<rect class="fx-gl" x="-6" y="-6" width="112" height="112" fill="url(#glA)"/><rect class="fx-gl b" x="-6" y="-6" width="112" height="112" fill="url(#glB)"/>`;
  o+=`<g transform="rotate(25 50 50)"><rect class="fx-sh" x="-60" y="-40" width="40" height="180" fill="url(#sheen)" style="animation-delay:${(fxN%7)*.4}s"/></g></g>`;
  if(s.r==='l')o+=[[8,14,'#fff'],[96,58,'#ffd60a'],[18,90,'#fff']].map(([x,y,c],k)=>`<path class="fx-px" d="${SPK}" transform="translate(${x} ${y}) scale(.75)" fill="${c}" style="animation-delay:${(k*.6).toFixed(2)}s"/>`).join('');
  return o}
const COST=30,SWAPR={c:5,r:3,e:2,l:1};
const dailyOk=()=>state.daily!==today();
/* ---------- calendario de Adviento ---------- */
const ADV_BONUS=3;/* tiradas gratis por abrir las 24 */
const GIFT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M2.5 9h19M12 9v11.5M12 9c-1.6-3.4-6.2-4.2-6.2-1.5S9.6 9 12 9zm0 0c1.6-3.4 6.2-4.2 6.2-1.5S14.4 9 12 9z"/></svg>';
const ADV_END=Date.parse('2026-12-24T23:59:00+01:00');/* cierre definitivo: 24 dic 2026, 23:59 hora peninsular */
const advOver=()=>Date.now()>=ADV_END;
function advDay(){/* 1..24 abierto, 0 antes de diciembre, 25 cerrado */
  if(advOver())return 25;if(state.dev&&state.advSim)return state.advSim;const n=new Date();if(n.getMonth()!==11)return 0;return n.getDate()<=24?n.getDate():25}
const advOpen=()=>{const d=advDay();return d>=1&&d<=24};
const advY=()=>String(new Date().getFullYear());
function advRec(){state.adv=state.adv||{};const y=advY();if(!state.adv[y]||typeof state.adv[y]!=='object')state.adv[y]={c:{},b:''};return state.adv[y]}
function advPrize(d){if(new Date(+advY(),11,d).getDay()===0)return{free:1};return{coins:d<=7?10:d<=14?15:d<=21?20:d<=23?30:60}}
const advTxt=p=>p.free?'1 tirada gratis':`${p.coins} monedas`;
function advPending(){if(!advOpen())return 0;const r=advRec(),t=advDay();let n=0;for(let d=1;d<=t;d++)if(!r.c[d])n++;return n}
function advTodayOpen(){return advOpen()&&!advRec().c[advDay()]}
function advTotals(){let c=0,f=0;for(let d=1;d<=24;d++){const p=advPrize(d);c+=p.coins||0;f+=p.free||0}return{c,f}}
function vAdvent(pop){const r=advRec(),t=advDay(),got=Object.keys(r.c).length,T=advTotals();
  let gc=0,gf=0;for(const d in r.c){const p=advPrize(+d);gc+=p.coins||0;gf+=p.free||0}
  const cells=[];for(let d=1;d<=24;d++){const p=advPrize(d),ok=!!r.c[d],av=!ok&&d<=t,lk=d>t;
    cells.push(`<button class="adc ${ok?'ok':av?'av':'lk'} ${d===t&&!ok?'td':''} ${pop===d?'pop':''}" ${av?`data-adv="${d}"`:'disabled'} aria-label="Día ${d}${ok?', abierta: '+advTxt(p):av?', toca para abrir':', todavía cerrada'}">${ok?`${p.free?SNOW:ic('coin')}<small>${p.free?'Tirada':'+'+p.coins}</small>`:av?`<span class="in">${p.free?SNOW:ic('coin')}<b>${p.free?'Tirada':'+'+p.coins}</b></span><span class="dr">${d}</span>`:`${d}`}</button>`)}
  return `<h3>Calendario de Adviento</h3>
  <div class="advsum"><span>Abiertas <b>${got} de 24</b></span><span>${gc} monedas${gf?` · ${gf} ${gf===1?'tirada':'tiradas'}`:''}</span></div>
  <div class="advbar"><i style="width:${got/24*100}%"></i></div>
  <div class="advgrid">${cells.join('')}</div>
  <p class="note" style="text-align:left">Cada día se abre una casilla nueva hasta el 24 de diciembre. Si se te pasa alguna, puedes abrirla después mientras dure el calendario: se cierra el 24 de diciembre a las 23:59 (hora peninsular). Los premios van subiendo cada semana y los domingos regalan una tirada gratis. ${r.b?'<b>Ya tienes el premio por abrirlas todas.</b>':`Si abres las 24 te llevas <b>${ADV_BONUS} tiradas gratis</b> de regalo.`}<br>En total: ${T.c} monedas y ${T.f+ADV_BONUS} tiradas gratis.</p>
  <button class="btn ghost" data-act="close">Cerrar</button>`}
function openAdvent(){if(!advOpen()){snack(advDay()===0?'El calendario de Adviento empieza el 1 de diciembre':'El calendario de Adviento ya se ha cerrado');return}open(vAdvent())}
let advBusy=false;
/* si la app está abierta (o vuelve a primer plano) al llegar el cierre, el calendario desaparece sin recargar */
let advShown=!advOver();
function advSweep(){if(!advShown||!advOver())return;advShown=false;if(sheet.querySelector('.advgrid'))close();if(tab==='home'||tab==='game')render()}
if(advShown){setTimeout(advSweep,Math.min(ADV_END-Date.now()+50,2**31-1));document.addEventListener('visibilitychange',()=>{if(!document.hidden)advSweep()})}
function advClaim(d){if(advBusy)return;if(advOver()){advSweep();snack('El calendario de Adviento ya se ha cerrado');return}if(!advOpen()||d>advDay()){snack('Esa casilla todavía no se puede abrir');return}const r=advRec();if(r.c[d])return;
  const p=advPrize(d);r.c[d]=today();if(p.free)state.free=(state.free||0)+1;else state.coins+=p.coins;
  let bonus=false;if(Object.keys(r.c).length>=24&&!r.b){r.b=today();state.free=(state.free||0)+ADV_BONUS;bonus=true}
  save();advBusy=true;
  const cell=sheet.querySelector(`[data-adv="${d}"]`),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(cell&&!RM){cell.classList.add('opening');try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}
  setTimeout(()=>{advBusy=false;sheet.innerHTML='<div class="grab"></div>'+vAdvent();render();advWin(d,p,bonus)},cell&&!RM?850:0)}
function advWin(d,p,bonus){const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el=document.createElement('div');el.className='advwin'+(p.free?' free':'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
  el.innerHTML=`<div class="rays"></div><div class="k">Calendario de Adviento · Día ${d}</div>
  <div class="big3">${p.free?'<div class="bigcap"></div>':'<div class="bigcoin">€</div>'}</div>
  <h2>¡Enhorabuena!</h2>
  <p>${p.free?'Has recibido <b>una tirada gratis</b><br>para la máquina de pegatinas':`Has recibido <b>${p.coins} monedas</b>`}</p>
  ${bonus?`<p class="bonus">¡Calendario completo! Además ganas <b>${ADV_BONUS} tiradas gratis</b></p>`:''}
  <button data-wok>¡Genial!</button>`;
  document.body.appendChild(el);const btn=el.querySelector('[data-wok]');setTimeout(()=>btn.focus(),50);
  let alive=true;const done=()=>{if(!alive)return;alive=false;el.style.transition='opacity .25s';el.style.opacity='0';setTimeout(()=>el.remove(),260)};
  btn.addEventListener('click',done);el.addEventListener('keydown',e=>{if(e.key==='Escape')done()});
  if(RM)return;
  const burst=(n,delay)=>setTimeout(()=>{if(!alive)return;for(let i=0;i<n;i++){
    const c=document.createElement('div');
    if(p.free){c.className='sf';c.innerHTML=SNOW}else{c.className='cn';c.textContent='€'}
    el.appendChild(c);
    const a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.25,v=260+Math.random()*320,vx=Math.cos(a)*v,vy=Math.sin(a)*v,g=900,T=1.5+Math.random()*.7,rot=(Math.random()-.5)*1080,sc=.6+Math.random()*.7;
    const kf=[];for(let k=0;k<=12;k++){const t=T*k/12;kf.push({transform:`translate(${vx*t}px,${vy*t+.5*g*t*t}px) rotate(${rot*k/12}deg) scale(${sc}) rotateY(${k*60}deg)`,opacity:k>9?1-(k-9)/3:1})}
    c.animate(kf,{duration:T*1000,easing:'linear',fill:'forwards'}).onfinish=()=>c.remove()}},delay);
  burst(26,250);burst(16,650);burst(12,1100)}
const dupes=()=>Object.values(state.stk).reduce((a,n)=>a+Math.max(0,n-1),0);
function pickStk(){const W=colW(mach),C=COLS[mach]||{};state.pity=state.pity||{};
  let r=Math.random()*100,acc=0,rar='c';for(const k of['l','e','r','c']){acc+=W[k];if(r<acc){rar=k;break}}
  const isReal=x=>x.img&&!x.img.startsWith('data:'),real=state.dev?STK.filter(x=>x.col===mach&&isReal(x)):[],base=real.length?real:STK.filter(x=>x.col===mach);
  /* protección: si aún no tienes la legendaria, sale seguro como mucho en la tirada número pityL */
  const legs=base.filter(x=>x.r==='l'),needL=legs.length&&legs.some(x=>!state.stk[x.id]);
  if(C.pityL&&needL&&(state.pity[mach]||0)>=C.pityL-1)rar='l';
  state.pity[mach]=rar==='l'?0:(state.pity[mach]||0)+1;
  let pool=base.filter(x=>x.r===rar);if(!pool.length)pool=base;
  /* en temporada, la mitad de las veces sale una que te falta de esa rareza */
  const miss=pool.filter(x=>!state.stk[x.id]);if(C.newBias&&miss.length&&Math.random()<C.newBias)pool=miss;
  return pool[Math.floor(Math.random()*pool.length)]}
const SD={blob:'M50 7c24 0 42 15 42 40S74 93 50 93 8 76 8 49 26 7 50 7z',rsq:'M32 8h36a24 24 0 0 1 24 24v36a24 24 0 0 1-24 24H32a24 24 0 0 1-24-24V32a24 24 0 0 1 24-24z',heart:'M50 90C18 68 6 52 6 34a21 21 0 0 1 44-10 21 21 0 0 1 44 10c0 18-12 34-44 56z',star:starPath};
function drawStk(x,size){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),k=size/112;
  const im=x.img&&IMGS[x.img];if(im&&im.complete&&im.naturalWidth){g.drawImage(im,0,0,size,size);try{const d=g.getImageData(0,0,size,size),a=d.data;for(let k=3;k<a.length;k+=4)if(a[k]<110)a[k]=0;else if(a[k]<200)a[k]=Math.round((a[k]-110)/90*255);g.putImageData(d,0,0)}catch(e){}return c}g.scale(k,k);g.translate(6,6);
  let sp;if(x.sh==='circle'){sp=new Path2D();sp.arc(50,50,44,0,Math.PI*2)}else sp=new Path2D(SD[x.sh]);
  g.lineJoin='round';g.lineCap='round';g.fillStyle='#fff';g.strokeStyle='#fff';g.lineWidth=12;g.stroke(sp);g.fill(sp);
  let fill=x.c;if(x.c.startsWith('url')){const gr=g.createLinearGradient(0,0,100,100);(x.c.includes('rl')?[[0,'#ff9ad5'],[.5,'#9b7bff'],[1,'#38d6ff']]:[[0,'#fff3a6'],[1,'#d08f00']]).forEach(([o,cc])=>gr.addColorStop(o,cc));fill=gr}
  g.fillStyle=fill;g.fill(sp);
  g.save();g.translate(38,30);g.rotate(-25*Math.PI/180);g.beginPath();g.ellipse(0,0,16,8,0,0,Math.PI*2);g.fillStyle='rgba(255,255,255,.3)';g.fill();g.restore();
  g.save();g.translate(29,30);g.scale(1.75,1.75);g.strokeStyle='#fff';g.lineWidth=2.4;const ic_=I[x.i]||I.star;
  for(const m of ic_.matchAll(/<path d="([^"]+)"/g))g.stroke(new Path2D(m[1]));
  for(const m of ic_.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)){g.beginPath();g.arc(+m[1],+m[2],+m[3],0,Math.PI*2);g.stroke()}
  g.restore();return c}
const R3={};
function starGeo(){if(R3.sg)return R3.sg;const T=THREE,sh=new T.Shape();for(let k=0;k<10;k++){const r=k%2?.42:1,a=Math.PI/2+k*Math.PI/5;k?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();return R3.sg=new T.ShapeGeometry(sh)}
function fxMat(tex,mode,kk=1){return new THREE.ShaderMaterial({uniforms:{kk:{value:kk},map:{value:tex},t:{value:0},rot:{value:0},mode:{value:mode}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D map;uniform float t;uniform float rot;uniform float mode;uniform float kk;varying vec2 vUv;vec3 hsv(float h){vec3 k=abs(fract(h+vec3(0.,2./3.,1./3.))*6.-3.)-1.;return clamp(k,0.,1.);}void main(){float a=texture2D(map,vUv).a;if(a<.05)discard;float d=vUv.x*.8+vUv.y*.6;float p=fract(t*.3+rot*.12)*2.8-.6;float band=smoothstep(.1,0.,abs(d-p));vec3 col=vec3(1.)*band*.8;if(mode>1.5){col+=hsv(fract(d*1.4+t*.1+rot*.3))*(mode>2.5?.3:.42);}if(mode>2.5){vec2 gc=floor(vUv*150.);float h=fract(sin(dot(gc,vec2(12.9898,78.233)))*43758.5453);float tw=pow(max(0.,sin(t*2.6+h*50.+rot*5.)),10.);col+=vec3(1.,.93,.72)*step(.86,h)*tw*1.3;}else{col+=vec3(.07)+vec3(1.)*smoothstep(.5,0.,length(vUv-vec2(.3,.75)))*.12;}gl_FragColor=vec4(col*a*kk,1.);}'})}
function dotTex(){if(R3.dt)return R3.dt;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return R3.dt=new THREE.CanvasTexture(c)}
/* caja de regalo 3D: se usa en lugar de la cápsula y se abre igual (tapa arriba, caja abajo) */
function giftMesh(top,bot,mBox,mRib){const T=THREE,rb=(w,h,d,r)=>{const b=r*.5,x=w/2-b,y=h/2-b,q=Math.max(.01,r-b),S=new T.Shape();S.moveTo(-x+q,-y);S.lineTo(x-q,-y);S.quadraticCurveTo(x,-y,x,-y+q);S.lineTo(x,y-q);S.quadraticCurveTo(x,y,x-q,y);S.lineTo(-x+q,y);S.quadraticCurveTo(-x,y,-x,y-q);S.lineTo(-x,-y+q);S.quadraticCurveTo(-x,-y,-x+q,-y);
    const g=new T.ExtrudeGeometry(S,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:5,curveSegments:8});g.translate(0,0,-(d-2*b)/2);return g};
  const add=(G,g,m,y)=>{const o=new T.Mesh(g,m);o.position.y=y;G.add(o);return o};
  add(bot,rb(2,1.5,2,.16),mBox,-.6);add(bot,rb(.42,1.52,2.05,.05),mRib,-.6);add(bot,rb(2.05,1.52,.42,.05),mRib,-.6);
  add(top,rb(2.24,.5,2.24,.16),mBox,.32);add(top,rb(.44,.53,2.29,.05),mRib,.32);add(top,rb(2.29,.53,.44,.05),mRib,.32);
  for(const k of[-1,1]){const l=add(top,new T.TorusGeometry(.36,.13,16,40),mRib,.9);l.position.x=k*.42;l.rotation.z=k*.45;l.scale.set(1.25,.8,1.5);
    const t=add(top,rb(.24,.62,.09,.04),mRib,.68);t.position.set(k*.34,.66,.3);t.rotation.set(-.9,0,k*.6)}
  add(top,new T.SphereGeometry(.23,24,18),mRib,.74)}
function openFull(x,col,isNew,B,N){const T=THREE;if(x.r==='c')col=['#ff8fb5','#5ac8fa','#30d158','#ff9f0a','#ffd60a'][Math.floor(Math.random()*5)];
  const ov=document.createElement('div');ov.className='open3 o3-'+x.col+(B&&B.i?' o3-nx':'');ov.setAttribute('role','dialog');ov.setAttribute('aria-label',N?'Regalo de Navidad de Nerito':'Abre tu cápsula');ov.tabIndex=0;
  ov.innerHTML=`<div class="o3c"></div>${N?N.head:''}<div class="o3hint"><b>Toca la pantalla para abrirl${N?'o':'a'}</b><span class="dots"><i></i><i></i><i></i></span></div>
  <div class="o3res">${N?N.res:`<h3>${x.n}</h3><span class="rare" style="background:${RARS[x.r].col}">${RARS[x.r].n}</span><p>${isNew?'¡Nueva para tu álbum!':`Repetida · ahora tienes ×${B?B.L[B.i].cnt:state.stk[x.id]}`}</p>`}
  <div class="o3b">${N?N.btns:!B?`<button data-o3="again">${dailyOk()||state.free?'Otra gratis':`Otra · ${COST}`}</button><button data-o3="album">Ver álbum</button><button data-o3="close">Cerrar</button>`
  :''}</div>${B?`<p class="o3tap">${B.i<B.n-1?'Toca para abrir la siguiente':'Toca para ver las '+B.n}</p>`:''}</div>${B?`<div class="o3cnt">${B.i+1} de ${B.n}</div>`:''}`;
  document.body.append(ov);ov.focus();
  if(!R3.r){R3.r=new T.WebGLRenderer({antialias:true,alpha:true});R3.r.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.r.outputEncoding=T.sRGBEncoding}
  const r=R3.r,host=ov.querySelector('.o3c');host.append(r.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,60);cam.position.set(0,.2,8);
  const fit=()=>{const W=innerWidth,H=innerHeight;r.setSize(W,H,false);cam.aspect=W/H;cam.position.z=W<H?Math.max(8,8*(H/W)*.62):8;cam.updateProjectionMatrix()};fit();addEventListener('resize',fit);
  sc.add(new T.HemisphereLight(0xffffff,0xb0b8c8,.9));const dl=new T.DirectionalLight(0xffffff,1.05);dl.position.set(2,4,5);sc.add(dl);
  const hemi=new T.SphereGeometry(1.25,56,28,0,Math.PI*2,0,Math.PI/2),mTop=new T.MeshStandardMaterial({color:col,roughness:.2,metalness:.05,transparent:true,emissive:new T.Color(col),emissiveIntensity:0}),mBot=new T.MeshStandardMaterial({color:0xffffff,roughness:.25,transparent:true});
  const top=new T.Group(),bot=new T.Group();if(N){mTop.color.convertSRGBToLinear();mTop.emissive.convertSRGBToLinear();mBot.color.set('#ffbf1f').convertSRGBToLinear();giftMesh(top,bot,mTop,mBot);top.scale.setScalar(.8);bot.scale.setScalar(.8)}else{const tm=new T.Mesh(hemi,mTop),bm=new T.Mesh(hemi,mBot);bm.rotation.x=Math.PI;top.add(tm);bot.add(bm);
  const band=new T.Mesh(new T.TorusGeometry(1.25,.07,12,64),mBot);band.rotation.x=Math.PI/2;bot.add(band)}
  const cap=new T.Group();cap.add(top,bot);cap.rotation.x=.3;cap.scale.setScalar(.001);sc.add(cap);
  const stk=new T.Group();let fxm=null;const dust=[];if(N)N.prize(stk);else{
  const scv=drawStk(x,512),tex=new T.CanvasTexture(scv);tex.encoding=T.sRGBEncoding;tex.anisotropy=4;
  const shc=document.createElement('canvas');shc.width=shc.height=512;{const g=shc.getContext('2d');g.filter='blur(18px)';g.drawImage(scv,24,24,464,464);g.filter='none';g.globalCompositeOperation='source-in';g.fillStyle='#141a2d';g.fillRect(0,0,512,512)}
  const shTex=new T.CanvasTexture(shc);
  const pg=new T.PlaneGeometry(2.5,2.5);stk.add(new T.Mesh(pg,new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.05,roughness:.35,side:T.FrontSide})));
  const bk=new T.Mesh(pg,new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.05,color:0xdde3ea,roughness:.6,side:T.BackSide}));bk.position.z=-.04;stk.add(bk);const shm=new T.Mesh(pg,new T.MeshBasicMaterial({map:shTex,transparent:true,opacity:.2,depthWrite:false,side:T.FrontSide}));shm.position.set(.05,-.12,-.08);shm.scale.setScalar(1.06);shm.renderOrder=-1;stk.add(shm);if(x.r!=='c'){fxm=fxMat(tex,{r:1,e:2,l:3}[x.r],x.img?.55:1);const om=new T.Mesh(pg,fxm);om.position.z=.012;stk.add(om)}}
  if(x.r==='l')['#ffe680','#ffffff','#ffb8e6'].forEach((c,gi)=>{const n=40,pos=new Float32Array(n*3),seed=[];for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,rr=1+Math.random()*1.4;seed.push([a,rr,Math.random()*4-2,.2+Math.random()*.5]);pos.set([Math.cos(a)*rr,seed[k][2],Math.sin(a)*rr*.5],k*3)}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));const pm=new T.PointsMaterial({size:.16,map:dotTex(),color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0});const pts=new T.Points(geo,pm);pts.position.y=.5;sc.add(pts);dust.push({pts,seed,pos,gi})});stk.scale.setScalar(.001);stk.position.y=.5;sc.add(stk);
  const sg=starGeo(),scol=['#ffd60a','#ffffff','#fff3a6',col,'#ff8fb5','#5ac8fa'],stars=[],twk=[];
  for(let k=0;k<70;k++){const m=new T.Mesh(sg,new T.MeshBasicMaterial({color:scol[k%scol.length],transparent:true,side:T.DoubleSide}));const a=Math.random()*Math.PI*2,e=Math.random()*Math.PI-Math.PI/2,sp=3+Math.random()*5;
    m.userData={v:new T.Vector3(Math.cos(a)*Math.cos(e)*sp,Math.sin(e)*sp+2,Math.sin(a)*Math.cos(e)*sp*.6),w:(Math.random()-.5)*10,life:1.4+Math.random()*1};m.scale.setScalar(.12+Math.random()*.16);m.visible=false;sc.add(m);stars.push(m)}
  for(let k=0;k<10;k++){const m=new T.Mesh(sg,new T.MeshBasicMaterial({color:k%2?'#ffffff':'#ffd60a',transparent:true,side:T.DoubleSide}));const a=k/10*Math.PI*2;m.position.set(Math.cos(a)*2.3,.5+Math.sin(a)*2,-.4);m.userData.ph=Math.random()*6;m.visible=false;sc.add(m);twk.push(m)}
  let taps=0,opened=0,shakeT=-9,shakeA=0,dragV=0,dx=null,closed=false;const st=performance.now();let last=st;const dots=[...ov.querySelectorAll('.dots i')];
  const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
  const tap=()=>{if(opened||closed)return;const now=(performance.now()-st)/1000;if(now<.5)return;taps++;dots.forEach((d,j)=>d.classList.toggle('on',j<taps));
    if(taps<3){shakeT=now;shakeA=.18*taps;mTop.emissiveIntensity=.18*taps;buzz(taps===1?25:45)}else{opened=now;buzz([30,40,80]);ov.classList.add('opened');if(N)N.open()}};
  let tx0=null;ov.addEventListener('pointerdown',e=>{if(!B&&e.target.closest('.o3res,.xm3-later'))return;if(opened){dx=e.clientX;tx0=e.clientX;return}tap()});
  const nextB=()=>{if(closed)return;done();B.i<B.n-1?open10(B.L,B.i+1):s10Sheet(B.L)};
  ov.addEventListener('pointermove',e=>{if(dx!==null){dragV+=(e.clientX-dx)*.01;dx=e.clientX}});
  ov.addEventListener('pointerup',e=>{dx=null;if(B&&opened&&tx0!==null&&Math.abs(e.clientX-tx0)<12&&(performance.now()-st)/1000-opened>1)nextB();tx0=null});
  const done=()=>{if(closed)return;closed=true;removeEventListener('resize',fit);ov.remove()};
  ov.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!opened)tap();else if(B&&(performance.now()-st)/1000-opened>1)nextB()}else if(e.key==='Escape'&&(opened||N)){done();if(B)s10Sheet(B.L)}});
  ov.addEventListener('click',e=>{const b=e.target.closest('[data-o3]');if(!b)return;const k=b.dataset.o3;done();
    if(k==='again')setTimeout(spin,200);else if(k==='next')open10(B.L,B.i+1);else if(k==='sum')s10Sheet(B.L);else if(k==='wear')xmWear();else if(k==='album'){tab='game';sub='stk';render();openBook(pageOf(x),x.col)}});
  const ease=k=>1-(1-k)**3,back_=k=>{const c1=1.70158,c3=c1+1;return 1+c3*(k-1)**3+c1*(k-1)**2};
  const loop=now=>{if(closed||!document.body.contains(r.domElement))return;const e=(now-st)/1000,dt=Math.min((now-last)/1000,.05);last=now;
    if(!opened){cap.scale.setScalar(Math.max(.001,back_(Math.min(e/.5,1))));cap.rotation.y+=dt*.8;cap.position.y=Math.sin(e*2)*.08;
      const se=e-shakeT,amp=se<.6?shakeA*(1-se/.6):0;cap.rotation.z=Math.sin(se*45)*amp;cap.position.x=Math.sin(se*60)*amp*.25;
      const sq=se<.25?1-Math.sin(se/.25*Math.PI)*.08*taps:1;cap.scale.y=cap.scale.x*sq}
    else{const oe=e-opened,k=Math.min(oe/.6,1);
      top.position.set(-1.6*ease(k),3*ease(k),.5*ease(k));top.rotation.z=1.8*ease(k);bot.position.set(1.4*ease(k),-3.2*ease(k),0);bot.rotation.z=-1.3*ease(k);mTop.opacity=mBot.opacity=1-k;
      if(oe<.05)stars.forEach(m=>{m.visible=true;m.position.set(0,0,0);m.material.opacity=1});
      for(const m of stars){if(!m.visible)continue;m.userData.v.multiplyScalar(1-1.6*dt);m.userData.v.y-=1.5*dt;m.position.addScaledVector(m.userData.v,dt);m.rotation.z+=m.userData.w*dt;const l=1-oe/m.userData.life;m.material.opacity=Math.max(0,l);if(l<=0)m.visible=false}
      const s=Math.min(Math.max((oe-.1)/.8,0),1);stk.scale.setScalar(Math.max(.001,back_(s)));
      if(s<1)stk.rotation.y=(1-ease(s))*Math.PI*4;else{dragV*=.93;stk.rotation.y+=dragV*.12;if(Math.abs(dragV)<.01)stk.rotation.y+=(Math.sin(e*1.2)*.35-stk.rotation.y)*.03}
      stk.position.y=(N?1.35:.5)+Math.sin(e*2)*.08;stk.rotation.x=Math.sin(e*1.6)*.07;
      if(fxm){fxm.uniforms.t.value=e;fxm.uniforms.rot.value=stk.rotation.y}
      for(const D of dust){D.pts.material.opacity=.45*Math.min(1,Math.max(0,(oe-.5)*2))*(.6+.4*Math.sin(e*5+D.gi*2));D.pts.material.size=.2+.14*(.5+.5*Math.sin(e*3+D.gi*2.1));D.seed.forEach((q,k)=>{q[0]+=dt*q[3];q[2]+=dt*.35;if(q[2]>2.2)q[2]=-2;D.pos[k*3]=Math.cos(q[0])*q[1];D.pos[k*3+1]=q[2];D.pos[k*3+2]=Math.sin(q[0])*q[1]*.5});D.pts.geometry.attributes.position.needsUpdate=true}
      if(oe>.7)twk.forEach(m=>{m.visible=true;const p=.5+.5*Math.sin(e*4+m.userData.ph);m.scale.setScalar(.06+.14*p);m.material.opacity=.4+.6*p;m.rotation.z+=dt})}
    r.render(sc,cam);requestAnimationFrame(loop)};
  requestAnimationFrame(loop)}
function machSvg(){let caps='';const cols=['#ff8fb5','#5ac8fa','#ffd60a','#30d158','#bf5af2','#ff9f0a','#ff375f','#0a84ff'];let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
  for(let k=0;k<16;k++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*48,x=100+r*Math.cos(a),y=96+Math.abs(r*Math.sin(a))*.6+(k%4)*5,c=cols[k%8];caps+=`<g transform="translate(${x.toFixed(1)} ${Math.min(y,128).toFixed(1)}) rotate(${(rnd()*90-45).toFixed(0)})"><path d="M-11 0a11 11 0 0 1 22 0z" fill="${c}"/><path d="M-11 0a11 11 0 0 0 22 0z" fill="#fff"/></g>`}
  return `<svg class="mach" id="mach" viewBox="0 0 200 270" role="img" aria-label="Máquina de cápsulas">
  <g class="body"><rect x="44" y="150" width="112" height="104" rx="20" fill="var(--blue)"/><rect x="44" y="150" width="112" height="16" rx="8" fill="var(--acc2)"/>
  <circle cx="100" cy="92" r="66" fill="var(--glass2)" stroke="var(--acc2)" stroke-width="6"/><g class="caps">${caps}</g>
  <ellipse cx="78" cy="64" rx="22" ry="12" fill="#fff" opacity=".45" transform="rotate(-30 78 64)"/>
  <rect x="66" y="22" width="68" height="10" rx="5" fill="var(--acc2)"/>
  <g class="kn"><circle cx="86" cy="200" r="20" fill="#fff"/><rect x="70" y="196" width="32" height="8" rx="4" fill="var(--blue)"/><circle cx="86" cy="200" r="5" fill="var(--acc2)"/></g>
  <rect x="116" y="212" width="30" height="26" rx="8" fill="rgba(0,0,0,.25)"/>
  <g class="cap"><g transform="translate(131 228)"><path d="M-10 0a10 10 0 0 1 20 0z" fill="#ffd60a"/><path d="M-10 0a10 10 0 0 0 20 0z" fill="#fff"/></g></g>
  <text x="100" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="-apple-system,system-ui,sans-serif">${COST} MONEDAS</text></g></svg>`}
const nextM=m=>{const [y,mm]=m.split('-').map(Number);return ds(new Date(y,mm,1)).slice(0,7)};
/* ---------- resumen del mes: datos ---------- */
function wrapData(m){const TX=state.tx,demo=false;
  const [y,mm]=m.split('-').map(Number),n=new Date(y,mm,0).getDate(),tx=TX.filter(t=>t.d.slice(0,7)===m),pm=ds(new Date(y,mm-2,1)).slice(0,7),ptx=TX.filter(t=>t.d.slice(0,7)===pm);
  const sum=L=>L.reduce((s,t)=>{t.t==='in'?s.i+=t.a:s.o+=t.a;return s},{i:0,o:0}),{i,o}=sum(tx),P=sum(ptx),bal=i-o,rate=i>0?Math.round(bal/i*100):0;
  const byC={},D=Array(n).fill(0),DV=Array(n).fill(0);for(const t of tx)if(t.t==='out'){byC[t.c]=(byC[t.c]||0)+t.a;D[+t.d.slice(8)-1]+=t.a;if(!t.rec)DV[+t.d.slice(8)-1]+=t.a}
  const cats=Object.entries(byC).sort((a,b)=>b[1]-a[1]),top=cats[0],big=tx.filter(t=>t.t==='out'&&!t.rec).sort((a,b)=>b.a-a.a)[0];
  const mx=Math.max(...DV),bdI=DV.indexOf(mx),bd=mx>0?[`${m}-${String(bdI+1).padStart(2,'0')}`,mx]:null,zero=D.filter(v=>v===0).length;
  const pins=demo?[]:PINS.filter(p=>(state.pins[p.id]||'').slice(0,7)===m),achs=demo?ACH.slice(0,2):ACH.filter(a=>(state.ach[a.id]||'').slice(0,7)===m);
  const days=demo?22:state.act.filter(d=>d.slice(0,7)===m).length,give=demo?120:(state.contrib||[]).filter(c=>c.d.slice(0,7)===m).reduce((s,c)=>s+c.a,0);
  const pers=rate>=30?['Ardilla previsora','Guardas para el invierno y aún te sobra.','🐿️']:rate>=10?['Equilibrista','Disfrutas y ahorras a la vez.','🤹']:rate>=0?['Superviviente','Llegaste a fin de mes. El siguiente, a por más.','🧗']:['Espíritu libre','Este mes tocó gastar. El próximo, revancha.','🎈'];
  return{m,name:MES[mm-1],pname:MES[(mm+10)%12],y,n,tx,i,o,bal,rate,cats,top,big,bd,zero,D:DV,po:P.o,pi:P.i,pn:ptx.length,pins,achs,days,give,pers,demo,first:new Date(y,mm-1,1).getDay()}}
function wrapFirst(m){const first=!state.wrapSeen[m];if(first){state.wrapSeen[m]=today();state.coins+=50;checkAll();save()}return first}
const cntUp=(root)=>root.querySelectorAll('[data-cu]').forEach(el=>{const v=+el.dataset.cu,sgn=el.dataset.sg,st=performance.now(),dur=900;const fr=now=>{const k=Math.min(1,(now-st)/dur),e=1-(1-k)**3,x=v*e;el.textContent=sgn?sg0(x):el.dataset.pc?Math.round(x)+' %':el.dataset.n?Math.round(x):f0(x);if(k<1)requestAnimationFrame(fr)};requestAnimationFrame(fr)});

/* ---------- resumen del mes: historias ---------- */
function openWrapA(m){const w=wrapData(m),first=wrapFirst(m),pos=w.bal>=0;
  const S=[];
  S.push({bg:'linear-gradient(160deg,#5e5ce6,#0a84ff)',h:`<div class="wa-k">Resumen de ${w.name} ${w.y}</div><h2 class="wa-t">Tu ${w.name}<br>en Hucha</h2><img class="wa-nero" src="nerito.webp" alt="" width="180" height="180"><div class="wa-chips"><span><b data-cu="${w.tx.length}" data-n="1">0</b> movimientos</span><span><b>${w.days}</b> días anotando</span></div>`});
  S.push({bg:pos?'linear-gradient(160deg,#0f9d58,#30d158)':'linear-gradient(160deg,#ff375f,#ff7a45)',h:`<div class="wa-k">${pos?'Este mes te quedaron':'Este mes gastaste de más'}</div><div class="wa-big" data-cu="${Math.abs(w.bal)}">0 €</div>
    <div class="wa-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,.25)"/><circle class="wa-arc" cx="60" cy="60" r="50" style="--p:${Math.max(0,Math.min(100,w.rate))}"/></svg><div><b data-cu="${Math.max(0,w.rate)}" data-pc="1">0 %</b><small>ahorrado</small></div></div>
    <div class="wa-two"><div><small>Entró</small><b>${f0(w.i)}</b></div><div><small>Salió</small><b>${f0(w.o)}</b></div></div>`});
  if(w.cats.length)S.push({bg:'linear-gradient(160deg,#ff375f,#ff9f0a)',h:`<div class="wa-k">¿A dónde fue tu dinero?</div><h2 class="wa-t sm">${esc(cat(w.top[0]).n)} se llevó el ${Math.round(w.top[1]/Math.max(w.o,1)*100)} %</h2>
    <div class="wa-bars">${w.cats.slice(0,5).map(([k,v],j)=>`<div style="--d:${j*.12}s"><span class="wa-ci">${catIc(k)}</span><span class="wa-bn"><span><b>${esc(cat(k).n)}</b><span>${f0(v)}</span></span><span class="wa-tr"><i style="--w:${(v/w.cats[0][1]*100).toFixed(1)}%"></i></span></span></div>`).join('')}</div>`});
  { const mx=Math.max(1,...w.D),off=(w.first+6)%7;
    S.push({bg:'linear-gradient(160deg,#0a84ff,#5ac8fa)',h:`<div class="wa-k">Tu mes, día a día</div>
    <div class="wa-cal">${['L','M','X','J','V','S','D'].map(d=>`<em>${d}</em>`).join('')}${'<i class="e"></i>'.repeat(off)}${w.D.map((v,j)=>`<i style="--a:${v?(.25+.75*v/mx).toFixed(2):0};--d:${(j*.02).toFixed(2)}s" class="${v?'':'z'}" title="${j+1}: ${f0(v)}">${j+1}</i>`).join('')}</div>
    <div class="wa-facts"><div><b>${w.zero}</b> ${w.zero===1?'día':'días'} sin gastar nada 🎉</div>${w.bd?`<div>Tu día más gastón: <b>${DIA[pd(w.bd[0]).getDay()]} ${pd(w.bd[0]).getDate()}</b> · ${f0(w.bd[1])}</div>`:''}${w.big?`<div>Mayor gasto: <b>${esc(w.big.n||cat(w.big.c).n)}</b> · ${f0(w.big.a)}</div>`:''}</div>`})}
  if(w.po>0){const less=w.o<=w.po,mx=Math.max(w.o,w.po);
    S.push({bg:'linear-gradient(160deg,#bf5af2,#5e5ce6)',h:`<div class="wa-k">Frente a ${w.pname}</div><h2 class="wa-t sm">${less?'Gastaste':'Gastaste'} <span data-cu="${Math.abs(w.o-w.po)}">0 €</span> ${less?'menos':'más'}</h2>
    <div class="wa-vs"><div><i style="--h:${(w.po/mx*100).toFixed(1)}%"></i><b>${f0(w.po)}</b><small>${w.pname}</small></div><div class="on"><i style="--h:${(w.o/mx*100).toFixed(1)}%"></i><b>${f0(w.o)}</b><small>${w.name}</small></div></div>
    <p class="wa-p">${less?'¡Bien! Vas en la buena dirección.':'Pasa a veces. Mira qué categoría creció y ponle un presupuesto.'}</p>`})}
  S.push({bg:'linear-gradient(160deg,#ff9f0a,#ff6b00)',h:`<div class="wa-k">Tus logros del mes</div>${w.give>0?`<h2 class="wa-t sm">Aportaste <span data-cu="${w.give}">0 €</span> a tus huchas</h2>`:`<h2 class="wa-t sm">${w.pins.length+w.achs.length?'Esto es lo que ganaste':'Este mes no cayó ningún trofeo'}</h2>`}
    <div class="wa-tro">${[...w.pins.map(p=>`<div>${pinSvg(p,1,44)}<span><b>${esc(p.n)}</b><small>Pin ${RAR[p.r].n.toLowerCase()}</small></span></div>`),...w.achs.map(a=>`<div><span class="wa-md">${ic(a.i)}</span><span><b>${esc(a.n)}</b><small>+${a.x} XP</small></span></div>`)].slice(0,5).join('')||'<p class="wa-p">El próximo mes seguro que cae alguno.</p>'}</div>`});
  S.push({bg:'linear-gradient(160deg,#1c1c3a,#5e5ce6)',last:1,h:`<div class="wa-k">Este mes has sido</div><div class="wa-emo">${w.pers[2]}</div><h2 class="wa-t">${w.pers[0]}</h2><p class="wa-p">${w.pers[1]}</p>
    <div class="wa-rec"><div><small>Ahorrado</small><b>${sg0(w.bal)}</b></div><div><small>Gastos</small><b>${f0(w.o)}</b></div><div><small>Días sin gastar</small><b>${w.zero}</b></div><div><small>Movimientos</small><b>${w.tx.length}</b></div></div>
    ${first?'<p class="wa-coin">+50 monedas por ver tu resumen</p>':''}<button class="wa-btn" data-wa="close">Cerrar</button>`});
  storyPlay(S,'Resumen de '+w.name)}
/* reproductor de historias a pantalla completa (resumen del mes y Tu año) */
function storyPlay(S,label){
  const el=document.createElement('div');el.className='wa';el.setAttribute('role','dialog');el.setAttribute('aria-label',label);
  el.innerHTML=`<div class="wa-bg"></div><div class="wa-top"><div class="wa-pr">${S.map(()=>'<i><span></span></i>').join('')}</div><div class="wa-hd"><span>${esc(label)}</span><button data-wa="close" aria-label="Cerrar">${ic('close')}</button></div></div><div class="wa-st"></div>`;
  document.body.append(el);const st=el.querySelector('.wa-st'),bg=el.querySelector('.wa-bg'),pr=[...el.querySelectorAll('.wa-pr span')];
  let k=-1,t0=0,paused=false,pauseAt=0,raf=0,closed=false;const DUR=6500;
  const show=j=>{if(j<0)j=0;if(j>=S.length)return close_();k=j;bg.style.background=S[j].bg;st.innerHTML=`<section class="wa-s">${S[j].h}</section>`;void st.offsetWidth;st.firstChild.classList.add('go');cntUp(st);if(S[j].on)S[j].on(st);pr.forEach((p,i)=>p.style.width=i<j?'100%':'0%');t0=performance.now();hap()};
  const tick=now=>{if(closed)return;if(!paused&&k>=0){const e=Math.min(1,(now-t0)/DUR);pr[k].style.width=(e*100)+'%';if(e>=1&&!S[k].last)show(k+1)}raf=requestAnimationFrame(tick)};
  const close_=()=>{if(closed)return;closed=true;cancelAnimationFrame(raf);el.classList.add('out');setTimeout(()=>{el.remove();render()},200);document.removeEventListener('keydown',kd)};
  const kd=e=>{if(e.key==='ArrowRight'||e.key===' ')show(k+1);else if(e.key==='ArrowLeft')show(k-1);else if(e.key==='Escape')close_()};document.addEventListener('keydown',kd);
  let hold=0,downX=0;el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;downX=e.clientX;hold=setTimeout(()=>{paused=true;pauseAt=performance.now();el.classList.add('paused')},220)});
  el.addEventListener('pointerup',e=>{if(e.target.closest('button'))return;clearTimeout(hold);if(paused){paused=false;t0+=performance.now()-pauseAt;el.classList.remove('paused');return}show(downX<innerWidth*.3?k-1:k+1)});
  el.addEventListener('click',e=>{const b=e.target.closest('[data-wa]');if(b)close_()});
  show(0);raf=requestAnimationFrame(tick)}

function openWrap(m){openWrapA(m)}
function pinSvg(p,on,sz){const sh=SHP[p.s];return `<svg class="pin ${on?'':'lk'}" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true"><g fill="url(#${on?RAR[p.r].g:'rx'})">${sh}</g><g transform="translate(50 50) scale(.8) translate(-50 -50)" fill="${on?p.c:'#b9bec6'}">${sh}</g><ellipse cx="50" cy="32" rx="24" ry="10" fill="#fff" opacity="${on?.22:.15}"/><g transform="translate(29 29) scale(1.75)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="${on?1:.8}">${on?I[p.i]:'<path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z"/>'}</g></svg>`}
function checkPins(silent){const c=ctx(),nw=[];for(const p of PINS)if(!state.pins[p.id]&&p.ok(c)){state.pins[p.id]=today();nw.push(p)}
  if(PINS.some(p=>!state.pins[p.id]&&p.ok(ctx()))){for(const p of PINS)if(!state.pins[p.id]&&p.ok(ctx())){state.pins[p.id]=today();nw.push(p)}}
  if(silent||!nw.length)return nw.length;
  if(nw.length>2)toast(`${pinSvg(nw[0],1,30)}<span>¡${nw.length} pines nuevos en tu vitrina!</span>`,'lv');
  else nw.forEach(p=>toast(`${pinSvg(p,1,30)}<span>Nuevo pin: ${p.n}</span>`,'lv'));return nw.length}
const fresh=()=>({v:1,rec:[],stk:{},wrapSeen:{},coins:0,spins:0,pins:{},feat:'',theme:{acc:'azul',mode:'auto'},upd:0,xp:0,tx:[],act:[],goals:[],contrib:[],ach:{},ch:{},xpDay:{},sample:false});
function norm(s){const b=fresh();s=Object.assign(b,s||{});for(const k of['tx','act','goals','contrib','rec','cats','frz'])if(!Array.isArray(s[k]))s[k]=[];for(const k of['ach','ch','xpDay','pins','stk','wrapSeen','seals','adv','budgets','budOnce','a11y','pity','catHide','catPin','catEdit','tips','mrew'])if(typeof s[k]!=='object'||!s[k])s[k]={};if(!s.theme||typeof s.theme!=='object')s.theme={acc:'azul',mode:'auto'};s.xp=+s.xp||0;s.coins=+s.coins||0;s.spins=+s.spins||0;s.free=+s.free||0;s.freeze=+s.freeze||0;return finNorm(s)}

function sample(){
  const s=fresh(),t=today(),now=new Date(),dm=now.getDate()-1,prevLen=new Date(now.getFullYear(),now.getMonth(),0).getDate();
  const add=(ago,ty,a,c,n)=>{const d=addD(t,-ago);s.tx.push({id:nid(),t:ty,a,c,n,d,ts:pd(d).getTime()+36e6+ago})};
  add(dm,'in',1850,'nomina','Nómina');add(dm,'out',650,'casa','Alquiler');
  add(dm+prevLen,'in',1850,'nomina','Nómina');add(dm+prevLen,'out',650,'casa','Alquiler');
  [[1,'out',42.85,'super','Mercadona'],[1,'out',3.2,'comida','Café y cruasán'],[2,'out',12.99,'subs','Spotify + iCloud'],[3,'out',28,'ocio','Cine con Laura'],
   [4,'out',64.3,'compras','Zapatillas rebajadas'],[5,'out',18.4,'comida','Menú del día'],[5,'in',120,'extra','Venta en Wallapop'],[6,'out',9.9,'salud','Farmacia'],
   [8,'out',55.2,'super','Compra semanal'],[10,'out',36,'transporte','Abono transporte'],[13,'out',22.5,'ocio','Concierto'],[15,'out',47.1,'super','Lidl'],
   [19,'out',38,'comida','Cena de cumpleaños'],[22,'out',49.99,'casa','Luz y gas'],[26,'out',31.4,'super','Compra'],[29,'out',15,'ocio','Pádel'],
   [31,'in',50,'regalo','Bizum de la abuela'],[34,'out',72,'compras','Regalo de Navidad'],[37,'out',26.7,'transporte','Gasolina']].forEach(r=>add(...r));
  s.act=[1,2,3,4,5,6,8,9,10,12,13,15,16,19,22,23,26,29,31,34,37].map(n=>addD(t,-n)).sort();
  const g1=nid(),g2=nid();
  s.goals=[{id:g1,n:'Viaje a Japón',t:2500,s:840},{id:g2,n:'Fondo de emergencia',t:3000,s:1920},{id:nid(),n:'Portátil nuevo',t:1200,s:310}];
  s.contrib=[{g:g1,a:20,d:addD(t,-1)}];
  const cm=t.slice(0,7);s.rec=[{id:nid(),t:'in',a:1850,c:'nomina',n:'Nómina',day:1,last:cm},{id:nid(),t:'out',a:650,c:'casa',n:'Alquiler',day:1,last:cm}];
  s.accts=[{id:'a_main',n:'Cuenta nómina',ty:'banco',ini:900},{id:'a_cash',n:'Cartera',ty:'efectivo',ini:40},{id:'a_card',n:'Tarjeta',ty:'tarjeta',ini:0}];
  for(const x of s.tx)x.ac=/Café|Menú|Pádel|Farmacia/.test(x.n)?'a_cash':'a_main';s.trf=[{id:nid(),ts:Date.now(),a:60,from:'a_main',to:'a_cash',d:addD(t,-6),n:'Sacar del cajero'}];
  {const d0=addD(t,-70),dl=nid();s.debts=[{id:dl,k:'owe',n:'Préstamo del coche',who:'Banco',a:6000,r:5.5,q:180,d:d0,ac:'a_main',p:[{id:nid(),d:addD(d0,30),a:180},{id:nid(),d:addD(d0,61),a:180}]},{id:nid(),k:'lent',n:'Entradas del concierto',who:'Marta',a:45,r:0,q:0,d:addD(t,-12),ac:'a_main',p:[]}];
   s.budgets={comida:150,super:260};s.budRoll={super:1};s.goals[0].dl=ds(new Date(now.getFullYear()+1,5,1));}
  s.coins=95;s.stk={s_pig:1,s_cart:2,s_heart:1};s.spins=4;
  s.xp=420;s.sample=true;
  state=s;checkAll(true);if(s.pins.p_s20)s.feat='p_s20';return s;
}

/* =====================================================================
   GESTIÓN FINANCIERA AVANZADA: cuentas, traspasos, recurrentes flexibles,
   deudas y préstamos, estadísticas, comparativas, previsión y exportación.
   Todo local (localStorage), sin servidor.
   ===================================================================== */
const ACT={banco:{n:'Banco',e:'🏦',c:'#0a84ff'},efectivo:{n:'Efectivo',e:'💶',c:'#30b55c'},tarjeta:{n:'Tarjeta',e:'💳',c:'#ff9f0a'},compartida:{n:'Compartida',e:'👥',c:'#bf5af2'},ahorro:{n:'Ahorro',e:'💰',c:'#ff375f'}};
const sg=v=>(v<-0.004?'−':'')+f(Math.abs(v)),sg0=v=>(v<-0.5?'−':'')+f0(Math.abs(v));
const dayIn=(m,day)=>{const [y,mm]=m.split('-').map(Number),dim=new Date(y,mm,0).getDate();return m+'-'+pad(Math.min(Math.max(1,day||1),dim))};
const shiftM=(m,k)=>{const [y,mm]=m.split('-').map(Number);return ds(new Date(y,mm-1+k,1)).slice(0,7)};
const mLbl=(m,short)=>{const s=MES[+m.slice(5)-1];return (short?s.slice(0,3):s)+(short?'':' '+m.slice(0,4))};
const dLbl=d=>{const x=pd(d);return `${x.getDate()} ${MES[x.getMonth()].slice(0,3)}${d.slice(0,4)!==today().slice(0,4)?' '+d.slice(0,4):''}`};
const r2=v=>Math.round(v*100)/100;

function finNorm(s){if(!s)return s;
  if(!Array.isArray(s.accts)||!s.accts.length)s.accts=[{id:'a_main',n:'Cuenta principal',ty:'banco',ini:0}];
  for(const k of['trf','debts'])if(!Array.isArray(s[k]))s[k]=[];
  if(typeof s.budRoll!=='object'||!s.budRoll)s.budRoll={};
  const ids=new Set(s.accts.map(a=>a.id)),d0=s.accts[0].id;
  for(const t of s.tx||[])if(!t.ac||!ids.has(t.ac))t.ac=d0;
  for(const r of s.rec||[]){if(!r.u){r.u='m';r.ev=1;r.day=r.day||1;r.nx=dayIn(r.last?nextM(r.last):today().slice(0,7),r.day)}if(!r.ac||!ids.has(r.ac))r.ac=d0}
  for(const x of s.debts){if(!Array.isArray(x.p))x.p=[];if(!x.ac||!ids.has(x.ac))x.ac=d0}
  return s}

/* ---------- cuentas ---------- */
const accts=(all)=>state.accts.filter(a=>all||!a.arch);
const acc=id=>state.accts.find(a=>a.id===id)||state.accts[0];
const acDef=()=>{const l=state.lastAc;return l&&state.accts.some(a=>a.id===l&&!a.arch)?l:(accts()[0]||state.accts[0]).id};
const acCol=a=>a.c||(ACT[a.ty]||ACT.banco).c;
const acIc=a=>`<span class="ci" style="background:${acCol(a)}"><span class="aci">${(ACT[a.ty]||ACT.banco).e}</span></span>`;
function acFlow(id,upto){let v=0;for(const t of state.tx)if(t.ac===id&&(!upto||t.d<=upto))v+=t.t==='in'?t.a:-t.a;
  for(const x of state.trf)if(!upto||x.d<=upto){if(x.to===id)v+=x.a;if(x.from===id)v-=x.a}return v}
const acBal=(id,upto)=>r2((+acc(id).ini||0)+acFlow(id,upto));
function totBal(upto){let v=0;for(const a of state.accts)v+=+a.ini||0;for(const t of state.tx)if(!upto||t.d<=upto)v+=t.t==='in'?t.a:-t.a;return r2(v)}
const multiAc=()=>accts().length>1;
const acTag=t=>multiAc()&&t.ac?` · ${esc(acc(t.ac).n)}`:'';
function acChips(sel,name='ac'){const L=accts();if(L.length<2)return `<input type="hidden" name="${name}" value="${esc(sel||L[0].id)}">`;
  return `<span class="flbl">Cuenta</span><div class="achips">${L.map(a=>`<label><input type="radio" name="${name}" value="${esc(a.id)}" ${a.id===sel?'checked':''}>${(ACT[a.ty]||ACT.banco).e} ${esc(a.n)}</label>`).join('')}</div>`}
const acSelect=(id,sel,all)=>`<select class="field" id="${id}">${accts(all).map(a=>`<option value="${esc(a.id)}" ${a.id===sel?'selected':''}>${(ACT[a.ty]||ACT.banco).e} ${esc(a.n)}</option>`).join('')}</select>`;

function acctCard(){const L=accts(),tot=L.reduce((s,a)=>s+acBal(a.id),0),solo=L.length===1&&!(+L[0].ini)&&!state.trf.length;
  return `<section class="g card" id="cuentas"><div class="h2"><h2>Tus cuentas</h2><button data-fa="acall">Ver</button></div>
  <div class="actot"><span class="lbl">Saldo total</span><b class="${tot<0?'num neg':''}">${sg(tot)}</b></div>
  ${L.map(a=>{const b=acBal(a.id);return `<button class="acrow" data-fa="acedit:${esc(a.id)}">${acIc(a)}<span><b>${esc(a.n)}</b><small>${(ACT[a.ty]||ACT.banco).n}</small></span><span class="num ${b<0?'neg':''}">${sg(b)}</span></button>`}).join('')}
  ${solo?`<p class="note" style="margin:4px 0 0">Pon el saldo que tienes hoy en tu cuenta para que el total cuadre, y añade efectivo, tarjeta o una cuenta compartida.</p>`:''}
  <div class="acbtns"><button data-fa="trf">Traspaso</button><button data-fa="acnew">Nueva cuenta</button></div></section>`}
function acctsSheet(){const L=state.accts;open(`<h3>Cuentas</h3><p class="note" style="margin-top:0">Bolsillos donde está tu dinero. Los traspasos entre cuentas no cuentan como gasto ni como ingreso.</p>
  <div class="g card slist" style="padding:2px 14px">${L.map(a=>{const b=acBal(a.id);return `<button class="acrow" data-fa="acedit:${esc(a.id)}">${acIc(a)}<span><b>${esc(a.n)}${a.arch?' · archivada':''}</b><small>${(ACT[a.ty]||ACT.banco).n} · ${state.tx.filter(t=>t.ac===a.id).length} movimientos</small></span><span class="num ${b<0?'neg':''}">${sg(b)}</span></button>`}).join('')}</div>
  <div class="actot" style="margin:8px 4px"><span class="lbl">Saldo total</span><b>${sg(totBal())}</b></div>
  <button class="btn" data-fa="acnew">Nueva cuenta</button><button class="btn ghost" data-fa="trf">Hacer un traspaso</button>
  ${state.trf.length?`<div class="lbl" style="margin:16px 4px 4px">Últimos traspasos</div><div class="g card" style="padding:4px 12px">${[...state.trf].sort((a,b)=>b.d.localeCompare(a.d)).slice(0,8).map(trRow).join('')}</div>`:''}
  <button class="btn ghost" data-act="close">Cerrar</button>`)}
function acctSheet(id){const a=id?state.accts.find(x=>x.id===id):null,ty=a?a.ty:'banco',bal=a?acBal(a.id):0,n=a?state.tx.filter(t=>t.ac===a.id).length:0;
  open(`<form id="acf"><h3>${a?'Editar cuenta':'Nueva cuenta'}</h3>
  <label class="flbl" for="ac-n">Nombre</label><input class="field" id="ac-n" maxlength="30" placeholder="Por ejemplo BBVA, Cartera o Piso con Laura" value="${a?esc(a.n):''}" ${a?'':'autofocus'}>
  <span class="flbl">Tipo</span><div class="achips">${Object.entries(ACT).map(([k,v])=>`<label><input type="radio" name="ty" value="${k}" ${k===ty?'checked':''}>${v.e} ${v.n}</label>`).join('')}</div>
  <label class="flbl" for="ac-b">${a?'Saldo de hoy':'Saldo que tienes hoy'}</label>
  <div class="amt" style="margin-top:0"><input id="ac-b" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="Saldo" value="${a?bal.toFixed(2).replace('.',','):''}"><span>€</span></div>
  <p class="note" style="margin:-6px 4px 8px">Si cambias el saldo, ajusto el saldo inicial para que cuadre. Tus movimientos no cambian. Puedes poner un número negativo para una tarjeta de crédito.</p>
  ${a&&state.accts.length>1?`<label class="tog"><input type="checkbox" id="ac-arch" ${a.arch?'checked':''}><span></span><div><b>Archivada</b><br><small class="lbl">No sale al añadir movimientos, pero cuenta en el total</small></div></label>`:''}
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${a?'Guardar':'Crear cuenta'}</button>
  ${a?`<button class="btn ghost" type="button" data-fa="acmov:${esc(a.id)}">Ver sus ${n} movimientos</button>`:''}
  ${a&&state.accts.length>1?`<button class="btn danger" type="button" data-fa="acdel:${esc(a.id)}">Borrar cuenta</button>`:'<button class="btn ghost" type="button" data-act="close">Cancelar</button>'}</form>`);
  $('#acf').addEventListener('submit',e=>{e.preventDefault();const nm=$('#ac-n').value.replace(/[<>]/g,'').trim().slice(0,30),t=new FormData(e.target).get('ty')||'banco',raw=$('#ac-b').value.trim(),neg=/^[-−]/.test(raw),v=(neg?-1:1)*numIn(raw.replace(/^[-−]/,'')||'0');
    if(!nm){$('#err').textContent='Ponle un nombre a la cuenta.';return}
    if(a){a.n=nm;a.ty=t;a.ini=r2(v-acFlow(a.id));const ar=$('#ac-arch');if(ar){if(ar.checked&&accts().filter(x=>x.id!==a.id).length<1){$('#err').textContent='Deja al menos una cuenta sin archivar.';return}a.arch=ar.checked||undefined}}
    else{const nid_='a_'+nid();state.accts.push({id:nid_,n:nm,ty:t,ini:r2(v)});}
    save();close();render();hap('success');snack(a?'Cuenta guardada':`Cuenta ${nm} creada`)})}
function delAcct(id){const a=state.accts.find(x=>x.id===id);if(!a||state.accts.length<2)return;const to=state.accts.find(x=>x.id!==id&&!x.arch)||state.accts.find(x=>x.id!==id);
  let n=0;for(const t of state.tx)if(t.ac===id){t.ac=to.id;n++}for(const r of state.rec)if(r.ac===id)r.ac=to.id;for(const x of state.debts)if(x.ac===id)x.ac=to.id;
  to.ini=r2((+to.ini||0)+(+a.ini||0));state.trf=state.trf.filter(x=>x.from!==id&&x.to!==id);state.accts=state.accts.filter(x=>x.id!==id);if(state.lastAc===id)delete state.lastAc;if(facc===id)facc='';
  save();close();render();snack(`Cuenta ${a.n} borrada${n?`. Sus ${n} movimientos pasan a ${to.n}`:''}`)}

/* ---------- traspasos ---------- */
const trRow=x=>`<button class="tx trrow" data-fa="trf:${esc(x.id)}" aria-label="Traspaso de ${f(x.a)} de ${esc(acc(x.from).n)} a ${esc(acc(x.to).n)}"><span class="ci">${ic('subs')}</span><span><b>${esc(x.n||'Traspaso')}</b><small>${esc(acc(x.from).n)} → ${esc(acc(x.to).n)} · ${dLbl(x.d)}</small></span><span class="num tr">${f(x.a)}</span></button>`;
function trfSheet(id){const x=id?state.trf.find(z=>z.id===id):null,L=accts(!!x);
  if(!x&&L.length<2){acctSheet();snack('Primero crea una segunda cuenta');return}
  const fr=x?x.from:acDef(),to=x?x.to:(L.find(a=>a.id!==fr)||L[0]).id;
  open(`<form id="trff"><h3>${x?'Editar traspaso':'Traspaso entre cuentas'}</h3>
  <div class="amt"><input id="tr-a" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="Importe" value="${x?String(x.a).replace('.',','):''}" ${x?'':'autofocus'}><span>€</span></div>
  <div class="rgrid"><div><label class="flbl" for="tr-f">Desde</label>${acSelect('tr-f',fr,!!x)}</div><div><label class="flbl" for="tr-t">Hacia</label>${acSelect('tr-t',to,!!x)}</div></div>
  <div class="rgrid"><div><label class="flbl" for="tr-d">Fecha</label><input class="field" id="tr-d" type="date" value="${x?x.d:today()}"></div><div><label class="flbl" for="tr-n">Concepto</label><input class="field" id="tr-n" maxlength="40" placeholder="Opcional" value="${x?esc(x.n||''):''}"></div></div>
  <p class="note" style="margin:0 4px 6px">No cuenta como gasto ni como ingreso: solo mueve dinero entre tus cuentas.</p>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${x?'Guardar':'Hacer traspaso'}</button>
  ${x?`<button class="btn danger" type="button" data-fa="trdel:${esc(x.id)}">Eliminar traspaso</button>`:'<button class="btn ghost" type="button" data-act="close">Cancelar</button>'}</form>`);
  $('#trff').addEventListener('submit',e=>{e.preventDefault();const a=numIn($('#tr-a').value),f_=$('#tr-f').value,t_=$('#tr-t').value,d=$('#tr-d').value||today(),n=$('#tr-n').value.replace(/[<>]/g,'').trim();
    if(!(a>0)){$('#err').textContent='Escribe un importe mayor que cero.';return}if(f_===t_){$('#err').textContent='Elige dos cuentas distintas.';return}
    if(x)Object.assign(x,{a,from:f_,to:t_,d,n});else state.trf.push({id:nid(),ts:Date.now(),a,from:f_,to:t_,d,n});
    save();close();render();hap('success');snack(x?'Traspaso guardado':`Traspaso de ${f(a)} hecho`)})}

/* ---------- recurrentes flexibles ---------- */
const FREQ=[['w1','Cada semana'],['w2','Cada 2 semanas'],['w4','Cada 4 semanas'],['m1','Cada mes'],['m2','Cada 2 meses'],['m3','Cada 3 meses'],['m6','Cada 6 meses'],['y1','Cada año']];
function recNext(r,d){const ev=Math.max(1,+r.ev||1);if(r.u==='w')return addD(d,7*ev);const k=(r.u==='y'?12:1)*ev;return dayIn(shiftM(d.slice(0,7),k),r.day||+d.slice(8))}
function freqTxt(r){const ev=+r.ev||1;if(r.u==='w')return ev===1?'Cada semana':`Cada ${ev} semanas`;if(r.u==='y'){const d=r.nx?pd(r.nx):null;return ev===1?`Cada año${d?`, el ${d.getDate()} de ${MES[d.getMonth()]}`:''}`:`Cada ${ev} años`}
  return (ev===1?'Cada mes':`Cada ${ev} meses`)+`, día ${r.day}`}
const recMonthly=r=>{const ev=+r.ev||1;return r.u==='w'?r.a*52/12/ev:r.u==='y'?r.a/12/ev:r.a/ev};
const recDone=r=>!r.nx||(r.end&&r.nx>r.end);
function recOcc(r,a,b){const out=[];if(r.off)return out;let d=r.nx,g=0;while(d&&d<=b&&(!r.end||d<=r.end)&&g++<500){if(d>=a)out.push(d);d=recNext(r,d)}return out}
function recFrom(id,rec,fq,end){const r={id,t:rec.t,a:rec.a,c:rec.c,n:rec.n||cat(rec.c).n,ac:rec.ac,u:fq[0],ev:+fq.slice(1)||1,day:pd(rec.d).getDate(),last:rec.d.slice(0,7)};if(end)r.end=end;r.nx=recNext(r,rec.d);return r}
function applyRec(){finNorm(state);let n=0;const t=today();
  for(const r of state.rec){if(r.off)continue;let g=0;
    while(r.nx&&r.nx<=t&&(!r.end||r.nx<=r.end)&&g++<400){const d=r.nx,x={id:nid(),ts:pd(d).getTime()+3e7,t:r.t,a:r.a,c:r.c,n:r.n,d,rec:r.id,ac:r.ac};
      if(r.dbt){const db=state.debts.find(z=>z.id===r.dbt);const due=db?debtCalc(db).due:0;if(due<=0.005){r.end=addD(d,-1);break}x.a=r2(Math.min(r.a,due));db.p.push({id:nid(),d,a:x.a,tx:x.id})}
      state.tx.push(x);r.last=d.slice(0,7);r.nx=recNext(r,d);n++}}
  return n}
const fqSel=(id,v)=>`<select class="field" id="${id}">${(FREQ.some(x=>x[0]===v)?FREQ:[...FREQ,[v,freqTxt({u:v[0],ev:+v.slice(1),day:1})]]).map(([k,l])=>`<option value="${k}" ${k===v?'selected':''}>${l}</option>`).join('')}</select>`;
function recPick(){return `<label class="flbl" for="tx-rf">Repetir</label><select class="field" id="tx-rf"><option value="">No se repite</option>${FREQ.map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select>
  <div id="tx-rew" hidden><label class="flbl" for="tx-re">Hasta (opcional)</label><input class="field" id="tx-re" type="date"></div>`}
function recSheet(){const L=[...state.rec].sort((a,b)=>(recDone(a)-recDone(b))||(a.nx||'').localeCompare(b.nx||'')),t=today(),lim=addD(t,30);
  const up=[];for(const r of state.rec)for(const d of recOcc(r,addD(t,1),lim))up.push({r,d});up.sort((a,b)=>a.d.localeCompare(b.d));
  const mo=state.rec.filter(r=>!r.off&&!recDone(r)),ro=mo.filter(r=>r.t==='out').reduce((s,r)=>s+recMonthly(r),0),ri=mo.filter(r=>r.t==='in').reduce((s,r)=>s+recMonthly(r),0);
  open(`<h3>Recurrentes</h3><p class="note" style="margin-top:0">Se anotan solos en su fecha: cada semana, cada mes, cada pocos meses o cada año. Puedes ponerles fecha de fin.</p>
  ${mo.length?`<div class="dtot"><div><span class="lbl">Gastos fijos al mes</span><b class="out" style="color:var(--red)">−${f0(ro)}</b></div><div><span class="lbl">Ingresos fijos al mes</span><b style="color:var(--green)">+${f0(ri)}</b></div></div>`:''}
  ${L.length?`<div class="g card" style="padding:4px 12px">${L.map(r=>`<button class="tx" data-fa="recedit:${esc(r.id)}"><span class="ci" style="background:${cat(r.c).c}">${catIc(r.c)}</span><span><b>${esc(r.n)}</b><small>${freqTxt(r)}${r.off?' · en pausa':recDone(r)?' · terminado':` · próximo ${dLbl(r.nx)}`}${r.end&&!recDone(r)?` · hasta ${dLbl(r.end)}`:''}${r.dbt?' · cuota de deuda':''}</small></span><span class="num ${r.t}">${r.t==='in'?'+':'−'}${f(r.a)}</span></button>`).join('')}</div>`:'<p class="empty">Aún no tienes recurrentes.</p>'}
  <button class="btn" data-fa="recnew">Nuevo recurrente</button>
  ${up.length?`<div class="lbl" style="margin:16px 4px 4px">Próximos 30 días</div><div class="g card" style="padding:4px 14px">${up.slice(0,20).map(({r,d})=>`<div class="fcl"><span>${dLbl(d)} · ${esc(r.n)}</span><b class="num ${r.t}">${r.t==='in'?'+':'−'}${f(r.a)}</b></div>`).join('')}</div>`:''}
  <button class="btn ghost" data-act="close" style="margin-top:12px">Hecho</button>`)}
function recEdit(id){const r=id?state.rec.find(x=>x.id===id):null,ty=r?r.t:'out',fq=r?r.u+(r.ev||1):'m1';
  open(`<form id="txf" class="recf"><h3>${r?'Editar recurrente':'Nuevo recurrente'}</h3>
  <div class="seg"><label class="ty-out"><input type="radio" name="t" value="out" ${ty==='out'?'checked':''}><span>Gasto</span></label><label class="ty-in"><input type="radio" name="t" value="in" ${ty==='in'?'checked':''}><span>Ingreso</span></label></div>
  <div class="amt"><input id="rc-a" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="Importe" value="${r?String(r.a).replace('.',','):''}" ${r?'':'autofocus'}><span>€</span></div>
  <div class="chips" id="chips">${catChips(ty,r&&r.c)}</div>
  <label class="flbl" for="rc-n">Concepto</label><input class="field" id="rc-n" maxlength="60" placeholder="Por ejemplo Alquiler o Gimnasio" value="${r?esc(r.n):''}">
  ${acChips(r?r.ac:acDef())}
  <div class="rgrid"><div><label class="flbl" for="rc-f">Frecuencia</label>${fqSel('rc-f',fq)}</div><div><label class="flbl" for="rc-d">${r?'Próxima vez':'Primera vez'}</label><input class="field" id="rc-d" type="date" value="${r&&r.nx?r.nx:today()}"></div></div>
  <label class="flbl" for="rc-e">Hasta (opcional)</label><input class="field" id="rc-e" type="date" value="${r&&r.end?r.end:''}">
  ${r?`<label class="tog"><input type="checkbox" id="rc-off" ${r.off?'checked':''}><span></span><div><b>En pausa</b><br><small class="lbl">No se anota mientras esté en pausa</small></div></label>`:''}
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${r?'Guardar':'Crear recurrente'}</button>
  ${r?`<button class="btn danger" type="button" data-rdel="${esc(r.id)}">Quitar recurrente</button>`:'<button class="btn ghost" type="button" data-fa="recs">Cancelar</button>'}</form>`);
  const fm=$('#txf');fm.addEventListener('change',e=>{if(e.target.name==='t')$('#chips').innerHTML=catChips(e.target.value)});
  fm.addEventListener('submit',e=>{e.preventDefault();const a=numIn($('#rc-a').value),fd=new FormData(fm),d=$('#rc-d').value,end=$('#rc-e').value,v=$('#rc-f').value;
    if(!(a>0)){$('#err').textContent='Escribe un importe mayor que cero.';return}if(!d){$('#err').textContent='Elige la fecha.';return}if(end&&end<d){$('#err').textContent='La fecha de fin es anterior a la próxima vez.';return}
    const t_=fd.get('t'),c=fd.get('c')||(t_==='in'?'otrosin':'otros'),o={t:t_,a,c,n:$('#rc-n').value.replace(/[<>]/g,'').trim()||cat(c).n,ac:fd.get('ac')||acDef(),u:v[0],ev:+v.slice(1)||1,day:pd(d).getDate(),nx:d};
    if(end)o.end=end;
    if(r){Object.assign(r,o);if(!end)delete r.end;const off=$('#rc-off');if(off&&off.checked)r.off=1;else delete r.off}else state.rec.push({id:nid(),...o});
    const n=applyRec();checkAll();save();render();recSheet();hap('success');snack(n?`Guardado. Se ${n===1?'ha anotado 1 movimiento':'han anotado '+n+' movimientos'} con fecha pasada`:'Recurrente guardado')})}

/* ---------- presupuestos: arrastrar sobrante ---------- */
function budEff(k,m){const B=state.budgets||{},b=+B[k]||0;if(!b||!(state.budRoll||{})[k])return b;const pm=shiftM(m,-1);
  if(!state.tx.some(t=>t.d.slice(0,7)===pm))return b;return r2(Math.max(0,b+(b-budSpent(k,pm))))}
const budCarry=(k,m)=>r2(budEff(k,m)-(+(state.budgets||{})[k]||0));

/* ---------- huchas: fecha objetivo y ritmo ---------- */
function goalPace(g){const left=g.t-g.s;if(left<=0)return '';const t=today(),L=[];
  if(g.dl){const days=Math.round((pd(g.dl)-pd(t))/864e5);if(days<=0)L.push(`<b>La fecha objetivo ya ha pasado</b>. Faltan ${f0(left)}`);
    else{const mo=g.ny?nyMonths(g.dl):Math.max(1,days/30.44),wk=Math.max(1,days/7);L.push(`Para el ${dLbl(g.dl)}: <b>${f0(Math.ceil(left/mo))} al mes</b> o ${f0(Math.ceil(left/wk))} a la semana`)}}
  const since=addD(t,-90),c=state.contrib.filter(x=>x.g===g.id&&x.d>=since).reduce((s,x)=>s+x.a,0);
  if(c>0&&!(g.ny&&t<g.ny+'-04-01')){/* un propósito nuevo aún no tiene 3 meses de historia */const pm=c/3,mo=Math.ceil(left/pm),d=pd(t);d.setMonth(d.getMonth()+mo);L.push(`A tu ritmo (${f0(pm)} al mes) la llenas en ${mo===1?'1 mes':mo+' meses'}, hacia ${MES[d.getMonth()]} de ${d.getFullYear()}`)}
  return L.length?`<div class="pace">${L.join('<br>')}</div>`:''}

/* ---------- deudas y préstamos ---------- */
function debtCalc(db){const ids=new Map(state.tx.map(t=>[t.id,t]));let left=+db.a||0,int=0,paid=0;const i=db.k==='owe'&&+db.r>0?+db.r/100/12:0;
  const P=(db.p||[]).filter(p=>!p.tx||ids.has(p.tx)).map(p=>{const t=p.tx&&ids.get(p.tx);return{...p,a:t?t.a:p.a,d:t?t.d:p.d}}).sort((a,b)=>a.d.localeCompare(b.d));
  for(const p of P){const ii=r2(left*i),cap=Math.max(0,p.a-ii);int+=Math.min(ii,p.a);paid+=p.a;left=Math.max(0,r2(left-cap))}
  const due=r2(left*(1+i)),q=+db.q||0;let n=0,ti=0,l=left;const sched=[];
  if(q>0&&left>0){while(l>0.005&&n<600){const ii=r2(l*i),pay=Math.min(q,r2(l+ii));if(pay<=ii){n=Infinity;break}ti+=ii;l=r2(l-(pay-ii));n++;if(sched.length<12)sched.push({n,pay,ii,cap:r2(pay-ii),l})}}
  return{left,due,int:r2(int),paid:r2(paid),P,n,ti:r2(ti),sched,pc:db.a>0?Math.min(100,(1-left/db.a)*100):0}}
function debtEnd(db,c){if(!(c.n>0)||c.n===Infinity)return '';const lp=c.P.length?c.P[c.P.length-1].d:db.d||today(),d=pd(lp>today()?lp:today());d.setMonth(d.getMonth()+c.n);return `${MES[d.getMonth()].slice(0,3)} ${d.getFullYear()}`}
function debtsCard(){const D=state.debts,owe=D.filter(x=>x.k==='owe').reduce((s,x)=>s+debtCalc(x).left,0),lent=D.filter(x=>x.k!=='owe').reduce((s,x)=>s+debtCalc(x).left,0);
  return `<section class="g card" id="deudas"><div class="h2"><h2>Deudas y préstamos</h2><button data-fa="dnew">Nueva</button></div>
  ${D.length?`<div class="dtot"><div><span class="lbl">Debes</span><b style="color:var(--red)">${f(owe)}</b></div><div><span class="lbl">Te deben</span><b style="color:var(--green)">${f(lent)}</b></div></div>
  ${D.map(x=>{const c=debtCalc(x),end=debtEnd(x,c);return `<button class="debt" data-fa="dview:${esc(x.id)}"><div class="hd"><b>${esc(x.n)}</b><span class="num">${f(c.left)}</span></div><div class="bar"><i style="width:${c.pc}%"></i></div><small>${x.k==='owe'?'Debes':'Te debe'}${x.who?' · '+esc(x.who):''} · ${Math.round(c.pc)} % ${x.k==='owe'?'pagado':'devuelto'}${c.left<=0.005?' · ¡Saldada!':end?` · acaba hacia ${end}`:c.n===Infinity?' · la cuota no cubre los intereses':''}</small></button>`}).join('')}`
  :emptyN('Apunta lo que debes (un préstamo, la tarjeta, un amigo) o lo que te deben, y sigue cuánto queda.','<button class="btn" data-fa="dnew" style="max-width:260px">Añadir deuda o préstamo</button>')}</section>`}
function debtEdit(id){const x=id?state.debts.find(z=>z.id===id):null,k=x?x.k:'owe';
  open(`<form id="dbf"><h3>${x?'Editar':'Nueva deuda o préstamo'}</h3>
  <div class="seg"><label><input type="radio" name="k" value="owe" ${k==='owe'?'checked':''}><span>Yo debo</span></label><label><input type="radio" name="k" value="lent" ${k!=='owe'?'checked':''}><span>Me deben</span></label></div>
  <div style="height:12px"></div>
  <label class="flbl" for="db-n">Nombre</label><input class="field" id="db-n" maxlength="40" placeholder="Préstamo del coche, Tarjeta, Dinero a Marta…" value="${x?esc(x.n):''}" ${x?'':'autofocus'}>
  <label class="flbl" for="db-w">Con quién (opcional)</label><input class="field" id="db-w" maxlength="40" placeholder="Banco, persona…" value="${x?esc(x.who||''):''}">
  <div class="rgrid"><div><label class="flbl" for="db-a">Importe total</label><input class="field" id="db-a" inputmode="decimal" placeholder="0,00 €" value="${x?String(x.a).replace('.',','):''}"></div>
  <div><label class="flbl" for="db-q">Cuota (opcional)</label><input class="field" id="db-q" inputmode="decimal" placeholder="al mes" value="${x&&x.q?String(x.q).replace('.',','):''}"></div></div>
  <div class="rgrid"><div id="db-rw"><label class="flbl" for="db-r">Interés anual %</label><input class="field" id="db-r" inputmode="decimal" placeholder="0" value="${x&&x.r?String(x.r).replace('.',','):''}"></div>
  <div><label class="flbl" for="db-d">Desde</label><input class="field" id="db-d" type="date" value="${x?x.d||today():today()}"></div></div>
  ${acChips(x?x.ac:acDef())}
  <p class="note" style="margin:0 4px 6px">Con interés y cuota calculo la amortización (sistema francés, cuotas mensuales): cuánto va a intereses, cuánto queda y cuándo acabas.</p>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${x?'Guardar':'Crear'}</button>
  ${x?`<button class="btn danger" type="button" data-fa="ddel:${esc(x.id)}">Eliminar</button>`:'<button class="btn ghost" type="button" data-act="close">Cancelar</button>'}</form>`);
  const fm=$('#dbf'),tg=()=>{$('#db-rw').style.visibility=new FormData(fm).get('k')==='owe'?'':'hidden'};tg();fm.addEventListener('change',tg);
  fm.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(fm),n=$('#db-n').value.replace(/[<>]/g,'').trim().slice(0,40),a=numIn($('#db-a').value),q=numIn($('#db-q').value||'0'),r=fd.get('k')==='owe'?numIn($('#db-r').value||'0'):0;
    if(!n||!(a>0)){$('#err').textContent='Pon un nombre y un importe mayor que cero.';return}if(r<0||r>100){$('#err').textContent='El interés tiene que estar entre 0 y 100.';return}
    const o={k:fd.get('k'),n,who:$('#db-w').value.replace(/[<>]/g,'').trim().slice(0,40),a,q:q>0?q:0,r,d:$('#db-d').value||today(),ac:fd.get('ac')||acDef()};
    let id_=x&&x.id;if(x)Object.assign(x,o);else{id_=nid();state.debts.push({id:id_,p:[],...o})}
    save();render();debtView(id_);hap('success')})}
function debtView(id){const x=state.debts.find(z=>z.id===id);if(!x)return;const c=debtCalc(x),owe=x.k==='owe',end=debtEnd(x,c),rec=state.rec.find(r=>r.dbt===x.id&&!recDone(r));
  open(`<h3>${esc(x.n)}</h3><p class="note" style="margin-top:0">${owe?'Debes':'Te debe'}${x.who?' · '+esc(x.who):''}${x.r?` · ${String(x.r).replace('.',',')} % anual`:''}${x.q?` · cuota ${f(x.q)}`:''}</p>
  <div class="kpis"><div><small>Queda</small><b>${f(c.left)}</b></div><div><small>${owe?'Pagado':'Devuelto'}</small><b>${f(c.paid)}</b></div>
  ${owe&&x.r?`<div><small>Intereses pagados</small><b>${f(c.int)}</b></div><div><small>Intereses que faltan</small><b>${c.n===Infinity?'—':f(c.ti)}</b></div>`:''}
  <div><small>Cuotas que faltan</small><b>${c.left<=0.005?'0':c.n===Infinity?'∞':c.n||'—'}</b></div><div><small>Acabas</small><b>${c.left<=0.005?'Saldada':end||'—'}</b></div></div>
  <div class="bar" style="margin-top:12px"><i style="width:${c.pc}%;background:var(--green)"></i></div>
  ${c.n===Infinity?'<p class="note" style="color:var(--red)">La cuota no llega a cubrir los intereses: la deuda no baja.</p>':''}
  ${c.left>0.005?`<button class="btn" data-fa="dpay:${esc(x.id)}">${owe?'Anotar un pago':'Anotar un cobro'}</button>`:''}
  ${x.q>0&&c.left>0.005&&!rec?`<button class="btn ghost" data-fa="drec:${esc(x.id)}">Anotar la cuota sola cada mes</button>`:rec?`<p class="note" style="text-align:center">La cuota se anota sola: ${freqTxt(rec).toLowerCase()}, próximo ${dLbl(rec.nx)}.</p>`:''}
  ${c.sched.length?`<details class="tview"><summary>Ver amortización (próximas ${c.sched.length} cuotas)</summary><table class="ctab"><tr><th>Cuota</th><th>Pagas</th><th>Interés</th><th>Capital</th><th>Queda</th></tr>${c.sched.map(s=>`<tr><td>${s.n}</td><td>${f(s.pay)}</td><td>${f(s.ii)}</td><td>${f(s.cap)}</td><td>${f(s.l)}</td></tr>`).join('')}</table></details>`:''}
  <div class="lbl" style="margin:14px 4px 4px">${owe?'Pagos':'Cobros'}</div>
  ${c.P.length?`<div class="g card" style="padding:4px 14px">${[...c.P].reverse().map(p=>`<div class="fcl"><span>${dLbl(p.d)}${p.tx?'':' · sin movimiento'}</span><span style="display:flex;gap:10px;align-items:center"><b>${f(p.a)}</b><button data-fa="dpdel:${esc(x.id)}:${esc(p.id)}" style="color:var(--red);font-weight:700;font-size:14px;min-height:32px">Quitar</button></span></div>`).join('')}</div>`:'<p class="note" style="margin:0 4px">Aún no hay ninguno.</p>'}
  <button class="btn ghost" data-fa="dedit:${esc(x.id)}" style="margin-top:12px">Editar</button><button class="btn ghost" data-act="close">Cerrar</button>`)}
function debtPay(id){const x=state.debts.find(z=>z.id===id);if(!x)return;const c=debtCalc(x),owe=x.k==='owe',def=x.q>0?Math.min(x.q,c.due):c.due;
  open(`<form id="dpf"><h3>${owe?'Pago':'Cobro'} de ${esc(x.n)}</h3><p class="note" style="margin:0">Queda ${f(c.left)}${c.due>c.left?` (${f(c.due)} para saldarla hoy)`:''}.</p>
  <div class="amt"><input id="dp-a" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="Importe" value="${String(r2(def)).replace('.',',')}"><span>€</span></div>
  <div class="quick"><button type="button" data-fa="dpall:${String(c.due)}">Todo: ${f(c.due)}</button></div>
  <label class="flbl" for="dp-d">Fecha</label><input class="field" id="dp-d" type="date" value="${today()}" max="${today()}">
  <label class="tog"><input type="checkbox" id="dp-tx" ${owe?'checked':''}><span></span><div><b>${owe?'Anotar también como gasto':'Anotar también como ingreso'}</b><br><small class="lbl">${owe?'En la categoría Deudas':'En Otros ingresos'}. Así baja o sube el saldo de tu cuenta</small></div></label>
  <div id="dp-acw">${acChips(x.ac)}</div>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">Anotar</button><button class="btn ghost" type="button" data-fa="dview:${esc(x.id)}">Cancelar</button></form>`);
  $('#dpf').addEventListener('submit',e=>{e.preventDefault();const a=numIn($('#dp-a').value),d=$('#dp-d').value||today(),mk=$('#dp-tx').checked,ac=new FormData(e.target).get('ac')||x.ac;
    if(!(a>0)){$('#err').textContent='Escribe un importe mayor que cero.';return}
    const p={id:nid(),d,a};if(mk){const t={id:nid(),ts:Date.now(),t:owe?'out':'in',a,c:owe?'deudas':'otrosin',n:(owe?'Pago ':'Cobro ')+x.n,d,ac,dbt:x.id};state.tx.push(t);p.tx=t.id;logToday()}
    x.p.push(p);const left=debtCalc(x).left;checkAll();save();render();if(left<=0.005){close();toast(`${ic('trophy')}<span>¡${esc(x.n)} saldada!</span>`,'lv');hap('success')}else{debtView(x.id);snack(`${owe?'Pago':'Cobro'} de ${f(a)} anotado`)}})}

/* ---------- estadísticas ---------- */
let stR='m',stA='',stB='',stY=+today().slice(0,4),statsPrev='home';
const RANGES=[['m','Este mes'],['pm','Mes pasado'],['3m','3 meses'],['6m','6 meses'],['y','Este año'],['12m','12 meses'],['py','Año pasado'],['all','Todo'],['c','Elegir fechas']];
function rangeOf(k,a_,b_){const t=today(),cm=t.slice(0,7),y=+t.slice(0,4);
  if(k==='pm'){const m=shiftM(cm,-1);return{a:m+'-01',b:dayIn(m,31),l:mLbl(m)}}
  if(k==='3m'||k==='6m'||k==='12m'){const n=parseInt(k);return{a:shiftM(cm,1-n)+'-01',b:t,l:`Últimos ${n} meses`}}
  if(k==='y')return{a:y+'-01-01',b:t,l:'Este año'};if(k==='py')return{a:(y-1)+'-01-01',b:(y-1)+'-12-31',l:`Año ${y-1}`};
  if(k==='all'){const d0=state.tx.reduce((m,x)=>x.d<m?x.d:m,t);return{a:d0,b:t,l:'Todo'}}
  if(k==='c'&&a_&&b_)return a_<=b_?{a:a_,b:b_,l:`${dLbl(a_)} – ${dLbl(b_)}`}:{a:b_,b:a_,l:`${dLbl(b_)} – ${dLbl(a_)}`};
  return{a:cm+'-01',b:t,l:'Este mes'}}
const inR=(d,R)=>d>=R.a&&d<=R.b;
function sumR(R,flt){let i=0,o=0,n=0;for(const t of state.tx)if(inR(t.d,R)&&(!flt||flt(t))){t.t==='in'?i+=t.a:o+=t.a;n++}return{i:r2(i),o:r2(o),n}}
const daysR=R=>Math.round((pd(R.b)-pd(R.a))/864e5)+1;
const prevR=R=>{const L=daysR(R);return{a:addD(R.a,-L),b:addD(R.a,-1)}};
function dlt(now,before,goodUp){if(!(before>0))return '';const p=Math.round((now-before)/before*100);if(!p)return '<span class="dlt">= igual</span>';const up=p>0;
  return `<span class="dlt ${goodUp?(up?'upg':'dnr'):(up?'up':'dn')}">${up?'▲':'▼'} ${Math.abs(p)} %</span>`}
function monthsIn(R){const L=[];let m=R.a.slice(0,7);while(m<=R.b.slice(0,7)&&L.length<60){L.push(m);m=shiftM(m,1)}return L}
function lineChart(pts,o={}){if(pts.length<2)return '<p class="note">Hace falta más de un día con datos.</p>';
  const W=300,H=150,vs=pts.map(p=>p[1]);let mn=Math.min(0,...vs),mx=Math.max(0,...vs);if(mx===mn)mx=mn+1;const pad_=(mx-mn)*.08;mx+=pad_;if(mn<0)mn-=pad_;
  const X=i=>(i*W/(pts.length-1)).toFixed(1),Y=v=>(6+(mx-v)*(H-12)/(mx-mn)).toFixed(1),line=pts.map((p,i)=>`${i?'L':'M'}${X(i)} ${Y(p[1])}`).join('');
  const col=o.col||'var(--blue)',last=pts[pts.length-1];
  return `<div class="lc" data-pts="${esc(JSON.stringify(pts))}" role="img" aria-label="${esc(o.aria||'Gráfico')}: de ${sg0(pts[0][1])} a ${sg0(last[1])}">
  <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
  <line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--line)" stroke-width="1" vector-effect="non-scaling-stroke"/>
  <path d="${line}L${W} ${Y(Math.max(mn,0))}L0 ${Y(Math.max(mn,0))}Z" fill="${col}" opacity=".10"/>
  <path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
  <line class="cx" x1="0" x2="0" y1="0" y2="${H}" stroke="var(--mute)" stroke-width="1" vector-effect="non-scaling-stroke" opacity="0"/></svg>
  <div class="tt" hidden></div><div class="ax"><span>${esc(pts[0][0])}</span><span>Máx. ${sg0(Math.max(...vs))}</span><span>${esc(last[0])}</span></div></div>`}
function lcMove(el,clientX){const pts=JSON.parse(el.dataset.pts),r=el.getBoundingClientRect(),k=Math.max(0,Math.min(1,(clientX-r.left)/r.width)),i=Math.round(k*(pts.length-1)),x=i/(pts.length-1)*r.width;
  const tt=el.querySelector('.tt'),cx=el.querySelector('.cx');tt.hidden=false;tt.innerHTML=`${sg(pts[i][1])}<small>${esc(pts[i][0])}</small>`;tt.style.left=Math.max(50,Math.min(r.width-50,x))+'px';
  cx.setAttribute('x1',i/(pts.length-1)*300);cx.setAttribute('x2',i/(pts.length-1)*300);cx.setAttribute('opacity','1')}
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.lc');if(el)lcMove(el,e.clientX)});
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('.lc');if(el)lcMove(el,e.clientX)});
document.addEventListener('pointerleave',e=>{},true);
function balSeries(R){const L=daysR(R),step=Math.max(1,Math.ceil(L/120)),tx=[...state.tx].sort((a,b)=>a.d.localeCompare(b.d));let v=0;for(const a of state.accts)v+=+a.ini||0;let j=0;
  for(;j<tx.length&&tx[j].d<R.a;j++)v+=tx[j].t==='in'?tx[j].a:-tx[j].a;const pts=[];
  for(let k=0;k<L;k++){const d=addD(R.a,k);while(j<tx.length&&tx[j].d<=d){v+=tx[j].t==='in'?tx[j].a:-tx[j].a;j++}if(k%step===0||k===L-1)pts.push([dLbl(d),r2(v)])}return pts}
function barsHTML(items,o={}){/* items: [{l,a,b?,tip}] */const mx=Math.max(1,...items.map(x=>Math.max(Math.abs(x.a||0),Math.abs(x.b||0))));
  return `<div class="trend nv ${items.length>9?'n12':''}" style="--n:${items.length};height:${o.h||150}px" data-cap="${o.id||''}">${items.map(x=>`<button type="button" data-tt="${esc(x.tip)}" aria-label="${esc(x.tip)}"><span class="tb">${x.b!==undefined?`<i class="${o.cb||'tp'}" style="height:${(Math.abs(x.b)/mx*100).toFixed(1)}%"></i>`:''}<i class="${x.cls||o.ca||'tc'}" style="height:${(Math.abs(x.a)/mx*100).toFixed(1)}%"></i></span><small>${esc(x.l)}</small></button>`).join('')}</div><div class="cap" id="${o.id||''}">${o.cap||'Toca una barra para ver el detalle'}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tt]');if(!b)return;const w=b.closest('[data-cap]'),c=w&&document.getElementById(w.dataset.cap);if(c)c.textContent=b.dataset.tt;
  w.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));hap()});
function catBars(R,ty){const P=prevR(R),by={},pb={};for(const t of state.tx)if(t.t===ty){if(inR(t.d,R))by[t.c]=(by[t.c]||0)+t.a;else if(inR(t.d,P))pb[t.c]=(pb[t.c]||0)+t.a}
  const E=Object.entries(by).sort((a,b)=>b[1]-a[1]),tot=E.reduce((s,x)=>s+x[1],0),mx=E.length?E[0][1]:1;if(!E.length)return `<p class="empty" style="padding:12px">Sin ${ty==='out'?'gastos':'ingresos'} en estas fechas.</p>`;
  return E.slice(0,10).map(([k,v])=>`<button class="hb" ${ty==='out'?`data-fa="gocat:${k}"`:''}><span class="ci" style="background:${cat(k).c}">${catIc(k)}</span><span><span class="nm"><span>${esc(cat(k).n)}</span><span class="lbl">${Math.round(v/tot*100)} %</span></span><span class="tr"><i style="width:${(v/mx*100).toFixed(1)}%;background:${cat(k).c}"></i></span></span><span class="rt">${f0(v)}<small>${dlt(v,pb[k]||0,ty==='in')}</small></span></button>`).join('')+(E.length>10?`<p class="note">Y ${E.length-10} categorías más: ${f0(E.slice(10).reduce((s,x)=>s+x[1],0))}</p>`:'')}
function topConcepts(R){const m=new Map();for(const t of state.tx)if(t.t==='out'&&inR(t.d,R)){const n=(t.n||cat(t.c).n).trim(),k=fold(n);const x=m.get(k)||{n,c:t.c,v:0,k:0};x.v+=t.a;x.k++;m.set(k,x)}
  const L=[...m.values()].sort((a,b)=>b.v-a.v).slice(0,8);if(!L.length)return '<p class="empty" style="padding:12px">Sin gastos en estas fechas.</p>';const mx=L[0].v;
  return L.map(x=>`<div class="hb"><span class="ci" style="background:${cat(x.c).c}">${catIc(x.c)}</span><span><span class="nm"><span>${esc(x.n)}</span><span class="lbl">${x.k} ${x.k===1?'vez':'veces'}</span></span><span class="tr"><i style="width:${(x.v/mx*100).toFixed(1)}%;background:${cat(x.c).c}"></i></span></span><span class="rt">${f0(x.v)}</span></div>`).join('')}
function weekBars(R){const W=[0,0,0,0,0,0,0],N=[0,0,0,0,0,0,0];for(let k=0;k<daysR(R);k++)N[(pd(addD(R.a,k)).getDay()+6)%7]++;
  for(const t of state.tx)if(t.t==='out'&&inR(t.d,R))W[(pd(t.d).getDay()+6)%7]+=t.a;const L=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
  const av=W.map((v,i)=>N[i]?v/N[i]:0),mi=av.indexOf(Math.max(...av));
  return barsHTML(av.map((v,i)=>({l:L[i].slice(0,1),a:v,tip:`${L[i]}: ${f0(v)} de media`})),{id:'capwk',h:120,ca:'to',cap:Math.max(...av)>0?`Gastas más los ${L[mi].toLowerCase()}: ${f0(av[mi])} de media`:''})}
/* previsión */
function varAvg(){const cm=today().slice(0,7),M=[1,2,3].map(k=>shiftM(cm,-k)).filter(m=>state.tx.some(t=>t.d.slice(0,7)===m));let i=0,o=0;
  for(const t of state.tx)if(!t.rec&&M.includes(t.d.slice(0,7))){t.t==='in'?i+=t.a:o+=t.a}const n=Math.max(1,M.length);return{i:i/n,o:o/n,n:M.length}}
function fcMonth(){const t=today(),cm=t.slice(0,7),end=dayIn(cm,31),dim=+end.slice(8),day=+t.slice(8),{i,o}=monthSum(cm);let ri=0,ro=0;
  for(const r of state.rec)for(const d of recOcc(r,addD(t,1),end))r.t==='in'?ri+=r.a:ro+=r.a;
  const va=varAvg();let vs=0;for(const t_ of state.tx)if(!t_.rec&&t_.t==='out'&&t_.d.slice(0,7)===cm)vs+=t_.a;
  const vo=va.n?Math.max(0,va.o-vs,va.o/dim*(dim-day)*.5):(day>0?vs/day*(dim-day):0);
  const inc=i+ri,out=o+ro+vo;return{i,o,ri,ro,vo:r2(vo),inc:r2(inc),out:r2(out),bal:r2(inc-out),tot:r2(totBal()+ri-ro-vo),va,left:dim-day}}
function fcNext(n){const F=fcMonth(),va=F.va,cm=today().slice(0,7);let s=F.tot;const L=[];
  for(let k=1;k<=n;k++){const m=shiftM(cm,k),a=m+'-01',b=dayIn(m,31);let ri=0,ro=0;for(const r of state.rec)for(const d of recOcc(r,a,b))r.t==='in'?ri+=r.a:ro+=r.a;
    const inc=ri+va.i,out=ro+va.o;s+=inc-out;L.push({m,inc:r2(inc),out:r2(out),bal:r2(inc-out),s:r2(s),ri,ro})}return L}
function fcCard(full){const F=fcMonth(),cm=today().slice(0,7);
  const head=`<div class="fcl"><span>Ingresos previstos</span><b class="num in">+${f(F.inc)}</b></div><div class="fcl"><span>Gastos previstos</span><b class="num out">−${f(F.out)}</b></div><div class="fcl tot"><span>Te quedará este mes</span><b class="${F.bal<0?'num neg':''}">${sg(F.bal)}</b></div>`;
  if(!full)return head;const N=fcNext(6);
  return `${head}<div class="note" style="margin:6px 0 10px">Ya llevas ${f(F.o)} gastados. Faltan ${f(F.ro)} de recurrentes y calculo unos ${f(F.vo)} de gasto variable para los ${F.left} días que quedan${F.va.n?`, según tu media de los últimos ${F.va.n===1?'mes':F.va.n+' meses'}`:', según lo que llevas este mes'}. Saldo total previsto a fin de mes: <b>${sg(F.tot)}</b>.</div>
  <div class="lbl" style="margin:12px 0 6px">Saldo total previsto, próximos 6 meses</div>
  ${barsHTML(N.map(x=>({l:MES[+x.m.slice(5)-1].slice(0,3),a:x.s,cls:x.s<0?'tneg':'tsal',tip:`${mLbl(x.m)}: saldo ${sg(x.s)} (entra ${f0(x.inc)}, sale ${f0(x.out)})`})),{id:'capfc',h:120})}
  <details class="tview"><summary>Ver tabla de previsión</summary><table class="ctab"><tr><th>Mes</th><th>Entra</th><th>Sale</th><th>Saldo</th></tr>${N.map(x=>`<tr><td>${mLbl(x.m,1)}</td><td class="in">+${f0(x.inc)}</td><td class="out">−${f0(x.out)}</td><td>${sg0(x.s)}</td></tr>`).join('')}</table></details>
  <p class="note">Estimación con tus recurrentes y la media de lo que no es fijo de los últimos meses. No es una promesa: cambia en cuanto anotas algo.</p>`}
function cmpMonth(){const t=today(),cm=t.slice(0,7),pm=shiftM(cm,-1),ly=shiftM(cm,-12),day=+t.slice(8);
  const A=sumR({a:cm+'-01',b:t}),B=sumR({a:pm+'-01',b:dayIn(pm,day)}),Bf=sumR({a:pm+'-01',b:dayIn(pm,31)}),C=sumR({a:ly+'-01',b:dayIn(ly,31)});
  const row=(n,k,cls,gu)=>`<tr><td>${n}</td><td class="${cls}">${f0(A[k])} ${dlt(A[k],B[k],gu)}</td><td>${f0(B[k])}</td><td>${C.n?f0(C[k]):'—'}</td></tr>`;
  return `<table class="ctab"><tr><th></th><th>Este mes</th><th>Mes pasado a día ${day}</th><th>${mLbl(ly,1)} ${ly.slice(0,4)}</th></tr>${row('Ingresos','i','in',true)}${row('Gastos','o','out',false)}
  <tr><td>Balance</td><td>${sg0(A.i-A.o)}</td><td>${sg0(B.i-B.o)}</td><td>${C.n?sg0(C.i-C.o):'—'}</td></tr></table>
  <p class="note">El mes pasado completo: ingresos ${f0(Bf.i)}, gastos ${f0(Bf.o)}, balance ${sg0(Bf.i-Bf.o)}.</p>`}
function cmpYear(){const y=stY,Y=[],P=[];for(let m=1;m<=12;m++){const k=y+'-'+pad(m),kp=(y-1)+'-'+pad(m);Y.push({m:k,...monthSum(k)});P.push({m:kp,...monthSum(kp)})}
  const ti=Y.reduce((s,x)=>s+x.i,0),to=Y.reduce((s,x)=>s+x.o,0),pi=P.reduce((s,x)=>s+x.i,0),po=P.reduce((s,x)=>s+x.o,0),cy=+today().slice(0,4),ys=[...new Set([cy,cy-1,cy-2,...state.tx.map(t=>+t.d.slice(0,4))])].sort((a,b)=>b-a).slice(0,5);
  return `<div class="rng">${ys.map(v=>`<button data-fa="sty:${v}" class="${v===y?'on':''}">${v}</button>`).join('')}</div>
  <div class="kpis"><div><small>Ingresos ${y}</small><b class="in">${f0(ti)}</b>${dlt(ti,pi,true)}</div><div><small>Gastos ${y}</small><b class="out">${f0(to)}</b>${dlt(to,po,false)}</div>
  <div><small>Ahorro ${y}</small><b>${sg0(ti-to)}</b><span class="dlt">${y-1}: ${sg0(pi-po)}</span></div><div><small>Tasa de ahorro</small><b>${ti>0?Math.round((ti-to)/ti*100):0} %</b><span class="dlt">${y-1}: ${pi>0?Math.round((pi-po)/pi*100):0} %</span></div></div>
  <div class="lbl" style="margin:14px 0 6px">Gastos por mes</div>
  ${barsHTML(Y.map((x,i)=>({l:MES[i].slice(0,1).toUpperCase(),a:x.o,b:P[i].o,tip:`${MES[i]}: ${f0(x.o)} en ${y} · ${f0(P[i].o)} en ${y-1}`})),{id:'capyr',h:130})}
  <div class="tleg"><span><i class="tc" style="background:var(--blue)"></i>${y}</span><span><i class="tp" style="background:color-mix(in srgb,var(--mute) 45%,transparent)"></i>${y-1}</span></div>
  <details class="tview"><summary>Ver tabla mes a mes</summary><table class="ctab"><tr><th>Mes</th><th>Ingresos</th><th>Gastos</th><th>Gastos ${y-1}</th></tr>${Y.map((x,i)=>`<tr><td>${MES[i].slice(0,3)}</td><td class="in">${f0(x.i)}</td><td class="out">${f0(x.o)}</td><td>${f0(P[i].o)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="in"><b>${f0(ti)}</b></td><td class="out"><b>${f0(to)}</b></td><td><b>${f0(po)}</b></td></tr></table></details>`}
function vStats(){const R=rangeOf(stR,stA,stB),S=sumR(R),P=sumR(prevR(R)),days=Math.min(daysR(R),Math.round((pd(today())-pd(R.a))/864e5)+1)||1,M=monthsIn(R);
  return `<header class="top"><button class="navb g" data-fa="back" aria-label="Volver">${ic('left')}</button><h1>Estadísticas</h1></header>
  <div class="rng" role="group" aria-label="Periodo">${RANGES.map(([k,l])=>`<button data-fa="rng:${k}" class="${stR===k?'on':''}" ${stR===k?'aria-pressed="true"':''}>${l}</button>`).join('')}</div>
  ${stR==='c'?`<div class="rcus"><input class="field" type="date" id="st-a" aria-label="Desde" value="${R.a}"><input class="field" type="date" id="st-b" aria-label="Hasta" value="${R.b}"></div>`:''}
  <section class="g card"><div class="h2"><h2>${esc(R.l)}</h2><span class="lbl">frente al periodo anterior</span></div>
  <div class="kpis"><div><small>Ingresos</small><b class="in">${f0(S.i)}</b>${dlt(S.i,P.i,true)}</div><div><small>Gastos</small><b class="out">${f0(S.o)}</b>${dlt(S.o,P.o,false)}</div>
  <div><small>Balance</small><b>${sg0(S.i-S.o)}</b></div><div><small>Ahorrado</small><b>${S.i>0?Math.max(0,Math.round((S.i-S.o)/S.i*100)):0} %</b></div>
  <div><small>Gasto medio al día</small><b>${f(S.o/days)}</b></div><div><small>Movimientos</small><b>${S.n}</b></div></div></section>
  <section class="g card"><div class="h2"><h2>Evolución del saldo</h2><span class="lbl">todas tus cuentas</span></div>${lineChart(balSeries(R),{aria:'Saldo total'})}</section>
  ${M.length>=2?`<section class="g card"><div class="h2"><h2>Mes a mes</h2></div>${barsHTML(M.slice(-12).map(m=>{const x=monthSum(m);return{l:MES[+m.slice(5)-1].slice(0,3),a:x.o,b:x.i,tip:`${mLbl(m)}: ingresos ${f0(x.i)}, gastos ${f0(x.o)}, balance ${sg0(x.i-x.o)}`}}),{id:'capmm',ca:'to',cb:'ti'})}<div class="tleg"><span><i class="ti"></i>Ingresos</span><span><i class="to"></i>Gastos</span></div></section>`:''}
  <section class="g card"><div class="h2"><h2>Gastos por categoría</h2><span class="lbl">toca para ver</span></div>${catBars(R,'out')}</section>
  <section class="g card"><div class="h2"><h2>Ingresos por categoría</h2></div>${catBars(R,'in')}</section>
  <section class="g card"><div class="h2"><h2>En qué se va más</h2><span class="lbl">por concepto</span></div>${topConcepts(R)}</section>
  <section class="g card"><div class="h2"><h2>Por día de la semana</h2></div>${weekBars(R)}</section>
  <div class="sgh">Comparativas</div>
  <section class="g card"><div class="h2"><h2>Este mes</h2></div>${cmpMonth()}</section>
  <section class="g card"><div class="h2"><h2>Año</h2></div>${cmpYear()}</section>
  <div class="sgh">Previsión</div>
  <section class="g card"><div class="h2"><h2>Fin de ${MES[+today().slice(5,7)-1]}</h2></div>${fcCard(1)}</section>
  ${calcLink()}
  <section class="g card"><div class="h2"><h2>Exportar ${esc(R.l.toLowerCase())}</h2></div>${expBtns('st')}</section>`}
function statsLink(){if(!state.tx.length)return '';const F=fcMonth();
  return `<button class="g card linkcard" data-fa="stats"><span class="ci">${ic('invers')}</span><span><b>Estadísticas y previsión</b><small>Previsión a fin de mes: te quedarán ${sg0(F.bal)}</small></span>${ic('right')}</button>`}
function openStats(){gmS().st[today()]=1;checkAll();save();if(tab!=='stats')statsPrev=tab==='settings'?prevTab:tab;tab='stats';close();render();scrollTo(0,0)}

/* ---------- exportación: Excel, CSV y PDF ---------- */
const expBtns=src=>`<div class="expg"><button data-fa="exp:xlsx:${src}">Excel<small>.xlsx</small></button><button data-fa="exp:csv:${src}">CSV<small>.csv</small></button><button data-fa="exp:pdf:${src}">PDF<small>informe</small></button></div>`;
let expR='all';
function expSheet(){open(`<h3>Exportar</h3><p class="note" style="margin-top:0">Excel para editar y volver a subir, CSV para otras apps y PDF para guardar o imprimir un informe.</p>
  <span class="flbl">Fechas</span><div class="rng">${[['all','Todo'],['m','Este mes'],['pm','Mes pasado'],['3m','3 meses'],['y','Este año'],['py','Año pasado']].map(([k,l])=>`<button data-fa="expr:${k}" class="${expR===k?'on':''}">${l}</button>`).join('')}</div>
  ${expBtns('set')}<button class="btn ghost" data-act="close" style="margin-top:14px">Cerrar</button>`)}
const expRange=src=>src==='st'?rangeOf(stR,stA,stB):src==='set'?rangeOf(expR):null;
function csvOut(R){const q=v=>{const s=String(v==null?'':v);return /[;"\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s},n2=v=>String(r2(v)).replace('.',',');
  const L=[['Fecha','Tipo','Importe','Categoría','Concepto','Cuenta','ID']];for(const t of sorted().slice().reverse())if(!R||inR(t.d,R)){const d=pd(t.d);L.push([`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`,t.t==='in'?'Ingreso':'Gasto',n2(t.a),cat(t.c).n,t.n||'',acc(t.ac).n,t.id])}
  return{txt:'﻿'+L.map(r=>r.map(q).join(';')).join('\r\n'),n:L.length-1}}
async function exportCsv(R){const {txt,n}=csvOut(R),file=new File([txt],`nerito-movimientos-${today()}.csv`,{type:'text/csv'});
  try{await shareFile(file,'Movimientos de Nerito');snack(`CSV listo: ${n} movimientos`)}catch(e){if(e&&e.name==='AbortError')return;snack('No se pudo guardar el CSV')}}
/* PDF mínimo, sin librerías (Helvetica, WinAnsi) */
function pdfMaker(){const W=595.28,H=841.89,pages=[];let cur=null;const enc=s=>{let o='';for(const ch of String(s)){const c=ch.codePointAt(0);
    if(c===8364)o+='\x80';else if(c===8211)o+='\x96';else if(c===8212)o+='\x97';else if(c===8226)o+='\x95';else if(c===8230)o+='\x85';else if(c===8216)o+='\x91';else if(c===8217)o+='\x92';else if(c===8220)o+='\x93';else if(c===8221)o+='\x94';
    else if(c===8722)o+='-';else if(c===8239||c===8201)o+='\xa0';else if(c===9650)o+='+';else if(c===9660)o+='-';else if(c===8594)o+='>';else if(c<256&&(c>=32||c===9))o+=ch;else if(c>0xffff||(c>=0x2600&&c<0x2c00)||c===0xfe0f||c===0x200d){}else o+='?'}
    return o.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')};
  const CW={' ':278,',':278,'.':278,'-':333,'€':556,'%':889,'(':333,')':333,':':278,'/':278,'+':584,'−':333};
  const wid=(s,sz,b)=>{let w=0;for(const ch of String(s)){if(/[0-9]/.test(ch))w+=556;else if(CW[ch])w+=CW[ch];else if(/[A-ZÁÉÍÓÚÑ]/.test(ch))w+=b?722:667;else if(/[iljtf]/.test(ch))w+=278;else if(/[mw]/.test(ch))w+=833;else w+=b?600:540}return w*sz/1000};
  const col=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255].map(v=>v.toFixed(3)).join(' ')};
  const A={W,H,page(){cur=[];pages.push(cur);return A},
    text(x,y,s,o={}){const sz=o.size||10,w=wid(s,sz,o.bold);let xx=o.align==='right'?x-w:o.align==='center'?x-w/2:x;cur.push(`BT /${o.bold?'F2':'F1'} ${sz} Tf ${col(o.color||'#111111')} rg ${xx.toFixed(2)} ${(H-y).toFixed(2)} Td (${enc(s)}) Tj ET`)},
    rect(x,y,w,h,c){cur.push(`${col(c)} rg ${x.toFixed(2)} ${(H-y-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)},
    line(x1,y1,x2,y2,c,lw){cur.push(`${col(c||'#dddddd')} RG ${lw||.6} w ${x1.toFixed(2)} ${(H-y1).toFixed(2)} m ${x2.toFixed(2)} ${(H-y2).toFixed(2)} l S`)},
    fit(s,sz,maxW,b){s=String(s);if(wid(s,sz,b)<=maxW)return s;while(s.length>1&&wid(s+'…',sz,b)>maxW)s=s.slice(0,-1);return s+'…'},
    bytes(){const objs=[];const add=s=>{objs.push(s);return objs.length};
      add('<< /Type /Catalog /Pages 2 0 R >>');add('');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
      const kids=[];for(const p of pages){const st=p.join('\n'),c=add(`<< /Length ${st.length} >>\nstream\n${st}\nendstream`);kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R >>`))}
      objs[1]=`<< /Type /Pages /Kids [${kids.map(k=>k+' 0 R').join(' ')}] /Count ${kids.length} >>`;
      let out='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const off=[];objs.forEach((o,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});
      const xr=out.length;out+=`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length+1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
      const b=new Uint8Array(out.length);for(let i=0;i<out.length;i++)b[i]=out.charCodeAt(i)&255;return b}};return A}
function exportPdf(R){R=R||rangeOf('all');const D=pdfMaker(),M=40,RW=D.W-M;let y=0,pg=0;const S=sumR(R),blue='#0a84ff',mute='#6b7280',red='#e5332a',green='#12a865';
  const np=()=>{D.page();pg++;y=M;D.text(M,y+4,'Nerito · informe',{size:9,color:mute});D.text(RW,y+4,`${R.l} · página ${pg}`,{size:9,color:mute,align:'right'});D.line(M,y+10,RW,y+10);y+=30};
  const need=h=>{if(y+h>D.H-M)np()};const h2=t=>{need(40);y+=8;D.text(M,y,t,{size:14,bold:1});y+=14};
  np();D.text(M,y+8,'Informe de tus finanzas',{size:22,bold:1});y+=30;D.text(M,y,`${R.l}: del ${dLbl(R.a)} al ${dLbl(R.b)} · generado el ${dLbl(today())}`,{size:10,color:mute});y+=22;
  const K=[['Ingresos',f(S.i),green],['Gastos',f(S.o),red],['Balance',sg(S.i-S.o),'#111111'],['Ahorrado',(S.i>0?Math.max(0,Math.round((S.i-S.o)/S.i*100)):0)+' %','#111111']],bw=(RW-M-30)/4;
  K.forEach(([k,v,c],i)=>{const x=M+i*(bw+10);D.rect(x,y,bw,48,'#f2f4f7');D.text(x+10,y+16,k,{size:9,color:mute});D.text(x+10,y+36,v,{size:13,bold:1,color:c})});y+=66;
  h2('Cuentas');for(const a of state.accts){need(18);D.text(M,y,a.n+(a.arch?' (archivada)':''),{size:10});D.text(M+260,y,(ACT[a.ty]||ACT.banco).n,{size:10,color:mute});D.text(RW,y,sg(acBal(a.id,R.b)),{size:10,bold:1,align:'right'});y+=16}
  need(18);D.line(M,y-10,RW,y-10);D.text(M,y+2,`Saldo total a ${dLbl(R.b)}`,{size:10,bold:1});D.text(RW,y+2,sg(totBal(R.b)),{size:10,bold:1,align:'right'});y+=18;
  const by={};for(const t of state.tx)if(t.t==='out'&&inR(t.d,R))by[t.c]=(by[t.c]||0)+t.a;const E=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  if(E.length){h2('Gastos por categoría');const mx=E[0][1];for(const [k,v] of E.slice(0,14)){need(18);D.text(M,y,D.fit(cat(k).n,10,130),{size:10});D.rect(M+140,y-8,Math.max(1,(RW-M-260)*v/mx),9,cat(k).c);D.text(RW-50,y,f(v),{size:10,align:'right'});D.text(RW,y,Math.round(v/S.o*100)+' %',{size:9,color:mute,align:'right'});y+=16}}
  const MS=monthsIn(R);if(MS.length>=2){h2('Mes a mes');need(18);[['Mes',M],['Ingresos',M+250],['Gastos',M+350],['Balance',RW]].forEach(([t,x],i)=>D.text(x,y,t,{size:9,bold:1,color:mute,align:i?'right':undefined}));y+=14;
    for(const m of MS){const x=monthSum(m);need(16);D.text(M,y,mLbl(m),{size:10});D.text(M+250,y,f(x.i),{size:10,align:'right',color:green});D.text(M+350,y,f(x.o),{size:10,align:'right',color:red});D.text(RW,y,sg(x.i-x.o),{size:10,align:'right',bold:1});y+=15}}
  if(state.goals.length){h2('Huchas');for(const g of state.goals){need(18);D.text(M,y,D.fit(g.n,10,200),{size:10});D.rect(M+220,y-8,150,9,'#e5e7eb');D.rect(M+220,y-8,150*Math.min(1,g.s/g.t),9,blue);D.text(RW,y,`${f0(g.s)} de ${f0(g.t)}`,{size:10,align:'right'});y+=16}}
  if(state.debts.length){h2('Deudas y préstamos');for(const x of state.debts){const c=debtCalc(x);need(18);D.text(M,y,D.fit(x.n,10,200),{size:10});D.text(M+230,y,x.k==='owe'?'Debes':'Te deben',{size:10,color:mute});D.text(RW,y,`queda ${f(c.left)}`,{size:10,align:'right',bold:1});y+=16}}
  const rc=state.rec.filter(r=>!r.off&&!recDone(r));if(rc.length){h2('Recurrentes');for(const r of rc){need(16);D.text(M,y,D.fit(r.n,10,180),{size:10});D.text(M+200,y,freqTxt(r),{size:9,color:mute});D.text(RW,y,(r.t==='in'?'+':'-')+f(r.a),{size:10,align:'right',color:r.t==='in'?green:red});y+=15}}
  const T=sorted().filter(t=>inR(t.d,R));h2(`Movimientos (${T.length})`);need(18);[['Fecha',M],['Concepto',M+62],['Categoría',M+262],['Cuenta',M+362],['Importe',RW]].forEach(([t,x],i)=>D.text(x,y,t,{size:9,bold:1,color:mute,align:i===4?'right':undefined}));y+=6;D.line(M,y,RW,y);y+=12;
  for(const t of T.slice(0,2000)){need(15);const d=pd(t.d);D.text(M,y,`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`,{size:9});D.text(M+62,y,D.fit(t.n||cat(t.c).n,9,190),{size:9});D.text(M+262,y,D.fit(cat(t.c).n,9,92),{size:9,color:mute});D.text(M+362,y,D.fit(acc(t.ac).n,9,90),{size:9,color:mute});D.text(RW,y,(t.t==='in'?'+':'-')+f(t.a),{size:9,align:'right',color:t.t==='in'?green:red});y+=14}
  return D.bytes()}
async function exportPdfFile(R){let b;try{b=exportPdf(R)}catch(e){console.error(e);snack('No se pudo crear el PDF');return}const file=new File([b],`nerito-informe-${today()}.pdf`,{type:'application/pdf'});
  try{await shareFile(file,'Informe de Nerito');snack('Informe PDF listo')}catch(e){if(e&&e.name==='AbortError')return;snack('No se pudo guardar el PDF')}}

/* ---------- eventos de esta parte ---------- */
let facc='';
document.addEventListener('click',e=>{const b=e.target.closest('[data-fa]');if(!b)return;const [k,a,c]=b.dataset.fa.split(':');hap();
  if(k==='acnew')acctSheet();else if(k==='acedit')acctSheet(a);else if(k==='acall')acctsSheet();
  else if(k==='acdel'){if(b.dataset.arm&&Date.now()-b.dataset.arm<4000)delAcct(a);else{b.dataset.arm=Date.now();b.textContent='Toca otra vez: sus movimientos pasan a otra cuenta'}}
  else if(k==='acmov'){facc=a;fcat='';per='all';filt='all';q='';tab='list';close();render();scrollTo(0,0)}
  else if(k==='trf')trfSheet(a);
  else if(k==='trdel'){const x=state.trf.find(z=>z.id===a);state.trf=state.trf.filter(z=>z.id!==a);save();close();render();if(x){lastUndo=()=>{state.trf.push(x);save();render()};snack('Traspaso eliminado',1)}}
  else if(k==='recs')recSheet();else if(k==='recnew')recEdit();else if(k==='recedit')recEdit(a);
  else if(k==='dnew')debtEdit();else if(k==='dedit')debtEdit(a);else if(k==='dview')debtView(a);else if(k==='dpay')debtPay(a);
  else if(k==='dpall'){$('#dp-a').value=String(a).replace('.',',')}
  else if(k==='ddel'){if(b.dataset.arm&&Date.now()-b.dataset.arm<4000){state.debts=state.debts.filter(x=>x.id!==a);for(const r of state.rec)if(r.dbt===a)delete r.dbt;save();close();render();snack('Eliminada. Los movimientos ya anotados se quedan')}else{b.dataset.arm=Date.now();b.textContent='¿Seguro? Toca otra vez'}}
  else if(k==='dpdel'){const x=state.debts.find(z=>z.id===a);if(!x)return;const p=x.p.find(z=>z.id===c);x.p=x.p.filter(z=>z.id!==c);if(p&&p.tx)state.tx=state.tx.filter(t=>t.id!==p.tx);save();render();debtView(a);snack('Pago quitado')}
  else if(k==='drec'){const x=state.debts.find(z=>z.id===a);if(!x)return;const c_=debtCalc(x),last=c_.P.length?c_.P[c_.P.length-1].d:'',base=last&&last.slice(0,7)>=today().slice(0,7)?shiftM(today().slice(0,7),1):today().slice(0,7),day=pd(x.d||today()).getDate();
    let nx=dayIn(base,day);if(nx<today())nx=dayIn(shiftM(base,1),day);
    state.rec.push({id:nid(),t:x.k==='owe'?'out':'in',a:x.q,c:x.k==='owe'?'deudas':'otrosin',n:(x.k==='owe'?'Cuota ':'Cobro ')+x.n,ac:x.ac,u:'m',ev:1,day,nx,dbt:x.id});save();render();debtView(a);snack(`La cuota se anotará sola, la primera el ${dLbl(nx)}`)}
  else if(k==='stats')openStats();
  else if(k==='back'){tab=statsPrev&&statsPrev!=='stats'?statsPrev:'home';render();scrollTo(0,0)}
  else if(k==='rng'){stR=a;if(a==='c'&&!stA){const R=rangeOf('m');stA=R.a;stB=R.b}render()}
  else if(k==='sty'){stY=+a;const y=scrollY;render();scrollTo(0,y)}
  else if(k==='gocat'){fcat=a;const R=rangeOf(stR,stA,stB);per=R.a.slice(0,7)===R.b.slice(0,7)?R.a.slice(0,7):'all';filt='all';q='';facc='';tab='list';render();scrollTo(0,0)}
  else if(k==='exp'){const R=expRange(c);if(a==='xlsx')exportXlsx(R);else if(a==='csv')exportCsv(R);else exportPdfFile(R)}
  else if(k==='expsheet')expSheet();
  else if(k==='godebt'){tab='goals';render();setTimeout(()=>{const el=$('#deudas');if(el)el.scrollIntoView({behavior:'smooth'})},60)}
  else if(k==='expr'){expR=a;expSheet()}
});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='st-a'||t.id==='st-b'){stA=$('#st-a').value;stB=$('#st-b').value;if(stA&&stB)render()}
  else if(t.id==='facc'){facc=t.value;render()}
  else if(t.id==='tx-rf'){const w=$('#tx-rew');if(w)w.hidden=!t.value}
});

/* =====================================================================
   NERITO INTELLIGENCE (SIMULACIÓN): responde con reglas y plantillas
   sobre los datos del propio dispositivo. No llama a ninguna API.
   ===================================================================== */
let aiMsgs=null,aiBusy=false,aiPrev='home';
const AIQ=['Vacílame','¿Cuánto he gastado este mes?','¿En qué gasto más?','Resumen de la semana','¿Cómo acabaré el mes?','¿Puedo permitirme algo de 300 €?','Quiero ahorrar 1.000 € para el verano','Dame consejos','¿Cuánto pago en suscripciones?','¿Cuáles son mis hábitos?','¿Cuánto llevo en restaurantes?'];
let MESF_=null;const MESF={findIndex:fn=>(MESF_=MESF_||MES.map(m=>fold(m))).findIndex(fn)};
const aiF=v=>f(v).replace(',00 €',' €');
function aiNum(q){const m=String(q).replace(/(\d)\.(\d{3})(?!\d)/g,'$1$2').match(/(\d+(?:[.,]\d{1,2})?)\s*(k|mil)?\b/i);if(!m)return 0;let v=parseFloat(m[1].replace(',','.'));if(m[2])v*=1000;return v}
function aiPeriod(q){const t=today(),cm=t.slice(0,7),y=+t.slice(0,4);
  if(/\bhoy\b/.test(q))return{a:t,b:t,l:'hoy'};if(/\bayer\b/.test(q)){const d=addD(t,-1);return{a:d,b:d,l:'ayer'}}
  if(/semana pasada/.test(q)){const m=addD(monday(t),-7);return{a:m,b:addD(m,6),l:'la semana pasada'}}
  if(/(esta|la) semana|semanal/.test(q))return{a:monday(t),b:t,l:'esta semana'};
  if(/mes pasado|ultimo mes|anterior/.test(q)){const m=shiftM(cm,-1);return{a:m+'-01',b:dayIn(m,31),l:'el mes pasado'}}
  const n=q.match(/ultimos (\d+) meses/);if(n){const k=+n[1];return{a:shiftM(cm,1-k)+'-01',b:t,l:`los últimos ${k} meses`}}
  if(/ano pasado/.test(q))return{a:(y-1)+'-01-01',b:(y-1)+'-12-31',l:`el año ${y-1}`};
  if(/(este|el|al|del) ano|anual|en lo que va de ano/.test(q))return{a:y+'-01-01',b:t,l:'este año'};
  const mi=MESF.findIndex(m=>new RegExp('\\b'+m+'\\b').test(q));if(mi>=0){let yy=y;if(mi+1>+cm.slice(5))yy--;const m=yy+'-'+pad(mi+1);return{a:m+'-01',b:dayIn(m,31),l:`en ${MES[mi]}`}}
  return{a:cm+'-01',b:t,l:'este mes',def:1}}
function aiCatX(q,ty){for(const [k,c] of Object.entries(CAT)){if(ty&&c.t!==ty)continue;const n=fold(c.n);if(n.length>2&&(q.includes(n)||q.includes(n.replace(/s$/,''))))return k}return null}
function aiCat(q,ty){const x=aiCatX(q,ty);if(x)return x;
  const SY=[[/comer fuera|restaurant|bares?\b|cenas?\b|cafes?\b/,'comida'],[/super|compra de casa|mercadona|lidl|carrefour/,'super'],[/coche|gasolina|transporte|metro|bus\b|taxi|uber/,'transporte'],[/casa|alquiler|luz|agua|hogar/,'casa'],[/ocio|cine|fiesta|planes/,'ocio'],[/ropa|compras|amazon/,'compras'],[/salud|farmacia|medic/,'salud'],[/suscrip|netflix|spotify|plataformas/,'subs'],[/nomina|sueldo|salario/,'nomina'],[/deuda|prestamo|cuota/,'deudas']];
  for(const [r,k] of SY)if(r.test(q)&&CAT[k]&&(!ty||CAT[k].t===ty))return k;return null}
function aiConcept(q){const W=q.split(/[^a-z0-9ñ]+/).filter(w=>w.length>=4&&!/^(cuanto|cuanta|gastado|gastos|gasto|este|esta|mes|semana|llevo|pasado|pasada|ano|todo|hecho|para|sobre|dime|quiero|ahora)$/.test(w));
  for(const w of W){const L=state.tx.filter(t=>fold(t.n).includes(w));if(L.length)return{w,L}}return null}
const aiBars=(E,tot)=>{const mx=E.length?E[0][1]:1;return E.map(([k,v])=>`<div class="hb"><span class="ci" style="background:${cat(k).c}">${catIc(k)}</span><span><span class="nm"><span>${esc(cat(k).n)}</span><span class="lbl">${tot?Math.round(v/tot*100)+' %':''}</span></span><span class="tr"><i style="width:${(v/mx*100).toFixed(1)}%;background:${cat(k).c}"></i></span></span><span class="rt">${f0(v)}</span></div>`).join('')};
const aiBtn=(l,attr)=>`<button class="aiact" ${attr}>${l}</button>`;
function byCat(R,ty){const by={};for(const t of state.tx)if(t.t===ty&&inR(t.d,R))by[t.c]=(by[t.c]||0)+t.a;return Object.entries(by).sort((a,b)=>b[1]-a[1])}
function avgSave(){const cm=today().slice(0,7);let s=0,n=0;for(let k=1;k<=3;k++){const m=shiftM(cm,-k),x=monthSum(m);if(x.i||x.o){s+=x.i-x.o;n++}}return n?s/n:0}
function catAvg(k,months=3){const cm=today().slice(0,7);let s=0,n=0;for(let i=1;i<=months;i++){const m=shiftM(cm,-i);if(state.tx.some(t=>t.d.slice(0,7)===m)){n++;s+=budSpent(k,m)}}return n?s/n:0}

/* ---------- insights: alertas, hábitos, consejos ---------- */
function aiAlerts(){const L=[],t=today(),cm=t.slice(0,7),day=+t.slice(8),dim=+dayIn(cm,31).slice(8);
  for(const x of budList(cm)){if(x.pc>=100)L.push({lv:'r',t:`Te has pasado en ${cat(x.k).n}`,d:`${f(x.sp)} de ${f0(x.b)}. Si frenas aquí, el resto del mes sigue en verde.`});
    else if(x.pc>=80)L.push({lv:'a',t:`${cat(x.k).n} al ${Math.round(x.pc)} %`,d:`Te quedan ${f(x.b-x.sp)} y faltan ${dim-day} días: unos ${f((x.b-x.sp)/Math.max(1,dim-day))} al día.`});
    else if(x.pc>day/dim*100+25&&x.sp>20)L.push({lv:'a',t:`${cat(x.k).n} va rápido`,d:`Llevas el ${Math.round(x.pc)} % del presupuesto y solo ha pasado el ${Math.round(day/dim*100)} % del mes.`})}
  const F=fcMonth();if(F.bal<0)L.push({lv:'r',t:'Este mes puedes acabar en negativo',d:`Calculo que gastarás ${f0(F.out)} e ingresarás ${f0(F.inc)}: te faltarían ${f0(-F.bal)}.`});
  for(const [k,v] of byCat({a:cm+'-01',b:t},'out')){const av=catAvg(k);if(av>20&&v>av*1.3&&v-av>25)L.push({lv:'a',t:`Más ${cat(k).n.toLowerCase()} de lo normal`,d:`Llevas ${f0(v)} y tu media es ${f0(av)} al mes.`});if(L.length>8)break}
  for(const r of state.rec)for(const d of recOcc(r,addD(t,1),addD(t,3)))if(r.t==='out'&&r.a>=30)L.push({lv:'i',t:`${r.n}: ${f(r.a)} ${d===addD(t,1)?'mañana':'el '+dLbl(d)}`,d:`Se anota solo de ${esc(acc(r.ac).n)}. Saldo ahora: ${f0(acBal(r.ac))}.`});
  for(const a of accts())if(acBal(a.id)<0&&a.ty!=='tarjeta')L.push({lv:'r',t:`${a.n} está en negativo`,d:`Saldo ${sg(acBal(a.id))}. Puedes hacer un traspaso desde otra cuenta.`});
  for(const g of state.goals)if(g.dl&&g.s<g.t){const days=(pd(g.dl)-pd(t))/864e5,need=(g.t-g.s)/Math.max(1,days/30.44),sv=avgSave();if(days>0&&sv>0&&need>sv)L.push({lv:'a',t:`${g.n} no llega a tiempo`,d:`Necesitas ${f0(need)} al mes y ahorras unos ${f0(sv)}. Mueve la fecha o sube el ritmo.`})}
  const sm=state.tx.filter(x=>x.t==='out'&&x.d.slice(0,7)===cm&&x.a<6);if(sm.length>=8)L.push({lv:'i',t:`${sm.length} gastos pequeños este mes`,d:`Suman ${f(sm.reduce((s,x)=>s+x.a,0))}. Los cafés y caprichos también cuentan.`});
  return L}
function aiHabits(){const R={a:addD(today(),-89),b:today()},O=state.tx.filter(t=>t.t==='out'&&inR(t.d,R));if(O.length<5)return null;
  const W=[0,0,0,0,0,0,0];for(const t of O)W[(pd(t.d).getDay()+6)%7]+=t.a;const wd=['lunes','martes','miércoles','jueves','viernes','sábados','domingos'],mi=W.indexOf(Math.max(...W)),we=W[5]+W[6],tot=W.reduce((a,b)=>a+b,0);
  const fr=new Map();for(const t of O){const k=fold(t.n||cat(t.c).n);const x=fr.get(k)||{n:t.n||cat(t.c).n,k:0,v:0};x.k++;x.v+=t.a;fr.set(k,x)}const top=[...fr.values()].sort((a,b)=>b.k-a.k)[0];
  const days=new Set(O.map(t=>t.d)).size,avg=tot/O.length,big=[...O].sort((a,b)=>b.a-a.a)[0];
  return{mi:wd[mi],wePc:Math.round(we/tot*100),top,days,avg,big,n:O.length,free:90-days}}
function aiTips(){const T=[],cm=today().slice(0,7);
  const subs=state.rec.filter(r=>r.t==='out'&&!r.off&&!recDone(r)&&(r.c==='subs'||/netflix|spotify|hbo|disney|prime|gym|gimnasio|icloud/i.test(r.n))),sm=subs.reduce((s,r)=>s+recMonthly(r),0);
  if(sm>0)T.push({t:'Revisa tus suscripciones',d:`Pagas ${f(sm)} al mes en ${subs.length} ${subs.length===1?'suscripción':'suscripciones'} (${f0(sm*12)} al año). Quitar una que no uses es ahorro fácil.`,b:aiBtn('Ver recurrentes','data-fa="recs"')});
  const E=byCat({a:shiftM(cm,-3)+'-01',b:dayIn(shiftM(cm,-1),31)},'out').filter(([k])=>!['casa','deudas'].includes(k));if(E.length){const [k,v]=E[0],m=v/3,cut=Math.round(m*.15/5)*5||5;
    T.push({t:`Recorta un poco ${cat(k).n.toLowerCase()}`,d:`Es donde más gastas (aparte de casa): unos ${f0(m)} al mes. Bajarlo un 15 % son ${f0(cut)} al mes y ${f0(cut*12)} al año.`,b:(state.budgets||{})[k]?'':aiBtn(`Presupuesto de ${f0(Math.round(m*.85/10)*10)}`,`data-ai="bud:${k}:${Math.round(m*.85/10)*10}"`)})}
  const H=aiHabits();if(H&&H.wePc>=40)T.push({t:'Ojo con los fines de semana',d:`El ${H.wePc} % de tu gasto variable cae en sábado y domingo. Planear el finde con un tope ayuda mucho.`});
  const sv=avgSave(),inc=varAvg().i+state.rec.filter(r=>r.t==='in'&&!r.off).reduce((s,r)=>s+recMonthly(r),0);
  if(inc>0){const rate=sv/inc;if(rate<.1)T.push({t:'Págate primero',d:`Ahorras alrededor del ${Math.max(0,Math.round(rate*100))} % de lo que ingresas. Prueba a apartar un 10 % (${f0(inc*.1)}) nada más cobrar, con un traspaso a una cuenta de ahorro.`,b:aiBtn('Hacer traspaso','data-fa="trf"')});
    else T.push({t:'Vas bien ahorrando',d:`Guardas cerca del ${Math.round(rate*100)} % de lo que ingresas (${f0(sv)} al mes). Si lo metes en una hucha con fecha, verás cuándo llegas.`,b:aiBtn('Nueva hucha','data-act="newgoal"')})}
  const D=state.debts.filter(x=>x.k==='owe'&&+x.r>0).map(x=>({x,c:debtCalc(x)})).filter(z=>z.c.left>0).sort((a,b)=>b.x.r-a.x.r)[0];
  if(D)T.push({t:`Amortiza ${D.x.n}`,d:`Es tu deuda con más interés (${String(D.x.r).replace('.',',')} %). Cada euro que adelantas ahí te ahorra intereses: quedan ${f0(D.c.ti)} por pagar.`,b:aiBtn('Ver deuda',`data-fa="dview:${esc(D.x.id)}"`)});
  if(!Object.keys(state.budgets||{}).length)T.push({t:'Pon un par de presupuestos',d:'Con un límite en tus 2 categorías más altas te aviso al llegar al 80 % y al pasarte.',b:aiBtn('Crear presupuesto','data-act="newbud"')});
  return T}
function aiWeek(){const t=today(),a=monday(t),L=daysR({a,b:t}),pa=addD(a,-7),pb=addD(pa,L-1),A=sumR({a,b:t}),B=sumR({a:pa,b:pb}),E=byCat({a,b:t},'out'),big=state.tx.filter(x=>x.t==='out'&&inR(x.d,{a,b:t})).sort((x,y)=>y.a-x.a)[0];
  const noSpend=[...Array(L)].map((_,i)=>addD(a,i)).filter(d=>!state.tx.some(x=>x.t==='out'&&x.d===d)).length;
  return `<p><b>Tu semana hasta hoy</b> (${L} ${L===1?'día':'días'}): has gastado <b>${aiF(A.o)}</b>${B.o?`, ${A.o>B.o?`${f0(A.o-B.o)} más`:`${f0(B.o-A.o)} menos`} que a estas alturas de la semana pasada`:''}.${A.i?` Han entrado ${aiF(A.i)}.`:''}</p>
  ${E.length?`<p>Donde más: <b>${esc(cat(E[0][0]).n)}</b> (${f0(E[0][1])}).${big?` El gasto más grande fue «${esc(big.n||cat(big.c).n)}», ${aiF(big.a)}.`:''}</p>${aiBars(E.slice(0,4),A.o)}`:''}
  <p>${noSpend?`Has tenido <b>${noSpend} ${noSpend===1?'día':'días'} sin gastar</b>. ¡Así me gusta!`:'Has gastado todos los días: ¿probamos un día sin gastar?'}</p>`}
function aiMonth(m){m=m||today().slice(0,7);const cur=m===today().slice(0,7),R={a:m+'-01',b:cur?today():dayIn(m,31)},S=sumR(R),P=sumR({a:shiftM(m,-1)+'-01',b:dayIn(shiftM(m,-1),cur?+today().slice(8):31)}),E=byCat(R,'out'),F=cur?fcMonth():null,rate=S.i>0?Math.round((S.i-S.o)/S.i*100):0;
  return `<p><b>${cur?'Tu mes hasta hoy':'Resumen de '+mLbl(m)}</b>: entran ${aiF(S.i)}, salen ${aiF(S.o)}, ${S.i-S.o>=0?`te quedan <b>${aiF(S.i-S.o)}</b> (${rate} % ahorrado)`:`vas <b>${aiF(S.o-S.i)} por debajo</b>`}.</p>
  ${P.o&&Math.abs(S.o-P.o)/P.o<3?`<p>Frente al mes anterior ${cur?'a la misma altura ':''}has gastado ${S.o>P.o?`un <b>${Math.round((S.o-P.o)/P.o*100)} % más</b>`:`un <b>${Math.round((P.o-S.o)/P.o*100)} % menos</b>`}.</p>`:''}
  ${E.length?aiBars(E.slice(0,5),S.o):''}${F?`<p>Si sigues así, acabarás el mes con <b>${sg0(F.bal)}</b>.</p>`:''}`}

/* ---------- motor de respuestas ---------- */
function aiAnswer(raw){const q=fold(raw).replace(/[¿?¡!.,]/g,' ').replace(/\s+/g,' ').trim(),P=aiPeriod(q),amt=aiNum(raw),A=[];
  if(!state.tx.length&&!/hola|ayuda|que puedes/.test(q))return{h:'<p>Aún no tienes movimientos, así que no puedo sacar mucho. Apunta tus gastos de unos días y pregúntame otra vez.</p>',a:[aiBtn('Añadir gasto','data-add="out"')]};
  if(/vacilame|vacila|picame|roast|critica(me)? mis gastos/.test(q))return vacRoast();
  if(/^(hola|buenas|hey|que tal|buenos dias|buenas tardes)\b/.test(q))return{h:`<p>¡Hola! Soy Nerito 💰. Me sé todos tus movimientos de memoria: pregúntame cuánto gastas, cómo acabarás el mes, si puedes permitirte algo o cómo llegar a un objetivo.</p>`};
  if(/que (puedes|sabes) hacer|ayuda|como funcionas/.test(q))return{h:`<p>Puedo:</p><ul><li>Decirte cuánto gastas o ingresas, por categoría, concepto o fechas.</li><li>Hacerte resúmenes de la semana y del mes.</li><li>Predecir cómo acabarás el mes y el año.</li><li>Darte consejos y avisarte de cosas raras.</li><li>Simular una compra o un objetivo de ahorro.</li></ul>`};
  if(/calculadora|interes compuesto|inflacion|50 ?30 ?20|fondo de emergencia|colchon|gasto hormiga|gastos hormiga|(cuota|simula\w*|calcula\w*) (de )?(un |una |mi )?(prestamo|hipoteca|credito)/.test(q)){
    const k=/interes compuesto/.test(q)?'ci':/inflacion/.test(q)?'inf':/50 ?30 ?20/.test(q)?'r50':/emergencia|colchon/.test(q)?'em':/hormiga/.test(q)?'hor':/prestamo|hipoteca|credito/.test(q)?'loan':'';
    return{h:k?`<p>Para eso tienes la calculadora <b>«${CALC[k].n}»</b>. ${CALC[k].d} La relleno con tus datos${amt?` y con los ${aiF(amt)}`:''} para que solo cambies lo que quieras.</p>`:'<p>Tengo calculadoras de interés compuesto, inflación, regla 50/30/20, fondo de emergencia, préstamos, metas de ahorro y gastos hormiga.</p>',a:[k?aiBtn('Abrir calculadora',`data-calc="open:${k}${amt?':'+amt:''}"`):aiBtn('Ver calculadoras','data-calc="all"')]}}
  /* simulador de compras */
  if(/(puedo permitir|me puedo (comprar|permitir|gastar)|si (me )?compro|si gasto|comprarme|capricho|me lo compro|deberia comprar)/.test(q)){
    if(!amt)return{h:'<p>¿De cuánto sería? Dime por ejemplo «¿puedo permitirme unas zapatillas de 120 €?».</p>'};
    const F=fcMonth(),after=F.bal-amt,sv=avgSave(),tot=totBal(),ns=Object.values((state.budgets||{})).length,wk=sv>0?Math.ceil(amt/(sv/4.345)):0;
    const ok=after>=0&&tot-amt>0,thing=(raw.match(/(?:unas?|un|el|la|los|las)\s+([^0-9€]{3,40}?)\s+(?:de|por|que cuesta)\s+\d/i)||[])[1];
    return{h:`<p>${ok?(after>F.bal*.5?'✅ <b>Sí, sin problema.</b>':'🟡 <b>Puedes, pero va justo.</b>'):'🔴 <b>Ahora mismo no te lo recomiendo.</b>'}</p>
    <div class="kpis"><div><small>Te quedaría este mes</small><b class="${after<0?'out':''}">${sg0(after)}</b></div><div><small>Saldo total después</small><b>${sg0(tot-amt)}</b></div></div>
    <p>${thing?`Comprar ${esc(thing.trim())} `:'Gastar '}${aiF(amt)} es el ${F.inc>0?Math.round(amt/F.inc*100):'—'} % de lo que ingresas este mes.${sv>0?` Con tu ritmo de ahorro (${f0(sv)} al mes) lo recuperas en unas <b>${wk} ${wk===1?'semana':'semanas'}</b>.`:''}</p>
    ${!ok&&sv>0?`<p>Si lo quieres de verdad, guardando ${f0(Math.ceil(amt/3))} al mes lo tienes en 3 meses.</p>`:''}`,a:[aiBtn(ok?'Anotar el gasto':'Crear hucha para esto',ok?'data-add="out"':`data-ai="goal:${amt}:3:${esc((thing||'Capricho').trim().slice(0,30))}"`)]}}
  /* simulador de objetivos */
  if(/(ahorrar|juntar|reunir|objetivo|meta)\b/.test(q)&&amt){const t=today();let mo=0;const mm=q.match(/en (\d+) (mes|meses|ano|anos)/);if(mm)mo=+mm[1]*(mm[2].startsWith('a')?12:1);
    else{const mi=MESF.findIndex(m=>q.includes(m));const vi=/verano|vacaciones/.test(q)?6:/navidad/.test(q)?11:/semana santa|primavera/.test(q)?3:-1;const tm=mi>=0?mi:vi;if(tm>=0){const now=pd(t);mo=(tm-now.getMonth()+12)%12||12}}
    if(!mo)mo=12;const per=amt/mo,sv=avgSave(),dl=ds(new Date(pd(t).getFullYear(),pd(t).getMonth()+mo,1)),name=(raw.match(/para (?:el |la |un |una )?([a-záéíóúñ ]{3,25})/i)||[])[1];
    return{h:`<p>Para juntar <b>${aiF(amt)}</b> en ${mo===1?'1 mes':mo+' meses'} (hacia ${MES[pd(dl).getMonth()]} de ${dl.slice(0,4)}) necesitas <b>${f0(Math.ceil(per))} al mes</b>, unos ${f0(Math.ceil(per/4.345))} a la semana.</p>
    <p>${sv>0?(per<=sv?`Ahorras unos ${f0(sv)} al mes, así que <b>es realista</b> 💪.`:`Ahorras unos ${f0(sv)} al mes: te faltarían ${f0(per-sv)} al mes. Podrías alargar el plazo a ${Math.ceil(amt/sv)} meses o recortar en lo que más gastas.`):'Ahora mismo no te sobra dinero a final de mes, así que habría que recortar algo para llegar.'}</p>`,
    a:[aiBtn('Crear la hucha',`data-ai="goal:${amt}:${mo}:${esc((name&&!/verano|navidad/i.test(name)?name:(name||'Mi objetivo')).trim().slice(0,30))}"`)]}}
  if(/resumen|como (me )?ha ido|como voy/.test(q)){if(/semana/.test(q))return{h:aiWeek()};const mi=MESF.findIndex(m=>q.includes(m));if(/mes pasado/.test(q))return{h:aiMonth(shiftM(today().slice(0,7),-1))};if(mi>=0){const p=aiPeriod(q);return{h:aiMonth(p.a.slice(0,7))}}return{h:aiMonth(),a:[aiBtn('Ver estadísticas','data-fa="stats"')]}}
  if(/acabar|acabare|fin de mes|final de mes|previs|predic|cuanto ahorrare|terminare|me quedara/.test(q)){
    if(/ano/.test(q)){const y=today().slice(0,4),S=sumR({a:y+'-01-01',b:today()}),N=fcNext(12-+today().slice(5,7)),F=fcMonth(),rest=N.reduce((s,x)=>s+x.bal,0),tot=S.i-S.o+(F.bal-(F.i-F.o))+rest;
      return{h:`<p>En lo que va de año llevas <b>${sg0(S.i-S.o)}</b> de ahorro. Si sigues igual, cerrarás ${y} con unos <b>${sg0(tot)}</b> ahorrados y un saldo total de <b>${sg0(N.length?N[N.length-1].s:F.tot)}</b>.</p>`,a:[aiBtn('Ver previsión','data-fa="stats"')]}}
    const F=fcMonth();return{h:`<p>Calculo que acabarás ${MES[+today().slice(5,7)-1]} con <b>${sg0(F.bal)}</b> ${F.bal>=0?'de sobra':'en contra'}.</p><div class="kpis"><div><small>Ingresos previstos</small><b class="in">${f0(F.inc)}</b></div><div><small>Gastos previstos</small><b class="out">${f0(F.out)}</b></div></div>
    <p>Llevas ${f0(F.o)} gastados, faltan ${f0(F.ro)} de recurrentes y unos ${f0(F.vo)} de gasto del día a día para los ${F.left} días que quedan. Saldo total previsto: <b>${sg0(F.tot)}</b>.</p>`,a:[aiBtn('Próximos 6 meses','data-fa="stats"')]}}
  if(/consejo|recomienda|recomendacion|ahorrar mas|como ahorro|ayudame a ahorrar|mejorar/.test(q)){const T=aiTips();return{h:T.length?T.map(x=>`<div class="aitip"><b>${esc(x.t)}</b><p>${x.d}</p>${x.b||''}</div>`).join(''):'<p>Lo estás haciendo muy bien. Sigue apuntando y te iré avisando.</p>'}}
  if(/alerta|aviso|algo raro|preocup|problema/.test(q)){const L=aiAlerts();return{h:L.length?L.map(x=>`<div class="aitip ${x.lv}"><b>${esc(x.t)}</b><p>${x.d}</p></div>`).join(''):'<p>Todo en orden: ningún presupuesto en rojo ni gastos raros. 😌</p>'}}
  if(/habito|costumbre|patron|como gasto|en que dia/.test(q)){const H=aiHabits();if(!H)return{h:'<p>Necesito unos cuantos gastos más para ver tus hábitos.</p>'};
    return{h:`<p>En los últimos 90 días:</p><ul><li>Gastas más los <b>${H.mi}</b>, y el <b>${H.wePc} %</b> cae en fin de semana.</li><li>Lo que más repites: <b>${esc(H.top.n)}</b> (${H.top.k} veces, ${f0(H.top.v)}).</li><li>Tu gasto medio es de <b>${aiF(H.avg)}</b> por movimiento, ${H.n} en total.</li><li>Has tenido <b>${H.free} días sin gastar</b>.</li><li>El gasto más grande: «${esc(H.big.n||cat(H.big.c).n)}», ${aiF(H.big.a)}.</li></ul>`}}
  if(/suscrip|netflix|spotify|fijos|recurrente/.test(q)){const su=/suscrip|netflix|spotify/.test(q),R_=state.rec.filter(r=>r.t==='out'&&!r.off&&!recDone(r)&&(!su||r.c==='subs'||/netflix|spotify|hbo|disney|prime|gym|gimnasio|icloud|movil|internet/i.test(r.n))),m=R_.reduce((s,r)=>s+recMonthly(r),0);
    if(su&&!R_.length){const L=state.tx.filter(t=>t.t==='out'&&t.c==='subs'&&t.d>=addD(today(),-62));const v=L.reduce((a,t)=>a+t.a,0);return{h:L.length?`<p>No tienes suscripciones como recurrentes, pero en los últimos 2 meses has pagado <b>${aiF(v)}</b> en Suscripciones:</p><ul>${L.slice(0,6).map(t=>`<li>${esc(t.n||'Suscripción')}: ${aiF(t.a)}</li>`).join('')}</ul><p>Si las creas como recurrentes, te las anoto solas y te aviso antes de cada cobro.</p>`:'<p>No veo suscripciones. ¡Mejor para tu hucha!</p>',a:[aiBtn('Crear recurrente','data-fa="recnew"')]}}
    return{h:R_.length?`<p>Tienes <b>${R_.length} ${su?(R_.length===1?'suscripción':'suscripciones'):(R_.length===1?'gasto fijo':'gastos fijos')}</b> que suman <b>${aiF(m)} al mes</b> (${f0(m*12)} al año):</p><ul>${R_.sort((a,b)=>recMonthly(b)-recMonthly(a)).slice(0,8).map(r=>`<li>${esc(r.n)}: ${aiF(r.a)} · ${freqTxt(r).toLowerCase()}</li>`).join('')}</ul>`:'<p>No tienes gastos fijos apuntados. Si pagas alguna suscripción, créala como recurrente y te la anoto sola.</p>',a:[aiBtn('Ver recurrentes','data-fa="recs"')]}}
  if(/deuda|prestamo|debo|me deben/.test(q)){const D=state.debts;if(!D.length)return{h:'<p>No tienes deudas ni préstamos apuntados. ¡Bien!</p>',a:[aiBtn('Apuntar una','data-fa="dnew"')]};
    return{h:`<ul>${D.map(x=>{const c=debtCalc(x),e=debtEnd(x,c);return `<li><b>${esc(x.n)}</b>: ${x.k==='owe'?'debes':'te deben'} ${aiF(c.left)}${e?`, acabas hacia ${e}`:''}${x.k==='owe'&&c.ti?` (quedan ${f0(c.ti)} de intereses)`:''}.</li>`}).join('')}</ul>`}}
  if(/saldo|cuanto tengo|dinero tengo|cuentas|banco/.test(q))return{h:`<p>Tienes <b>${sg(totBal())}</b> entre todas tus cuentas:</p><ul>${accts().map(a=>`<li>${esc(a.n)}: ${sg(acBal(a.id))}</li>`).join('')}</ul>`};
  if(/compar|respecto|que el mes pasado|vs/.test(q))return{h:aiMonth(),a:[aiBtn('Ver comparativas','data-fa="stats"')]};
  if(/en que gasto|donde (se va|gasto)|gasto mas|mas gasto|categoria/.test(q)){const E=byCat(P,'out'),tot=E.reduce((s,x)=>s+x[1],0);
    return{h:E.length?`<p>${P.l[0].toUpperCase()+P.l.slice(1)} lo que más se lleva es <b>${esc(cat(E[0][0]).n)}</b>, con ${aiF(E[0][1])} (${Math.round(E[0][1]/tot*100)} %).</p>${aiBars(E.slice(0,5),tot)}`:`<p>No hay gastos ${P.l}.</p>`}}
  const isIn=/ingres|cobr|gane|ganado|entrado|nomina|sueldo/.test(q)&&!/gast/.test(q);
  if(isIn||/gast|pague|pagado|llevo|cuanto/.test(q)){const ty=isIn?'in':'out',kx=aiCatX(q,ty),C0=kx?null:aiConcept(q),k=kx||(C0?null:aiCat(q,ty)),C=k?null:C0;let L=state.tx.filter(t=>t.t===ty&&inR(t.d,P));
    if(k)L=L.filter(t=>t.c===k);else if(C)L=L.filter(t=>fold(t.n).includes(C.w));const s=L.reduce((a,t)=>a+t.a,0),what=k?` en ${cat(k).n.toLowerCase()}`:C?` en «${esc(C.w)}»`:'';
    const pr=prevR(P),ps=state.tx.filter(t=>t.t===ty&&inR(t.d,pr)&&(!k||t.c===k)&&(!C||fold(t.n).includes(C.w))).reduce((a,t)=>a+t.a,0);
    if(!s&&C){const last=state.tx.filter(t=>fold(t.n).includes(C.w)).sort((x,y)=>y.d.localeCompare(x.d))[0];return{h:`<p>No veo nada en «${esc(C.w)}» ${P.l}.${last?` La última vez fue el ${dLbl(last.d)}: ${esc(last.n)}, ${aiF(last.a)}.`:''}</p>`}}
    let h=`<p>${P.l[0].toUpperCase()+P.l.slice(1)} ${ty==='in'?'has ingresado':'has gastado'}${what} <b>${aiF(s)}</b>${L.length?` en ${L.length} ${L.length===1?'movimiento':'movimientos'}`:''}.${ps?` En el periodo anterior fueron ${aiF(ps)} (${s>=ps?'+':'−'}${Math.abs(Math.round((s-ps)/ps*100))} %).`:''}</p>`;
    if(k&&ty==='out'){const b=budEff(k,today().slice(0,7));if(b&&P.def)h+=`<p>Tu presupuesto es de ${f0(b)}: te quedan ${sg(b-s)}.</p>`;else if(!b&&s>0)A.push(aiBtn('Ponerle presupuesto',`data-ai="bud:${k}:${Math.ceil(s/10)*10}"`))}
    if(!k&&!C&&ty==='out'){const E=byCat(P,'out');if(E.length)h+=aiBars(E.slice(0,4),s)}
    if(L.length&&L.length<=6&&(k||C))h+=`<ul>${[...L].sort((a,b)=>b.d.localeCompare(a.d)).map(t=>`<li>${dLbl(t.d)} · ${esc(t.n||cat(t.c).n)}: ${aiF(t.a)}</li>`).join('')}</ul>`;
    return{h,a:A}}
  return{h:`<p>Mmm, esa todavía no me la sé 🤔. Prueba a preguntarme algo como:</p>`,chips:['¿Cuánto he gastado en restaurantes este mes?','¿Cómo acabaré el mes?','Dame consejos','¿Puedo permitirme algo de 150 €?']}}

/* ---------- pantalla ---------- */
const aiBubble=m=>m.me?`<div class="aim me"><div class="aib">${esc(m.t)}</div></div>`:`<div class="aim"><img src="nerito.webp" alt="" width="34" height="34" class="aiav"><div class="aib">${m.h}${m.a&&m.a.length?`<div class="aiacts">${m.a.join('')}</div>`:''}${m.chips?`<div class="aichips">${m.chips.map(c=>`<button data-aiq="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}</div></div>`;
function aiInit(){if(aiMsgs)return;const L=aiAlerts(),n=new Date().getHours(),hi=n<14?'¡Buenos días!':n<21?'¡Buenas tardes!':'¡Buenas noches!';
  aiMsgs=[aiVac()?{h:`<p>${hi} Soy <b>Nerito</b>, en <b>modo vacile</b> 😏. Me sé tus cuentas de memoria y hoy vengo picante. ¿Qué quieres saber?</p>`,chips:['Vacílame','¿En qué gasto más?']}:{h:`<p>${hi} Soy <b>Nerito</b> y me conozco tus cuentas de memoria. ${L.length?`Tengo ${L.length===1?'un aviso':L.length+' avisos'} para ti.`:'Todo está tranquilo por aquí.'} ¿Qué quieres saber?</p>`,chips:L.length?[`Ver ${L.length===1?'el aviso':'los avisos'}`,'Resumen de la semana']:['Resumen de la semana','Dame consejos']}]}
function vAI(){aiInit();
  return `<header class="top"><button class="navb g" data-ai="back" aria-label="Volver">${ic('left')}</button><h1>Nerito</h1><span class="aibeta">IA · prueba</span></header>
  <p class="note aidisc">Versión de prueba: Nerito responde con reglas sobre los datos de este móvil, sin enviar nada fuera. Así se vería la versión con IA.</p>
  ${aiToneBar()}
  <section class="aichat" id="aimsgs" aria-live="polite">${aiMsgs.map(aiBubble).join('')}${aiBusy?'<div class="aim"><img src="nerito.webp" alt="" width="34" height="34" class="aiav"><div class="aib aityp"><i></i><i></i><i></i></div></div>':''}</section>
  <div class="aisug">${AIQ.map(c=>`<button data-aiq="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <form class="aicomp g" id="aiform"><input id="aiin" maxlength="200" autocomplete="off" placeholder="Pregúntale a Nerito…" aria-label="Pregunta para Nerito" enterkeyhint="send"><button type="submit" aria-label="Enviar">${ic('right')}</button></form>`}
function aiPaint(){const box=$('#aimsgs');if(!box)return;box.innerHTML=aiMsgs.map(aiBubble).join('')+(aiBusy?'<div class="aim"><img src="nerito.webp" alt="" width="34" height="34" class="aiav"><div class="aib aityp"><i></i><i></i><i></i></div></div>':'');
  const last=box.lastElementChild;if(last)last.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function aiAsk(text){text=String(text||'').trim().slice(0,200);if(!text||aiBusy)return;{const g=gmS();g.ai[today()]=1;g.asked=1;save();setTimeout(()=>{if(checkAll())save()},2200)}aiInit();aiMsgs.push({me:1,t:text});aiBusy=true;aiPaint();
  let ans;try{ans=aiAnswer(text);if(aiVac()&&!/vacilame|vacila|picame|roast/.test(fold(text))&&state.tx.length)ans=Object.assign({},ans,{h:ans.h+`<p class="aivac">😏 ${vacFor(text)}</p>`})}catch(e){console.error(e);ans={h:'<p>Uy, me he liado con las cuentas. ¿Me lo preguntas de otra forma?</p>'}}
  setTimeout(()=>{aiBusy=false;aiMsgs.push(ans);if(aiMsgs.length>40)aiMsgs.splice(1,aiMsgs.length-40);aiPaint();hap()},500+Math.min(900,ans.h.length*1.2))}
function openAI(q){if(tab!=='ai')aiPrev=tab==='stats'||tab==='settings'?'home':tab;tab='ai';close();render();scrollTo(0,0);if(q)aiAsk(q)}
function aiCard(){if(state.sample&&!state.tx.length)return '';const L=aiAlerts();
  return `<button class="g card linkcard aihome" data-ai="open"><span class="ci"><img src="nerito.webp" alt="" width="30" height="30"></span><span><b>Pregúntale a Nerito <span class="aibeta">IA</span></b><small>${L.length?esc(L[0].t):'Resúmenes, consejos y «¿me lo puedo permitir?»'}</small></span>${ic('right')}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ai],[data-aiq]');if(!b)return;if(b.dataset.aiq){aiAsk(b.dataset.aiq);return}const [k,a,c,d]=b.dataset.ai.split(':');hap();
  if(k==='open')openAI();else if(k==='back'){tab=aiPrev||'home';render();scrollTo(0,0)}
  else if(k==='goal'){const t=+a,mo=+c||3,dl=ds(new Date(new Date().getFullYear(),new Date().getMonth()+mo,1));state.goals.push({id:nid(),n:(d||'Mi objetivo').replace(/[<>]/g,'').slice(0,40)||'Mi objetivo',t,s:0,dl});checkAll();save();snack(`Hucha creada: ${f0(t)} para ${MES[pd(dl).getMonth()]}`);aiMsgs.push({h:`<p>¡Hecho! Tienes la hucha en Planes. Te iré diciendo si vas a buen ritmo 💰</p>`,a:[aiBtn('Ver Planes','data-tab="goals"')]});aiPaint()}
  else if(k==='bud'&&CAT[a]){state.budgets=state.budgets||{};state.budgets[a]=+c;save();snack(`Presupuesto de ${f0(+c)} para ${cat(a).n}`);aiMsgs.push({h:`<p>Listo: ${esc(cat(a).n)} tiene ahora un límite de ${f0(+c)} al mes. Te aviso al llegar al 80 %.</p>`});aiPaint()}
});
document.addEventListener('submit',e=>{if(e.target.id!=='aiform')return;e.preventDefault();const i=$('#aiin');aiAsk(i.value);i.value=''});

/* =====================================================================
   GAMIFICACIÓN AVANZADA: misiones diarias, semanales y mensuales,
   retos de ahorro, racha de meses en verde y logros nuevos.
   Todo gira alrededor de ahorrar y llevar el control.
   ===================================================================== */
let mtab='d';
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
function gmS(){const g=state.gm=state.gm&&typeof state.gm==='object'?state.gm:{};for(const k of['ms','ai','st'])if(typeof g[k]!=='object'||!g[k])g[k]={};if(!g.since)g.since=today();g.mdone=+g.mdone||0;g.svDone=+g.svDone||0;g.budok=+g.budok||0;if(!Array.isArray(state.svr))state.svr=[];if(state.svr.some(r=>!SVT[r.k]))state.svr=state.svr.filter(r=>SVT[r.k]);return g}
const perD=d=>({k:'d',a:d,b:d,key:d}),perW=d=>{const m=monday(d);return{k:'w',a:m,b:addD(m,6),key:'w'+m}},perM=d=>{const m=d.slice(0,7);return{k:'m',a:m+'-01',b:dayIn(m,31),key:m}};
const outIn=(a,b,flt)=>state.tx.filter(t=>t.t==='out'&&t.d>=a&&t.d<=b&&(!flt||flt(t))).reduce((s,t)=>s+t.a,0);
const dayAvg=()=>{const v=varAvg();return v.n?v.o/30.44:0};
const noSpendDays=(a,b)=>{let n=0;for(let d=a;d<=b&&d<today();d=addD(d,1))if(state.act.includes(d)&&!state.tx.some(t=>t.t==='out'&&t.d===d&&!t.rec))n++;return n};
/* misiones: v = progreso actual; end = se decide al acabar el periodo con ok() */
const MDAY=[
{id:'d_log',n:'Anota un movimiento hoy',x:15,goal:1,i:'list',v:P=>state.act.includes(P.a)?1:0},
{id:'d_con',n:'Anota 2 movimientos con concepto',x:20,goal:2,i:'list',v:P=>state.tx.filter(t=>ds(new Date(t.ts))===P.a&&(t.n||'').trim()).length},
{id:'d_save',n:'Aporta algo a una hucha',x:20,goal:1,i:'pig',can:()=>state.goals.some(g=>g.s<g.t),v:P=>state.contrib.filter(c=>c.d===P.a&&!c.rnd).length},
{id:'d_avg',n:P=>`Gasta hoy menos de ${f0(Math.max(1,Math.round(dayAvg())))}`,x:25,goal:1,i:'target',end:1,can:()=>dayAvg()>=3,
  v:P=>outIn(P.a,P.b,t=>!t.rec),txt:P=>`Llevas ${f(outIn(P.a,P.b,t=>!t.rec))} hoy, sin contar fijos. Tienes que anotar algo para que cuente.`,ok:P=>state.act.includes(P.a)&&outIn(P.a,P.b,t=>!t.rec)<=Math.max(1,Math.round(dayAvg()))},
{id:'d_nero',n:'Pregúntale algo a Nerito',x:10,goal:1,i:'star',v:P=>gmS().ai[P.a]?1:0},
{id:'d_stats',n:'Echa un ojo a tus estadísticas',x:10,goal:1,i:'invers',v:P=>gmS().st[P.a]?1:0}];
const MWEEK=()=>[...CH.map(h=>({id:h.id,n:h.n,x:h.x,goal:h.goal,u:h.u,i:h.i,v:P=>h.v(P.a),ch:1})),
{id:'w_free',n:'Ten 2 días sin gastar',x:60,goal:2,u:'días',i:'flame',v:P=>noSpendDays(P.a,P.b),txt:()=>'Días en los que anotas algo pero no gastas nada (sin contar fijos).'},
{id:'w_less',n:'Gasta menos que la semana pasada',x:70,goal:1,i:'invers',end:1,v:P=>outIn(P.a,P.b),txt:P=>`Llevas ${f0(outIn(P.a,P.b))}. La semana pasada: ${f0(outIn(addD(P.a,-7),addD(P.b,-7)))}.`,ok:P=>{const a=outIn(P.a,P.b),b=outIn(addD(P.a,-7),addD(P.b,-7));return b>0&&a<b&&state.act.some(d=>d>=P.a&&d<=P.b)}}];
const MMONTH=[
{id:'m_green',n:'Cierra el mes en verde',x:120,goal:1,i:'invers',end:1,v:P=>{const x=monthSum(P.a.slice(0,7));return x.i-x.o},txt:P=>{const x=monthSum(P.a.slice(0,7));return `Ahora vas ${sg0(x.i-x.o)}. Ingresa más de lo que gastas.`},ok:P=>{const x=monthSum(P.a.slice(0,7));return x.o>0&&x.i>x.o}},
{id:'m_rate',n:'Ahorra el 10 % de lo que ingresas',x:150,goal:1,i:'pig',end:1,v:P=>0,txt:P=>{const x=monthSum(P.a.slice(0,7));return `Ahora vas por el ${x.i>0?Math.max(0,Math.round((x.i-x.o)/x.i*100)):0} %.`},ok:P=>{const x=monthSum(P.a.slice(0,7));return x.i>0&&(x.i-x.o)/x.i>=.1}},
{id:'m_bud',n:'Cumple todos tus presupuestos',x:150,goal:1,i:'target',end:1,can:()=>budList(today().slice(0,7)).length>0,v:P=>0,txt:P=>{const L=budList(P.a.slice(0,7)),o=L.filter(x=>x.pc>100).length;return o?`Te has pasado en ${o} de ${L.length}.`:`De momento vas bien en los ${L.length}.`},ok:P=>{const L=budList(P.a.slice(0,7));const ok=L.length>0&&L.every(x=>x.pc<=100);if(ok)gmS().budok++;return ok}},
{id:'m_setbud',n:'Pon un presupuesto a una categoría',x:60,goal:1,i:'target',can:()=>!budList(today().slice(0,7)).length,v:P=>budList(P.a.slice(0,7)).length?1:0},
{id:'m_days',n:'Registra 20 días este mes',x:100,goal:20,u:'días',i:'cal',v:P=>state.act.filter(d=>d>=P.a&&d<=P.b).length},
{id:'m_goal',n:'Aporta 50 € a tus huchas',x:80,goal:50,u:'€',i:'pig',v:P=>state.contrib.filter(c=>c.d>=P.a&&c.d<=P.b&&!c.rnd).reduce((s,c)=>s+c.a,0)}];
function pickM(pool,key,n,fixed){const f=pool.filter(m=>fixed.includes(m.id)),r=pool.filter(m=>!fixed.includes(m.id)&&(!m.can||m.can()));const out=[...f];let h=hsh(key);while(out.length<n&&r.length){out.push(r.splice(h%r.length,1)[0]);h=Math.floor(h/3)+hsh(key+out.length)}return out}
function missions(k,d){d=d||today();if(k==='d'){const P=perD(d);return{P,L:pickM(MDAY,P.key,3,['d_log'])}}
  if(k==='w'){const P=perW(d);return{P,L:pickM(MWEEK(),P.key,4,['days','tx','save'])}}
  const P=perM(d);return{P,L:pickM(MMONTH,P.key,3,[budList(today().slice(0,7)).length?'m_bud':'m_setbud'])}}
const mKey=(P,m)=>P.key+':'+m.id;
const mDone=(P,m)=>m.ch?!!state.ch[P.a+':'+m.id]:gmS().ms[mKey(P,m)]===1;
const mFail=(P,m)=>gmS().ms[mKey(P,m)]===-1;
const mName=(m,P)=>typeof m.n==='function'?m.n(P):m.n;
function checkMissions(silent){if(state.sample)return 0;const g=gmS(),t=today();let n=0;
  for(const k of['d','w','m']){const {P,L}=missions(k);for(const m of L){if(m.ch||m.end||mDone(P,m))continue;if(m.v(P)>=m.goal){g.ms[mKey(P,m)]=1;g.mdone++;n++;grant(m.x,'Misión: '+mName(m,P),silent)}}
    /* misiones que se deciden al acabar el periodo anterior */
    const prevDay=k==='d'?addD(t,-1):k==='w'?addD(monday(t),-1):addD(t.slice(0,7)+'-01',-1),pv=missions(k,prevDay);
    if(pv.P.a<g.since)continue;
    for(const m of pv.L){if(!m.end||g.ms[mKey(pv.P,m)])continue;const ok=m.ok(pv.P);g.ms[mKey(pv.P,m)]=ok?1:-1;if(ok){g.mdone++;n++;grant(m.x,'Misión cumplida: '+mName(m,pv.P),silent)}}}
  for(const k in g.ai)if(k<addD(t,-7))delete g.ai[k];for(const k in g.st)if(k<addD(t,-7))delete g.st[k];
  return n}
function mRow(P,m){const done=mDone(P,m),fail=mFail(P,m),v=m.v(P),pc=m.end?(done?100:0):Math.min(100,v/m.goal*100);
  return `<div class="ch ${done?'done':''} ${fail?'fail':''}"><span class="ci">${ic(m.i)}</span><div><div class="h2" style="margin:0"><b>${esc(mName(m,P))}</b>${done?'<span class="done-tag">Hecha</span>':fail?'<span class="lbl">No salió</span>':`<span class="lbl">+${m.x} XP</span>`}</div>
  ${m.end?`<small class="lbl">${esc(m.txt?m.txt(P):'')} Se decide al acabar ${P.k==='d'?'el día':P.k==='w'?'la semana':'el mes'}.</small>`:`<div class="bar"><i style="width:${pc}%"></i></div><small class="lbl">${Math.round(Math.min(v,m.goal)*100)/100} de ${m.goal}${m.u?' '+m.u:''}${m.txt?' · '+esc(m.txt(P)):''}</small>`}</div></div>`}
function missionsCard(){const t=today(),{P,L}=missions(mtab),done=L.filter(m=>mDone(P,m)).length,left=mtab==='d'?'Hasta medianoche':mtab==='w'?(()=>{const l=7-((pd(t).getDay()+6)%7);return l===1?'Último día':'Quedan '+l+' días'})():(()=>{const l=+dayIn(t.slice(0,7),31).slice(8)-+t.slice(8)+1;return l===1?'Último día':'Quedan '+l+' días'})();
  const cnt=k=>{const x=missions(k);return x.L.filter(m=>mDone(x.P,m)).length+'/'+x.L.length};
  return `<section class="g card" id="misiones"><div class="h2"><h2>Misiones</h2><span class="lbl">${left}</span></div>
  <div class="seg" style="margin-bottom:6px">${[['d','Hoy'],['w','Semana'],['m','Mes']].map(([k,l])=>`<button data-gm="mt:${k}" class="${mtab===k?'on':''}">${l} <small class="lbl">${cnt(k)}</small></button>`).join('')}</div>
  ${L.map(m=>mRow(P,m)).join('')}
  <p class="note" style="margin-top:6px">${done===L.length?'¡Todas hechas! Vuelve mañana para nuevas misiones.':'Las misiones cambian cada día, semana y mes. Dan XP y monedas.'}</p></section>`}
function dayMissionsLeft(){const {P,L}=missions('d');return{left:L.filter(m=>!mDone(P,m)&&!m.end).length,tot:L.length,done:L.filter(m=>mDone(P,m)).length}}

/* ---------- racha de meses en verde ---------- */
function greenStreak(){const ms=[...new Set(state.tx.map(t=>t.d.slice(0,7)))].sort(),cm=today().slice(0,7);let cur=0,best=0,run=0,prev=null;
  for(const m of ms){if(m>=cm)continue;const x=monthSum(m),ok=x.o>0&&x.i>x.o;if(ok){run=prev&&shiftM(prev,1)===m?run+1:1;best=Math.max(best,run);prev=m}else{run=0;prev=null}}
  let m=shiftM(cm,-1);while(true){const x=monthSum(m);if(x.o>0&&x.i>x.o){cur++;m=shiftM(m,-1)}else break}return{cur,best}}

/* ---------- retos de ahorro ---------- */
const SVT={
nocat:{n:'Días sin…',d:'No gastes nada en una categoría durante unos días. Ideal para restaurantes, compras u ocio.',x:d=>d>=90?600:d>=60?400:d>=30?250:d>=14?150:80,i:'flame'},
cut:{n:'Recorta un 20 %',d:'Este mes gasta en una categoría un 20 % menos que tu media de los últimos 3 meses.',x:()=>200,i:'target'},
cap:{n:'Semana de gasto mínimo',d:'Durante 7 días, gasta menos de lo que tú decidas (sin contar gastos fijos).',x:()=>120,i:'minus'},
w52:{n:'Reto de las 52 semanas',d:'La semana 1 apartas 1 €, la 2, 2 €… y así hasta la 52. Al final del año, 1.378 € ahorrados.',x:()=>500,i:'pig'}};
function svrInfo(r){const t=today(),e=r.end,tEnd=t>e?e:t,c=r.c?cat(r.c).n:'';
  if(r.k==='nocat'){const hit=state.tx.filter(x=>x.t==='out'&&x.c===r.c&&x.d>=r.st&&x.d<=tEnd);const days=Math.round((pd(e)-pd(r.st))/864e5)+1,gone=Math.min(days,Math.round((pd(tEnd)-pd(r.st))/864e5)+1);
    return{t:`${days} días sin ${c.toLowerCase()}`,pc:gone/days*100,s:hit.length?`Fallado el ${dLbl(hit[0].d)}: ${esc(hit[0].n||c)}`:`Día ${gone} de ${days}`,fail:hit.length>0,ok:!hit.length&&t>e}}
  if(r.k==='cut'){const sp=outIn(r.st,tEnd,x=>x.c===r.c);return{t:`${c} por debajo de ${f0(r.a)}`,pc:Math.min(100,sp/r.a*100),s:`Llevas ${f0(sp)} de ${f0(r.a)} · tu media era ${f0(r.a/.8)}`,fail:sp>r.a,ok:sp<=r.a&&t>e,bad:1}}
  if(r.k==='cap'){const sp=outIn(r.st,tEnd,x=>!x.rec);return{t:`Menos de ${f0(r.a)} en 7 días`,pc:Math.min(100,sp/r.a*100),s:`Llevas ${f(sp)} · hasta el ${dLbl(e)}`,fail:sp>r.a,ok:sp<=r.a&&t>e,bad:1}}
  if(r.k==='w52'){const g=state.goals.find(x=>x.id===r.g);if(!g)return{t:'Reto de las 52 semanas',pc:0,s:'La hucha del reto ya no existe',fail:true};const wk=Math.min(52,Math.floor((pd(tEnd)-pd(r.st))/(7*864e5))+1),exp=wk*(wk+1)/2;
    return{t:`52 semanas · semana ${wk}`,pc:Math.min(100,g.s/1378*100),s:`Llevas ${f0(g.s)} de 1.378 € · ${g.s>=exp?'vas al día':`esta semana toca llegar a ${f0(exp)}`}`,ok:g.s>=1378,give:g.id}}
  return{t:'',pc:0,s:''}}
function svrCheck(silent){if(state.sample)return 0;const g=gmS();let n=0;for(const r of state.svr){if(r.done||r.fail)continue;const I=svrInfo(r);if(I.fail){r.fail=today();if(!silent)toast(`<span>Reto «${esc(I.t)}» no superado. ¡Otra vez será!</span>`)}else if(I.ok){r.done=today();g.svDone++;n++;grant(SVT[r.k].x(r.days||0),'Reto superado: '+I.t,silent);if(!silent)toast(`${ic('trophy')}<span>¡Reto superado! ${esc(I.t)}</span>`,'lv')}}return n}
function svrCard(){const A=state.svr.filter(r=>!r.done&&!r.fail),H=state.svr.filter(r=>r.done||r.fail).slice(-3).reverse();
  return `<section class="g card" id="retos"><div class="h2"><h2>Retos de ahorro</h2><button data-gm="svnew">Nuevo</button></div>
  ${A.length?A.map(r=>{const I=svrInfo(r);return `<div class="ch ${I.bad&&I.pc>=80?'warn':''}"><span class="ci">${ic(SVT[r.k].i)}</span><div><div class="h2" style="margin:0"><b>${I.t}</b><span class="lbl">+${SVT[r.k].x(r.days||0)} XP</span></div><div class="bar"><i style="width:${I.pc}%;${I.bad&&I.pc>=80?'background:#ff9f0a':''}"></i></div><small class="lbl">${I.s}</small>
    <div class="svact">${I.give?`<button data-give="${esc(I.give)}">Aportar</button>`:''}<button data-gm="svstop:${esc(r.id)}">Abandonar</button></div></div></div>`}).join('')
   :`<p class="note" style="margin-top:0">Ponte un reto: una semana sin comer fuera, recortar las compras este mes o el clásico de las 52 semanas. Si lo superas, ganas XP y monedas.</p><button class="btn" data-gm="svnew" style="margin-top:4px">Elegir un reto</button>`}
  ${H.length?`<div class="lbl" style="margin:10px 0 2px">Últimos</div>${H.map(r=>{const I=svrInfo(r);return `<div class="fcl"><span>${r.done?'✅':'❌'} ${I.t}</span><span class="lbl">${dLbl(r.done||r.fail)}</span></div>`}).join('')}`:''}</section>`}
function svrSheet(k){if(!k){open(`<h3>Elige un reto</h3><p class="note" style="margin-top:0">Solo puedes tener uno de cada tipo a la vez.</p>
  <div class="g card slist" style="padding:2px 14px">${Object.entries(SVT).map(([kk,v])=>{const on=state.svr.some(r=>r.k===kk&&!r.done&&!r.fail);return `<button class="srow" data-gm="svpick:${kk}" ${on?'disabled style="opacity:.45"':''}><span class="ci" style="background:var(--blue)">${ic(v.i)}</span><span><b>${v.n}${on?' · en marcha':''}</b><small>${v.d}</small></span>${ic('right')}</button>`}).join('')}</div>
  <button class="btn ghost" data-act="close">Cancelar</button>`);return}
  const v=SVT[k],cats=Object.entries(CAT).filter(([kk,c])=>c.t==='out'&&!['casa','deudas'].includes(kk)&&!(state.catHide||{})[kk]),U=catUse('out');cats.sort((a,b)=>(U[b[0]]||0)-(U[a[0]]||0));
  const avgW=Math.round(dayAvg()*7/5)*5||100;
  open(`<form id="svf"><h3>${v.n}</h3><p class="note" style="margin-top:0">${v.d}</p>
  ${k==='nocat'||k==='cut'?`<span class="flbl">Categoría</span><div class="chips">${cats.map(([kk,c],i)=>`<label class="chip"><input type="radio" name="c" value="${kk}" ${i===0?'checked':''}><span class="ci" style="background:${c.c}">${catIc(kk)}</span>${esc(c.n)}</label>`).join('')}</div>`:''}
  ${k==='nocat'?`<span class="flbl">Duración (días)</span><div class="seg" style="margin-bottom:12px">${[7,14,30,60,90].map((d,i)=>`<label><input type="radio" name="d" value="${d}" ${i===0?'checked':''}><span>${d}</span></label>`).join('')}</div>`:''}
  ${k==='cap'?`<label class="flbl" for="sv-a">Máximo en 7 días</label><div class="amt" style="margin-top:0"><input id="sv-a" inputmode="decimal" value="${avgW}" aria-label="Máximo"><span>€</span></div><p class="note" style="margin:-8px 4px 8px">Te propongo un poco menos de lo que sueles gastar en una semana.</p>`:''}
  ${k==='w52'?(()=>{const G=state.goals.filter(g=>g.s<g.t);return `<span class="flbl">Hucha</span><select class="field" id="sv-g">${k==='w52'?'<option value="">Crear la hucha «Reto 52 semanas»</option>':''}${G.map(g=>`<option value="${esc(g.id)}">${esc(g.n)}</option>`).join('')}</select>`})():''}
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">Empezar reto · +${v.x(7)} XP</button><button class="btn ghost" type="button" data-gm="svnew">Volver</button></form>`);
  $('#svf').addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(e.target),t=today(),r={id:nid(),k,st:t};
    if(k==='nocat'){r.c=fd.get('c');r.days=+fd.get('d')||7;r.end=addD(t,r.days-1)}
    else if(k==='cut'){r.c=fd.get('c');const av=catAvg(r.c);if(av<10){$('#err').textContent='En esa categoría casi no gastas: elige otra.';return}r.a=Math.round(av*.8);r.st=t.slice(0,7)+'-01';r.end=dayIn(t.slice(0,7),31)}
    else if(k==='cap'){const a=numIn($('#sv-a').value);if(!(a>0)){$('#err').textContent='Pon un importe.';return}r.a=a;r.end=addD(t,6)}
    else{let gid=$('#sv-g').value;if(!gid){gid=nid();state.goals.push({id:gid,n:'Reto 52 semanas',t:1378,s:0})}r.g=gid;r.end=addD(t,52*7-1)}
    state.svr.push(r);checkAll();save();close();render();hap('success');snack('¡Reto en marcha! Suerte 💪')})}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-gm]');if(!b)return;const [k,a]=b.dataset.gm.split(':');hap();
  if(k==='mt'){mtab=a;const y=scrollY;render();scrollTo(0,y)}
  else if(k==='go'){tab='game';sub='res';try{localStorage.setItem(K+'-sub','res')}catch(_){}close();render();setTimeout(()=>{const el=$('#misiones');if(el)el.scrollIntoView({behavior:'smooth'})},60)}
  else if(k==='svnew')svrSheet();else if(k==='svpick')svrSheet(a);
  else if(k==='svstop'){if(b.dataset.arm&&Date.now()-b.dataset.arm<4000){state.svr=state.svr.filter(r=>r.id!==a);save();render();snack('Reto abandonado')}else{b.dataset.arm=Date.now();b.textContent='¿Seguro?'}}
});

/* ---------- calculadoras financieras ---------- */
I.calc=P('M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8v3H8zM8.5 14h.01M12 14h.01M15.5 14h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01');
const CNEED=['super','transporte','casa','salud','deudas'];
function cM3(){const cm=today().slice(0,7);let M=[1,2,3].map(k=>shiftM(cm,-k)).filter(m=>state.tx.some(t=>t.d.slice(0,7)===m));if(!M.length)M=[cm];
  const by={},n=M.length;let i=0,o=0;for(const t of state.tx){if(!M.includes(t.d.slice(0,7)))continue;if(t.t==='in')i+=t.a;else{o+=t.a;by[t.c]=(by[t.c]||0)+t.a}}
  for(const k in by)by[k]/=n;const need=CNEED.reduce((s,k)=>s+(by[k]||0),0);return{n,i:i/n,o:o/n,need,want:o/n-need,by}}
const cRnd=(v,s=10)=>Math.max(0,Math.round(v/s)*s);
const cNum=v=>String(v).replace('.',',');
const CALC={
ci:{n:'Interés compuesto',d:'Cuánto crece lo que ahorras si le sacas un interés.',i:'invers',f:()=>[['c','Dinero que pones al empezar',1000,'€'],['m','Lo que añades cada mes',Math.min(300,cRnd(avgSave()))||100,'€'],['r','Interés anual',4,'%'],['y','Años',10,'']]},
inf:{n:'Inflación',d:'Cuánto valdrá tu dinero dentro de unos años.',i:'coin',f:()=>[['a','Importe',1000,'€'],['p','Inflación anual (ajústala)',2.5,'%'],['y','Años',10,'']]},
r50:{n:'Regla 50/30/20',d:'Reparte tu sueldo: 50 % necesidades, 30 % caprichos, 20 % ahorro. Y cómo lo haces tú.',i:'list',f:()=>[['i','Ingresos al mes',cRnd(cM3().i)||1500,'€']]},
em:{n:'Fondo de emergencia',d:'El colchón para imprevistos: entre 3 y 6 meses de gastos básicos.',i:'salud',f:()=>{const X=cM3();return[['g','Gastos básicos al mes',cRnd(X.need||X.o)||900,'€'],['mo','Meses de colchón',6,''],['h','Lo que ya tienes',0,'€'],['s','Lo que puedes apartar al mes',cRnd(avgSave())||100,'€']]}},
loan:{n:'Préstamo o hipoteca',d:'Cuota al mes y cuánto pagas de intereses.',i:'deudas',f:()=>[['a','Importe',10000,'€'],['r','Interés (TIN anual)',7,'%'],['n','Plazo en meses',48,'']]},
meta:{n:'¿Cuándo llego a mi meta?',d:'Cuánto tardas en juntar una cantidad con lo que apartas al mes.',i:'target',f:()=>[['t','Quiero juntar',3000,'€'],['h','Ya tengo',0,'€'],['s','Aparto al mes',cRnd(avgSave())||150,'€'],['r','Interés anual (opcional)',0,'%']]},
hor:{n:'Gasto hormiga',d:'Lo que suman los pequeños gastos de cada día: el café, el snack, el bus…',i:'compras',f:()=>[['a','Lo que gastas cada vez',3,'€'],['fq','Cada cuánto',0,'sel'],['y','Años',10,''],['r','Si lo invirtieras, interés anual',4,'%']]}};
let calcK='';
function calcField([k,l,v,u]){if(u==='sel')return `<label class="flbl" for="cf-${k}">${l}</label><select class="field" id="cf-${k}" name="${k}"><option value="365">Cada día</option><option value="260">Cada día laborable</option><option value="52">Cada semana</option><option value="12">Cada mes</option></select>`;
  return `<label class="flbl" for="cf-${k}">${l}${u?' ('+u+')':''}</label><input class="field" id="cf-${k}" name="${k}" inputmode="decimal" autocomplete="off" value="${cNum(v)}">`}
function calcSheet(k,pre){calcK=k||'';if(!k){open(`<h3>Calculadoras</h3><p class="note" style="margin-top:0">Haz números antes de decidir. Rellenan solas lo que pueden con tus datos.</p>
  <div class="g card slist">${Object.entries(CALC).map(([kk,v])=>`<button class="srow" data-calc="open:${kk}"><span class="ci" style="background:var(--blue)">${ic(v.i)}</span><span><b>${v.n}</b><small>${v.d}</small></span>${ic('right')}</button>`).join('')}</div>
  <button class="btn ghost" data-act="close">Cerrar</button>`);return}
  const C=CALC[k];gmS().calc=(gmS().calc||0)+1;
  open(`<form id="calcf" onsubmit="return false"><h3>${C.n}</h3><p class="note" style="margin-top:0">${C.d}</p>${C.f().map((x,i)=>i===0&&pre>0?[x[0],x[1],pre,x[3]]:x).map(calcField).join('')}
  <div id="calcout" aria-live="polite"></div><button class="btn ghost" type="button" data-calc="list">Otras calculadoras</button></form>`);calcRun()}
function cFV(c,m,r,n){/* r mensual */return r?c*Math.pow(1+r,n)+m*(Math.pow(1+r,n)-1)/r:c+m*n}
function calcRun(){const fm=$('#calcf'),o=$('#calcout');if(!fm||!o)return;const V={};for(const el of fm.querySelectorAll('[name]'))V[el.name]=el.tagName==='SELECT'?+el.value:numIn(el.value||'0');
  const k=calcK,bad=t=>`<p class="note" style="color:var(--red)">${t}</p>`,kp=a=>`<div class="kpis" style="margin:4px 0 10px">${a.map(([l,v,c])=>`<div><small>${l}</small><b class="${c||''}">${v}</b></div>`).join('')}</div>`;let h='';
  if(k==='ci'){const y=Math.min(60,Math.round(V.y)),r=V.r/100/12;if(!(y>0))return o.innerHTML=bad('Pon cuántos años.');const fv=cFV(V.c,V.m,r,y*12),put=V.c+V.m*y*12,pts=[];for(let a=0;a<=y;a++)pts.push(['Año '+a,r2(cFV(V.c,V.m,r,a*12))]);
    h=kp([['Tendrás',f0(fv)],['Pones tú',f0(put)],['Intereses',f0(fv-put),'in'],['Crecimiento',put>0?'+'+Math.round((fv-put)/put*100)+' %':'—']])+lineChart(pts,{aria:'Crecimiento',col:'var(--green)'})+
    `<p class="note">${fv-put>put*.5?'Fíjate: con el tiempo, los intereses empiezan a generar sus propios intereses. Por eso cuanto antes empieces, mejor.':'Cuantos más años, más se nota: los intereses también generan intereses.'} Es un cálculo orientativo con un interés fijo: no es una recomendación de inversión y ninguna rentabilidad está garantizada.</p>`}
  else if(k==='inf'){const p=V.p/100,y=V.y;if(!(y>0))return o.innerHTML=bad('Pon cuántos años.');const pw=V.a/Math.pow(1+p,y),need=V.a*Math.pow(1+p,y);
    h=kp([['Comprarás lo que hoy',f0(pw),'out'],['Para comprar lo mismo',f0(need)]])+`<p class="note">Con una inflación del ${cNum(V.p)} % al año, en ${y} ${y===1?'año':'años'} tu dinero pierde un <b>${Math.round((1-pw/V.a)*100)} %</b> de su valor si lo tienes parado. Para que no pierda, tendría que darte al menos un ${cNum(V.p)} % al año.</p>`}
  else if(k==='r50'){const X=cM3(),I_=V.i;if(!(I_>0))return o.innerHTML=bad('Pon tus ingresos.');const has=state.tx.length>0,sv=Math.max(0,X.i-X.o);
    const row=(l,pc,me,good)=>{const t=I_*pc/100,ok=me==null?null:good(me,t);return `<div class="c50"><div class="c50h"><b>${l} · ${pc} %</b><b>${f0(t)}</b></div>${me==null?'':`<div class="bar"><i style="width:${Math.min(100,t?me/t*100:0).toFixed(1)}%;background:${ok?'var(--green)':'#ff9f0a'}"></i></div><small class="lbl">Tú: ${f0(me)} al mes (${I_>0?Math.round(me/I_*100):0} %) ${ok?'✅':'⚠️'}</small>`}</div>`};
    h=row('Necesidades',50,has?X.need:null,(m,t)=>m<=t)+row('Caprichos',30,has?X.want:null,(m,t)=>m<=t)+row('Ahorro',20,has?sv:null,(m,t)=>m>=t)+
    `<p class="note">${has?`Tus datos son la media de ${X.n===1?'este mes':'los últimos '+X.n+' meses'}. `:''}Cuento como necesidades: ${CNEED.map(c=>cat(c).n.toLowerCase()).join(', ')}. El resto de gastos son caprichos.${has&&sv<I_*.2?` Para llegar al 20 % te faltan unos <b>${f0(I_*.2-sv)} al mes</b>: empieza por lo que más gastas en caprichos.`:''}</p>`}
  else if(k==='em'){const tg=V.g*V.mo,left=Math.max(0,tg-V.h),mo=V.s>0?Math.ceil(left/V.s):0;if(!(tg>0))return o.innerHTML=bad('Pon tus gastos básicos y los meses.');
    const dl=mo?ds(new Date(pd(today()).getFullYear(),pd(today()).getMonth()+mo,1)):'';
    h=kp([['Tu colchón ideal',f0(tg)],['Te falta',f0(left),left?'out':'in']])+`<p class="note">${!left?'¡Ya lo tienes! Guárdalo aparte y úsalo solo para imprevistos de verdad.':V.s>0?`Apartando ${f0(V.s)} al mes lo tienes en <b>${mo} ${mo===1?'mes':'meses'}</b> (hacia ${MES[pd(dl).getMonth()]} de ${dl.slice(0,4)}).`:'Pon cuánto puedes apartar al mes y te digo cuándo lo tendrás.'} Lo ideal es tenerlo en una cuenta aparte a la que puedas acceder en el día.</p>
    ${left&&mo?`<button class="btn" type="button" data-calc="goal:${Math.round(tg)}:${Math.min(mo,120)}:${Math.round(V.h)}:Fondo de emergencia">Crear la hucha «Fondo de emergencia»</button>`:''}`}
  else if(k==='loan'){const n=Math.round(V.n),r=V.r/100/12;if(!(V.a>0&&n>0))return o.innerHTML=bad('Pon el importe y el plazo.');const q=r?V.a*r/(1-Math.pow(1+r,-n)):V.a/n,tot=q*n,int=tot-V.a;
    const X=cM3();h=kp([['Cuota al mes',f(q)],['Intereses',f0(int),'out'],['Pagas en total',f0(tot)],['Plazo',n>=24&&n%12===0?n/12+' años':n+' meses']])+
    `<p class="note">Cada 100 € que te prestan te cuestan ${f(int/V.a*100)} de intereses.${X.i>0?` La cuota es el <b>${Math.round(q/X.i*100)} %</b> de lo que ingresas al mes${q/X.i>.35?': por encima del 35 % se considera arriesgado.':'.'}`:''} Es un cálculo con cuota fija (sistema francés) y sin comisiones: el banco te dará la TAE, que incluye gastos y suele ser algo mayor.</p>`}
  else if(k==='meta'){const left=Math.max(0,V.t-V.h),r=V.r/100/12;if(!(V.t>0))return o.innerHTML=bad('Pon cuánto quieres juntar.');if(!left)return o.innerHTML='<p class="note">¡Ya lo tienes! 🎉</p>';
    let mo=0;if(V.s>0||r>0&&V.h>0){let v=V.h;while(v<V.t&&mo<600){v=v*(1+r)+V.s;mo++}if(mo>=600)mo=0}
    const per12=r?(V.t-V.h*Math.pow(1+r,12))*r/(Math.pow(1+r,12)-1):left/12,dl=mo?ds(new Date(pd(today()).getFullYear(),pd(today()).getMonth()+mo,1)):'';
    h=kp([['Lo tendrás en',mo?(mo<24?mo+' '+(mo===1?'mes':'meses'):(mo/12).toFixed(1).replace('.',',').replace(',0','')+' años'):'—'],['Hacia',mo?MES[pd(dl).getMonth()]+' '+dl.slice(0,4):'—']])+
    `<p class="note">${mo?'':'Con eso no llegas: aumenta lo que apartas al mes. '}Para tenerlo en un año necesitas apartar <b>${f0(Math.max(0,per12))} al mes</b>.${avgSave()>0?` Ahora ahorras unos ${f0(avgSave())} al mes.`:''}</p>
    ${mo?`<button class="btn" type="button" data-calc="goal:${Math.round(V.t)}:${Math.min(mo,120)}:${Math.round(V.h)}:Mi meta">Crear la hucha</button>`:''}`}
  else if(k==='hor'){const yr=V.a*V.fq,y=Math.max(1,Math.round(V.y)),r=V.r/100/12,inv=cFV(0,yr/12,r,y*12);if(!(V.a>0))return o.innerHTML=bad('Pon cuánto gastas cada vez.');
    h=kp([['Al mes',f0(yr/12)],['Al año',f0(yr),'out'],[`En ${y} ${y===1?'año':'años'}`,f0(yr*y),'out'],['Si lo invirtieras',f0(inv),'in']])+
    `<p class="note">Un gasto de ${f(V.a)} parece poca cosa, pero en ${y} ${y===1?'año':'años'} son ${f0(yr*y)}. No hace falta quitarlo: con recortarlo a la mitad ya ahorras ${f0(yr/2)} al año. Lo de invertirlo es orientativo, no una recomendación.</p>`}
  o.innerHTML=h}
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#calcf'))calcRun()});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#calcf'))calcRun()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-calc]');if(!b)return;const [k,a,c,h,...n]=b.dataset.calc.split(':');hap();
  if(k==='list'||k==='all')calcSheet();
  else if(k==='open')calcSheet(a,+c||0);
  else if(k==='goal'){const t=+a,mo=+c||12,dl=ds(new Date(pd(today()).getFullYear(),pd(today()).getMonth()+mo,1)),nm=n.join(':').replace(/[<>]/g,'').slice(0,40)||'Mi meta';
    state.goals.push({id:nid(),n:nm,t,s:Math.min(t,+h||0),dl});checkAll();save();close();render();hap('success');snack(`Hucha creada: ${f0(t)} para ${MES[pd(dl).getMonth()]}`)}});
function calcLink(){return `<button class="g card linkcard" data-calc="all"><span class="ci">${ic('calc')}</span><span><b>Calculadoras</b><small>Interés compuesto, inflación, 50/30/20, préstamos, fondo de emergencia…</small></span>${ic('right')}</button>`}

/* ---------- 10 tiradas ---------- */
const COST10=280;
function spin10(){if(spinning)return;preloadStk();if(!seasonOpen(mach)){snack('Esta máquina vuelve el 1 de diciembre');return}if(state.coins<COST10){snack(dupes()>0?`Te faltan ${COST10-state.coins} monedas. Puedes cambiar repetidas en el álbum.`:`Te faltan ${COST10-state.coins} monedas`);return}
  spinning=true;state.coins-=COST10;state.spins=(state.spins||0)+10;const L=[];for(let k=0;k<10;k++){const x=pickStk(),isNew=!state.stk[x.id];state.stk[x.id]=(state.stk[x.id]||0)+1;L.push({x,isNew,cnt:state.stk[x.id]})}
  checkAll();save();for(const b of document.querySelectorAll('#spin,#spin10'))b.disabled=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal=()=>{spinning=false;if(window.THREE&&!G3.failed&&!reduce){try{open10(L,0);render();return}catch(e){const o=document.querySelector('.open3');if(o)o.remove()}}render();s10Sheet(L)};
  if(reduce){reveal();return}
  if(G3.r&&document.body.contains(G3.r.domElement)){spin3d(RARS[L[0].x.r].col,reveal);return}
  reveal()}
function open10(L,i){const e=L[i];openFull(e.x,RARS[e.x.r].col,e.isNew,{L,i,n:L.length})}
function s10Sheet(L){const nn=L.filter(e=>e.isNew).length;
  open(`<h3>Tus ${L.length} tiradas</h3><p class="note" style="margin-top:0">${nn?`${nn} ${nn===1?'nueva':'nuevas'} para tu álbum`:'Ninguna nueva esta vez'}${L.length-nn?` · ${L.length-nn} ${L.length-nn===1?'repetida':'repetidas'}`:''}</p>
  <div class="s10">${L.map(e=>`<div class="${e.isNew?'nw':''}">${stkSvg(e.x,1,64)}<b>${esc(e.x.n)}</b><small style="color:${RARS[e.x.r].col}">${RARS[e.x.r].n}${e.isNew?' · Nueva':''}</small></div>`).join('')}</div>
  <div class="duo" style="margin-top:8px"><button class="btn ghost" data-act="book">Ver álbum</button><button class="btn" data-act="close">Cerrar</button></div>`)}

let state;
try{state=JSON.parse(localStorage.getItem(K)||'null')}catch(e){state=null}
state=state?norm(state):null;
let sub=(()=>{try{const v=localStorage.getItem(K+'-sub');return v==='res'||v==='shop'?v:'stk'}catch(e){return 'stk'}})(),tab='home',month=today().slice(0,7),filt='all',q='',syncSt='local',lastDel=null,snackT=0;
if(!state)sample();else if(!('onb' in state))state.onb=1;

/* ---------- derived ---------- */
function streaks(){
  const set=new Set([...state.act,...(state.frz||[])]),t=today();let cur=0,d=set.has(t)?t:addD(t,-1);
  while(set.has(d)){cur++;d=addD(d,-1)}
  let best=0,run=0,prev=null;
  for(const x of [...set].sort()){run=prev&&addD(prev,1)===x?run+1:1;best=Math.max(best,run);prev=x}
  return{cur,best,today:set.has(t)};
}
function monthSum(m){let i=0,o=0;for(const t of state.tx)if(t.d.slice(0,7)===m){t.t==='in'?i+=t.a:o+=t.a}return{i,o}}
/* ---------- presupuestos (mensuales, se reinician cada mes) ---------- */
const budSpent=(k,m)=>{let o=0;for(const t of state.tx)if(t.t==='out'&&t.c===k&&t.d.slice(0,7)===m)o+=t.a;return Math.round(o*100)/100};
const budOnce=k=>(state.budOnce||{})[k]||'';
function budClean(){const O=state.budOnce||{},m=today().slice(0,7);let ch=false;for(const k in O){if(!state.budgets||!state.budgets[k]){delete O[k];ch=true}else if(O[k]<m){delete state.budgets[k];delete O[k];ch=true}}return ch}
function budList(m){const B=state.budgets||{};return Object.keys(B).filter(k=>CAT[k]&&CAT[k].t==='out'&&B[k]>0&&(!budOnce(k)||budOnce(k)===m)).map(k=>{const b=budEff(k,m),sp=budSpent(k,m),pc=sp/b*100;return{k,b,sp,pc,st:pc>=100?'over':pc>=80?'warn':''}}).sort((a,b)=>b.pc-a.pc)}
function budRow(x,small){const c=cat(x.k),left=x.b-x.sp;return `<button class="bud ${x.st}" data-bud="${x.k}"><span class="ci" style="background:${c.c}">${catIc(x.k)}</span><span><span class="hd"><b>${esc(c.n)}</b><span class="pct">${Math.round(x.pc)} %</span></span><span class="bar"><i style="width:${Math.min(100,x.pc)}%"></i></span><small>${f(x.sp)} de ${f0(x.b)} · ${left>=0?`te quedan ${f(left)}`:`te has pasado ${f(-left)}`}${budOnce(x.k)?' · solo este mes':''}${budCarry(x.k,today().slice(0,7))&&(state.budRoll||{})[x.k]?` · ${budCarry(x.k,today().slice(0,7))>0?'+':'−'}${f0(Math.abs(budCarry(x.k,today().slice(0,7))))} del mes pasado`:''}</small></span>${small?'':ic('right')}</button>`}
function vBudgets(m){const L=budList(m),tb=L.reduce((s,x)=>s+x.b,0),ts=L.reduce((s,x)=>s+x.sp,0),cur=m===today().slice(0,7);
  return `<section class="g card" id="budgets"><div class="h2"><h2>Presupuestos de ${MES[+m.slice(5)-1].toLowerCase()}</h2><button data-act="newbud">Nuevo</button></div>
  ${L.length?`<div class="budtot"><span>${f(ts)} de ${f0(tb)} en total</span><span>${tb?Math.round(ts/tb*100):0} %</span></div>${L.map(x=>budRow(x)).join('')}`:'<p class="empty" style="margin:4px 0 8px">Ponle un límite al mes a una categoría, por ejemplo 200 € en Restaurantes, y verás cuánto llevas gastado.</p>'}
  ${L.length&&cur?`<p class="note" style="margin:6px 0 0">Se reinician el día 1 de cada mes. Los que no mantienes para siempre desaparecen al acabar el mes. Te aviso al llegar al 80 % y al pasarte.</p>`:''}</section>`}
/* Detalle de un presupuesto: lo que llevas gastado en esa categoría este mes, movimiento a movimiento */
function openBudTx(k){const m=today().slice(0,7);if(!CAT[k]){openBud(k);return}const c=cat(k),b=budEff(k,m),sp=budSpent(k,m),pc=b?sp/b*100:0,left=b-sp,st=pc>=100?'over':pc>=80?'warn':'';
  const L=state.tx.filter(t=>t.t==='out'&&t.c===k&&t.d.slice(0,7)===m).sort((a,z)=>z.d.localeCompare(a.d)||(z.ts||0)-(a.ts||0));
  const td=+today().slice(8),dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),rest=dim-td+1;
  const row=t=>{const dd=pd(t.d);return `<button class="tx" data-edit="${esc(t.id)}" aria-label="${esc(t.n||c.n)}, gasto de ${f(t.a)} el ${dd.getDate()} de ${MES[dd.getMonth()]}"><span class="ci" style="background:${c.c}">${catIc(k)}</span><span><b>${esc(t.n||c.n)}</b><small>${t.rec?`<span class="rtag">${ic('subs')}</span> `:''}${t.d===today()?'Hoy':t.d===addD(today(),-1)?'Ayer':`${DIA[dd.getDay()][0].toUpperCase()+DIA[dd.getDay()].slice(1)} ${dd.getDate()}`}${acTag(t)}</small></span><span class="num out">−${f(t.a)}</span></button>`};
  open(`<div class="budd-h"><span class="ci" style="background:${c.c}">${catIc(k)}</span><div><h3>${esc(c.n)}</h3><p class="note">Presupuesto de ${MES[+m.slice(5)-1].toLowerCase()}${budOnce(k)?' · solo este mes':''}</p></div></div>
  <div class="bud budd ${st}"><span><span class="hd"><b>${f(sp)} <small>de ${f0(b)}</small></b><span class="pct">${Math.round(pc)} %</span></span><span class="bar"><i style="width:${Math.min(100,pc)}%"></i></span><small>${left>=0?`Te quedan ${f(left)}${left>0&&rest>1?` para ${rest} días: unos ${f(left/rest)} al día`:''}`:`Te has pasado ${f(-left)}`}</small></span></div>
  <div class="lbl" style="margin:14px 4px 4px">${L.length?`${L.length} ${L.length===1?'gasto':'gastos'} este mes`:'Gastos de este mes'}</div>
  ${L.length?`<div class="g card budd-l">${L.map(row).join('')}</div>`:`<p class="note" style="margin:0 4px">Aún no has gastado nada en ${esc(c.n.toLowerCase())} este mes.</p>`}
  <button class="btn ghost" data-budedit="${k}">Editar presupuesto</button>`)}
function openBud(k){const B=state.budgets||{},ex=k&&B[k],used=new Set(Object.keys(B).filter(x=>B[x]>0));
  const opts=Object.entries(CAT).filter(([kk,c])=>c.t==='out'&&(kk===k||!used.has(kk))&&(kk===k||!(state.catHide||{})[kk]));
  if(!opts.length){snack('Ya tienes presupuesto en todas las categorías');return}
  const sel=k||opts[0][0];
  open(`<form id="budf"><h3>${ex?'Editar presupuesto':'Nuevo presupuesto'}</h3>
  <div class="amt"><input id="bd-a" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Presupuesto al mes" value="${ex?String(ex).replace('.',','):''}" ${ex?'':'autofocus'}><span>€</span></div>
  <p class="note" style="text-align:center;margin:-8px 0 6px">al mes</p>
  ${ex?`<input type="hidden" name="c" value="${k}"><div class="bud" style="border:0"><span class="ci" style="background:${cat(k).c}">${catIc(k)}</span><span><b>${esc(cat(k).n)}</b><br><small>Este mes llevas ${f(budSpent(k,today().slice(0,7)))}</small></span></div>`
   :`<div class="lbl">Categoría de gasto</div><div class="chips">${opts.map(([kk,c])=>`<label class="chip"><input type="radio" name="c" value="${kk}" ${kk===sel?'checked':''}><span class="ci" style="background:${c.c}">${catIc(kk)}</span>${esc(c.n)}</label>`).join('')}</div>`}
  <label class="tog"><input type="checkbox" id="bd-f" ${ex&&budOnce(k)?'':'checked'}><span></span><div><b>Mantener para siempre</b><br><small class="lbl" id="bd-fh">${ex&&budOnce(k)?'Solo vale para este mes y luego desaparece':'Se repite todos los meses'}</small></div></label>
  <label class="tog"><input type="checkbox" id="bd-r" ${(state.budRoll||{})[k]?'checked':''}><span></span><div><b>Arrastrar lo que sobre</b><br><small class="lbl">Lo que no gastes un mes se suma al siguiente (y si te pasas, se resta)</small></div></label>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${ex?'Guardar':'Crear presupuesto'}</button>
  ${ex?`<button class="btn danger" type="button" data-budel="${k}">Quitar presupuesto</button>`:'<button class="btn ghost" type="button" data-act="close">Cancelar</button>'}</form>`);
  $('#bd-f').addEventListener('change',e=>{$('#bd-fh').textContent=e.target.checked?'Se repite todos los meses':'Solo vale para este mes y luego desaparece'});
  $('#budf').addEventListener('submit',e=>{e.preventDefault();const a=numIn($('#bd-a').value),c=new FormData(e.target).get('c'),fv=$('#bd-f').checked;
    if(!(a>0)){$('#err').textContent='Escribe un importe mayor que cero.';return}if(!c||!CAT[c]){$('#err').textContent='Elige una categoría.';return}
    state.budgets=state.budgets||{};state.budgets[c]=a;state.budOnce=state.budOnce||{};if(fv)delete state.budOnce[c];else state.budOnce[c]=today().slice(0,7);state.budRoll=state.budRoll||{};if($('#bd-r').checked)state.budRoll[c]=1;else delete state.budRoll[c];save();close();render();snack(ex?'Presupuesto guardado':`Presupuesto de ${f0(a)} para ${cat(c).n}`)})}
function budAlert(c,m,before){const b=budEff(c,m);if(!b||m!==today().slice(0,7))return;const now=budSpent(c,m),p0=before/b*100,p1=now/b*100,n=cat(c).n;
  if(p0<100&&p1>=100)toast(`<span>Te has pasado del presupuesto de ${esc(n)}: ${f(now)} de ${f0(b)}</span>`);
  else if(p0<80&&p1>=80)toast(`<span>Llevas el ${Math.round(p1)} % del presupuesto de ${esc(n)}</span>`)}
function ctx(){
  const st=streaks(),ms={};for(const t of state.tx)ms[t.d.slice(0,7)]=1;
  const cur=today().slice(0,7);let green=false,s20=false,s40=false;
  for(const m in ms){const {i,o}=monthSum(m);const closed=m<cur;if(closed&&i>o&&o>0)green=true;if(i>0&&(i-o)/i>=.4&&closed)s40=true;if(i>0&&(i-o)/i>=.2&&(closed||pd(today()).getDate()>=25))s20=true}
  return{n:state.tx.length,best:st.best,cats:new Set(state.tx.map(t=>t.c)).size,green,s20,goals:state.goals.length,goalDone:state.goals.some(g=>g.s>=g.t),L:lvlOf(state.xp).L,chs:Object.keys(state.ch).length,s40,ins:state.tx.filter(t=>t.t==='in').length,recs:state.rec.length,wraps:Object.keys(state.wrapSeen).length,spins:state.spins,stk:Object.keys(state.stk).length,stkb:inCol('bas').filter(x=>state.stk[x.id]).length,ms:gmS().mdone,sv:gmS().svDone,budok:gmS().budok,gbest:greenStreak().best,accs:(state.accts||[]).length,debt0:(state.debts||[]).some(x=>x.a>0&&(x.p||[]).length&&debtCalc(x).left<=0.005),nero:!!gmS().asked};
}

/* ---------- gamification ---------- */
const tq=[];let tBusy=false;
function toast(html,cls=''){tq.push([html,cls]);if(!tBusy)nextToast()}
function nextToast(){const it=tq.shift();if(!it){tBusy=false;return}tBusy=true;const el=document.createElement('div');el.className='toast g '+it[1];el.innerHTML=it[0];$('#toasts').append(el);setTimeout(()=>{el.remove();nextToast()},it[1]?2600:1500)}
function grant(x,why,silent){
  const before=lvlOf(state.xp).L;state.xp+=x;const cn=Math.max(1,Math.round(x/2));state.coins+=cn;const after=lvlOf(state.xp).L;
  if(silent)return;
  gx+=x;gc+=cn;if(!gw)gw=why;if(after>before)gl=after;clearTimeout(gt);
  gt=setTimeout(()=>{toast(`<span class="xp">+${gx} XP</span><span class="coin" style="display:flex;gap:3px;align-items:center">${ic('coin')}+${gc}</span><span>${esc(gw)}</span>`);if(gl)toast(`${ic('star','flame')}<span>¡Subes a nivel ${gl}! ${TITLES[Math.min(gl-1,TITLES.length-1)]}</span>`,'lv');gx=0;gc=0;gw='';gl=0},0);
}
let gx=0,gc=0,gw='',gl=0,gt=0;
function checkAll(silent){
  let c=ctx();
  for(const a of ACH)if(!state.ach[a.id]&&a.ok(c)){state.ach[a.id]=today();grant(a.x,'Logro: '+a.n,silent);c=ctx()}
  const w=monday(today());
  for(const h of CH){const k=w+':'+h.id;if(!state.ch[k]&&h.v(w)>=h.goal){state.ch[k]=1;grant(h.x,'Reto: '+h.n,silent)}}
  c=ctx();for(const a of ACH)if(!state.ach[a.id]&&a.ok(c)){state.ach[a.id]=today();grant(a.x,'Logro: '+a.n,silent)}
  if(!state.seals)state.seals={};for(const k in COLS){const L=inCol(k);if(!state.seals[k]&&L.every(x=>state.stk[x.id])){state.seals[k]=today();grant(150,'Sello: álbum '+COLS[k].n+' completado',silent)}}
  checkMissions(silent);svrCheck(silent);c=ctx();for(const a of ACH)if(!state.ach[a.id]&&a.ok(c)){state.ach[a.id]=today();grant(a.x,'Logro: '+a.n,silent)}
  return checkPins(silent);
}
function logToday(){const t=today();if(!state.act.includes(t)){state.act.push(t);const s=streaks().cur;grant(15,s>1?`Racha de ${s} días`:'Día registrado')}}

/* ---------- persistence ---------- */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
async function exportBackup(){const t=today(),name=`hucha-copia-${t}.json`,txt=JSON.stringify({app:'hucha',v:1,saved:new Date().toISOString(),data:state});
  const file=new File([txt],name,{type:'application/json'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Copia de Hucha'})}
    else{const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
    state.lastBackup=t;save();openSettings();snack('Copia guardada')}catch(e){if(e&&e.name==='AbortError')return;snack('No se pudo guardar la copia')}}
/* ---------- Excel ---------- */
let XLP=null;const xlLib=()=>XLP||(XLP=new Promise((ok,ko)=>{if(window.XLSX)return ok(window.XLSX);const sc=document.createElement('script');sc.src='vendor/xlsx.mini.min.js';sc.onload=()=>ok(window.XLSX);sc.onerror=()=>{XLP=null;ko(new Error('xlsx'))};document.head.append(sc)}));
const fold=v=>String(v==null?'':v).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
async function shareFile(file,title){if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title})}
  else{const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}}
async function exportXlsx(R){let X;try{X=await xlLib()}catch(_){snack('No se pudo preparar el Excel. Revisa la conexión e inténtalo otra vez');return}
  const rows=sorted().slice().reverse().filter(t=>!R||inR(t.d,R)).map(t=>({Fecha:new Date(pd(t.d).getTime()+432e5),Tipo:t.t==='in'?'Ingreso':'Gasto',Importe:t.a,'Categoría':cat(t.c).n,Concepto:t.n||'',Cuenta:acc(t.ac).n,ID:t.id}));
  const ws=X.utils.json_to_sheet(rows,{header:['Fecha','Tipo','Importe','Categoría','Concepto','Cuenta','ID'],cellDates:true,dateNF:'dd/mm/yyyy'});
  ws['!cols']=[{wch:12},{wch:9},{wch:10},{wch:16},{wch:30},{wch:18},{wch:14}];
  const rg=X.utils.decode_range(ws['!ref']);for(let r=1;r<=rg.e.r;r++){const a=ws[X.utils.encode_cell({r,c:0})];if(a){a.t='d';a.z='dd/mm/yyyy'}const b=ws[X.utils.encode_cell({r,c:2})];if(b)b.z='#,##0.00'}
  const cs=X.utils.aoa_to_sheet([['Tipo','Categoría','Emoji','Propia'],...Object.entries(CAT).map(([k,c])=>[c.t==='in'?'Ingreso':'Gasto',c.n,c.e||'',k.startsWith('u_')?'Sí':''])]);cs['!cols']=[{wch:10},{wch:18},{wch:8},{wch:8}];
  const ins=X.utils.aoa_to_sheet([['Cómo usar este Excel'],[''],['1. Cada fila de la hoja Movimientos es un movimiento.'],['2. Fecha: día/mes/año. Tipo: Gasto o Ingreso. Importe: en euros, sin signo.'],['3. Categoría: una de la hoja Categorías. Si escribes una nueva, se crea como categoría propia. Puedes darle emoji añadiéndola en la hoja Categorías con su Tipo y su Emoji.'],['4. Concepto es opcional. Cuenta: el nombre de una de tus cuentas (si no existe, se crea; vacía, la principal). No cambies la columna ID; en filas nuevas déjala vacía.'],['5. Categorías: añade filas con Tipo, Categoría y Emoji para crear categorías propias aunque aún no tengan movimientos.'],['6. Presupuestos: pon el límite al mes al lado de cada categoría de gasto. Vacío no cambia nada; 0 lo quita. Si la categoría no existe, se crea. En Mantener para siempre pon Sí o No; con No solo vale para el mes en que lo subes.'],['7. Guarda el archivo y súbelo en Hucha: Ajustes, Subir Excel.']]);ins['!cols']=[{wch:80}];
  const B=state.budgets||{},bs=X.utils.aoa_to_sheet([['Categoría','Presupuesto al mes','Mantener para siempre'],...Object.entries(CAT).filter(([,c])=>c.t==='out').map(([k,c])=>[c.n,B[k]>0?B[k]:'',B[k]>0?(budOnce(k)?'No':'Sí'):''])]);bs['!cols']=[{wch:18},{wch:18},{wch:22}];
  const rb=X.utils.decode_range(bs['!ref']);for(let r=1;r<=rb.e.r;r++){const x=bs[X.utils.encode_cell({r,c:1})];if(x&&x.t==='n')x.z='#,##0.00'}
  const sh=(aoa,w)=>{const x=X.utils.aoa_to_sheet(aoa,{cellDates:true});x['!cols']=w.map(v=>({wch:v}));return x},fd_=d=>new Date(pd(d).getTime()+432e5);
  const acs=sh([['Cuenta','Tipo','Saldo inicial','Saldo actual','Archivada'],...state.accts.map(a=>[a.n,(ACT[a.ty]||ACT.banco).n,+a.ini||0,acBal(a.id),a.arch?'Sí':''])],[20,12,14,14,10]);
  const trs=sh([['Fecha','Desde','Hacia','Importe','Concepto'],...state.trf.filter(x=>!R||inR(x.d,R)).sort((a,b)=>a.d.localeCompare(b.d)).map(x=>[fd_(x.d),acc(x.from).n,acc(x.to).n,x.a,x.n||''])],[12,18,18,10,24]);
  const rcs=sh([['Concepto','Tipo','Importe','Categoría','Frecuencia','Próxima vez','Hasta','Cuenta','Estado'],...state.rec.map(r=>[r.n,r.t==='in'?'Ingreso':'Gasto',r.a,cat(r.c).n,freqTxt(r),r.nx?fd_(r.nx):'',r.end?fd_(r.end):'',acc(r.ac).n,r.off?'En pausa':recDone(r)?'Terminado':'Activo'])],[24,9,10,16,22,12,12,18,10]);
  const gls=sh([['Hucha','Objetivo','Ahorrado','Falta','Fecha objetivo'],...state.goals.map(g=>[g.n,g.t,g.s,Math.max(0,r2(g.t-g.s)),g.dl?fd_(g.dl):''])],[24,12,12,12,14]);
  const dbs=sh([['Nombre','Tipo','Con quién','Importe total','Interés anual %','Cuota','Pagado','Queda','Desde'],...state.debts.map(x=>{const c=debtCalc(x);return[x.n,x.k==='owe'?'Debo':'Me deben',x.who||'',x.a,x.r||0,x.q||0,c.paid,c.left,x.d?fd_(x.d):'']})],[24,10,16,12,14,10,10,10,12]);
  for(const x of [trs,rcs,gls,dbs]){const g=X.utils.decode_range(x['!ref']);for(let r=1;r<=g.e.r;r++)for(let c=0;c<=g.e.c;c++){const z=x[X.utils.encode_cell({r,c})];if(z&&z.v instanceof Date){z.t='d';z.z='dd/mm/yyyy'}else if(z&&z.t==='n')z.z='#,##0.00'}}
  const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Movimientos');X.utils.book_append_sheet(wb,cs,'Categorías');X.utils.book_append_sheet(wb,bs,'Presupuestos');X.utils.book_append_sheet(wb,acs,'Cuentas');X.utils.book_append_sheet(wb,trs,'Traspasos');X.utils.book_append_sheet(wb,rcs,'Recurrentes');X.utils.book_append_sheet(wb,gls,'Huchas');X.utils.book_append_sheet(wb,dbs,'Deudas');X.utils.book_append_sheet(wb,ins,'Instrucciones');
  const buf=X.write(wb,{bookType:'xlsx',type:'array',cellDates:true});
  const file=new File([buf],`nerito-movimientos-${today()}.xlsx`,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  try{await shareFile(file,'Movimientos de Nerito');snack(`Excel listo: ${rows.length} movimientos`)}catch(e){if(e&&e.name==='AbortError')return;snack('No se pudo guardar el Excel')}}
function xlDate(v){if(v instanceof Date&&!isNaN(v))return ds(new Date(v.getFullYear(),v.getMonth(),v.getDate(),12));
  if(typeof v==='number'&&v>20000&&v<80000){const d=new Date(Math.round((v-25569)*864e5));return ds(new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),12))}
  const x=String(v==null?'':v).trim();let m=x.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);if(m)return ok3(+m[1],+m[2],+m[3]);
  m=x.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/);if(m)return ok3(m[3].length===2?2000+ +m[3]:+m[3],+m[2],+m[1]);return null;
  function ok3(y,mo,d){const dt=new Date(y,mo-1,d,12);return dt.getMonth()===mo-1&&dt.getDate()===d?ds(dt):null}}
function xlAmount(v){if(typeof v==='number')return Math.round(v*100)/100;let x=String(v==null?'':v).replace(/[€\s]/g,'');if(!x)return NaN;
  if(x.includes(',')&&x.includes('.'))x=x.lastIndexOf(',')>x.lastIndexOf('.')?x.replace(/\./g,'').replace(',','.'):x.replace(/,/g,'');else x=x.replace(',','.');const n=parseFloat(x);return isFinite(n)?Math.round(n*100)/100:NaN}
function parseXlsx(X,buf){const wb=X.read(buf,{type:'array',cellDates:true}),SN=wb.SheetNames,find=n=>SN.find(x=>fold(x)===n);
  /* nombres de columna de otras apps (Money Manager, Fintonic, bancos…) → los nuestros */
  const AL=[['fecha',/^(fecha|segun un periodo|periodo|date|dia|f\. ?valor|fecha valor|fecha operacion)/],['tipo',/^(tipo|ingreso\s*\/\s*gasto|ingreso o gasto|gasto\s*\/\s*ingreso|type|income\s*\/\s*expense)/],
    ['importe',/^(importe|cantidad|amount|valor|eur|€)$/],['categoria',/^(categoria|category)$/],['concepto',/^(concepto|nota|notas|note|descripcion|description|detalle)$/],['emoji',/^emoji/],['cuenta',/^(cuenta|account|banco|cartera)$/],['id',/^id$/]];
  const rowsOf=n=>n?X.utils.sheet_to_json(wb.Sheets[n],{defval:'',raw:true}).map(r=>{const g={};for(const k in r)g[fold(k)]=r[k];
    for(const [key,re] of AL)if(g[key]===undefined||String(g[key]).trim()===''){const src=Object.keys(g).find(k=>re.test(k)&&String(g[k]).trim()!=='');if(src!==undefined)g[key]=g[src]}
    g._e=Object.values(r).every(v=>String(v).trim()==='');return g}):[];
  const nm=find('movimientos')||SN.find(x=>!['categorias','presupuestos','instrucciones','cuentas','traspasos','recurrentes','huchas','deudas'].includes(fold(x)));
  const out=[],bad=[],nc=new Map(),eu=[],bud=[];
  const typ=v=>{const x=fold(v);return /^(i|in|ingreso|ingresos|entrada)$/.test(x)?'in':/^(g|out|gasto|gastos|salida)$/.test(x)?'out':x===''?'':null};
  const split=v=>{const x=String(v==null?'':v).trim(),m=x.match(/^([\p{Extended_Pictographic}‍️\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}]+)\s*(.*)$/u);return m&&m[2]?{n:m[2],e:oneEmoji(m[1])}:{n:x,e:''}};
  const findCat=(n,ty)=>{const cn=fold(split(n).n);if(!cn)return null;return Object.keys(CAT).find(k=>CAT[k].t===ty&&(fold(CAT[k].n)===cn||fold(CAT[k].n)===cn+'s'))||Object.keys(CAT).find(k=>CAT[k].t===ty&&!k.startsWith('u_')&&fold(k)===cn)};
  const ensure=(n0,ty,e)=>{const ex=findCat(n0,ty);if(ex)return ex;const sp=split(n0),n=sp.n;e=e||sp.e;const nmc=cleanName(n);if(!nmc)return null;const key='new:'+ty+':'+fold(nmc);
    if(!nc.has(key))nc.set(key,{n:nmc,t:ty,e:oneEmoji(e)||'🏷️'});else if(e&&nc.get(key).e==='🏷️')nc.get(key).e=oneEmoji(e)||'🏷️';return key};
  // 1. categorías declaradas
  for(const g of rowsOf(find('categorias'))){if(g._e||!cleanName(g.categoria))continue;const ty=typ(g.tipo)||'out';
    const ex=findCat(g.categoria,ty),e=oneEmoji(g.emoji)||split(g.categoria).e;
    if(ex){if(ex.startsWith('u_')&&e&&CAT[ex].e!==e)eu.push({k:ex,e,n:CAT[ex].n})}else ensure(g.categoria,ty,e)}
  // 2. presupuestos
  for(const g of rowsOf(find('presupuestos'))){if(g._e||!cleanName(g.categoria))continue;const raw=Object.keys(g).find(k=>k.startsWith('presupuesto')||k==='importe'||k==='limite');
    const v=raw?g[raw]:'';if(String(v).trim()==='')continue;const a=xlAmount(v);if(!isFinite(a)||a<0)continue;
    const k=ensure(g.categoria,'out',g.emoji),fk=Object.keys(g).find(x=>x.startsWith('mantener')||x==='siempre'),fv=fk?fold(g[fk]):'';if(k)bud.push({k,a:Math.round(a*100)/100,n:cleanName(g.categoria),once:fv===''?null:/^(no|n|false|0)$/.test(fv)})}
  // 3. movimientos
  rowsOf(nm).forEach((g,i)=>{if(g._e)return;
    const d=xlDate(g.fecha);let a=xlAmount(g.importe),ty=typ(g.tipo);
    ty=ty==='in'||ty==='out'?ty:ty===''?'out':null;if(a<0&&ty!=='in')ty='out';
    if(!d||!isFinite(a)||a===0||!ty){bad.push(i+2);return}a=Math.abs(a);
    const c=cleanName(g.categoria)?ensure(g.categoria,ty,g.emoji):(ty==='in'?'otrosin':'otros');
    out.push({id:String(g.id||'').trim(),t:ty,a,c:c||(ty==='in'?'otrosin':'otros'),n:String(g.concepto||'').trim().slice(0,60),d,acn:String(g.cuenta||'').replace(/[<>]/g,'').trim().slice(0,30)})});
  return{rows:out,bad,nc,eu,bud}}
let xlPending=null;
const txSig=t=>[t.d,t.t,Math.round(t.a*100),t.c,fold(t.n)].join('|');
function vXlImport(){const P=xlPending,ids=new Set(state.tx.map(t=>t.id)),sig=new Set(state.tx.map(txSig)),upd=P.rows.filter(r=>r.id&&ids.has(r.id)).length,dup=P.rows.filter(r=>!(r.id&&ids.has(r.id))&&!r.c.startsWith('new:')&&sig.has(txSig(r))).length,neu=P.rows.length-upd-dup;
  const nm=k=>k.startsWith('new:')?P.nc.get(k).n:cat(k).n,pl=(n,a,b)=>n===1?a:b;
  const extra=[P.nc.size?`<li>${pl(P.nc.size,'Se creará 1 categoría nueva','Se crearán '+P.nc.size+' categorías nuevas')}: ${[...P.nc.values()].map(c=>`${c.e} ${c.n}`).join(', ')}.</li>`:'',
    P.eu.length?`<li>Se ${pl(P.eu.length,'cambia el emoji de 1 categoría','cambia el emoji de '+P.eu.length+' categorías')}: ${P.eu.map(x=>`${x.e} ${x.n}`).join(', ')}.</li>`:'',
    P.bud.length?`<li>${pl(P.bud.length,'1 presupuesto','Presupuestos')}: ${P.bud.map(x=>x.a>0?`${nm(x.k)} ${x.a%1?f(x.a):f0(x.a)}${x.once===true?' (solo este mes)':''}`:`${nm(x.k)} (se quita)`).join(', ')}.</li>`:''].join('');
  const head=`<h3>Subir Excel</h3>
  <p style="margin:0 0 8px">El archivo tiene <b>${P.rows.length} ${pl(P.rows.length,'movimiento','movimientos')}</b>${P.bad.length?` y ${P.bad.length} ${pl(P.bad.length,'fila que no se entiende','filas que no se entienden')} (fila ${P.bad.slice(0,6).join(', ')}${P.bad.length>6?'…':''}), que se saltarán`:''}.</p>
  ${extra?`<ul style="margin:0 0 12px;padding-left:20px;line-height:1.45">${extra}</ul>`:''}`;
  const foot=`<p class="note">Antes de cambiar nada se guarda una copia de tus datos actuales. Tus monedas, pegatinas y nivel no cambian.</p><button class="btn ghost" data-act="close">Cancelar</button>`;
  if(!P.rows.length)return head+`<p class="note" style="margin-top:0">No trae movimientos, así que los tuyos se quedan como están.</p><button class="btn" data-act="xlmerge">Aplicar</button>`+foot;
  return head+`<div class="card" style="padding:12px 14px;margin-bottom:10px"><b>Reemplazar movimientos</b><br><small class="lbl">Tus movimientos quedan exactamente como en el Excel. Se borran los ${state.tx.length} que tienes ahora y se ponen los ${P.rows.length} del archivo.</small></div>
  <button class="btn" data-act="xlrep">Reemplazar movimientos</button>
  <div class="card" style="padding:12px 14px;margin:14px 0 10px"><b>Solo añadir y actualizar</b><br><small class="lbl">No se borra nada. Se ${upd===1?'actualiza 1 que ya tienes':`actualizan ${upd} que ya tienes`} y se ${neu===1?'añade 1 nuevo':`añaden ${neu} nuevos`}${dup?`. ${dup===1?'1 ya estaba y se salta':dup+' ya estaban y se saltan'}`:''}.</small></div>
  <button class="btn ghost" data-act="xlmerge">Añadir y actualizar</button>`+foot}
function applyXl(mode){const P=xlPending;if(!P)return;try{localStorage.setItem(K+'-prev',JSON.stringify(state))}catch(_){}
  const km={};for(const [k,c] of P.nc)km[k]=addCat(c.n,c.e,c.t)||(c.t==='in'?'otrosin':'otros');const rk=k=>km[k]||k;
  for(const x of P.eu){const c=(state.cats||[]).find(z=>z.k===x.k);if(c)c.e=x.e}syncCats();
  state.budgets=state.budgets||{};for(const x of P.bud){const k=rk(x.k);if(!CAT[k]||CAT[k].t!=='out')continue;state.budOnce=state.budOnce||{};if(x.a>0){state.budgets[k]=x.a;if(x.once===true)state.budOnce[k]=today().slice(0,7);else if(x.once===false)delete state.budOnce[k]}else{delete state.budgets[k];delete state.budOnce[k]}}
  for(const r of P.rows)r.c=rk(r.c);
  const acOf=n=>{if(!n)return null;let a=state.accts.find(x=>fold(x.n)===fold(n));if(!a){a={id:'a_'+nid(),n,ty:'banco',ini:0};state.accts.push(a)}return a.id};
  const mk=r=>({id:r.id||nid(),ts:pd(r.d).getTime()+3e7,t:r.t,a:r.a,c:r.c,n:r.n,d:r.d,ac:acOf(r.acn)||state.accts[0].id});
  if(mode==='rep'){const old=new Map(state.tx.map(t=>[t.id,t]));const seen=new Set();state.tx=P.rows.map(r=>{let o=mk(r);if(seen.has(o.id))o.id=nid();seen.add(o.id);const pv=old.get(o.id);if(pv){o.ts=pv.ts;if(pv.rec)o.rec=pv.rec;if(!r.acn&&pv.ac)o.ac=pv.ac}return o})}
  else{const by=new Map(state.tx.map(t=>[t.id,t])),sig=new Set(state.tx.map(txSig));for(const r of P.rows){const pv=r.id&&by.get(r.id);if(pv){Object.assign(pv,{t:r.t,a:r.a,c:r.c,n:r.n,d:r.d});const ai=acOf(r.acn);if(ai)pv.ac=ai}else if(sig.has(txSig(r)))continue;else{sig.add(txSig(r));const o=mk(r);if(by.has(o.id))o.id=nid();state.tx.push(o);by.set(o.id,o)}}}
  const bits=[];if(P.rows.length)bits.push(`${P.rows.length} ${P.rows.length===1?'movimiento':'movimientos'}`);if(P.nc.size)bits.push(`${P.nc.size} ${P.nc.size===1?'categoría nueva':'categorías nuevas'}`);if(P.bud.length)bits.push(`${P.bud.length} ${P.bud.length===1?'presupuesto':'presupuestos'}`);
  xlPending=null;state.sample=false;checkAll();save();close();render();snack(`Excel aplicado: ${bits.join(', ')||'sin cambios'}`)}
document.addEventListener('change',e=>{if(e.target.id!=='xlf')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  Promise.all([xlLib(),f.arrayBuffer()]).then(([X,buf])=>{const P=parseXlsx(X,buf);if(!P.rows.length&&!P.nc.size&&!P.eu.length&&!P.bud.length){snack(P.bad.length?'No se ha entendido ninguna fila del Excel':'El Excel no trae movimientos, categorías ni presupuestos');return}
    xlPending=P;close();open(vXlImport())}).catch(()=>snack('No se pudo leer ese archivo. Tiene que ser un Excel (.xlsx)'))});
document.addEventListener('change',e=>{if(e.target.id!=='impf')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  f.text().then(txt=>{const o=JSON.parse(txt),d=o&&o.app==='hucha'?o.data:o;if(!d||!Array.isArray(d.tx))throw 0;
    try{localStorage.setItem(K+'-prev',JSON.stringify(state))}catch(_){}
    state=norm(d);state.sample=false;save();close();render();snack(`Copia recuperada: ${state.tx.length} movimientos`)}).catch(()=>snack('Ese archivo no es una copia de Hucha'))});
let ref=null,wq=Promise.resolve(),wt=0;
function save(){state.upd=Date.now();try{localStorage.setItem(K,JSON.stringify(state))}catch(e){}if(typeof notifPingSoon==='function')notifPingSoon();if(typeof meSoon==='function')meSoon();if(ref){clearTimeout(wt);wt=setTimeout(push,700)}}
function push(){const body={upd:state.upd,json:JSON.stringify(state)};wq=wq.then(()=>ref.set(body)).then(()=>{syncSt='ok';paintSync()}).catch(e=>{syncSt=e&&e.code==='quota_exceeded'?'full':'err';paintSync()})}
function paintSync(){const el=$('#sync');if(el)el.textContent=SYNC[syncSt]}
const SYNC={local:'Tus datos se guardan solo en este dispositivo. Nadie más los ve.',ok:'Guardado en tu cuenta. Lo verás igual en cualquier dispositivo.',slow:'Aún no se puede conectar con tu cuenta; guardamos en este dispositivo.',err:'No se pudo guardar en tu cuenta; los datos siguen en este dispositivo.',full:'Tu almacenamiento en la cuenta está lleno.'};
async function sync(){
  try{
    const c=window.claude;if(!c||!c.use)return;
    const [d,u]=await Promise.all([c.use('db'),c.use('user')]);
    const id=u&&await u.id();if(!d||!id)return;
    ref=d.doc('data/users/'+id+'/app');
    let first=true;const timer=setTimeout(()=>{syncSt='slow';paintSync()},10000);
    ref.onSnapshot(s=>{
      if(s.metadata.hasPendingWrites)return;
      const conf=!s.metadata.fromCache;if(conf)clearTimeout(timer);
      if(s.exists){const r=s.data()||{};if(+r.upd>state.upd){try{state=norm(JSON.parse(r.json));if(applyRec())save();localStorage.setItem(K,JSON.stringify(state))}catch(e){}render()}else if(first&&conf&&+r.upd<state.upd&&state.upd>0)push()}
      else if(first&&conf&&state.upd>0)push();
      if(conf){first=false;if(syncSt!=='err')syncSt='ok';paintSync()}
    },()=>{clearTimeout(timer);syncSt='local';paintSync()});
  }catch(e){}
}

/* ---------- views ---------- */
const txRow=t=>{const c=cat(t.c),dd=pd(t.d);return `<div class="swr"><div class="swbg" aria-hidden="true">${ic('minus')}Eliminar</div><button class="tx" data-edit="${esc(t.id)}" aria-label="${esc(t.n||c.n)}, ${t.t==='in'?'ingreso':'gasto'} de ${f(t.a)}. Desliza a la izquierda para eliminar"><span class="ci" style="background:${c.c}">${catIc(t.c)}</span><span><b>${esc(t.n||c.n)}</b><small>${t.rec?`<span class="rtag">${ic('subs')}</span> `:''}${c.n}${acTag(t)} · ${dd.getDate()} ${MES[dd.getMonth()].slice(0,3)}</small></span><span class="num ${t.t}">${t.t==='in'?'+':'−'}${f(t.a)}</span></button></div>`};
const sorted=()=>[...state.tx].sort((a,b)=>b.d.localeCompare(a.d)||b.ts-a.ts);
const GEAR=`<button class="navb g set" data-act="settings" aria-label="Ajustes">${ic('gear')}</button>`;
const NeritoRig=(()=>{let run=false;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const META={"body": [233, 144, 626, 737], "blank": [233, 144, 626, 737], "armL": [145, 426, 163, 210], "armR": [793, 386, 156, 217], "legL": [371, 811, 146, 187], "legR": [593, 821, 162, 121], "coin": [594, 47, 129, 126], "spark": [504, 54, 80, 87], "excL": [126, 166, 153, 227], "excR": [842, 184, 146, 175], "coins2": [150, 909, 241, 124]};
const _M=[['happy','Feliz','Vas bien: te quedan 1154 € este mes. ¡Sigue así y me llenas!'],['excited','Emocionado','¡Llevas un 62 % ahorrado! Me estoy poniendo gordito.'],['calm','Tranquilo','Vamos justitos este mes. Cada euro cuenta.'],['worried','Preocupado','Uy… este mes vas 120 € por encima. ¿Frenamos un poco?'],['sleepy','Dormido','Zzz… Anota tu primer movimiento del mes y me despierto.']];
const OUT='#360a01';
const img=(k,extra='')=>{const [x,y,w,h]=META[k];return `<image href="p/${k}.webp" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`};
const FACES={
calm:`<g class="eyes"><g class="pup"><ellipse cx="408" cy="586" rx="21" ry="28" fill="${OUT}"/><ellipse cx="622" cy="590" rx="21" ry="28" fill="${OUT}"/><circle cx="416" cy="574" r="8" fill="#fff"/><circle cx="630" cy="578" r="8" fill="#fff"/></g></g>
 <path d="M478 642q34 30 68 0" stroke="${OUT}" stroke-width="13" fill="none" stroke-linecap="round"/>`,
worried:`<path d="M362 528l78-24M668 528l-78-24" stroke="${OUT}" stroke-width="12" stroke-linecap="round"/>
 <g class="eyes"><g class="pup"><ellipse cx="408" cy="588" rx="25" ry="31" fill="#fff" stroke="${OUT}" stroke-width="10"/><ellipse cx="622" cy="592" rx="25" ry="31" fill="#fff" stroke="${OUT}" stroke-width="10"/><circle cx="410" cy="596" r="12" fill="${OUT}"/><circle cx="624" cy="600" r="12" fill="${OUT}"/></g></g>
 <path d="M466 664q11.5-16 23 0t23 0 23 0 23 0" stroke="${OUT}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
sleepy:`<path d="M366 586q42 30 84 0M580 590q42 30 84 0" stroke="${OUT}" stroke-width="13" fill="none" stroke-linecap="round"/>
 <ellipse class="snore" cx="514" cy="656" rx="15" ry="19" fill="#7a1d0c" stroke="${OUT}" stroke-width="10"/>`};
let uid=0;const INST=[];
function make(host,mood){const id='n'+(++uid);
  host.innerHTML=`<svg class="nr" viewBox="40 0 1000 1080" role="img" aria-label="Nerito">
  <ellipse class="shadow" cx="545" cy="1012" rx="230" ry="26" fill="#1a1f33" opacity=".13"/>
  <g class="fig">
    <g class="legL">${img('legL')}</g><g class="legR">${img('legR')}</g>
    <g class="armL">${img('armL')}</g><g class="armR">${img('armR')}</g>
    <g class="bod">${img('body','class="withface"')}${img('blank','class="noface"')}<g class="face"></g>${hatOn()}</g>
    <g class="fx"></g>
  </g>
  <g class="exc">${img('excL','class="eL"')}${img('excR','class="eR"')}</g>
  <g class="parts"></g></svg>`;
  const q=s=>host.querySelector(s);
  const I={host,svg:q('svg'),fig:q('.fig'),aL:q('.armL'),aR:q('.armR'),lL:q('.legL'),lR:q('.legR'),face:q('.face'),wf:q('.withface'),nf:q('.noface'),fx:q('.fx'),sh:q('.shadow'),exc:q('.exc'),eL:q('.eL'),eR:q('.eR'),parts:q('.parts'),mood:null,tap:-9,blink:-9,blinkAt:0,ps:[]};
  setMood(I,mood);I.svg.addEventListener('click',()=>tap(I));INST.push(I);return I}
function setMood(I,m){I.mood=m;const own=FACES[m];I.wf.style.display=own?'none':'';I.nf.style.display=own?'':'none';I.face.innerHTML=own||'';
  I.fx.innerHTML=m==='worried'?`<g class="sweat"><path d="M712 470c-16 26-24 38-24 50a24 24 0 0 0 48 0c0-12-8-24-24-50z" fill="#8fd3ff" stroke="${OUT}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="702" cy="518" rx="5" ry="9" fill="#fff"/></g>`
   :m==='sleepy'?[0,1,2].map(k=>`<text class="z" x="760" y="330" font-size="${70+k*16}" font-weight="900" font-family="Nunito,system-ui,sans-serif" fill="#fff" stroke="${OUT}" stroke-width="10" paint-order="stroke" stroke-linejoin="round">Z</text>`).join('')
   :m==='happy'?[[220,330,.9],[860,300,.7],[300,180,.55],[800,820,.6]].map(([x,y,s])=>`<g class="tw" data-x="${x}" data-y="${y}" data-s="${s}">${img('spark')}</g>`).join(''):'';
  I.exc.style.display=m==='excited'?'':'none'}
function tap(I){const t=performance.now()/1000;if(t-I.tap<.9)return;I.tap=t;if(navigator.vibrate)navigator.vibrate(15);
  for(let k=0;k<5;k++)I.ps.push({t0:t+.18+k*.05,vx:(k-2)*150+(Math.random()-.5)*60,vy:-(560+Math.random()*200),r:(Math.random()-.5)*720})}
/* easing */
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),eo=k=>1-(1-k)**3,eio=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,S=Math.sin,PI=Math.PI;
function pose(m,t,I){let p={x:0,y:0,r:0,sx:1,sy:1,aL:0,aR:0,lL:0,lR:0};
  if(m==='happy'){const P=.9,ph=(t/P)%1,h=S(PI*ph),c=Math.max(0,1-Math.min(ph,1-ph)/.13);
    p.y=-34*h;p.sy=1-.09*c+.05*h;p.sx=1+.08*c-.03*h;p.r=4*S(2*PI*t/1.8);
    p.aL=8+20*S(2*PI*t/.6);p.aR=-8-20*S(2*PI*t/.6+PI/2);p.lL=10*S(2*PI*ph);p.lR=-p.lL}
  else if(m==='excited'){const P=.95,ph=(t/P)%1;
    if(ph<.2){const k=eio(ph/.2);p.sy=1-.2*k;p.sx=1+.15*k;p.aL=-35*k;p.aR=35*k;p.lL=-6*k;p.lR=6*k}
    else if(ph<.62){const k=(ph-.2)/.42;p.y=-120*S(PI*k);const st=cl(1-k*2.2);p.sy=1+.16*st;p.sx=1-.1*st;p.aL=20+28*S(2*PI*t/.22);p.aR=-20-28*S(2*PI*t/.22);p.lL=22*S(PI*k);p.lR=-22*S(PI*k);p.r=-6*S(PI*k)}
    else if(ph<.74){const k=(ph-.62)/.12,s=S(PI*k);p.sy=1-.2*s;p.sx=1+.16*s;p.aL=-20*s;p.aR=20*s}
    else{const k=(ph-.74)/.26;p.sy=1+.07*S(2*PI*k)*(1-k);p.sx=1-.05*S(2*PI*k)*(1-k)}}
  else if(m==='calm'){const s=S(2*PI*t/3);p.sy=1+.02*s;p.sx=1-.014*s;p.r=2.5*S(2*PI*t/5);p.aL=-58+7*S(2*PI*t/3);p.aR=58-7*S(2*PI*t/3+.6)}
  else if(m==='worried'){const g=(t%2.6)<.35?S(PI*(t%2.6)/.35):0;p.x=3*S(2*PI*t*13);p.sy=.97-.05*g;p.sx=1.025+.03*g;p.aL=-108+4*S(2*PI*t*9);p.aR=108+4*S(2*PI*t*9+1)}
  else if(m==='sleepy'){const s=S(2*PI*t/3.6);p.sy=1+.045*s;p.sx=1-.03*s;p.r=-6+2*s;p.aL=-118+3*s;p.aR=118-3*s;p.y=2*s}
  const tt=t-I.tap;
  if(tt>=0&&tt<1.05){const o={...p};
    if(tt<.16){const k=eio(tt/.16);p.sy=1-.24*k;p.sx=1+.2*k;p.y=0;p.aL=-40*k;p.aR=40*k}
    else if(tt<.62){const k=(tt-.16)/.46;p.y=-190*S(PI*k);const st=cl(1-k*2);p.sy=1+.22*st;p.sx=1-.13*st;p.r=-360*eio(k);p.aL=30;p.aR=-30;p.lL=25*S(PI*k);p.lR=-25*S(PI*k)}
    else if(tt<.76){const k=(tt-.62)/.14,s=S(PI*k);p.y=0;p.r=0;p.sy=1-.24*s;p.sx=1+.2*s;p.aL=-25*s;p.aR=25*s}
    else{const k=(tt-.76)/.29,w=S(3*PI*k)*(1-k);p.y=0;p.r=0;p.sy=o.sy+.1*w;p.sx=o.sx-.07*w;p.aL=o.aL+(1-k)*20;p.aR=o.aR-(1-k)*20}
    p.tapFace=true}
  return p}
const set=(el,v)=>el.setAttribute('transform',v);
function frame(now){const t=now/1000;for(let i=INST.length-1;i>=0;i--)if(!INST[i].host.isConnected)INST.splice(i,1);if(!INST.length){run=false;return}
  for(const I of INST){if(!I.host.isConnected)continue;const p=pose(I.mood,t,I);
    set(I.fig,`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) translate(545 1005) rotate(${p.r.toFixed(2)} 0 ${(-420*(p.tapFace&&Math.abs(p.r)>1?1:0))}) scale(${p.sx.toFixed(3)} ${p.sy.toFixed(3)}) translate(-545 -1005)`);
    set(I.aL,`rotate(${p.aL.toFixed(1)} 262 556)`);set(I.aR,`rotate(${p.aR.toFixed(1)} 838 552)`);set(I.lL,`rotate(${p.lL.toFixed(1)} 440 862)`);set(I.lR,`rotate(${p.lR.toFixed(1)} 668 872)`);
    const air=cl(-p.y/190);set(I.sh,`translate(545 1012) scale(${(1-.55*air).toFixed(3)}) translate(-545 -1012)`);I.sh.setAttribute('opacity',(.13*(1-.5*air)).toFixed(3));
    // face swap during tap
    const own=FACES[I.mood]&&!p.tapFace;I.wf.style.display=own?'none':'';I.nf.style.display=own?'':'none';I.face.style.display=own?'':'none';
    // blink + look
    const e=I.face.querySelector('.eyes');if(e){if(t>I.blink+.14&&t>I.blinkAt){I.blink=t;I.blinkAt=t+2+Math.random()*3}const b=t-I.blink<.14?S(PI*(t-I.blink)/.14):0;set(e,`translate(0 590) scale(1 ${(1-.92*b).toFixed(3)}) translate(0 -590)`);
      const pu=I.face.querySelector('.pup');const lk=I.mood==='calm'?Math.round(S(t*.9)*1.4)*9:I.mood==='worried'?S(t*3.1)*7:0;set(pu,`translate(${lk.toFixed(1)} 0)`)}
    if(I.mood==='sleepy'){I.fx.querySelectorAll('.z').forEach((z,k)=>{const ph=((t/3)+k/3)%1;z.setAttribute('transform',`translate(${(ph*90).toFixed(1)} ${(-ph*170).toFixed(1)})`);z.setAttribute('opacity',(S(PI*ph)).toFixed(2))});
      const sn=I.face.querySelector('.snore');if(sn)set(sn,`translate(514 656) scale(${(1+.25*S(2*PI*t/3.6)).toFixed(3)}) translate(-514 -656)`)}
    if(I.mood==='worried'){const sw=I.fx.querySelector('.sweat');const ph=(t/1.6)%1;set(sw,`translate(0 ${(ph*60).toFixed(1)})`);sw.setAttribute('opacity',(ph<.15?ph/.15:1-(ph-.15)/.85).toFixed(2))}
    if(I.mood==='happy')I.fx.querySelectorAll('.tw').forEach((g,k)=>{const ph=((t/1.5)+k*.27)%1,s=+g.dataset.s*S(PI*ph);const [x,y]=META.spark;set(g,`translate(${g.dataset.x} ${g.dataset.y}) scale(${s.toFixed(3)}) rotate(${(ph*90).toFixed(0)}) translate(${-x-40} ${-y-43})`)});
    if(I.mood==='excited'){const k=1+.12*S(2*PI*t/.3);set(I.eL,`translate(300 400) scale(${k.toFixed(3)}) translate(-300 -400)`);set(I.eR,`translate(830 400) scale(${(2-k).toFixed(3)}) translate(-830 -400)`)}
    // coin particles
    I.ps=I.ps.filter(c=>t-c.t0<1.4);let h='';for(const c of I.ps){const d=t-c.t0;if(d<0)continue;const x=545+c.vx*d,y=200+c.vy*d+900*d*d,[cx,cy,w,hh]=META.coin;
      h+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(c.r*d).toFixed(0)}) scale(.7)" opacity="${cl(1.4-d).toFixed(2)}"><image href="p/coin.webp" x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}"/></g>`}
    I.parts.innerHTML=h}
  if(!RM)requestAnimationFrame(frame);else run=false}

return{mount(host,mood){const I=make(host,mood);if(!run){run=true;requestAnimationFrame(frame)}return I},tap}})();
let petReact=null,petTap=0;const PETMAP={sleepy:'sleepy',worried:'worried',excited:'excited',happy:'happy',meh:'calm',react:'happy'};
const PETL={sleepy:'dormido',worried:'preocupado',excited:'emocionado',happy:'feliz',meh:'tranquilo',react:'contento'};
function petMood(bal,rate,n,st){
  const pick=a=>a[(new Date().getDate()+petTap)%a.length];
  if(!n)return{k:'sleepy',m:pick(['Zzz… Anota tu primer movimiento del mes y me despierto.','Estoy echando una siesta. ¿Me cuentas qué has gastado hoy?'])};
  const B=budList(today().slice(0,7)),ov=B.find(x=>x.st==='over'),wn=B.find(x=>x.st==='warn'),pl=state.plan,hr=new Date().getHours();
  if(ov&&bal>=0)return{k:'worried',m:pick([`Te has pasado ${f0(ov.sp-ov.b)} en ${esc(cat(ov.k).n)}. ¿Frenamos ahí el resto del mes?`,`${esc(cat(ov.k).n)} se ha comido su presupuesto. ¡Aún podemos cerrar bien el mes!`])};
  if(!st.today&&st.cur>=3&&hr>=19)return{k:'meh',m:`¡Tu racha de ${st.cur} días se apaga hoy! Anota cualquier cosa para salvarla.`};
  if(pl&&pl.save>0&&bal>=pl.save)return{k:'excited',m:pick([`¡Ya has llegado a tu objetivo de ahorrar ${f0(pl.save)}! Me siento llenito.`,`Objetivo cumplido: ${f0(bal)} ahorrados. Al cerrar el mes te doy tu premio.`])};
  if(bal<0)return{k:'worried',m:pick([`Uy… este mes vas ${f0(-bal)} por encima. ¿Frenamos un poco?`,`Me estoy quedando vacío: ${f0(-bal)} en rojo. ¡Tú puedes darle la vuelta!`])};
  if(rate>=30||st.cur>=7)return{k:'excited',m:pick([`¡Llevas un ${rate} % ahorrado! Me estoy poniendo gordito.`,st.cur>=7?`¡${st.cur} días seguidos anotando! Eres mi persona favorita.`:`¡${rate} % ahorrado! Esto va genial.`])};
  if(wn)return{k:'meh',m:`Ojo con ${esc(cat(wn.k).n)}: te quedan ${f0(Math.max(0,wn.b-wn.sp))} de presupuesto.`};
  if(rate>=10)return{k:'happy',m:pick([`Vas bien: te quedan ${f0(bal)} este mes.`,`Un ${rate} % ahorrado. ¡Sigue así y me llenas!`])};
  return{k:'meh',m:pick(['Vamos justitos este mes. Cada euro cuenta.',`Te quedan ${f0(bal)}. Un pequeño ahorro hoy y me pongo contento.`])}}
function petHTML(bal,rate,n,st){let P=petMood(bal,rate,n,st),react=false;
  if(petReact&&Date.now()-petReact.at<6000){react=true;P={k:bal<0?'worried':'react',m:petReact.t==='in'?`¡Bien! ${f(petReact.a)} más para la hucha.`:bal<0?`Anotado… pero vamos ${f0(-bal)} en rojo.`:'Anotado. ¡Gracias por contármelo!'}}
  const deco={sleepy:'<span class="zz"><i>z</i><i>z</i><i>Z</i></span>',worried:'<svg class="sweat" viewBox="0 0 20 28" aria-hidden="true"><path d="M10 2C6 10 3 14 3 18a7 7 0 0 0 14 0c0-4-3-8-7-16z" fill="#7cc8ff" stroke="#fff" stroke-width="2"/></svg>',
    excited:'<span class="spk"><i></i><i></i><i></i></span>',happy:'<span class="hrt"><i></i><i></i></span>',react:'<span class="spk"><i></i><i></i><i></i></span>',meh:''}[P.k];
  return `<section class="g card pet pet-${P.k} ${react?'react':''}"><button class="petimg" data-pet data-mood="${PETMAP[P.k]}" ${react?'data-react="1"':''} aria-label="Nerito está ${PETL[P.k]}. Tócalo"></button>
  <div class="bubble" aria-live="polite"><b>Nerito</b><span>${P.m}</span></div></section>`}
function vHome(){
  const [y,m]=month.split('-').map(Number),cur=month===today().slice(0,7);
  const {i,o}=monthSum(month),bal=i-o,rate=i>0?Math.max(0,Math.round(bal/i*100)):0;
  const lv=lvlOf(state.xp),st=streaks();
  const byC={};for(const t of state.tx)if(t.t==='out'&&t.d.slice(0,7)===month)byC[t.c]=(byC[t.c]||0)+t.a;
  const cats=Object.entries(byC).sort((a,b)=>b[1]-a[1]),mx=cats[0]?cats[0][1]:1,top=cats.slice(0,5),rest=cats.slice(5).reduce((s,c)=>s+c[1],0);
  const mtx=sorted().filter(t=>t.d.slice(0,7)===month),R=44,C=2*Math.PI*R;
  const hint=!st.today?(st.cur?`Anota algo hoy para no perder tu racha`:'Anota algo hoy para empezar una racha'):`${lv.need-lv.into} XP para el nivel ${lv.L+1}`;
  const wm=cur?ds(new Date(y,m-2,1)).slice(0,7):month;
  const feat=state.feat&&state.pins[state.feat]?PINS.find(p=>p.id===state.feat):null;
  return `
  <header class="top">
    <button class="navb g" data-m="-1" aria-label="Mes anterior">${ic('left')}</button>
    <h1>${MES[m-1]}${y!==new Date().getFullYear()?' '+y:''}</h1>
    <button class="navb g" data-m="1" aria-label="Mes siguiente" ${cur?'disabled style="opacity:.35"':''}>${ic('right')}</button>
    ${state.dev?'<span class="devpill">DEV</span>':''}${GEAR}
  </header>
  ${state.sample?`<div class="banner g card"><span>Datos de ejemplo</span><button data-act="reset">Empezar de cero</button></div>`:''}
  ${cur?xmCard():''}
  ${cur?nyCard():''}
  ${cur?yearCard():''}
  ${cur?homeNudges():''}
  <section class="g card">
    <div class="hero">
      <div><div class="lbl">Te queda este mes</div><div class="big ${bal<0?'out':''}">${bal<0?'−':''}${f0(Math.abs(bal))}</div></div>
      <div class="ring" aria-label="Tasa de ahorro ${rate} %"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}" fill="none" stroke="var(--fill)" stroke-width="11"/><circle cx="50" cy="50" r="${R}" fill="none" stroke="var(--ringc)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*Math.min(rate,100)/100} ${C}"/></svg><b>${rate} %<small>ahorrado</small></b></div>
    </div>
    <div class="duo"><div><span class="lbl">Ingresos</span><strong class="in">${f(i)}</strong></div><div><span class="lbl">Gastos</span><strong class="out">${f(o)}</strong></div></div>
    ${cur?planLine(bal):''}
    <div class="qa"><button class="btn qo" data-add="out">${ic('minus')}Añadir gasto</button><button class="btn qi" data-add="in">${ic('plus')}Añadir ingreso</button></div>
  </section>
  ${homeShortcuts()}
  ${cur?petHTML(bal,rate,mtx.length,st):''}
  ${(()=>{const it=cur?nyRows():[];if(cur&&dailyOk()&&seasonOpen('bas'))it.push(`<button class="srow" data-act="spingo"><span class="ci" style="background:var(--blue)">${GIFT}</span><span><b>Tirada gratis del día</b><small>Máquina de pegatinas</small></span>${ic('right')}</button>`);
    {const M=dayMissionsLeft();if(cur&&M.left&&!state.sample)it.push(`<button class="srow" data-gm="go"><span class="ci" style="background:#30b55c">${ic('cal')}</span><span><b>Misiones de hoy</b><small>${M.done} de ${M.tot} hechas · ganan XP y monedas</small></span>${ic('right')}</button>`)}
    if(cur&&!(state.sample&&!state.tx.length)){const A=aiAlerts();if(A.length)it.push(`<button class="srow" data-ai="open"><span class="ci" style="background:linear-gradient(145deg,#bf5af2,var(--blue))">${ic('star')}</span><span><b>Nerito ha visto algo</b><small>${esc(A[0].t)}</small></span>${ic('right')}</button>`)}
    if(cur&&wm&&state.tx.some(t=>t.d.slice(0,7)===wm))it.push(`<button class="srow" data-wrap="${wm}"><span class="ci" style="background:linear-gradient(145deg,var(--acc2),var(--blue))">${ic('cal2')}</span><span><b>Tu resumen de ${MES[+wm.slice(5)-1]}</b><small>${state.wrapSeen[wm]?'Vuelve a verlo':'Nuevo · +50 monedas al verlo'}</small></span>${ic('right')}</button>`);
    if(cur)it.push(`<button class="srow" data-edu="tip"><span class="ci" style="background:#ff9f0a">${ic('bulb')}</span><span><b>Consejo del día</b><small>${esc(EDU_TIPS[eduTipIdx()][0])}</small></span>${ic('right')}</button>`);
    if(cur)it.push(`<button class="srow" data-soc="open:retos"><span class="ci" style="background:#bf5af2">${ic('users')}</span><span><b>Semana sin delivery</b><small>Reto con amigos · vas 1.º con Laura</small></span>${ic('right')}</button>`);
    if(cur&&!state.sample&&!(state.notif&&state.notif.on)&&!state.notifHide&&state.tx.length>=3)it.push(`<button class="srow" data-nfa="open"><span class="ci" style="background:#ff9f0a">${ic('cal')}</span><span><b>Que Nerito te lo recuerde</b><small>Un aviso al día para apuntar tus gastos</small></span>${ic('right')}</button>`);
    if(advPending())it.push(`<button class="srow" data-act="adventgo"><span class="ci" style="background:linear-gradient(135deg,#c8203d,#1f8a4c)">${GIFT}</span><span><b>${advTodayOpen()?'Tu casilla de Adviento':'Casillas de Adviento sin abrir'}</b><small>${advPending()} por abrir</small></span>${ic('right')}</button>`);
    return it.length?`<div class="sgh" style="margin-top:6px">Para hoy</div><section class="g card slist">${it.join('')}</section>`:''})()}
  <button class="g card lvl mini" data-tab="game" aria-label="Ver tu progreso">
    ${feat?pinSvg(feat,1,48):`<span class="badge">${lv.L}</span>`}
    <span><span class="h2" style="margin:0"><b>Nivel ${lv.L} · ${TITLES[Math.min(lv.L-1,TITLES.length-1)]}</b><span style="display:flex;gap:10px"><span class="lbl coin" style="display:flex;align-items:center;gap:3px">${ic('coin')}${state.coins}</span><span class="lbl flame" style="display:flex;align-items:center;gap:3px">${ic('flame')}${st.cur}</span></span></span>
    <span class="bar"><i style="width:${lv.into/lv.need*100}%"></i></span><span class="lbl">${hint}</span></span>
  </button>
  ${!cur&&wm&&state.tx.some(t=>t.d.slice(0,7)===wm)?`<button class="g card linkcard" data-wrap="${wm}"><span class="ci">${ic('cal2')}</span><span><b>Tu resumen de ${MES[+wm.slice(5)-1]}</b><small>${state.wrapSeen[wm]?'Vuelve a verlo':'Nuevo · +50 monedas al verlo'}</small></span>${ic('right')}</button>`:''}
  ${(()=>{const L=budList(month);return L.length?`<section class="g card"><div class="h2"><h2>Presupuestos</h2><button data-tab="goals">Ver todos</button></div>${L.slice(0,3).map(x=>budRow(x,1)).join('')}</section>`:''})()}
  ${spendCard()}
  <section class="g card"><div class="h2"><h2>Últimos movimientos</h2>${mtx.length?'<button data-tab="list">Ver todos</button>':''}</div>
    ${mtx.length?mtx.slice(0,5).map(txRow).join(''):emptyN('No hay movimientos este mes. Cuéntame tu primer gasto o ingreso.',cur?'<button class="btn" data-add="out" style="max-width:260px">Añadir gasto</button>':'')}
  </section>`;
}
function vList(){
  const qq=q.trim().toLowerCase();
  const all=sorted().filter(t=>(filt==='all'||t.t===filt)&&(!fcat||t.c===fcat)&&(!facc||t.ac===facc)&&perOk(t.d)&&(!qq||(t.n||'').toLowerCase().includes(qq)||cat(t.c).n.toLowerCase().includes(qq))),trs=filt==='all'&&!fcat?state.trf.filter(x=>perOk(x.d)&&(!facc||x.from===facc||x.to===facc)&&(!qq||'traspaso'.includes(qq)||(x.n||'').toLowerCase().includes(qq))).map(x=>({...x,tr:1,ts:x.ts||0})):[],rows=(trs.length?[...all,...trs].sort((a,b)=>b.d.localeCompare(a.d)||b.ts-a.ts):all).slice(0,300);
  const groups={};for(const t of rows)(groups[t.d]=groups[t.d]||[]).push(t);
  const RA=state.rec.filter(r=>!r.off&&!recDone(r)),ro=RA.filter(r=>r.t==='out').reduce((s,r)=>s+recMonthly(r),0),ri=RA.filter(r=>r.t==='in').reduce((s,r)=>s+recMonthly(r),0);
  return `<header class="top"><h1>Movimientos</h1>${GEAR}</header>
  ${tipHTML('list')}
  <button class="g card linkcard" data-act="recs"><span class="ci">${ic('subs')}</span><span><b>Recurrentes</b><small>${RA.length?`${RA.length} activos · −${f0(ro)} y +${f0(ri)} al mes`:'Anota solos tus gastos fijos: cada semana, mes o año'}</small></span>${ic('right')}</button>
  <input class="search" id="q" type="search" placeholder="Buscar concepto o categoría" value="${esc(q)}" aria-label="Buscar">
  <div class="seg" style="margin-bottom:6px">${[['all','Todo'],['in','Ingresos'],['out','Gastos']].map(([k,l])=>`<button data-f="${k}" class="${filt===k?'on':''}">${l}</button>`).join('')}</div>
  ${filterBar(all,qq)}
  ${rows.length?Object.entries(groups).map(([d,ts])=>{const dd=pd(d),net=ts.reduce((s,t)=>s+(t.tr?0:t.t==='in'?t.a:-t.a),0);return `<div class="day"><span>${d===today()?'Hoy':d===addD(today(),-1)?'Ayer':DIA[dd.getDay()]+' '+dd.getDate()+' de '+MES[dd.getMonth()]}</span><span class="num">${net>=0?'+':'−'}${f(Math.abs(net))}</span></div><div class="g card" style="padding:4px 12px">${ts.map(t=>t.tr?trRow(t):txRow(t)).join('')}</div>`}).join(''):(state.tx.length?emptyN('No hay movimientos que coincidan con la búsqueda.'):emptyN('Aún no has apuntado nada. ¡Empieza por tu último gasto!','<button class="btn" data-add="out" style="max-width:260px">Añadir gasto</button>'))}`;
}
function vGame(){
  const lv=lvlOf(state.xp),st=streaks(),c=ctx(),t=today();
  const start=addD(monday(t),-7*15),cells=[];for(let d=start;d<=addD(monday(t),6);d=addD(d,1))cells.push(d);
  const set=new Set(state.act),got=ACH.filter(a=>state.ach[a.id]).length;
  const head=`<header class="top"><h1>Premios</h1><span class="pill g coin" style="margin-left:auto">${ic('coin')}${state.coins}</span>${GEAR}</header>
  <div class="seg g" style="margin-bottom:14px;padding:4px">${[['stk','Stickers'],['res','Nivel y retos'],['shop','Tienda']].map(([k,l])=>`<button data-sub="${k}" class="${sub===k?'on':''}">${l}</button>`).join('')}</div>${tipHTML('game')}`;
  if(sub==='shop')return head+vShop();
  if(sub==='stk'){const op=seasonOpen(mach),C=COLS[mach];return head+`<div class="colsel" role="tablist" aria-label="Máquina">${Object.entries(COLS).map(([k,o])=>`<button role="tab" data-mach="${k}" aria-selected="${mach===k}" class="${mach===k?'on':''} ${k}">${k==='nav'?SNOW:''}${o.n}${o.from?`<small>${seasonOpen(k)?`${seasonLeft(k)} días`:'cerrada'}</small>`:''}</button>`).join('')}</div>
    ${advOpen()?(()=>{const n=advPending();return `<button class="advbtn ${n?'lit':''}" data-act="advent"><span class="ai">${GIFT}</span><span><b>Calendario de Adviento</b><small>${n?(advTodayOpen()?'Tu casilla de hoy te espera':`Tienes ${n} ${n===1?'casilla':'casillas'} sin abrir`):'Vuelve mañana para abrir la siguiente'}</small></span>${n?`<span class="dot">${n}</span>`:ic('right')}</button>`})():''}
    <section class="g card mcard-${mach}" style="text-align:center">${mach==='nav'?`<div class="seas">${SNOW}<span>${op?`Máquina de temporada · quedan <b>${seasonLeft('nav')} días</b> (hasta el 6 de enero)`:'Vuelve el 1 de diciembre. Tus pegatinas de Navidad se quedan.'}</span></div>`:''}<div class="gbal"><span class="coin">${ic('coin')}</span>${state.coins} monedas</div>
    <div id="m3d" class="m3d" aria-label="Máquina de cápsulas de ${C.n} en 3D. Arrastra para girarla"></div>
    <div class="spinb"><button class="btn" id="spin" data-act="spin" ${op?'':'disabled'}>${!op?'Fuera de temporada':dailyOk()?'Tirada gratis del día':state.free?`Girar gratis · ${state.free} ${state.free===1?'tirada':'tiradas'}`:`Girar · ${COST} monedas`}</button>
    ${op?`<button class="btn ghost" id="spin10" data-act="spin10">10 tiradas · ${COST10} monedas</button>`:''}</div>
    <p class="note">${dailyOk()?'Tienes 1 tirada gratis hoy.':'Mañana tendrás otra tirada gratis.'} Esta máquina solo da pegatinas de ${C.n}. Arrastra para girarla.<br>${['c','r','e','l'].map(k=>`${RARS[k].n} ${colW(mach)[k]} %`).join(' · ')}${C.pityL&&inCol(mach).some(x=>x.r==='l'&&!state.stk[x.id])?`<br>La legendaria te sale seguro como mucho en ${Math.max(1,C.pityL-((state.pity||{})[mach]||0))} ${C.pityL-((state.pity||{})[mach]||0)===1?'tirada':'tiradas'}.`:''}</p></section>
    <section class="g card" id="album"><div class="h2"><h2>Álbumes</h2><span class="lbl">${Object.keys(COLS).length} colecciones</span></div>${Object.entries(COLS).map(([k,o])=>{const L=inCol(k),own=L.filter(x=>state.stk[x.id]).length,f=L.filter(x=>state.stk[x.id]).slice(-1)[0];
      return `<button class="albcover alb-${k}" data-book="${k}" aria-label="Abrir álbum ${o.n}${state.seals&&state.seals[k]?', completado':''}"><span class="bookic">${state.seals&&state.seals[k]?sealSvg(k,46):''}<span>${o.n}</span>${f?stkSvg(f,1,46):''}</span><span><b style="font-size:18px">Álbum ${o.n}</b><small class="lbl" style="display:block">${state.seals&&state.seals[k]?'<b class="donet">Completado</b> · ':''}${own} de ${L.length}${o.from?' · de temporada':''} · Toca para abrirlo</small><span class="bar" style="--c:${o.c};--c2:${o.c2}"><i style="width:${own/L.length*100}%"></i></span></span>${ic('right')}</button>`}).join('')}</section>`}
  const w=monday(today()),left=7-((pd(today()).getDay()+6)%7);
  return head+plusCard()+`
  <section class="g card lvl"><div class="badge" style="width:78px;height:78px;font-size:36px;border-radius:24px">${lv.L}</div>
    <div><div class="h2" style="margin:0"><h2>Nivel ${lv.L} · ${TITLES[Math.min(lv.L-1,TITLES.length-1)]}</h2></div><div class="bar"><i style="width:${lv.into/lv.need*100}%"></i></div><div class="lbl">${lv.into} / ${lv.need} XP · ${state.xp} XP en total</div></div></section>
  ${frzCard()}
  ${betCard()}
  ${missionsCard()}
  ${nyRetoCard()}
  ${svrCard()}
  ${nearCard(c)}
  <section class="g card"><div class="h2"><h2>Vitrina de pines</h2><span class="lbl">${PINS.filter(p=>state.pins[p.id]).length} de ${PINS.length}</span></div>
    <div class="vit">${PINS.map(p=>{const on=!!state.pins[p.id];return `<button data-pin="${p.id}" class="${on?'':'lk'}">${pinSvg(p,on,64)}<span>${p.n}</span></button>`}).join('')}</div>
    <p class="note">Los pines se ganan subiendo de nivel, con logros, retos semanales y misiones. Toca uno para verlo.</p></section>
  <section class="g card"><div class="stats">
    <div><span class="lbl">Racha actual</span><strong class="flame">${st.cur} ${st.cur===1?'día':'días'}</strong></div>
    <div><span class="lbl">Mejor racha</span><strong>${st.best} días</strong></div>
    <div><span class="lbl">Movimientos</span><strong>${c.n}</strong></div>
    <div><span class="lbl">Retos superados</span><strong>${c.chs}</strong></div>
    <div><span class="lbl">Meses en verde seguidos</span><strong class="in" style="color:var(--green)">${greenStreak().cur}</strong></div>
    <div><span class="lbl">Misiones hechas</span><strong>${c.ms}</strong></div></div>
    <div class="h2" style="margin:18px 0 4px"><h2>Días registrados</h2><span class="lbl">16 semanas</span></div>
    <div class="cal">${cells.map(d=>`<i class="${set.has(d)?'on':(state.frz||[]).includes(d)?'fz':''} ${d===t?'td':''}" title="${pd(d).getDate()} ${MES[pd(d).getMonth()]}" ${d>t?'style="opacity:.3"':''}></i>`).join('')}</div>
    <p class="note">Gana 15 XP el primer registro de cada día y 10 XP por movimiento (hasta 10 al día).</p></section>
  <details class="g card"><summary><h2>Logros</h2><span class="lbl">${got} de ${ACH.length} · ver</span></summary><div class="ach">${ACH.map(a=>`<div class="${state.ach[a.id]?'':'lock'}">${medalSvg(a,state.ach[a.id],54)}<b>${a.n}</b><small>${a.d}</small>${achFoot(a,c)}</div>`).join('')}</div></details>
`;
}
const A11Y=[['big','Texto más grande','Agranda letras y botones en toda la app'],['rm','Reducir movimiento','Quita animaciones, giros y transiciones'],['hc','Más contraste','Textos y bordes más marcados, fondos menos transparentes']];
function applyA11y(){const a=state.a11y||{};for(const [k] of A11Y)document.documentElement.classList.toggle('a-'+k,!!a[k])}
function vSettings(){const L=(ico,t,sub,attr,col)=>`<button class="srow" ${attr}><span class="ci" style="background:${col||'var(--blue)'}">${ic(ico)}</span><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span>${ic('right')}</button>`;
  return `<header class="top"><button class="navb g" data-act="sback" aria-label="Volver">${ic('left')}</button><h1>Ajustes</h1></header>
  ${plusCard()}
  <div class="sgh">Apariencia</div>
  <section class="g card"><div class="h2" style="margin-bottom:8px"><b>Color de la app</b><span class="lbl">${THEMES[state.theme.acc]?THEMES[state.theme.acc].n:'Azul'}</span></div>
    <div class="sw" role="radiogroup" aria-label="Color">${Object.entries(THEMES).filter(([k,t])=>!t.gift||owns(k)).map(([k,t])=>`<button data-acc="${k}" role="radio" aria-checked="${state.theme.acc===k}" aria-label="${t.n}${themeLocked(k)?' (en la tienda)':''}" class="${state.theme.acc===k?'on':''} ${themeLocked(k)?'lk':''}" style="background:linear-gradient(145deg,${t.a2},${t.a})">${state.theme.acc===k?'<svg class="ic" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>':''}</button>`).join('')}</div>
    ${owns('gorro')?`<label class="tog" style="margin:14px 0"><input type="checkbox" data-hat="1" ${state.hat===1?'checked':''}><span></span><div><b>Gorro de Papá Noel</b><br><small class="lbl">Nerito lo lleva puesto en Inicio</small></div></label>`:''}
    ${owns('fiesta')?`<label class="tog" style="margin:14px 0"><input type="checkbox" data-hat="fiesta" ${state.hat==='fiesta'?'checked':''}><span></span><div><b>Gorro de fiesta</b><br><small class="lbl">Nerito lo lleva puesto en Inicio</small></div></label>`:''}
    <button class="swsh" data-shop="open">Temas exclusivos en la tienda →</button>
    <div class="lbl" style="margin:12px 0 6px">Modo</div>
    <div class="seg">${[['auto','Automática'],['light','Clara'],['dark','Oscura']].map(([k,l])=>`<button data-mode="${k}" class="${(state.theme.mode||'auto')===k?'on':''}">${l}</button>`).join('')}</div></section>
  <div class="sgh">Tú y tus avisos</div>
  <section class="g card">${meField('set-name')}</section>
  <section class="g card slist"><button class="srow" data-nfa="open"><span class="ci" style="background:#ff9f0a">${ic('cal')}</span><span><b>Notificaciones</b><small>${esc(notifRow())}</small></span>${ic('right')}</button></section>
  <div class="sgh">Accesibilidad</div>
  <section class="g card slist">${A11Y.map(([k,t,d])=>`<label class="tog srow"><input type="checkbox" data-a11y="${k}" ${(state.a11y||{})[k]?'checked':''}><span></span><div><b>${t}</b><br><small class="lbl">${d}</small></div></label>`).join('')}</section>
  <div class="sgh">Tu dinero</div>
  <section class="g card slist">
    ${L('list','Categorías',(state.cats||[]).length?`${state.cats.length} propias`:'Crea las tuyas con nombre y emoji','data-act="cats"','#ff9f0a')}
    ${L('target','Presupuestos',(()=>{const n=Object.keys(state.budgets||{}).length;return n?`${n} activos`:'Pon un límite al mes por categoría'})(),'data-act="gobud"','#30b55c')}
    ${L('subs','Movimientos recurrentes',state.rec.length?`${state.rec.length} activos`:'Semanales, mensuales o anuales','data-act="recs"','#bf5af2')}
    ${L('pig','Cuentas',`${accts().length} ${accts().length===1?'cuenta':'cuentas'} · total ${sg0(totBal())}`,'data-fa="acall"','#0a84ff')}
    ${L('coin','Deudas y préstamos',state.debts.length?`${state.debts.length} apuntadas`:'Lo que debes y lo que te deben','data-fa="godebt"','#a2845e')}
    ${L('invers','Estadísticas y previsión','Comparativas mensuales y anuales','data-fa="stats"','#30b0c7')}
    ${L('book','Aprende','Consejos, lecturas, quizzes y glosario','data-edu="open"','#ff9f0a')}
    ${L('users','Amigos','Ranking y retos con amigos (vista previa)','data-soc="open"','#bf5af2')}
    ${L('star','Pregúntale a Nerito','Chat, resúmenes, consejos y simulador (prueba)','data-ai="open"','#bf5af2')}
    ${L('cal2','Exportar','Excel, CSV o informe en PDF','data-fa="expsheet"','#5e5ce6')}
  </section>
  <div class="sgh">Tus datos</div>
  <section class="g card"><p class="note" id="sync" style="margin-top:0">${SYNC[syncSt]}</p>
    <p class="note" style="margin:4px 0 0">${state.lastBackup?`Última copia: ${pd(state.lastBackup).getDate()} de ${MES[pd(state.lastBackup).getMonth()]}`:'Aún no has guardado ninguna copia'}. Guárdala en Archivos o iCloud por si borras la app.</p>
    <div class="duo" style="margin-top:8px"><button class="btn ghost" data-act="export">Guardar copia</button><button class="btn ghost" data-act="import">Recuperar copia</button></div>
    <div class="lbl" style="margin:14px 0 4px">Excel</div>
    <p class="note" style="margin:0">Descarga tus movimientos, categorías y presupuestos en Excel, cámbialos y vuelve a subirlo. También lee Excel de otras apps y bancos.</p>
    <div class="duo" style="margin-top:8px"><button class="btn ghost" data-act="xlout">Descargar Excel</button><button class="btn ghost" data-act="xlin">Subir Excel</button></div>
    <div class="duo" style="margin-top:8px"><button class="btn ghost" data-fa="exp:csv">Descargar CSV</button><button class="btn ghost" data-fa="exp:pdf">Informe PDF</button></div><input type="file" id="xlf" accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv" hidden>
    <input type="file" id="impf" accept="application/json,.json" hidden></section>
  <section class="g card"><button class="btn danger" data-act="wipe" style="margin:0">Borrar todos mis datos</button></section>
  ${securityHTML()}
  ${moreHTML()}
  <div class="sgh">Para probar</div>
  <section class="g card"><label class="tog" style="margin:0"><input type="checkbox" data-devtog ${state.dev?'checked':''}><span></span><div><b>Modo desarrollador</b><br><small class="lbl">Herramientas para probar la app</small></div></label>
  ${state.dev?`<div class="devg">
    <div class="lbl">Monedas y XP · ahora ${state.coins} monedas, ${state.xp} XP, nivel ${lvlOf(state.xp).L}</div>
    <div class="devb"><button data-dev="c100">+100 monedas</button><button data-dev="c1000">+1000 monedas</button><button data-dev="x100">+100 XP</button><button data-dev="x1000">+1000 XP</button><button data-dev="lvl">Subir 1 nivel</button><button data-dev="zero">Monedas y XP a 0</button></div>
    <div class="lbl">Colección</div>
    <div class="devb"><button data-dev="all">Desbloquear todo</button><button data-dev="stk">Todas las pegatinas</button><button data-dev="dup5">+5 repetidas</button><button data-dev="free">+1 tirada gratis</button><button data-dev="daily">Reponer tirada del día</button><button data-dev="season">${state.seasonOff?'Abrir Navidad':'Cerrar Navidad (fuera de fecha)'}</button><button data-dev="navall">Todas las de Navidad</button>${advOver()?'':`<button data-dev="advn">Adviento: ${state.advSim?`día ${state.advSim} → ${state.advSim>=25?'1':state.advSim+1}`:'simular día siguiente'}</button><button data-dev="adv24">Adviento: ir al día 24</button><button data-dev="adv25">Adviento: cerrar (25 dic)</button><button data-dev="advreal">Adviento: fecha real</button><button data-dev="advrst">Adviento: reiniciar casillas</button>`}<button data-dev="unlock">Bloquear todo de nuevo</button></div>
    <div class="lbl">Datos de prueba</div>
    <div class="devb"><button data-dev="s7">Racha de 7 días</button><button data-dev="s30">Racha de 30 días</button><button data-dev="tx20">20 movimientos al azar</button><button data-dev="wrap">Ver resumen de este mes</button><button data-year="${new Date().getFullYear()}">Ver «Tu año con Nerito»</button><button data-dev="betwin">Doble o nada: ganar</button><button data-dev="betlose">Doble o nada: perder</button><button data-dev="recnow">Forzar recurrentes</button><button data-dev="sample">Restaurar ejemplo</button></div>
  </div>`:''}</section>
  <p class="note" style="text-align:center;margin:18px 0 8px">Nerito · tus datos se quedan en este dispositivo · <a href="privacidad.html" target="_blank" rel="noopener">Privacidad</a></p>`}
function vGoals(){
  const w=monday(today()),left=7-((pd(today()).getDay()+6)%7);
  return `<header class="top"><h1>Planes</h1>${GEAR}</header>
  ${tipHTML('goals')}
  ${planCard()}
  ${vBudgets(today().slice(0,7))}
  <section class="g card"><div class="h2"><h2>Huchas</h2><button data-act="newgoal">Nueva</button></div>
  ${state.goals.length?state.goals.map(g=>{const p=Math.min(100,g.s/g.t*100);return `<div class="goal"><div class="hd"><div><b>${esc(g.n)}</b><div class="lbl">${f0(g.s)} de ${f0(g.t)} · ${Math.round(p)} %${g.dl?` · para el ${dLbl(g.dl)}`:''}</div></div><div class="act">${g.s>=g.t?'<span class="done-tag">Cumplida</span>':`<button class="p" data-give="${esc(g.id)}">Aportar</button>`}<button data-gedit="${esc(g.id)}" aria-label="Editar ${esc(g.n)}">···</button></div></div><div class="bar"><i style="width:${p}%;${g.s>=g.t?'background:var(--green)':''}"></i></div>${goalPace(g)}</div>`}).join(''):emptyN('Crea una hucha para ahorrar para algo concreto: un viaje, un capricho o un colchón para imprevistos.','<button class="btn" data-act="newgoal" style="max-width:260px">Crear hucha</button>')}
  </section>
  ${ctaxCard()}
  ${debtsCard()}
  ${(()=>{const t=today(),nx=state.rec.flatMap(r=>recOcc(r,t,addD(t,60)).slice(0,1).map(d=>({r,d}))).sort((a,b)=>a.d.localeCompare(b.d))[0];return `<button class="g card linkcard" data-fa="recs"><span class="ci">${ic('subs')}</span><span><b>Recurrentes</b><small>${nx?`Próximo: ${esc(nx.r.n)}, ${dLbl(nx.d)} (${nx.r.t==='in'?'+':'−'}${f(nx.r.a)})`:'Gastos e ingresos fijos: semanales, mensuales o anuales'}</small></span>${ic('right')}</button>`})()}
  <button class="g card linkcard" data-fa="stats"><span class="ci">${ic('invers')}</span><span><b>Estadísticas y previsión</b><small>Comparativas, gráficos y cómo acabarás el mes</small></span>${ic('right')}</button>
  ${calcLink()}`;
}
/* =====================================================================
   APRENDE: educación financiera dentro de la app.
   Sin cursos ni vídeos (van marcados como «Próximamente»): consejo del
   día, lecturas cortas, quizzes, minirretos y glosario.
   Todo es contenido local: no se descarga nada ni se envía nada fuera.
   ===================================================================== */
Object.assign(I,{
book:P('M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2zM4 5v16M20 5v16'),
users:'<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.4"/>'+P('M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.5 0 4.5 2 4.5 4.5'),
bulb:P('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z'),
quiz:'<circle cx="12" cy="12" r="9"/>'+P('M9.5 9.5a2.6 2.6 0 0 1 5 1c0 1.8-2.5 2.2-2.5 3.8M12 17.2h.01'),
abc:P('M3 18l4-12 4 12M4.4 14h5.2M14 6h4a3 3 0 0 1 0 6h-4zM14 12h4.5a3 3 0 0 1 0 6H14z'),
play:'<circle cx="12" cy="12" r="9"/>'+P('M10 8.5v7l6-3.5z'),
lock:P('M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3'),
check:P('M5 12.5l4.5 4.5L19 7.5'),
chat:P('M4 5h16v11H9l-5 4z')
});
let eduRtAll=false,eduSub='hoy',eduPrev='home',eduTip=null,eduQz=null;
function eduS(){const e=state.edu=state.edu&&typeof state.edu==='object'?state.edu:{};for(const k of['read','quiz','rt'])if(!e[k]||typeof e[k]!=='object')e[k]={};return e}
const EDU_TIPS=[
['Págate a ti primero','El día que cobras, mueve tu ahorro a una hucha antes de gastar nada. Lo que no ves, no lo gastas.'],
['La regla de las 24 horas','¿Un capricho de más de 30 €? Espera un día. Si mañana lo sigues queriendo, adelante; si no, te lo has ahorrado.'],
['Cuidado con los gastos hormiga','Un café de 1,80 € al día son unos 650 € al año. No hace falta quitarlo: solo saber lo que cuesta.'],
['Revisa tus suscripciones','Una vez al trimestre, mira qué pagas cada mes. Lo que no hayas usado en 30 días, fuera.'],
['Ve al súper con lista','Comprar con lista y sin hambre reduce el gasto en el súper. Y si puedes, paga con una cantidad fija.'],
['Ten un colchón','Antes de invertir, guarda de 3 a 6 meses de gastos básicos para imprevistos. Es tu red de seguridad.'],
['Automatiza el ahorro','Una transferencia automática el día de cobro funciona mejor que la fuerza de voluntad.'],
['Las rebajas no son ahorro','Si no lo ibas a comprar, gastar 40 € en algo que costaba 80 € no es ahorrar 40 €: es gastar 40 €.'],
['Pon nombre a tus huchas','«Viaje a Japón» motiva más que «Ahorros». Una meta con nombre y fecha se cumple más.'],
['Compara antes de renovar','Seguros, luz, móvil e internet: cada año compara al menos dos ofertas antes de renovar.'],
['Cuidado con «pagar a plazos»','Fraccionar sin intereses está bien si lo puedes pagar ya. Si no, es una deuda con otro nombre.'],
['Celebra lo pequeño','Ahorrar 5 € también cuenta. Lo importante es el hábito, no la cantidad.'],
['Mira tu mes de un vistazo','Dedica 5 minutos cada domingo a ver en qué se fue tu dinero. Sin juzgarte: solo mirar.'],
['El efectivo duele más','Pagar en efectivo hace que notes más el gasto. Prueba una semana con un sobre para el ocio.'],
['Usa la regla 50/30/20','50 % necesidades, 30 % caprichos y 20 % ahorro. Es un punto de partida, no una ley.'],
['Negocia tus facturas','Llama a tu compañía y pregunta por ofertas para clientes. Muchas veces bajan el precio solo por pedirlo.'],
['Ahorra los «redondeos»','Cada vez que gastes 3,40 €, guarda los 0,60 € que faltan hasta 4 €. Al año suma más de lo que parece.'],
['Cuidado con la inflación','El dinero quieto en una cuenta pierde valor cada año. Infórmate de opciones con poco riesgo para lo que no vayas a usar pronto.'],
['Planifica los gastos de cada año','Seguro del coche, IBI, regalos de Navidad… Divide lo que cuestan entre 12 y guárdalo cada mes.'],
['No compares tu vida con Instagram','Lo que ves en redes es lo bonito, no la factura. Ahorra para tus metas, no para las de otros.']];
const EDU_ART=[
{id:'fondo',t:'El fondo de emergencia',min:2,i:'shield',c:'#30b55c',k:'Guarda de 3 a 6 meses de gastos básicos en un sitio seguro y fácil de sacar.',
 b:['Un fondo de emergencia es dinero apartado solo para imprevistos: una avería del coche, el dentista, quedarte sin trabajo…','Sin él, cualquier susto acaba en la tarjeta de crédito o en un préstamo, y eso sale caro.','¿Cuánto? Suma lo que necesitas al mes para vivir (alquiler, comida, facturas) y multiplícalo por 3 si tu trabajo es estable o por 6 si no lo es.','¿Dónde? En una cuenta aparte, que no uses para el día a día pero de la que puedas sacarlo rápido.'],
 go:['Calcula tu fondo','data-calc="open:em"']},
{id:'r50',t:'La regla 50/30/20',min:2,i:'target',c:'#0a84ff',k:'Reparte lo que ingresas: 50 % necesidades, 30 % caprichos, 20 % ahorro.',
 b:['Es la forma más fácil de empezar a ordenar tu dinero.','50 % para lo que necesitas sí o sí: casa, comida, transporte, facturas.','30 % para lo que te apetece: salir, ropa, viajes, plataformas.','20 % para tu futuro: ahorro, fondo de emergencia o pagar deudas antes de tiempo.','Si al principio no llegas al 20 %, empieza por un 5 % y ve subiendo.'],
 go:['Haz tu 50/30/20','data-calc="open:r50"']},
{id:'ci',t:'El interés compuesto',min:3,i:'invers',c:'#bf5af2',k:'Cuanto antes empiezas, más trabaja el tiempo por ti.',
 b:['El interés compuesto es ganar intereses sobre los intereses que ya has ganado.','Ejemplo: 100 € al mes durante 20 años son 24.000 €. Con un 5 % anual, acabarías con unos 41.000 €.','La clave no es la cantidad, es el tiempo. Empezar 5 años antes puede valer más que ahorrar el doble.','Funciona igual al revés: las deudas con intereses altos crecen solas. Por eso conviene quitarlas pronto.'],
 go:['Pruébalo con tus números','data-calc="open:ci"']},
{id:'inf',t:'Qué es la inflación',min:2,i:'flame',c:'#ff9f0a',k:'Si tus ahorros no crecen, cada año compran menos.',
 b:['La inflación es la subida general de precios. Si es del 3 %, lo que hoy cuesta 100 € el año que viene costará 103 €.','El dinero quieto pierde poder de compra: tus 1.000 € seguirán siendo 1.000 €, pero comprarán menos.','No hace falta hacer nada raro: basta con saberlo y, para el dinero que no vayas a usar en años, informarte de opciones que al menos sigan el ritmo de los precios.'],
 go:['Mira cuánto pierde tu dinero','data-calc="open:inf"']},
{id:'deuda',t:'Cómo salir de deudas',min:3,i:'deudas',c:'#a2845e',k:'Paga el mínimo en todas y ataca una: la más pequeña o la más cara.',
 b:['Método bola de nieve: pagas primero la deuda más pequeña. Ver que desaparece motiva mucho.','Método avalancha: pagas primero la que tiene el interés más alto. Es el que menos dinero te cuesta.','En los dos, sigues pagando el mínimo en el resto. Cuando acabas una, lo que pagabas pasa a la siguiente.','Y lo más importante: no abrir deudas nuevas mientras sales de las viejas.'],
 go:['Apunta tus deudas','data-fa="godebt"']},
{id:'pagarte',t:'Págate a ti primero',min:1,i:'pig',c:'#ff375f',k:'Ahorra al cobrar, no lo que sobra a final de mes.',
 b:['Casi nunca sobra dinero a final de mes. Por eso funciona al revés: el día que cobras, separas tu ahorro.','Prográmalo como una transferencia automática. Así no depende de acordarte ni de la fuerza de voluntad.','Vive con el resto. Al principio cuesta un poco; al mes ni te acuerdas.'],
 go:['Crea una hucha','data-tab="goals"']},
{id:'hormiga',t:'Gastos hormiga',min:2,i:'comida',c:'#ff7a45',k:'Los gastos pequeños y diarios son los que más se escapan.',
 b:['Café, snack, delivery, apps… Son gastos pequeños que no notas, pero que se repiten mucho.','No se trata de quitártelos todos, sino de elegir. ¿Cuál te hace feliz de verdad? Ese se queda.','Truco: apúntalos durante una semana. Solo con verlos ya se gasta menos.'],
 go:['Calcula tu gasto hormiga','data-calc="open:hor"']},
{id:'invertir',t:'Antes de invertir',min:3,i:'star',c:'#5e5ce6',k:'Primero colchón y cero deudas caras; después, invertir con calma.',
 b:['1. ¿Tienes fondo de emergencia? Si no, empieza por ahí.','2. ¿Tienes deudas con intereses altos? Quitarlas es la mejor «inversión».','3. ¿Cuándo vas a necesitar el dinero? Lo que necesites en menos de 3 años no debería ir a productos que suben y bajan mucho.','4. ¿Entiendes en qué inviertes? Si no lo puedes explicar en dos frases, espera.','5. Desconfía de lo que promete ganar mucho y rápido.','Esto es información general, no asesoramiento financiero.']}];
const EDU_QZ=[
{id:'basico',t:'Lo básico del ahorro',i:'pig',qs:[
 ['¿Cuándo es mejor ahorrar?',['Lo que sobre a final de mes','Justo al cobrar','Solo en verano'],1,'Si esperas a fin de mes casi nunca sobra. Ahorrar al cobrar es el truco que más funciona.'],
 ['Un fondo de emergencia debería cubrir…',['1 semana de gastos','De 3 a 6 meses de gastos básicos','2 años de sueldo'],1,'Entre 3 y 6 meses te da margen para casi cualquier imprevisto.'],
 ['En la regla 50/30/20, el 20 % es para…',['Ocio','Ahorro y deudas','Comida'],1,'El 20 % va a tu futuro: ahorrar o pagar deudas antes de tiempo.'],
 ['Un café de 2 € todos los días son al año unos…',['70 €','250 €','730 €'],2,'2 € × 365 días = 730 €. Los gastos hormiga suman mucho.']]},
{id:'interes',t:'Intereses e inflación',i:'invers',qs:[
 ['El interés compuesto es…',['Interés sobre los intereses','Un tipo de préstamo','Un impuesto'],0,'Ganas intereses también sobre lo que ya ganaste. Por eso el tiempo es tan importante.'],
 ['Si la inflación es del 3 % y tus ahorros no crecen…',['Ganas dinero','Pierdes poder de compra','No pasa nada'],1,'Tienes los mismos euros, pero cada año compran un poco menos.'],
 ['¿Qué suele ser más caro?',['Una tarjeta revolving','Una hipoteca','Un préstamo de estudios'],0,'Las tarjetas revolving pueden tener intereses de más del 20 % al año.'],
 ['TAE significa…',['Tasa Anual Equivalente','Tipo Anual Estimado','Total A Entregar'],0,'La TAE incluye intereses y comisiones. Úsala para comparar productos.']]},
{id:'deudas',t:'Deudas sin miedo',i:'deudas',qs:[
 ['El método «avalancha» paga primero la deuda…',['Más pequeña','Con el interés más alto','Más antigua'],1,'Pagar primero la más cara es lo que menos intereses te cuesta en total.'],
 ['El método «bola de nieve» paga primero la deuda…',['Más pequeña','Más grande','Del banco'],0,'Quitar rápido la más pequeña da un subidón de motivación.'],
 ['«Paga en 3 plazos sin intereses» es buena idea si…',['Lo podrías pagar ya','No te llega el sueldo','Quieres algo caro'],0,'Si no lo puedes pagar ahora, solo estás aplazando el problema.'],
 ['Mientras sales de deudas, lo más importante es…',['Pedir otra tarjeta','No abrir deudas nuevas','Invertir en bolsa'],1,'Primero cierra el grifo y después vacía la bañera.']]}];
const EDU_RT=[
{id:'cafe',n:'Café en casa',d:'Prepárate el café en casa 5 días',goal:5,i:'comida',x:40},
{id:'lista',n:'Súper con lista',d:'Ve al súper con lista 3 veces',goal:3,i:'super',x:30},
{id:'unsub',n:'Limpieza de suscripciones',d:'Revisa tus suscripciones y cancela una que no uses',goal:1,i:'subs',x:40},
{id:'h24',n:'Regla de las 24 horas',d:'Espera un día antes de 3 caprichos',goal:3,i:'cal',x:30},
{id:'finde',n:'Finde sin extras',d:'Pasa 2 días del fin de semana sin gastos extra',goal:2,i:'flame',x:40},
{id:'compara',n:'Compara antes de comprar',d:'Compara precios en 2 tiendas antes de una compra',goal:1,i:'target',x:20}];
const EDU_GLO=[
['Ahorro','La parte de lo que ingresas que no gastas y guardas para más adelante.'],
['Amortizar','Devolver parte de un préstamo antes de tiempo. Así pagas menos intereses.'],
['Bola de nieve','Forma de pagar deudas empezando por la más pequeña.'],
['Comisión','Lo que te cobra un banco o una empresa por un servicio, como mantener una cuenta.'],
['Cuenta remunerada','Cuenta que te paga un pequeño interés por el dinero que tienes en ella.'],
['Depósito a plazo','Dejas dinero en el banco un tiempo fijo a cambio de un interés acordado.'],
['Diversificar','Repartir lo que inviertes en cosas distintas para no depender de una sola.'],
['Domiciliación','Orden para que un recibo se cobre solo de tu cuenta cada mes.'],
['Euríbor','Índice que marca el precio de muchas hipotecas variables en España.'],
['Fondo de emergencia','Dinero apartado solo para imprevistos: de 3 a 6 meses de gastos básicos.'],
['Fondo indexado','Fondo que copia un índice (por ejemplo, las mayores empresas del mundo) con comisiones bajas.'],
['Gasto fijo','Lo que pagas cada mes y casi no cambia: alquiler, seguros, suscripciones.'],
['Gasto hormiga','Gasto pequeño y frecuente que no notas pero que suma mucho al año.'],
['Gasto variable','Lo que cambia cada mes: comida fuera, ocio, ropa.'],
['Hipoteca','Préstamo para comprar una vivienda, con la casa como garantía.'],
['IBI','Impuesto anual sobre la vivienda que cobra el ayuntamiento.'],
['Inflación','Subida general de los precios. Hace que tu dinero compre menos con el tiempo.'],
['Interés compuesto','Ganar intereses sobre los intereses que ya has ganado.'],
['IRPF','Impuesto sobre lo que ganas. Se descuenta de tu nómina cada mes.'],
['Liquidez','Lo rápido que puedes convertir algo en dinero disponible sin perder valor.'],
['Nómina','El documento (y el dinero) que te paga la empresa cada mes.'],
['Patrimonio','Todo lo que tienes menos todo lo que debes.'],
['Presupuesto','Límite que te pones para gastar en algo durante un periodo.'],
['Revolving','Tarjeta que aplaza lo que debes con intereses muy altos. Mejor evitarla.'],
['Rentabilidad','Lo que ganas (o pierdes) con una inversión, normalmente en % al año.'],
['Riesgo','La posibilidad de perder dinero. Más rentabilidad suele ir con más riesgo.'],
['TAE','Tasa Anual Equivalente: el coste o la ganancia real al año, con comisiones incluidas. Sirve para comparar.'],
['TIN','Tipo de interés nominal: el interés «a secas», sin comisiones.'],
['Transferencia','Enviar dinero de una cuenta a otra.']];
const eduTipIdx=()=>eduTip!==null?eduTip:hsh(today())%EDU_TIPS.length;
function eduProg(){const e=eduS();return{r:EDU_ART.filter(a=>e.read[a.id]).length,q:EDU_QZ.filter(z=>e.quiz[z.id]!=null).length,t:EDU_RT.filter(r=>e.rt[r.id]&&e.rt[r.id].ok).length}}
function openLearn(s){if(tab!=='learn')eduPrev=['stats','settings','ai','social'].includes(tab)?'home':tab;if(s)eduSub=s;tab='learn';close();render();scrollTo(0,0)}
function eduTipCard(){const [t,d]=EDU_TIPS[eduTipIdx()];
  return `<section class="g card edtip"><div class="edtiph"><img src="nerito.webp" alt="" width="54" height="54"><div><span class="lbl">Consejo del día</span><h2>${esc(t)}</h2></div></div><p>${esc(d)}</p>
  <div class="svact"><button data-edu="tipnext">Otro consejo</button><button data-ai="open">Pregúntale a Nerito</button></div></section>`}
function eduArtRow(a){const r=eduS().read[a.id];return `<button class="srow" data-edu="art:${a.id}"><span class="ci" style="background:${a.c}">${ic(a.i)}</span><span><b>${esc(a.t)}</b><small>${a.min} min de lectura${r?' · Leído':' · +10 XP'}</small></span>${r?`<span class="edok">${ic('check')}</span>`:ic('right')}</button>`}
function eduQzRow(z){const s=eduS().quiz[z.id];return `<button class="srow" data-edu="qz:${z.id}"><span class="ci" style="background:var(--blue)">${ic(z.i)}</span><span><b>${esc(z.t)}</b><small>${z.qs.length} preguntas${s!=null?` · Mejor nota: ${s} de ${z.qs.length}`:' · hasta +'+z.qs.length*5+' XP'}</small></span>${s===z.qs.length?`<span class="edok">${ic('check')}</span>`:ic('right')}</button>`}
function eduRtRow(r){const st=eduS().rt[r.id],n=st?st.d.length:0,done=st&&st.ok,td=st&&st.d.includes(today());
  return `<div class="ch ${done?'done':''}"><span class="ci">${ic(r.i)}</span><div><div class="h2" style="margin:0"><b>${esc(r.n)}</b>${done?'<span class="done-tag">Hecho</span>':`<span class="lbl">+${r.x} XP</span>`}</div>
  <small class="lbl">${esc(r.d)}</small>${st&&!done?`<div class="bar"><i style="width:${n/r.goal*100}%"></i></div><small class="lbl">${n} de ${r.goal}</small>`:''}
  ${done?'':`<div class="svact">${st?`<button data-edu="rtday:${r.id}" ${td&&r.goal>1?'disabled style="opacity:.5"':''}>${td&&r.goal>1?'Hoy ya cuenta':r.goal>1?'Hecho hoy':'¡Hecho!'}</button><button data-edu="rtquit:${r.id}" class="sec">Dejarlo</button>`:`<button data-edu="rtgo:${r.id}">Empezar reto</button>`}</div>`}</div></div>`}
function eduSoon(){return `<div class="sgh">Próximamente</div><section class="g card edsoon">
  <div class="edsoong"><div class="edsoont"><span>${ic('play')}</span><b>Vídeos</b><small>Píldoras de 1 minuto</small></div><div class="edsoont"><span>${ic('book')}</span><b>Cursos</b><small>Paso a paso, con certificado</small></div></div>
  <p class="note" style="margin:10px 0 0">Muy pronto podrás aprender con vídeos y cursos cortos sin salir de Nerito. Vendrán incluidos en <button class="linkb" style="width:auto;min-height:0;margin:0;display:inline" data-plus="open">Nerito Plus</button>.</p></section>`}
function vLearn(){const p=eduProg(),e=eduS();
  const segs=[['hoy','Hoy'],['leer','Lecturas'],['quiz','Quiz'],['glo','Glosario']];
  let body='';
  if(eduSub==='hoy')body=`${eduTipCard()}
    <section class="g card"><div class="h2"><h2>Tu progreso</h2></div><div class="kpis edk"><div><small>Lecturas</small><b>${p.r}/${EDU_ART.length}</b></div><div><small>Quizzes</small><b>${p.q}/${EDU_QZ.length}</b></div><div><small>Minirretos</small><b>${p.t}/${EDU_RT.length}</b></div></div></section>
    <div class="sgh">Para leer hoy</div><section class="g card slist">${EDU_ART.filter(a=>!e.read[a.id]).concat(EDU_ART.filter(a=>e.read[a.id])).slice(0,2).map(eduArtRow).join('')}</section>
    <div class="sgh">Minirretos</div><section class="g card slist edrt">${(()=>{const L=EDU_RT.filter(r=>e.rt[r.id]&&!e.rt[r.id].ok).concat(EDU_RT.filter(r=>!e.rt[r.id]),EDU_RT.filter(r=>e.rt[r.id]&&e.rt[r.id].ok)),V=eduRtAll?L:L.slice(0,3);return V.map(eduRtRow).join('')+(L.length>3?`<button class="linkb edmore" data-edu="rtall">${eduRtAll?'Ver menos':'Ver los '+L.length+' minirretos'}</button>`:'')})()}</section>
    ${eduSoon()}`;
  else if(eduSub==='leer')body=`<p class="note aidisc">Lecturas de 1 a 3 minutos. Cada una acaba con una idea clave y algo que puedes probar en la app.</p><section class="g card slist">${EDU_ART.map(eduArtRow).join('')}</section>${eduSoon()}`;
  else if(eduSub==='quiz')body=`<p class="note aidisc">Pon a prueba lo que sabes. Ganas 5 XP por cada acierto nuevo.</p><section class="g card slist">${EDU_QZ.map(eduQzRow).join('')}</section>`;
  else body=`<input class="field search" id="edq" type="search" placeholder="Buscar palabra (TAE, IRPF…)" aria-label="Buscar en el glosario" autocomplete="off" style="margin-bottom:12px">
    <section class="g card slist" id="edglo">${eduGlo('')}</section>`;
  return `<header class="top"><button class="navb g" data-edu="back" aria-label="Volver">${ic('left')}</button><h1>Aprende</h1></header>
  <div class="seg edseg" style="margin-bottom:14px">${segs.map(([k,l])=>`<button data-edu="sub:${k}" class="${eduSub===k?'on':''}">${l}</button>`).join('')}</div>${body}`}
function eduGlo(q){const Q=fold(q),L=EDU_GLO.filter(([t,d])=>!Q||fold(t).includes(Q)||fold(d).includes(Q));
  return L.length?L.map(([t,d])=>`<div class="edglo"><b>${esc(t)}</b><p>${esc(d)}</p></div>`).join(''):`<p class="note" style="margin:6px 0">No encuentro «${esc(q)}». Prueba a preguntárselo a Nerito.</p>`}
function eduArt(id){const a=EDU_ART.find(x=>x.id===id);if(!a)return;const e=eduS();
  if(!e.read[a.id]){e.read[a.id]=today();if(!state.sample)grant(10,'Lectura: '+a.t);save()}
  open(`<div class="edarth"><span class="ci" style="background:${a.c}">${ic(a.i)}</span><span class="lbl">${a.min} min de lectura</span></div><h3>${esc(a.t)}</h3>
  ${a.b.map(p=>`<p class="edp">${esc(p)}</p>`).join('')}
  <div class="edkey"><b>Idea clave</b><p>${esc(a.k)}</p></div>
  ${a.go?`<button class="btn" ${a.go[1]}>${esc(a.go[0])}</button>`:''}<button class="btn ghost" data-act="close">Cerrar</button>`)}
function eduQuiz(){const z=EDU_QZ.find(x=>x.id===eduQz.id),i=eduQz.i;
  if(i>=z.qs.length){const n=eduQz.ok,e=eduS(),prev=e.quiz[z.id]||0;if(n>prev){e.quiz[z.id]=n;if(!state.sample)grant((n-prev)*5,'Quiz: '+z.t);save()}else if(e.quiz[z.id]==null){e.quiz[z.id]=n;save()}
    open(`<div class="edres"><img src="nerito.webp" alt="" width="96" height="96"><h3>${n===z.qs.length?'¡Pleno!':n>=z.qs.length/2?'¡Bien hecho!':'¡Sigue practicando!'}</h3><p class="note">Has acertado ${n} de ${z.qs.length}.</p></div>
    <button class="btn" data-edu="qz:${z.id}">Repetir</button><button class="btn ghost" data-act="close">Cerrar</button>`);return}
  const [q,o,a,why]=z.qs[i],ans=eduQz.ans;
  open(`<div class="edqh"><span class="lbl">${esc(z.t)}</span><span class="lbl">${i+1} de ${z.qs.length}</span></div><div class="bar" style="margin:6px 0 14px"><i style="width:${i/z.qs.length*100}%"></i></div>
  <h3>${esc(q)}</h3><div class="edopts">${o.map((t,k)=>`<button data-edu="qa:${k}" class="${ans==null?'':k===a?'ok':k===ans?'ko':'off'}" ${ans!=null?'disabled':''}>${esc(t)}</button>`).join('')}</div>
  ${ans!=null?`<div class="edkey ${ans===a?'':'ko'}"><b>${ans===a?'¡Correcto!':'No exactamente'}</b><p>${esc(why)}</p></div><button class="btn" data-edu="qn">${i+1<z.qs.length?'Siguiente':'Ver resultado'}</button>`:''}`)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-edu]');if(!b)return;const [k,a]=b.dataset.edu.split(':');hap();const E=eduS();
  if(k==='open')openLearn(a);
  else if(k==='back'){tab=eduPrev||'home';render();scrollTo(0,0)}
  else if(k==='sub'){eduSub=a;render()}
  else if(k==='rtall'){eduRtAll=!eduRtAll;render()}
  else if(k==='tipnext'){eduTip=(eduTipIdx()+1)%EDU_TIPS.length;render()}
  else if(k==='tip')openLearn('hoy');
  else if(k==='art')eduArt(a);
  else if(k==='qz'){eduQz={id:a,i:0,ok:0,ans:null};eduQuiz()}
  else if(k==='qa'&&eduQz&&eduQz.ans==null){eduQz.ans=+a;const z=EDU_QZ.find(x=>x.id===eduQz.id);if(+a===z.qs[eduQz.i][2]){eduQz.ok++;hap('success')}eduQuiz()}
  else if(k==='qn'&&eduQz){eduQz.i++;eduQz.ans=null;eduQuiz();if(tab==='learn')render()}
  else if(k==='rtgo'){E.rt[a]={s:today(),d:[]};save();render();snack('Reto empezado. Márcalo cada vez que lo cumplas.')}
  else if(k==='rtquit'){delete E.rt[a];save();render()}
  else if(k==='rtday'){const r=EDU_RT.find(x=>x.id===a),st=E.rt[a];if(!r||!st)return;if(r.goal>1&&st.d.includes(today()))return;st.d.push(today());
    if(st.d.length>=r.goal){st.ok=today();if(!state.sample)grant(r.x,'Minirreto: '+r.n);hap('success')}save();render()}
});
/* botones de las lecturas que llevan a otra pantalla: cerrar la hoja primero */
document.addEventListener('click',e=>{if(e.target.closest('#sheet [data-tab],#sheet [data-fa=godebt]'))close()});
document.addEventListener('input',e=>{if(e.target.id!=='edq')return;const g=$('#edglo');if(g)g.innerHTML=eduGlo(e.target.value)});

/* =====================================================================
   SOCIAL — MAQUETA VISUAL, SIN BACKEND
   ---------------------------------------------------------------------
   OJO: aquí no hay servidor, cuentas de usuario ni amigos de verdad.
   Todo lo que se ve (amigos, ranking, retos compartidos, actividad) sale
   de SOC_MOCK, que son datos inventados y fijos en este archivo. Lo único
   real son tus propios datos (nivel, racha y % ahorrado), que se leen del
   móvil y NO se envían a ningún sitio.
   Las acciones (invitar, unirse, dar ánimos, reaccionar) solo cambian la
   pantalla en memoria o enseñan un aviso. Nada se guarda ni se comparte.
   Cuando haya backend: cambiar SOC_MOCK por llamadas a la API y guardar
   las reacciones y uniones en el servidor.
   ===================================================================== */
const SOC_MOCK={
friends:[
 {id:'laura',n:'Laura',av:'st/comun_nerito_feliz.webp',lv:9,st:21,rate:31},
 {id:'dani',n:'Dani',av:'st/rara_nerito_espacial.webp',lv:6,st:8,rate:18},
 {id:'marta',n:'Marta',av:'st/epica_dj_nerito.webp',lv:12,st:45,rate:42},
 {id:'javi',n:'Javi',av:'st/comun_nerito_runner.webp',lv:4,st:3,rate:9},
 {id:'sara',n:'Sara',av:'st/rara_nerito_oficinista.webp',lv:7,st:14,rate:24}],
feed:[
 {id:'f1',w:'marta',t:'ha llenado su hucha «Viaje a Roma» 🎉',h:'hace 2 h',r:{pig:6,clap:4,fire:2}},
 {id:'f2',w:'laura',t:'lleva 21 días de racha',h:'hace 5 h',r:{pig:2,clap:3,fire:5}},
 {id:'f3',w:'dani',t:'ha completado el reto «Café en casa»',h:'ayer',r:{pig:1,clap:2,fire:0}},
 {id:'f4',w:'sara',t:'ha conseguido la pegatina legendaria Rey Nerito',h:'ayer',r:{pig:3,clap:1,fire:4}},
 {id:'f5',w:'javi',t:'se ha unido a «Semana sin delivery»',h:'hace 2 días',r:{pig:0,clap:2,fire:1}}],
challenges:[
 {id:'deliv',n:'Semana sin delivery',d:'Nadie pide comida a domicilio en 7 días',i:'comida',joined:1,goal:7,ends:'Quedan 3 días',
  p:[['me',4],['laura',4],['dani',3],['javi',2]]},
 {id:'lisboa',n:'Hucha común: Lisboa',d:'Escapada de grupo en primavera',i:'pig',joined:1,pot:1200,
  p:[['me',180],['marta',300],['laura',220],['sara',80]]},
 {id:'w52',n:'Reto de las 52 semanas',d:'Marta te ha invitado · 4 amigos dentro',i:'cal',joined:0,goal:52,ends:'Empieza el lunes',
  p:[['marta',0],['sara',0],['laura',0],['dani',0]]}]};
const SOC_RX=[['pig','💰'],['clap','👏'],['fire','🔥']];
let socSub='amigos',socPrev='home',socRk='rate';
const socMine={rx:{},joined:{},cheer:{}}; /* solo en memoria: se pierde al recargar */
function socMe(){const t=today().slice(0,7),x=monthSum(t);return{id:'me',n:'Tú',av:'nerito.webp',lv:lvlOf(state.xp).L,st:streaks().cur,rate:x.i>0?Math.max(0,Math.round((x.i-x.o)/x.i*100)):0}}
const socWho=id=>id==='me'?socMe():SOC_MOCK.friends.find(f=>f.id===id);
const socAv=(u,s=40)=>`<img class="sav" src="${u.av}" alt="" width="${s}" height="${s}" loading="lazy">`;
function openSocial(s){if(tab!=='social')socPrev=['stats','settings','ai','learn'].includes(tab)?'home':tab;if(s)socSub=s;tab='social';close();render();scrollTo(0,0)}
function socFeed(){return SOC_MOCK.feed.map(it=>{const u=socWho(it.w);return `<div class="sfeed">${socAv(u,38)}<div><p><b>${esc(u.n)}</b> ${esc(it.t)}</p><small class="lbl">${esc(it.h)}</small>
  <div class="srx">${SOC_RX.map(([k,em])=>{const on=socMine.rx[it.id+k];return `<button data-soc="rx:${it.id}:${k}" class="${on?'on':''}" aria-pressed="${!!on}">${em} ${it.r[k]+(on?1:0)}</button>`}).join('')}</div></div></div>`}).join('')}
function socChallenge(c){const joined=c.joined||socMine.joined[c.id];
  const rows=c.pot?(()=>{const tot=c.p.reduce((s,x)=>s+x[1],0);return `<div class="spot"><div class="h2" style="margin:0"><b>${f0(tot)} de ${f0(c.pot)}</b><span class="lbl">${Math.round(tot/c.pot*100)} %</span></div>
    <div class="sstack">${c.p.map(([id,v],k)=>`<i style="width:${v/c.pot*100}%;background:${['var(--blue)','#bf5af2','#30b0c7','#ff9f0a'][k%4]}"></i>`).join('')}</div>
    <div class="slegend">${c.p.map(([id,v],k)=>`<span><i style="background:${['var(--blue)','#bf5af2','#30b0c7','#ff9f0a'][k%4]}"></i>${esc(socWho(id).n)} ${f0(v)}</span>`).join('')}</div></div>`})()
    :c.p.slice().sort((a,b)=>b[1]-a[1]).map(([id,v])=>{const u=socWho(id);return `<div class="sprow">${socAv(u,28)}<span>${esc(u.n)}</span><div class="bar"><i style="width:${v/c.goal*100}%"></i></div><b>${v}/${c.goal}</b></div>`}).join('');
  return `<section class="g card schal"><div class="schh"><span class="ci">${ic(c.i)}</span><div><b>${esc(c.n)}</b><small>${esc(c.d)}</small></div>${c.ends?`<span class="lbl">${esc(c.ends)}</span>`:''}</div>
  ${joined?rows:`<div class="savs">${c.p.map(([id])=>socAv(socWho(id),30)).join('')}</div>`}
  <div class="svact">${joined?(c.pot?`<button data-soc="soon:aportar">Aportar</button>`:'')+`<button data-soc="soon:chat" class="sec">${ic('chat')} Chat del reto</button>`:`<button data-soc="join:${c.id}">Unirme al reto</button>`}</div></section>`}
function vSocial(){const me=socMe(),all=[me,...SOC_MOCK.friends];let body='';
  if(socSub==='amigos')body=`<section class="g card sme">${socAv(me,56)}<div><b>Tu perfil</b><small class="lbl">Nivel ${me.lv} · racha de ${me.st} ${me.st===1?'día':'días'} · ${me.rate} % ahorrado</small><small class="lbl">Tu código: <b>NERI-${hsh(gmS().since)%9000+1000}</b></small></div></section>
    <div class="qa" style="margin:-4px 0 14px"><button class="btn qi" data-soc="soon:invitar">${ic('plus')}Invitar amigos</button><button class="btn ghost" data-soc="soon:codigo">Añadir con código</button></div>
    <div class="sgh">Actividad</div><section class="g card">${socFeed()}</section>
    <div class="sgh">Tus amigos · ${SOC_MOCK.friends.length}</div><section class="g card slist">${SOC_MOCK.friends.map(u=>`<div class="srow">${socAv(u,40)}<span style="flex:1;min-width:0"><b>${esc(u.n)}</b><small class="lbl" style="display:block">Nivel ${u.lv} · ${ic('flame')} ${u.st} días</small></span><button class="schip ${socMine.cheer[u.id]?'on':''}" data-soc="cheer:${u.id}">${socMine.cheer[u.id]?'Enviado':'👏 Ánimo'}</button></div>`).join('')}</section>`;
  else if(socSub==='ranking'){const L=all.slice().sort((a,b)=>b[socRk]-a[socRk]),top=L.slice(0,3),un=socRk==='rate'?' %':'';
    body=`<div class="seg" style="margin-bottom:14px">${[['rate','% ahorrado'],['st','Racha'],['lv','Nivel']].map(([k,l])=>`<button data-soc="rk:${k}" class="${socRk===k?'on':''}">${l}</button>`).join('')}</div>
    <section class="g card spod">${[1,0,2].map(i=>top[i]?`<div class="spd p${i+1} ${top[i].id==='me'?'me':''}">${socAv(top[i],i?48:62)}<b>${esc(top[i].n)}</b><span>${top[i][socRk]}${un}</span><i>${i+1}</i></div>`:'').join('')}</section>
    <section class="g card slist">${L.map((u,i)=>`<div class="srow srk ${u.id==='me'?'me':''}"><span class="srkn">${i+1}</span>${socAv(u,36)}<span style="flex:1"><b>${esc(u.n)}</b></span><b>${u[socRk]}${un}${socRk==='st'?' días':''}</b></div>`).join('')}</section>
    <p class="note aidisc">Ranking de esta semana. Se compara el % que ahorras, nunca cuánto dinero tienes.</p>`}
  else body=`${SOC_MOCK.challenges.map(socChallenge).join('')}<button class="btn ghost" data-soc="soon:crear" style="margin-bottom:14px">${ic('plus')} Crear un reto con amigos</button>`;
  return `<header class="top"><button class="navb g" data-soc="back" aria-label="Volver">${ic('left')}</button><h1>Amigos</h1><span class="aibeta">Vista previa</span></header>
  <p class="note aidisc">Así se verá la parte social. Los amigos y retos son de ejemplo: todavía no se conecta con nadie ni se comparte nada.</p>
  <div class="seg" style="margin-bottom:14px">${[['amigos','Amigos'],['ranking','Ranking'],['retos','Retos']].map(([k,l])=>`<button data-soc="sub:${k}" class="${socSub===k?'on':''}">${l}</button>`).join('')}</div>${body}
  <section class="g card sprivacy"><span class="ci" style="background:var(--green)">${ic('shield')}</span><p><b>Tu dinero no se comparte</b>Con tus amigos solo se verá tu nivel, tu racha, el % ahorrado y los retos. Nunca tus cantidades ni tus movimientos.</p></section>`}
const SOC_SOON={invitar:'Invitar amigos llegará cuando Nerito tenga cuentas de usuario.',codigo:'Añadir amigos con código llegará con las cuentas de usuario.',aportar:'Las huchas comunes llegarán con la versión con servidor.',chat:'El chat de retos llegará con la versión con servidor.',crear:'Crear retos con amigos llegará con la versión con servidor.'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-soc]');if(!b)return;const [k,a,c]=b.dataset.soc.split(':');hap();
  if(k==='open')openSocial(a);
  else if(k==='back'){tab=socPrev||'home';render();scrollTo(0,0)}
  else if(k==='sub'){socSub=a;render()}
  else if(k==='rk'){socRk=a;render()}
  else if(k==='rx'){socMine.rx[a+c]=!socMine.rx[a+c];render()}
  else if(k==='cheer'){socMine.cheer[a]=1;render();snack(`Vista previa: en la versión real, ${socWho(a).n} recibiría tus ánimos.`)}
  else if(k==='join'){socMine.joined[a]=1;render();snack('Vista previa: te has unido solo en esta pantalla.')}
  else if(k==='soon')snack(SOC_SOON[a]||'Próximamente');
});

/* =====================================================================
   INICIO: accesos rápidos y «Para hoy» (todo lo secundario se abre desde
   aquí en vez de apilar tarjetas en la pantalla principal).
   ===================================================================== */
function homeShortcuts(){const S=[
  ['Nerito IA','data-ai="open"','<img src="nerito.webp" alt="" width="34" height="34">','linear-gradient(145deg,#f3e8ff,#dbeafe)'],
  ['Estadísticas','data-fa="stats"',ic('invers'),'#30b0c7'],
  ['Aprende','data-edu="open"',ic('book'),'#ff9f0a'],
  ['Amigos','data-soc="open"',ic('users'),'#bf5af2'],
  ['Cuentas','data-fa="acall"',ic('pig'),'#0a84ff'],
  ['Calculadoras','data-calc="all"',ic('calc'),'#5e5ce6'],
  ['Recurrentes','data-act="recs"',ic('subs'),'#ff375f'],
  ['Deudas','data-fa="godebt"',ic('deudas'),'#a2845e']];
  return `<nav class="hsc g card" aria-label="Accesos rápidos">${S.map(([l,a,i,c])=>`<button ${a}><span class="ci" style="background:${c}">${i}</span><span>${l}</span></button>`).join('')}</nav>`}

/* =====================================================================
   NERITO PLUS — PAGOS SIMULADOS
   ---------------------------------------------------------------------
   OJO: aquí no se cobra nada. No hay pasarela de pago, ni App Store,
   ni Google Play, ni Stripe. Los botones de pago solo simulan el flujo
   (elegir plan → elegir método → «procesando» → listo) y guardan
   state.plusDemo en este móvil para que se vea cómo queda la app con Plus.
   Cuando se conecte de verdad:
   - En las apps de iOS y Android, las suscripciones digitales tienen que
     ir por la compra integrada de cada tienda (RevenueCat encima).
   - En la web, una pasarela tipo Stripe (tarjeta, Apple Pay, Google Pay,
     PayPal) o Redsys para Bizum.
   Los precios están en PLUS_PLANS: se cambian solo ahí.
   ===================================================================== */
Object.assign(I,{
crown:P('M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5zM5 19h14'),
apple:P('M15.5 3.5c-1 .1-2.2.8-2.8 1.6-.6.7-1 1.8-.9 2.8 1.1.1 2.2-.6 2.8-1.4.6-.8 1-1.9.9-3zM16.8 12.6c0-2 1.6-2.9 1.7-3a3.8 3.8 0 0 0-3-1.6c-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7a4.1 4.1 0 0 0-3.5 2.1c-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.5 2.2 2.6 2.1 1.1 0 1.4-.7 2.7-.7s1.6.7 2.7.7c1.1 0 1.8-1 2.5-2.1.8-1.2 1.1-2.3 1.1-2.4 0 0-2-.8-2-3.8z'),
card:P('M3 6h18v12H3zM3 10h18M7 15h4'),
});
const PLUS_PLANS=[
{id:'m',n:'Mensual',p:2.99,per:'/mes',sub:'Cancela cuando quieras',trial:7,rec:1},
{id:'y',n:'Anual',p:29.99,per:'/año',sub:'Sale a 2,50 € al mes · ahorras un 16 %',trial:7,rec:1,tag:'Más elegido'},
{id:'l',n:'De por vida',p:69.99,per:'una vez',sub:'Pagas una vez y es tuyo para siempre'},
{id:'f',n:'Fundador',p:39.99,per:'una vez',sub:'De por vida + sticker exclusivo «Nerito Fundador»',tag:'Solo los 500 primeros',left:137,old:69.99}];
const PLUS_PAY=[
{id:'apple',n:'Apple Pay',d:'Con Face ID',ic:'apple',c:'#000'},
{id:'google',n:'Google Pay',d:'Con tu cuenta de Google',ic:'card',c:'#1a73e8',lbl:'G'},
{id:'card',n:'Tarjeta',d:'Visa, Mastercard o Amex',ic:'card',c:'#5e5ce6'},
{id:'paypal',n:'PayPal',d:'Con tu cuenta de PayPal',ic:'card',c:'#003087',lbl:'P'},
{id:'bizum',n:'Bizum',d:'Desde la app de tu banco',ic:'card',c:'#05c3b4',lbl:'b'}];
const PLUS_FEAT=[
['star','Nerito IA de verdad','Pregúntale lo que quieras, sin límite de mensajes'],
['shield','Copia en la nube','Tus datos a salvo y en todos tus dispositivos'],
['invers','Estadísticas avanzadas','Previsión a 6 meses, informes PDF y comparativas'],
['book','Cursos y vídeos','Toda la parte de Aprende, cuando llegue'],
['users','Retos con amigos sin límite','Crea todos los retos y huchas comunes que quieras'],
['gift2','Extras exclusivos','Stickers Plus y 1 tirada extra al día']];
const PLUS_CMP=[['Registrar gastos e ingresos','✓','✓'],['Huchas, presupuestos y retos','✓','✓'],['Stickers, niveles y rachas','✓','✓'],['Nerito IA','5 al día','Sin límite'],['Copia en la nube','—','✓'],['Estadísticas avanzadas y PDF','—','✓'],['Cursos y vídeos','—','✓'],['Retos con amigos','1 a la vez','Sin límite'],['Anuncios','Nunca','Nunca']];
let plusPlan='y',plusPay='apple',plusPrev='home',plusBusy=false;
const plusP=id=>PLUS_PLANS.find(x=>x.id===id)||PLUS_PLANS[1];
const isPlus=()=>!!(state.plusDemo&&state.plusDemo.plan);
function openPlus(){if(tab!=='plus')plusPrev=['stats','settings','ai','learn','social'].includes(tab)?'home':tab;tab='plus';close();render();scrollTo(0,0)}
function plusCTA(){const p=plusP(plusPlan);return p.trial?`Probar ${p.trial} días gratis`:`Pagar ${f(p.p)}`}
function vPlus(){const P_=plusP(plusPlan),me=state.plusDemo;
  if(me&&me.plan){const p=plusP(me.plan);return `<header class="top"><button class="navb g" data-plus="back" aria-label="Volver">${ic('left')}</button><h1>Nerito Plus</h1><span class="aibeta">Pago simulado</span></header>
  <section class="g card plhero on"><img src="st/legendaria_rey_nerito.webp" alt="" width="120" height="120"><h2>¡Ya eres Plus!</h2><p>Plan ${esc(p.n.toLowerCase())}${p.rec?` · ${me.trial?`prueba gratis hasta el ${pd(me.trialEnd).getDate()} de ${MES[pd(me.trialEnd).getMonth()]}`:`se renueva el ${pd(me.next).getDate()} de ${MES[pd(me.next).getMonth()]}`}`:' · para siempre'}</p><small class="lbl">Pagado con ${esc((PLUS_PAY.find(x=>x.id===me.pay)||{}).n||'')}</small></section>
  <div class="sgh">Lo que tienes</div><section class="g card slist">${PLUS_FEAT.map(([i,t,d])=>`<div class="srow"><span class="ci" style="background:var(--blue)">${ic(i)}</span><span><b>${t}</b><small>${d}</small></span><span class="edok">${ic('check')}</span></div>`).join('')}</section>
  ${p.rec?`<button class="btn ghost" data-plus="soon:gestionar">Gestionar suscripción</button>`:''}
  <button class="btn danger" data-plus="reset">Quitar Plus de la demo</button>
  <p class="note aidisc" style="text-align:center">Es una simulación: no se ha cobrado nada.</p>`}
  return `<header class="top"><button class="navb g" data-plus="back" aria-label="Volver">${ic('left')}</button><h1>Nerito Plus</h1><span class="aibeta">Pago simulado</span></header>
  <section class="g card plhero"><img src="st/legendaria_rey_nerito.webp" alt="" width="120" height="120"><h2>Ahorra a lo grande</h2><p>Ahorrar en Nerito siempre es gratis. Plus es para ir más allá.</p></section>
  <section class="g card slist">${PLUS_FEAT.map(([i,t,d])=>`<div class="srow"><span class="ci" style="background:var(--blue)">${ic(i)}</span><span><b>${t}</b><small>${d}</small></span></div>`).join('')}</section>
  <div class="sgh">Elige tu plan</div>
  <div class="plplans" role="radiogroup" aria-label="Plan">${PLUS_PLANS.map(p=>`<button role="radio" aria-checked="${plusPlan===p.id}" class="g plplan ${plusPlan===p.id?'on':''} ${p.id==='f'?'fund':''}" data-plus="plan:${p.id}">
    ${p.tag?`<span class="pltag">${esc(p.tag)}</span>`:''}<span class="plr"></span>
    <span class="pln"><b>${esc(p.n)}</b><small>${esc(p.sub)}</small>${p.trial?`<small class="pltr">${p.trial} días gratis</small>`:''}${p.left?`<small class="pltr">Quedan ${p.left} plazas</small>`:''}</span>
    <span class="plp">${p.old?`<s>${f(p.old)}</s>`:''}<b>${f(p.p)}</b><small>${esc(p.per)}</small></span></button>`).join('')}</div>
  <div class="plsticky"><button class="btn" data-plus="buy">${plusCTA()}</button>
  <small class="lbl">${P_.rec?(P_.trial?`Gratis ${P_.trial} días y después ${f(P_.p)}${P_.per}. `:'')+'Se renueva solo. Cancela cuando quieras desde Ajustes.':'Pago único, sin renovaciones.'}</small></div>
  <div class="sgh">Gratis frente a Plus</div>
  <section class="g card plcmp"><div class="plrow plh"><span></span><b>Gratis</b><b>Plus</b></div>${PLUS_CMP.map(([t,a,b])=>`<div class="plrow"><span>${t}</span><span>${a}</span><b>${b}</b></div>`).join('')}</section>
  <div class="sgh">Formas de pago</div>
  <section class="g card plpays">${PLUS_PAY.map(m=>`<span>${plusPayIc(m,30)}${esc(m.n)}</span>`).join('')}</section>
  <div class="pllinks"><button data-plus="soon:restaurar">Restaurar compras</button><button data-plus="soon:codigo">Tengo un código</button><a href="privacidad.html" target="_blank" rel="noopener">Términos y privacidad</a></div>
  <p class="note aidisc" style="text-align:center">Vista previa: los pagos son simulados y no se cobra nada. Tienes 14 días para desistir de la compra.</p>`}
const plusPayIc=(m,s=36)=>`<i class="plpi" style="background:${m.c};width:${s}px;height:${s}px">${m.lbl?`<em>${m.lbl}</em>`:ic(m.ic)}</i>`;
function plusCheckout(){const p=plusP(plusPlan);
  open(`<h3>Confirma tu plan</h3>
  <div class="card plsum"><div><b>Nerito Plus · ${esc(p.n)}</b><small class="lbl">${p.trial?`Hoy pagas 0 €. Después, ${f(p.p)}${p.per}`:p.rec?`${f(p.p)}${p.per}`:'Pago único'}</small></div><b>${p.trial?'0,00 €':f(p.p)}</b></div>
  <div class="lbl" style="margin:14px 4px 6px">Paga con</div>
  <div class="card slist plmeth">${PLUS_PAY.map(m=>`<button class="srow ${plusPay===m.id?'on':''}" data-plus="pay:${m.id}" role="radio" aria-checked="${plusPay===m.id}">${plusPayIc(m)}<span><b>${esc(m.n)}</b><small>${esc(m.d)}</small></span><span class="plr"></span></button>`).join('')}</div>
  ${plusPay==='card'?`<div class="card plcard"><input class="field" inputmode="numeric" placeholder="Número de tarjeta" aria-label="Número de tarjeta" value="4242 4242 4242 4242"><div class="rgrid"><input class="field" placeholder="MM/AA" aria-label="Caducidad" value="12/29"><input class="field" placeholder="CVC" aria-label="CVC" inputmode="numeric" value="123"></div><small class="lbl">Datos de prueba: no se envían a ningún sitio.</small></div>`:''}
  ${plusPay==='bizum'?`<div class="card plcard"><input class="field" type="tel" placeholder="Tu móvil" aria-label="Teléfono" value="600 000 000"><small class="lbl">Te llegaría una notificación en la app de tu banco para aceptar.</small></div>`:''}
  <button class="btn ${plusPay==='apple'?'plapple':''}" data-plus="pay">${plusPay==='apple'?`${ic('apple')} Pagar con Apple Pay`:plusPay==='google'?'Pagar con Google Pay':plusPay==='paypal'?'Continuar con PayPal':plusPay==='bizum'?'Pagar con Bizum':p.trial?'Empezar prueba gratis':'Pagar '+f(p.p)}</button>
  <p class="note" style="text-align:center">Simulación: no se cobra nada.${p.rec?' En la versión real se renueva sola y puedes cancelar cuando quieras.':''}</p>`)}
function plusPayNow(){if(plusBusy)return;plusBusy=true;const p=plusP(plusPlan);
  sheet.querySelector('[data-plus="pay"]').outerHTML=`<div class="plproc"><i></i><span>${plusPay==='bizum'?'Esperando confirmación de tu banco…':plusPay==='paypal'?'Conectando con PayPal…':'Procesando el pago…'}</span></div>`;
  setTimeout(()=>{plusBusy=false;const t=today();
    state.plusDemo={plan:p.id,pay:plusPay,since:t,trial:!!p.trial,trialEnd:p.trial?addD(t,p.trial):null,next:p.rec?(p.id==='m'?addD(t,30):addD(t,365)):null};
    save();close();hap('success');render();scrollTo(0,0);snack('¡Bienvenido a Nerito Plus! (simulado)')},1400)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-plus]');if(!b)return;const [k,a]=b.dataset.plus.split(':');hap();
  if(k==='open')openPlus();
  else if(k==='back'){tab=plusPrev||'home';render();scrollTo(0,0)}
  else if(k==='plan'){plusPlan=a;render()}
  else if(k==='buy')plusCheckout();
  else if(k==='pay'&&a){plusPay=a;plusCheckout()}
  else if(k==='pay')plusPayNow();
  else if(k==='reset'){delete state.plusDemo;save();render();scrollTo(0,0)}
  else if(k==='soon')snack({gestionar:'En la versión real se gestiona desde la App Store, Google Play o tu cuenta.',restaurar:'Restaurar compras llegará con las cuentas de usuario.',codigo:'Los códigos promocionales llegarán con la versión real.'}[a]||'Próximamente')});
function plusCard(){return isPlus()?`<button class="g card linkcard plcardl on" data-plus="open"><span class="ci">${ic('crown')}</span><span><b>Nerito Plus</b><small>Activo · ${esc(plusP(state.plusDemo.plan).n)}</small></span>${ic('right')}</button>`
  :`<button class="g card linkcard plcardl" data-plus="open"><span class="ci">${ic('crown')}</span><span><b>Hazte Plus</b><small>Nerito IA sin límite, nube, cursos y más · desde 2,50 €/mes</small></span>${ic('right')}</button>`}

/* =====================================================================
   TIENDA — MICROPAGOS SIMULADOS
   ---------------------------------------------------------------------
   OJO: aquí no se cobra nada. Igual que en Nerito Plus, el pago solo se
   simula y lo comprado se guarda en state.shop.own en este móvil.
   Precios en SHOP_ITEMS. Plus no da descuento ni temas gratis: se
   compran aparte.
   Cuando sea de verdad: en iOS y Android son compras integradas de cada
   tienda (productos «no consumibles»), y en la web, pasarela de pago.
   ===================================================================== */
const SHOP_THEMES=['oro','algodon','atardecer','galaxia','arcade'];
const SHOP_DESC={oro:'Azul noche y oro. Siempre en oscuro.',algodon:'Pastel rosa, lila y cielo con destellos.',atardecer:'Naranja, coral y magenta.',galaxia:'Violeta profundo con estrellas. Siempre en oscuro.',arcade:'Neón synthwave con rejilla. Siempre en oscuro.'};
/* pack de stickers exclusivo (diseño provisional: arte de Nerito con acabados especiales) */
const SHOP_STK=[
{id:'x_oro',n:'Nerito de Oro',img:'st/legendaria_rey_nerito.webp',fx:'gold'},
{id:'x_holo',n:'Nerito Holo',img:'st/comun_nerito_feliz.webp',fx:'holo'},
{id:'x_neon',n:'Nerito Neón',img:'st/comun_nerito_guay.webp',fx:'neon'},
{id:'x_gal',n:'Nerito Galáctico',img:'st/rara_nerito_espacial.webp',fx:'gal'},
{id:'x_dia',n:'Nerito Diamante',img:'st/rara_super_nerito.webp',fx:'ice'},
{id:'x_mill',n:'Nerito Millonario',img:'st/comun_di_nerito.webp',fx:'cash'}];
const SHOP_ITEMS={
...Object.fromEntries(SHOP_THEMES.map(k=>[k,{k:'theme',n:'Tema '+THEMES[k].n,p:.99}])),
tpack:{k:'tpack',n:'Pack de los 5 temas',p:2.99},
spack:{k:'spack',n:'Pack Nerito Brillante',p:1.99}};
let shopBuy=null,shopPay='apple',shopBusy=false;
function shopS(){const s=state.shop=state.shop&&typeof state.shop==='object'?state.shop:{};if(!s.own||typeof s.own!=='object')s.own={};return s}
const owns=id=>{const o=shopS().own;return !!(o[id]||(SHOP_THEMES.includes(id)&&o.tpack))};
const themeLocked=k=>!!(THEMES[k]&&THEMES[k].x&&!owns(k));
const shopPrice=id=>SHOP_ITEMS[id].p;
const priceTag=id=>f(shopPrice(id));
function themeMini(k){const t=THEMES[k],dk=t.dk;
  return `<div class="thmini sk-${k}" style="--ta:${t.a};--ta2:${t.a2};--tb:${dk?t.bg[1]:t.bg[0]};--tw1:${(dk?t.d:t.w)[0]};--tw2:${(dk?t.d:t.w)[1]};--tw3:${(dk?t.d:t.w)[2]}" aria-hidden="true">
    <i class="tm-h"></i><i class="tm-c"><b></b><em></em></i><i class="tm-b"><span></span><span></span></i></div>`}
function stkTile(s,sz=''){return `<div class="xst fx-${s.fx} ${sz}"><img src="${s.img}" alt="" loading="lazy"><span>${esc(s.n)}</span></div>`}
function vShop(){const S=shopS(),allT=SHOP_THEMES.every(owns);
  return `<div class="sgh">Temas exclusivos</div>
  ${allT?'':`<button class="g card shpack" data-shop="buy:tpack"><div class="shpk">${SHOP_THEMES.map(k=>`<i style="background:linear-gradient(145deg,${THEMES[k].a2},${THEMES[k].a})"></i>`).join('')}</div><span><b>Pack de los 5 temas</b><small>${S.own.tpack?'Tuyo':'Ahorras un 40 % frente a comprarlos sueltos'}</small></span><span class="shp">${priceTag('tpack')}</span></button>`}
  <div class="shgrid">${SHOP_THEMES.map(k=>{const o=owns(k),on=state.theme.acc===k;return `<div class="g shth ${on?'on':''}">${themeMini(k)}<b>${esc(THEMES[k].n)}</b><small>${esc(SHOP_DESC[k])}</small>
    ${on?'<span class="shbtn ok">En uso</span>':o?`<button class="shbtn" data-shop="use:${k}">Usar</button>`:`<button class="shbtn" data-shop="buy:${k}">${priceTag(k)}</button>`}
    ${o||on?'':`<button class="shtry" data-shop="try:${k}">Probar 10 s</button>`}</div>`}).join('')}</div>
  <div class="sgh">Stickers exclusivos</div>
  <section class="g card shstk"><div class="h2" style="margin:0 0 4px"><h2>Nerito Brillante</h2><span class="lbl">${SHOP_STK.length} stickers</span></div>
    <p class="note" style="margin:0 0 12px">Pack exclusivo de la tienda: no sale en la máquina. Acabados de oro, holo, neón, galaxia, diamante y billetes.</p>
    <div class="xgrid">${SHOP_STK.map(s=>stkTile(s,owns('spack')?'':'lock')).join('')}</div>
    ${owns('spack')?'<span class="shbtn ok" style="margin-top:12px">Ya es tuyo</span>':`<button class="btn" data-shop="buy:spack">Comprar pack · ${priceTag('spack')}</button>`}</section>
  <div class="pllinks"><button data-shop="restore">Restaurar compras</button></div>
  <p class="note aidisc" style="text-align:center">Vista previa: los pagos son simulados y no se cobra nada.</p>`}
function shopCheckout(){const id=shopBuy,it=SHOP_ITEMS[id];if(!it)return;
  open(`<h3>${esc(it.n)}</h3>
  ${it.k==='theme'?`<div class="shsheetprev">${themeMini(id)}</div>`:it.k==='spack'?`<div class="xgrid sm">${SHOP_STK.map(s=>stkTile(s)).join('')}</div>`:`<div class="shpk big">${SHOP_THEMES.map(k=>`<i style="background:linear-gradient(145deg,${THEMES[k].a2},${THEMES[k].a})"></i>`).join('')}</div>`}
  <div class="card plsum"><div><b>${esc(it.n)}</b><small class="lbl">Pago único · para siempre</small></div><b>${f(shopPrice(id))}</b></div>
  <div class="lbl" style="margin:14px 4px 6px">Paga con</div>
  <div class="card slist plmeth">${PLUS_PAY.map(m=>`<button class="srow ${shopPay===m.id?'on':''}" data-shop="pay:${m.id}">${plusPayIc(m)}<span><b>${esc(m.n)}</b><small>${esc(m.d)}</small></span><span class="plr"></span></button>`).join('')}</div>
  <button class="btn ${shopPay==='apple'?'plapple':''}" data-shop="paynow">${shopPay==='apple'?`${ic('apple')} Pagar con Apple Pay`:'Pagar '+f(shopPrice(id))}</button>
  <p class="note" style="text-align:center">Simulación: no se cobra nada.</p>`)}
let shopTryT=0,shopTryPrev=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-shop]');if(!b)return;const [k,a]=b.dataset.shop.split(':');hap();const S=shopS();
  if(k==='open'){sub='shop';tab='game';close();render();scrollTo(0,0);if(a&&SHOP_ITEMS[a]&&!owns(a)){shopBuy=a;shopCheckout()}}
  else if(k==='buy'){shopBuy=a;shopCheckout()}
  else if(k==='pay'){shopPay=a;shopCheckout()}
  else if(k==='paynow'&&!shopBusy){shopBusy=true;const id=shopBuy;b.outerHTML=`<div class="plproc"><i></i><span>Procesando el pago…</span></div>`;
    setTimeout(()=>{shopBusy=false;S.own[id]=today();const it=SHOP_ITEMS[id];if(it.k==='theme')state.theme.acc=id;save();close();hap('success');render();
      snack(it.k==='theme'?`Tema ${THEMES[id].n} activado (simulado)`:it.k==='tpack'?'¡Los 5 temas son tuyos! (simulado)':'¡Pack Nerito Brillante desbloqueado! (simulado)')},1300)}
  else if(k==='use'){if(!owns(a))return;state.theme.acc=a;save();render()}
  else if(k==='try'){clearTimeout(shopTryT);if(shopTryPrev===null)shopTryPrev=state.theme.acc;state.theme.acc=a;applyTheme();render();snack(`Probando ${THEMES[a].n} 10 segundos`);
    shopTryT=setTimeout(()=>{state.theme.acc=shopTryPrev;shopTryPrev=null;applyTheme();render()},10000)}
  else if(k==='restore')snack('Restaurar compras llegará con las cuentas de usuario.')});

/* =====================================================================
   RECORDATORIOS POR NOTIFICACIÓN (Web Push)
   El móvil se suscribe con la clave pública del servidor (/api/push) y el
   servidor manda los avisos a su hora (/api/cron, cada 30 minutos).
   Al servidor solo le llega: la suscripción, la zona horaria, las
   preferencias, el último día con algo apuntado y la racha. Nada de dinero.
   En iPhone solo funciona con Nerito añadida a la pantalla de inicio.
   ===================================================================== */
const NOTIF_API='/api/push';
function notifS(){const n=state.notif=state.notif&&typeof state.notif==='object'?state.notif:{};if(!n.prefs)n.prefs={daily:true,time:1260,skip:true,streak:true,weekly:false};if(!n.id)n.id=(nid()+nid()).replace(/[^a-z0-9]/gi,'').slice(0,20);return n}
function notifSupport(){if(isIOS&&!isStandalone())return 'ios';if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return 'no';return 'ok'}
const notifTime=m=>`${pad(Math.floor(m/60))}:${pad(m%60)}`;
async function notifApi(body){const r=await fetch(NOTIF_API,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{});
  if(r.status===503)throw new Error('not-configured');const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'http');return j}
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
const notifAct=()=>{const st=streaks();return{act:state.act.includes(today())?today():(state.act.slice().sort().pop()||''),streak:st.cur}};
async function notifSub(){const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(!sub){const {key}=await notifApi();sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(key)})}return sub}
async function notifSave(){const n=notifS(),sub=await notifSub();
  await notifApi({action:'save',id:n.id,sub:sub.toJSON(),tz:Intl.DateTimeFormat().resolvedOptions().timeZone,prefs:n.prefs,...notifAct()});n.last=JSON.stringify(notifAct())}
let notifBusy=false;
async function notifEnable(auto){const sp=notifSupport();if(sp==='ios'){notifSheet();return}
  if(sp==='no'){snack('Este navegador no permite notificaciones');return}
  if(notifBusy)return;notifBusy=true;
  try{const p=await Notification.requestPermission();
    if(p!=='granted'){snack(p==='denied'?'Las notificaciones están bloqueadas. Actívalas en los ajustes del móvil para Nerito.':'Sin permiso no te puedo avisar');return}
    await notifSave();const n=notifS();n.on=1;n.asked=1;n.optout=0;save();hap('success');snack('¡Hecho! Te escribiré cuando toque 💰');if(auto)close();else notifSheet()}
  catch(e){console.error(e);snack(e.message==='not-configured'?'Los recordatorios aún no están listos en el servidor. Prueba más tarde.':'No he podido activar los avisos. Revisa la conexión y prueba otra vez.')}
  finally{notifBusy=false}}
async function notifOff(){const n=notifS();n.on=0;n.optout=1;save();notifSheet();
  try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub)await sub.unsubscribe();await notifApi({action:'del',id:n.id})}catch(e){}
  snack('Recordatorios desactivados')}
let notifSaveT=0;
function notifPrefs(){clearTimeout(notifSaveT);save();notifSaveT=setTimeout(()=>{if(notifS().on)notifSave().catch(()=>snack('No he podido guardar los cambios en el servidor'))},600)}
let notifPingT=0;
function notifPingSoon(){if(!state||!state.notif||!state.notif.on)return;clearTimeout(notifPingT);notifPingT=setTimeout(()=>{const n=notifS(),a=JSON.stringify(notifAct());if(a===n.last)return;n.last=a;
  notifApi({action:'ping',id:n.id,...notifAct()}).catch(e=>{if(String(e.message)==='unknown')notifSave().catch(()=>{})});try{localStorage.setItem(K,JSON.stringify(state))}catch(_){}},2500)}
function notifSheet(){const n=notifS(),P=n.prefs,sp=notifSupport(),opts=[];for(let m=7*60;m<=23*60+30;m+=30)opts.push(m);
  const T=(k,t,d)=>`<label class="tog srow"><input type="checkbox" data-nf="${k}" ${P[k]?'checked':''}><span></span><div><b>${t}</b><br><small class="lbl">${d}</small></div></label>`;
  open(`<div class="nfhead"><img src="nerito.webp" alt="" width="64" height="64"><div><h3 style="margin:0">Recordatorios</h3><p class="note" style="margin:2px 0 0">Te aviso aunque tengas la app cerrada.</p></div></div>
  ${n.on?`<div class="card slist nfl">
    ${T('daily','Recordatorio diario','¿Has apuntado tus gastos de hoy?')}
    ${P.daily?`<div class="srow nftime"><span><b>Hora</b></span><select class="field" id="nf-time" aria-label="Hora del recordatorio">${opts.map(m=>`<option value="${m}" ${P.time===m?'selected':''}>${notifTime(m)}</option>`).join('')}</select></div>
    ${T('skip','Solo si no he apuntado nada','Si ya has apuntado algo ese día, no te molesto')}`:''}
    ${T('streak','Aviso de racha','A las 21:30, si tu racha está a punto de perderse')}
    ${T('weekly','Repaso del domingo','Domingo a las 19:00, cómo ha ido la semana')}</div>
    <div class="card">${meField('nf-name')}</div>${notifDemo()}
    <button class="btn ghost" data-nfa="test">Mandarme una de prueba</button><button class="btn danger" data-nfa="off">Desactivar recordatorios</button>`
  :notifDenied()?`<div class="card nfios">${notifDeniedHelp()}</div><button class="btn" data-act="close">Entendido</button>`
  :sp!=='ok'?`<div class="card"><p>Desde aquí no puedo mandarte avisos. Abre Nerito desde su icono y actívalos en Ajustes → Recordatorios.</p></div><button class="btn" data-act="close">Cerrar</button>`
  :`${notifDemo()}
    <div class="card nfpitch"><p>🕘 Un aviso a la hora que elijas para apuntar lo del día.</p><p>🔥 Un toque si tu racha está a punto de perderse.</p><p>📅 Si quieres, un repaso el domingo.</p><small class="lbl">Si desapareces, me pondré dramático, pero a las dos semanas dejo de insistir. Nunca mando nada de tu dinero.</small></div>
    <button class="btn" data-nfa="on">Activar recordatorios</button><button class="btn ghost" data-act="close">Ahora no</button>`}`)}
/* Al abrir la app sin avisos activados, Nerito pide permiso (con un toque, como exige el navegador) */
const notifDenied=()=>notifSupport()==='ok'&&Notification.permission==='denied';
const notifDeniedHelp=()=>`<p><b>Las notificaciones de Nerito están bloqueadas en el móvil.</b> Desde la app ya no puedo volver a pedirlas, pero tú las activas en un momento:</p>
  ${isIOS?`<ol class="steps"><li>Abre <b>Ajustes</b> del iPhone.</li><li>Entra en <b>Notificaciones</b> y busca <b>Nerito</b>.</li><li>Activa <b>Permitir notificaciones</b> y vuelve aquí.</li></ol>`
  :`<ol class="steps"><li>Mantén pulsado el icono de <b>Nerito</b>.</li><li>Toca <b>Información de la app</b> (ⓘ) y luego <b>Notificaciones</b>.</li><li>Actívalas y vuelve aquí.</li></ol>`}`;
let notifAsked=false,notifAutoT=0;
let notifHidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){notifHidAt=Date.now();return}if(notifHidAt&&Date.now()-notifHidAt>5*60e3){notifAsked=false;notifAutoT=setTimeout(notifAuto,1200)}});
function notifAsk(){notifAsked=true;const den=notifDenied();
  open(`<div class="nfhead"><img src="nerito.webp" alt="" width="64" height="64"><div><h3 style="margin:0">${den?'No me dejan avisarte 🥺':'¿Te aviso para no olvidarte?'}</h3><p class="note" style="margin:2px 0 0">Un mensajito al día para apuntar lo de hoy y salvar tu racha.</p></div></div>
  ${den?`<div class="card nfios">${notifDeniedHelp()}</div><button class="btn" data-act="close">Vale, ahora lo activo</button><button class="btn ghost" data-act="close">Ahora no</button>`
  :`${notifDemo()}<button class="btn" data-nfa="auto">Sí, avísame</button><button class="btn ghost" data-act="close">Ahora no</button>`}`)}
function notifAuto(){clearTimeout(notifAutoT);try{
  if(notifAsked)return;const n=notifS(),sp=notifSupport();if(n.on||n.optout||sp!=='ok')return;
  if(Notification.permission==='granted'){notifSave().then(()=>{n.on=1;save()}).catch(()=>{});return}
  if(document.querySelector('[data-ob],.xmwin,.open3')||document.body.classList.contains('sheet-on')||document.hidden){notifAutoT=setTimeout(notifAuto,2000);return}
  notifAsk()}catch(_){}}
const notifDemo=()=>`<div class="nfdemo-w"><p class="note" style="margin:0 0 8px">Así te escribiré${meName()?`, ${esc(meName())}`:''}:</p>${notifDemoList()}</div>`;
function notifDemoList(){const me=meSnap(true),now=new Date(),C=(k,i)=>(self.NMSG&&NMSG.compose(k,i,me,now))||null;
  const L=[[C('daily',{n:me.streak,prefer:['Enhorabuena','Vas bien','Ojo','verde']}),'21:00'],[C('streak',{n:Math.max(me.streak,12),prefer:['No lo tires']}),'21:30'],[C('weekly',{}),'domingo']].filter(x=>x[0]);
  return `<div class="nfdemo">${L.map(([[t,b],h])=>`<div class="nfn"><img src="icons/icon-192.png" alt="" width="38" height="38"><div><b>${esc(t)}</b><span>${esc(b)}</span></div><small>${h}</small></div>`).join('')}</div>`}
/* Ficha local para los avisos personalizados: nombre, presupuestos, huchas, racha y semana.
   Se guarda en la caché del navegador del propio móvil; el service worker la lee al recibir
   un aviso y escribe el texto con nmsg.js. Nunca se manda al servidor. */
const meName=()=>String(state.name||'').trim();
function meSnap(demo){const t=today(),m=t.slice(0,7),x=monthSum(m),now=pd(t),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));
  const k=ds(mon),pk=ds(new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()-7));let o=0,p=0;
  for(const tx of state.tx)if(tx.t!=='in'&&tx.c!=='trf'){if(tx.d>=k&&tx.d<=t)o+=tx.a;else if(tx.d>=pk&&tx.d<k)p+=tx.a}
  const real=demo||!state.sample;
  return{v:1,id:notifS().id,name:meName(),day:t,mon:m,streak:streaks().cur,
    bud:real?budList(m).filter(b=>b.b>0).map(b=>({n:cat(b.k).n,pc:b.pc,sp:b.sp,b:b.b,left:Math.max(0,b.b-b.sp)})):[],
    goals:real?state.goals.filter(g=>g.t>0&&g.s<g.t).map(g=>({n:g.n,pc:g.s/g.t*100,left:g.t-g.s})):[],
    mi:real?x.i:0,mo:real?x.o:0,wk:real?{k,o,p}:null,ny:real?nySnap():null}}
let meT=0;function meSoon(){clearTimeout(meT);meT=setTimeout(meWrite,1500)}
function meWrite(){try{if(!('caches' in self)||!self.NMSG)return;const j=JSON.stringify(meSnap());
  caches.open(NMSG.CACHE).then(c=>c.put(NMSG.KEY,new Response(j,{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}catch(_){}}
setTimeout(meWrite,2500);
const meField=(id)=>`<div class="mename"><label class="flbl" for="${id}">¿Cómo te llamas?</label><input class="field" id="${id}" data-mename maxlength="24" autocomplete="given-name" autocapitalize="words" placeholder="Tu nombre" value="${esc(meName())}"><small class="lbl">Nerito te llamará así en los avisos y te hablará de tus presupuestos, tus huchas y tu racha. Tu nombre y tus números se quedan en el móvil: no se mandan a ningún servidor.</small></div>`;
document.addEventListener('input',e=>{const t=e.target;if(!t.matches('[data-mename]'))return;state.name=t.value.replace(/[<>]/g,'').slice(0,24);clearTimeout(t._sv);t._sv=setTimeout(()=>{save();const d=document.querySelector('.nfdemo-w');if(d)d.outerHTML=notifDemo()},400)});
function notifRow(){const n=notifS(),P=n.prefs;return n.on?`${P.daily?'Diario a las '+notifTime(P.time):'Activados'}${P.streak?' · racha':''}${P.weekly?' · domingo':''}`:notifDenied()?'Bloqueados en el móvil':'Desactivados'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nfa]');if(!b)return;hap();const a=b.dataset.nfa;
  if(a==='open')notifSheet();
  else if(a==='on')notifEnable();
  else if(a==='auto')notifEnable(true);
  else if(a==='off')notifOff();
  else if(a==='hide'){state.notifHide=1;save();render()}
  else if(a==='test'){b.disabled=true;notifApi({action:'test',id:notifS().id}).then(r=>snack(r.ok?'Enviada: te llegará en unos segundos':'No ha llegado. Desactiva y vuelve a activar los avisos.')).catch(()=>snack('No he podido mandarla ahora')).finally(()=>{b.disabled=false})}});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-nf]')){notifS().prefs[t.dataset.nf]=t.checked;notifPrefs();if(t.dataset.nf==='daily')notifSheet();hap()}
  else if(t.id==='nf-time'){notifS().prefs.time=+t.value;notifPrefs()}});
/* si el sistema ha quitado la suscripción (permiso retirado), se apaga sola */
setTimeout(()=>{try{if(state.notif&&state.notif.on&&'Notification' in window&&Notification.permission!=='granted'){state.notif.on=0;save()}else notifPingSoon();notifAuto()}catch(_){}},3000);

/* =====================================================================
   DICIEMBRE: Tu año con Nerito · Modo vacile · Impuesto del capricho · Doble o nada
   ===================================================================== */

/* ---------- Modo vacile (Nerito IA) ---------- */
const aiVac=()=>state.aiTone==='vac';
function vacCat(k,v){const V=f0(v),n=esc(cat(k).n);return({
  comida:`${V} en restaurantes. A este ritmo los camareros te felicitan por Navidad 🍝`,
  ocio:`${V} en ocio. Vida social de influencer, ahorro de becario 🎉`,
  compras:`${V} en compras. El repartidor ya te saluda por tu nombre 📦`,
  subs:`${V} en suscripciones. ¿Las ves todas o solo las coleccionas? 📺`,
  super:`${V} en el súper. ¿Estás llenando la nevera o montando una tienda? 🛒`,
  transporte:`${V} en transporte. Tu coche te quiere más que tu hucha 🚗`,
  salud:`${V} en salud. Eso sí te lo perdono: cuídate 💊`,
  casa:`${V} en casa. Eso no cuenta como capricho, te libras 🏠`})[k]||`${V} en ${n}. No te juzgo. Bueno, un poquito 😏`}
function vacLines(){const t=today(),cm=t.slice(0,7),day=+t.slice(8),R=[];
  const E=byCat({a:cm+'-01',b:t},'out').filter(([k])=>k!=='casa'&&k!=='deudas');for(const [k,v] of E.slice(0,3))if(v>15)R.push(vacCat(k,v));
  const sm=state.tx.filter(x=>x.t==='out'&&x.d.slice(0,7)===cm&&x.a<6).length;if(sm>=4)R.push(`${sm} gastos de menos de 6 € este mes. Las hormigas te han dado la llave del hormiguero 🐜`);
  for(const x of budList(cm))if(x.pc>=100){R.push(`Te has pasado en ${esc(cat(x.k).n)}. El presupuesto era orientativo, ¿verdad? 🙃`);break}
  const free=[...Array(day)].map((_,i)=>dayIn(cm,i+1)).filter(d=>!state.tx.some(x=>x.t==='out'&&x.d===d)).length;if(day>6&&!free)R.push('Ni un día sin gastar este mes. Tu tarjeta pide vacaciones 🏖️');
  const H=aiHabits();if(H&&H.wePc>=45)R.push(`El ${H.wePc} % de lo que gastas cae en fin de semana. Los lunes tu cartera va a terapia 🛋️`);
  const x=monthSum(cm),rate=x.i>0?Math.round((x.i-x.o)/x.i*100):0;if(rate>=25)R.push(`Ahorras el ${rate} % este mes. Me fastidia no tener nada que echarte en cara 😒`);
  if(!R.length)R.push('Apuntas poco para lo que te gustaría que te vacilara. Dame material 😏');return R}
function vacFor(raw){const q=fold(raw),k=aiCat(q,'out'),cm=today().slice(0,7);
  if(k){const v=budSpent(k,cm);if(v>0)return vacCat(k,v)}const L=vacLines();return L[(aiMsgs?aiMsgs.length:0)%L.length]}
const vacRoast=()=>{const L=vacLines();return{h:`<p><b>Vale, tú lo has pedido</b> 😏</p><ul class="aivacl">${L.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul><p class="lbl">Es con cariño. Bueno, casi todo.</p>`,chips:['¿En qué gasto más?','Dame consejos']}};
const aiToneBar=()=>`<div class="seg aitone" role="radiogroup" aria-label="Tono de Nerito"><button data-aitone="cari" role="radio" aria-checked="${!aiVac()}" class="${aiVac()?'':'on'}">💛 Cariño</button><button data-aitone="vac" role="radio" aria-checked="${aiVac()}" class="${aiVac()?'on':''}">😏 Vacile</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-aitone]');if(!b)return;const v=b.dataset.aitone;if((state.aiTone||'cari')===v)return;state.aiTone=v;save();hap();
  document.querySelectorAll('[data-aitone]').forEach(x=>{const on=x.dataset.aitone===v;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});
  aiInit();aiMsgs.push(v==='vac'?{h:'<p><b>Modo vacile activado</b> 😏. Te voy a decir las verdades… con guasa. Nunca con mala leche, palabra de saco.</p>',chips:['Vacílame','¿En qué gasto más?']}:{h:'<p>Vuelvo a ser un amor 💛. ¿En qué te ayudo?</p>',chips:['Resumen de la semana','Dame consejos']});aiPaint()});

/* ---------- Impuesto del capricho ---------- */
function ctaxS(){const c=state.ctax=state.ctax&&typeof state.ctax==='object'?state.ctax:{};if(!c.cats)c.cats={comida:1,ocio:1,compras:1};if(!c.a)c.a=1;return c}
const ctaxGoal=()=>{const c=ctaxS();return state.goals.find(g=>g.id===c.g&&g.s<g.t)||state.goals.find(g=>g.s<g.t)};
const ctaxTotal=()=>(state.contrib||[]).filter(x=>x.tax).reduce((s,x)=>s+x.a,0);
function ctaxCard(){const c=ctaxS(),G=state.goals.filter(g=>g.s<g.t),g=ctaxGoal(),tot=ctaxTotal();
  return `<section class="g card ctax"><div class="ctax-h"><img src="st/comun_nerito_guinando.webp" alt="" width="58" height="58"><div><b>Impuesto del capricho</b><small class="lbl">Cuando apuntes un capricho, te propongo apartar un poco a una hucha. Como mucho, una vez al día.</small></div>
    <label class="tog"><input type="checkbox" data-ctax="on" ${c.on?'checked':''} aria-label="Activar el impuesto del capricho"><span></span></label></div>
  ${c.on?(G.length?`<div class="lbl ctax-l">Cuentan como capricho</div><div class="ctax-cats">${Object.keys(CAT).filter(k=>CAT[k].t==='out'&&!['casa','deudas','salud'].includes(k)).map(k=>`<button data-ctaxc="${k}" class="${c.cats[k]?'on':''}" aria-pressed="${!!c.cats[k]}">${catIc(k)}<span>${esc(cat(k).n)}</span></button>`).join('')}</div>
    <div class="ctax-row"><span class="lbl">Impuesto</span><div class="seg">${[1,2,5].map(v=>`<button data-ctaxa="${v}" class="${c.a===v?'on':''}">${v} €</button>`).join('')}</div></div>
    <div class="ctax-row"><span class="lbl">Va a la hucha</span><select class="field" data-ctaxg aria-label="Hucha">${G.map(x=>`<option value="${esc(x.id)}" ${g&&g.id===x.id?'selected':''}>${esc(x.n)}</option>`).join('')}</select></div>
    ${tot?`<p class="ctax-tot">Llevas <b>${f(tot)}</b> apartados a base de caprichos 😏</p>`:''}`
  :`<p class="note" style="margin:10px 0 0">Crea primero una hucha para que el impuesto tenga dónde ir.</p>`):''}</section>`}
function ctaxPrompt(tx){const c=ctaxS();if(!c.on||!c.cats[tx.c]||c.last===today())return;const g=ctaxGoal();if(!g)return;
  if(document.body.classList.contains('sheet-on')||document.querySelector('.wa,.don-ov')){setTimeout(()=>ctaxPrompt(tx),1500);return}
  c.last=today();save();let a=c.a;
  open(`<div class="ctaxp"><img class="ctaxp-i" src="st/comun_nerito_guinando.webp" alt="" width="132" height="132"><h3>Capricho detectado 😏</h3>
    <p>Acabas de apuntar <b>${f(tx.a)}</b> en ${esc(cat(tx.c).n)}. ¿Pagas el impuesto del capricho y lo apartas a <b>«${esc(g.n)}»</b>?</p>
    <div class="quick ctaxp-q">${[1,2,5].map(v=>`<button type="button" data-ctaxp="${v}" class="${v===a?'on':''}">${v} €</button>`).join('')}</div>
    <button class="btn" data-ctaxgo>Apartar ${a} €</button><button class="btn ghost" data-act="close">Hoy no</button>
    <p class="lbl" style="margin:8px 0 0;text-align:center">Llevas ${f(g.s)} de ${f0(g.t)} en esta hucha</p></div>`);
  const sh=$('#sheet');sh.addEventListener('click',e=>{const q=e.target.closest('[data-ctaxp]');if(q){a=+q.dataset.ctaxp;sh.querySelectorAll('[data-ctaxp]').forEach(x=>x.classList.toggle('on',x===q));sh.querySelector('[data-ctaxgo]').textContent=`Apartar ${a} €`;hap();return}
    if(e.target.closest('[data-ctaxgo]')){const was=g.s>=g.t;g.s=Math.round((g.s+a)*100)/100;state.contrib.push({g:g.id,a,d:today(),tax:1});grant(10,'Impuesto del capricho');
      if(!was&&g.s>=g.t){state.coins+=50;toast(`${ic('trophy','flame')}<span>¡Hucha completada! +50 monedas</span>`,'lv')}
      checkAll();save();close();render();hap('success');snack(`+${a} € a «${g.n}» · llevas ${f(ctaxTotal())} en impuestos del capricho`)}})}
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-ctax]')){ctaxS().on=t.checked?1:0;save();render();hap()}else if(t.matches('[data-ctaxg]')){ctaxS().g=t.value;save()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-ctaxc],[data-ctaxa]');if(!b)return;const c=ctaxS();
  if(b.dataset.ctaxc){const k=b.dataset.ctaxc;if(c.cats[k])delete c.cats[k];else c.cats[k]=1;b.classList.toggle('on',!!c.cats[k]);b.setAttribute('aria-pressed',!!c.cats[k])}
  else{c.a=+b.dataset.ctaxa;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}save();hap()});

/* ---------- Doble o nada ---------- */
const DON={stake:50,win:100,days:7};
const betS=()=>state.bet&&typeof state.bet==='object'?state.bet:null;
const betDays=b=>[...Array(DON.days)].map((_,i)=>addD(b.st,i));
/* la tirita no vale: solo cuentan los días con algo apuntado de verdad */
function betCheck(){const b=betS();if(!b||b.res)return false;const t=today(),A=new Set(state.act),L=betDays(b);
  if(L.some(d=>d<t&&!A.has(d))){b.res='lost';b.at=t;setTimeout(()=>betOver(false),900);return true}
  if(L.every(d=>A.has(d))){b.res='won';b.at=t;state.coins+=DON.win;setTimeout(()=>betOver(true),1300);return true}return false}
function betOver(won){if(document.querySelector('.don-ov'))return;const el=document.createElement('div');el.className='don-ov'+(won?' won':'');el.setAttribute('role','dialog');
  el.innerHTML=`<div class="don-bg"></div>${won?[...Array(22)].map((_,i)=>`<img class="don-c" src="p/coin.webp" alt="" style="--x:${(i*37)%100}vw;--d:${(i%7)*.18}s;--r:${(i*53)%360}deg">`).join(''):''}
  <div class="don-box"><img class="don-n" src="${won?'st/rara_nerito_forzudo.webp':'st/comun_nerito_triste.webp'}" alt="" width="190" height="190">
  <div class="don-k">Doble o nada</div><h2>${won?'¡Doble conseguido!':'Esta vez no ha podido ser'}</h2>
  <p>${won?`7 días seguidos apuntando. Apostaste ${DON.stake} y te llevas <b>${DON.win} monedas</b>.`:`Un día se quedó sin apuntar y las ${DON.stake} monedas se van. Cuando quieras, revancha.`}</p>
  <button class="btn" data-donx>${won?'¡A por otra!':'Vale, revancha otro día'}</button></div>`;
  document.body.append(el);hap(won?'success':'heavy');el.addEventListener('click',e=>{if(e.target.closest('[data-donx]')||e.target.classList.contains('don-bg')){el.classList.add('out');setTimeout(()=>{el.remove();render()},220)}})}
function betCard(){const b=betS(),t=today(),A=new Set(state.act);
  if(b&&!b.res){const L=betDays(b),k=L.indexOf(t)+1,done=L.filter(d=>A.has(d)).length;
    return `<section class="g card don on"><div class="don-h"><span class="don-ic">🎲</span><div><b>Doble o nada · día ${Math.max(1,k)} de ${DON.days}</b><small class="lbl">${done} de ${DON.days} hechos. Si llegas, te llevas ${DON.win} monedas. La tirita no vale.</small></div><span class="don-pot">${ic('coin')}${DON.win}</span></div>
    <div class="don-w">${L.map((d,i)=>`<i class="${A.has(d)?'ok':d===t?'td':d<t?'ko':''}"><b>${A.has(d)?'✓':i+1}</b><small>${'DLMXJVS'[pd(d).getDay()]}</small></i>`).join('')}</div>
    ${A.has(t)?'<p class="don-ok">Hoy ya está. ¡Vuelve mañana!</p>':'<p class="don-warn">Te falta apuntar algo hoy para seguir en la apuesta.</p>'}</section>`}
  const last=b&&b.res&&b.at>=addD(t,-3)?(b.res==='won'?`Tu última apuesta: ganada (+${DON.win}) 🎉`:'Tu última apuesta se perdió. ¿Revancha?'):'';const can=state.coins>=DON.stake;
  return `<section class="g card don"><div class="don-h"><span class="don-ic">🎲</span><div><b>Doble o nada</b><small class="lbl">Apuesta ${DON.stake} monedas a que apuntas algo los próximos ${DON.days} días. Si lo cumples, te llevas ${DON.win}. La tirita no vale durante la apuesta.</small></div></div>
    ${last?`<p class="don-last">${last}</p>`:''}<button class="btn" data-don="ask" ${can?'':'disabled'}>${can?`Apostar ${DON.stake} monedas`:`Te faltan ${DON.stake-state.coins} monedas`}</button></section>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-don]');if(!b)return;hap();
  if(b.dataset.don==='ask')open(`<div class="ctaxp"><div class="don-big">🎲</div><h3>¿Doble o nada?</h3><p>Apuestas <b>${DON.stake} monedas</b>. Si apuntas algo cada día durante ${DON.days} días, empezando hoy, te llevas <b>${DON.win}</b>.</p><p class="lbl">Si fallas un día, las pierdes. La tirita no salva la apuesta.</p><button class="btn" data-don="go">Apostar ${DON.stake} monedas</button><button class="btn ghost" data-act="close">Mejor no</button></div>`);
  else if(b.dataset.don==='go'){if(state.coins<DON.stake||(betS()&&!betS().res))return;state.coins-=DON.stake;state.bet={st:today(),stake:DON.stake};save();close();render();hap('success');snack(`¡Apuesta hecha! ${DON.days} días por delante`)}});

/* ---------- Tu año con Nerito ---------- */
const yearNow=()=>{const t=today(),y=+t.slice(0,4),md=t.slice(5);return md>='12-26'?{y,open:1}:md<='01-31'?{y:y-1,open:1}:md>='12-01'?{y,open:0,left:26-+t.slice(8)}:null};
const VICIO_SKIP=['casa','deudas','super','salud','transporte'];
function yearData(y,demo){const Y=String(y);let tx=state.tx.filter(t=>t.d.slice(0,4)===Y),act=state.act.filter(d=>d.slice(0,4)===Y);
  if(demo){const MI=[1850,1850,1850,1850,2240,1850,1850,1850,1850,1850,1850,2390],MO=[1520,1390,1610,1450,1720,1580,1990,1210,1480,1530,1460,1840];
    const M=MI.map((v,k)=>({i:v,o:MO[k]})),i=MI.reduce((a,b)=>a+b),o=MO.reduce((a,b)=>a+b);
    return{y,demo:1,n:1284,days:268,i,o,bal:i-o,rate:Math.round((i-o)/i*100),M,cats:[['comida',1964],['ocio',1210],['compras',980],['subs',312]],best:47,tax:86,give:1240,
      stk:Object.keys(state.stk).length||14,rare:STK.find(x=>x.r==='l')||STK[0],bm:7}}
  const M=Array.from({length:12},()=>({i:0,o:0})),byC={};let i=0,o=0;
  for(const t of tx){const k=+t.d.slice(5,7)-1;if(t.t==='in'){i+=t.a;M[k].i+=t.a}else{o+=t.a;M[k].o+=t.a;byC[t.c]=(byC[t.c]||0)+t.a}}
  const A=[...new Set(act)].sort();let best=0,run=0,prev='';for(const d of A){run=prev&&addD(prev,1)===d?run+1:1;if(run>best)best=run;prev=d}
  const sv=M.map(x=>x.i-x.o);let bm=-1;sv.forEach((v,k)=>{if((M[k].i||M[k].o)&&(bm<0||v>sv[bm]))bm=k});
  const ro={l:4,e:3,r:2,c:1},own=STK.filter(x=>state.stk[x.id]).sort((a,b)=>ro[b.r]-ro[a.r]);
  const C=(state.contrib||[]).filter(c=>c.d.slice(0,4)===Y);
  return{y,n:tx.length,days:A.length,i,o,bal:i-o,rate:i>0?Math.round((i-o)/i*100):0,M,cats:Object.entries(byC).filter(([k])=>!VICIO_SKIP.includes(k)).sort((a,b)=>b[1]-a[1]),best,
    tax:C.filter(c=>c.tax).reduce((s,c)=>s+c.a,0),give:C.reduce((s,c)=>s+c.a,0),stk:own.length,rare:own[0]||null,bm}}
function yearPersona(w){const r=w.rate;
  if(w.best>=30&&r>=15)return['Nerito Forzudo',`Constancia de gimnasio: ${w.best} días seguidos apuntando. Nadie te para.`,'st/rara_nerito_forzudo.webp'];
  return r>=30?['Rey Nerito','Ahorras como la realeza. Este año mandas tú.','st/legendaria_rey_nerito.webp']:r>=15?['Súper Nerito','Ahorro con capa: ni los caprichos pudieron contigo.','st/rara_super_nerito.webp']
    :r>=5?['Nerito Guay','Disfrutas y ahorras a la vez. Y con estilo.','st/comun_nerito_guay.webp']:r>=0?['Nerito Runner','Llegaste a todo por los pelos, pero llegaste.','st/comun_nerito_runner.webp']:['Nerito Bailongo','Este año tocó bailar. El que viene es tuyo.','st/comun_nerito_bailongo.webp']}
function yearVicio(w){const v=w.cats[0];if(!v)return null;const [k,a]=v,tot=w.cats.reduce((s,x)=>s+x[1],0),pc=Math.round(a/Math.max(1,tot)*100),cafes=Math.round(a/1.6);
  return{k,a,pc,cafes,line:aiVac()?vacCat(k,a):`Se llevó el ${pc} % de tus caprichos. Si te hizo feliz, bien gastado 💛`}}
function yearImg(w){return new Promise(res=>{const P=yearPersona(w),V=yearVicio(w),c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,1080,1920);g.addColorStop(0,'#ffc2d6');g.addColorStop(.45,'#ff5c93');g.addColorStop(1,'#a61e5a');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++){x.beginPath();x.arc((i*233)%1080,(i*397)%1920,30+(i*17)%70,0,7);x.fill()}
  const F='Nunito, Inter, system-ui, sans-serif',T=(s,y,sz,w_,al)=>{x.font=`${w_||800} ${sz}px ${F}`;x.textAlign=al||'center';x.fillText(s,540,y)};
  x.fillStyle='#fff';T('MI AÑO CON NERITO',170,46,800);T(String(w.y),330,170,900);
  const im=new Image();im.onload=()=>{x.save();x.shadowColor='rgba(80,0,40,.35)';x.shadowBlur=60;x.drawImage(im,250,380,580,580);x.restore();fin()};im.onerror=fin;im.src=P[2];
  function fin(){x.fillStyle='#fff';T(P[0],1050,84,900);x.font=`600 40px ${F}`;x.globalAlpha=.92;x.fillText(P[1].length>46?P[1].slice(0,P[1].lastIndexOf(' ',46))+'…':P[1],540,1115);x.globalAlpha=1;
    const B=[[`${Math.max(0,w.rate)} %`,'ahorrado'],[`${w.best}`,'días de racha'],[`${w.days}`,'días apuntando'],[V?cat(V.k).n:'—','mi vicio']];
    B.forEach(([v,l],k)=>{const bx=90+(k%2)*465,by=1200+Math.floor(k/2)*270;x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.roundRect?x.roundRect(bx,by,435,240,44):x.rect(bx,by,435,240);x.fill();
      x.fillStyle='#fff';x.textAlign='center';let sz=96;x.font=`900 ${sz}px ${F}`;while(x.measureText(v).width>390&&sz>40){sz-=6;x.font=`900 ${sz}px ${F}`}x.fillText(v,bx+217,by+128);x.font=`700 36px ${F}`;x.globalAlpha=.85;x.fillText(l,bx+217,by+190);x.globalAlpha=1});
    x.font=`800 38px ${F}`;x.fillText('Nerito · la hucha que te habla',540,1820);c.toBlob(b=>res({b,url:c.toDataURL('image/png')}),'image/png')}})}
async function yearShare(w,btn){btn.disabled=true;try{const {b}=await yearImg(w),file=new File([b],`mi-${w.y}-con-nerito.png`,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({files:[file],title:`Mi ${w.y} con Nerito`}).catch(()=>{});
    else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file.name;document.body.append(a);a.click();a.remove();snack('Imagen guardada en tus descargas')}}
  catch(e){snack('No he podido preparar la imagen')}finally{btn.disabled=false}}
function openYear(y,demo){const w=yearData(y,demo),P=yearPersona(w),V=yearVicio(w),S=[],pos=w.bal>=0,mx=Math.max(1,...w.M.map(m=>Math.abs(m.i-m.o)));
  if(!demo&&!(state.yearSeen||{})[y]){state.yearSeen=Object.assign({},state.yearSeen,{[y]:today()});state.coins+=100;save()}
  S.push({bg:'linear-gradient(160deg,#ff9cbd,#e64980)',h:`<div class="wa-k">Diciembre · ${w.y}</div><h2 class="wa-t">Tu año<br>con Nerito</h2><img class="wa-nero ya-float" src="nerito.webp" alt="" width="190" height="190"><div class="wa-chips"><span><b data-cu="${w.n}" data-n="1">0</b> movimientos</span><span><b data-cu="${w.days}" data-n="1">0</b> días apuntando</span></div>`});
  S.push({bg:pos?'linear-gradient(160deg,#ff5c93,#c2255c)':'linear-gradient(160deg,#ff8787,#c2255c)',h:`<div class="wa-k">${pos?'En '+w.y+' te quedaron':'En '+w.y+' gastaste de más'}</div><div class="wa-big" data-cu="${Math.abs(w.bal)}">0 €</div>
    <div class="wa-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,.25)"/><circle class="wa-arc" cx="60" cy="60" r="50" style="--p:${Math.max(0,Math.min(100,w.rate))}"/></svg><div><b data-cu="${Math.max(0,w.rate)}" data-pc="1">0 %</b><small>ahorrado</small></div></div>
    <div class="wa-two"><div><small>Entró</small><b>${f0(w.i)}</b></div><div><small>Salió</small><b>${f0(w.o)}</b></div></div>`});
  S.push({bg:'linear-gradient(160deg,#f783ac,#9c36b5)',h:`<div class="wa-k">Mes a mes</div><h2 class="wa-t sm">${w.bm>=0?`Tu mejor mes fue <span class="ya-hl">${MES[w.bm]}</span>`:'Tu año, mes a mes'}</h2>
    <div class="ya-bars">${w.M.map((m,k)=>{const v=m.i-m.o;return `<div class="${k===w.bm?'best':''} ${v<0?'neg':''}" style="--h:${(Math.abs(v)/mx*100).toFixed(1)}%;--d:${k*.07}s"><i></i><small>${MES[k][0].toUpperCase()}</small></div>`}).join('')}</div>
    ${w.bm>=0?`<p class="wa-p">En ${MES[w.bm]} te quedaron ${f0(w.M[w.bm].i-w.M[w.bm].o)}. Ese mes lo bordaste.</p>`:''}`});
  if(V)S.push({bg:'linear-gradient(160deg,#ff922b,#e64980)',h:`<div class="wa-k">Tu vicio del año</div><div class="ya-vic"><span class="wa-ci">${catIc(V.k)}</span></div><h2 class="wa-t">${esc(cat(V.k).n)}</h2><div class="wa-big sm" data-cu="${V.a}">0 €</div>
    <p class="wa-p">${V.line}</p><p class="ya-cafe">Eso son unos <b>${V.cafes.toLocaleString('es-ES')} cafés</b> ☕</p>`});
  S.push({bg:'linear-gradient(160deg,#ff6b6b,#d6336c)',h:`<div class="wa-k">Constancia</div><div class="ya-fire">🔥</div><div class="wa-big" data-cu="${w.best}" data-n="1">0</div><h2 class="wa-t sm">días seguidos, tu mejor racha</h2>
    <div class="wa-two"><div><small>Días apuntando</small><b>${w.days}</b></div><div><small>${w.tax?'Impuesto del capricho':'A tus huchas'}</small><b>${f0(w.tax||w.give)}</b></div></div>`});
  if(w.rare)S.push({bg:'linear-gradient(160deg,#da77f2,#e64980)',h:`<div class="wa-k">Tu colección</div><h2 class="wa-t sm">${w.stk} ${w.stk===1?'pegatina':'pegatinas'} en tu álbum</h2><div class="ya-stk"><img src="${w.rare.img}" alt="" width="200" height="200"><span style="background:${RARS[w.rare.r].col}">${RARS[w.rare.r].n}</span></div><p class="wa-p">La más rara: <b>${esc(w.rare.n)}</b>.</p>`});
  S.push({bg:'linear-gradient(160deg,#3b0a2a,#c2255c)',h:`<div class="wa-k">Este año has sido</div><img class="ya-per" src="${P[2]}" alt="" width="230" height="230"><h2 class="wa-t">${P[0]}</h2><p class="wa-p">${P[1]}</p>`});
  S.push({bg:'linear-gradient(160deg,#ffc2d6,#ff5c93)',last:1,h:`<div class="ya-card"><div class="ya-ph"></div></div>
    <button class="wa-btn ya-share" data-yshare>Compartir mi año</button>${!demo&&state.yearSeen&&state.yearSeen[y]===today()?'<p class="wa-coin">+100 monedas por ver tu año</p>':''}${!demo&&nyPropOn()&&y===nyY()-1?`<button class="wa-btn ghost" data-wa="close" data-ny="prop">Elegir mi propósito de ${y+1}</button>`:'<button class="wa-btn ghost" data-wa="close">Cerrar</button>'}`,
    on:st=>{yearImg(w).then(({url})=>{const p=st.querySelector('.ya-ph');if(p)p.outerHTML=`<img src="${url}" alt="Tarjeta de tu año con Nerito">`});const b=st.querySelector('[data-yshare]');b.addEventListener('click',ev=>{ev.stopPropagation();yearShare(w,b)})}});
  storyPlay(S,`Tu ${w.y} con Nerito`)}
function yearCard(){const Y=yearNow();if(!Y||state.sample&&!state.dev)return '';
  if(!Y.open)return `<button class="g card yteaser" ${state.dev?`data-year="${Y.y}"`:'disabled'}><img src="nerito.webp" alt="" width="58" height="58"><span><b>Tu año con Nerito</b><small>Llega el 26 de diciembre · ${Y.left===1?'falta 1 día':`faltan ${Y.left} días`}${state.dev?' · toca para verlo ya (modo desarrollador)':''}</small></span><span class="ygift">🎁</span></button>`;
  const seen=(state.yearSeen||{})[Y.y];return `<button class="g card yteaser open" data-year="${Y.y}"><img src="nerito.webp" alt="" width="58" height="58"><span><b>Tu ${Y.y} con Nerito</b><small>${seen?'Vuelve a verlo y compártelo':'¡Ya está aquí! · +100 monedas al verlo'}</small></span>${ic('right')}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-year]');if(!b)return;hap();const y=+b.dataset.year;openYear(y,!!state.sample)});

/* =====================================================================
   NAVIDAD (solo el 25 de diciembre): regalo sorpresa y reto «Lo que me ha traído Papá Noel»
   Fuera de ese día no se ve nada. El aviso de la mañana está en api/cron.js y nmsg.js.
   ===================================================================== */
const XM={coins:100,reto:50};
const xmOn=()=>today().slice(5)==='12-25';
function xmRec(){if(!state.xm||typeof state.xm!=='object')state.xm={};const y=today().slice(0,4);return state.xm[y]=state.xm[y]||{}}
const xmRM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a-rm');
const XMBOX=`<svg class="xm-box" viewBox="0 0 200 200" aria-hidden="true"><g><rect x="30" y="84" width="140" height="100" rx="12" fill="#1f8a4c"/><rect x="30" y="84" width="140" height="18" fill="#146b3c"/><rect x="86" y="84" width="28" height="100" fill="#ffd60a"/></g>
  <g class="xm-lid"><rect x="20" y="58" width="160" height="34" rx="10" fill="#2fb36a"/><rect x="86" y="58" width="28" height="34" fill="#ffe45c"/><path d="M100 58C84 22 40 16 42 40c1 16 34 20 58 18zM100 58c16-36 60-42 58-18-1 16-34 20-58 18z" fill="#ffd60a" stroke="#d9a300" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="55" r="11" fill="#ffe45c" stroke="#d9a300" stroke-width="4"/></g></svg>`;
function xmCard(){if(!xmOn())return '';const r=xmRec();
  if(!r.g)return `<button class="g card xmcard lit" data-xm="open"><span class="xm-ic">${XMBOX}</span><span><b>Nerito te ha dejado un regalo</b><small>Solo hoy, 25 de diciembre. Toca para abrirlo</small></span>${ic('right')}</button>`;
  if(!r.r&&!state.sample)return `<button class="g card xmcard" data-xm="reto"><img src="st/nav_comun_regalito_de_nerito.webp" alt="" width="56" height="56"><span><b>Lo que me ha traído Papá Noel</b><small>¿Te han regalado dinero? Guarda una parte y gana ${XM.reto} monedas</small></span>${ic('right')}</button>`;
  return ''}
/* se abre solo una vez por visita, cuando no hay otra ventana delante */
let xmSeen=false,xmT=0,xmBusy=false;
const xmBlocked=()=>document.hidden||!!pinMode||document.body.classList.contains('sheet-on')||!!document.querySelector('.onb,.wa,.don-ov,.advwin,.open3,.xmwin');
function xmAuto(){clearTimeout(xmT);if(xmSeen||!xmOn()||!state.onb||xmRec().g)return;
  if(xmBlocked()){xmT=setTimeout(xmAuto,1500);return}
  xmGift(true)}
/* da el premio una sola vez, al abrir */
function xmClaim(){const r=xmRec();if(r.g||!xmOn())return false;r.g=today();state.coins+=XM.coins;const o=shopS().own;o.navidad=1;o.gorro=1;checkAll();save();render();return true}
/* mismo 3D y misma forma de abrir que las bolas de la máquina: tres toques */
function xmGift(auto){if(xmBusy||document.querySelector('.xmwin,.open3'))return;
  if(!xmOn()){snack('El regalo de Navidad era solo para el 25 de diciembre');return}
  if(xmRec().g){snack('Ya has abierto tu regalo de Navidad');return}
  if(xmRM()){xmGift2d();return}
  xmBusy=true;loadThree(()=>{xmBusy=false;
    if(auto===true&&xmBlocked()){xmT=setTimeout(xmAuto,1500);return}
    if(xmRec().g||!xmOn())return;if(!window.THREE||G3.failed){xmGift2d();return}
    xmSeen=true;
    try{openFull({n:'Regalo de Navidad',r:'l',col:'nav'},'#d3142f',true,null,{open:xmClaim,prize:hatMesh,res:xmPrize('h3'),
      head:`<div class="xm3-head"><h2>¡Feliz Navidad${meName()?', '+esc(meName()):''}!</h2><p>Te he dejado algo debajo del árbol.</p></div><button class="xm3-later" data-o3="close">Luego</button>`,
      btns:'<button data-o3="wear">Estrenarlo ahora</button><button data-o3="close">Más tarde</button>'})}
    catch(e){console.error(e);const o=document.querySelector('.open3');if(o)o.remove();xmGift2d()}})}
const HATSVG=`<svg viewBox="300 -100 630 430" aria-hidden="true">${HAT}</svg>`;
const xmPrize=h=>`<${h}>Navidad para tu Nerito</${h}><ul class="xm3-list"><li><i class="xm3-th"></i><span><b>Tema Navidad</b>para toda la app</span></li><li><i>${HATSVG}</i><span><b>Gorro de Papá Noel</b>para Nerito</span></li><li><i>${ic('coin')}</i><span><b>${XM.coins} monedas</b>para lo que quieras</span></li></ul>`;
function xmWear(){state.theme.acc='navidad';state.hat=1;save();tab='home';render();scrollTo(0,0);hap('success');snack('¡Listo! Se cambia en Ajustes')}
/* gorro en 3D: cono doblado, borde y pompón */
function hatMesh(G){const T=THREE,red=new T.MeshStandardMaterial({color:'#d3142f',roughness:.65,side:T.DoubleSide}),wh=new T.MeshStandardMaterial({color:'#ffffff',roughness:.9});red.color.convertSRGBToLinear();
  const bend=(x,y)=>{const k=Math.max(0,(y+.95)/1.9);return[x+1.05*k**2.2,y-.75*k**4]},g=new T.ConeGeometry(.92,1.9,48,30,true),P=g.attributes.position;
  for(let i=0;i<P.count;i++){const[x,y]=bend(P.getX(i),P.getY(i));P.setX(i,x);P.setY(i,y)}g.computeVertexNormals();
  const H=new T.Group();H.add(new T.Mesh(g,red));
  const br=new T.Mesh(new T.TorusGeometry(.9,.25,24,64),wh);br.rotation.x=Math.PI/2;br.position.y=-.92;H.add(br);
  const[tx,ty]=bend(0,.95),pm=new T.Mesh(new T.SphereGeometry(.29,28,20),wh);pm.position.set(tx,ty,0);H.add(pm);H.position.x=-.25;H.rotation.x=.18;G.add(H)}
/* sin 3D o con movimiento reducido */
function xmGift2d(){if(document.querySelector('.xmwin'))return;
  xmSeen=true;
  const el=document.createElement('div');el.className='xmwin';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Regalo de Navidad de Nerito');
  el.innerHTML=`<div class="xm-snow" aria-hidden="true">${[...Array(22)].map((_,i)=>`<i style="--x:${(i*37+5)%100}%;--s:${4+i*5%7}px;--t:${7+i*3%6}s;--d:-${i*1.7%11}s"></i>`).join('')}</div>
  <div class="xm-in"><h2>¡Feliz Navidad${meName()?', '+esc(meName()):''}!</h2><p>Te he dejado algo debajo del árbol.</p><button class="xm-gift" data-xmo aria-label="Abrir el regalo">${XMBOX}</button><p class="xm-tap">Toca el regalo para abrirlo</p><button class="xm-later" data-xmx>Luego</button></div>`;
  document.body.append(el);el.tabIndex=-1;el.focus({preventScroll:true});
  const bye=()=>{el.classList.add('out');setTimeout(()=>el.remove(),240)};
  el.addEventListener('keydown',e=>{if(e.key==='Escape')bye()});
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-xmx]')){bye();return}
    if(e.target.closest('[data-xmw]')){bye();xmWear();return}
    const b=e.target.closest('[data-xmo]');if(!b||b.disabled)return;b.disabled=true;
    if(!xmClaim()){bye();render();return}hap('heavy');
    const show=()=>{hap('success');el.classList.add('open');
      el.querySelector('.xm-in').innerHTML=`<div class="xm-prize">${HATSVG}</div>${xmPrize('h2')}<button class="xm-btn" data-xmw>Estrenarlo ahora</button><button class="xm-later" data-xmx>Más tarde</button>`;
      el.focus({preventScroll:true})};
    if(xmRM())show();else{b.classList.add('go');setTimeout(show,900)}})}
function xmReto(){if(!xmOn()){snack('Este reto era solo para el 25 de diciembre');return}
  if(xmRec().r){snack('Ya has hecho el reto de Navidad');return}
  const G=state.goals.filter(g=>g.s<g.t);let pc=25;
  open(`<form id="xmf"><div class="ctaxp"><img src="st/nav_comun_regalito_de_nerito.webp" alt="" width="104" height="104"><h3>Lo que me ha traído Papá Noel</h3><p>Apunta el dinero que te han regalado, guarda una parte en una hucha y gana <b>${XM.reto} monedas</b>.</p></div>
  <label class="flbl" for="xm-a">¿Cuánto te han regalado?</label><div class="amt"><input id="xm-a" inputmode="decimal" autocomplete="off" placeholder="0,00"><span>€</span></div>
  ${acChips(acDef())}
  <span class="flbl" id="xm-pl">¿Cuánto guardas?</span><div class="quick xm-pc" role="group" aria-labelledby="xm-pl">${[10,25,50,100].map(v=>`<button type="button" data-xmp="${v}" aria-pressed="${v===pc}" class="${v===pc?'on':''}">${v===100?'Todo':v+' %'}</button>`).join('')}</div>
  ${G.length?`<label class="flbl" for="xm-g">¿En qué hucha?</label><select class="field" id="xm-g">${G.map(g=>`<option value="${esc(g.id)}">${esc(g.n)} · faltan ${f0(g.t-g.s)}</option>`).join('')}</select>`
  :`<label class="flbl" for="xm-n">Aún no tienes huchas abiertas. ¿Para qué quieres ahorrar?</label><input class="field" id="xm-n" maxlength="40" placeholder="Por ejemplo, Viaje a Lisboa"><input class="field" id="xm-t" inputmode="decimal" placeholder="Objetivo en €" aria-label="Objetivo de la hucha en euros">`}
  <p class="note" id="err" role="alert" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit" id="xm-go">Guardar mi parte</button><button class="btn ghost" type="button" data-act="close">Ahora no</button></form>`);
  const fm=$('#xmf'),part=()=>r2(numIn($('#xm-a').value||'0')*pc/100),upd=()=>{const p=part();$('#xm-go').textContent=p>0?`Guardar ${f(p)} en la hucha`:'Guardar mi parte'};
  $('#xm-a').addEventListener('input',upd);
  fm.addEventListener('click',e=>{const b=e.target.closest('[data-xmp]');if(!b)return;pc=+b.dataset.xmp;fm.querySelectorAll('[data-xmp]').forEach(z=>{z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});hap();upd()});
  fm.addEventListener('submit',e=>{e.preventDefault();const er=t=>{$('#err').textContent=t},a=numIn($('#xm-a').value),p=part(),r=xmRec();
    if(r.r)return;if(!xmOn()){er('Este reto era solo para el 25 de diciembre.');return}
    if(!(a>0)||!(p>0)){er('Escribe cuánto te han regalado.');return}
    let g;if(G.length)g=state.goals.find(z=>z.id===$('#xm-g').value);
    else{const n=$('#xm-n').value.trim(),t=numIn($('#xm-t').value);if(!n||!(t>0)){er('Ponle nombre a la hucha y un objetivo mayor que cero.');return}g={id:nid(),n,t,s:0};state.goals.push(g)}
    if(!g)return;const k=today(),was=g.s>=g.t;r.r=k;
    const ac=new FormData(fm).get('ac')||acDef();state.lastAc=ac;
    state.tx.push({id:nid(),ts:Date.now(),t:'in',a,c:'regalo',n:'Regalo de Papá Noel',d:k,ac});g.s=r2(g.s+p);state.contrib.push({g:g.id,a:p,d:k});
    logToday();state.xpDay[k]=(state.xpDay[k]||0)+1;if(state.xpDay[k]<=10)grant(10,'Ingreso anotado');grant(15,'Aportación a '+g.n);state.coins+=XM.reto;
    toast(`${ic('coin','flame')}<span>¡Reto de Navidad! +${XM.reto} monedas</span>`,'lv');
    if(!was&&g.s>=g.t){state.coins+=50;toast(`${ic('trophy','flame')}<span>¡Hucha completada! +50 monedas</span>`,'lv')}
    petReact={t:'in',a,at:Date.now()};checkAll();if(!state.sample)betCheck();save();close();tab='home';render();scrollTo(0,0);hap('success');snack(`${f(p)} guardados en «${esc(g.n)}»`)})}
document.addEventListener('change',e=>{if(!e.target.matches('[data-hat]'))return;const v=e.target.dataset.hat;state.hat=e.target.checked?(v==='fiesta'?v:1):0;document.querySelectorAll('[data-hat]').forEach(z=>{if(z!==e.target)z.checked=false});save();hap()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-xm]');if(!b)return;hap();if(b.dataset.xm==='open')xmGift();else xmReto()});
document.addEventListener('visibilitychange',()=>{if(document.hidden||!xmOn())return;if(tab==='home'&&!document.body.classList.contains('sheet-on'))render();xmT=setTimeout(xmAuto,900)});

/* =====================================================================
   AÑO NUEVO: uvas de Nerito, propósito del año y reto de enero (hora del móvil)
   31 dic              adelanto en Inicio con la cuenta atrás
   1 ene, 00:15-23:59  las uvas, a tu ritmo: tema Nochevieja, gorro de fiesta y monedas
   1-31 ene            propósito del año (crea la hucha) y reto de enero (guardar algo cada semana)
   31 ene-7 feb        recoger el premio del reto
   El aviso de la mañana del día 1 está en api/cron.js y nmsg.js.
   ===================================================================== */
const NY={coins:100,wk:[[1,7],[8,14],[15,21],[22,31]],each:25,all:100};
const nyY=()=>{const d=new Date();return d.getFullYear()+(d.getMonth()===11?1:0)};
const nyStart=()=>new Date(nyY(),0,1,0,15).getTime();
const nyTease=()=>['12-31','01-01'].includes(today().slice(5))&&Date.now()<nyStart();
const nyOn=()=>today().slice(5)==='01-01'&&Date.now()>=nyStart();
const nyJan=()=>today().slice(5,7)==='01'&&Date.now()>=nyStart();
function nyRec(){if(!state.ny||typeof state.ny!=='object')state.ny={};const y=nyY();return state.ny[y]=state.ny[y]||{}}
const nyPropOn=()=>nyJan()&&!state.sample&&!nyRec().p;
function nySnap(){const r=(state.ny||{})[nyY()]||{},g=r.p&&state.goals.find(z=>z.id===r.p);return{y:nyY(),g:r.g?1:0,p:g&&g.s<g.t?g.n:''}}
/* meses que quedan, contando el actual: de enero a diciembre son 12 */
const nyMonths=dl=>{const a=pd(today()),b=pd(dl);return Math.max(1,(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth()+1)};
const NYBUNCH=[[52,58],[84,52],[116,52],[148,58],[66,86],[100,82],[134,86],[82,114],[118,114],[100,142],[74,136],[126,136]];
const nyGrapes=(n=0)=>`<svg viewBox="0 0 200 176" aria-hidden="true"><path d="M100 40C98 24 104 14 114 6" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M104 30c-18-24-46-22-58-8 14 18 40 22 58 8z" fill="#4f9a2b"/>${NYBUNCH.map(([x,y],i)=>i<n?'':`<g><circle cx="${x}" cy="${y}" r="18" fill="#a9d64a" stroke="#6f9f22" stroke-width="2.5"/><ellipse cx="${x-6}" cy="${y-7}" rx="5" ry="4" fill="#fff" opacity=".8"/></g>`).join('')}</svg>`;
const nyLeft=()=>{const m=Math.max(1,Math.ceil((nyStart()-Date.now())/6e4)),h=Math.floor(m/60);return h?`${h} h${m%60?` ${m%60} min`:''}`:`${m} min`};

/* ---------- Inicio ---------- */
function nyCard(){const y=nyY(),r=nyRec();
  if(nyTease())return `<button class="g card nycard" data-ny="wait"><span class="ny-ic">${nyGrapes()}</span><span><b>Las uvas de Nerito</b><small>Se abren a las 00:15, después de las campanadas. Faltan <span id="ny-left">${nyLeft()}</span></small></span></button>`;
  if(nyOn()&&!r.g)return `<button class="g card nycard lit" data-ny="uvas"><span class="ny-ic">${nyGrapes(r.n||0)}</span><span><b>${r.n?`Te quedan ${12-r.n} ${r.n===11?'uva':'uvas'}`:'Las uvas de Nerito'}</b><small>A tu ritmo y solo hoy, 1 de enero. Al terminar hay premio</small></span>${ic('right')}</button>`;
  if(state.sample)return '';
  if(nyClaimOn())return `<button class="g card nycard lit" data-ny="reto"><span class="ny-ic nyem">🏆</span><span><b>Tu premio del reto de enero</b><small>${nyDone()} de 4 semanas guardando. Tienes ${nyPrize()} monedas por recoger</small></span>${ic('right')}</button>`;
  if(nyPropOn()&&+today().slice(8)<=7)return `<button class="g card nycard" data-ny="prop"><span class="ny-ic nyem">🎯</span><span><b>Mi propósito de ${y}</b><small>Elige una meta y te digo cuánto apartar al mes</small></span>${ic('right')}</button>`;
  return ''}
function nyRows(){const L=[];if(state.sample||!nyJan())return L;const d=+today().slice(8),k=nyWk();
  if(nyPropOn()&&d>7)L.push(`<button class="srow" data-ny="prop"><span class="ci" style="background:#7b3fc4">${ic('target')}</span><span><b>Mi propósito de ${nyY()}</b><small>Elige una meta y te digo cuánto apartar</small></span>${ic('right')}</button>`);
  if(!nyRec().c&&!nyWeeks()[k])L.push(`<button class="srow" data-ny="reto"><span class="ci" style="background:#549c2c">${ic('pig')}</span><span><b>Reto de enero · semana ${k+1} de 4</b><small>Guarda algo antes del ${NY.wk[k][1]} de enero</small></span>${ic('right')}</button>`);
  return L}

/* ---------- las uvas ---------- */
const NYW=y=>['Por un enero sin cuesta.','Por los cafés que sí merecen la pena.','Por darte de baja de lo que no usas.','Por un colchón para los sustos.','Por los viajes con la hucha llena.','Por comprar en rebajas solo lo que querías.','Por llegar a fin de mes con margen.','Por las cenas en casa que saben a gloria.','Por una racha que no se apague.','Por los caprichos sin culpa.','Por mirar el banco sin taparte los ojos.',`Por ti. ¡Y por un gran ${y}!`];
let nySeen=false,nyT=0,nyBusy=false;
function nyAuto(){clearTimeout(nyT);if(nySeen||!nyOn()||!state.onb||nyRec().g)return;
  if(xmBlocked()){nyT=setTimeout(nyAuto,1500);return}
  nyUvas(true)}
/* desde el aviso: las uvas si aún se pueden tomar; si no, el propósito; si no, el reto */
function nyGo(){if(!state.onb||!nyJan())return;if(xmBlocked()){setTimeout(nyGo,1000);return}
  if(nyOn()&&!nyRec().g)nyUvas();else if(state.sample)return;else if(nyPropOn())nyProp();else nyReto()}
/* suma una uva; con la última da el premio (una sola vez) */
function nyEat(){const r=nyRec();r.n=Math.min(12,(r.n||0)+1);if(r.n===12&&!r.g){r.g=today();state.coins+=NY.coins;const o=shopS().own;o.nochevieja=1;o.fiesta=1;checkAll()}save();return r.n}
function nyWear(){state.theme.acc='nochevieja';state.hat='fiesta';save();tab='home';render();scrollTo(0,0);hap('success');if(nyPropOn())setTimeout(nyProp,450);else snack('¡Listo! Se cambia en Ajustes')}
const NYHATSVG=`<svg viewBox="380 -190 420 470" aria-hidden="true">${HATNY}</svg>`;
const nyPrizeH=h=>`<${h}>¡Feliz ${nyY()}${meName()?', '+esc(meName()):''}!</${h}><ul class="xm3-list"><li><i class="xm3-th ny-th"></i><span><b>Tema Nochevieja</b>para toda la app</span></li><li><i>${NYHATSVG}</i><span><b>Gorro de fiesta</b>para Nerito</span></li><li><i>${ic('coin')}</i><span><b>${NY.coins} monedas</b>para lo que quieras</span></li></ul>`;
const nyWearTxt=()=>nyPropOn()?'Estrenarlo y elegir mi propósito':'Estrenarlo ahora';
function nyUvas(auto){if(nyBusy||document.querySelector('.xmwin,.open3'))return;
  if(!nyOn()){snack(nyTease()?'Las uvas se abren a las 00:15':'Las uvas eran solo para el 1 de enero');return}
  if(nyRec().g){snack('Ya has tomado las uvas');return}
  if(xmRM()){nyUvas2d();return}
  nyBusy=true;loadThree(()=>{nyBusy=false;
    if(auto===true&&xmBlocked()){nyT=setTimeout(nyAuto,1500);return}
    if(nyRec().g||!nyOn())return;if(!window.THREE||G3.failed){nyUvas2d();return}
    nySeen=true;
    try{nyUvas3d()}catch(e){console.error(e);const o=document.querySelector('.open3');if(o)o.remove();nyUvas2d()}})}
/* gorro de fiesta en 3D: cono a rayas, ribete y pompón */
function nyHatMesh(G){const T=THREE,c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#7b3fc4';g.fillRect(0,0,512,512);
  g.lineWidth=44;['#c5ec6b','#ffd76a'].forEach((k,j)=>{g.strokeStyle=k;for(let i=-3;i<7;i++){g.beginPath();g.moveTo(i*170.67+j*85,512);g.lineTo(i*170.67+j*85+341.33,0);g.stroke()}});
  const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.wrapS=T.RepeatWrapping;
  const H=new T.Group(),gold=new T.MeshStandardMaterial({color:'#ffc933',roughness:.3,metalness:.1});gold.color.convertSRGBToLinear();
  H.add(new T.Mesh(new T.ConeGeometry(.85,2,56,1,true),new T.MeshStandardMaterial({map:tx,roughness:.3,side:T.DoubleSide})));
  const br=new T.Mesh(new T.TorusGeometry(.85,.12,20,64),gold);br.rotation.x=Math.PI/2;br.position.y=-1;H.add(br);
  const pm=new T.Group();pm.position.y=1;for(let i=0;i<26;i++){const y=1-2*(i+.5)/26,q=Math.sqrt(1-y*y),a=i*2.39996,m=new T.Mesh(new T.ConeGeometry(.07,.42,8),gold);m.position.set(Math.cos(a)*q*.2,y*.2,Math.sin(a)*q*.2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),m.position.clone().normalize());pm.add(m)}H.add(pm);
  H.rotation.z=-.2;H.rotation.x=.15;G.add(H)}
/* fuegos artificiales: unas pocas nubes de puntos que se reciclan */
function nyFireworks(sc){const T=THREE,N=80,C=['#ffd76a','#ff6fa8','#8fe3ff','#c5ec6b','#ffffff','#ff9f5a'],B=[];
  for(let i=0;i<7;i++){const g=new T.BufferGeometry(),p=new Float32Array(N*3);g.setAttribute('position',new T.BufferAttribute(p,3));
    const m=new T.PointsMaterial({size:.2,map:dotTex(),color:C[i%6],transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}),o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=-2;sc.add(o);B.push({o,p,v:[],t:-1,at:.05+i*.42})}
  return(t,w)=>{for(const b of B){
    if(b.t<0){if(t<b.at)continue;b.t=0;b.x=(Math.random()-.5)*w*.9;b.y=.6+Math.random()*2.4;b.o.material.color.set(C[Math.floor(Math.random()*6)]);b.v=[];
      for(let k=0;k<N;k++){const y=1-2*(k+.5)/N,q=Math.sqrt(1-y*y),a=k*2.39996,s=1.5+Math.random()*.5;b.v.push(Math.cos(a)*q*s,y*s,Math.sin(a)*q*s)}b.t0=t}
    const e=t-b.t0,d=(1-Math.exp(-2.2*e))/2.2*1.7;for(let k=0;k<N;k++){b.p[k*3]=b.x+b.v[k*3]*d;b.p[k*3+1]=b.y+b.v[k*3+1]*d-.28*e*e;b.p[k*3+2]=-2+b.v[k*3+2]*d}
    b.o.geometry.attributes.position.needsUpdate=true;b.o.material.opacity=Math.max(0,1-e/1.9);b.o.material.size=.36*(1-e/2.6);
    if(e>1.9){b.t=-1;b.at=t+.2+Math.random()*.9}}}}
function nyUvas3d(){const T=THREE,W12=NYW(nyY());let eaten=nyRec().n||0;
  const ov=document.createElement('div');ov.className='open3 o3-ny';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Las uvas de Nerito');ov.tabIndex=0;
  ov.innerHTML=`<div class="ny-ner"></div><div class="o3c"></div><div class="xm3-head"><h2>Las uvas de Nerito</h2><p id="ny-cnt"></p></div>
  <div class="ny-say" aria-live="polite"></div><button class="xm3-later" data-nyx="close">Luego</button>
  <div class="o3res">${nyPrizeH('h3')}<div class="o3b"><button data-nyx="wear">${nyWearTxt()}</button><button data-nyx="close">Más tarde</button></div></div>`;
  document.body.append(ov);ov.focus({preventScroll:true});
  if(!R3.r){R3.r=new T.WebGLRenderer({antialias:true,alpha:true});R3.r.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.r.outputEncoding=T.sRGBEncoding}
  const r=R3.r;ov.querySelector('.o3c').append(r.domElement);const ner=ov.querySelector('.ny-ner'),I=NeritoRig.mount(ner,'happy'),say=ov.querySelector('.ny-say'),cnt=ov.querySelector('#ny-cnt');
  const txt=()=>{cnt.textContent=eaten?`${eaten} de 12`:'Tócalas a tu ritmo. Sin prisa y sin atragantarse.'};txt();
  say.textContent=eaten?'¿Seguimos por donde íbamos?':'Yo abro la boca. Tú tocas las uvas.';
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,60);cam.position.set(0,0,8);
  /* hueco libre en pantalla (px) -> centro y escala en la escena, para que nada se pise en móviles bajitos */
  const hud=ov.querySelector('.xm3-head'),res=ov.querySelector('.o3res'),bz={y:.75,s:.92},pz={y:1.5,s:.95};
  const fit=()=>{const W=innerWidth,H=innerHeight;r.setSize(W,H,false);cam.aspect=W/H;cam.position.z=W<H?Math.max(8,8*(H/W)*.62):8;cam.updateProjectionMatrix();
    const u=2*Math.tan(19*Math.PI/180)*cam.position.z/H,put=(o,a,b,h,mid,mx)=>{const free=Math.max(90,b-a);o.s=Math.min(mx,free*u/h,W*u/3.1);o.y=(H/2-(a+b)/2)*u-mid*o.s};
    put(bz,hud.offsetTop+hud.offsetHeight+6,say.offsetTop-10,4,.3,.95);put(pz,16,H-res.offsetHeight-10,2.9,.1,1)};fit();addEventListener('resize',fit);
  sc.add(new T.HemisphereLight(0xffffff,0x8a6fb0,.85));const dl=new T.DirectionalLight(0xffffff,.95);dl.position.set(-2,4,5);sc.add(dl);const rl=new T.PointLight(0xe6ff9a,.7,20);rl.position.set(3,-2,3);sc.add(rl);
  const lin=c=>new T.Color(c).convertSRGBToLinear(),bun=new T.Group();bun.scale.setScalar(.001);sc.add(bun);
  /* 12 uvas en racimo, de arriba abajo; las de delante se comen primero con el teclado */
  const POS=[[-1.02,.95,.05],[-.36,1.05,.42],[.36,1.05,.42],[1.02,.95,.05],[0,.95,-.45],[-.7,.3,.3],[0,.34,.68],[.7,.3,.3],[-.36,-.36,.42],[.36,-.36,.42],[0,-.42,-.25],[0,-1.02,.25]];
  const geo=new T.SphereGeometry(.44,40,28),gs=[],glG=new T.SphereGeometry(.09,14,10),glM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75});
  POS.forEach(([x,y,z],i)=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:lin(['#a6d63f','#b7df55','#98cb36'][i%3]),roughness:.16,metalness:.02,emissive:lin('#4d7a12'),emissiveIntensity:.35}));
    const gl=new T.Mesh(glG,glM);gl.position.set(-.17,.2,.35);gl.scale.set(1.3,.8,.35);m.add(gl);m.position.set(x,y,z);m.scale.y=1.08;m.userData={i,ph:i*1.7,b:m.position.clone()};bun.add(m);gs.push(m)});
  {const br=new T.MeshStandardMaterial({color:lin('#8a5a2b'),roughness:.7}),st=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(0,.9,0),new T.Vector3(.02,1.6,0),new T.Vector3(.22,2.05,0)]),20,.075,10),br);bun.add(st);
    const S=new T.Shape();S.moveTo(0,0);S.bezierCurveTo(.25,.5,.75,.55,1.15,.15);S.bezierCurveTo(.8,-.3,.35,-.35,0,0);
    const lf=new T.Mesh(new T.ExtrudeGeometry(S,{depth:.05,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:4,curveSegments:16}),new T.MeshStandardMaterial({color:lin('#4f9a2b'),roughness:.4}));lf.position.set(.05,1.5,.1);lf.rotation.set(.1,-.35,.25);bun.add(lf);const l2=lf.clone();l2.position.set(-.02,1.5,.05);l2.rotation.set(.1,Math.PI+.35,-.2);l2.scale.setScalar(.8);bun.add(l2)}
  /* si volvió a medias, faltan las que ya se comió */
  for(let k=0;k<eaten;k++)gs[11-k].visible=false;
  const left=()=>gs.filter(m=>m.visible&&!m.userData.f);
  const prize=new T.Group();nyHatMesh(prize);prize.visible=false;sc.add(prize);let fw=null,openT=0,closed=false,drag=0,rot=0,px=null,x0=0,y0=0;
  const st=performance.now();let last=st;const now=()=>(performance.now()-st)/1000;
  /* boca de Nerito, en coordenadas de la escena (plano z=2) */
  const mouth=()=>{const b=ner.getBoundingClientRect(),v=new T.Vector3((b.left+b.width*.475)/innerWidth*2-1,-((b.top+b.height*.6)/innerHeight*2-1),.5).unproject(cam).sub(cam.position);return cam.position.clone().add(v.multiplyScalar((2-cam.position.z)/v.z))};
  const eat=m=>{if(openT||!m||eaten>=12||now()<.5)return;const u=m.userData;u.f=now();m.updateMatrixWorld();m.getWorldPosition(u.a=new T.Vector3());sc.attach(m);u.s=m.scale.x;u.to=mouth();u.k=eaten;eaten=nyEat();txt();hap();
    setTimeout(()=>{if(closed)return;NeritoRig.tap(I);say.textContent=W12[u.k];say.classList.remove('pop');void say.offsetWidth;say.classList.add('pop')},520);
    if(eaten===12)setTimeout(()=>{if(closed)return;openT=now();fw=nyFireworks(sc);prize.visible=true;bun.visible=false;ov.classList.add('opened');hap('success');try{navigator.vibrate&&navigator.vibrate([30,40,80])}catch(e){}},1900)};
  const ray=new T.Raycaster(),pick=(x,y)=>{const L=left();ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam);const h=ray.intersectObjects(L)[0];if(h)return h.object;
    let b=null,bd=52;for(const m of L){const p=m.getWorldPosition(new T.Vector3()).project(cam),d=Math.hypot((p.x+1)/2*innerWidth-x,(1-p.y)/2*innerHeight-y);if(d<bd){bd=d;b=m}}return b};
  ov.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;px=x0=e.clientX;y0=e.clientY});
  ov.addEventListener('pointermove',e=>{if(px===null)return;drag+=(e.clientX-px)*.012;px=e.clientX});
  ov.addEventListener('pointerup',e=>{if(px===null)return;px=null;if(!openT&&Math.hypot(e.clientX-x0,e.clientY-y0)<12)eat(pick(e.clientX,e.clientY))});
  ov.addEventListener('pointercancel',()=>{px=null});
  const done=()=>{if(closed)return;closed=true;removeEventListener('resize',fit);ov.remove();render()};
  ov.addEventListener('keydown',e=>{if(e.target.closest('button'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();eat(left().pop())}else if(e.key==='Escape')done()});
  ov.addEventListener('click',e=>{const b=e.target.closest('[data-nyx]');if(!b)return;hap();done();if(b.dataset.nyx==='wear')nyWear()});
  const loop=t=>{if(closed||!document.body.contains(r.domElement))return;const e=now(),dt=Math.min((t-last)/1000,.05);last=t;
    const k=Math.min(e/.6,1),c1=1.70158;bun.scale.setScalar(Math.max(.001,1+(c1+1)*(k-1)**3+c1*(k-1)**2)*bz.s);bun.position.y=bz.y;
    drag*=.9;rot=(rot+drag*.12)*(px===null?.97:1);bun.rotation.y=rot+Math.sin(e*.8)*.16;bun.rotation.z=Math.sin(e*1.1)*.03;
    for(const m of gs){const u=m.userData;if(!m.visible)continue;if(!u.f){m.position.y=u.b.y+Math.sin(e*2+u.ph)*.012;continue}
      const q=(e-u.f)/.6;if(q>=1){m.visible=false;continue}
      if(q<.2){m.scale.setScalar(u.s*(1+q))}else{const w=(q-.2)/.8,z=w*w;m.position.lerpVectors(u.a,u.to,z);m.position.y+=Math.sin(w*Math.PI)*.35;m.position.z+=Math.sin(w*Math.PI)*.8;m.scale.setScalar(u.s*(1.2-.75*w));m.rotation.z+=dt*7}}
    if(openT){const oe=e-openT,s=Math.min(oe/.8,1);prize.scale.setScalar(Math.max(.001,1+(c1+1)*(s-1)**3+c1*(s-1)**2)*pz.s);prize.rotation.y=oe*1.1+rot;prize.position.y=pz.y+Math.sin(e*2)*.07;const H=2*Math.tan(19*Math.PI/180)*cam.position.z;fw(oe,H*cam.aspect)}
    r.render(sc,cam);requestAnimationFrame(loop)};
  requestAnimationFrame(loop)}
/* sin 3D o con movimiento reducido: las mismas 12 uvas, en plano */
function nyUvas2d(){if(document.querySelector('.xmwin'))return;nySeen=true;const W12=NYW(nyY()),n0=nyRec().n||0;
  const el=document.createElement('div');el.className='xmwin nywin';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Las uvas de Nerito');
  el.innerHTML=`<div class="xm-in"><h2>Las uvas de Nerito</h2><p id="ny-cnt">${n0?`${n0} de 12`:'Tócalas a tu ritmo. Sin prisa y sin atragantarse.'}</p>
  <div class="ny-b">${[...Array(12)].map((_,i)=>`<button data-uva aria-label="Uva" ${i>=12-n0?'disabled':''}></button>`).join('')}</div>
  <img src="nerito.webp" alt="" width="120" height="120"><p class="ny-say2" aria-live="polite">Yo abro la boca. Tú tocas las uvas.</p><button class="xm-later" data-nyx="close">Luego</button></div>`;
  document.body.append(el);el.tabIndex=-1;el.focus({preventScroll:true});
  const bye=()=>{el.classList.add('out');setTimeout(()=>{el.remove();render()},240)};
  el.addEventListener('keydown',e=>{if(e.key==='Escape')bye()});
  el.addEventListener('click',e=>{const x=e.target.closest('[data-nyx]');if(x){hap();if(x.dataset.nyx==='wear'){el.remove();nyWear()}else bye();return}
    const b=e.target.closest('[data-uva]');if(!b||b.disabled||(nyRec().n||0)>=12)return;b.disabled=true;hap();const n=nyEat();
    el.querySelector('#ny-cnt').textContent=`${n} de 12`;el.querySelector('.ny-say2').textContent=W12[n-1];
    const nx=el.querySelector('[data-uva]:not(:disabled)');if(nx)nx.focus({preventScroll:true});
    if(n===12)setTimeout(()=>{hap('success');el.querySelector('.xm-in').innerHTML=`<div class="xm-prize">${NYHATSVG}</div>${nyPrizeH('h2')}<button class="xm-btn" data-nyx="wear">${nyWearTxt()}</button><button class="xm-later" data-nyx="close">Más tarde</button>`;el.focus({preventScroll:true})},1500)})}

/* ---------- mi propósito ---------- */
function nyProp(){if(!nyPropOn()){snack(nyRec().p?'Tu propósito ya está en Planes':'El propósito se elige en enero');return}
  const y=nyY(),K=[['Ahorrar',`Mi ahorro de ${y}`,600],['Un viaje','Mi viaje',900],['Un colchón','Colchón para imprevistos',1000],['Otra cosa','',0]],w=yearData(y-1),sv=avgSave();
  let k=0,dl=`${y}-12-31`;
  open(`<form id="nyf"><div class="ctaxp"><img src="st/rara_super_nerito.webp" alt="" width="104" height="104"><h3>Mi propósito de ${y}</h3><p>${w.n>=10&&w.bal>0?`En ${y-1} te quedaron <b>${f0(w.bal)}</b>. ¿A por qué vamos este año?`:'Elige una meta. Yo te hago la hucha y las cuentas.'}</p></div>
  <div class="quick ny-k" role="group" aria-label="Tipo de propósito">${K.map((x,i)=>`<button type="button" data-nyk="${i}" aria-pressed="${!i}" class="${i?'':'on'}">${x[0]}</button>`).join('')}</div>
  <label class="flbl" for="ny-n">Nombre de la hucha</label><input class="field" id="ny-n" maxlength="40" value="${K[0][1]}" placeholder="Por ejemplo, Bici nueva">
  <label class="flbl" for="ny-a">¿Cuánto quieres juntar?</label><div class="amt" style="margin-top:0"><input id="ny-a" inputmode="decimal" autocomplete="off" value="600" placeholder="0"><span>€</span></div>
  <span class="flbl">¿Para cuándo?</span><div class="seg" style="margin-bottom:12px">${[['06-30','Junio'],['09-30','Septiembre'],['12-31','Diciembre']].map(([d,l])=>`<label><input type="radio" name="dl" value="${y}-${d}" ${d==='12-31'?'checked':''}><span>${l}</span></label>`).join('')}</div>
  <div class="ny-calc" id="ny-c" aria-live="polite"></div>
  <p class="note" id="err" role="alert" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">Crear mi hucha</button><button class="btn ghost" type="button" data-act="close">Ahora no</button></form>`);
  const fm=$('#nyf'),upd=()=>{const a=numIn($('#ny-a').value||'0'),c=$('#ny-c');if(!(a>0)){c.innerHTML='<b>Pon una cantidad</b><span>y te digo cuánto apartar al mes.</span>';return}
    const m=Math.ceil(a/nyMonths(dl)),wk=Math.ceil(a/Math.max(1,(pd(dl)-pd(today()))/864e5/7));
    c.innerHTML=`<b>${f0(m)} al mes</b><span>o unos ${f0(wk)} a la semana. ${sv>0?(m<=sv?`Sueles ahorrar ${f0(sv)} al mes: te da de sobra.`:`Sueles ahorrar ${f0(sv)} al mes, así que toca apretar o dar más plazo.`):'Poco a poco se llena.'}</span>`};upd();
  $('#ny-a').addEventListener('input',upd);
  fm.addEventListener('change',e=>{if(e.target.name==='dl'){dl=e.target.value;hap();upd()}});
  fm.addEventListener('click',e=>{const b=e.target.closest('[data-nyk]');if(!b)return;k=+b.dataset.nyk;fm.querySelectorAll('[data-nyk]').forEach(z=>{z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});
    $('#ny-n').value=K[k][1];$('#ny-a').value=K[k][2]||'';hap();upd();if(!K[k][1])$('#ny-n').focus()});
  fm.addEventListener('submit',e=>{e.preventDefault();const n=$('#ny-n').value.trim(),t=numIn($('#ny-a').value||'0'),r=nyRec();if(r.p)return;
    if(!n||!(t>0)){$('#err').textContent='Ponle nombre a la hucha y una cantidad mayor que cero.';return}
    const g={id:nid(),n,t,s:0,dl,ny:y},m=Math.ceil(t/nyMonths(dl));state.goals.push(g);r.p=g.id;checkAll();save();render();hap('success');
    open(`<div class="ctaxp"><img src="st/comun_nerito_bailongo.webp" alt="" width="132" height="132"><h3>¡Propósito en marcha!</h3><p>«${esc(n)}» ya está en Planes. Aparta <b>${f0(m)} al mes</b> y llegas a ${f0(t)} en ${MES[+dl.slice(5,7)-1]}.</p>
    <p class="lbl">${nyWeeks()[nyWk()]?'Esta semana del reto de enero ya la tienes.':`Con la primera aportación empiezas el <b>reto de enero</b>: guarda algo cada semana y gana hasta ${NY.each*4+NY.all} monedas.`}</p>
    <button class="btn" data-give="${g.id}">Hacer la primera aportación</button><button class="btn ghost" data-act="close">Luego</button></div>`)})}

/* ---------- reto de enero: guardar algo en cualquier hucha cada semana ---------- */
const nyWk=()=>{const d=today().slice(5,7)==='01'?+today().slice(8):31;return NY.wk.findIndex(([a,b])=>d>=a&&d<=b)};
const nyWeeks=()=>NY.wk.map(([a,b])=>(state.contrib||[]).filter(c=>c.a>0&&c.d>=`${nyY()}-01-${pad(a)}`&&c.d<=`${nyY()}-01-${pad(b)}`).reduce((s,c)=>s+c.a,0));
const nyDone=()=>nyWeeks().filter(v=>v>0).length;
const nyPrize=()=>{const n=nyDone();return n*NY.each+(n===4?NY.all:0)};
const nyClaimOn=()=>{const m=today().slice(5);return (m==='01-31'||m>='02-01'&&m<='02-07')&&!state.sample&&!nyRec().c&&nyDone()>0};
const nyRetoOn=()=>!state.sample&&!nyRec().c&&(nyJan()||nyClaimOn());
function nyRetoBody(){const W=nyWeeks(),k=nyWk(),jan=nyJan();
  return `<div class="ny-w">${W.map((v,i)=>`<div class="${v>0?'ok':jan&&i===k?'td':i<k||!jan?'ko':''}"><i>${v>0?'✓':i+1}</i><b>${v>0?f0(v):jan&&i===k?'Ahora':i<k||!jan?'Nada':'—'}</b><small>${NY.wk[i][0]}-${NY.wk[i][1]} ene</small></div>`).join('')}</div>
  <p class="note" style="margin:10px 0 0">Guarda lo que quieras en cualquier hucha una vez por semana. Cada semana son ${NY.each} monedas, y si haces las cuatro, ${NY.all} más. El premio se recoge del 31 de enero al 7 de febrero.</p>`}
function nyRetoBtns(){const G=state.goals.filter(g=>g.s<g.t),need=nyJan()&&!nyWeeks()[nyWk()];
  const give=G.length===1?`data-give="${esc(G[0].id)}"`:G.length?'data-ny="pick"':nyPropOn()?'data-ny="prop"':'data-act="newgoal"';
  return `${need?`<button class="btn" ${give}>${G.length?'Guardar esta semana':'Crear una hucha'}</button>`:''}${nyClaimOn()?`<button class="btn ${need?'ghost':''}" data-ny="claim">Recoger ${nyPrize()} monedas</button>`:''}`}
function nyRetoCard(){return nyRetoOn()?`<section class="g card" id="nyreto"><div class="h2"><h2>Reto de enero</h2><span class="lbl">${nyDone()} de 4 semanas</span></div>${nyRetoBody()}${nyRetoBtns()}</section>`:''}
function nyReto(){if(!nyRetoOn()){snack(nyRec().c?'Ya has recogido el premio del reto':'El reto de enero no está abierto');return}
  open(`<div class="ctaxp"><img src="st/rara_nerito_forzudo.webp" alt="" width="104" height="104"><h3>Reto de enero</h3><p>La cuesta de enero, pero hacia arriba.</p></div>${nyRetoBody()}${nyRetoBtns()}<button class="btn ghost" data-act="close">Cerrar</button>`)}
function nyPick(){open(`<h3>¿En qué hucha?</h3><div class="g card slist">${state.goals.filter(g=>g.s<g.t).map(g=>`<button class="srow" data-give="${esc(g.id)}"><span class="ci" style="background:#549c2c">${ic('pig')}</span><span><b>${esc(g.n)}</b><small>Faltan ${f0(g.t-g.s)}</small></span>${ic('right')}</button>`).join('')}</div><button class="btn ghost" data-act="close">Cancelar</button>`)}
function nyClaimReto(){if(!nyClaimOn())return;const n=nyPrize(),all=nyDone()===4;nyRec().c=today();state.coins+=n;checkAll();save();render();hap('success');
  open(`<div class="ctaxp"><img src="st/${all?'legendaria_rey_nerito':'comun_nerito_guay'}.webp" alt="" width="150" height="150"><h3>${all?'¡Reto completado!':'¡Buen enero!'}</h3><p>${all?'Cuatro semanas de cuatro.':`Has guardado ${nyDone()} de las 4 semanas.`} Te llevas <b>${n} monedas</b>.</p><button class="btn" data-act="close">¡Genial!</button></div>`)}

document.addEventListener('click',e=>{const b=e.target.closest('[data-ny]');if(!b)return;hap();const k=b.dataset.ny;
  if(k==='wait')snack('Se abren a las 00:15. Primero, las campanadas');else if(k==='uvas')nyUvas();else if(k==='reto')nyReto();else if(k==='pick')nyPick();else if(k==='claim')nyClaimReto();
  else if(k==='prop')setTimeout(nyProp,b.dataset.wa?280:0)});
/* cuenta atrás y apertura a las 00:15 sin recargar */
let nyWas=nyTease(),nyM=today().slice(0,7);
const nyHome=()=>{if(tab==='home'&&!document.body.classList.contains('sheet-on'))render()};
function nyTick(){const n=nyTease(),el=$('#ny-left'),m=today().slice(0,7);if(n&&el)el.textContent=nyLeft();
  /* si la app sigue abierta al cambiar de año, Inicio pasa a enero */
  if(m!==nyM){if(month===nyM)month=m;nyM=m;nyHome()}
  if(n!==nyWas){nyWas=n;nyHome();if(!n)nyAuto()}}
setInterval(nyTick,15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;nyTick();if(!(nyTease()||nyJan()))return;nyHome();clearTimeout(nyT);nyT=setTimeout(nyAuto,900)});

const TABS=[['home','Inicio','home'],['list','Movimientos','list'],['add','Añadir','plus'],['goals','Planes','target'],['game','Premios','trophy']];
function render(){finNorm(state);syncCats();if(budClean())save();
  applyTheme();
  const TB=$('#tabs'),op=TB.querySelector('.tabpill'),from=op?{x:op._x,w:op._w}:null;
  $('#tabs').innerHTML=TABS.map(([k,l,i])=>k==='add'?`<button class="add" data-add="out" aria-label="Añadir gasto o ingreso"><span class="plus">${ic('plus')}</span><span>Añadir</span></button>`:`<button data-tab="${k}" class="${tab===k?'on':''}" ${tab===k?'aria-current="page"':''}>${ic(i)}<span>${l}</span></button>`).join('');
  placePill(from);
  if(tab==='game'){try{localStorage.setItem(K+'-sub',sub)}catch(e){}}
  const V=$('#view'),newTab=V.dataset.tab!==tab;applyA11y();V.innerHTML=tab==='home'?vHome():tab==='list'?vList():tab==='goals'?vGoals():tab==='settings'?vSettings():tab==='stats'?vStats():tab==='ai'?vAI():tab==='learn'?vLearn():tab==='social'?vSocial():tab==='plus'?vPlus():vGame();
  if(newTab){V.dataset.tab=tab;V.classList.remove('enter');void V.offsetWidth;V.classList.add('enter')}
  const h1=V.querySelector('.top h1');$('#navc').textContent=h1?h1.textContent:'';navTick();
  if(tab==='game')preloadStk();
  if(tab==='game'&&sub==='stk')mount3d();
  mountPet();
}
function placePill(from){const TB=$('#tabs');if(!TB)return;const on=TB.querySelector('button.on');let p=TB.querySelector('.tabpill');
  if(!p){p=document.createElement('span');p.className='tabpill';p.setAttribute('aria-hidden','true');TB.prepend(p)}
  if(!on){p.style.opacity='0';if(from){p._x=from.x;p._w=from.w}return}
  const x=on.offsetLeft,w=on.offsetWidth;p.style.opacity='1';
  if(from&&from.w&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('a-rm')){p.style.transition='none';p.style.transform=`translateX(${from.x}px)`;p.style.width=from.w+'px';void p.offsetWidth;p.style.transition=''}
  p.style.transform=`translateX(${x}px)`;p.style.width=w+'px';p._x=x;p._w=w}
addEventListener('resize',()=>placePill());
let lastBal=null;function countUp(){const el=document.querySelector('.hero .big');if(!el)return;const txt=el.textContent,neg=txt.includes('−'),v=(neg?-1:1)*parseFloat(txt.replace(/[^\d,]/g,'').replace(',','.'))||0;
  const from=lastBal;lastBal=v;if(from===null||from===v||matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a-rm'))return;
  const t0=performance.now(),D=650;const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3),x=from+(v-from)*e;el.textContent=(x<0?'−':'')+f0(Math.abs(Math.round(x)));if(k<1)requestAnimationFrame(step);else el.textContent=txt};requestAnimationFrame(step)}
function navTick(){const n=$('#navc');if(n)n.classList.toggle('on',scrollY>58&&!!n.textContent)}
addEventListener('scroll',()=>requestAnimationFrame(navTick),{passive:true});
function mountPet(){const h=$('.petimg');if(!h)return;try{const I=NeritoRig.mount(h,h.dataset.mood);if(h.dataset.react&&petReact&&!petReact.done){petReact.done=1;setTimeout(()=>NeritoRig.tap(I),250)}h._rig=I}catch(e){h.innerHTML='<img src="nerito.webp" alt="" width="110" height="110">'}}

/* ---------- sheets ---------- */
const scrim=$('#scrim'),sheet=$('#sheet');
function open(html){clearTimeout(closeT);scrim.classList.remove('closing');sheet.innerHTML='<div class="grab"></div>'+html;const v=$('#view');if(v&&!document.body.classList.contains('sheet-on'))v.style.transformOrigin=`50% ${scrollY+innerHeight/2}px`;document.body.classList.add('sheet-on');scrim.classList.add('on');const a=sheet.querySelector('[autofocus]');if(a)setTimeout(()=>a.focus(),60)}
let closeT=0;function close(){document.body.classList.remove('sheet-on');if(!scrim.classList.contains('on'))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('a-rm')){scrim.classList.remove('on');return}
  if(/translateY\(100%\)/.test(sheet.style.transform)){scrim.classList.remove('on');return}
  scrim.classList.add('closing');clearTimeout(closeT);closeT=setTimeout(()=>{scrim.classList.remove('on','closing')},250)}
/* deslizar hacia abajo para cerrar */
(()=>{let y0=0,x0=0,dy=0,t0=0,on=false,dec=false;
  const reset=()=>{sheet.classList.remove('drag');sheet.style.transform='';scrim.style.background=''};
  sheet.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const t=e.touches[0];y0=t.clientY;x0=t.clientX;dy=0;t0=Date.now();on=false;
    dec=sheet.scrollTop<=0||!!e.target.closest('.grab')},{passive:true});
  sheet.addEventListener('touchmove',e=>{if(!dec)return;const t=e.touches[0],d=t.clientY-y0,dx=t.clientX-x0;
    if(!on){if(Math.abs(d)<8&&Math.abs(dx)<8)return;if(d<=0||Math.abs(dx)>d){dec=false;return}on=true;sheet.classList.remove('snap');sheet.classList.add('drag');
      const a=document.activeElement;if(a&&sheet.contains(a)&&a.blur)a.blur()}
    dy=Math.max(0,d);e.preventDefault();sheet.style.transform=`translateY(${dy}px)`;
    scrim.style.background=`rgba(0,0,0,${.28*Math.max(0,1-dy/(sheet.offsetHeight||1))})`},{passive:false});
  const end=()=>{if(!on){dec=false;return}on=false;dec=false;const v=dy/Math.max(1,Date.now()-t0),h=sheet.offsetHeight;
    sheet.classList.remove('drag');sheet.classList.add('snap');
    if(dy>h*.3||(v>.5&&dy>40)){sheet.style.transform='translateY(100%)';scrim.style.background='rgba(0,0,0,0)';
      setTimeout(()=>{close();sheet.classList.remove('snap');reset()},260)}
    else{sheet.style.transform='';scrim.style.background='';setTimeout(()=>sheet.classList.remove('snap'),300)}};
  sheet.addEventListener('touchend',end);sheet.addEventListener('touchcancel',end);
})();
const num=v=>{const n=parseFloat(String(v).replace(/\./g,'').replace(',','.'));return isFinite(n)?Math.round(n*100)/100:0};
const numIn=v=>{const s=String(v).trim();return s.includes(',')?num(s):(isFinite(+s)?Math.round(+s*100)/100:0)};
function recentConcepts(){const seen=new Set(),out=[];for(const t of sorted()){const n=(t.n||'').trim(),k=fold(n);if(n&&!seen.has(k)){seen.add(k);out.push(n);if(out.length>=40)break}}return out}
function catUse(ty){const lim=addD(today(),-120),n={};for(const t of state.tx)if(t.t===ty&&t.d>=lim)n[t.c]=(n[t.c]||0)+1;return n}
function catChips(ty,sel){const U=catUse(ty),H=state.catHide||{},P=state.catPin||{};
  let E=Object.entries(CAT).filter(([k,c])=>c.t===ty&&(!H[k]||k===sel));const HE=Object.entries(CAT).filter(([k,c])=>c.t===ty&&H[k]&&k!==sel);if(!E.length){const o=ty==='in'?'otrosin':'otros';E=[[o,CAT[o]]]}
  const ix=Object.fromEntries(Object.keys(CAT).map((k,i)=>[k,i]));E.sort((a,b)=>(P[b[0]]?1:0)-(P[a[0]]?1:0)||(U[b[0]]||0)-(U[a[0]]||0)||ix[a[0]]-ix[b[0]]);
  const pins=E.filter(([k])=>P[k]),top=pins.length?pins:E.slice(0,7),tk=new Set(top.map(([k])=>k)),rest=E.filter(([k])=>!tk.has(k)).concat(HE);
  const cur=sel||E[0][0],openR=rest.some(([k])=>k===cur);
  const chip=([k,c])=>`<label class="chip ${H[k]&&k!==sel?'hid':''}"><input type="radio" name="c" value="${k}" ${cur===k?'checked':''}><span class="ci" style="background:${c.c}">${catIc(k)}</span>${esc(c.n)}</label>`;
  const add=`<button type="button" class="chip addc" data-act="newcat"><span class="ci">${ic('plus')}</span>Nueva</button>`;
  return top.map(chip).join('')+(rest.length?`<button type="button" class="chip morec ${openR?'open':''}" data-act="morecats" aria-expanded="${openR}"><span class="ci">${ic('right')}</span><span class="mt">${openR?'Menos':`Más (${rest.length})`}</span></button><div class="chrest" ${openR?'':'hidden'}>${rest.map(chip).join('')}${add}</div>`:add)}
function openTx(id,type){
  const t=id?state.tx.find(x=>x.id===id):null,ty=t?t.t:(type||'out');
  open(`<form id="txf"><h3>${t?'Editar movimiento':'Nuevo movimiento'}</h3>
  <div class="seg"><label class="ty-out"><input type="radio" name="t" value="out" ${ty==='out'?'checked':''}><span>Gasto</span></label><label class="ty-in"><input type="radio" name="t" value="in" ${ty==='in'?'checked':''}><span>Ingreso</span></label></div>
  <div class="amt"><input id="tx-a" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="Importe" value="${t?String(t.a).replace('.',','):''}" ${t?'':'autofocus'}><span>€</span></div>
  <div class="chips" id="chips">${catChips(ty,t&&t.c)}</div>
  <div id="cedit-slot"></div>
  ${ncatPanel(false)}
  ${acChips(t&&t.ac?t.ac:acDef())}
  <label class="flbl" for="tx-n">Concepto</label>
  <input class="field" id="tx-n" maxlength="60" placeholder="Opcional" aria-label="Concepto" value="${t?esc(t.n):''}" list="tx-dl" autocomplete="off" enterkeyhint="done">
  <datalist id="tx-dl">${recentConcepts().map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <span class="flbl" id="tx-dlbl">Fecha</span>
  ${(()=>{const d0=t?t.d:today(),y=addD(today(),-1),k=d0===today()?'h':d0===y?'a':'o';return `<div class="dch" role="radiogroup" aria-labelledby="tx-dlbl"><button type="button" role="radio" data-dq="h" class="${k==='h'?'on':''}" aria-checked="${k==='h'}">Hoy</button><button type="button" role="radio" data-dq="a" class="${k==='a'?'on':''}" aria-checked="${k==='a'}">Ayer</button><button type="button" role="radio" data-dq="o" class="${k==='o'?'on':''}" aria-checked="${k==='o'}">${k==='o'?`${pd(d0).getDate()} ${MES[pd(d0).getMonth()].slice(0,3)}`:'Otro día'}</button></div>
  <input class="field" id="tx-d" type="date" aria-label="Fecha" value="${d0}" max="${today()}" ${k==='o'?'':'hidden'}>`})()}
  ${t?'':recPick()}
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn ${ty==='in'?'qi':'qo'}" id="tx-go" type="submit">${t?'Guardar cambios':ty==='in'?'Añadir ingreso':'Añadir gasto'}</button>
  ${t?`<button class="btn danger" type="button" data-del="${esc(t.id)}">Eliminar movimiento</button>`:`<button class="btn ghost" type="button" data-act="close">Cancelar</button>`}</form>`);
  const fm=$('#txf');
  fm.addEventListener('click',e=>{const q=e.target.closest('[data-dq]');if(!q)return;const di=$('#tx-d');fm.querySelectorAll('[data-dq]').forEach(x=>{const on=x===q;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});hap();
    if(q.dataset.dq==='h'){di.value=today();di.hidden=true}else if(q.dataset.dq==='a'){di.value=addD(today(),-1);di.hidden=true}else{di.hidden=false;try{di.showPicker&&di.showPicker()}catch(_){di.focus()}}});
  $('#tx-d').addEventListener('change',e=>{const b=fm.querySelector('[data-dq="o"]');if(b&&e.target.value){const d=pd(e.target.value);b.textContent=`${d.getDate()} ${MES[d.getMonth()].slice(0,3)}`}});
  $('#tx-n').addEventListener('input',e=>{const v=fold(e.target.value);if(!v)return;const ty=fm.querySelector('input[name=t]:checked').value;const m=sorted().find(x=>x.t===ty&&fold(x.n)===v),kc=m?m.c:(v.length>=3?kwCat(v,ty):null);if(kc){const r=fm.querySelector(`#chips input[value="${kc}"]`);if(r&&!r.checked){r.checked=true;hap();const ch=r.closest('.chrest');if(ch&&ch.hidden){const mb=fm.querySelector('[data-act="morecats"]');if(mb)mb.click()}}}});
  fm.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target.id==='nc-n'||e.target.id==='nc-e')){e.preventDefault();mkCat()}});
  fm.addEventListener('change',e=>{if(e.target.name==='t'){const v=e.target.value,g=$('#tx-go');$('#chips').innerHTML=catChips(v);g.className='btn '+(v==='in'?'qi':'qo');if(!t)g.textContent=v==='in'?'Añadir ingreso':'Añadir gasto'}});
  fm.addEventListener('submit',e=>{e.preventDefault();let newTx=null;
    const a=numIn($('#tx-a').value),fd=new FormData(fm),d=$('#tx-d').value||today();
    if(!(a>0)){$('#err').textContent='Escribe un importe mayor que cero.';return}
    const rec={t:fd.get('t'),a,c:fd.get('c')||'otros',n:$('#tx-n').value.trim(),d,ac:fd.get('ac')||acDef()};state.lastAc=rec.ac;const bm=d.slice(0,7),bb=budSpent(rec.c,bm);
    if(t){Object.assign(t,rec);toast('Cambios guardados')}
    else{const rf=$('#tx-rf')&&$('#tx-rf').value,rr=!!rf;const nt={id:nid(),ts:Date.now(),...rec};newTx=nt;if(rr){const rid=nid();state.rec.push(recFrom(rid,rec,rf,$('#tx-re')&&$('#tx-re').value));nt.rec=rid}state.tx.push(nt);if(rr){const nr=applyRec();if(nr)setTimeout(()=>snack(`También se ${nr===1?'anotó 1 repetición pasada':'anotaron '+nr+' repeticiones pasadas'}`),5200)}logToday();const k=today();state.xpDay[k]=(state.xpDay[k]||0)+1;
      for(const x in state.xpDay)if(x<addD(k,-7))delete state.xpDay[x];
      if(state.xpDay[k]<=10)grant(10,rec.t==='in'?'Ingreso anotado':'Gasto anotado');petReact={t:rec.t,a:rec.a,at:Date.now()};if(tab!=='home'){tab='home';scrollTo(0,0)}}
    if(newTx&&state.onbFirst){delete state.onbFirst;state.free=(state.free||0)+1;setTimeout(firstGift,1100)}
    checkAll();save();close();render();hap('success');if(newTx){const nt=newTx;lastUndo=()=>{state.tx=state.tx.filter(x=>x.id!==nt.id);if(nt.rec)state.rec=state.rec.filter(r=>r.id!==nt.rec);save();render()};snack(`${rec.t==='in'?'Ingreso':'Gasto'} de ${f(rec.a)} añadido`,1)}if(rec.t==='out')budAlert(rec.c,bm,bb);if(newTx){if(rec.t==='out'){const nt=newTx;setTimeout(()=>ctaxPrompt(nt),1300)}if(!state.sample&&betCheck())save()}if(newTx&&!notifAsked)notifAutoT=setTimeout(notifAuto,2600);
  });
}
function goalSheet(id){
  const g=id?state.goals.find(x=>x.id===id):null;
  open(`<form id="gf"><h3>${g?'Editar hucha':'Nueva hucha'}</h3>
  <input class="field" id="g-n" maxlength="40" placeholder="Nombre, por ejemplo Viaje a Lisboa" aria-label="Nombre" value="${g?esc(g.n):''}" autofocus>
  <input class="field" id="g-t" inputmode="decimal" placeholder="Objetivo en €" aria-label="Objetivo en euros" value="${g?String(g.t).replace('.',','):''}">
  <input class="field" id="g-s" inputmode="decimal" placeholder="Ya ahorrado en € (opcional)" aria-label="Ya ahorrado" value="${g?String(g.s).replace('.',','):''}">
  <label class="flbl" for="g-dl">Fecha objetivo (opcional)</label><input class="field" id="g-dl" type="date" min="${today()}" value="${g&&g.dl?g.dl:''}">
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">${g?'Guardar':'Crear hucha'}</button>
  ${g?`<button class="btn danger" type="button" data-gdel="${esc(g.id)}">Eliminar hucha</button>`:''}</form>`);
  $('#gf').addEventListener('submit',e=>{e.preventDefault();
    const n=$('#g-n').value.trim(),t=numIn($('#g-t').value),s=numIn($('#g-s').value||'0');
    if(!n||!(t>0)){$('#err').textContent='Pon un nombre y un objetivo mayor que cero.';return}
    const dl=$('#g-dl').value;if(g){Object.assign(g,{n,t,s});if(dl)g.dl=dl;else delete g.dl}else state.goals.push(dl?{id:nid(),n,t,s,dl}:{id:nid(),n,t,s});
    checkAll();save();close();render();});
}
function giveSheet(id){
  const g=state.goals.find(x=>x.id===id);if(!g)return;
  open(`<form id="cf"><h3>Aportar a ${esc(g.n)}</h3><p class="note" style="margin:0">Faltan ${f(Math.max(0,g.t-g.s))}.</p>
  <div class="amt"><input id="c-a" inputmode="decimal" placeholder="0,00" aria-label="Cantidad" autofocus><span>€</span></div>
  <div class="quick">${[5,10,20,50].map(v=>`<button type="button" data-q="${v}">${v} €</button>`).join('')}</div>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">Aportar</button></form>`);
  $('#cf').addEventListener('submit',e=>{e.preventDefault();const a=numIn($('#c-a').value);
    if(!(a>0)){$('#err').textContent='Escribe una cantidad.';return}
    const was=g.s>=g.t;g.s=Math.round((g.s+a)*100)/100;state.contrib.push({g:g.id,a,d:today()});
    logToday();grant(15,'Aportación a '+g.n);if(!was&&g.s>=g.t){state.coins+=50;toast(`${ic('trophy','flame')}<span>¡Hucha completada! +50 monedas</span>`,'lv')}
    checkAll();save();close();render();});
}
function pinSheet(id){const p=PINS.find(x=>x.id===id);if(!p)return;const on=state.pins[id],c=ctx();
  open(`<div class="pinbig">${pinSvg(p,on,150)}<h3 style="margin:8px 0 0">${p.n}</h3><span class="rar">${RAR[p.r].n}</span><p class="note">${p.d}</p>
  <p style="margin:0;font-weight:600">${on?'Conseguido el '+pd(on).getDate()+' de '+MES[pd(on).getMonth()]:p.pr?'Progreso: '+p.pr(c):'Aún bloqueado'}</p></div>
  ${on?`<button class="btn" data-feat="${p.id}">${state.feat===p.id?'Quitar de Inicio':'Destacar en Inicio'}</button>`:''}<button class="btn ghost" data-act="close">Cerrar</button>`)}
function snack(text,undo){clearTimeout(snackT);$('#snackbox').innerHTML=`<div class="snack g" ${scrim.classList.contains('on')?'style="bottom:auto;top:calc(14px + env(safe-area-inset-top))"':''}><span>${text}</span>${undo?'<button data-act="undo">Deshacer</button>':''}</div>`;snackT=setTimeout(()=>{$('#snackbox').innerHTML=''},5000)}

let wipeArm=0,spinning=false,lastUndo=null,prevTab='home';
function openSettings(){close();if(tab!=='settings'){prevTab=tab;tab='settings';render();scrollTo(0,0)}else render()}
function delTx(id){const i=state.tx.findIndex(t=>t.id===id);if(i<0)return;const x=state.tx.splice(i,1)[0];lastDel=x;lastUndo=()=>{state.tx.push(x);save();render()};save();render();hap('heavy');snack('Movimiento eliminado',1)}
/* gestos: deslizar fila para borrar y deslizar el resumen para cambiar de mes */
(()=>{let S=null,blockClick=0;
  document.addEventListener('touchstart',e=>{if(e.touches.length!==1||scrim.classList.contains('on'))return;const t=e.touches[0];
    const row=e.target.closest('.swr'),hero=!row&&e.target.closest('.hero');if(!row&&!hero)return;S={row,hero,x:t.clientX,y:t.clientY,dx:0,dir:0,armed:false}},{passive:true});
  document.addEventListener('touchmove',e=>{if(!S)return;const t=e.touches[0],dx=t.clientX-S.x,dy=t.clientY-S.y;
    if(!S.dir){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;S.dir=Math.abs(dx)>Math.abs(dy)*1.2?'h':'v';if(S.dir==='h'&&S.row)S.row.classList.add('drag')}
    if(S.dir!=='h')return;e.preventDefault();S.dx=dx;
    if(S.row){const w=S.row.offsetWidth,x=Math.min(0,dx<-w*.6?-w*.6+(dx+w*.6)*.25:dx);S.row.querySelector('.tx').style.transform=`translateX(${x}px)`;
      const arm=x<-Math.min(140,w*.38);if(arm!==S.armed){S.armed=arm;S.row.classList.toggle('arm',arm);if(arm)hap()}}
    else if(S.hero){S.hero.style.transform=`translateX(${dx*.35}px)`;S.hero.style.opacity=String(1-Math.min(.4,Math.abs(dx)/600))}},{passive:false});
  const end=()=>{if(!S)return;const s=S;S=null;if(s.dir!=='h')return;blockClick=Date.now();
    if(s.row){const tx=s.row.querySelector('.tx');s.row.classList.remove('drag','arm');
      if(s.armed){const id=tx.dataset.edit;s.row.style.height=s.row.offsetHeight+'px';s.row.classList.add('gone');requestAnimationFrame(()=>{s.row.style.height='0px';s.row.style.opacity='0'});setTimeout(()=>delTx(id),380)}
      else tx.style.transform=''}
    else if(s.hero){s.hero.style.transform='';s.hero.style.opacity='';if(Math.abs(s.dx)>70){const btn=document.querySelector(`.top [data-m="${s.dx<0?1:-1}"]`);if(btn&&!btn.disabled){btn.click();hap();requestAnimationFrame(()=>{const h=document.querySelector('.hero');if(h)h.classList.add(s.dx<0?'slide-l':'slide-r')})}}}};
  document.addEventListener('touchend',end);document.addEventListener('touchcancel',end);
  document.addEventListener('click',e=>{if(Date.now()-blockClick<350&&e.target.closest('.swr,.hero')){e.stopPropagation();e.preventDefault()}},true);
})();
function bookPages(col){const P=[{k:'cover',col}];for(const [k] of Object.entries(RARS)){const l=inCol(col).filter(x=>x.r===k);for(let i=0;i<l.length;i+=6)P.push({k:'r',col,r:k,items:l.slice(i,i+6),part:i/6+1,parts:Math.ceil(l.length/6)})}return P}
function pageOf(x){const P=bookPages(x.col);return Math.max(0,P.findIndex(p=>p.items&&p.items.includes(x)))}
const RPL={c:'Comunes',r:'Raras',e:'Épicas',l:'Legendarias'};
const TAG={c:'Las de todos los días',r:'Brillan un poquito más',e:'Cambian de color con la luz',l:'Las más difíciles de encontrar'};
function frameHTML(x){const n=state.stk[x.id]||0,num=inCol(x.col).indexOf(x)+1,rot=((num*37)%7)-3;return `<div class="slot ${n?'got':''}" data-sid="${x.id}"><div class="fr"><span class="no">${num}</span>${n?`<span class="stuck" style="transform:rotate(${rot}deg)">${stkSvg(x,1,96)}</span>`:`<span class="ghost">${stkSvg(x,0,80)}</span>`}${n>1?`<b class="cnt">×${n}</b>`:''}</div><div class="lab">${n?x.n:'Por descubrir'}</div></div>`}
function pageHTML(P,i){const pg=P[i],CL=inCol(pg.col),CO=COLS[pg.col],own=CL.filter(x=>state.stk[x.id]).length,tot=CL.length;
  if(pg.k==='cover'){const hero=CL.find(x=>x.img&&state.stk[x.id])||CL.find(x=>state.stk[x.id])||CL.find(x=>x.img);const pct=Math.round(own/tot*100),C=2*Math.PI*24;
    return `<div class="pgin cov"><div class="rh"><span>Colección ${CO.n}</span><span>${CO.ed}</span></div>
    <div class="covhero"><div><span class="covk">Álbum de pegatinas</span><h4>${CO.n}</h4><span class="covs">${tot} para coleccionar</span></div><div class="covart">${stkSvg(hero,!!state.stk[hero.id],140)}${state.seals&&state.seals[pg.col]?sealSvg(pg.col,64):''}</div></div>
    <div class="covstat"><svg viewBox="0 0 60 60" width="58" height="58" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="none" stroke="rgba(60,50,40,.12)" stroke-width="7"/><circle cx="30" cy="30" r="24" fill="none" stroke="var(--blue)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C*own/tot} ${C}" transform="rotate(-90 30 30)"/></svg><div><b>${own} de ${tot}</b><span>${pct} % del álbum completado</span></div></div>
    <div class="covleg">${Object.entries(RARS).map(([k,r])=>{const t=CL.filter(x=>x.r===k).length,g=CL.filter(x=>x.r===k&&state.stk[x.id]).length;return `<div style="--rc:${r.col}"><i></i><span><b>${RPL[k]}</b></span><span class="ct">${g}/${t}</span><span class="mb"><b style="width:${g/t*100}%"></b></span></div>`}).join('')}</div>
    <div class="pfoot2"><span>Desliza o toca el borde para pasar página</span><span class="pnum">1</span></div></div>`}
  const r=RARS[pg.r],got=pg.items.filter(x=>state.stk[x.id]).length;
  return `<div class="pgin rp rp-${pg.r}" style="--rc:${r.col}"><div class="rh"><span>Colección ${CO.n}</span><span>${RPL[pg.r]}${pg.parts>1?` · ${pg.part} de ${pg.parts}`:''}</span></div>
  <div class="sech"><span class="sectab">${RPL[pg.r]}</span><div><h4>${TAG[pg.r]}</h4><span>${got} de ${pg.items.length} en esta página</span></div></div>
  <div class="slots ${pg.items.length<=4?'few':''}">${pg.items.map(frameHTML).join('')}</div>
  <div class="pfoot2"><span>Hucha · ${CO.n}</span><span class="pnum">${i+1}</span></div></div>`}
function openBook(start,col){col=col||mach;const P=bookPages(col);let i=Math.min(Math.max(start||0,0),P.length-1),busy=false,drag=null,mode=null;
  const el=document.createElement('div');el.className='book bk-'+col;el.tabIndex=0;el.setAttribute('role','dialog');el.setAttribute('aria-label','Álbum de pegatinas '+COLS[col].n);
  el.innerHTML=`<div class="btop"><span class="bnum"></span><button class="bx" aria-label="Cerrar álbum">${ic('close')}</button></div>
  <div class="stage"><div class="pg under"></div><div class="leaf"><div class="pg front"></div><div class="pg back"><div class="pback">Hucha</div></div></div></div>
  <div class="bnav"><button class="bp" aria-label="Página anterior">${ic('left')}</button><small>Desliza para pasar página</small><button class="bn" aria-label="Página siguiente">${ic('right')}</button></div>`;
  document.body.append(el);el.focus();
  const under=el.querySelector('.under'),leaf=el.querySelector('.leaf'),front=el.querySelector('.front'),stage=el.querySelector('.stage');
  const paint=()=>{under.innerHTML=pageHTML(P,i);el.querySelector('.bnum').textContent=`Página ${i+1} de ${P.length}`;el.querySelector('.bp').disabled=i===0;el.querySelector('.bn').disabled=i===P.length-1};
  paint();
  const setP=(m,p)=>{const a=m==='f'?-180*p:-180*(1-p),s=Math.sin(p*Math.PI);leaf.style.transform=`rotateY(${a.toFixed(2)}deg)`;leaf.style.setProperty('--fs',(s*.9).toFixed(3));under.style.setProperty('--sh',(s*.8).toFixed(3))};
  const begin=m=>{if(m==='f'){if(i>=P.length-1)return false;front.innerHTML=pageHTML(P,i);under.innerHTML=pageHTML(P,i+1)}else{if(i<=0)return false;front.innerHTML=pageHTML(P,i-1)}mode=m;leaf.style.display='block';setP(m,0);return true};
  const finish=(m,ok)=>{if(ok)i+=m==='f'?1:-1;leaf.style.display='none';under.style.setProperty('--sh',0);paint();busy=false};
  const anim=(m,from,to,cb)=>{const dur=180+520*Math.abs(to-from),st=performance.now();const f=now=>{const k=Math.min((now-st)/dur,1),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;setP(m,from+(to-from)*e);if(k<1)requestAnimationFrame(f);else cb()};requestAnimationFrame(f)};
  const turn=m=>{if(busy||!begin(m))return;busy=true;anim(m,0,1,()=>finish(m,true))};
  const closeB=()=>{el.remove();render()};
  stage.addEventListener('pointerdown',e=>{if(busy||el.querySelector('.bprev'))return;const sl=e.target.closest('[data-sid]');drag={x:e.clientX,m:null,p:0,sid:sl&&sl.dataset.sid};stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;
    if(!drag.m&&Math.abs(dx)>8){const m=dx<0?'f':'b';if(!begin(m)){drag=null;return}drag.m=m;busy=true}
    if(drag.m){const p=Math.min(1,Math.max(0,(drag.m==='f'?-dx:dx)/(stage.clientWidth*.95)));drag.p=p;setP(drag.m,p)}});
  const up=e=>{if(!drag)return;const d=drag;drag=null;
    if(!d.m){if(d.sid){preview(d.sid);return}const r=stage.getBoundingClientRect();turn(e.clientX-r.left>r.width*.5?'f':'b');return}
    const ok=d.p>.3;anim(d.m,d.p,ok?1:0,()=>finish(d.m,ok))};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  el.querySelector('.bp').addEventListener('click',()=>turn('b'));el.querySelector('.bn').addEventListener('click',()=>turn('f'));el.querySelector('.bx').addEventListener('click',closeB);
  const preview=id=>{const x=STK.find(z=>z.id===id);if(!x)return;const n=state.stk[id]||0,num=inCol(x.col).indexOf(x)+1,r=RARS[x.r];
    const pv=document.createElement('div');pv.className='bprev';pv.innerHTML=`<div class="pvcard" style="--rc:${r.col}">${stkSvg(x,n,230)}</div>
    <div class="pvtxt"><span class="pvnum">#${pad(num)}</span><h3>${n?x.n:'Sin descubrir'}</h3><span class="pvrow"><span class="rare" style="background:${r.col}">${r.n}</span>${n?`<span class="pvcnt">×${n}</span>`:''}</span>
    ${n?`<button class="pvswap" data-swap ${n-1>=SWAPR[x.r]?'':'disabled'} aria-label="Cambiar ${SWAPR[x.r]} repetidas por una tirada gratis"><b>${SWAPR[x.r]}</b>${ic('subs')}<span>tirada gratis</span></button>${n-1<SWAPR[x.r]?`<small class="pvhint">${n-1===0?'Aún no tienes repetidas de esta':`Tienes ${n-1} ${n-1===1?'repetida':'repetidas'}`}</small>`:''}`:'<p>Aún no la tienes. Sigue girando la máquina.</p>'}</div>
    <button class="pvx">Cerrar</button>`;el.append(pv);
    const sb=pv.querySelector('[data-swap]');if(sb)sb.addEventListener('click',e=>{e.stopPropagation();const c=SWAPR[x.r];if((state.stk[id]||0)-1<c)return;state.stk[id]-=c;state.free=(state.free||0)+1;save();paint();render();pv.remove();preview(id);snack('¡Tirada gratis conseguida! Úsala en Stickers')});
    const card=pv.querySelector('.pvcard');
    pv.addEventListener('pointermove',e=>{const b=card.getBoundingClientRect(),dx=(e.clientX-b.left)/b.width-.5,dy=(e.clientY-b.top)/b.height-.5;card.style.transform=`rotateY(${(dx*28).toFixed(1)}deg) rotateX(${(-dy*28).toFixed(1)}deg)`});
    pv.addEventListener('pointerleave',()=>{card.style.transform=''});
    pv.addEventListener('click',e=>{if(e.target.closest('.pvcard'))return;pv.remove()})};
  el.addEventListener('keydown',e=>{const pv=el.querySelector('.bprev');if(pv){if(e.key==='Escape'){pv.remove();e.stopPropagation()}return}if(e.key==='ArrowRight')turn('f');else if(e.key==='ArrowLeft')turn('b');else if(e.key==='Escape')closeB()});}
const G3={q:[]};
function loadThree(cb){if(window.THREE||G3.failed)return cb();G3.q.push(cb);if(G3.loading)return;G3.loading=true;const sc=document.createElement('script');sc.src='vendor/three.min.js';
  const fin=()=>{const q=G3.q;G3.q=[];q.forEach(f=>f())};sc.onload=fin;sc.onerror=()=>{G3.failed=true;fin()};setTimeout(()=>{if(!window.THREE){G3.failed=true;fin()}},12000);document.head.append(sc)}
function cssCol(v){const e=document.createElement('span');e.style.color=`var(${v})`;document.body.append(e);const c=getComputedStyle(e).color;e.remove();return c}
function mount3d(){const host=$('#m3d');if(!host)return;
  if(G3.failed){host.innerHTML=machSvg();return}
  if(!window.THREE){host.innerHTML='<div class="m3load">Cargando máquina 3D…</div>';loadThree(()=>{if($('#m3d'))mount3d()});return}
  try{if(!G3.r||G3.kind!==mach)build3d()}catch(e){G3.failed=true;host.innerHTML=machSvg();return}
  host.innerHTML='';host.append(G3.r.domElement);recolor3d();size3d();
  if(!G3.run){G3.run=true;requestAnimationFrame(loop3d)}}
function capMesh(col){const T=THREE,g=new T.Group(),top=new T.Mesh(G3.hemi,new T.MeshStandardMaterial({color:col,roughness:.25,metalness:.05})),bot=new T.Mesh(G3.hemi,G3.mWhite);bot.rotation.x=Math.PI;g.add(top,bot);
  const band=new T.Mesh(G3.band,G3.mWhite);band.rotation.x=Math.PI/2;g.add(band);return g}
function build3d(){const T=THREE,r=G3.r||new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;const fresh3=!G3.r;const X=mach==='nav';
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,60);cam.position.set(0,2.3,8.4);cam.lookAt(0,1.75,0);
  sc.add(new T.HemisphereLight(0xffffff,0x9aa4b5,.85));const dl=new T.DirectionalLight(0xffffff,1);dl.position.set(3,6,5);sc.add(dl);const bl=new T.DirectionalLight(0xffffff,.45);bl.position.set(-5,3,-2);sc.add(bl);
  const M=new T.Group();sc.add(M);
  const mBody=new T.MeshStandardMaterial({roughness:.32,metalness:.08}),mTrim=new T.MeshStandardMaterial({roughness:.25,metalness:.35}),mWhite=new T.MeshStandardMaterial({color:0xffffff,roughness:.3}),mDark=new T.MeshStandardMaterial({color:0x1b1f27,roughness:.6});
  G3.hemi=new T.SphereGeometry(.2,24,12,0,Math.PI*2,0,Math.PI/2);G3.band=new T.TorusGeometry(.2,.018,8,32);G3.mWhite=mWhite;
  const add=(geo,mat,x,y,z,rx=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.x=rx;M.add(m);return m};
  add(new T.CylinderGeometry(1.12,1.22,.28,64),mTrim,0,.14,0);
  add(new T.CylinderGeometry(.98,1.02,1.5,64),mBody,0,1.03,0);
  add(new T.TorusGeometry(.99,.05,12,64),mTrim,0,1.78,0,Math.PI/2);
  add(new T.CylinderGeometry(.8,.9,.22,64),mTrim,0,1.9,0);
  const dome=add(new T.SphereGeometry(1.12,64,48),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.26,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.05,depthWrite:false}),0,2.95,0);dome.renderOrder=2;
  add(new T.CylinderGeometry(.42,.5,.18,48),mTrim,0,4.07,0);add(new T.SphereGeometry(.16,24,16),mBody,0,4.24,0);
  add(new T.BoxGeometry(.8,.3,.06),mWhite,0,1.48,.98);
  add(new T.BoxGeometry(.18,.05,.07),mDark,0,1.48,1.01);
  const chute=add(new T.BoxGeometry(.5,.42,.12),mDark,.42,.62,.95);
  add(new T.BoxGeometry(.6,.06,.5),mTrim,.42,.38,1.15);
  const knob=new T.Group();knob.position.set(-.36,.92,1.0);M.add(knob);
  const disk=new T.Mesh(new T.CylinderGeometry(.3,.3,.12,40),mWhite);disk.rotation.x=Math.PI/2;knob.add(disk);
  const bar=new T.Mesh(new T.BoxGeometry(.5,.11,.1),mBody);bar.position.z=.1;knob.add(bar);
  const hub=new T.Mesh(new T.CylinderGeometry(.08,.08,.1,20),mTrim);hub.rotation.x=Math.PI/2;hub.position.z=.17;knob.add(hub);
  const shadow=new T.Mesh(new T.CircleGeometry(1.7,48),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.12}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.002;sc.add(shadow);
  if(X)xmas3d(M,mBody,mTrim,mWhite);
  const cols=X?['#d6283c','#1f8a4c','#f2c14e','#ffffff','#d6283c','#2fb36a','#e8b030','#b81f31']:['#ff8fb5','#5ac8fa','#ffd60a','#30d158','#bf5af2','#ff9f0a','#ff375f','#0a84ff'];let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;const caps=[];
  for(let k=0;k<26;k++){let x,y,z;do{x=(rnd()*2-1)*.85;y=(rnd()*2-1)*.85;z=(rnd()*2-1)*.85}while(x*x+y*y+z*z>.72);y=2.95-.25-Math.abs(y)*.85;
    const c=capMesh(cols[k%8]);c.position.set(x,y,z);c.rotation.set(rnd()*6,rnd()*6,rnd()*6);c.userData.base=c.position.clone();c.userData.ph=rnd()*6;M.add(c);caps.push(c)}
  if(X){cam.position.set(0,2.6,9.6);cam.lookAt(0,2.15,0)}
  Object.assign(G3,{r,sc,cam,M,knob,caps,mBody,mTrim,userRot:0,anim:null,kind:mach});if(!fresh3)return;
  const cv=r.domElement;let dx=null;
  let tx0=null;cv.addEventListener('pointerdown',e=>{dx=e.clientX;tx0=e.clientX;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(dx===null||G3.anim)return;G3.userRot+=(e.clientX-dx)*.012;dx=e.clientX});
  const up=()=>{dx=null;cv.style.cursor=''};cv.addEventListener('pointerup',e=>{if(tx0!==null&&Math.abs(e.clientX-tx0)<8&&!G3.anim&&!spinning){G3.shk=performance.now();try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}}tx0=null;up()});cv.addEventListener('pointercancel',up);
  addEventListener('resize',()=>{if(document.body.contains(cv))size3d()})}
function recolor3d(){if(G3.kind==='nav'){G3.mBody.color.setStyle('#a8162a');G3.mTrim.color.setStyle('#17703d');return}G3.mBody.color.setStyle(cssCol('--blue'));G3.mTrim.color.setStyle(cssCol('--acc2'))}
function xmas3d(M,mBody,mTrim,mWhite){const T=THREE,add=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);M.add(m);return m};
  /* banda de bastón de caramelo */
  const c=document.createElement('canvas');c.width=512;c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,512,64);g.fillStyle='#d6283c';
  for(let x=-64;x<576;x+=32){g.beginPath();g.moveTo(x,64);g.lineTo(x+16,64);g.lineTo(x+48,0);g.lineTo(x+32,0);g.closePath();g.fill()}
  const tx=new T.CanvasTexture(c);tx.wrapS=T.RepeatWrapping;tx.repeat.x=3;tx.encoding=T.sRGBEncoding;
  add(new T.CylinderGeometry(1.005,1.005,.2,64,1,true),new T.MeshStandardMaterial({map:tx,roughness:.35}),0,1.62,0);
  /* nieve sobre la cúpula */
  const snowM=new T.MeshStandardMaterial({color:0xffffff,roughness:.85});
  const cap=add(new T.SphereGeometry(1.15,48,24,0,Math.PI*2,0,.95),snowM,0,2.95,0);cap.renderOrder=3;
  for(let k=0;k<22;k++){const a=k/22*Math.PI*2+(k%3)*.05,rr=.07+((k*7)%5)*.018,th=.93+((k*5)%4)*.04;
    add(new T.SphereGeometry(rr,14,10),snowM,Math.sin(th)*1.14*Math.cos(a),2.95+Math.cos(th)*1.14-rr*.6,Math.sin(th)*1.14*Math.sin(a))}
  /* nieve en la base */
  for(let k=0;k<16;k++){const a=k/16*Math.PI*2;add(new T.SphereGeometry(.09+(k%3)*.02,12,8),snowM,Math.cos(a)*1.1,.3,Math.sin(a)*1.1)}
  /* estrella en lo alto */
  const sh=new T.Shape();for(let k=0;k<10;k++){const r=k%2?.12:.28,a=Math.PI/2+k*Math.PI/5;k?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();
  const st=add(new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),new T.MeshStandardMaterial({color:0xffc83d,roughness:.25,metalness:.55,emissive:0x6a4a00,emissiveIntensity:.35}),0,4.58,-.04);
  /* corona */
  const wr=new T.Group();wr.position.set(.5,1.14,1.0);M.add(wr);
  wr.add(new T.Mesh(new T.TorusGeometry(.17,.065,10,28),new T.MeshStandardMaterial({color:0x1f6a3a,roughness:.7})));
  for(let k=0;k<10;k++){const a=k/10*Math.PI*2,l=new T.Mesh(new T.SphereGeometry(.05,8,6),new T.MeshStandardMaterial({color:k%2?0x2fb36a:0x17703d,roughness:.6}));l.position.set(Math.cos(a)*.17,Math.sin(a)*.17,.05);l.scale.set(1.3,.8,.6);l.rotation.z=a;wr.add(l)}
  for(const a of [.6,1.9,3.3,4.6]){const b=new T.Mesh(new T.SphereGeometry(.032,10,8),new T.MeshStandardMaterial({color:0xd6283c,roughness:.3}));b.position.set(Math.cos(a)*.2,Math.sin(a)*.2,.08);wr.add(b)}
  const bowM=new T.MeshStandardMaterial({color:0xd6283c,roughness:.35});for(const s of[-1,1]){const b=new T.Mesh(new T.ConeGeometry(.06,.13,12),bowM);b.rotation.z=s*Math.PI/2;b.position.set(s*.065,-.19,.07);wr.add(b)}
  G3.star=st}

function size3d(){const h=$('#m3d');if(!h)return;const w=h.clientWidth,hh=h.clientHeight;G3.r.setSize(w,hh,false);G3.cam.aspect=w/hh;G3.cam.updateProjectionMatrix()}
function loop3d(now){const g=G3;if(!document.body.contains(g.r.domElement)){g.run=false;return}
  const t=now/1000;
  if(g.star&&g.kind==='nav')g.star.rotation.y=Math.sin(t*1.2)*.5;
  if(g.anim)g.anim(now);else{const target=Math.sin(t*.5)*.4+g.userRot;g.M.rotation.y+=(target-g.M.rotation.y)*.08;const se=g.shk?(now-g.shk)/1000:9,a=se<.7?(1-se/.7)**2:0;for(const c of g.caps){const b=c.userData.base,ph=c.userData.ph;c.position.y=b.y+Math.sin(t*1.4+ph)*.012+(a?Math.abs(Math.sin(se*22+ph))*.09*a:0);c.position.x=b.x+(a?Math.sin(se*31+ph*2)*.035*a:0);c.position.z=b.z+(a?Math.cos(se*27+ph)*.035*a:0);if(a)c.rotation.z+=Math.sin(se*25+ph)*.05*a}if(se>=.7&&g.shk)g.shk=0}
  g.r.render(g.sc,g.cam);requestAnimationFrame(loop3d)}
function spin3d(col,cb){const g=G3,st=performance.now(),r0=((g.M.rotation.y%(Math.PI*2))+Math.PI*3)%(Math.PI*2)-Math.PI;g.M.rotation.y=r0;g.userRot=0;let cap=null;
  const ease=k=>k<.5?2*k*k:1-((-2*k+2)**2)/2;
  g.anim=now=>{const e=(now-st)/1000;
    g.M.rotation.y=r0*(1-ease(Math.min(e/.45,1)));
    const k=Math.min(Math.max((e-.35)/1.05,0),1);g.knob.rotation.z=-ease(k)*Math.PI*2;
    const sh=e>.4&&e<1.4;g.M.position.x=sh?Math.sin(e*45)*.025:0;
    for(const c of g.caps){const b=c.userData.base;if(sh){c.position.set(b.x+(Math.random()-.5)*.07,b.y+Math.random()*.12,b.z+(Math.random()-.5)*.07);c.rotation.x+=.15}else c.position.copy(b)}
    if(e>1.45){if(!cap){cap=capMesh(col);cap.scale.setScalar(1.15);g.M.add(cap)}const d=Math.min((e-1.45)/.85,1);
      cap.position.set(.42,.62-.12*d+Math.abs(Math.sin(d*Math.PI*2.5))*.25*(1-d)-.08*d,.95+.35*Math.min(d*1.6,1));cap.rotation.z=d*7;cap.rotation.y=d*2}
    if(e>2.5){g.anim=null;const c2=cap;setTimeout(()=>{c2&&g.M.remove(c2)},300);cb()}}}
function devAct(k){const t=today(),msg={c100:'+100 monedas',c1000:'+1000 monedas',x100:'+100 XP',x1000:'+1000 XP',lvl:'Subes un nivel',zero:'Monedas y XP a cero',all:'Todo desbloqueado',stk:'Álbum completo',unlock:'Colección bloqueada',s7:'Racha de 7 días',s30:'Racha de 30 días',tx20:'20 movimientos añadidos',dup5:'+5 repetidas',free:'+1 tirada gratis',recnow:'Recurrentes revisados',sample:'Datos de ejemplo restaurados'};
  if(k==='c100')state.coins+=100;else if(k==='c1000')state.coins+=1000;else if(k==='x100')state.xp+=100;else if(k==='x1000')state.xp+=1000;
  else if(k==='lvl'){const l=lvlOf(state.xp);state.xp=l.base+l.need}
  else if(k==='zero'){state.coins=0;state.xp=0}
  else if(k==='all'){for(const a of ACH)state.ach[a.id]=state.ach[a.id]||t;for(const p of PINS)state.pins[p.id]=state.pins[p.id]||t;for(const x of STK)state.stk[x.id]=state.stk[x.id]||1}
  else if(k==='stk'){for(const x of STK)state.stk[x.id]=state.stk[x.id]||1}
  else if(k==='dup5'){for(let j=0;j<5;j++){const x=STK[Math.floor(Math.random()*10)];state.stk[x.id]=(state.stk[x.id]||1)+1}}
  else if(k==='free'){state.free=(state.free||0)+1}
  else if(k==='daily'){state.daily='';msg.daily='Tirada del día disponible'}
  else if(k==='season'){state.seasonOff=!state.seasonOff;msg.season=state.seasonOff?'Navidad cerrada':'Navidad abierta'}
  else if(k==='advn'){const c=state.advSim||(advDay()>=1&&advDay()<=24?advDay():0);state.advSim=c>=25?1:c+1;msg.advn=state.advSim>=25?'Adviento cerrado (25 de diciembre)':`Adviento: simulando el día ${state.advSim}`}
  else if(k==='adv24'){state.advSim=24;msg.adv24='Adviento: simulando el día 24'}
  else if(k==='adv25'){state.advSim=25;msg.adv25='Adviento cerrado (25 de diciembre)'}
  else if(k==='advreal'){state.advSim=0;msg.advreal='Adviento con la fecha real'}
  else if(k==='advrst'){if(state.adv)delete state.adv[advY()];msg.advrst='Casillas de Adviento reiniciadas'}
  else if(k==='navall'){for(const x of inCol('nav'))state.stk[x.id]=state.stk[x.id]||1;msg.navall='Álbum de Navidad completo'}
  else if(k==='unlock'){state.ach={};state.pins={};state.stk={};state.ch={};state.wrapSeen={};state.feat=''}
  else if(k==='s7'||k==='s30'){const n=k==='s7'?7:30;for(let j=1;j<=n;j++){const d=addD(t,-j);if(!state.act.includes(d))state.act.push(d)}state.act.sort()}
  else if(k==='tx20'){const ks=Object.keys(CAT);for(let j=0;j<20;j++){const c=ks[Math.floor(Math.random()*ks.length)],d=addD(t,-Math.floor(Math.random()*60));state.tx.push({id:nid(),ts:pd(d).getTime()+j,t:CAT[c].t,a:Math.round((CAT[c].t==='in'?50+Math.random()*400:3+Math.random()*90)*100)/100,c,n:'Prueba',d})}}
  else if(k==='recnow'){const n=applyRec();msg.recnow=n?`${n} recurrentes anotados`:'No había recurrentes pendientes'}
  else if(k==='sample'){const keep={theme:state.theme,dev:true};sample();Object.assign(state,keep)}
  else if(k==='wrap'){close();openWrap(t.slice(0,7));return}
  else if(k==='betwin'||k==='betlose'){close();betOver(k==='betwin');return}
  if(k!=='unlock'&&k!=='zero')checkAll(true);save();openSettings();snack(msg[k]||'Hecho')}
function spin(){if(spinning)return;preloadStk();if(!seasonOpen(mach)){snack('Esta máquina vuelve el 1 de diciembre');return}const dy=dailyOk(),fr=!dy&&(state.free||0)>0;if(!dy&&!fr&&state.coins<COST){snack(dupes()>0?`Te faltan ${COST-state.coins} monedas. Puedes cambiar repetidas en el álbum.`:`Te faltan ${COST-state.coins} monedas`);return}
  spinning=true;if(dy)state.daily=today();else if(fr)state.free--;else state.coins-=COST;state.spins++;const x=pickStk(),isNew=!state.stk[x.id];state.stk[x.id]=(state.stk[x.id]||0)+1;
  checkAll();save();const m=$('#mach'),btn=$('#spin');if(btn)btn.disabled=true;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal=()=>{spinning=false;const capc=RARS[x.r].col;
    if(window.THREE&&!G3.failed&&!reduce){try{openFull(x,capc,isNew);render();return}catch(e){const o=document.querySelector('.open3');if(o)o.remove()}}
    const r3=false;
    open(`${r3?'<div class="rev3" id="rev3" aria-label="Se abre la cápsula y aparece tu sticker"><div class="rays"></div></div>':`<div class="rev"><div class="rays"></div><div class="ct" style="background:${capc}"></div><div class="cb"></div><div class="stk">${stkSvg(x,1,150)}</div></div>`}
    <div class="pinbig ${r3?'late':''}"><h3 style="margin:0">${x.n}</h3><span class="rare" style="background:${capc}">${RARS[x.r].n}</span><p class="note" style="margin:4px 0 0">${isNew?'¡Nueva para tu álbum!':`Repetida · ahora tienes ×${state.stk[x.id]}`}</p></div>
    <div class="duo" style="margin-top:6px"><button class="btn" data-act="spin2">${dailyOk()||state.free?'Otra gratis':`Otra · ${COST}`}</button><button class="btn ghost" data-act="book">Ver álbum</button></div>`);render()};
  if(reduce){reveal();return}
  if(G3.r&&document.body.contains(G3.r.domElement)){spin3d(RARS[x.r].col,reveal);return}
  if(!m){reveal();return}
  m.classList.add('spin');setTimeout(()=>{m.classList.remove('spin');m.classList.add('drop')},1050);setTimeout(reveal,1750)}
/* ====================================================================
   Mejoras: onboarding, pistas, objetivo de ahorro, cierre de mes,
   tirita de racha, logros con progreso, gráficos, filtros,
   instalar, copia, bloqueo con código y privacidad
   ==================================================================== */
Object.assign(I,{
  lock:P('M7 11V8a5 5 0 0 1 10 0v3')+'<rect x="4.5" y="11" width="15" height="10" rx="2.5"/>',
  shield:P('M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z')+P('M8.5 12l2.5 2.5 4.5-5'),
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/>'+P('M11 18.5h2'),
  band:'<rect x="2.6" y="8.2" width="18.8" height="7.6" rx="3.8" transform="rotate(-35 12 12)"/>'+P('M10.6 10.6h.01M13.4 13.4h.01M13.4 10.6h.01M10.6 13.4h.01'),
  doc:P('M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8zM14 3v5h5M8.5 13h7M8.5 17h5'),
  replay:P('M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5')
});
const emptyN=(t,btn)=>`<div class="emptyn"><img src="nerito.webp" alt="" width="84" height="84" loading="lazy" decoding="async"><p>${t}</p>${btn||''}</div>`;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const prevMonth=()=>{const d=new Date();return ds(new Date(d.getFullYear(),d.getMonth()-1,1)).slice(0,7)};
let instEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e});

/* ---------- onboarding ---------- */
let onbStep=0,onbPlan={inc:'',save:''};
function onbHTML(){const S=onbStep,N=5;
  const dots=`<div class="odots" aria-hidden="true">${Array.from({length:N},(_,i)=>`<i class="${i===S?'on':''}"></i>`).join('')}</div>`;
  const back=S>0?`<button class="obk" data-ob="back" aria-label="Atrás">${ic('left')}</button>`:'';
  let b='';
  if(S===0)b=`<img class="onerito" src="nerito.webp" alt="Nerito, una hucha con forma de saco de monedas" width="168" height="168">
    <h2>¡Hola! Soy Nerito</h2><p>Soy tu hucha. Me cuentas en qué gastas, te ayudo a ahorrar y, de paso, ganas premios.</p>
    <button class="btn" data-ob="next">Empezar</button>${state.sample||!state.tx.length?'<button class="btn ghost" data-ob="sample">Ver la app con datos de ejemplo</button>':''}`;
  else if(S===1)b=`<h2>Así funciona</h2><div class="ofeat">
    <div><span class="ci" style="background:var(--red)">${ic('minus')}</span><p><b>Apunta en segundos</b>Cada gasto o ingreso con su categoría. Yo hago las cuentas.</p></div>
    <div><span class="ci" style="background:var(--gold)">${ic('star')}</span><p><b>Gana XP y monedas</b>Por anotar cada día, cumplir tus presupuestos y terminar el mes ahorrando.</p></div>
    <div><span class="ci" style="background:var(--blue)">${ic('gift2')}</span><p><b>Colecciona stickers</b>Cambia monedas por tiradas en la máquina y completa los álbumes de Nerito.</p></div></div>
    <button class="btn" data-ob="next">Siguiente</button>`;
  else if(S===2)b=`<h2>Tu objetivo de ahorro</h2><p>Con un objetivo al mes sé cuándo felicitarte. Puedes cambiarlo cuando quieras en Planes.</p>
    <label class="flbl" for="ob-inc">¿Cuánto ingresas al mes? (opcional)</label>
    <div class="amt sm"><input id="ob-inc" inputmode="decimal" placeholder="0" value="${esc(onbPlan.inc)}" autocomplete="off"><span>€</span></div>
    <label class="flbl" for="ob-sv">¿Cuánto quieres ahorrar al mes?</label>
    <div class="amt sm"><input id="ob-sv" inputmode="decimal" placeholder="0" value="${esc(onbPlan.save)}" autocomplete="off"><span>€</span></div>
    <div class="quick">${[50,100,200,300].map(v=>`<button type="button" data-obq="${v}">${v} €</button>`).join('')}</div>
    <p class="note" id="ob-tip" aria-live="polite"></p>
    <button class="btn" data-ob="plan">Siguiente</button><button class="btn ghost" data-ob="next">Ahora no</button>`;
  else if(S===3){const H=state.catHide||{};b=`<h2>¿En qué sueles gastar?</h2><p>Toca las categorías que no uses para ocultarlas. Así añadir un gasto es más rápido.</p>
    <div class="ocats">${Object.entries(CAT).filter(([,c])=>c.t==='out').map(([k,c])=>`<button type="button" data-obc="${k}" aria-pressed="${!H[k]}" class="${H[k]?'off':''}"><span class="ci" style="background:${c.c}">${catIc(k)}</span><span>${esc(c.n)}</span></button>`).join('')}</div>
    <button class="btn" data-ob="next">Siguiente</button><button class="linkb" data-ob="excel">¿Vienes de otra app? Sube tu Excel</button>`}
  else b=`<span class="ci obig" style="background:var(--green)">${ic('shield')}</span><h2>Tus datos son tuyos</h2>
    <p>Todo se guarda solo en este dispositivo: sin cuentas, sin bancos y sin anuncios. Guarda una copia de vez en cuando desde Ajustes para no perder nada si cambias de móvil.</p>
    <p class="note"><a href="privacidad.html" target="_blank" rel="noopener">Lee la política de privacidad</a></p>
    <button class="btn qo" data-ob="first">${ic('minus')}Apuntar mi primer gasto</button><button class="btn ghost" data-ob="done">Ir a la app</button>
    <p class="note" style="text-align:center">Tu primer gasto trae una tirada gratis de regalo.</p>`;
  return `<div class="ocard g" role="dialog" aria-modal="true" aria-label="Bienvenida a Nerito">${back}${dots}<div class="obody">${b}</div></div>`}
function showOnb(){let o=$('#onb');if(!o){o=document.createElement('div');o.id='onb';o.className='onb';document.body.append(o)}
  o.innerHTML=onbHTML();o.scrollTop=0;document.body.classList.add('onb-on');obTip();const h=o.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
function hideOnb(){const o=$('#onb');if(o)o.remove();document.body.classList.remove('onb-on')}
function obTip(){const t=$('#ob-tip');if(!t)return;const i=numIn($('#ob-inc').value||'0'),s=numIn($('#ob-sv').value||'0');
  t.textContent=i>0&&s>0?`Eso es un ${Math.round(s/i*100)} % de tus ingresos.${s/i>.5?' ¡Ambicioso!':s/i>=.2?' Un objetivo estupendo.':' Buen comienzo. Lo recomendable es acercarse al 20 %.'}`:i>0?`Una buena meta sería ${f0(Math.max(10,Math.round(i*.2/10)*10))} al mes (el 20 %).`:''}
function startFresh(){const th=state.theme,a=state.a11y,dv=state.dev;state=fresh();state.theme=th;if(a)state.a11y=a;if(dv)state.dev=dv}
function finishOnb(){state.onb=1;state.sample=false;save();hideOnb();render();scrollTo(0,0)}
function firstGift(){open(`<div class="pinbig"><img src="nerito.webp" alt="" width="120" height="120"><h3 style="margin:6px 0 0">¡Primer gasto apuntado!</h3><p class="note">Te regalo una tirada gratis en la máquina de stickers. Cada día que anotes algo ganarás XP y monedas.</p></div>
  <button class="btn" data-x="gift">Abrir mi primer sticker</button><button class="btn ghost" data-act="close">Luego</button>`)}

/* ---------- pistas la primera vez ---------- */
const TIPS={list:'Toca un movimiento para editarlo o deslízalo a la izquierda para borrarlo. Arriba puedes buscar y filtrar por categoría o por fechas.',
  goals:'Los presupuestos ponen un límite al mes por categoría y las huchas guardan dinero para una meta. Si cumples tus presupuestos al acabar el mes, ganas monedas.',
  game:'Tienes una tirada gratis cada día. Las monedas que ganas anotando y ahorrando dan más tiradas, y las repetidas se cambian por tiradas dentro del álbum.'};
const tipHTML=k=>state.onb&&!state.sample&&!(state.tips||{})[k]?`<section class="g card tip"><span class="ci" style="background:var(--gold)">${ic('star')}</span><p><b>Pista</b>${TIPS[k]}</p><button data-tip="${k}">Entendido</button></section>`:'';

/* ---------- objetivo de ahorro mensual ---------- */
function planLine(bal){const p=state.plan;if(!p||!(p.save>0))return '';const pc=Math.max(0,Math.min(100,bal/p.save*100)),ok=bal>=p.save;
  return `<button class="goalline" data-x="plan" aria-label="Objetivo de ahorro: ${f0(Math.max(0,bal))} de ${f0(p.save)}"><span class="gl"><span>Objetivo: ahorrar ${f0(p.save)}</span><b class="${ok?'in':''}">${ok?'¡Conseguido!':Math.round(pc)+' %'}</b></span><span class="bar"><i style="width:${pc}%;${ok?'background:var(--green)':''}"></i></span></button>`}
function planCard(){const p=state.plan,{i,o}=monthSum(today().slice(0,7)),bal=i-o;
  if(!p||!(p.save>0))return `<button class="g card linkcard" data-x="plan"><span class="ci" style="background:var(--green)">${ic('pig')}</span><span><b>Objetivo de ahorro mensual</b><small>Ponte una meta al mes y gana 60 monedas y una tirada al cumplirla</small></span>${ic('right')}</button>`;
  const pc=Math.max(0,Math.min(100,bal/p.save*100)),ok=bal>=p.save;
  return `<section class="g card"><div class="h2"><h2>Objetivo de ahorro</h2><button data-x="plan">Cambiar</button></div><div class="bar"><i style="width:${pc}%;${ok?'background:var(--green)':''}"></i></div><small class="lbl">${ok?`¡Conseguido! Llevas ${f0(bal)} de ${f0(p.save)} este mes.`:`Llevas ${f0(Math.max(0,bal))} de ${f0(p.save)} este mes.`} Si lo cumples al cerrar el mes, ganas 60 monedas y una tirada gratis.</small></section>`}
function planSheet(){const p=state.plan||{};
  open(`<form id="plf"><h3>Objetivo de ahorro mensual</h3><p class="note" style="margin-top:0">Es lo que quieres que te sobre cada mes (ingresos menos gastos).</p>
  <div class="amt"><input id="pl-s" inputmode="decimal" placeholder="0" aria-label="Ahorro al mes en euros" value="${p.save?String(p.save).replace('.',','):''}" autofocus><span>€</span></div>
  <div class="quick">${[50,100,200,300,500].map(v=>`<button type="button" data-plq="${v}">${v} €</button>`).join('')}</div>
  <p class="note" id="err" style="color:var(--red);min-height:1.4em;margin:0"></p>
  <button class="btn" type="submit">Guardar objetivo</button>${p.save?'<button class="btn danger" type="button" data-x="planoff">Quitar objetivo</button>':'<button class="btn ghost" type="button" data-act="close">Cancelar</button>'}</form>`);
  $('#plf').addEventListener('submit',e=>{e.preventDefault();const s=numIn($('#pl-s').value);if(!(s>0)){$('#err').textContent='Escribe una cantidad mayor que cero.';return}
    state.plan=Object.assign({},state.plan||{},{save:s});save();close();render();hap('success');snack(`Objetivo: ahorrar ${f0(s)} al mes`)})}

/* ---------- cierre de mes: premios por ahorrar ---------- */
let pendClose=null;
function monthClose(){if(!state.onb||state.sample)return null;const pm=prevMonth();state.mrew=state.mrew||{};if(state.mrew[pm])return null;
  if(!state.tx.some(t=>t.d.slice(0,7)===pm))return null;
  const {i,o}=monthSum(pm),bal=i-o,L=budList(pm),ok=L.filter(x=>x.sp<=x.b),R=[];let coins=0,free=0;
  if(i>0&&bal>0){R.push(['Mes en positivo',`Te sobraron ${f0(bal)}`,40]);coins+=40}
  if(ok.length){const c=Math.min(ok.length,5)*15;R.push([`${ok.length} de ${L.length} ${L.length===1?'presupuesto cumplido':'presupuestos cumplidos'}`,ok.slice(0,3).map(x=>cat(x.k).n).join(', ')+(ok.length>3?'…':''),c]);coins+=c}
  const p=state.plan;if(p&&p.save>0&&bal>=p.save){R.push(['Objetivo de ahorro cumplido',`Tu meta era ${f0(p.save)}`,60]);coins+=60;free=1}
  state.mrew[pm]={c:coins,f:free,d:today()};state.coins+=coins;state.free=(state.free||0)+free;
  return{pm,R,coins,free,bal,L,show:R.length>0||L.length>0||!!(p&&p.save)}}
function closeSheet(r){const mn=MES[+r.pm.slice(5)-1];
  open(`<div class="pinbig"><img src="nerito.webp" alt="" width="110" height="110"><h3 style="margin:6px 0 0">Cierre de ${mn}</h3>
  <p class="note">${r.coins?'Esto es lo que has ganado ahorrando:':`Esta vez no hay premio${r.bal<0?`: gastaste ${f0(-r.bal)} más de lo que ingresaste`:''}. ¡En ${MES[new Date().getMonth()]} vamos a por ello!`}</p></div>
  ${r.R.map(([t,s,c])=>`<div class="rwrow"><span><b>${t}</b><small>${esc(s)}</small></span><span class="coin">${ic('coin')}+${c}</span></div>`).join('')}
  ${r.free?'<div class="rwrow"><span><b>Tirada gratis</b><small>Por cumplir tu objetivo de ahorro</small></span><span class="coin">+1</span></div>':''}
  <button class="btn" data-act="close" style="margin-top:12px">${r.coins?'¡Genial!':'Entendido'}</button>`);if(r.coins)hap('success')}

/* ---------- tirita de racha ---------- */
const FRZ_COST=60,FRZ_MAX=2;
function applyFreeze(){const t=today(),y=addD(t,-1),A=new Set([...state.act,...(state.frz||[])]);if(A.has(y)||!(state.freeze>0))return 0;
  const past=[...A].filter(d=>d<t).sort();const last=past[past.length-1];if(!last)return 0;
  let run=0,d=last;while(A.has(d)){run++;d=addD(d,-1)}if(run<2)return 0;
  const gap=[];for(let x=addD(last,1);x<=y;x=addD(x,1))gap.push(x);if(!gap.length||gap.length>state.freeze)return 0;
  state.frz=(state.frz||[]).concat(gap).slice(-60);state.freeze-=gap.length;return run}
function frzCard(){const n=state.freeze||0,full=n>=FRZ_MAX;
  return `<section class="g card frz"><span class="ci" style="background:#5ac8fa">${ic('band')}</span><div><b>Tirita de racha</b><small class="lbl">Si un día se te olvida anotar, una tirita salva tu racha sola. Tienes ${n} de ${FRZ_MAX}.</small></div><button data-x="buyfrz" ${full?'disabled':''} aria-label="${full?'Ya tienes el máximo de tiritas':`Comprar una tirita por ${FRZ_COST} monedas`}">${full?'Completo':`${ic('coin')}${FRZ_COST}`}</button></section>`}

/* ---------- logros con progreso ---------- */
const ACHP={first:['n',1],r3:['best',3],r7:['best',7],r30:['best',30],cats5:['cats',5],tx50:['n',50],goal1:['goals',1],lvl5:['L',5],ch3:['chs',3],r14:['best',14],tx100:['n',100],tx250:['n',250],in10:['ins',10],rec1:['recs',1],wrap1:['wraps',1],gacha1:['spins',1],stk10:['stk',10],lvl10:['L',10]};
function achProg(a,c){if(a.id==='stkall'){const g=inCol('bas').length;return[Math.min(c.stkb,g),g]}const p=ACHP[a.id];return p?[Math.min(c[p[0]]||0,p[1]),p[1]]:null}
function achFoot(a,c){if(state.ach[a.id])return `<small>Conseguido · +${a.x} XP</small>`;const p=achProg(a,c);
  return p?`<span class="bar sm"><i style="width:${p[0]/p[1]*100}%"></i></span><small>${p[0]} de ${p[1]} · +${a.x} XP</small>`:`<small>+${a.x} XP</small>`}
function nearCard(c){const L=ACH.filter(a=>!state.ach[a.id]).map(a=>({a,p:achProg(a,c)})).filter(x=>x.p&&x.p[0]>0&&x.p[0]<x.p[1]).sort((x,y)=>y.p[0]/y.p[1]-x.p[0]/x.p[1]).slice(0,2);
  if(!L.length)return '';return `<section class="g card"><div class="h2"><h2>Casi lo tienes</h2><span class="lbl">Logros</span></div>${L.map(({a,p})=>`<div class="ch"><span class="ci">${ic(a.i)}</span><div><div class="h2" style="margin:0"><b>${a.n}</b><span class="lbl">+${a.x} XP</span></div><div class="bar"><i style="width:${p[0]/p[1]*100}%"></i></div><small class="lbl">${a.d} · te ${p[1]-p[0]===1?'falta':'faltan'} ${p[1]-p[0]}</small></div></div>`).join('')}</section>`}

/* ---------- gráficos ---------- */
function donut(parts,total){const R=40,C=2*Math.PI*R;let a=0;
  return `<svg viewBox="0 0 100 100" class="donut" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="none" stroke="var(--fill)" stroke-width="15"/>${parts.map(([,v,col])=>{const l=v/total*C,s=`<circle cx="50" cy="50" r="${R}" fill="none" stroke="${col}" stroke-width="15" stroke-dasharray="${Math.max(.5,l-1.4).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-a).toFixed(2)}" transform="rotate(-90 50 50)"/>`;a+=l;return s}).join('')}</svg>`}
function spendCard(){const byC={};let o=0;for(const t of state.tx)if(t.t==='out'&&t.d.slice(0,7)===month){byC[t.c]=(byC[t.c]||0)+t.a;o+=t.a}
  const cats=Object.entries(byC).sort((a,b)=>b[1]-a[1]);
  if(!cats.length)return `<section class="g card"><div class="h2"><h2>En qué gastas</h2></div>${emptyN('Sin gastos este mes. ¡Tu hucha está tranquila!')}</section>`;
  const top=cats.slice(0,6),rest=cats.slice(6).reduce((s,c)=>s+c[1],0),parts=top.map(([k,v])=>[k,v,cat(k).c]);if(rest)parts.push(['',rest,'#8e8e93']);
  return `<section class="g card"><div class="h2"><h2>En qué gastas</h2><span class="lbl">Toca para ver</span></div>
  <div class="dwrap"><div class="dbox">${donut(parts,o)}<b>${f0(o)}<small>gastado</small></b></div>
  <div class="dleg">${parts.map(([k,v,col])=>k?`<button class="dl" data-fcat="${k}" aria-label="Ver gastos de ${esc(cat(k).n)}"><i style="background:${col}"></i><span>${esc(cat(k).n)}</span><b class="num">${f0(v)}</b></button>`:`<div class="dl"><i style="background:${col}"></i><span>Resto</span><b class="num">${f0(v)}</b></div>`).join('')}</div></div></section>`}
function trendCard(){const [y,m]=month.split('-').map(Number),D=[];for(let k=5;k>=0;k--){const x=ds(new Date(y,m-1-k,1)).slice(0,7);D.push({m:x,...monthSum(x)})}
  if(D.filter(x=>x.i||x.o).length<2)return '';const mx=Math.max(1,...D.map(x=>Math.max(x.i,x.o))),wo=D.filter(x=>x.o),av=wo.reduce((s,x)=>s+x.o,0)/Math.max(1,wo.length);
  return `<section class="g card"><div class="h2"><h2>Últimos 6 meses</h2><span class="lbl">Gasto medio ${f0(av)}</span></div>
  <div class="trend">${D.map(x=>`<button data-gom="${x.m}" class="${x.m===month?'on':''}" aria-label="${MES[+x.m.slice(5)-1]}: ingresos ${f0(x.i)}, gastos ${f0(x.o)}"><span class="tb"><i class="ti" style="height:${(x.i/mx*100).toFixed(1)}%"></i><i class="to" style="height:${(x.o/mx*100).toFixed(1)}%"></i></span><small>${MES[+x.m.slice(5)-1].slice(0,3)}</small></button>`).join('')}</div>
  <div class="tleg"><span><i class="ti"></i>Ingresos</span><span><i class="to"></i>Gastos</span><span class="lbl">Toca un mes para verlo</span></div></section>`}

/* ---------- filtros de movimientos ---------- */
let fcat='',per='all';
function perOk(d){if(per==='all')return true;const cm=today().slice(0,7);if(per==='m')return d.slice(0,7)===cm;if(per==='pm')return d.slice(0,7)===prevMonth();
  if(per==='3m'){const n=new Date();return d>=ds(new Date(n.getFullYear(),n.getMonth()-2,1))}return d.slice(0,7)===per}
function filterBar(all,qq){const used=new Set(state.tx.map(t=>t.c)),PER=[['all','Todas las fechas'],['m','Este mes'],['pm','Mes pasado'],['3m','Últimos 3 meses']];
  if(/^\d{4}-\d{2}$/.test(per))PER.push([per,`${MES[+per.slice(5)-1]} ${per.slice(0,4)}`]);
  const si=all.filter(t=>t.t==='in').reduce((s,t)=>s+t.a,0),so=all.filter(t=>t.t==='out').reduce((s,t)=>s+t.a,0);
  return `<div class="fbar"><select id="fcat" aria-label="Filtrar por categoría"><option value="">Todas las categorías</option>${Object.entries(CAT).filter(([k])=>used.has(k)).map(([k,c])=>`<option value="${k}" ${fcat===k?'selected':''}>${esc(c.n)}${c.t==='in'?' (ingreso)':''}</option>`).join('')}</select>
  <select id="fper" aria-label="Filtrar por fechas">${PER.map(([k,l])=>`<option value="${k}" ${per===k?'selected':''}>${l}</option>`).join('')}</select>${multiAc()||facc?`<select id="facc" aria-label="Filtrar por cuenta" style="grid-column:1/-1"><option value="">Todas las cuentas</option>${state.accts.map(a=>`<option value="${esc(a.id)}" ${facc===a.id?'selected':''}>${esc(a.n)}</option>`).join('')}</select>`:''}</div>
  ${fcat||facc||per!=='all'||qq||filt!=='all'?`<div class="fsum"><span>${all.length} ${all.length===1?'movimiento':'movimientos'}${so?` · <b class="out">−${f(so)}</b>`:''}${si?` · <b class="in">+${f(si)}</b>`:''}</span><button data-x="fclear">Quitar filtros</button></div>`:''}`}

/* ---------- sugerir categoría por palabras ---------- */
const KW=[[/mercadona|carrefour|lidl|aldi|\bdia\b|eroski|alcampo|consum|hipercor|supermercado|\bsuper\b|compra semanal|fruteria|carniceria|panaderia|pescaderia/,'super'],
  [/restaurante|\bbar\b|cafe|cerveza|\bmenu\b|cena|comida|almuerzo|burger|pizza|kebab|sushi|glovo|just ?eat|uber ?eats|desayuno|tapas|vermut|brunch/,'comida'],
  [/gasolina|diesel|repsol|cepsa|\bmetro\b|\bbus\b|autobus|renfe|\btaxi\b|cabify|parking|peaje|abono|\btren\b|vuelo|bicing|itv|taller/,'transporte'],
  [/alquiler|hipoteca|\bluz\b|\bagua\b|\bgas\b|internet|fibra|comunidad|ikea|leroy|limpieza|butano/,'casa'],
  [/cine|concierto|teatro|padel|museo|videojuego|steam|playstation|entradas|fiesta|copas|discoteca|bolos|escape/,'ocio'],
  [/zara|amazon|\bropa\b|zapatillas|primark|decathlon|corte ingles|shein|aliexpress|mango|regalo/,'compras'],
  [/farmacia|medico|dentista|fisio|optica|hospital|analisis|psicolog/,'salud'],
  [/netflix|spotify|\bhbo\b|\bmax\b|disney|icloud|prime|youtube|\bmovil\b|telefono|suscripcion|chatgpt|gimnasio|\bgym\b|patreon|xbox|game pass/,'subs'],
  [/nomina|sueldo|salario|\bpaga\b/,'nomina'],[/bizum|regalo|cumple|abuel|aguinaldo/,'regalo'],
  [/wallapop|vinted|venta|freelance|factura|extra|devolucion|reembolso/,'extra'],[/dividendo|interes|inversion|cripto|fondo/,'invers']];
function kwCat(v,ty){const H=state.catHide||{};const hit=KW.find(([r,k])=>CAT[k]&&CAT[k].t===ty&&!H[k]&&r.test(v));return hit?hit[1]:null}

/* ---------- avisos en Inicio: copia e instalar ---------- */
function homeNudges(){const it=[];if(state.sample)return '';
  const days=state.lastBackup?Math.round((pd(today())-pd(state.lastBackup))/864e5):999;
  if(state.tx.length>=15&&days>=30&&state.bkHide!==today().slice(0,7))it.push(`<section class="g card nudge"><span class="ci" style="background:var(--green)">${ic('shield')}</span><p><b>Guarda una copia</b>${state.lastBackup?`Tu última copia es de hace ${days} días.`:'Aún no tienes ninguna copia.'} Tus datos solo están en este móvil. Guárdala en Archivos o iCloud.</p><div class="nb"><button data-act="export">Guardar</button><button data-x="bkhide" class="sec">Luego</button></div></section>`);
  if(!isStandalone()&&!state.installHide&&matchMedia('(pointer:coarse)').matches)it.push(`<section class="g card nudge"><span class="ci" style="background:var(--blue)">${ic('phone')}</span><p><b>Instala Nerito</b>Tenlo en tu pantalla de inicio como una app más: a pantalla completa y también sin conexión.</p><div class="nb"><button data-x="install">Cómo</button><button data-x="insthide" class="sec">Ahora no</button></div></section>`);
  return it.join('')}
function installSheet(){if(instEvt){instEvt.prompt();instEvt.userChoice.finally(()=>{instEvt=null});return}
  open(`<h3>Instalar Nerito</h3>${isIOS?`<ol class="steps"><li>Abre esta página en <b>Safari</b>.</li><li>Toca el botón <b>Compartir</b> (el cuadrado con una flecha hacia arriba).</li><li>Baja y elige <b>Añadir a pantalla de inicio</b>.</li><li>Toca <b>Añadir</b>. Nerito aparecerá con su icono junto a tus apps.</li></ol>`:`<ol class="steps"><li>Abre el menú del navegador (los tres puntos ⋮).</li><li>Elige <b>Instalar aplicación</b> o <b>Añadir a pantalla de inicio</b>.</li><li>Confirma. Nerito aparecerá junto a tus apps.</li></ol>`}
  <p class="note">Instalada se abre a pantalla completa, funciona sin conexión y tus datos siguen en el móvil.</p><button class="btn" data-act="close">Entendido</button>`)}

/* ---------- bloqueo con código y Face ID ---------- */
const LK=K+'-lock';
const getLock=()=>{try{return JSON.parse(localStorage.getItem(LK)||'null')}catch(e){return null}};
async function hashPin(pin,salt){const s=salt+':'+pin;try{if(crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}
  let h=5381;for(const ch of s)h=((h*33)^ch.charCodeAt(0))>>>0;return 'x'+h.toString(16)}
let pinBuf='',pinMode=null,pinFirst='',hiddenAt=0,bioOK=false,pinBusy=false,bioWait=false,bioBusy=false;
(async()=>{try{bioOK=!!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch(e){}})();
function showLock(mode){pinMode=mode;pinBuf='';pinFirst='';let o=$('#lock');
  if(!o){o=document.createElement('div');o.id='lock';o.className='lock';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Código de Nerito');document.body.append(o)}
  const L=getLock();bioWait=mode==='unlock'&&!!(L&&L.cred&&window.PublicKeyCredential);document.body.classList.add('lock-on');paintLock();if(bioWait)bioUnlock()}
function paintLock(msg,bad){const o=$('#lock');if(!o)return;const L=getLock(),bio=pinMode==='unlock'&&L&&L.cred&&window.PublicKeyCredential;
  if(bioWait){o.innerHTML=`<div class="lkbox"><img src="nerito.webp" alt="" width="96" height="96"><h2>Nerito está cerrado</h2><p class="note" aria-live="assertive">Mira a tu iPhone para abrir con Face ID</p><span class="faceid" aria-hidden="true">${ic('lock')}</span><button class="linkb" data-pk="code">Usar código</button></div>`;return}
  const T=pinMode==='unlock'?['Nerito está cerrado','Escribe tu código']:pinMode==='set1'?['Elige un código','4 números que solo sepas tú']:['Repite el código','Para confirmarlo'];
  o.innerHTML=`<div class="lkbox"><img src="nerito.webp" alt="" width="96" height="96"><h2>${T[0]}</h2><p class="note" aria-live="assertive">${msg||T[1]}</p>
  <div class="pdots ${bad?'shake':''}" aria-label="${pinBuf.length} de 4 números">${[0,1,2,3].map(i=>`<i class="${i<pinBuf.length?'on':''}"></i>`).join('')}</div>
  <div class="pkeys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-pk="${n}">${n}</button>`).join('')}${bio?`<button data-pk="bio" aria-label="Usar Face ID o huella">${ic('lock')}</button>`:'<span></span>'}<button data-pk="0">0</button><button data-pk="del" aria-label="Borrar">⌫</button></div>
  ${bio?'<button class="btn" data-pk="bio" style="max-width:280px;margin-top:14px">Abrir con Face ID</button>':''}${pinMode==='unlock'?'<button class="linkb" data-pk="forgot">¿Has olvidado el código?</button>':'<button class="linkb" data-pk="cancel">Cancelar</button>'}</div>`}
function hideLock(){const o=$('#lock');if(o)o.remove();document.body.classList.remove('lock-on');pinMode=null;if(pendClose){const r=pendClose;pendClose=null;setTimeout(()=>closeSheet(r),300)}}
async function pinKey(k){const L=getLock();
  if(k==='del'){pinBuf=pinBuf.slice(0,-1);paintLock();return}
  if(k==='cancel'){hideLock();openSettings();return}
  if(k==='bio'){bioUnlock();return}
  if(k==='code'){bioWait=false;paintLock();return}
  if(k==='forgot'){paintLock('Sin el código no se puede abrir. Si borras la app perderás los datos que no tengas en una copia.');return}
  if(pinBusy||pinBuf.length>=4)return;pinBuf+=k;hap();paintLock();if(pinBuf.length<4)return;
  const p=pinBuf;pinBusy=true;
  try{if(pinMode==='unlock'){if(L&&await hashPin(p,L.s)===L.h){hideLock();hap('success')}else{pinBuf='';hap('heavy');paintLock('Código incorrecto',1)}}
  else if(pinMode==='set1'){pinFirst=p;pinBuf='';pinMode='set2';setTimeout(()=>paintLock(),150)}
  else if(pinMode==='set2'){if(p!==pinFirst){pinMode='set1';pinBuf='';paintLock('No coincidían. Prueba otra vez',1);return}
    const s=nid();localStorage.setItem(LK,JSON.stringify({s,h:await hashPin(p,s)}));hideLock();openSettings();hap('success');snack('Código activado. Nerito se cerrará al salir un rato de la app')}}
  finally{pinBusy=false}}
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function bioSet(on){const L=getLock();if(!L)return;if(!on){delete L.cred;localStorage.setItem(LK,JSON.stringify(L));openSettings();snack('Face ID o huella desactivados');return}
  try{const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Nerito'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'Nerito',displayName:'Nerito'},
    pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
    L.cred=b64(c.rawId);localStorage.setItem(LK,JSON.stringify(L));snack('Face ID o huella activados')}catch(e){snack('No se pudo activar. Puedes seguir usando el código')}openSettings()}
/* Face ID salta solo al abrir; si iOS lo cancela o falla, aparece el teclado del código con un botón para reintentar */
async function bioUnlock(){const L=getLock();if(!L||!L.cred||pinMode!=='unlock'||bioBusy)return;bioBusy=true;
  try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:ub64(L.cred),transports:['internal']}],userVerification:'required',timeout:60000}});bioWait=false;hideLock();hap('success')}
  catch(e){bioWait=false;if(pinMode==='unlock')paintLock('Escribe tu código o vuelve a probar Face ID')}finally{bioBusy=false}}
function securityHTML(){const L=getLock();
  return `<div class="sgh">Seguridad</div><section class="g card slist">
  <label class="tog srow"><input type="checkbox" data-lock ${L?'checked':''}><span></span><div><b>Bloquear con código</b><br><small class="lbl">Pide un código de 4 números al abrir Nerito</small></div></label>
  ${L&&bioOK?`<label class="tog srow"><input type="checkbox" data-bio ${L.cred?'checked':''}><span></span><div><b>Usar Face ID o huella</b><br><small class="lbl">Para abrir sin escribir el código</small></div></label>`:''}</section>`}
function moreHTML(){const L=(ico,t,sub,attr,col)=>`<button class="srow" ${attr}><span class="ci" style="background:${col}">${ic(ico)}</span><span><b>${t}</b><small>${sub}</small></span>${ic('right')}</button>`;
  return `<div class="sgh">Más</div><section class="g card slist">
  ${L('pig','Objetivo de ahorro',state.plan&&state.plan.save?`${f0(state.plan.save)} al mes`:'Sin objetivo','data-x="plan"','var(--green)')}
  ${isStandalone()?'':L('phone','Instalar en el móvil','Añádela a tu pantalla de inicio','data-x="install"','var(--blue)')}
  ${L('replay','Ver la bienvenida otra vez','Cómo funciona Nerito','data-x="onbagain"','#ff9f0a')}
  <a class="srow" href="privacidad.html" target="_blank" rel="noopener" style="color:inherit;font-weight:inherit;text-decoration:none"><span class="ci" style="background:#8e8e93">${ic('doc')}</span><span><b>Privacidad y aviso legal</b><small>Qué datos guarda Nerito y cómo funcionan los premios</small></span>${ic('right')}</a></section>`}

/* ---------- cada día: tirita y cierre de mes ---------- */
function dayCheck(){if(!state.onb||state.sample)return;let ch=false;const fz=applyFreeze();
  if(fz){ch=true;toast(`${ic('band','flame')}<span>Una tirita ha salvado tu racha de ${fz} días</span>`,'lv')}
  if(betCheck())ch=true;
  const r=monthClose();if(r)ch=true;if(ch){checkAll();save();render()}
  if(r&&r.show){if(pinMode)pendClose=r;else setTimeout(()=>{if(pinMode){pendClose=r;return}closeSheet(r)},fz?2600:400)}}
function initExtras(){if(!state.onb){onbStep=0;showOnb();return}if(getLock())showLock('unlock');setTimeout(dayCheck,600);xmT=setTimeout(xmAuto,1600);nyT=setTimeout(nyAuto,1600)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();return}
  if(hiddenAt&&getLock()&&!pinMode&&state.onb&&Date.now()-hiddenAt>60000)showLock('unlock');if(hiddenAt)dayCheck()});

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-ob],[data-obq],[data-obc],[data-tip],[data-fcat],[data-gom],[data-x],[data-plq],[data-pk]');if(!b)return;const d=b.dataset;
  if(d.pk){pinKey(d.pk);return}
  if(d.ob){hap();const a=d.ob;
    if(a==='back'){onbStep=Math.max(0,onbStep-1);showOnb()}
    else if(a==='sample'){if(!state.sample&&state.tx.length)return;if(!state.sample)sample();state.onb=1;save();hideOnb();render();snack('Estás viendo datos de ejemplo')}
    else if(a==='next'){if(onbStep===0&&state.sample)startFresh();onbStep++;showOnb()}
    else if(a==='plan'){const i=numIn($('#ob-inc').value||'0'),s=numIn($('#ob-sv').value||'0');onbPlan={inc:$('#ob-inc').value,save:$('#ob-sv').value};if(s>0||i>0)state.plan={inc:i>0?i:0,save:s>0?s:0};onbStep++;showOnb()}
    else if(a==='excel'){finishOnb();prevTab='home';tab='settings';render();const f=$('#xlf');if(f){f.value='';f.click()}xlLib().catch(()=>{})}
    else if(a==='done')finishOnb();
    else if(a==='first'){state.onbFirst=1;finishOnb();openTx(null,'out')}
    return}
  if(d.obq){$('#ob-sv').value=d.obq;obTip();hap();return}
  if(d.plq){$('#pl-s').value=d.plq;hap();return}
  if(d.obc){const k=d.obc,H=state.catHide=state.catHide||{};if(H[k])delete H[k];else{const vis=Object.keys(CAT).filter(x=>CAT[x].t==='out'&&!H[x]);if(vis.length<=2){snack('Deja al menos dos categorías');return}H[k]=1;if(state.catPin)delete state.catPin[k]}
    b.classList.toggle('off',!!H[k]);b.setAttribute('aria-pressed',String(!H[k]));hap();return}
  if(d.tip){state.tips=state.tips||{};state.tips[d.tip]=1;save();render();return}
  if(d.fcat){fcat=d.fcat;facc='';per=month===today().slice(0,7)?'m':month;filt='all';q='';tab='list';hap();render();scrollTo(0,0);return}
  if(d.gom){month=d.gom;hap();render();return}
  const x=d.x;if(!x)return;
  if(x==='plan')planSheet();
  else if(x==='planoff'){delete state.plan;save();close();render();snack('Objetivo de ahorro quitado')}
  else if(x==='gift'){close();tab='game';sub='stk';render();scrollTo(0,0)}
  else if(x==='buyfrz'){if((state.freeze||0)>=FRZ_MAX)return;if(state.coins<FRZ_COST){snack(`Te faltan ${FRZ_COST-state.coins} monedas`);return}state.coins-=FRZ_COST;state.freeze=(state.freeze||0)+1;save();render();hap('success');toast(`${ic('band')}<span>Tirita guardada. Tienes ${state.freeze}</span>`)}
  else if(x==='fclear'){fcat='';facc='';per='all';filt='all';q='';render()}
  else if(x==='bkhide'){state.bkHide=today().slice(0,7);save();render()}
  else if(x==='insthide'){state.installHide=1;save();render()}
  else if(x==='install')installSheet();
  else if(x==='onbagain'){onbStep=1;showOnb()}
  else if(x==='priv')window.open('privacidad.html','_blank','noopener');
});
document.addEventListener('input',e=>{if(e.target.id==='ob-inc'||e.target.id==='ob-sv')obTip()});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='fcat'){fcat=t.value;render()}
  else if(t.id==='fper'){per=t.value;render()}
  else if(t.matches('[data-lock]')){if(t.checked)showLock('set1');else{localStorage.removeItem(LK);openSettings();snack('Código desactivado')}}
  else if(t.matches('[data-bio]'))bioSet(t.checked);
});

document.addEventListener('click',e=>{
  const b=e.target.closest('button,[data-q]');
  if(e.target===scrim){close();return}
  if(!b)return;const d=b.dataset;
  if(d.adv){advClaim(+d.adv);return}
  if(d.act==='advent'){openAdvent();return}
  if(d.act==='spingo'){tab='game';sub='stk';render();scrollTo(0,0);hap();return}
  if(d.act==='adventgo'){tab='game';sub='stk';try{localStorage.setItem(K+'-sub','stk')}catch(_){}render();scrollTo(0,0);openAdvent();return}
  if(d.tab){if(d.tab===tab&&b.closest('#tabs')){scrollTo({top:0,behavior:'smooth'});return}tab=d.tab;hap();render();scrollTo(0,0)}
  else if(d.m){const [y,m]=month.split('-').map(Number);const nm=ds(new Date(y,m-1+(+d.m),1)).slice(0,7);if(nm<=today().slice(0,7)){month=nm;render()}}
  else if(d.edit)openTx(d.edit);
  else if(d.f){filt=d.f;render()}
  else if(d.pin)pinSheet(d.pin);
  else if(d.sub){sub=d.sub;close();render();const gt=d.goto&&document.getElementById(d.goto);gt?gt.scrollIntoView({behavior:'smooth'}):scrollTo(0,0)}
  else if(d.wrap)openWrap(d.wrap);
  else if(d.stk){const x=STK.find(z=>z.id===d.stk);if(x&&state.stk[x.id])open(`<div class="pinbig">${stkSvg(x,1,170)}<h3 style="margin:8px 0 0">${x.n}</h3><span class="rare" style="background:${RARS[x.r].col}">${RARS[x.r].n}</span><p class="note"><span class="pvcnt" style="background:var(--fill);color:var(--ink)">×${state.stk[x.id]}</span></p></div><button class="btn ghost" data-act="close">Cerrar</button>`)}
  else if(d.rdel){state.rec=state.rec.filter(r=>r.id!==d.rdel);save();render();recSheet();snack('Recurrente eliminado. Lo ya anotado se queda.')}
  else if(d.act==='recs')recSheet();
  else if(d.pet!==undefined){petTap++;petReact=null;render();const h=$('.petimg');if(h&&h._rig)NeritoRig.tap(h._rig)}
  else if(d.act==='spin')spin();
  else if(d.act==='spin10')spin10();
  else if(d.act==='book'){close();openBook(0)}
  else if(d.book){openBook(0,d.book)}
  else if(d.mach){if(mach!==d.mach){mach=d.mach;try{localStorage.setItem('hucha-v1-mach',mach)}catch(e){}render()}}
  else if(d.dev)devAct(d.dev);
  else if(d.act==='spin2'){close();setTimeout(spin,250)}
  else if(d.add)openTx(null,d.add);
  else if(d.act==='settings')openSettings();
  else if(d.act==='sback'){tab=prevTab==='settings'?'home':prevTab;render();scrollTo(0,0)}
  else if(d.act==='gobud'){tab='goals';render();scrollTo(0,0)}
  else if(d.feat!==undefined){state.feat=state.feat===d.feat?'':d.feat;save();close();render();snack(state.feat?'Pin destacado en Inicio':'Pin quitado de Inicio')}
  else if(d.acc){if(themeLocked(d.acc)){sub='shop';tab='game';render();scrollTo(0,0);shopBuy=d.acc;shopCheckout();return}state.theme.acc=d.acc;save();openSettings()}
  else if(d.mode){state.theme.mode=d.mode;save();openSettings()}
  else if(d.del){delTx(d.del);close()}
  else if(d.give)giveSheet(d.give);
  else if(d.gedit)goalSheet(d.gedit);
  else if(d.gdel){state.goals=state.goals.filter(g=>g.id!==d.gdel);save();close();render();snack('Hucha eliminada')}
  else if(d.q){$('#c-a').value=d.q}
  else if(d.act==='close')close();
  else if(d.act==='newgoal')goalSheet();
  else if(d.act==='undo'){if(lastUndo){lastUndo();lastUndo=null;hap()}$('#snackbox').innerHTML=''}
  else if(d.act==='reset'){const th=state.theme;state=fresh();state.theme=th;save();render();onbStep=0;showOnb()}
  else if(d.act==='wipe'){if(Date.now()-wipeArm<4000){const th=state.theme;state=fresh();state.theme=th;try{localStorage.removeItem(LK)}catch(_){}save();close();render();snack('Datos borrados');onbStep=0;showOnb()}else{wipeArm=Date.now();b.textContent='Toca otra vez para borrar'}}
  else if(d.act==='export')exportBackup();
  else if(d.act==='import'){const f=$('#impf');if(f){f.value='';f.click()}}
  else if(d.act==='xlout')exportXlsx();
  else if(d.act==='newbud')openBud();
  else if(d.bud)openBudTx(d.bud)
  else if(d.budedit)openBud(d.budedit)
  else if(d.budel){const n=cat(d.budel).n;if(state.budgets)delete state.budgets[d.budel];if(state.budRoll)delete state.budRoll[d.budel];if(state.budOnce)delete state.budOnce[d.budel];save();close();render();snack(`Presupuesto de ${n} quitado`)}
  else if(d.act==='newcat'){const pn=$('#ncat');if(pn){pn.hidden=!pn.hidden;if(!pn.hidden)setTimeout(()=>{$('#nc-n').focus();pn.scrollIntoView({block:'nearest',behavior:'smooth'})},50)}}
  else if(d.emo){const i=$('#nc-e');if(i)i.value=d.emo;document.querySelectorAll('.emosug button').forEach(x=>x.classList.toggle('on',x===b))}
  else if(d.act==='mkcat')mkCat();
  else if(d.cpa){const pop=b.closest('.cpop'),k=pop.dataset.k;pop.remove();
    if(d.cpa==='hide'){const H=state.catHide=state.catHide||{};if(!H[k]){const ty=CAT[k].t,vis=Object.keys(CAT).filter(x=>CAT[x].t===ty&&!H[x]);if(vis.length<=1){snack('Deja al menos una categoría visible');return}H[k]=1;if(state.catPin)delete state.catPin[k];snack(`${CAT[k].n} oculta`)}else{delete H[k];snack(`${CAT[k].n} visible`)}save();chipsRefresh();cpRef();hap()}
    else if(d.cpa==='pin'){const P=state.catPin=state.catPin||{};if(P[k])delete P[k];else{P[k]=1;if(state.catHide)delete state.catHide[k]}save();chipsRefresh(k);cpRef();hap();snack(P[k]?`${CAT[k].n} en favoritas`:`${CAT[k].n} fuera de favoritas`)}
    else{const sl=$('#cedit-slot');if(sl){sl.innerHTML=ceditPanel(k);setTimeout(()=>{$('#ce-n').focus();sl.scrollIntoView({block:'nearest',behavior:'smooth'})},50)}}}
  else if(d.cedit){const sl=$('#cedit-slot');if(sl){sl.innerHTML=ceditPanel(d.cedit);setTimeout(()=>{sl.scrollIntoView({block:'center',behavior:'smooth'});$('#ce-n').focus({preventScroll:true})},50)}}
  else if(d.emo2){$('#ce-e').value=d.emo2}
  else if(d.cpc){document.querySelectorAll('.cpal button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)})}
  else if(d.act==='cecancel'){const sl=$('#cedit-slot');if(sl)sl.innerHTML=''}
  else if(d.act==='cesave'){const box=$('#cedit'),k=box.dataset.k,col=(box.querySelector('.cpal .on')||{}).dataset;if(!cleanName($('#ce-n').value)){$('#ce-n').focus();return}
    editCat(k,$('#ce-n').value,$('#ce-e').value,col&&col.cpc);save();render();if($('#txf'))chipsRefresh(k);else refreshCats();hap('success');snack('Categoría actualizada')}
  else if(d.act==='morecats'){const r=b.parentElement.querySelector('.chrest');if(r){r.hidden=!r.hidden;b.classList.toggle('open',!r.hidden);b.setAttribute('aria-expanded',!r.hidden);b.querySelector('.mt').textContent=r.hidden?`Más (${r.querySelectorAll('label.chip').length})`:'Menos'}}
  else if(d.cty){catTy=d.cty;refreshCats()}
  else if(d.cpin){state.catPin=state.catPin||{};if(state.catPin[d.cpin])delete state.catPin[d.cpin];else state.catPin[d.cpin]=1;save();refreshCats();hap()}
  else if(d.chide){const k=d.chide,H=state.catHide=state.catHide||{};if(!H[k]){const ty=CAT[k].t,vis=Object.keys(CAT).filter(x=>CAT[x].t===ty&&!H[x]);if(vis.length<=1){snack('Deja al menos una categoría visible');return}H[k]=1;if(state.catPin)delete state.catPin[k]}else delete H[k];save();refreshCats();hap()}
  else if(d.act==='cats'){catTy='out';close();open(vCats())}
  else if(d.delcat){const c=CAT[d.delcat];if(!c)return;if(b.dataset.arm&&Date.now()-b.dataset.arm<4000){delCat(d.delcat);save();render();close();open(vCats());snack(`Categoría ${c.n} borrada`)}else{b.dataset.arm=Date.now();b.textContent='¿Seguro?'}}
  else if(d.act==='xlin'){const f=$('#xlf');if(f){f.value='';f.click()}xlLib().catch(()=>{})}
  else if(d.act==='xlrep')applyXl('rep');
  else if(d.act==='xlmerge')applyXl('merge');
});

document.addEventListener('change',e=>{if(e.target.matches('[data-a11y]')){state.a11y=state.a11y||{};state.a11y[e.target.dataset.a11y]=e.target.checked;save();applyA11y();hap();return}if(e.target.matches('[data-devtog]')){state.dev=e.target.checked;save();openSettings();snack(state.dev?'Modo desarrollador activado':'Modo desarrollador desactivado')}});
document.addEventListener('input',e=>{if(e.target.id==='q'){q=e.target.value;const pos=e.target.selectionStart;render();const n=$('#q');n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
{const nr=state.upd>0?applyRec():0;if(nr)snack(nr===1?'Se anotó 1 movimiento recurrente':`Se anotaron ${nr} movimientos recurrentes`);if(state.upd>0&&(checkAll()||nr))save();}
render();
sync();
initExtras();
/* al abrir desde una notificación */
{const u=new URLSearchParams(location.search);if(u.has('add')||u.has('go')){try{history.replaceState(null,'',location.pathname)}catch(e){}
  setTimeout(()=>{if(u.get('go')==='stats')openStats();else if(u.get('go')==='xmas')xmAuto();else if(u.get('go')==='ny')nyGo();else{const b=document.querySelector('[data-add="out"]');if(b)b.click()}},350)}}
}
