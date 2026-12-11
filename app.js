'use strict';
(() => {
const APPV = '1.0.0';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;
const V = $('#view');
const A = new Audio();
A.preload = 'auto';
A.setAttribute('playsinline', '');

/* ---------- icônes ---------- */
const F = 'fill="currentColor" stroke="none"';
const I = {
  play: `<path d="M7 4.5v15l12.5-7.5z" ${F}/>`,
  pause: `<path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" ${F}/>`,
  next: `<path d="M5 5l10 7-10 7z" ${F}/><path d="M18 5v14"/>`,
  prev: `<path d="M19 5L9 12l10 7z" ${F}/><path d="M6 5v14"/>`,
  shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11V10a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  repeat1: '<path d="M17 2l4 4-4 4"/><path d="M3 11V10a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10.5l1.5-1v5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.6 1-1.1a5.5 5.5 0 0 0 0-7.7z"/>',
  heartf: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.6 1-1.1a5.5 5.5 0 0 0 0-7.7z" ${F}/>`,
  dl: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v8M8.5 12l3.5 3.5 3.5-3.5"/>',
  dlok: `<circle cx="12" cy="12" r="10" ${F}/><path d="M12 7v8.5M8.5 12l3.5 3.5 3.5-3.5" style="stroke:#0e0c0b"/>`,
  more: `<circle cx="5" cy="12" r="1.7" ${F}/><circle cx="12" cy="12" r="1.7" ${F}/><circle cx="19" cy="12" r="1.7" ${F}/>`,
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  queue: '<path d="M3 6h13M3 12h13M3 18h8"/><path d="M16 15l5 3-5 3z" ' + F + '/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  share: '<path d="M4 12v8h16v-8M12 3v12M7 8l5-5 5 5"/>',
  album: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  addq: '<path d="M3 6h12M3 12h12M3 18h7M17 14v7M13.5 17.5h7"/>',
  playnext: '<path d="M3 6h12M3 12h7M3 18h7"/><path d="M14 12l7 4.5-7 4.5z" ' + F + '/>',
  addpl: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
  rmpl: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8"/>',
  note: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  stopafter: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---------- utilitaires ---------- */
const BASEQ = 'collection:netlabels AND mediatype:audio AND licenseurl:*';
const GENRES = [
  ['Électro', 'electronic', '#3d5afe'], ['Ambient', 'ambient', '#00897b'], ['Hip-hop', 'hip hop', '#e65100'], ['Jazz', 'jazz', '#8d5a3b'],
  ['Rock', 'rock', '#c62828'], ['Lo-fi', 'lo-fi', '#5e35b1'], ['Techno', 'techno', '#283593'], ['House', 'house', '#ad1457'],
  ['Pop', 'pop', '#d81b60'], ['Metal', 'metal', '#4e4e4e'], ['Folk', 'folk', '#558b2f'], ['Acoustique', 'acoustic', '#8d6e63'],
  ['Classique', 'classical', '#6d4c41'], ['Piano', 'piano', '#37474f'], ['Chill', 'chill', '#00838f'], ['Dubstep', 'dubstep', '#4a148c'],
  ['Funk', 'funk', '#e08a00'], ['Reggae', 'reggae', '#2e7d32'], ['Musiques du monde', 'world', '#bf360c'], ['Soul', 'soul', '#880e4f']
];
const genreByKey = k => GENRES.find(g => g[1] === k);
const cover = id => 'https://archive.org/services/img/' + enc(id);
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const fmtLong = s => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h} h ${m} min` : `${m} min`; };
const fmtSize = b => b > 1e9 ? (b / 1e9).toFixed(2) + ' Go' : b > 1e6 ? (b / 1e6).toFixed(1) + ' Mo' : Math.round(b / 1e3) + ' Ko';
const parseLen = v => { if (v == null) return 0; v = String(v); if (v.includes(':')) return v.split(':').reduce((a, x) => a * 60 + (+x || 0), 0); return +v || 0; };
const str = v => Array.isArray(v) ? v.join(', ') : (v || '');
const one = v => Array.isArray(v) ? v[0] : v;
const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
function licName(u) {
  u = String(u || '');
  if (/publicdomain\/zero/.test(u)) return 'CC0 (domaine public)';
  if (/publicdomain/.test(u)) return 'Domaine public';
  const m = u.match(/licenses\/([a-z-]+)\/?([\d.]+)?/i);
  return m ? 'CC ' + m[1].toUpperCase() + (m[2] ? ' ' + m[2] : '') : 'Licence libre';
}
const online = () => navigator.onLine !== false;

/* ---------- base de données locale (IndexedDB) ---------- */
const mem = { kv: new Map(), blobs: new Map(), cache: new Map() };
const DB = {
  db: null,
  open() {
    return new Promise(res => {
      try {
        const r = indexedDB.open('ondea', 1);
        r.onupgradeneeded = () => { const d = r.result; ['kv', 'blobs', 'cache'].forEach(n => { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n); }); };
        r.onsuccess = () => { this.db = r.result; res(); };
        r.onerror = () => res();
        r.onblocked = () => res();
      } catch (e) { res(); }
    });
  },
  tx(st, mode, fn) {
    if (!this.db) { return Promise.resolve(fn(null, mem[st])); }
    return new Promise((res, rej) => {
      let out;
      try {
        const t = this.db.transaction(st, mode), s = t.objectStore(st), q = fn(s);
        if (q && 'onsuccess' in q) q.onsuccess = () => { out = q.result; };
        t.oncomplete = () => res(out);
        t.onerror = t.onabort = () => rej(t.error);
      } catch (e) { rej(e); }
    });
  },
  get(st, k) { return this.tx(st, 'readonly', (s, m) => s ? s.get(k) : m.get(k)); },
  put(st, k, v) { return this.tx(st, 'readwrite', (s, m) => s ? s.put(v, k) : void m.set(k, v)); },
  del(st, k) { return this.tx(st, 'readwrite', (s, m) => s ? s.delete(k) : void m.delete(k)); },
  keys(st) { return this.tx(st, 'readonly', (s, m) => s ? s.getAllKeys() : [...m.keys()]); },
  clear(st) { return this.tx(st, 'readwrite', (s, m) => s ? s.clear() : void m.clear()); }
};

/* ---------- bibliothèque ---------- */
const blank = () => ({ v: 1, tracks: {}, albumInfo: {}, liked: [], albums: [], artists: [], playlists: [], history: [], plays: {}, dl: {}, searches: [], settings: { quality: 'best' }, player: null });
let L = blank();
let saveT = 0;
function save() { clearTimeout(saveT); saveT = setTimeout(() => DB.put('kv', 'lib', L).catch(() => {}), 250); }
function slim(t) { return { id: t.id, item: t.item, file: t.file, title: t.title, artist: t.artist, album: t.album, dur: t.dur || 0, n: t.n || 0, lic: t.lic || '' }; }
function remember(t) { if (t && t.id) L.tracks[t.id] = slim(t); return t; }
function rememberAlbum(al) { L.albumInfo[al.id] = { title: al.title, artist: al.artist, year: al.year }; }
const T = id => L.tracks[id];
const isLiked = id => L.liked.some(x => x.id === id);
const isAlbumSaved = id => L.albums.some(x => x.id === id);
const isFollowed = n => L.artists.some(x => x.name === n);
const likedTracks = () => L.liked.map(x => T(x.id)).filter(Boolean);
const dlTracks = () => Object.keys(L.dl).sort((a, b) => L.dl[b].t - L.dl[a].t).map(T).filter(Boolean);
const plTracks = p => p.tracks.map(T).filter(Boolean);
function toggleLike(t) {
  if (!t) return;
  if (isLiked(t.id)) { L.liked = L.liked.filter(x => x.id !== t.id); toast('Retiré des titres likés'); }
  else { remember(t); L.liked.unshift({ id: t.id, t: Date.now() }); toast('Ajouté aux titres likés'); }
  save(); syncLikes();
}

/* ---------- réseau ---------- */
async function fetchJSON(url, ms = 15000) {
  const c = new AbortController(); const tm = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
  finally { clearTimeout(tm); }
}
async function cached(key, url, maxAge = 6 * 3600e3) {
  const hit = await DB.get('cache', key).catch(() => null);
  if (hit && (!online() || Date.now() - hit.t < maxAge)) return hit.d;
  try { const d = await fetchJSON(url); DB.put('cache', key, { t: Date.now(), d }).catch(() => {}); return d; }
  catch (e) { if (hit) return hit.d; throw e; }
}
async function search(q, { sort = 'downloads desc', rows = 24, page = 1 } = {}) {
  const fl = ['identifier', 'title', 'creator', 'date', 'downloads'].map(f => 'fl%5B%5D=' + f).join('&');
  const url = `https://archive.org/advancedsearch.php?q=${enc(q)}&${fl}&sort%5B%5D=${enc(sort)}&rows=${rows}&page=${page}&output=json`;
  const d = await cached('s:' + url, url);
  const r = d.response || { numFound: 0, docs: [] };
  return { total: r.numFound, items: r.docs.map(x => ({ id: x.identifier, title: str(one(x.title)) || x.identifier, artist: str(x.creator) || 'Artiste inconnu', year: String(x.date || '').slice(0, 4) })) };
}
const MP3 = /mp3/i;
function kbps(fm) { const m = String(fm).match(/(\d+)\s*kbps/i); if (m) return +m[1]; if (/vbr/i.test(fm)) return 200; return 190; }
function parseAlbum(id, d) {
  if (!d || !d.metadata) throw new Error('introuvable');
  const m = d.metadata, files = d.files || [], by = {};
  files.forEach(f => { by[f.name] = f; });
  const root = f => { let g = f, k = 0; while (g && g.source === 'derivative' && g.original && by[g.original] && k++ < 4) g = by[g.original]; return g || f; };
  const groups = {};
  files.forEach(f => { if (!MP3.test(f.format || '')) return; const r = root(f); (groups[r.name] = groups[r.name] || { r, list: [] }).list.push(f); });
  const eco = L.settings.quality === 'eco';
  const title = str(one(m.title)) || id, artist = str(m.creator) || 'Artiste inconnu';
  const tracks = Object.values(groups).map(({ r, list }) => {
    list.sort((a, b) => kbps(a.format) - kbps(b.format));
    let f = eco ? (list.find(x => kbps(x.format) >= 96) || list[0]) : list[list.length - 1];
    const name = (r.title || f.title || f.name.split('/').pop().replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/^\s*\d+\s*[-.]?\s*/, '')).trim();
    const n = parseInt(String(r.track || f.track || '').split('/')[0], 10) || 0;
    return { id: id + '/' + f.name, item: id, file: f.name, title: name || f.name, artist: str(r.artist || r.creator || f.artist) || artist, album: title, dur: parseLen(r.length || f.length), n, lic: m.licenseurl || '' };
  }).sort((a, b) => (a.n || 999) - (b.n || 999) || a.file.localeCompare(b.file, 'fr', { numeric: true }));
  let desc = '';
  try { desc = new DOMParser().parseFromString(String(one(m.description) || ''), 'text/html').body.textContent.trim().replace(/\n{3,}/g, '\n\n').slice(0, 1500); } catch (e) {}
  return { id, title, artist, year: String(m.date || m.year || '').slice(0, 4), lic: m.licenseurl || '', desc, tracks };
}
async function getAlbum(id) {
  const d = await cached('a:' + id, 'https://archive.org/metadata/' + enc(id), 7 * 864e5);
  const al = parseAlbum(id, d);
  return al;
}
const audioUrl = t => 'https://archive.org/download/' + enc(t.item) + '/' + t.file.split('/').map(enc).join('/');

/* ---------- toast, feuilles, dialogues ---------- */
let toastT = 0;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 2400); }
let sheetClose = null;
function sheet(html, onClose) {
  $('#sheet').innerHTML = '<div class="grab"></div>' + html;
  $('#sheetWrap').hidden = false; sheetClose = onClose || null;
}
function closeSheet() { $('#sheetWrap').hidden = true; $('#sheet').innerHTML = ''; const f = sheetClose; sheetClose = null; if (f) f(); }
$('#sheetWrap').addEventListener('click', e => { if (e.target.id === 'sheetWrap') closeSheet(); });
function askText(title, value = '', ok = 'Valider') {
  return new Promise(res => {
    let done = false;
    sheet(`<p class="sh-title">${esc(title)}</p><form id="askF"><input type="text" id="askI" maxlength="80" value="${esc(value)}" autocomplete="off"></form>
      <div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">${esc(ok)}</button></div>`, () => { if (!done) res(null); });
    const inp = $('#askI'); setTimeout(() => { inp.focus(); inp.select(); }, 60);
    const fin = v => { done = true; closeSheet(); res(v); };
    $('#askF').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (v) fin(v); };
    $('#sheet').querySelector('[data-sh=ok]').onclick = () => { const v = inp.value.trim(); if (v) fin(v); };
    $('#sheet').querySelector('[data-sh=no]').onclick = () => fin(null);
  });
}
function confirmBox(msg, ok = 'Confirmer') {
  return new Promise(res => {
    let done = false;
    sheet(`<p class="sh-title">${esc(msg)}</p><div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">${esc(ok)}</button></div>`, () => { if (!done) res(false); });
    $('#sheet').querySelector('[data-sh=ok]').onclick = () => { done = true; closeSheet(); res(true); };
    $('#sheet').querySelector('[data-sh=no]').onclick = () => { done = true; closeSheet(); res(false); };
  });
}

/* ---------- lecteur ---------- */
const P = { list: [], order: [], pos: -1, shuffle: false, repeat: 'off', from: '', fromHash: '', stopAfter: false, qEnd: -1, url: null, counted: false, sleepAt: 0, tok: 0 };
const cur = () => P.list[P.order[P.pos]];
function buildOrder(start) {
  const o = [...Array(P.list.length).keys()];
  if (P.shuffle && o.length) { o.splice(start, 1); shuffleArr(o); o.unshift(start); P.pos = 0; } else P.pos = start;
  P.order = o; P.qEnd = P.pos;
}
function playFrom(list, i = 0, from = '', opts = {}) {
  if (!list.length) return;
  P.list = list.map(t => slim(t)); P.from = from; P.fromHash = location.hash;
  if (opts.shuffle != null) P.shuffle = opts.shuffle;
  if (opts.shuffle && opts.random) i = Math.floor(Math.random() * list.length);
  buildOrder(i);
  loadCur(true);
}
async function loadCur(autoplay, seek = 0, skips = 0) {
  const t = cur(); if (!t) return;
  const tok = ++P.tok;
  P.counted = false;
  let src = '';
  if (L.dl[t.id]) {
    const b = await DB.get('blobs', t.id).catch(() => null);
    if (tok !== P.tok) return;
    if (b) { if (P.url) URL.revokeObjectURL(P.url); P.url = URL.createObjectURL(b); src = P.url; }
    else { delete L.dl[t.id]; save(); }
  }
  if (!src) {
    if (!online()) {
      if (skips < P.order.length && P.pos < P.order.length - 1) { toast('Hors ligne : titre non téléchargé, passage au suivant'); P.pos++; return loadCur(autoplay, 0, skips + 1); }
      toast('Hors ligne : ce titre n’est pas téléchargé'); syncNow(); return;
    }
    src = audioUrl(t);
  }
  A.src = src;
  if (seek) A.addEventListener('loadedmetadata', () => { try { A.currentTime = seek; } catch (e) {} }, { once: true });
  remember(t);
  if (L.history[0]?.id !== t.id) { L.history.unshift({ id: t.id, t: Date.now() }); if (L.history.length > 300) L.history.length = 300; }
  syncNow(); setMedia(); savePlayer();
  if (autoplay) { A.play().catch(() => syncPlay()); }
}
function toggle() { if (!cur()) return; if (A.paused) { if (!A.src) { const r = P.resume || 0; P.resume = 0; loadCur(true, r); } else A.play().catch(() => {}); } else A.pause(); }
function next(auto = false) {
  if (!cur()) return;
  if (auto && P.stopAfter) { P.stopAfter = false; A.pause(); renderPlayer(); toast('Lecture arrêtée'); return; }
  if (auto && P.repeat === 'one') { A.currentTime = 0; A.play().catch(() => {}); return; }
  if (P.pos < P.order.length - 1) { P.pos++; loadCur(true); }
  else if (P.repeat === 'all') { P.pos = 0; loadCur(true); }
  else if (!auto) { P.pos = 0; loadCur(false); }
  else { A.pause(); A.currentTime = 0; syncPlay(); }
  if (P.qEnd < P.pos) P.qEnd = P.pos;
}
function prev() {
  if (!cur()) return;
  if (A.currentTime > 3 || P.pos === 0) { A.currentTime = 0; return; }
  P.pos--; loadCur(true);
}
function toggleShuffle() {
  P.shuffle = !P.shuffle;
  if (cur()) { const ci = P.order[P.pos]; buildOrder(ci); }
  toast(P.shuffle ? 'Lecture aléatoire activée' : 'Lecture aléatoire désactivée');
  syncModes(); savePlayer();
}
function cycleRepeat() {
  P.repeat = { off: 'all', all: 'one', one: 'off' }[P.repeat];
  toast({ off: 'Répétition désactivée', all: 'Répéter la liste', one: 'Répéter ce titre' }[P.repeat]);
  syncModes(); savePlayer();
}
function insertTrack(t, atNext) {
  t = slim(t); remember(t);
  if (!cur()) { P.list = [t]; P.order = [0]; P.pos = 0; P.qEnd = 0; P.from = 'File d’attente'; loadCur(false); toast('Ajouté à la file'); return; }
  P.list.push(t); const idx = P.list.length - 1;
  if (P.qEnd < P.pos) P.qEnd = P.pos;
  const at = atNext ? P.pos + 1 : P.qEnd + 1;
  P.order.splice(at, 0, idx); P.qEnd++;
  toast(atNext ? 'Sera lu ensuite' : 'Ajouté à la file d’attente');
  savePlayer(); if (route.name === 'queue') render();
}
function addManyToQueue(list) { list.forEach(t => insertTrack(t, false)); if (list.length > 1) toast(plural(list.length, 'titre') + ' ajoutés à la file'); }
let saveP = 0;
function savePlayer() {
  clearTimeout(saveP);
  saveP = setTimeout(() => {
    L.player = P.list.length ? { list: P.list.slice(0, 1000), order: P.order, pos: P.pos, shuffle: P.shuffle, repeat: P.repeat, from: P.from, fromHash: P.fromHash, time: A.currentTime || 0, qEnd: P.qEnd } : null;
    save();
  }, 400);
}
function setMedia() {
  const t = cur(); if (!t || !('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album, artwork: [{ src: cover(t.item), sizes: '180x180', type: 'image/jpeg' }] });
  } catch (e) {}
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession, h = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
  h('play', () => A.play().catch(() => {})); h('pause', () => A.pause());
  h('previoustrack', prev); h('nexttrack', () => next());
  h('seekto', d => { if (d.seekTime != null) A.currentTime = d.seekTime; });
  h('seekbackward', d => { A.currentTime = Math.max(0, A.currentTime - (d.seekOffset || 10)); });
  h('seekforward', d => { A.currentTime = Math.min(A.duration || 0, A.currentTime + (d.seekOffset || 10)); });
  h('stop', () => A.pause());
}
A.addEventListener('play', syncPlay);
A.addEventListener('pause', () => { syncPlay(); savePlayer(); });
A.addEventListener('ended', () => { const t = cur(); if (t) bumpPlay(t); next(true); });
A.addEventListener('error', () => {
  if (!A.src || !cur()) return;
  toast(online() ? 'Lecture impossible de ce titre, passage au suivant' : 'Hors ligne : titre non disponible');
  if (online() && P.pos < P.order.length - 1) setTimeout(() => next(), 800); else syncPlay();
});
A.addEventListener('durationchange', progress);
function bumpPlay(t) { if (P.counted) return; P.counted = true; L.plays[t.id] = (L.plays[t.id] || 0) + 1; save(); }
let lastSave = 0;
A.addEventListener('timeupdate', () => {
  const t = cur(); if (!t) return;
  if (!P.counted && A.currentTime > 30) bumpPlay(t);
  if (P.sleepAt && Date.now() >= P.sleepAt) { P.sleepAt = 0; A.pause(); toast('Minuteur : lecture arrêtée'); renderPlayer(); }
  if (Date.now() - lastSave > 10000) { lastSave = Date.now(); savePlayer(); }
  if ('mediaSession' in navigator && A.duration && isFinite(A.duration)) { try { navigator.mediaSession.setPositionState({ duration: A.duration, position: Math.min(A.currentTime, A.duration), playbackRate: 1 }); } catch (e) {} }
  progress();
});
let seeking = false;
function progress() {
  const d = A.duration && isFinite(A.duration) ? A.duration : (cur()?.dur || 0), c = A.currentTime || 0;
  const p = d ? Math.min(100, c / d * 100) : 0;
  $('#miniProg').style.width = p + '%';
  const sk = $('#seek');
  if (sk && !seeking) { sk.value = d ? Math.round(c / d * 1000) : 0; sk.style.setProperty('--p', p + '%'); $('#tCur').textContent = fmt(c); $('#tDur').textContent = fmt(d); }
  const tl = $('#tLeft'); if (tl) tl.textContent = P.sleepAt ? fmt((P.sleepAt - Date.now()) / 1000) : '';
}

/* ---------- synchro de l'affichage du lecteur ---------- */
function syncNow() {
  const t = cur();
  $('#mini').hidden = !t;
  document.body.classList.toggle('has-mini', !!t);
  if (t) {
    $('#miniCover').src = cover(t.item);
    $('#miniTitle').textContent = t.title; $('#miniArtist').textContent = t.artist;
  }
  $$('.trk').forEach(r => r.classList.toggle('on', !!t && r.dataset.tid === t.id));
  syncPlay(); syncLikes();
  if (!$('#player').hidden) renderPlayer();
}
function syncPlay() {
  const pl = !A.paused;
  $('#miniPlay').innerHTML = ic(pl ? 'pause' : 'play');
  const b = $('#pPlay'); if (b) b.innerHTML = ic(pl ? 'pause' : 'play');
  $$('[data-act=playctx]').forEach(x => { const on = pl && P.ctxKey === x.dataset.ctx && cur(); x.innerHTML = ic(on ? 'pause' : 'play'); });
  if ('mediaSession' in navigator) try { navigator.mediaSession.playbackState = pl ? 'playing' : 'paused'; } catch (e) {}
}
function syncLikes() {
  const t = cur();
  if (t) { const lk = isLiked(t.id); $('#miniLike').innerHTML = ic(lk ? 'heartf' : 'heart'); $('#miniLike').classList.toggle('on', lk); const pl = $('#pLike'); if (pl) { pl.innerHTML = ic(lk ? 'heartf' : 'heart'); pl.classList.toggle('on', lk); } }
}
function syncModes() { if (!$('#player').hidden) renderPlayer(); }

/* ---------- lecteur plein écran ---------- */
function hueFor(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 42% 30%)`; }
function openPlayer() { const el = $('#player'); el.hidden = false; renderPlayer(); requestAnimationFrame(() => el.classList.remove('hide')); }
function closePlayer() { const el = $('#player'); el.classList.add('hide'); setTimeout(() => { el.hidden = true; }, 260); }
function renderPlayer() {
  const t = cur(), el = $('#player');
  if (!t) { el.hidden = true; return; }
  el.style.setProperty('--pc', hueFor(t.item));
  const lk = isLiked(t.id), dl = L.dl[t.id], dp = DLP[t.id];
  el.innerHTML = `
  <div class="p-top"><button class="ib" data-act="closePlayer" aria-label="Fermer">${ic('down')}</button>
    <a class="from" href="${esc(P.fromHash || '#/home')}" data-act="closePlayer"><span>Lecture depuis</span><b>${esc(P.from || 'Ondéa')}</b></a>
    <button class="ib" data-act="tmenu" data-tid="${esc(t.id)}" data-src="player" aria-label="Options">${ic('more')}</button></div>
  <div class="p-cover"><img src="${cover(t.item)}" alt=""></div>
  <div class="p-info"><div><b>${esc(t.title)}</b><a href="#/artist/${enc(t.artist)}" data-act="closePlayer">${esc(t.artist)}</a></div>
    <button class="ib${lk ? ' on' : ''}" id="pLike" data-act="likeCur" aria-label="J'aime">${ic(lk ? 'heartf' : 'heart')}</button></div>
  <div class="seek"><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Position"></div>
  <div class="times"><span id="tCur">0:00</span><span id="tDur">${fmt(t.dur)}</span></div>
  <div class="ctrls">
    <button class="ib${P.shuffle ? ' on' : ''} rep" data-act="shuffle" aria-label="Aléatoire">${ic('shuffle')}${P.shuffle ? '<small></small>' : ''}</button>
    <button class="ib" data-act="prev" aria-label="Précédent">${ic('prev', 'l')}</button>
    <button class="ib big" id="pPlay" data-act="toggle" aria-label="Lecture ou pause">${ic(A.paused ? 'play' : 'pause')}</button>
    <button class="ib" data-act="next" aria-label="Suivant">${ic('next', 'l')}</button>
    <button class="ib${P.repeat !== 'off' ? ' on' : ''} rep" data-act="repeat" aria-label="Répéter">${ic(P.repeat === 'one' ? 'repeat1' : 'repeat')}${P.repeat !== 'off' ? '<small></small>' : ''}</button>
  </div>
  <div class="p-bot">
    <button class="ib${P.sleepAt || P.stopAfter ? ' on' : ''}" data-act="sleep" aria-label="Minuteur">${ic('timer')}</button>
    <span class="tlabel" id="tLeft">${P.stopAfter ? 'Fin du titre' : ''}</span>
    <button class="ib${dl ? ' on' : ''}" data-act="dlcur" aria-label="Télécharger">${dp != null ? `<span class="dlp">${dp}%</span>` : ic(dl ? 'dlok' : 'dl')}</button>
    <button class="ib" data-act="go" data-h="#/queue" aria-label="File d'attente">${ic('queue')}</button>
  </div>
  <p class="p-lic">Licence ${esc(licName(t.lic))} · <a href="https://archive.org/details/${enc(t.item)}" target="_blank" rel="noopener">source Internet Archive</a></p>`;
  const sk = $('#seek');
  sk.addEventListener('input', () => { seeking = true; const d = A.duration || t.dur || 0; $('#tCur').textContent = fmt(sk.value / 1000 * d); sk.style.setProperty('--p', sk.value / 10 + '%'); });
  sk.addEventListener('change', () => { const d = A.duration || t.dur || 0; if (d) A.currentTime = sk.value / 1000 * d; seeking = false; });
  progress();
}
function sleepMenu() {
  const opts = [[5, '5 minutes'], [15, '15 minutes'], [30, '30 minutes'], [45, '45 minutes'], [60, '1 heure']];
  sheet(`<p class="sh-title">Minuteur de mise en veille</p>
    ${opts.map(([m, l]) => `<button class="opt" data-sleep="${m}">${ic('timer')}${l}</button>`).join('')}
    <button class="opt${P.stopAfter ? ' on' : ''}" data-sleep="end">${ic('stopafter')}Fin du titre en cours</button>
    ${P.sleepAt || P.stopAfter ? `<button class="opt" data-sleep="off">${ic('close')}Désactiver le minuteur</button>` : ''}`);
}

/* ---------- téléchargements ---------- */
const DLQ = []; const DLP = {}; let dlActive = 0;
function dlBadge(id) { if (DLP[id] != null) return `<span class="dlp">${DLP[id]}%</span>`; return L.dl[id] ? `<span class="dlb">${ic('dlok')}</span>` : ''; }
async function persist() { try { if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {} }
function download(list) {
  if (!online()) { toast('Hors ligne : impossible de télécharger'); return; }
  let n = 0;
  list.forEach(t => { if (L.dl[t.id] || DLP[t.id] != null) return; remember(t); DLP[t.id] = 0; DLQ.push(slim(t)); n++; });
  if (n) { toast(n > 1 ? `Téléchargement de ${n} titres` : 'Téléchargement lancé'); persist(); save(); pump(); refreshDl(); }
  else toast('Déjà téléchargé');
}
function pump() { while (dlActive < 2 && DLQ.length) { const t = DLQ.shift(); dlActive++; doDl(t).finally(() => { dlActive--; pump(); }); } }
async function doDl(t) {
  try {
    const r = await fetch(audioUrl(t));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const total = +r.headers.get('content-length') || 0;
    let blob;
    if (r.body && r.body.getReader) {
      const rd = r.body.getReader(), parts = []; let got = 0, lastP = -1;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (total) { const p = Math.floor(got / total * 100); if (p !== lastP && p % 5 === 0) { lastP = p; DLP[t.id] = p; refreshDl(t.id); } } }
      blob = new Blob(parts, { type: 'audio/mpeg' });
    } else blob = await r.blob();
    await DB.put('blobs', t.id, blob);
    L.dl[t.id] = { size: blob.size, t: Date.now() };
    fetch(cover(t.item), { mode: 'no-cors' }).catch(() => {});
    getAlbum(t.item).catch(() => {});
    save();
  } catch (e) {
    toast('Échec du téléchargement : ' + t.title);
  } finally { delete DLP[t.id]; refreshDl(t.id); }
}
async function removeDl(ids) {
  for (const id of ids) { await DB.del('blobs', id).catch(() => {}); delete L.dl[id]; }
  save(); refreshDl(); toast(ids.length > 1 ? 'Téléchargements supprimés' : 'Téléchargement supprimé');
  if (route.name === 'dls') render();
}
function refreshDl(id) {
  $$('.trk').forEach(r => { if (id && r.dataset.tid !== id) return; const s = $('.meta span', r); if (!s) return; const old = $('.dlb,.dlp', s); if (old) old.remove(); s.insertAdjacentHTML('afterbegin', dlBadge(r.dataset.tid)); });
  $$('[data-act=dlctx]').forEach(b => { b.innerHTML = dlCtxIcon(CTX[b.dataset.ctx]?.list || []); b.classList.toggle('on', allDl(CTX[b.dataset.ctx]?.list || [])); });
  if (!$('#player').hidden && (!id || cur()?.id === id)) renderPlayer();
}
const allDl = list => list.length > 0 && list.every(t => L.dl[t.id]);
function dlCtxIcon(list) {
  const pend = list.filter(t => DLP[t.id] != null);
  if (pend.length) { const done = list.filter(t => L.dl[t.id]).length; return `<span class="dlp">${Math.round((done + pend.reduce((a, t) => a + DLP[t.id] / 100, 0)) / list.length * 100)}%</span>`; }
  return ic(allDl(list) ? 'dlok' : 'dl');
}

/* ---------- contextes de lecture (listes affichées) ---------- */
const CTX = {};
function ctx(key, list, name) { CTX[key] = { list, name }; return key; }
function trackRow(t, key, i, o = {}) {
  const on = cur()?.id === t.id, off = !online() && !L.dl[t.id];
  const right = o.edit
    ? `<span class="edit-btns"><button class="ib" data-act="mv" data-d="-1" data-i="${i}" aria-label="Monter">${ic('up')}</button><button class="ib" data-act="mv" data-d="1" data-i="${i}" aria-label="Descendre">${ic('down')}</button><button class="ib" data-act="rmpl" data-i="${i}" aria-label="Retirer">${ic('close')}</button></span>`
    : `<button class="ib dim" data-act="tmenu" data-tid="${esc(t.id)}" data-ctx="${esc(key)}" data-i="${i}" aria-label="Options">${ic('more')}</button>`;
  return `<div class="trk${on ? ' on' : ''}${off ? ' off' : ''}" data-ctx="${esc(key)}" data-i="${i}" data-tid="${esc(t.id)}">
    ${o.num ? `<span class="num">${t.n || i + 1}</span>` : `<img class="th" loading="lazy" src="${cover(t.item)}" alt="">`}
    <div class="meta"><b>${esc(t.title)}</b><span>${dlBadge(t.id)}${esc(o.sub ? o.sub(t) : t.artist)}</span></div>${right}</div>`;
}
const card = (a, round) => `<a class="card${round ? ' round' : ''}" href="#/album/${enc(a.id)}" data-sid="${esc(a.id)}"><img loading="lazy" src="${cover(a.id)}" alt=""><b>${esc(a.title)}</b><span>${esc(a.year ? a.year + ' · ' : '')}${esc(a.artist)}</span></a>`;
const skelCards = n => Array.from({ length: n }, () => '<div class="card"><div class="ph skel"></div><b class="skel" style="height:12px;width:80%"></b></div>').join('');

/* ---------- routeur ---------- */
const route = { name: 'home', arg: '' };
const scrolls = {};
let rt = 0;
function parseHash() { const h = (location.hash || '#/home').slice(2); const i = h.indexOf('/'); return i < 0 ? { name: h || 'home', arg: '' } : { name: h.slice(0, i), arg: decodeURIComponent(h.slice(i + 1)) }; }
const NAV = [location.hash || '#/home'];
window.addEventListener('hashchange', () => { scrolls[route.key] = scrollY; const h = location.hash || '#/home'; if (NAV.length > 1 && NAV[NAV.length - 2] === h) NAV.pop(); else NAV.push(h); if (NAV.length > 60) NAV.splice(0, NAV.length - 60); render(); });
const TAB = { search: 'search', genre: 'search', lib: 'lib', pl: 'lib', liked: 'lib', dls: 'lib', hist: 'lib', settings: 'lib' };
let lastTab = 'home';
async function render(keepScroll) {
  const r = parseHash(); if (route.key !== location.hash) PLEDIT = false; route.name = r.name; route.arg = r.arg; route.key = location.hash;
  const tab = TAB[r.name] || (['album', 'artist', 'queue'].includes(r.name) ? lastTab : 'home'); lastTab = tab;
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  const tok = ++rt;
  const fn = VIEWS[r.name] || VIEWS.home;
  const y = keepScroll ? scrollY : (scrolls[route.key] || 0);
  try { await fn(r.arg, tok); } catch (e) { if (tok === rt) V.innerHTML = topbar('') + `<div class="empty"><b>Oups</b>${esc(online() ? 'Impossible de charger cette page. Réessaie.' : 'Hors ligne : cette page n’est pas disponible.')}</div>`; }
  if (tok === rt) { window.scrollTo(0, y); observeLazy(); }
}
const topbar = (title, right = '') => `<header class="top"><button class="ib" data-act="back" aria-label="Retour">${ic('back')}</button><h1>${esc(title)}</h1>${right}</header>`;
function back() { if (NAV.length > 1) history.back(); else location.hash = '#/home'; }

/* ---------- chargement paresseux des étagères ---------- */
let io = null;
function observeLazy() {
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); loadLazy(e.target); } }), { rootMargin: '300px' });
  $$('[data-lazy]').forEach(el => io.observe(el));
}
async function loadLazy(el) {
  const kind = el.dataset.lazy, tok = rt;
  if (kind === 'shelf') {
    const box = $('.hs', el);
    try {
      const r = await search(el.dataset.q, { sort: el.dataset.sort, rows: 14 });
      if (tok !== rt) return;
      box.innerHTML = r.items.length ? r.items.map(a => card(a)).join('') : '<p class="sh-msg">Rien pour le moment.</p>';
    } catch (e) { if (tok === rt) box.innerHTML = `<p class="sh-msg">${online() ? 'Chargement impossible.' : 'Hors ligne.'}</p>`; }
  } else if (kind === 'more') {
    const st = PAGER; if (!st || st.loading || st.done) return;
    st.loading = true;
    try {
      const r = await search(st.q, { sort: st.sort, rows: 30, page: st.page });
      if (tok !== rt) return;
      st.page++; st.total = r.total;
      $('#' + st.grid).insertAdjacentHTML('beforeend', r.items.map(a => card(a)).join(''));
      if (!r.items.length || st.page > Math.ceil(r.total / 30) || st.page > 40) { st.done = true; el.textContent = r.total ? '' : 'Aucun résultat.'; }
      else { st.loading = false; io.observe(el); }
      const c = $('#count'); if (c) c.textContent = r.total ? `${r.total.toLocaleString('fr-FR')} albums` : '';
    } catch (e) { st.loading = false; if (tok === rt) el.innerHTML = online() ? `<button class="btn" data-act="retry">Réessayer</button>` : 'Hors ligne : le catalogue n’est pas accessible. Tes titres téléchargés restent lisibles.'; }
  }
}
let PAGER = null;
function pager(q, sort, grid) { PAGER = { q, sort, grid, page: 1, loading: false, done: false }; return `<div class="grid" id="${grid}"></div><div class="more-load" data-lazy="more">Chargement…</div>`; }

/* ---------- vues ---------- */
const VIEWS = {};
VIEWS.home = async () => {
  const h = new Date().getHours();
  const hello = h < 5 ? 'Bonne nuit' : h < 18 ? 'Bonjour' : 'Bonsoir';
  const recentAlbums = [...new Set(L.history.map(x => T(x.id)?.item).filter(Boolean))].slice(0, 14);
  const top = Object.entries(L.plays).sort((a, b) => b[1] - a[1]).map(([id]) => T(id)).filter(Boolean).slice(0, 5);
  const quick = [
    `<a href="#/liked"><span class="qi g-liked">${ic('heartf')}</span><span>Titres likés</span></a>`,
    `<a href="#/dls"><span class="qi g-dl">${ic('dlok')}</span><span>Téléchargés</span></a>`,
    ...L.playlists.slice(0, 2).map(p => `<a href="#/pl/${enc(p.id)}">${mosaicSmall(p)}<span>${esc(p.name)}</span></a>`),
    ...recentAlbums.slice(0, 2).map(id => `<a href="#/album/${enc(id)}"><img src="${cover(id)}" alt=""><span>${esc(L.albumInfo[id]?.title || T(L.history.find(x => T(x.id)?.item === id).id).album)}</span></a>`)
  ];
  const sh = (title, q, sort, more) => `<section class="shelf" data-lazy="shelf" data-q="${esc(q)}" data-sort="${esc(sort)}"><h2>${esc(title)}${more ? `<a href="${more}">Tout afficher</a>` : ''}</h2><div class="hs">${skelCards(4)}</div></section>`;
  const off = !online();
  const dls = dlTracks();
  const k = ctx('top', top, 'Tes plus écoutés');
  const kd = ctx('homedl', dls, 'Téléchargés');
  V.innerHTML = `<div class="pagehead"><h1>${hello}</h1><a class="ib" href="#/hist" aria-label="Historique">${ic('clock')}</a><a class="ib" href="#/settings" aria-label="Réglages">${ic('gear')}</a></div>
    <div class="quick">${quick.join('')}</div>
    ${off ? `<h2 class="h2">Disponibles hors ligne</h2>${dls.length ? `<div class="list">${dls.slice(0, 30).map((t, i) => trackRow(t, kd, i)).join('')}</div>` : '<p class="empty">Aucun titre téléchargé. Une fois en ligne, touche ⤓ sur un album pour le garder.</p>'}` : ''}
    ${recentAlbums.length ? `<section class="shelf"><h2>Écoutés récemment</h2><div class="hs">${recentAlbums.map(id => { const i = L.albumInfo[id] || {}; const t = T(L.history.find(x => T(x.id)?.item === id).id); return card({ id, title: i.title || t.album, artist: i.artist || t.artist, year: i.year }); }).join('')}</div></section>` : ''}
    ${top.length >= 3 ? `<h2 class="h2">Tes plus écoutés</h2><div class="list">${top.map((t, i) => trackRow(t, k, i)).join('')}</div><div style="height:18px"></div>` : ''}
    ${off ? '' : [
      sh('Les plus écoutés', BASEQ, 'downloads desc', '#/genre/' + enc('*top')),
      sh('Nouveautés', BASEQ, 'publicdate desc', '#/genre/' + enc('*new')),
      ...['electronic', 'hip hop', 'jazz', 'lo-fi', 'rock', 'ambient', 'pop', 'chill', 'classical', 'folk', 'metal', 'reggae'].map(g => { const G = genreByKey(g); return sh(G[0], `${BASEQ} AND subject:("${g}")`, 'downloads desc', '#/genre/' + enc(g)); })
    ].join('')}`;
};
function mosaicSmall(p) {
  const ids = [...new Set(plTracks(p).map(t => t.item))].slice(0, 1);
  return ids.length ? `<img src="${cover(ids[0])}" alt="">` : `<span class="qi g-pl">${ic('note')}</span>`;
}
function mosaic(items, cls, icon) {
  const ids = [...new Set(items.map(t => t.item))];
  if (cls || !ids.length) return `<div class="mosaic ${cls || 'g-pl'}">${ic(icon || 'note')}</div>`;
  if (ids.length < 4) return `<div class="mosaic one"><img src="${cover(ids[0])}" alt=""></div>`;
  return `<div class="mosaic">${ids.slice(0, 4).map(id => `<img src="${cover(id)}" alt="">`).join('')}</div>`;
}

VIEWS.search = async () => {
  const prevQ = SQ.q;
  V.innerHTML = `<div class="sbox"><label>${ic('search')}<input id="sq" type="search" enterkeyhint="search" placeholder="Artistes, albums, styles…" autocomplete="off" value="${esc(prevQ)}"><button class="ib" data-act="sclear" aria-label="Effacer" ${prevQ ? '' : 'hidden'}>${ic('close')}</button></label></div><div id="sres"></div>`;
  const inp = $('#sq');
  inp.addEventListener('input', () => { SQ.q = inp.value; $('[data-act=sclear]').hidden = !inp.value; clearTimeout(SQ.t); SQ.t = setTimeout(runSearch, 450); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(SQ.t); runSearch(); inp.blur(); } });
  runSearch();
};
const SQ = { q: '', t: 0, filter: navigator.onLine === false ? 'mine' : 'albums' };
function cleanQ(q) { return q.replace(/[():"\\[\]{}^~*?!+\-]/g, ' ').replace(/\b(AND|OR|NOT)\b/g, ' ').trim().split(/\s+/).filter(Boolean); }
function runSearch() {
  const box = $('#sres'); if (!box) return;
  const q = SQ.q.trim();
  if (!q) {
    box.innerHTML = `${L.searches.length ? `<h2 class="h2">Recherches récentes</h2>${L.searches.slice(0, 8).map((s, i) => `<div class="recent"><button class="row" style="padding:0;min-height:44px;flex:1" data-act="sagain" data-q="${esc(s)}">${ic('clock')}<span class="meta"><b>${esc(s)}</b></span></button><button class="ib dim" data-act="sdel" data-i="${i}" aria-label="Retirer">${ic('close')}</button></div>`).join('')}<div style="height:16px"></div>` : ''}
      <h2 class="h2">Parcourir les styles</h2><div class="gtiles">${GENRES.map(g => `<a class="gtile" style="background:${g[2]}" href="#/genre/${enc(g[1])}">${esc(g[0])}</a>`).join('')}</div>`;
    return;
  }
  const words = cleanQ(q);
  const lq = q.toLowerCase();
  const local = Object.values(L.tracks).filter(t => (t.title + ' ' + t.artist + ' ' + t.album).toLowerCase().includes(lq)).slice(0, 50);
  const k = ctx('slocal', local, 'Recherche');
  box.innerHTML = `<div class="chips"><button class="chip${SQ.filter === 'albums' ? ' on' : ''}" data-act="sfilter" data-f="albums">Albums</button><button class="chip${SQ.filter === 'mine' ? ' on' : ''}" data-act="sfilter" data-f="mine">Dans ma bibliothèque (${local.length})</button></div>
    ${SQ.filter === 'mine' ? (local.length ? `<div class="list">${local.map((t, i) => trackRow(t, k, i)).join('')}</div>` : '<p class="empty">Aucun titre de ta bibliothèque ne correspond.</p>')
      : (words.length ? `<p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(`${BASEQ} AND (${words.join(' AND ')})`, 'downloads desc', 'sgrid')}` : '')}`;
  observeLazy();
}
function addSearch(q) { q = q.trim(); if (!q) return; L.searches = [q, ...L.searches.filter(s => s.toLowerCase() !== q.toLowerCase())].slice(0, 20); save(); }

VIEWS.genre = async key => {
  const special = { '*top': ['Les plus écoutés', '#ff7a45'], '*new': ['Nouveautés', '#3d5afe'] }[key];
  const G = special ? [special[0], key, special[1]] : (genreByKey(key) || [key, key, '#555']);
  const sort = GS[key] || (key === '*new' ? 'publicdate desc' : 'downloads desc');
  const q = key.startsWith('*') ? BASEQ : `${BASEQ} AND subject:("${key.replace(/"/g, '')}")`;
  const sorts = [['downloads desc', 'Populaires'], ['publicdate desc', 'Récents'], ['date desc', 'Par année'], ['titleSorter asc', 'A à Z']];
  V.innerHTML = `${topbar(G[0])}<div style="height:6px;background:${G[2]};margin:0 16px 14px;border-radius:4px"></div>
    <div class="sorts">${sorts.map(([s, l]) => `<button class="chip${s === sort ? ' on' : ''}" data-act="gsort" data-s="${esc(s)}" data-k="${esc(key)}">${l}</button>`).join('')}</div>
    <p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(q, sort, 'ggrid')}`;
};
const GS = {};

VIEWS.album = async (id, tok) => {
  V.innerHTML = topbar('') + '<div class="load">Chargement…</div>';
  const al = await getAlbum(id);
  if (tok !== rt) return;
  rememberAlbum(al);
  const key = ctx('al:' + id, al.tracks, al.title);
  const total = al.tracks.reduce((a, t) => a + (t.dur || 0), 0);
  const saved = isAlbumSaved(id);
  V.innerHTML = `${topbar('', `<button class="ib" data-act="almenu" data-id="${esc(id)}" aria-label="Options">${ic('more')}</button>`)}
  <section class="hero"><img class="hcover" src="${cover(id)}" alt="">
    <h1>${esc(al.title)}</h1>
    <a class="by" href="#/artist/${enc(al.artist)}">${esc(al.artist)}</a>
    <p class="sub">Album${al.year ? ' · ' + esc(al.year) : ''} · ${plural(al.tracks.length, 'titre')}${total ? ' · ' + fmtLong(total) : ''}</p>
    <div class="acts">
      <button class="ib${saved ? ' on' : ''}" data-act="savealb" data-id="${esc(id)}" aria-label="Enregistrer l'album">${ic(saved ? 'heartf' : 'heart')}</button>
      <button class="ib${allDl(al.tracks) ? ' on' : ''}" data-act="dlctx" data-ctx="${esc(key)}" aria-label="Télécharger l'album">${dlCtxIcon(al.tracks)}</button>
      <button class="ib" data-act="almenu" data-id="${esc(id)}" aria-label="Plus">${ic('more')}</button>
      <span class="sp"></span>
      <button class="ib${P.shuffle ? ' on' : ''}" data-act="shufctx" data-ctx="${esc(key)}" aria-label="Lecture aléatoire">${ic('shuffle')}</button>
      <button class="bigplay" data-act="playctx" data-ctx="${esc(key)}" aria-label="Lecture">${ic('play')}</button>
    </div></section>
  ${al.tracks.length ? `<div class="list">${al.tracks.map((t, i) => trackRow(t, key, i, { num: true, sub: x => x.artist + (x.dur ? ' · ' + fmt(x.dur) : '') })).join('')}</div>` : '<p class="empty">Cet album ne contient pas de fichier MP3 lisible.</p>'}
  ${al.desc ? `<details class="about"><summary>À propos de cet album</summary><p>${esc(al.desc)}</p></details>` : ''}
  <p class="lic">Licence <a href="${esc(al.lic)}" target="_blank" rel="noopener">${esc(licName(al.lic))}</a> · Artiste : ${esc(al.artist)} · <a href="https://archive.org/details/${enc(id)}" target="_blank" rel="noopener">Source : Internet Archive</a></p>`;
  syncPlay();
};

VIEWS.artist = async (name, tok) => {
  const n = name.replace(/"/g, '');
  const fol = isFollowed(n);
  V.innerHTML = `${topbar('')}<section class="hero"><div class="mosaic g-pl" style="border-radius:50%">${ic('user')}</div><h1>${esc(n)}</h1><p class="sub">Artiste</p>
    <div class="acts"><button class="btn out${fol ? ' on' : ''}" data-act="follow" data-n="${esc(n)}">${fol ? 'Abonné' : 'S’abonner'}</button><span class="sp"></span>
    <button class="ib" data-act="artshuffle" data-n="${esc(n)}" aria-label="Lecture aléatoire de l'artiste">${ic('shuffle')}</button></div></section>
    <h2 class="h2">Albums</h2><p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(`${BASEQ} AND creator:("${n}")`, 'date desc', 'agrid')}`;
};

VIEWS.lib = async () => {
  const f = LIBF.f, so = LIBF.sort;
  const items = [];
  if (!f || f === 'pl') L.playlists.forEach(p => items.push({ t: p.u || p.t, name: p.name, html: `<a class="row" href="#/pl/${enc(p.id)}">${mosaicSmall(p)}<span class="meta"><b>${esc(p.name)}</b><span>Playlist · ${plural(p.tracks.length, 'titre')}</span></span></a>` }));
  if (!f || f === 'al') L.albums.forEach(a => { const i = L.albumInfo[a.id] || {}; items.push({ t: a.t, name: i.title || a.id, html: `<a class="row" href="#/album/${enc(a.id)}"><img loading="lazy" src="${cover(a.id)}" alt=""><span class="meta"><b>${esc(i.title || a.id)}</b><span>Album · ${esc(i.artist || '')}</span></span></a>` }); });
  if (!f || f === 'ar') L.artists.forEach(a => items.push({ t: a.t, name: a.name, html: `<a class="row round" href="#/artist/${enc(a.name)}"><span class="qi g-pl" style="border-radius:50%">${ic('user')}</span><span class="meta"><b>${esc(a.name)}</b><span>Artiste</span></span></a>` }));
  items.sort(so === 'az' ? (a, b) => a.name.localeCompare(b.name, 'fr') : (a, b) => b.t - a.t);
  const nDl = Object.keys(L.dl).length;
  V.innerHTML = `<div class="pagehead"><h1>Bibliothèque</h1><button class="ib" data-act="newpl" aria-label="Créer une playlist">${ic('plus')}</button><a class="ib" href="#/settings" aria-label="Réglages">${ic('gear')}</a></div>
  <div class="chips">${[['', 'Tout'], ['pl', 'Playlists'], ['al', 'Albums'], ['ar', 'Artistes']].map(([k, l]) => `<button class="chip${f === k ? ' on' : ''}" data-act="libf" data-f="${k}">${l}</button>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;padding:0 8px 4px 16px"><button class="btn out" style="min-height:36px;padding:6px 12px;font-size:13px" data-act="libsort">${ic('sort', 's')}${so === 'az' ? 'Ordre alphabétique' : 'Récents'}</button></div>
  ${!f ? `<a class="row" href="#/liked"><span class="qi g-liked">${ic('heartf')}</span><span class="meta"><b>Titres likés</b><span>Playlist · ${plural(L.liked.length, 'titre')}</span></span></a>
  <a class="row" href="#/dls"><span class="qi g-dl">${ic('dlok')}</span><span class="meta"><b>Téléchargés</b><span>${plural(nDl, 'titre')} disponibles hors ligne</span></span></a>
  <a class="row" href="#/hist"><span class="qi g-hist">${ic('clock')}</span><span class="meta"><b>Historique d’écoute</b><span>${plural(L.history.length, 'écoute')}</span></span></a>` : ''}
  ${items.map(x => x.html).join('')}
  ${!items.length && f ? '<p class="empty">Rien ici pour l’instant.</p>' : ''}
  ${!f || f === 'pl' ? `<button class="row" style="width:100%;text-align:left" data-act="newpl"><span class="qi" style="background:var(--s2);border-radius:4px">${ic('plus')}</span><span class="meta"><b>Créer une playlist</b></span></button>` : ''}`;
};
const LIBF = { f: '', sort: 'recent' };

function listPage({ title, key, list, name, cover: cv, sub, actions = '', edit = false, empty }) {
  ctx(key, list, name);
  const total = list.reduce((a, t) => a + (t.dur || 0), 0);
  return `${topbar('', actions ? `<button class="ib" data-act="${actions}" aria-label="Options">${ic('more')}</button>` : '')}
  <section class="hero">${cv}<h1>${esc(title)}</h1><p class="sub">${esc(sub || '')}${sub ? ' · ' : ''}${plural(list.length, 'titre')}${total ? ' · ' + fmtLong(total) : ''}</p>
  <div class="acts">
    <button class="ib${allDl(list) ? ' on' : ''}" data-act="dlctx" data-ctx="${esc(key)}" aria-label="Tout télécharger">${dlCtxIcon(list)}</button>
    ${actions ? `<button class="ib" data-act="${actions}" aria-label="Plus">${ic('more')}</button>` : ''}
    ${edit ? `<button class="ib${PLEDIT ? ' on' : ''}" data-act="pledit" aria-label="Modifier l'ordre">${ic('edit')}</button>` : ''}
    <span class="sp"></span>
    <button class="ib${P.shuffle ? ' on' : ''}" data-act="shufctx" data-ctx="${esc(key)}" aria-label="Lecture aléatoire">${ic('shuffle')}</button>
    <button class="bigplay" data-act="playctx" data-ctx="${esc(key)}" aria-label="Lecture">${ic('play')}</button>
  </div></section>
  ${list.length ? `<div class="list">${list.map((t, i) => trackRow(t, key, i, { edit: edit && PLEDIT })).join('')}</div>` : `<div class="empty">${empty}</div>`}`;
}
let PLEDIT = false;
VIEWS.pl = async id => {
  const p = L.playlists.find(x => x.id === id);
  if (!p) { V.innerHTML = topbar('') + '<div class="empty"><b>Playlist introuvable</b>Elle a peut-être été supprimée.</div>'; return; }
  const list = plTracks(p);
  V.innerHTML = listPage({ title: p.name, key: 'pl:' + id, list, name: p.name, cover: mosaic(list), sub: 'Playlist', actions: 'plmenu', edit: true, empty: '<b>Ta playlist est vide</b>Ajoute des titres avec le bouton ⋯ d’un morceau.<br><a class="btn pri" href="#/search">Trouver des titres</a>' });
  syncPlay();
};
VIEWS.liked = async () => {
  const list = likedTracks();
  V.innerHTML = listPage({ title: 'Titres likés', key: 'liked', list, name: 'Titres likés', cover: mosaic([], 'g-liked', 'heartf'), sub: '', empty: '<b>Aucun titre liké</b>Touche le cœur d’un morceau pour le retrouver ici.' });
  syncPlay();
};
VIEWS.dls = async () => {
  const list = dlTracks();
  const size = Object.values(L.dl).reduce((a, x) => a + (x.size || 0), 0);
  V.innerHTML = listPage({ title: 'Téléchargés', key: 'dls', list, name: 'Téléchargés', cover: mosaic([], 'g-dl', 'dlok'), sub: fmtSize(size) + ' sur le téléphone', actions: list.length ? 'dlsmenu' : '', empty: '<b>Aucun titre téléchargé</b>Touche ⤓ sur un album, une playlist ou un titre pour l’écouter sans connexion.' });
  syncPlay();
};
VIEWS.hist = async () => {
  const seen = new Set(), list = [];
  L.history.forEach(h => { const t = T(h.id); if (t && !seen.has(t.id)) { seen.add(t.id); list.push(t); } });
  V.innerHTML = listPage({ title: 'Historique', key: 'hist', list, name: 'Historique', cover: mosaic([], 'g-hist', 'clock'), sub: 'Écoutés récemment', actions: list.length ? 'histmenu' : '', empty: '<b>Aucune écoute pour l’instant</b>' });
  syncPlay();
};
VIEWS.queue = async () => {
  const t = cur();
  if (!t) { V.innerHTML = topbar('File d’attente') + '<div class="empty"><b>Rien en lecture</b></div>'; return; }
  const after = P.order.slice(P.pos + 1).map(i => P.list[i]);
  const k = ctx('queue', after, P.from);
  V.innerHTML = `${topbar('File d’attente')}
  <p class="qhead">En cours de lecture</p><div class="list">${trackRow(t, 'qcur', 0)}</div>
  <p class="qhead">À suivre${P.from ? ' · ' + esc(P.from) : ''}${after.length ? '<button data-act="qclear">Vider</button>' : ''}</p>
  ${after.length ? `<div class="list">${after.map((x, i) => trackRow(x, k, i, { edit: true })).join('')}</div>` : '<p class="sh-msg">Rien à suivre.</p>'}
  <div class="acts" style="padding:12px 16px;margin:0">
    <button class="btn${P.shuffle ? ' pri' : ''}" data-act="shuffle">${ic('shuffle', 's')}Aléatoire</button>
    <button class="btn${P.repeat !== 'off' ? ' pri' : ''}" data-act="repeat">${ic(P.repeat === 'one' ? 'repeat1' : 'repeat', 's')}${{ off: 'Répéter', all: 'Tout répéter', one: 'Répéter un' }[P.repeat]}</button>
  </div>`;
  ctx('qcur', [t], P.from);
};
VIEWS.settings = async () => {
  let used = 0, quota = 0, persisted = false;
  try { const e = await navigator.storage.estimate(); used = e.usage || 0; quota = e.quota || 0; persisted = await navigator.storage.persisted(); } catch (e) {}
  const dlSize = Object.values(L.dl).reduce((a, x) => a + (x.size || 0), 0);
  V.innerHTML = `${topbar('Réglages')}<div class="set">
  <h3>Lecture</h3>
  <div class="line"><div>Qualité audio<small>Économie : fichiers plus légers (moins de données, moins de place)</small></div>
    <div class="seg"><button class="${L.settings.quality !== 'eco' ? 'on' : ''}" data-act="qual" data-q="best">Haute</button><button class="${L.settings.quality === 'eco' ? 'on' : ''}" data-act="qual" data-q="eco">Économie</button></div></div>
  <h3>Stockage</h3>
  <div class="line"><div>Téléchargements : ${fmtSize(dlSize)} (${plural(Object.keys(L.dl).length, 'titre')})${quota ? `<div class="meter"><i style="width:${Math.min(100, used / quota * 100).toFixed(1)}%"></i></div><small>${fmtSize(used)} utilisés sur ${fmtSize(quota)} disponibles pour l’appli</small>` : ''}</div></div>
  <div class="line"><div>Protéger les téléchargements<small>${persisted ? 'Activé : le téléphone ne les effacera pas pour faire de la place.' : 'Demande au téléphone de ne pas effacer tes titres quand il manque de place.'}</small></div>${persisted ? ic('check') : '<button class="btn" data-act="persist">Activer</button>'}</div>
  <div class="line"><div>Vider le cache<small>Pochettes et résultats de recherche gardés en mémoire. Tes titres téléchargés sont conservés.</small></div><button class="btn" data-act="clearcache">Vider</button></div>
  <h3>Sauvegarde</h3>
  <div class="line"><div>Exporter ma bibliothèque<small>Favoris, playlists, albums, artistes, historique (fichier .json). Les fichiers audio ne sont pas inclus.</small></div><button class="btn" data-act="export">Exporter</button></div>
  <div class="line"><div>Importer une sauvegarde<small>Remplace la bibliothèque actuelle.</small></div><button class="btn" data-act="import">Importer</button></div>
  <div class="line"><div>Tout effacer<small>Bibliothèque, téléchargements et cache.</small></div><button class="btn danger" data-act="wipe">Effacer</button></div>
  <h3>À propos</h3>
  <p>Ondéa ${APPV}. La musique vient des labels indépendants (netlabels) archivés sur <a href="https://archive.org/details/netlabels" target="_blank" rel="noopener">Internet Archive</a>, uniquement des albums publiés sous licence libre (Creative Commons ou domaine public). Chaque album affiche sa licence et son artiste. Les licences « NC » interdisent l’usage commercial : écoute personnelle seulement.</p>
  <p>Pour installer l’appli sur iPhone : Safari, bouton Partager, puis « Sur l’écran d’accueil ». Sur Android : menu de Chrome, « Installer l’application ».</p>
  </div>`;
};

/* ---------- menus contextuels ---------- */
function trackMenu(t, key, i, src) {
  const lk = isLiked(t.id), dl = L.dl[t.id];
  const inPl = key && key.startsWith('pl:');
  const inQ = key === 'queue';
  sheet(`<div class="sh-head"><img src="${cover(t.item)}" alt=""><div><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div></div>
    <button class="opt${lk ? ' on' : ''}" data-m="like">${ic(lk ? 'heartf' : 'heart')}${lk ? 'Retirer des titres likés' : 'Ajouter aux titres likés'}</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>
    ${inPl ? `<button class="opt" data-m="rmpl">${ic('rmpl')}Retirer de cette playlist</button>` : ''}
    ${inQ ? `<button class="opt" data-m="rmq">${ic('close')}Retirer de la file</button>` : ''}
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    <button class="opt${dl ? ' on' : ''}" data-m="dl">${ic(dl ? 'dlok' : 'dl')}${dl ? 'Supprimer le téléchargement' : 'Télécharger'}</button>
    <a class="opt" href="#/album/${enc(t.item)}" data-m="nav">${ic('album')}Voir l’album</a>
    <a class="opt" href="#/artist/${enc(t.artist)}" data-m="nav">${ic('user')}Voir l’artiste</a>
    <button class="opt" data-m="share">${ic('share')}Partager</button>
    <a class="opt" href="https://archive.org/details/${enc(t.item)}" target="_blank" rel="noopener">${ic('ext')}Licence ${esc(licName(t.lic))} · source</a>`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b) return;
    const m = b.dataset.m;
    if (m === 'nav') { closeSheet(); if (src === 'player') closePlayer(); return; }
    closeSheet();
    if (m === 'like') { toggleLike(t); if (route.name === 'liked') render(true); }
    else if (m === 'addpl') addToPlaylist([t]);
    else if (m === 'rmpl') { const p = L.playlists.find(x => 'pl:' + x.id === key); if (p) { p.tracks.splice(i, 1); p.u = Date.now(); save(); render(true); toast('Retiré de la playlist'); } }
    else if (m === 'rmq') { P.order.splice(P.pos + 1 + i, 1); if (P.qEnd > P.pos) P.qEnd--; savePlayer(); render(true); }
    else if (m === 'next') insertTrack(t, true);
    else if (m === 'queue') insertTrack(t, false);
    else if (m === 'dl') { if (dl) removeDl([t.id]); else download([t]); }
    else if (m === 'share') shareItem(t.title + ' · ' + t.artist, t.item);
  };
}
async function shareItem(title, item) {
  const url = location.origin + location.pathname + '#/album/' + enc(item);
  try { if (navigator.share) { await navigator.share({ title, text: title + ' (musique libre)', url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('Lien copié'); } catch (e) { toast(url); }
}
function addToPlaylist(tracks) {
  sheet(`<p class="sh-title">Ajouter à une playlist</p>
    <button class="opt" data-p="new">${ic('plus')}Nouvelle playlist</button>
    ${L.playlists.map(p => { const has = tracks.length === 1 && p.tracks.includes(tracks[0].id); return `<button class="opt${has ? ' on' : ''}" data-p="${esc(p.id)}">${ic(has ? 'check' : 'note')}${esc(p.name)}<span class="r">${p.tracks.length}</span></button>`; }).join('')}`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    let p;
    if (b.dataset.p === 'new') { const n = await askText('Nom de la nouvelle playlist', 'Ma playlist ' + (L.playlists.length + 1), 'Créer'); if (!n) return; p = { id: uid(), name: n, tracks: [], t: Date.now(), u: Date.now() }; L.playlists.unshift(p); }
    else { p = L.playlists.find(x => x.id === b.dataset.p); closeSheet(); }
    if (!p) return;
    let added = 0;
    tracks.forEach(t => { remember(t); if (!p.tracks.includes(t.id)) { p.tracks.push(t.id); added++; } });
    p.u = Date.now(); save();
    toast(added ? `Ajouté à « ${p.name} »` : `Déjà dans « ${p.name} »`);
    if (route.name === 'lib' || (route.name === 'pl' && route.arg === p.id)) render(true);
  };
}
async function newPlaylist() {
  const n = await askText('Nom de la playlist', 'Ma playlist ' + (L.playlists.length + 1), 'Créer');
  if (!n) return;
  const p = { id: uid(), name: n, tracks: [], t: Date.now(), u: Date.now() };
  L.playlists.unshift(p); save(); location.hash = '#/pl/' + enc(p.id);
}
function albumMenu(id) {
  const k = 'al:' + id, al = CTX[k]; if (!al) return;
  const saved = isAlbumSaved(id);
  sheet(`<div class="sh-head"><img src="${cover(id)}" alt=""><div><b>${esc(al.name)}</b><span>${esc(L.albumInfo[id]?.artist || '')}</span></div></div>
    <button class="opt${saved ? ' on' : ''}" data-m="save">${ic(saved ? 'heartf' : 'heart')}${saved ? 'Retirer de la bibliothèque' : 'Ajouter à la bibliothèque'}</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    <button class="opt" data-m="dl">${ic(allDl(al.list) ? 'trash' : 'dl')}${allDl(al.list) ? 'Supprimer les téléchargements' : 'Télécharger l’album'}</button>
    <a class="opt" href="#/artist/${enc(L.albumInfo[id]?.artist || '')}" data-m="nav">${ic('user')}Voir l’artiste</a>
    <button class="opt" data-m="share">${ic('share')}Partager</button>
    <a class="opt" href="https://archive.org/details/${enc(id)}" target="_blank" rel="noopener">${ic('ext')}Voir sur Internet Archive</a>`);
  $('#sheet').onclick = e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; closeSheet();
    if (m === 'save') saveAlbum(id);
    else if (m === 'addpl') addToPlaylist(al.list);
    else if (m === 'queue') addManyToQueue(al.list);
    else if (m === 'dl') { if (allDl(al.list)) removeDl(al.list.map(t => t.id)); else download(al.list); }
    else if (m === 'share') shareItem(al.name, id);
  };
}
function saveAlbum(id) {
  if (isAlbumSaved(id)) { L.albums = L.albums.filter(a => a.id !== id); toast('Album retiré de la bibliothèque'); }
  else { L.albums.unshift({ id, t: Date.now() }); toast('Album ajouté à la bibliothèque'); }
  save();
  $$(`[data-act=savealb]`).forEach(b => { const s = isAlbumSaved(id); b.classList.toggle('on', s); b.innerHTML = ic(s ? 'heartf' : 'heart'); });
}
function plMenu(id) {
  const p = L.playlists.find(x => x.id === id); if (!p) return;
  const list = plTracks(p);
  sheet(`<p class="sh-title">${esc(p.name)}</p>
    <button class="opt" data-m="rename">${ic('edit')}Renommer</button>
    <button class="opt" data-m="edit">${ic('sort')}${PLEDIT ? 'Terminer la modification' : 'Modifier l’ordre et retirer des titres'}</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    <button class="opt" data-m="dl">${ic(allDl(list) ? 'trash' : 'dl')}${allDl(list) ? 'Supprimer les téléchargements' : 'Tout télécharger'}</button>
    <button class="opt" data-m="dup">${ic('addpl')}Dupliquer</button>
    <button class="opt" data-m="del" style="color:#ff8a80">${ic('trash')}Supprimer la playlist</button>`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; closeSheet();
    if (m === 'rename') { const n = await askText('Renommer la playlist', p.name); if (n) { p.name = n; p.u = Date.now(); save(); render(true); } }
    else if (m === 'edit') { PLEDIT = !PLEDIT; render(true); }
    else if (m === 'queue') addManyToQueue(list);
    else if (m === 'dl') { if (allDl(list)) removeDl(list.map(t => t.id)); else download(list); }
    else if (m === 'dup') { const c = { ...p, id: uid(), name: p.name + ' (copie)', tracks: [...p.tracks], t: Date.now(), u: Date.now() }; L.playlists.unshift(c); save(); location.hash = '#/pl/' + enc(c.id); }
    else if (m === 'del') { if (await confirmBox(`Supprimer « ${p.name} » ?`, 'Supprimer')) { L.playlists = L.playlists.filter(x => x.id !== id); save(); toast('Playlist supprimée'); location.hash = '#/lib'; } }
  };
}

/* ---------- clics ---------- */
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-act]');
  if (!a) {
    const row = e.target.closest('.trk');
    if (row && !e.target.closest('button')) {
      const c = CTX[row.dataset.ctx]; if (!c) return;
      const i = +row.dataset.i, t = c.list[i];
      if (!online() && !L.dl[t.id]) { toast('Hors ligne : ce titre n’est pas téléchargé'); return; }
      if (row.dataset.ctx === 'queue') { P.pos = P.pos + 1 + i; loadCur(true); render(true); return; }
      if (row.dataset.ctx === 'qcur') { toggle(); return; }
      if (cur()?.id === t.id && P.ctxKey === row.dataset.ctx) { toggle(); return; }
      P.ctxKey = row.dataset.ctx;
      playFrom(c.list, i, c.name);
      return;
    }
    const sc = e.target.closest('[data-sid]');
    if (sc && route.name === 'search') addSearch(SQ.q);
    return;
  }
  const act = a.dataset.act;
  switch (act) {
    case 'back': back(); break;
    case 'toggle': toggle(); break;
    case 'next': next(); break;
    case 'prev': prev(); break;
    case 'shuffle': toggleShuffle(); if (route.name === 'queue') render(true); break;
    case 'repeat': cycleRepeat(); if (route.name === 'queue') render(true); break;
    case 'openPlayer': openPlayer(); break;
    case 'closePlayer': closePlayer(); break;
    case 'likeCur': toggleLike(cur()); if (route.name === 'liked') render(true); break;
    case 'go': closePlayer(); location.hash = a.dataset.h; break;
    case 'sleep': sleepMenu(); break;
    case 'dlcur': { const t = cur(); if (!t) break; if (L.dl[t.id]) { if (await confirmBox('Supprimer ce titre de tes téléchargements ?', 'Supprimer')) removeDl([t.id]); } else download([t]); break; }
    case 'tmenu': {
      const key = a.dataset.ctx, i = +a.dataset.i;
      const t = a.dataset.src === 'player' ? cur() : (CTX[key]?.list[i] || T(a.dataset.tid));
      if (t) trackMenu(t, key, i, a.dataset.src); break;
    }
    case 'playctx': {
      const key = a.dataset.ctx, c = CTX[key]; if (!c || !c.list.length) break;
      if (P.ctxKey === key && cur() && c.list.some(t => t.id === cur().id)) { toggle(); break; }
      const pl = online() ? c.list : c.list.filter(t => L.dl[t.id]);
      if (!pl.length) { toast('Hors ligne : rien de téléchargé ici'); break; }
      P.ctxKey = key; playFrom(pl, 0, c.name, { shuffle: P.shuffle, random: P.shuffle }); break;
    }
    case 'shufctx': {
      const key = a.dataset.ctx, c = CTX[key]; if (!c || !c.list.length) break;
      const pl = online() ? c.list : c.list.filter(t => L.dl[t.id]);
      if (!pl.length) { toast('Hors ligne : rien de téléchargé ici'); break; }
      P.ctxKey = key; playFrom(pl, 0, c.name, { shuffle: true, random: true }); syncModes();
      $$('[data-act=shufctx]').forEach(b => b.classList.add('on')); break;
    }
    case 'dlctx': {
      const c = CTX[a.dataset.ctx]; if (!c) break;
      if (allDl(c.list)) { if (await confirmBox('Supprimer ces titres de tes téléchargements ?', 'Supprimer')) removeDl(c.list.map(t => t.id)); }
      else download(c.list);
      break;
    }
    case 'savealb': saveAlbum(a.dataset.id); break;
    case 'almenu': albumMenu(a.dataset.id); break;
    case 'plmenu': plMenu(route.arg); break;
    case 'pledit': PLEDIT = !PLEDIT; render(true); break;
    case 'mv': {
      const i = +a.dataset.i, d = +a.dataset.d;
      if (route.name === 'pl') { const p = L.playlists.find(x => x.id === route.arg); const j = i + d; if (!p || j < 0 || j >= p.tracks.length) break; [p.tracks[i], p.tracks[j]] = [p.tracks[j], p.tracks[i]]; p.u = Date.now(); save(); render(true); }
      else if (route.name === 'queue') { const a1 = P.pos + 1 + i, b1 = a1 + d; if (b1 <= P.pos || b1 >= P.order.length) break; [P.order[a1], P.order[b1]] = [P.order[b1], P.order[a1]]; savePlayer(); render(true); }
      break;
    }
    case 'rmpl': {
      const i = +a.dataset.i;
      if (route.name === 'pl') { const p = L.playlists.find(x => x.id === route.arg); if (p) { p.tracks.splice(i, 1); p.u = Date.now(); save(); render(true); } }
      else if (route.name === 'queue') { P.order.splice(P.pos + 1 + i, 1); if (P.qEnd > P.pos) P.qEnd = Math.max(P.pos, P.qEnd - 1); savePlayer(); render(true); }
      break;
    }
    case 'qclear': P.order.length = P.pos + 1; P.qEnd = P.pos; savePlayer(); render(true); break;
    case 'newpl': newPlaylist(); break;
    case 'libf': LIBF.f = a.dataset.f; render(true); break;
    case 'libsort': LIBF.sort = LIBF.sort === 'az' ? 'recent' : 'az'; render(true); break;
    case 'follow': {
      const n = a.dataset.n;
      if (isFollowed(n)) L.artists = L.artists.filter(x => x.name !== n); else L.artists.unshift({ name: n, t: Date.now() });
      save(); a.textContent = isFollowed(n) ? 'Abonné' : 'S’abonner'; toast(isFollowed(n) ? 'Artiste ajouté à ta bibliothèque' : 'Abonnement retiré'); break;
    }
    case 'artshuffle': {
      try {
        toast('Préparation de la lecture…');
        const r = await search(`${BASEQ} AND creator:("${a.dataset.n}")`, { rows: 6 });
        const als = await Promise.all(r.items.map(x => getAlbum(x.id).catch(() => null)));
        const list = als.filter(Boolean).flatMap(x => x.tracks);
        if (list.length) { P.ctxKey = 'artist'; playFrom(list, 0, a.dataset.n, { shuffle: true, random: true }); } else toast('Aucun titre trouvé');
      } catch (err) { toast('Impossible de charger les titres'); }
      break;
    }
    case 'gsort': GS[a.dataset.k] = a.dataset.s; render(); break;
    case 'sclear': SQ.q = ''; $('#sq').value = ''; a.hidden = true; runSearch(); $('#sq').focus(); break;
    case 'sagain': SQ.q = a.dataset.q; $('#sq').value = SQ.q; $('[data-act=sclear]').hidden = false; runSearch(); break;
    case 'sdel': L.searches.splice(+a.dataset.i, 1); save(); runSearch(); break;
    case 'sfilter': SQ.filter = a.dataset.f; runSearch(); break;
    case 'retry': render(true); break;
    case 'dlsmenu': {
      sheet(`<p class="sh-title">Téléchargés</p><button class="opt" data-m="all" style="color:#ff8a80">${ic('trash')}Supprimer tous les téléchargements</button>`);
      $('#sheet').onclick = async ev => { if (!ev.target.closest('[data-m]')) return; closeSheet(); if (await confirmBox('Supprimer tous les titres téléchargés ?', 'Tout supprimer')) removeDl(Object.keys(L.dl)); };
      break;
    }
    case 'histmenu': {
      sheet(`<p class="sh-title">Historique</p><button class="opt" data-m="all" style="color:#ff8a80">${ic('trash')}Effacer l’historique</button>`);
      $('#sheet').onclick = async ev => { if (!ev.target.closest('[data-m]')) return; closeSheet(); if (await confirmBox('Effacer tout l’historique d’écoute ?', 'Effacer')) { L.history = []; L.plays = {}; save(); render(); } };
      break;
    }
    case 'qual': L.settings.quality = a.dataset.q; save(); render(true); toast(a.dataset.q === 'eco' ? 'Qualité économie (nouveaux titres)' : 'Haute qualité (nouveaux titres)'); break;
    case 'persist': await persist(); render(true); break;
    case 'clearcache': {
      await DB.clear('cache').catch(() => {});
      try { const ks = await caches.keys(); await Promise.all(ks.filter(k => k.startsWith('ondea-img')).map(k => caches.delete(k))); } catch (err) {}
      toast('Cache vidé'); render(true); break;
    }
    case 'export': {
      const data = JSON.stringify({ app: 'ondea', v: APPV, date: new Date().toISOString(), lib: { ...L, dl: {}, player: null } });
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      const d = new Date(), stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const ln = document.createElement('a'); ln.href = url; ln.download = `ondea-sauvegarde-${stamp}.json`; document.body.appendChild(ln); ln.click(); ln.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000); toast('Sauvegarde exportée'); break;
    }
    case 'import': $('#importFile').click(); break;
    case 'wipe': {
      if (!(await confirmBox('Tout effacer : bibliothèque, téléchargements et cache ?', 'Tout effacer'))) break;
      A.pause(); A.removeAttribute('src'); P.list = []; P.order = []; P.pos = -1;
      await Promise.all(['kv', 'blobs', 'cache'].map(s => DB.clear(s).catch(() => {})));
      L = blank(); save(); syncNow(); toast('Tout a été effacé'); location.hash = '#/home'; break;
    }
  }
});
$('#sheet').addEventListener('click', e => {
  const b = e.target.closest('[data-sleep]'); if (!b) return;
  const v = b.dataset.sleep; closeSheet();
  if (v === 'off') { P.sleepAt = 0; P.stopAfter = false; toast('Minuteur désactivé'); }
  else if (v === 'end') { P.sleepAt = 0; P.stopAfter = true; toast('Arrêt à la fin du titre'); }
  else { P.stopAfter = false; P.sleepAt = Date.now() + v * 60000; toast(`Arrêt dans ${v} minutes`); }
  renderPlayer();
});
$('#importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== 'ondea' || !d.lib) throw new Error('format');
    if (!(await confirmBox('Remplacer ta bibliothèque par cette sauvegarde ?', 'Remplacer'))) return;
    const keepDl = L.dl;
    L = { ...blank(), ...d.lib, dl: keepDl, player: L.player };
    save(); toast('Sauvegarde importée'); render();
  } catch (err) { toast('Fichier de sauvegarde invalide'); }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  if (e.key === 'Escape') { if (!$('#sheetWrap').hidden) closeSheet(); else if (!$('#player').hidden) closePlayer(); }
});

/* geste : glisser vers le bas pour fermer le lecteur */
(() => {
  let y0 = null;
  const el = $('#player');
  el.addEventListener('touchstart', e => { if (el.scrollTop <= 0 && !e.target.closest('input')) y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) closePlayer(); y0 = null; }, { passive: true });
})();

/* ---------- hors ligne ---------- */
function netState() {
  const off = !online();
  $('#offline').hidden = !off; document.body.classList.toggle('is-off', off);
}
window.addEventListener('online', () => { netState(); toast('De retour en ligne'); render(true); });
window.addEventListener('offline', () => { netState(); SQ.filter = 'mine'; render(true); });

/* ---------- mise à jour automatique ---------- */
function setupSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    const doReload = () => { if (reloading) return; reloading = true; savePlayer(); setTimeout(() => location.reload(), 450); };
    if (A.paused) doReload(); else { toast('Mise à jour prête : elle s’installera à la pause'); A.addEventListener('pause', doReload, { once: true }); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    const chk = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') chk(); });
    setInterval(chk, 30 * 60e3);
  }).catch(() => {});
}

/* ---------- démarrage ---------- */
(async () => {
  netState();
  await DB.open();
  try { const saved = await DB.get('kv', 'lib'); if (saved && saved.v) L = { ...blank(), ...saved, settings: { ...blank().settings, ...(saved.settings || {}) } }; } catch (e) {}
  // nettoyer les téléchargements dont le fichier a disparu
  DB.keys('blobs').then(ks => { const s = new Set(ks); let ch = false; Object.keys(L.dl).forEach(id => { if (!s.has(id)) { delete L.dl[id]; ch = true; } }); if (ch) save(); }).catch(() => {});
  const ps = L.player;
  if (ps && ps.list?.length) {
    P.list = ps.list; P.order = Array.isArray(ps.order) && ps.order.length ? ps.order.filter(i => i < ps.list.length) : ps.list.map((_, i) => i);
    P.pos = Math.min(Math.max(0, ps.pos || 0), P.order.length - 1); P.shuffle = !!ps.shuffle; P.repeat = ps.repeat || 'off';
    P.from = ps.from || ''; P.fromHash = ps.fromHash || ''; P.qEnd = ps.qEnd ?? P.pos; P.resume = ps.time || 0;
  }
  syncNow();
  await render();
  setupSW();
})();
window.ondeaDebug = { A, P, get L() { return L; } };
window.addEventListener('pagehide', () => { savePlayer(); DB.put('kv', 'lib', L).catch(() => {}); });
})();
