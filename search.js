/* Armenian Onomastic Ecology (AOE) · site-wide name search.
   The index (data/search_index.js) is loaded only when a visitor starts to search.
   A name is compared in three steps: as written, without accents and in one Latin spelling for all scripts;
   by sound, so that Western and Eastern, Hungarian and Polish spellings meet; and by its consonants. */
(function () {
  'use strict';

  /* ---------- spelling ---------- */
  const HY = { ա: 'a', բ: 'b', գ: 'g', դ: 'd', ե: 'e', զ: 'z', է: 'e', ը: 'e', թ: 't', ժ: 'zh', ի: 'i', լ: 'l', խ: 'kh', ծ: 'ts', կ: 'k', հ: 'h', ձ: 'dz', ղ: 'gh', ճ: 'ch', մ: 'm', յ: 'y', ն: 'n', շ: 'sh', ո: 'o', չ: 'ch', պ: 'p', ջ: 'j', ռ: 'r', ս: 's', վ: 'v', տ: 't', ր: 'r', ց: 'ts', ւ: 'v', փ: 'p', ք: 'k', օ: 'o', ֆ: 'f', և: 'ev' };
  const RU = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', і: 'i', ѣ: 'e', ѳ: 'f' };
  const LA = { ł: 'l', đ: 'd', ı: 'i', ø: 'o', ß: 'ss', æ: 'ae', ə: 'a' };

  /* one plain Latin spelling: lower case, no accents, one script */
  function plain(s) {
    return String(s || '').toLowerCase()
      .replace(/[՛՜՞՚'’‘ʼʿʾʻʹ`´⎡⎤⎣⎦\[\]\u00ad]/g, '')
      .replace(/ու(?=ա)/g, 'v').replace(/ու/g, 'u').replace(/իւ/g, 'yu').replace(/(^|[^ա-և])յ(?=[աո])/g, '$1h')
      .replace(/[ա-և]/g, c => HY[c] || c)
      .normalize('NFC').replace(/[а-яёіѣѳ]/g, c => RU[c] === undefined ? c : RU[c])
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[łđıøßæə]/g, c => LA[c])
      .replace(/[^a-z0-9]+/g, ' ').trim()
      .split(' ').map(w => w.replace(/^ye/, 'e').replace(/^vo/, 'o').replace(/[ie]a/g, 'ya').replace(/iu/g, 'yu').replace(/([a-z])\1+/g, '$1')).join(' ');
  }

  /* by sound: S = sh, zh; C = ch, j; Z = ts, dz; X = kh, gh; voiced and voiceless consonants are one */
  const BASE = { a: 'A', e: 'I', i: 'I', y: 'I', o: 'O', u: 'U', b: 'P', p: 'P', d: 'T', t: 'T', g: 'K', k: 'K', q: 'K', c: 'K', v: 'V', w: 'V', f: 'F', l: 'L', m: 'M', n: 'N', r: 'R', s: 's', z: 'z', j: 'C', x: 'X' };
  const PAIRS = {
    '': [/tsch|dsch|tch|dzh|sch|ch|cz|cs|dj|sh|zh|kh|gh|ts|tz|dz|ph|th|ck|ou|oo|[a-z]/g, { tsch: 'C', dsch: 'C', tch: 'C', dzh: 'C', sch: 'S', ch: 'C', cz: 'C', cs: 'C', dj: 'C', sh: 'S', zh: 'S', kh: 'X', gh: 'X', ts: 'Z', tz: 'Z', dz: 'Z', ph: 'P', th: 'T', ck: 'K', ou: 'U', oo: 'U' }],
    hu: [/czh|cz|cs|ds|gy|zs|sz|sh|kh|gh|ch|th|ts|tz|dz|[a-z]/g, { czh: 'Z', cz: 'Z', cs: 'C', ds: 'C', gy: 'C', zs: 'S', sz: 's', sh: 'S', kh: 'X', gh: 'X', ch: 'X', th: 'T', ts: 'Z', tz: 'Z', dz: 'Z', s: 'S', j: 'I' }],
    pl: [/dz|cz|sz|rz|ch|kh|gh|sh|th|[a-z]/g, { dz: 'Z', cz: 'C', sz: 'S', rz: 'S', ch: 'X', kh: 'X', gh: 'X', sh: 'S', th: 'T', c: 'Z', j: 'I' }]
  };
  function sound(word, mode) {
    const [re, map] = PAIRS[mode || ''];
    const h = word[0] === 'h' ? 'H' : '';
    return (h + word.replace(re, c => map[c] || BASE[c] || '')).replace(/([A-Za-z])\1+/g, '$1');
  }
  const bones = snd => (/^[AIOU]/.test(snd) ? 'A' : '') + snd.replace(/[AIOU]/g, '');

  /* ---------- index ---------- */
  let IX = null, loading = null;
  function prepare(d) {
    const src = d.src.map(s => ({ code: s[0], g: s[1], mode: s[2], en: s[3], hy: s[4] }));
    const recs = d.r.map(r => {
      const s = src[r[0]];
      const key = ' ' + plain(r[1] + ' ' + r[2]);
      const words = key.trim().split(' ');
      const snd = words.map(w => sound(w, s.mode));
      if (s.mode) for (const w of words) snd.push(sound(w, ''));   /* a Hungarian or Polish text also holds Armenian and Latin forms */
      return { s, r, len: plain(r[1]).split(' ').length, key, words, snd, bon: snd.map(bones), ext: r[5] ? ' ' + plain(r[5]) : '' };
    });
    return { src, recs };
  }
  function load() {
    if (IX) return Promise.resolve(IX);
    if (loading) return loading;
    loading = new Promise((ok, no) => {
      const e = document.createElement('script');
      e.src = 'data/search_index.js?v=' + VERSION;
      e.onload = () => { IX = prepare(window.AOE_INDEX); window.AOE_INDEX = null; ok(IX); };
      e.onerror = () => { loading = null; no(new Error('search index')); };
      document.head.appendChild(e);
    });
    return loading;
  }

  /* smaller is better; null = no match */
  function score(rec, q) {
    let worst = 0;
    for (const w of q) {
      let v = 9;
      if (rec.key.includes(' ' + w.p)) v = rec.words.includes(w.p) ? 0 : 1;
      else if (w.s.length > 2 && rec.snd.includes(w.s)) v = 1.5;
      else if (w.p.length > 3 && rec.key.includes(w.p)) v = 2;
      else if (rec.ext && w.p.length > 1 && rec.ext.includes(' ' + w.p)) v = 2.5;
      else if (w.s.length > 3 && rec.snd.some(x => x.startsWith(w.s))) v = 3;
      else if (w.b.length > 3 && rec.bon.includes(w.b)) v = 4;
      if (v === 9) return null;
      if (v > worst) worst = v;
    }
    return worst + Math.min(.4, .05 * Math.max(0, rec.len - q.length));
  }
  function find(text) {
    const p = plain(text);
    if (!p || (p.length < 2 && !/[ա-և]/i.test(text))) return null;
    const q = p.split(' ').map(w => { const s = sound(w, ''); return { p: w, s, b: bones(s) }; });
    const out = [];
    IX.recs.forEach((rec, i) => { const v = score(rec, q); if (v !== null) out.push([v, i, rec]); });
    out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return { q, hits: out.map(x => x[2]), best: out.map(x => x[0]) };
  }

  if (typeof document === 'undefined') { globalThis.AOE_SEARCH = { plain, sound, bones, find, use: d => { IX = prepare(d); } }; return; }

  /* ---------- opening a result ---------- */
  const me = document.currentScript, VERSION = (me && (me.src.split('?v=')[1] || '')) || '1';
  const page = (location.pathname.split('/').pop() || 'index.html').replace(/^([a-z]+)$/, '$1.html');
  const PAGE = { hu: 'index.html', ir: 'index.html', ep: 'index.html', eap: 'index.html', ae: 'index.html', th: 'index.html', ex: 'index.html', pl: 'index.html', na: 'index.html', ch: 'chronotope.html', coin: 'chronotope.html', lost: 'chronotope.html', m: 'monuments.html', ciae: 'ciae.html' };
  const HASH = { hu: '#hungarian', ir: '#iranian', ep: '#eponyms' };
  const isGo = t => /^[a-z]+:(?!\/\/)/.test(t);
  const href = t => { if (!isGo(t)) return t; const k = t.split(':')[0]; return PAGE[k] + '?go=' + encodeURIComponent(t) + (PAGE[k] === 'index.html' ? HASH[k] || '#names' : ''); };
  const $ = id => document.getElementById(id);
  const later = (test, run, n = 60) => { if (test()) run(); else if (n) setTimeout(() => later(test, run, n - 1), 100); };
  function mark(e, where) { if (!e) return; document.querySelectorAll('.aoe-hit').forEach(x => x.classList.remove('aoe-hit')); e.classList.add('aoe-hit'); e.scrollIntoView({ block: where || 'center' }); }
  function view(h) { if (location.hash !== h) location.hash = h; }

  function table(inp, tab, col, name) {
    const i = $(inp), sel = i.parentNode.querySelector('select');
    if (sel && sel.value) { sel.value = ''; sel.dispatchEvent(new Event('change')); }
    i.value = name; i.dispatchEvent(new Event('input'));
    mark([...document.querySelectorAll('#' + tab + ' tbody tr')].find(r => { const b = r.cells[col].querySelector('b'); return b && b.textContent === name; }));
  }
  function slip(kind, arg) {
    later(() => window.AOE_OPEN && window.AOE_OPEN(kind, arg), () => { const s = $('slip'); if (s) setTimeout(() => s.scrollIntoView({ block: 'start' }), 60); });
  }
  function closeIntro() { document.querySelectorAll('.aoe-intro.over').forEach(e => { e.hidden = true; const o = document.querySelector('.aoe-intro-open[data-k="' + e.dataset.k + '"]'); if (o) o.hidden = false; }); }
  function layerRow(box, name) { const e = [...document.querySelectorAll('#' + box + ' div[data-i]')].find(x => x.textContent.includes(name)); if (e) e.click(); }

  const GO = {
    hu: a => { view('#hungarian'); setTimeout(() => table('d41-q', 't-d41', 0, a), 60); },
    ir: a => { view('#iranian'); setTimeout(() => table('d40-q', 't-d40', 0, a), 60); },
    ep: a => { view('#eponyms'); setTimeout(() => mark([...document.querySelectorAll('#v-epon li')].find(l => [...l.querySelectorAll('b')].some(b => b.textContent.split(/[ ,(]+/).includes(a)))), 60); },
    eap: a => { view('#names'); slip('person', a); },
    ae: a => { view('#names'); slip('monument', a); },
    ex: a => { view('#names'); slip('example', a); },
    th: () => { view('#names'); slip('thread', ''); },
    na: a => { view('#names'); slip('origin', a); },
    pl: a => { view('#names'); const [p, n] = a.split('|'); slip('galicia', p); later(() => $('pl-q'), () => { const i = $('pl-q'); i.value = n; i.dispatchEvent(new Event('input')); }); },
    /* chronotope.html: map, items, layOn, langOn, set and toggle are the names of its own script */
    ch: a => {
      const [f, lat, lon, s] = a.split('|');
      later(() => items.length && $('layers').children.length, () => {
        const it = items.find(x => x.form === f && String(x.lat) === lat && String(x.lon) === lon && String(x.s) === s) || items.find(x => x.form === f);
        if (!it) return;
        const ly = D.layers[it.ly], c = document.querySelector('#layers input[data-i="' + it.ly + '"]');
        if (!layOn[ly]) { layOn[ly] = true; if (c) c.checked = true; }
        if (!langOn[it.lang]) document.querySelectorAll('#langs .lg').forEach(e => { if (e.dataset.l === it.lang) e.click(); });
        toggle(false); set(it.e0); map.setView([it.lat, it.lon], Math.max(map.getZoom(), 9), { animate: false }); it.m.openPopup();
      });
    },
    coin: a => { const [y, i] = a.split('|'); later(() => items.length && $('coins-now'), () => { const c = $('coins-all'); if (!c.checked) c.click(); document.querySelectorAll('#coins-per input').forEach(e => { if (!e.checked) e.click(); }); toggle(false); set(+y); layerRow('coins-now', i); }); },
    lost: a => { const [y, n] = a.split('|'); later(() => items.length && $('lost-now'), () => { const c = $('lost-all'); if (!c.checked) c.click(); toggle(false); set(+y); layerRow('lost-now', n); }); },
    /* monuments.html: M, COL, onc, on, map, groups, draw and show are the names of its own script */
    m: a => {
      const i = a.indexOf('|'), id = a.slice(0, i), n = a.slice(i + 1), m = M.find(x => x.id === id && x.n === n) || M.find(x => id && x.id === id);
      if (!m) return;
      const q = $('q'), ph = $('onlyph'), c = document.querySelector('#cols input[value="' + COL[m.src] + '"]');
      if (q.value) { q.value = ''; q.dispatchEvent(new Event('input')); }
      if (ph.checked && !m.ph.length) ph.click();
      if (c && !c.checked) c.click();
      if (!on.has(m.t)) { on.add(m.t); draw(); }
      const g = [...groups().values()].find(x => x.ms.includes(m));
      if (!g) return;
      map.setView([m.la, m.lo], 14, { animate: false }); show(g);
      mark(document.querySelectorAll('#sel .mon')[cur.indexOf(m)]);
    },
    ciae: a => { const q = $('q'); q.value = a; q.dispatchEvent(new Event('input')); q.scrollIntoView({ block: 'start' }); }
  };
  function go(t) { const k = t.split(':')[0]; if (!Object.hasOwn(GO, k) || PAGE[k] !== page) return; closeIntro(); GO[k](t.slice(k.length + 1)); }

  /* ---------- the window ---------- */
  const box = $('aoe-search'); if (!box) return;
  const inp = $('aoe-search-q'), out = $('aoe-search-out');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TT = (en, hy) => '<span data-lang="en">' + en + '</span><span data-lang="hy" lang="hy">' + hy + '</span>';
  const num = n => TT(n.toLocaleString('en'), n.toLocaleString('en').replace(/,/g, ' '));
  const GROUPS = [['person', 'Personal and family names', 'Անձնանուններ և ազգանուններ'], ['place', 'Place-names', 'Տեղանուններ'], ['mon', 'Monuments', 'Հուշարձաններ'], ['epon', 'Eponyms, theonyms, ethnonyms', 'Էպոնիմներ, դիցանուններ, ցեղանուններ']];
  const FEW = 6, MANY = 300;
  let open = null, last = '';

  function line(rec, q) {
    const [, n, o, d, t, x] = rec.r;
    /* the form that matched, when it is not one of the two shown */
    let why = '';
    if (x && !q.every(w => rec.key.includes(w.p))) why = x.split('|').find(f => { const k = ' ' + plain(f); return q.some(w => k.includes(' ' + w.p) && !rec.key.includes(w.p)); }) || '';
    if (why && d.includes(why)) why = '';
    const ext = !isGo(t), web = /^https?:/.test(t);
    return '<li><a href="' + esc(href(t)) + '"' + (ext ? ' target="_blank" rel="noopener"' : ' data-go="' + esc(t) + '"') + '><span class="n"><b>' + esc(n) + '</b>' + (o ? ' <span>' + esc(o) + '</span>' : '') + '</span>'
      + (why ? '<span class="w">' + esc(why) + '</span>' : '')
      + '<span class="d">' + (d ? esc(d) + ' · ' : '') + TT(esc(rec.s.en), esc(rec.s.hy)) + (ext ? ' · ' + (web ? (/wikipedia/.test(t) ? TT('Wikipedia', 'Վիքիպեդիա') : TT('Wikidata', 'Վիքիտվյալներ')) : TT('data file', 'տվյալների ֆայլ')) + ' ↗' : '') + '</span></a></li>';
  }
  function draw() {
    const text = inp.value.trim();
    if (!text) { out.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
    out.hidden = false; inp.setAttribute('aria-expanded', 'true');
    if (!IX) { out.innerHTML = '<p class="m">' + TT('Loading the names…', 'Անունները բեռնվում են…') + '</p>'; return; }
    const f = find(text);
    if (!f) { out.innerHTML = '<p class="m">' + TT('Type at least two letters.', 'Մուտքագրեք առնվազն երկու տառ։') + '</p>'; return; }
    const by = {}, top = {}; f.hits.forEach((h, i) => { if (!by[h.s.g]) { by[h.s.g] = []; top[h.s.g] = f.best[i]; } by[h.s.g].push(h); });
    let html = '';
    /* the group with the closest match comes first */
    for (const [g, en, hy] of GROUPS.filter(x => by[x[0]]).sort((x, y) => Math.floor(top[x[0]]) - Math.floor(top[y[0]]))) {
      const a = by[g];
      const lim = open === g ? MANY : FEW;
      html += '<section><h3>' + TT(en, hy) + ' <small>' + num(a.length) + '</small></h3><ul>' + a.slice(0, lim).map(h => line(h, f.q)).join('') + '</ul>'
        + (a.length > lim ? (open === g ? '<p class="m">' + TT('The first ' + MANY + ' are shown. Add letters to narrow the search.', 'Ցուցադրված են առաջին ' + MANY + '-ը։ Որոնումը նեղացնելու համար ավելացրեք տառեր։') + '</p>' : '<button type="button" data-more="' + g + '">' + TT('Show all', 'Ցույց տալ բոլորը') + ' (' + num(Math.min(a.length, MANY)) + (a.length > MANY ? '+' : '') + ')</button>') : '') + '</section>';
    }
    if (!html) html = '<p class="m">' + TT('No name found. Try fewer letters or another spelling.', 'Անուն չի գտնվել։ Փորձեք ավելի քիչ տառ կամ այլ գրություն։') + '</p>';
    /* the texts of the Divan are Armenian: offered only for an Armenian word */
    if (/[ա-ևԱ-Ֆ]{3}/.test(text)) html += '<p class="m"><a href="' + esc(href('ciae:' + text)) + '" data-go="ciae:' + esc(text) + '">' + TT('Look for “' + esc(text) + '” in the texts of the Divan inscriptions', 'Որոնել «' + esc(text) + '» բառը Դիվանի արձանագրությունների տեքստերում') + ' →</a></p>';
    out.innerHTML = html;
  }
  function run() { if (inp.value.trim() !== last) { last = inp.value.trim(); open = null; out.scrollTop = 0; } draw(); if (!IX) load().then(draw, () => { out.innerHTML = '<p class="m">' + TT('The list of names could not be loaded. Reload the page to try again.', 'Անունների ցանկը չբեռնվեց։ Կրկին փորձելու համար վերաբեռնեք էջը։') + '</p>'; }); }
  const shut = () => { out.hidden = true; inp.setAttribute('aria-expanded', 'false'); };

  let wait = 0;
  inp.addEventListener('focus', () => { load().catch(() => {}); if (inp.value.trim()) run(); });
  inp.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(run, 120); });
  const links = () => [...out.querySelectorAll('a,button')];
  box.addEventListener('keydown', e => {
    if (e.key === 'Escape') { shut(); inp.focus(); shut(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const l = links(), i = l.indexOf(document.activeElement); if (out.hidden || !l.length) return;
      e.preventDefault(); const j = i + (e.key === 'ArrowDown' ? 1 : -1); (j < 0 ? inp : l[Math.min(j, l.length - 1)]).focus();
    } else if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); clearTimeout(wait); run(); const a = out.querySelector('section a'); if (a) a.focus(); }
    e.stopPropagation();
  });
  out.addEventListener('click', e => {
    const b = e.target.closest('button[data-more]');
    if (b) { const g = b.dataset.more, at = [...b.parentNode.querySelectorAll('a')].length; const s = [...out.querySelectorAll('section')].indexOf(b.parentNode); open = g; draw(); const l = out.querySelectorAll('section')[s].querySelectorAll('a')[at]; if (l) l.focus({ preventScroll: true }); return; }
    const a = e.target.closest('a[data-go]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && PAGE[a.dataset.go.split(':')[0]] === page) { e.preventDefault(); shut(); go(a.dataset.go); }
  });
  document.addEventListener('mousedown', e => { if (!box.contains(e.target)) shut(); });

  /* an address can carry a search (index.html?q=Karapetyan) or a result (?go=…) */
  const par = new URLSearchParams(location.search);
  const start = () => { if (par.get('go')) go(par.get('go')); else if (par.get('q')) { inp.value = par.get('q'); inp.focus(); run(); } };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
