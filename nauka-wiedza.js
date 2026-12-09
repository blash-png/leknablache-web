/* LEK Na Blachę – sekcja „Nauka” (lekcje, zasady z pytań, skale, wytyczne) + poradnik.
   Treści: katalog nauka/*.json – to samo źródło czyta aplikacja iOS.
   Wymaga globalnych z nauka.html: S, save, esc, $, act, render, setTab, startList, byId, DZ, DC, DI, msg. */
"use strict";
const NK = (() => {
  const D = {tematy: null, zasady: null, skale: null, wytyczne: null};
  let st = {v: 'home', id: null, subj: -1, q: '', f: 'all', open: {}};
  const LEG = [['y', 'kluczowe'], ['r', 'alarm / błąd'], ['g', 'leczenie I wyboru'], ['b', 'lek / receptor / nazwa'], ['m', 'mnemotechnika']];
  const css = `
.nk h1{margin-bottom:6px}.nk .lead{margin:0 0 14px}
.nk .hl-y{background:#FFF2A8;color:#5A4700}.nk .hl-r{background:#FFD9D9;color:#8A1111}.nk .hl-g{background:#D5F5DE;color:#0E5A2A}.nk .hl-b{background:#D9E8FF;color:#0F3D85}.nk .hl-m{background:#F1DCFF;color:#5A1A85}
@media all{.nk .hl-y{background:#5C4D00;color:#FFF0A0}.nk .hl-r{background:#5E1F1F;color:#FFC7C7}.nk .hl-g{background:#16432A;color:#B8F2CB}.nk .hl-b{background:#1B3A68;color:#C5DCFF}.nk .hl-m{background:#47235F;color:#ECD2FF}}
.nk [class^=hl-]{padding:0 4px;border-radius:5px;font-weight:650;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.nk.focus .nb li,.nk.focus .nb p{color:color-mix(in srgb,var(--mut) 55%,transparent)}.nk.focus [class^=hl-]{color:inherit;filter:none}
.nk .hub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px}
.nk .ht{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;text-align:left;color:var(--tx);display:flex;flex-direction:column;gap:6px;min-height:128px;position:relative;overflow:hidden}
.nk .ht.wide{grid-column:1/-1;min-height:110px}.nk .ht:hover{border-color:var(--blue)}.nk .ht .e{font-size:28px}.nk .ht b{font-size:17px}.nk .ht small{color:var(--mut);font-weight:500;font-size:13px}
.nk .ht .k{position:absolute;right:12px;top:12px;font:800 12px Inter,sans-serif;background:var(--soft);color:var(--link);border-radius:99px;padding:3px 9px}
.nk .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px;scrollbar-width:none}.nk .chips::-webkit-scrollbar{display:none}
.nk .chip{flex:none;background:var(--card);border:1px solid var(--line);color:var(--tx);padding:7px 12px;border-radius:99px;font-size:13px;font-weight:700}
.nk .chip.on{background:var(--blue);border-color:var(--blue);color:#fff}
.nk .li{display:flex;gap:12px;align-items:center;width:100%;background:var(--card);border:1px solid var(--line);border-radius:14px;color:var(--tx);text-align:left;padding:12px 14px;margin-bottom:8px;font-weight:650}
.nk .li .dot{width:10px;height:10px;border-radius:50%;flex:none}.nk .li small{display:block;color:var(--mut);font-weight:500;font-size:12.5px}.nk .li .r{margin-left:auto;flex:none;font-size:12px;color:var(--mut)}
.nk .grp{font:800 11px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin:16px 4px 6px}
.nk .hero{border-radius:20px;padding:18px;color:#fff;margin-bottom:12px;background:linear-gradient(135deg,var(--c,#2B6BE0),#0B1726)}
.nk .hero h1{color:#fff;font-size:24px}.nk .hero p{color:rgba(255,255,255,.85);margin:0}.nk .stars{letter-spacing:2px;color:#FFD23F}
.nk .legend{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.nk .legend span{font-size:12px}
.nk .nb{background:var(--card);border:1px solid var(--line);border-radius:16px;margin-bottom:10px;overflow:hidden}
.nk .nb>button{width:100%;display:flex;gap:10px;align-items:center;background:none;color:var(--tx);text-align:left;padding:14px 16px;border-radius:0;font-size:16px}
.nk .nb>button::after{content:"▾";margin-left:auto;color:var(--mut)}.nk .nb.open>button::after{content:"▴"}
.nk .nb .in{padding:0 16px 14px;display:none}.nk .nb.open .in{display:block}
.nk .nb ul{margin:0;padding-left:20px}.nk .nb li{margin:6px 0;color:var(--tx)}
.nk .nb.key{border-left:6px solid #E8B400}.nk .nb.alarm{border-left:6px solid #E5484D}.nk .nb.mnemo{border-left:6px solid #A855F7}.nk .nb.pearl{border-left:6px solid #2B6BE0}.nk .nb.steps{border-left:6px solid #2E9D4F}
.nk .tw{overflow-x:auto}.nk table{border-collapse:collapse;width:100%;font-size:14px}.nk th,.nk td{border:1px solid var(--line);padding:7px 9px;text-align:left;vertical-align:top}.nk th{background:var(--soft);font-size:12px;text-transform:uppercase}
.nk .step{display:flex;gap:10px;margin:8px 0}.nk .step .n{width:28px;height:28px;border-radius:50%;background:#2E9D4F;color:#fff;display:grid;place-items:center;font-weight:800;flex:none;font-size:13px}
.nk .step.hid{display:none}
.nk .cover{position:relative}.nk .cover.c .ans{filter:blur(6px);user-select:none}.nk .cover.c::after{content:"Dotknij, aby odsłonić";position:absolute;inset:0;display:grid;place-items:center;font-weight:800;color:var(--link)}
.nk .flip{perspective:900px;margin:10px 0}.nk .flip .card2{position:relative;min-height:150px;transition:transform .45s;transform-style:preserve-3d;cursor:pointer}
.nk .flip.on .card2{transform:rotateY(180deg)}.nk .flip .fa,.nk .flip .fb{position:absolute;inset:0;backface-visibility:hidden;border-radius:16px;padding:16px;display:flex;align-items:center;justify-content:center;text-align:center;border:1px solid var(--line);overflow:auto}
.nk .flip .fa{background:var(--soft);font-weight:700}.nk .flip .fb{background:var(--card);transform:rotateY(180deg)}
.nk .qq{border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}.nk .qq .o{display:block;width:100%;text-align:left;background:var(--bg);color:var(--tx);border:2px solid var(--line);margin:6px 0;padding:10px 12px;border-radius:12px;font-weight:600}
.nk .qq .o.ok{border-color:var(--ok);background:rgba(20,116,47,.14)}.nk .qq .o.no{border-color:var(--bad);background:rgba(198,40,40,.14)}.nk .qq .ex{margin-top:6px;font-size:14px;color:var(--mut)}
.nk .rule{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:10px}.nk .rule .q{font-weight:700;white-space:pre-line}
.nk .rule .lbl{font:800 11px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin-top:10px}
.nk .tag{display:inline-block;font:800 11px Inter,sans-serif;border-radius:99px;padding:3px 8px;margin-right:6px}
.nk .t-nowe{background:#D5F5DE;color:#0E5A2A}.nk .t-zmiana{background:#FFF2A8;color:#5A4700}.nk .t-bez{background:var(--soft);color:var(--mut)}.nk .t-lek{background:#2B6BE0;color:#fff}.nk .t-poza{background:var(--soft);color:var(--mut)}.nk .t-flag{background:#FFD9D9;color:#8A1111}
.nk .calc .it{margin:10px 0}.nk .calc .it>b{display:block;font-size:14px;margin-bottom:4px}
.nk .seg2{display:flex;flex-wrap:wrap;gap:6px}.nk .seg2 button{background:var(--bg);color:var(--tx);border:1px solid var(--line);padding:8px 10px;border-radius:10px;font-size:13.5px;font-weight:600}
.nk .seg2 button.on{background:var(--blue);border-color:var(--blue);color:#fff}
.nk .ck{display:flex;gap:10px;align-items:center;padding:9px 10px;border:1px solid var(--line);border-radius:12px;margin:6px 0;cursor:pointer;background:var(--bg)}.nk .ck.on{border-color:var(--blue);background:var(--soft)}
.nk .ck input{width:20px;height:20px;margin:0;flex:none}.nk .ck .p{margin-left:auto;font-weight:800;color:var(--mut)}
#nkScore{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom));z-index:3}@media(min-width:900px){#nkScore{bottom:16px}}
.nk .score{border-radius:16px;padding:12px 14px;color:#fff;font-weight:700;display:flex;gap:12px;align-items:center;box-shadow:0 8px 24px rgba(0,0,0,.18)}
.nk .score b{font-size:30px;line-height:1}.nk .score.g{background:#14742F}.nk .score.y{background:#A86B00}.nk .score.r{background:#B3261E}.nk .score.n{background:var(--blue)}
.nk .src{font-size:12.5px;color:var(--mut);margin-top:10px}.nk .src a{color:var(--link)}
.nk .search{position:relative}.nk .search input{padding-left:38px}.nk .search::before{content:"🔎";position:absolute;left:12px;top:11px}
.nk .back{background:var(--soft);color:var(--link);padding:8px 14px;border-radius:99px;font-size:14px;margin-bottom:10px}
@media(prefers-reduced-motion:reduce){.nk .flip .card2{transition:none}}

/* wygląd jak w iOS */
.nk h1.ct{font-size:22px;text-align:center;line-height:52px;margin:0 0 14px;padding:0 56px}
.nk .back{width:52px;height:52px;border-radius:50%;padding:0;background:transparent;border:1.5px solid #6F85A3;color:#fff;display:grid;place-items:center;font-size:22px;margin:0 0 10px}
.nk .back:has(+h1){float:left;margin:0}.nk .back:has(+h1)+h1{clear:none}
.nk .chips{clear:both;gap:10px}.nk .chip{background:var(--card);border:0;padding:10px 18px;font-size:15px;display:inline-flex;gap:8px;align-items:center}.nk .chip svg{font-size:18px}
.nk .grp{font-size:13px;letter-spacing:.05em;color:#B9C8DB;margin:20px 8px 10px}
.nk .li{border:0;border-radius:22px;padding:18px 20px;gap:16px;font-size:17px;font-weight:800;margin-bottom:12px}.nk .li .dot{width:16px;height:16px}
.nk .li small{font-size:14px;margin-top:2px}.nk .li .r{display:inline-flex;gap:12px;align-items:center;font-size:16px;color:#C8D3E2}.nk .li .r .st{color:#FFD23F;letter-spacing:1px}
.nk .li .e2{width:44px;height:44px;border-radius:12px;background:#4FB0EA;color:#fff;display:grid;place-items:center;font-size:22px;flex:none}
.nk .ht{border:0;border-radius:24px;padding:18px;gap:10px}.nk .ht .e{width:48px;height:48px;border-radius:13px;color:#fff;display:grid;place-items:center;font-size:24px}.nk .ht b{font-size:19px;font-weight:800}
.nk .nb{border:0;border-radius:22px}.nk .hero{border-radius:26px}.nk .rule,.nk .qq{border-radius:20px}
@media(min-width:900px){.nk .hub{grid-template-columns:2fr 1fr 1fr}.nk .ht.wide{grid-column:auto}.nk .li{margin-bottom:12px}}
/* poradnik */
.tour-hl{position:relative;z-index:30!important;outline:3px solid #FFD23F!important;outline-offset:3px;border-radius:14px;box-shadow:0 0 0 9999px rgba(11,23,38,.55)!important}
.tour-b{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));width:min(92vw,460px);z-index:40;background:var(--card);color:var(--tx);border-radius:18px;padding:14px 16px;box-shadow:0 12px 40px rgba(0,0,0,.35);border:2px solid #FFD23F}
.tour-b h3{margin:0 0 4px}.tour-b p{margin:0 0 10px;color:var(--mut);font-size:14.5px}.tour-b .row{gap:8px}.tour-b .k{font:800 11px Inter,sans-serif;color:var(--mut)}
.tour-b button{padding:9px 14px;font-size:14px}
@media(min-width:900px){.tour-b{bottom:24px}}
`;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  /* ---------- narzędzia ---------- */
  const fmt = s => String(s == null ? '' : s)
    .replace(/&(?![a-z]+;|#\d+;)/g, '&amp;').replace(/<(?!\/?(b|i|br|sub|sup)>)/g, '&lt;')
    .replace(/\[\[(y|r|g|b|u|m):([\s\S]+?)\]\]/g, (m, c, t) => c === 'u' ? `<u>${t}</u>` : `<span class="hl-${c}">${t}</span>`);
  const strip = s => String(s || '').replace(/\[\[\w:|\]\]|<[^>]+>/g, '');
  const norm = s => strip(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  const prog = () => (S.nk = S.nk || {done: {}, cards: {}}, S.nk);
  async function load(k) {
    if (D[k]) return D[k];
    const r = await fetch('nauka/' + k + '.json', {cache: 'no-cache'}); D[k] = await r.json(); return D[k];
  }
  function need(...ks) {
    const miss = ks.filter(k => !D[k]);
    if (!miss.length) return true;
    Promise.all(miss.map(load)).then(() => { if (tab === 'nauka' || tab === 'learn') render(); }).catch(() => msg('Nie udało się wczytać materiałów. Sprawdź połączenie.'));
    return false;
  }
  const loading = '<div class="card"><p style="margin:0">Wczytywanie materiałów…</p></div>';
  const back = (to, label) => `<button class="back" data-a="nk" data-v="go:${to}" aria-label="Wróć: ${label || 'Nauka'}">${IC.back}</button>`;
  const subjChips = (cur, counts) => `<div class="chips" role="tablist">${[-1, ...DZ.keys()].filter(i => i < 0 || !counts || counts[i]).map(i => `<button class="chip${cur === i ? ' on' : ''}" data-a="nk" data-v="subj:${i}" role="tab" aria-selected="${cur === i}">${i < 0 ? 'Wszystkie' : SG[i] + ' ' + DZ[i]}</button>`).join('')}</div>`;

  /* ---------- widoki ---------- */
  function vHome() {
    const T = D.tematy, K = D.skale, W = D.wytyczne;
    const done = Object.keys(prog().done).length;
    return `<h1 class="lt">Nauka</h1><p class="lead">Interaktywne lekcje z Twoich przewodników: kolorowe oznaczenia, fiszki, quizy, skale z kalkulatorami i najnowsze wytyczne.</p>
    <div class="search"><input id="nkq" type="search" placeholder="Szukaj: Wells, wstrząs, klauzula sumienia…" value="${esc(st.q)}" aria-label="Szukaj w Nauce"></div>
    ${st.q ? vSearch() : `<div class="hub" id="nkHub">
      <button class="ht wide" data-a="nk" data-v="go:topics" id="nkTopics"><span class="k">${T ? T.length : '…'}</span><span class="e" style="background:#2B6BE0">${IC.nauka}</span><b>Lekcje z przewodników</b><small>Twoje materiały: 8 przewodników LEK oraz Interna i Onkologia ze stażu. Kolory, fiszki, quizy, kroki leczenia${done ? ` · opanowane: ${done}` : ''}</small></button>
      <button class="ht" data-a="nk" data-v="go:scales" id="nkScales"><span class="k">${K ? K.length : '…'}</span><span class="e" style="background:#F5A300">${IC.calc}</span><b>Skale i kalkulatory</b><small>Policz wynik na żywo: GCS, Wells, CHA₂DS₂-VA, Apgar…</small></button>
      <button class="ht" data-a="nk" data-v="go:guides" id="nkGuides"><span class="k">${W ? W.guidelines.length : '…'}</span><span class="e" style="background:#30C95A">${IC.seal}</span><b>Wytyczne</b><small>Najnowsze wytyczne wg przedmiotów, zmiany zaznaczone</small></button>
    </div>
    <button class="li" data-a="nk" data-v="daily"><span class="e2">${IC.cards}</span><span>5 fiszek na rozgrzewkę<small>Losowe perełki z lekcji, 1 minuta</small></span><span class="r">${IC.chev}</span></button>
    <div class="card"><h2>Jak czytać kolory</h2><div class="legend">${LEG.map(([c, t]) => `<span class="hl-${c}">${t}</span>`).join('')}</div><p class="sm" style="margin:0">Tryb „Tylko najważniejsze” w lekcji przygasza resztę tekstu, zostawiając kolorowe fragmenty.</p></div>`}`;
  }
  function vSearch() {
    const q = norm(st.q); if (q.length < 2) return '<p class="sm">Wpisz co najmniej 2 litery.</p>';
    const T = (D.tematy || []).filter(t => norm(t.name + ' ' + (t.abbr || '') + ' ' + (t.en || '')).includes(q)).slice(0, 12);
    const K = (D.skale || []).filter(s => norm(s.name + ' ' + s.use).includes(q)).slice(0, 8);
    const W = ((D.wytyczne || {}).guidelines || []).filter(g => norm(g.name + ' ' + g.items.map(i => i.t).join(' ')).includes(q)).slice(0, 5);
    if (!T.length && !K.length && !W.length) return '<div class="card"><p style="margin:0">Brak wyników. Spróbuj innego słowa.</p></div>';
    return (T.length ? `<div class="grp">Lekcje</div>${T.map(topicLi).join('')}` : '') + (K.length ? `<div class="grp">Skale</div>${K.map(scaleLi).join('')}` : '') +
      (W.length ? `<div class="grp">Wytyczne</div>${W.map((g) => `<button class="li" data-a="nk" data-v="go:guides"><span class="dot" style="background:${DC[g.subject]}"></span><span>${esc(g.name)} ${g.year}</span><span class="r">${IC.chev}</span></button>`).join('')}` : '');
  }
  const topicLi = t => `<button class="li" data-a="nk" data-v="topic:${t.id}"><span class="dot" style="background:${t.color}"></span><span>${esc(t.name)}<small>${DZ[t.subject]}${t.origin === 'fiszki' ? ' · Interna/Onkologia (staż)' : ' · przewodnik LEK'}</small></span><span class="r">${prog().done[t.id] ? '✅' : '<span class="st">' + '★'.repeat(t.freq || 1) + '</span>'}${IC.chev}</span></button>`;
  function vTopics() {
    const T = D.tematy, cnt = {}; T.forEach(t => cnt[t.subject] = 1);
    const L = T.filter(t => st.subj < 0 || t.subject === st.subj);
    const by = {}; L.forEach(t => (by[t.group] = by[t.group] || []).push(t));
    return `${back('home')}<h1 class="ct">Lekcje tematyczne</h1>${subjChips(st.subj, cnt)}${Object.entries(by).map(([g, ts]) => `<div class="grp">${esc(g)}</div>${ts.map(topicLi).join('')}`).join('')}`;
  }
  function block(b, i) {
    const id = 'b' + i, open = st.open[id] != null ? st.open[id] : ['key', 'alarm', 'pearl', 'steps', 'quiz'].includes(b.kind) || i < 2;
    const ic = {key: '📌', list: '🩺', alarm: '🚩', steps: '💊', table: '📊', mnemo: '🧠', pearl: '💎', cards: '🃏', quiz: '📝'}[b.kind] || '•';
    let h = '';
    if (b.items) h = b.kind === 'mnemo' ? b.items.map((x, j) => `<div class="cover c" data-a="nk" data-v="uncover" role="button" tabindex="0"><p class="ans">${fmt(x)}</p></div>`).join('') : `<ul>${b.items.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`;
    if (b.steps) h = b.steps.map((s, j) => `<div class="step${j > 0 ? ' hid' : ''}" data-step="${j}"><span class="n">${j + 1}</span><div><b>${fmt(s.h)}</b><ul>${s.items.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div></div>`).join('') + (b.steps.length > 1 ? `<button class="g" data-a="nk" data-v="step">Następny krok ›</button>` : '');
    if (b.rows) h = `<div class="tw"><table>${b.head && b.head.length ? `<tr>${b.head.map(x => `<th>${fmt(x)}</th>`).join('')}</tr>` : ''}${b.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
    if (b.cards) h = `<p class="sm">Dotknij karty, aby ją obrócić.</p>${b.cards.slice(0, 30).map(c => `<div class="flip" data-a="nk" data-v="flip" role="button" tabindex="0"><div class="card2"><div class="fa">${fmt(c.f)}</div><div class="fb">${fmt(c.b)}</div></div></div>`).join('')}`;
    if (b.quiz) h = b.quiz.map((q, j) => `<div class="qq"><b>${j + 1}. ${fmt(q.q)}</b>${q.o.map((o, k) => `<button class="o" data-a="nk" data-v="ans:${k === q.a ? 1 : 0}">${String.fromCharCode(65 + k)}) ${fmt(o)}</button>`).join('')}<div class="ex" hidden>💡 ${fmt(q.e)}</div></div>`).join('');
    return `<div class="nb ${b.kind}${open ? ' open' : ''}" data-id="${id}"><button data-a="nk" data-v="tog:${id}" aria-expanded="${open}">${ic} ${esc(b.title)}</button><div class="in">${h}</div></div>`;
  }
  function vTopic() {
    const t = D.tematy.find(x => x.id === st.id); if (!t) { st.v = 'topics'; return vTopics(); }
    const done = prog().done[t.id];
    return `${back('topics', 'Lekcje')}<div class="hero" style="--c:${t.color}"><p class="sm">${DI[t.subject]} ${DZ[t.subject]} · ${esc(t.group)}</p><h1>${esc(t.name)}</h1>
      <p>${[t.en, t.lat, t.abbr, t.icd].filter(Boolean).map(esc).join(' · ')}</p><p><span class="stars">${'★'.repeat(t.freq || 1)}${'☆'.repeat(5 - (t.freq || 1))}</span> ${esc(t.freqText || '')}</p></div>
      <div class="row" style="margin-bottom:10px"><div class="legend" style="margin:0;flex:1">${LEG.map(([c, x]) => `<span class="hl-${c}">${x}</span>`).join('')}</div><button class="g" data-a="nk" data-v="focus" aria-pressed="${!!st.focus}">${st.focus ? 'Pokaż wszystko' : 'Tylko najważniejsze'}</button></div>
      ${t.blocks.map(block).join('')}
      ${(t.qids || []).length ? `<button class="big" style="margin-top:10px" data-a="nk" data-v="practice:${t.id}">Rozwiąż pytania z tego tematu (${t.qids.length})</button>` : ''}
      <button class="big g" style="margin-top:10px" data-a="nk" data-v="done:${t.id}">${done ? '✅ Opanowane (cofnij)' : 'Oznacz jako opanowane'}</button>
      <p class="src">Źródło: ${t.src.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)).join('; ')}</p>`;
  }
  function vRules() {
    const R = D.zasady, cnt = {}; R.forEach(s => cnt[s.subject] = 1);
    const subj = st.subj < 0 ? R[0].subject : st.subj, s = R.find(x => x.subject === subj) || R[0];
    const cat = st.cat && s.cats.find(c => c.name === st.cat);
    if (!cat) return `${back('home')}<h1>Zasady z pytań</h1><p class="lead">Najpierw spróbuj przypomnieć sobie zasadę, potem ją odsłoń. Każda karta prowadzi do pytania z bazy.</p>${subjChips(subj, cnt).replace('>Wszystkie<', ' hidden>Wszystkie<')}
      ${s.cats.map(c => `<button class="li" data-a="nk" data-v="cat:${encodeURIComponent(c.name)}"><span class="dot" style="background:${DC[subj]}"></span><span>${esc(c.name)}<small>${c.rules.length} zasad${c.rules.some(r => r.f) ? ' · zawiera pytania do weryfikacji' : ''}</small></span><span class="r">›</span></button>`).join('')}`;
    const lim = st.lim || 20;
    return `<button class="back" data-a="nk" data-v="cat:">‹ ${esc(DZ[subj])}</button><h1>${esc(cat.name)}</h1><p class="lead">${cat.rules.length} zasad. Dotknij „Pokaż zasadę”, gdy już masz odpowiedź w głowie.</p>
      ${cat.rules.slice(0, lim).map((r) => `<div class="rule"><div class="q">${esc(r.q)}</div>${r.f ? '<span class="tag t-flag">do weryfikacji w wytycznych</span>' : ''}
        <div class="cover c" data-a="nk" data-v="uncover" role="button" tabindex="0"><div class="ans"><div class="lbl">Poprawna odpowiedź</div><p style="color:var(--tx);margin:0">${esc(r.a)}</p>
        <div class="lbl">Zasada</div><p style="color:var(--tx);margin:0"><span class="hl-y">${esc(r.w)}</span></p>
        ${r.x ? `<div class="lbl">Pułapka</div><p style="margin:0"><span class="hl-r">${esc(r.x)}</span></p>` : ''}
        ${r.m ? `<div class="lbl">Zapamiętaj</div><p style="margin:0"><span class="hl-m">${esc(r.m)}</span></p>` : ''}</div></div>
        <div class="row" style="margin-top:8px"><span class="sm">${esc(r.ids.join(', '))}${r.ex ? ' · ' + esc(r.ex) : ''}</span><span class="sp"></span><button class="g" data-a="nk" data-v="solve:${r.ids[0]}">Rozwiąż pytanie</button></div></div>`).join('')}
      ${cat.rules.length > lim ? `<button class="big g" data-a="nk" data-v="more">Pokaż kolejne (${cat.rules.length - lim})</button>` : ''}`;
  }
  const scaleLi = s => `<button class="li" data-a="nk" data-v="scale:${s.id}"><span style="font-size:20px">${s.kind === 'table' ? '📊' : '🧮'}</span><span>${esc(s.name)}<small>${esc(s.use)}</small></span><span class="r">${s.lek ? `<span class="tag t-lek">LEK ${s.lekCount}</span>` : '<span class="tag t-poza">poza bazą</span>'}${s.changed ? '<span class="tag t-zmiana">zmiana</span>' : ''}</span></button>`;
  function vScales() {
    const K = D.skale, cnt = {}; K.forEach(s => cnt[s.subject] = 1);
    const L = K.filter(s => (st.subj < 0 || s.subject === st.subj) && (st.f === 'all' || (st.f === 'lek') === s.lek));
    return `${back('home')}<h1 class="ct">Skale i kalkulatory</h1><p class="lead">„LEK N” = liczba pytań w bazie, w których pojawia się skala. Skale poza bazą też warto znać na staż.</p>
      <div class="seg">${[['all', 'Wszystkie'], ['lek', 'Na LEK'], ['poza', 'Poza bazą']].map(([k, t]) => `<button class="${st.f === k ? 'on' : ''}" data-a="nk" data-v="f:${k}">${t}</button>`).join('')}</div>${subjChips(st.subj, cnt)}
      ${L.sort((a, b) => b.lekCount - a.lekCount).map(scaleLi).join('')}`;
  }
  let calc = {};
  function scoreOf(s) {
    if (s.kind === 'formula') {
      const v = k => parseFloat(String(calc[k] ?? '').replace(',', '.')), F = {
        bmi: () => v('w') / Math.pow(v('h') / 100, 2),
        egfr: () => { const f = +calc.sex === 1, k = f ? .7 : .9, a = f ? -.241 : -.302, r = v('cr') / k; return 142 * Math.pow(Math.min(r, 1), a) * Math.pow(Math.max(r, 1), -1.2) * Math.pow(.9938, v('age')) * (f ? 1.012 : 1); },
        cg: () => (140 - v('age')) * v('w') / (72 * v('cr')) * (+calc.sex === 1 ? .85 : 1),
        parkland: () => 4 * v('w') * v('tbsa'),
        cacorr: () => v('ca') + .02 * (40 - v('alb')),
        ag: () => v('na') - v('cl') - v('hco3'),
        qtc: () => v('qt') / Math.sqrt(60 / v('hr')),
        meld: () => { const c = x => Math.max(1, x); return 3.78 * Math.log(c(v('bil'))) + 11.2 * Math.log(c(v('inr'))) + 9.57 * Math.log(Math.min(4, c(v('cr')))) + 6.43; }
      };
      const r = F[s.formula] && F[s.formula](); return isFinite(r) && r > -1e6 ? Math.round(r * 10) / 10 : null;
    }
    let sum = 0, any = false;
    s.items.forEach((it, i) => { const c = calc['i' + i]; if (it.o) { if (c != null) { sum += it.o[c][1]; any = true; } } else if (c) { sum += it.p; any = true; } });
    const allSel = s.items.every((it, i) => !it.o || calc['i' + i] != null);
    return any || allSel ? sum : (s.items.some(it => it.o) ? null : 0);
  }
  function vScale() {
    const s = D.skale.find(x => x.id === st.id); if (!s) { st.v = 'scales'; return vScales(); }
    let body = '';
    if (s.kind === 'table') body = `<div class="nb open"><div class="in" style="padding-top:12px"><div class="tw"><table><tr>${s.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${s.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div></div></div>`;
    else if (s.kind === 'formula') body = `<div class="card calc">${s.inputs.map(i => `<div class="it"><b>${esc(i.t)}${i.unit ? ' (' + esc(i.unit) + ')' : ''}</b>${i.o ? `<div class="seg2">${i.o.map(([t, v]) => `<button class="${+calc[i.k] === v ? 'on' : ''}" data-a="nk" data-v="set:${i.k}:${v}">${esc(t)}</button>`).join('')}</div>` : `<input inputmode="decimal" data-k="${i.k}" value="${esc(calc[i.k] ?? '')}" aria-label="${esc(i.t)}" style="margin:0">`}</div>`).join('')}</div>`;
    else body = `<div class="card calc">${s.items.map((it, i) => it.o ? `<div class="it"><b>${esc(it.t)}</b><div class="seg2" role="radiogroup">${it.o.map(([t, p], j) => `<button role="radio" aria-checked="${calc['i' + i] === j}" class="${calc['i' + i] === j ? 'on' : ''}" data-a="nk" data-v="pick:${i}:${j}">${esc(t)} <small>(${p > 0 ? '+' : ''}${p})</small></button>`).join('')}</div></div>`
      : `<label class="ck${calc['i' + i] ? ' on' : ''}"><input type="checkbox" data-i="${i}"${calc['i' + i] ? ' checked' : ''}><span>${esc(it.t)}</span><span class="p">${it.p > 0 ? '+' : ''}${it.p}</span></label>`).join('')}
      <div class="row" style="margin-top:8px"><button class="g" data-a="nk" data-v="reset">Wyczyść</button></div></div>`;
    return `${back('scales', 'Skale')}<h1 class="ct">${esc(s.name)}</h1><p class="lead">${esc(s.use)} · ${DZ[s.subject]} ${s.lek ? `<span class="tag t-lek">LEK ${s.lekCount}</span>` : '<span class="tag t-poza">poza bazą</span>'}</p>
      ${s.note ? `<div class="nb ${s.changed ? 'key' : 'pearl'} open"><div class="in" style="padding-top:12px">${s.changed ? '<span class="tag t-zmiana">zmiana w wytycznych</span> ' : ''}${esc(s.note)}</div></div>` : ''}
      ${body}<div id="nkScore">${scoreBox(s)}</div>
      ${(s.qids || []).length ? `<button class="big" style="margin-top:12px" data-a="nk" data-v="pq:${s.id}">Rozwiąż pytania o tej skali (${s.qids.length})</button>` : ''}
      <p class="src">Źródło: ${s.src.url ? `<a href="${esc(s.src.url)}" target="_blank" rel="noopener">${esc(s.src.name)}</a>` : esc(s.src.name)} · zweryfikowano ${esc(s.verified)}. Kalkulator służy do nauki, nie zastępuje oceny klinicznej.</p>`;
  }
  function scoreBox(s) {
    if (s.kind === 'table') return '';
    const v = scoreOf(s); if (v == null) return `<div class="score n"><span>Zaznacz odpowiedzi, a wynik policzy się sam.</span></div>`;
    const r = (s.ranges || []).find(r => v >= r.min && v <= r.max);
    const extra = s.formula === 'parkland' ? ` · pierwsze 8 h: ${Math.round(v / 2)} ml` : '';
    return `<div class="score ${r ? r.lvl : 'n'}" role="status" aria-live="polite"><b>${String(v).replace('.', ',')}</b><span>${s.unit ? esc(s.unit) + extra + '<br>' : ''}${r ? esc(r.label) : ''}</span></div>`;
  }
  function vGuides() {
    const W = D.wytyczne, cnt = {}; W.guidelines.forEach(g => cnt[g.subject] = 1); W.pending.forEach(g => cnt[g.subject] = 1);
    const L = W.guidelines.filter(g => st.subj < 0 || g.subject === st.subj), P = W.pending.filter(g => st.subj < 0 || g.subject === st.subj);
    const tg = t => `<span class="tag ${t === 'nowe' ? 't-nowe' : t === 'zmiana' ? 't-zmiana' : 't-bez'}">${esc(t)}</span>`;
    return `${back('home')}<h1 class="ct">Wytyczne</h1><p class="lead">Najnowsze edycje z zaznaczeniem: ${tg('nowe')}${tg('zmiana')}${tg('bez zmian')}</p>${subjChips(st.subj, cnt)}
      ${L.map((g, gi) => `<div class="nb${gi < 2 ? ' open' : ''}" data-id="g${gi}"><button data-a="nk" data-v="tog:g${gi}">${DI[g.subject]} ${esc(g.name)} <span class="pill">${g.year}</span></button><div class="in">
        <p class="sm">Poprzednio: ${esc(g.prev)}. Zmian: ${g.items.filter(i => i.tag !== 'bez zmian').length}.</p>
        ${g.items.map(i => `<div style="margin:10px 0">${tg(i.tag)}<span style="color:var(--tx)">${fmt(i.t)}</span></div>`).join('')}
        ${(g.qids || []).length ? `<button class="big" style="margin:6px 0 4px" data-a="nk" data-v="gq:${W.guidelines.indexOf(g)}">Rozwiąż pytania z tych wytycznych (${g.qids.length})</button>` : ''}
        <p class="src"><a href="${esc(g.url)}" target="_blank" rel="noopener">Źródło</a> · ${esc(g.status)} ${esc(g.verified)}</p></div></div>`).join('')}
      ${P.map(p => `<div class="card"><h3>${DI[p.subject]} ${esc(p.name)}</h3><p class="sm" style="margin:0">Weryfikujemy najnowsze wytyczne dla tego przedmiotu. Do tego czasu korzystaj z lekcji tematycznych.</p></div>`).join('')}`;
  }
  function view() {
    const need1 = {home: ['tematy', 'skale', 'wytyczne'], topics: ['tematy'], topic: ['tematy'], rules: ['zasady'], scales: ['skale'], scale: ['skale'], guides: ['wytyczne']}[st.v];
    if (st.v === 'home' && !D.tematy) { need(...need1); return `<div class="nk">${vHome()}</div>`; }
    if (!need(...need1)) return loading;
    return `<div class="nk${st.focus && st.v === 'topic' ? ' focus' : ''}">${({home: vHome, topics: vTopics, topic: vTopic, rules: vRules, scales: vScales, scale: vScale, guides: vGuides})[st.v]()}</div>`;
  }
  function rerender(keepScroll) { const y = window.scrollY; render(); if (keepScroll) window.scrollTo(0, y); }
  function bindView(root) {
    const q = root.querySelector('#nkq');
    if (q) q.oninput = () => { st.q = q.value; const pos = q.selectionStart; render(); const n = $('nkq'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } };
    root.querySelectorAll('.nk [role=button]').forEach(el => el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
    root.querySelectorAll('.nk .calc input[type=checkbox]').forEach(c => c.onchange = () => { calc['i' + c.dataset.i] = c.checked; c.closest('.ck').classList.toggle('on', c.checked); upd(); });
    root.querySelectorAll('.nk .calc input[data-k]').forEach(c => c.oninput = () => { calc[c.dataset.k] = c.value; upd(); });
  }
  function upd() { const s = D.skale.find(x => x.id === st.id), b = $('nkScore'); if (s && b) b.innerHTML = scoreBox(s); }
  function act2(v, el) {
    const [cmd, a, b] = String(v).split(':');
    const go = (vv, extra) => { Object.assign(st, {v: vv}, extra || {}); render(); window.scrollTo(0, 0); };
    switch (cmd) {
      case 'go': go(a, {open: {}, cat: null, lim: 20, subj: a === 'rules' ? st.rsubj ?? -1 : -1}); break;
      case 'subj': st.subj = +a; if (st.v === 'rules') st.rsubj = +a; st.cat = null; rerender(true); break;
      case 'topic': go('topic', {id: v.slice(6), open: {}, focus: false}); break;
      case 'scale': calc = {}; go('scale', {id: a}); break;
      case 'cat': st.cat = a ? decodeURIComponent(v.slice(4)) : null; st.lim = 20; if (st.subj < 0) st.subj = D.zasady[0].subject; render(); window.scrollTo(0, 0); break;
      case 'more': st.lim = (st.lim || 20) + 20; rerender(true); break;
      case 'f': st.f = a; rerender(true); break;
      case 'tog': { const n = el && el.closest('.nb'); if (n) { const o = !n.classList.contains('open'); n.classList.toggle('open', o); st.open[a] = o; el.setAttribute('aria-expanded', o); } break; }
      case 'focus': st.focus = !st.focus; rerender(true); break;
      case 'uncover': el && el.classList.remove('c'); break;
      case 'flip': el && el.classList.toggle('on'); break;
      case 'step': { const h = el && el.parentNode.querySelector('.step.hid'); if (h) h.classList.remove('hid'); if (!el.parentNode.querySelector('.step.hid')) el.remove(); break; }
      case 'ans': { const qq = el.closest('.qq'); if (qq.dataset.done) break; qq.dataset.done = 1; qq.querySelectorAll('.o').forEach(o => { if (o.dataset.v === 'ans:1') o.classList.add('ok'); }); if (a !== '1') el.classList.add('no'); qq.querySelector('.ex').hidden = false; try { sfx && sfx(a === '1' ? 'ok' : 'bad'); } catch (e) {} break; }
      case 'pick': calc['i' + a] = +b; el.parentNode.querySelectorAll('button').forEach((x, j) => { x.classList.toggle('on', j === +b); x.setAttribute('aria-checked', j === +b); }); upd(); break;
      case 'set': calc[a] = +b; el.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === el)); upd(); break;
      case 'reset': calc = {}; rerender(true); break;
      case 'done': { const p = prog(), id = v.slice(5); if (p.done[id]) delete p.done[id]; else p.done[id] = today(); save(); rerender(true); break; }
      case 'practice': { const t = D.tematy.find(x => x.id === v.slice(9)); startList(t.name, (ids => { const L = ids.filter(i => byId[i]); return L.filter(i => !S.p[i]).concat(L.filter(i => S.p[i])); })(t.qids)); break; }
      case 'pq': { const s = D.skale.find(x => x.id === a); startList(s.name, (ids => { const L = ids.filter(i => byId[i]); return L.filter(i => !S.p[i]).concat(L.filter(i => S.p[i])); })(s.qids)); break; }
      case 'gq': { const g = D.wytyczne.guidelines[+a]; startList(g.name + ' ' + g.year, (ids => { const L = ids.filter(i => byId[i]); return L.filter(i => !S.p[i]).concat(L.filter(i => S.p[i])); })(g.qids)); break; }
      case 'solve': if (byId[a]) startList('Pytanie ' + a, [a]); break;
      case 'daily': {
        const all = D.tematy.flatMap(t => t.blocks.filter(b => b.kind === 'pearl' || b.kind === 'cards').flatMap(b => b.cards ? b.cards.map(c => [c.f, c.b, t]) : b.items.map(x => ['Perełka: ' + t.name, x, t])));
        const pick = shuffle(all).slice(0, 5);
        openSess(`<div class="top2"><button class="x" data-a="close">✕</button><h2 style="margin:0">5 fiszek na rozgrzewkę</h2></div><div class="nk">${pick.map(([f, b2, t]) => `<div class="flip" data-a="nk" data-v="flip" role="button" tabindex="0"><div class="card2" style="min-height:180px"><div class="fa">${fmt(f)}</div><div class="fb">${fmt(b2)}</div></div></div><p class="sm" style="margin:-4px 0 14px">${esc(t.name)}</p>`).join('')}</div>`);
        break;
      }
    }
  }
  /* ---------- poradnik ----------
     Kroki są pogrupowane według ekranów. Ekran się nie przewija i nie animuje: zmienia się tekst dymka i podświetlenie.
     Gdy kolejny etap jest na innym ekranie, poradnik podświetla zakładkę i czeka, aż użytkownik sam ją otworzy. */
  const TOUR = [
    {tab: 'today', sel: '.stats3', h: 'Twój dzień', t: 'Seria, dni do LEK i liczba poznanych pytań z bazy. Codziennie zaglądaj tutaj najpierw.'},
    {tab: 'today', sel: '.ring', h: 'Cel dnia', t: 'Pierścień zapełnia się z każdym pytaniem. Cel zmienisz w Profilu.'},
    {tab: 'today', sel: '[data-a="next"]', h: 'Następna lekcja', t: 'Jeden przycisk prowadzi Cię przez całą ścieżkę pytań z bazy.'},
    {tab: 'nauka', sel: '#nkHub', h: 'Nauka', t: 'Lekcje z Twoich przewodników, skale z kalkulatorami i najnowsze wytyczne w jednym miejscu.'},
    {tab: 'nauka', sel: '#nkScales', h: 'Skale i kalkulatory', t: 'Zaznaczasz kryteria, wynik i interpretacja liczą się na żywo.'},
    {tab: 'nauka', sel: '#nkGuides', h: 'Wytyczne', t: 'Zmiany w najnowszych wytycznych są oznaczone kolorem: nowe, zmiana, bez zmian.'},
    {tab: 'arena', sel: '#view .card, #view .tile', h: 'Arena', t: 'Symulacja LEK, próbny egzamin, fiszki i powtórki trudnych pytań.'},
    {tab: 'profile', sel: '#premium', h: 'PRO i kody', t: 'Tutaj kupisz PRO albo wpiszesz kod. Kod dolicza dni do aktualnego dostępu, niczego nie skraca.'},
    {tab: 'profile', sel: '#tourAgain', h: 'Poradnik', t: 'Ten poradnik uruchomisz ponownie w każdej chwili tym przyciskiem.'}
  ];
  const TN = {today: 'Dzisiaj', learn: 'Ścieżka', nauka: 'Nauka', arena: 'Arena', stats: 'Statystyki', profile: 'Profil'};
  let ti = -1;
  const tourKey = 'lnb_tour_v2';
  function tourStart(force) { if (!force && localStorage.getItem(tourKey)) return; ti = 0; localStorage.removeItem(tourKey); tourShow(); }
  function tourEnd(skip) { ti = -1; localStorage.setItem(tourKey, skip ? 'skip' : 'done'); clearHl(); const b = $('tourB'); b && b.remove(); }
  function clearHl() { document.querySelectorAll('.tour-hl').forEach(e => e.classList.remove('tour-hl')); }
  function tourShow() {
    if (ti < 0) return; clearHl();
    const s = TOUR[ti], here = tab === s.tab && !sess;
    let el = null;
    if (here) { el = document.querySelector(s.sel); }
    else { el = document.querySelector(`#tabs button[data-t="${s.tab}"]`) || document.querySelector(`#topnav [data-t="${s.tab}"]`); if (window.matchMedia('(min-width:900px)').matches) el = document.querySelector(`#topnav [data-t="${s.tab}"]`) || el; }
    if (el) el.classList.add('tour-hl');
    let b = $('tourB'); if (!b) { b = document.createElement('div'); b.id = 'tourB'; b.className = 'tour-b'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite'); document.body.appendChild(b); }
    const scr = [...new Set(TOUR.map(x => x.tab))], si = scr.indexOf(s.tab) + 1;
    b.innerHTML = `<div class="k">Ekran ${si}/${scr.length} · ${TN[s.tab]} · krok ${ti + 1}/${TOUR.length}</div><h3>${here ? esc(s.h) : 'Przejdź do: ' + TN[s.tab]}</h3><p>${here ? esc(s.t) : `Dotknij podświetlonej zakładki „${TN[s.tab]}”. Poradnik wznowi się w tym miejscu.`}</p>
      <div class="row"><button class="g" id="tourSkip">Pomiń</button><span class="sp"></span><button class="g" id="tourPrev"${ti === 0 ? ' disabled' : ''}>Wstecz</button><button id="tourNext"${here ? '' : ' disabled'}>${ti === TOUR.length - 1 ? 'Gotowe' : 'Dalej'}</button></div>`;
    $('tourSkip').onclick = () => tourEnd(true);
    $('tourPrev').onclick = () => { if (ti > 0) { ti--; tourShow(); } };
    $('tourNext').onclick = () => { if (ti >= TOUR.length - 1) tourEnd(false); else { ti++; tourShow(); } };
    (here ? $('tourNext') : $('tourSkip')).focus({preventScroll: true});
  }
  document.addEventListener('keydown', e => { if (ti >= 0 && e.key === 'Escape') tourEnd(true); });
  return {view, bind: bindView, act: act2, tourStart, tourShow, tourOn: () => ti >= 0, state: st};
})();
