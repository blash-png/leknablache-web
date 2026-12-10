/* Rozwijanie skrótów w całej aplikacji.
   Słownik: nauka/skroty.json  { "SKRÓT": [ {p:"polska nazwa", e:"nazwa angielska (opcjonalnie)", k:["słowa","kontekstu"], d:1 (domyślne)} ] }
   - skrót z jednym znaczeniem bez "k" rozwija się zawsze,
   - przy kilku znaczeniach wybieramy to, którego słowa kontekstu występują w otoczeniu (pytanie, opcje, omówienie, karta);
     jeśli kontekst nie rozstrzyga, pokazujemy możliwe znaczenia z wyraźną informacją, że tu nie da się wybrać jednego.
   - pytanie może mieć własne rozwinięcia (pole "sk" w omówieniu), podawane przez window.LNB_ABCTX(id).
   Obsługa: kliknięcie/dotknięcie, Enter/Spacja na skrócie (to przycisk), Esc zamyka, klik poza zamyka. */
(function(){
  "use strict";
  let G=null,RE=null;
  const SKIP=new Set(['SCRIPT','STYLE','BUTTON','A','INPUT','TEXTAREA','SELECT','OPTION','svg','SVG','CODE','NOSCRIPT','TITLE','H1']);
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const css=document.createElement('style');
  css.textContent=`button.ab{all:unset;cursor:help;border-bottom:1.5px dotted currentColor;text-decoration:none;border-radius:3px}
button.ab:focus-visible{outline:2px solid #8DB8FF;outline-offset:2px}
button.ab[aria-expanded="true"]{background:rgba(43,107,224,.35)}
#abpop{position:fixed;z-index:9999;max-width:min(340px,calc(100vw - 24px));background:#213856;color:#F2F7FD;border:1px solid #2B6BE0;border-radius:12px;padding:10px 12px;font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.45)}
#abpop b{display:block;font-size:15px;margin-bottom:2px}#abpop .en{color:#BCCBDE;font-size:13px}#abpop .amb{color:#FFB84D;font-size:12.5px;margin-top:4px}#abpop ul{margin:4px 0 0;padding-left:18px}`;
  document.head.appendChild(css);
  const pop=document.createElement('div');pop.id='abpop';pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','false');pop.hidden=true;pop.dataset.noab='1';
  let openBtn=null;

  function build(){
    const keys=Object.keys(G).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    if(!keys.length)return;
    RE=new RegExp('(^|[^\\p{L}\\p{N}])('+keys.join('|')+')(?=$|[^\\p{L}\\p{N}])','gu');
  }
  function ctxOf(node){
    const el=node.nodeType===1?node:node.parentElement;
    const c=el&&el.closest('[data-abctx]');
    if(c){
      const id=c.dataset.abctx;
      if(id&&window.LNB_ABCTX){const r=window.LNB_ABCTX(id);if(r)return r}
      return {t:c.textContent.toLowerCase(),sk:null};
    }
    const card=el&&el.closest('.card,section,article,.box,main');
    return {t:(card?card.textContent:'').toLowerCase(),sk:null};
  }
  function resolve(k,ctx){
    if(ctx.sk&&ctx.sk[k])return {one:{p:ctx.sk[k]}};
    const L=G[k];if(!L||!L.length)return null;
    if(L.length===1&&!L[0].k)return {one:L[0]};
    const hit=L.filter(s=>s.k&&s.k.some(w=>ctx.t.includes(w.toLowerCase())));
    if(hit.length===1)return {one:hit[0]};
    if(!hit.length){const d=L.filter(s=>s.d);if(d.length===1)return {one:d[0]};if(L.length===1)return null}
    return {many:hit.length?hit:L};
  }
  function wrapText(tn){
    const s=tn.nodeValue;if(!s||s.length<2||!/[A-ZĄĆĘŁŃÓŚŹŻ]{2}|[A-Z][a-z]*[A-Z]/.test(s))return;
    RE.lastIndex=0;if(!RE.test(s))return;RE.lastIndex=0;
    const ctx=ctxOf(tn);let m,last=0,frag=null;
    while((m=RE.exec(s))){
      const k=m[2],st=m.index+m[1].length,r=resolve(k,ctx);
      if(!r)continue;
      frag=frag||document.createDocumentFragment();
      if(st>last)frag.appendChild(document.createTextNode(s.slice(last,st)));
      const b=document.createElement('button');b.type='button';b.className='ab';b.textContent=k;
      b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
      if(r.one){b.dataset.p=r.one.p;if(r.one.e)b.dataset.e=r.one.e;b.setAttribute('aria-label',k+': '+r.one.p+' (pokaż rozwinięcie)')}
      else{b.dataset.m=JSON.stringify(r.many.map(x=>[x.p,x.e||''])) ;b.setAttribute('aria-label',k+': skrót wieloznaczny (pokaż możliwe znaczenia)')}
      frag.appendChild(b);last=st+k.length;
    }
    if(!frag)return;
    if(last<s.length)frag.appendChild(document.createTextNode(s.slice(last)));
    tn.parentNode.replaceChild(frag,tn);
  }
  function scan(root){
    if(!RE||!root)return;
    if(root.nodeType===3){const p=root.parentElement;if(p&&ok(p))wrapText(root);return}
    if(root.nodeType!==1||!ok(root))return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>ok(n.parentElement)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
    const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(wrapText);
  }
  function ok(el){
    for(let e=el;e&&e!==document.body;e=e.parentElement){
      if(SKIP.has(e.tagName)||e.isContentEditable)return false;
      if(e.dataset&&(e.dataset.noab||e.id==='abpop'))return false;if(e.classList&&e.classList.contains('tag'))return false;
      if(e.getAttribute&&e.getAttribute('aria-hidden')==='true')return false;
    }
    return true;
  }
  function show(b){
    close(false);openBtn=b;b.setAttribute('aria-expanded','true');
    const k=esc(b.textContent);
    if(b.dataset.p)pop.innerHTML=`<b>${k}</b>${esc(b.dataset.p)}${b.dataset.e?`<div class="en">ang. ${esc(b.dataset.e)}</div>`:''}`;
    else{const M=JSON.parse(b.dataset.m||'[]');pop.innerHTML=`<b>${k}</b><div class="amb">Ten skrót ma kilka znaczeń, a kontekst nie rozstrzyga, które jest tu właściwe.</div><ul>${M.map(x=>`<li>${esc(x[0])}${x[1]?` <span class="en">(ang. ${esc(x[1])})</span>`:''}</li>`).join('')}</ul>`}
    pop.setAttribute('aria-label','Rozwinięcie skrótu '+b.textContent);
    if(!pop.isConnected)document.body.appendChild(pop);
    pop.hidden=false;b.setAttribute('aria-controls','abpop');
    const r=b.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
    let x=Math.min(Math.max(12,r.left+r.width/2-pw/2),innerWidth-pw-12),y=r.bottom+8;
    if(y+ph>innerHeight-12)y=Math.max(12,r.top-ph-8);
    pop.style.left=x+'px';pop.style.top=y+'px';
  }
  function close(focus){
    if(!openBtn){pop.hidden=true;return}
    const b=openBtn;openBtn=null;b.setAttribute('aria-expanded','false');pop.hidden=true;
    if(focus&&b.isConnected)b.focus();
  }
  // przechwytujemy w fazie capture, żeby klik w skrót nie wybierał odpowiedzi ani nie przełączał karty
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('button.ab');
    if(b){e.preventDefault();e.stopPropagation();if(openBtn===b)close(false);else show(b);return}
    if(openBtn&&!pop.contains(e.target))close(false);
  },true);
  document.addEventListener('keydown',e=>{
    const b=e.target.closest&&e.target.closest('button.ab');
    if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();if(openBtn===b)close(true);else show(b);return}
    if(e.key==='Escape'&&openBtn){e.preventDefault();e.stopPropagation();close(true)}
  },true);
  addEventListener('scroll',()=>close(false),true);addEventListener('resize',()=>close(false));

  let Q=new Set(),pending=false;
  const mo=new MutationObserver(ms=>{
    if(!RE)return;
    ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList&&n.classList.contains('ab'))return;Q.add(n)}));
    if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;const L=[...Q];Q.clear();L.forEach(n=>{if(n.isConnected)scan(n)})})}
  });
  window.LNB_SKROTY={scan,resolve:(k,t)=>G&&resolve(k,{t:(t||'').toLowerCase(),sk:null}),get ready(){return !!RE}};
  fetch('nauka/skroty.json?v=1').then(r=>r.json()).then(j=>{G=j;build();scan(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:false})}).catch(()=>{});
})();
