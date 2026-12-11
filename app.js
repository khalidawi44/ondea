'use strict';
(() => {
const APPV = '1.2.0';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;
const V = $('#view');
const A = new Audio();
A.preload = 'auto';
A.setAttribute('playsinline', '');
const VID = document.createElement('video');
VID.className = 'vid'; VID.playsInline = true; VID.setAttribute('playsinline', ''); VID.controls = true; VID.preload = 'auto';
$('.yt-frame').appendChild(VID);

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
  checkc: `<circle cx="12" cy="12" r="10" ${F}/><path d="M7.5 12.5l3 3 6-6.5" style="stroke:#1b0d05;stroke-width:2.4"/>`,
  sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  stopafter: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
  yt: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" ' + F + '/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  fullx: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  taller: '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
  shorter: '<path d="M12 2v8M12 14v8M8 6l4 4 4-4M8 18l4-4 4 4"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  select: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><path d="M14 6.5h7M14 17.5h7"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  totop: '<path d="M12 19V5M5 12l7-7 7 7"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ''}</svg>`;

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
const PH = 'data:image/svg+xml,' + enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#2b2420"/><path d="M10 16.5V8.2l6.5-1.4v8" fill="none" stroke="#a99f96" stroke-width="1.1"/><circle cx="8.6" cy="16.5" r="1.6" fill="#a99f96"/><circle cx="15.1" cy="14.9" r="1.6" fill="#a99f96"/></svg>');
const PHV = 'data:image/svg+xml,' + enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 18"><rect width="32" height="18" fill="#2b2420"/><path d="M13.5 6v6l5-3z" fill="#a99f96"/></svg>');
const cover = id => 'https://archive.org/services/img/' + enc(id);
const COV = {}, ACOV = {}, PCOV = {};
const albCover = name => { const a = L.localAlbums && L.localAlbums[name]; return a && a.cover ? ACOV[a.id] : ''; };
function tcover(t) {
  if (!t) return PH;
  if (t.src === 'loc') return COV[t.id] || albCover(t.album) || (t.kind === 'video' ? PHV : PH);
  if (t.thumb) return t.thumb;
  if (t.item) return cover(t.item);
  return PH;
}
const isLocal = t => t && t.src === 'loc';
const canDl = t => t && !t.src;
const wide = t => t && (t.src === 'yt' || (t.src === 'loc' && t.kind === 'video'));
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const fmtLong = s => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h} h ${m} min` : `${m} min`; };
const fmtSize = b => b > 1e9 ? (b / 1e9).toFixed(2) + ' Go' : b > 1e6 ? (b / 1e6).toFixed(1) + ' Mo' : Math.round((b || 0) / 1e3) + ' Ko';
const parseLen = v => { if (v == null) return 0; v = String(v); if (v.includes(':')) return v.split(':').reduce((a, x) => a * 60 + (+x || 0), 0); return +v || 0; };
const str = v => Array.isArray(v) ? v.join(', ') : (v || '');
const one = v => Array.isArray(v) ? v[0] : v;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const shuffleArr = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w, pl) => `${n} ${n > 1 ? (pl || w + 's') : w}`;
function licName(u) {
  u = String(u || '');
  if (/publicdomain\/zero/.test(u)) return 'CC0 (domaine public)';
  if (/publicdomain/.test(u)) return 'Domaine public';
  const m = u.match(/licenses\/([a-z-]+)\/?([\d.]+)?/i);
  return m ? 'CC ' + m[1].toUpperCase() + (m[2] ? ' ' + m[2] : '') : 'Licence libre';
}
const online = () => navigator.onLine !== false;
const dec = s => { const t = document.createElement('textarea'); t.innerHTML = String(s || ''); return t.value; };
const isoDur = s => { const m = String(s || '').match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/); return m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0; };
const cleanCh = s => dec(s).replace(/\s*VEVO$/i, '').replace(/ - Topic$/, '').trim();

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
    if (!this.db) return Promise.resolve(fn(null, mem[st]));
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
const blank = () => ({ v: 2, tracks: {}, albumInfo: {}, liked: [], albums: [], artists: [], playlists: [], history: [], plays: {}, dl: {}, locals: [], localAlbums: {}, searches: [], ytSearches: [], settings: { quality: 'best', ytKey: '' }, player: null });
let L = blank();
let saveT = 0;
function save() { clearTimeout(saveT); saveT = setTimeout(() => DB.put('kv', 'lib', L).catch(() => {}), 250); }
const KEEP = ['id', 'item', 'file', 'title', 'artist', 'album', 'dur', 'n', 'lic', 'src', 'vid', 'url', 'thumb', 'page', 'ch', 'genre', 'year', 'kind', 'size', 'fname', 'hasCover', 'added'];
function slim(t) { const o = {}; KEEP.forEach(k => { if (t[k] != null && t[k] !== '') o[k] = t[k]; }); o.title = o.title || 'Sans titre'; o.artist = o.artist || 'Artiste inconnu'; return o; }
function remember(t) { if (t && t.id && !isLocal(t)) L.tracks[t.id] = { ...(L.tracks[t.id] || {}), ...slim(t) }; return t; }
function rememberAlbum(al) { L.albumInfo[al.id] = { title: al.title, artist: al.artist, year: al.year }; }
const T = id => L.tracks[id];
const isLiked = id => L.liked.some(x => x.id === id);
const isAlbumSaved = id => L.albums.some(x => x.id === id);
const likedTracks = () => L.liked.map(x => T(x.id) && { ...T(x.id), added: x.t }).filter(Boolean);
const dlTracks = () => Object.keys(L.dl).sort((a, b) => L.dl[b].t - L.dl[a].t).map(id => T(id) && { ...T(id), added: L.dl[id].t }).filter(Boolean);
const plTracks = p => p.tracks.map(T).filter(Boolean);
const localTracks = () => L.locals.map(x => T(x.id)).filter(Boolean);
function setLike(t, on) {
  if (on && !isLiked(t.id)) { remember(t); L.liked.unshift({ id: t.id, t: Date.now() }); }
  if (!on) L.liked = L.liked.filter(x => x.id !== t.id);
}
function toggleLike(t) {
  if (!t) return;
  if (isLiked(t.id)) {
    const before = L.liked.slice();
    setLike(t, false); toast('Retiré des titres likés', () => { L.liked = before; save(); syncLikes(); if (route.name === 'liked') render(true); });
  } else { setLike(t, true); toast('Ajouté aux titres likés'); }
  save(); syncLikes();
}

/* ---------- réseau ---------- */
async function fetchJSON(url, ms = 15000) {
  const c = new AbortController(); const tm = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { signal: c.signal });
    if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
    return await r.json();
  } finally { clearTimeout(tm); }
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
  const year = String(m.date || m.year || '').slice(0, 4);
  const subj = String(one(m.subject) || '').split(/[;,]/)[0].trim();
  const genre = subj ? subj.charAt(0).toUpperCase() + subj.slice(1) : '';
  const tracks = Object.values(groups).map(({ r, list }) => {
    list.sort((a, b) => kbps(a.format) - kbps(b.format));
    const f = eco ? (list.find(x => kbps(x.format) >= 96) || list[0]) : list[list.length - 1];
    const name = (r.title || f.title || f.name.split('/').pop().replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/^\s*\d+\s*[-.]?\s*/, '')).trim();
    const n = parseInt(String(r.track || f.track || '').split('/')[0], 10) || 0;
    return { id: id + '/' + f.name, item: id, file: f.name, title: name || f.name, artist: str(r.artist || r.creator || f.artist) || artist, album: title, dur: parseLen(r.length || f.length), n, lic: m.licenseurl || '', genre, year };
  }).sort((a, b) => (a.n || 999) - (b.n || 999) || a.file.localeCompare(b.file, 'fr', { numeric: true }));
  let desc = '';
  try { desc = new DOMParser().parseFromString(String(one(m.description) || ''), 'text/html').body.textContent.trim().replace(/\n{3,}/g, '\n\n').slice(0, 1500); } catch (e) {}
  return { id, title, artist, year, lic: m.licenseurl || '', desc, tracks };
}
async function getAlbum(id) { return parseAlbum(id, await cached('a:' + id, 'https://archive.org/metadata/' + enc(id), 7 * 864e5)); }
const audioUrl = t => t.src === 'jm' ? t.url : 'https://archive.org/download/' + enc(t.item) + '/' + t.file.split('/').map(enc).join('/');

/* Jamendo, via l'API publique Openverse */
function mkJm(r) {
  const g = Array.isArray(r.genres) && r.genres[0] ? String(r.genres[0]) : '';
  return { id: 'jm:' + r.id, src: 'jm', url: r.url, title: r.title || 'Sans titre', artist: r.creator || 'Artiste inconnu', album: (r.audio_set && r.audio_set.title) || 'Jamendo', dur: Math.round((r.duration || 0) / 1000), thumb: r.thumbnail || '', page: r.foreign_landing_url || '', lic: r.license_url || '', genre: g ? g.charAt(0).toUpperCase() + g.slice(1) : '' };
}
async function ovSearch(params, page = 1) {
  const qs = new URLSearchParams({ source: 'jamendo', page_size: '20', page: String(page), ...params });
  const url = 'https://api.openverse.org/v1/audio/?' + qs;
  const d = await cached('ov:' + url, url);
  return { total: d.result_count || 0, pages: d.page_count || 0, items: (d.results || []).filter(r => r.url).map(mkJm) };
}
const ovErr = e => !online() ? 'Hors ligne : Jamendo n’est pas accessible.' : e && e.status === 429 ? 'Jamendo limite les recherches : réessaie dans une minute.' : 'Jamendo ne répond pas. Réessaie.';

/* YouTube (API officielle, clé personnelle) */
async function ytApi(path, params, maxAge = 6 * 3600e3) {
  const key = L.settings.ytKey;
  if (!key) { const e = new Error('nokey'); e.code = 'nokey'; throw e; }
  const ck = 'yt:' + path + '?' + new URLSearchParams(params);
  const hit = await DB.get('cache', ck).catch(() => null);
  if (hit && (!online() || Date.now() - hit.t < maxAge)) return hit.d;
  let r, d;
  try { r = await fetch('https://www.googleapis.com/youtube/v3/' + path + '?' + new URLSearchParams({ ...params, key })); d = await r.json().catch(() => ({})); }
  catch (e) { if (hit) return hit.d; throw e; }
  if (!r.ok) { const er = d && d.error || {}; const e = new Error(er.message || 'HTTP ' + r.status); e.code = (er.errors && er.errors[0] && er.errors[0].reason) || ''; throw e; }
  DB.put('cache', ck, { t: Date.now(), d }).catch(() => {});
  return d;
}
function ytErr(e) {
  const c = (e && e.code) || '', m = (e && e.message) || '';
  if (c === 'nokey') return 'Ajoute ta clé YouTube pour chercher.';
  if (/quota/i.test(c)) return 'Quota YouTube du jour atteint (environ 100 recherches par jour). Réessaie demain.';
  if (/API key not valid|keyInvalid/i.test(m + c)) return 'Clé YouTube invalide : vérifie-la dans l’onglet YouTube, bouton Réglages.';
  if (/Referer|referer|blocked/i.test(m + c)) return 'Clé refusée : la restriction de site doit être khalidawi44.github.io/*';
  if (/accessNotConfigured|has not been used|disabled/i.test(m + c)) return 'L’API « YouTube Data API v3 » n’est pas activée sur ton projet Google.';
  return online() ? 'YouTube ne répond pas. Réessaie.' : 'Hors ligne : YouTube n’est pas accessible.';
}
function mkYt(sn, vid) {
  const th = sn.thumbnails || {};
  return { id: 'yt:' + vid, src: 'yt', vid, title: dec(sn.title), artist: cleanCh(sn.videoOwnerChannelTitle || sn.channelTitle || 'YouTube'), ch: sn.videoOwnerChannelId || sn.channelId || '', album: 'YouTube', thumb: (th.medium || th.high || th.default || {}).url || `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`, dur: 0 };
}
async function ytFill(list) {
  for (let i = 0; i < list.length; i += 50) {
    const part = list.slice(i, i + 50); if (!part.length) continue;
    try {
      const d = await ytApi('videos', { part: 'contentDetails', id: part.map(t => t.vid).join(','), maxResults: '50' }, 7 * 864e5);
      const m = {}; (d.items || []).forEach(v => { m[v.id] = isoDur(v.contentDetails && v.contentDetails.duration); });
      part.forEach(t => { if (m[t.vid] != null) t.dur = m[t.vid]; });
    } catch (e) {}
  }
  return list;
}
async function ytSearch(q, type, token = '') {
  const p = { part: 'snippet', q, type, maxResults: '25', regionCode: 'FR' };
  if (type === 'video') { p.videoEmbeddable = 'true'; p.videoSyndicated = 'true'; }
  if (token) p.pageToken = token;
  const d = await ytApi('search', p);
  const its = d.items || [];
  let items;
  if (type === 'video') items = await ytFill(its.filter(x => x.id && x.id.videoId).map(x => mkYt(x.snippet, x.id.videoId)));
  else if (type === 'channel') items = its.map(x => ({ id: x.id.channelId || x.snippet.channelId, title: dec(x.snippet.title), thumb: ((x.snippet.thumbnails || {}).medium || (x.snippet.thumbnails || {}).default || {}).url || '' }));
  else items = its.filter(x => x.id && x.id.playlistId).map(x => ({ id: x.id.playlistId, title: dec(x.snippet.title), ch: cleanCh(x.snippet.channelTitle), thumb: ((x.snippet.thumbnails || {}).medium || {}).url || '' }));
  return { items, next: d.nextPageToken || '' };
}
async function ytTrending() {
  const d = await ytApi('videos', { part: 'snippet,contentDetails,status', chart: 'mostPopular', videoCategoryId: '10', regionCode: 'FR', maxResults: '30' }, 3 * 3600e3);
  return (d.items || []).filter(v => !v.status || v.status.embeddable !== false).map(v => { const t = mkYt(v.snippet, v.id); t.dur = isoDur(v.contentDetails && v.contentDetails.duration); return t; });
}
async function ytPlaylistItems(pid, max = 200) {
  let token = '', out = [];
  do {
    const p = { part: 'snippet,contentDetails', playlistId: pid, maxResults: '50' }; if (token) p.pageToken = token;
    const d = await ytApi('playlistItems', p);
    (d.items || []).forEach(x => { const sn = x.snippet || {}; const vid = (x.contentDetails || {}).videoId || (sn.resourceId || {}).videoId; if (vid && sn.thumbnails && !/^(Deleted|Private) video$/.test(sn.title)) out.push(mkYt(sn, vid)); });
    token = d.nextPageToken || '';
  } while (token && out.length < max);
  return ytFill(out);
}
function parseYtLink(u) {
  u = String(u || '').trim();
  if (/^[\w-]{11}$/.test(u)) return { v: u, list: '' };
  try {
    const x = new URL(u.startsWith('http') ? u : 'https://' + u);
    const h = x.hostname.replace(/^(www|m|music)\./, '');
    let v = '';
    if (h === 'youtu.be') v = x.pathname.slice(1, 12);
    else if (/youtube(-nocookie)?\.com$/.test(h)) { v = x.searchParams.get('v') || ''; const m = x.pathname.match(/^\/(shorts|embed|live)\/([\w-]{11})/); if (m) v = m[2]; }
    return { v: /^[\w-]{11}$/.test(v) ? v : '', list: x.searchParams.get('list') || '' };
  } catch (e) { return { v: '', list: '' }; }
}

/* ---------- toast, feuilles, dialogues ---------- */
let toastT = 0;
function toast(msg, undo, ms = 2600) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>` + (undo ? '<button class="tbtn">Annuler</button>' : '');
  el.hidden = false; clearTimeout(toastT);
  if (undo) el.querySelector('.tbtn').onclick = () => { el.hidden = true; undo(); };
  toastT = setTimeout(() => { el.hidden = true; }, undo ? Math.max(ms, 4500) : ms);
}
let sheetClose = null;
function sheet(html, onClose) {
  $('#sheet').innerHTML = `<div class="grab"></div><button class="ib sh-x" data-shx aria-label="Fermer">${ic('close')}</button>` + html;
  $('#sheet').onclick = null; $('#sheet').scrollTop = 0;
  $('#sheetWrap').hidden = false; sheetClose = onClose || null;
}
function closeSheet() { if ($('#sheetWrap').hidden) return; $('#sheetWrap').hidden = true; $('#sheet').innerHTML = ''; $('#sheet').onclick = null; const f = sheetClose; sheetClose = null; if (f) f(); }
$('#sheetWrap').addEventListener('click', e => { if (e.target.id === 'sheetWrap' || e.target.closest('[data-shx]')) closeSheet(); });
(() => { let y0 = null; const s = $('#sheet');
  s.addEventListener('touchstart', e => { y0 = s.scrollTop <= 0 && !e.target.closest('input,textarea,select') ? e.touches[0].clientY : null; }, { passive: true });
  s.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 90) closeSheet(); y0 = null; }, { passive: true });
})();
function askText(title, value = '', ok = 'Valider', ph = '') {
  return new Promise(res => {
    let done = false;
    sheet(`<p class="sh-title">${esc(title)}</p><form id="askF"><input type="text" id="askI" maxlength="300" value="${esc(value)}" placeholder="${esc(ph)}" autocomplete="off" autocapitalize="off"></form>
      <div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">${esc(ok)}</button></div>`, () => { if (!done) res(null); });
    const inp = $('#askI'); setTimeout(() => { inp.focus(); inp.select(); }, 80);
    const fin = v => { done = true; closeSheet(); res(v); };
    $('#askF').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (v) fin(v); };
    $('#sheet [data-sh=ok]').onclick = () => { const v = inp.value.trim(); if (v) fin(v); };
    $('#sheet [data-sh=no]').onclick = () => fin(null);
  });
}
function confirmBox(msg, ok = 'Confirmer') {
  return new Promise(res => {
    let done = false;
    sheet(`<p class="sh-title">${esc(msg)}</p><div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">${esc(ok)}</button></div>`, () => { if (!done) res(false); });
    $('#sheet [data-sh=ok]').onclick = () => { done = true; closeSheet(); res(true); };
    $('#sheet [data-sh=no]').onclick = () => { done = true; closeSheet(); res(false); };
  });
}

/* ---------- moteur de lecture : audio, vidéo locale, YouTube ---------- */
const P = { list: [], order: [], pos: -1, shuffle: false, repeat: 'off', from: '', fromHash: '', stopAfter: false, qEnd: -1, url: null, vurl: null, counted: false, sleepAt: 0, tok: 0, ctxKey: '' };
const cur = () => P.list[P.order[P.pos]];
const kindOf = t => !t ? '' : t.src === 'yt' ? 'yt' : (t.src === 'loc' && t.kind === 'video') ? 'vid' : 'aud';
const playable = t => isLocal(t) || !!L.dl[t.id] || online();
const E = {
  k: () => kindOf(cur()),
  paused() { const k = E.k(); return k === 'yt' ? !YTP.playing : k === 'vid' ? VID.paused : A.paused; },
  time() { const k = E.k(); return k === 'yt' ? YTP.time() : (k === 'vid' ? VID.currentTime : A.currentTime) || 0; },
  dur() { const k = E.k(); const d = k === 'yt' ? YTP.dur() : k === 'vid' ? VID.duration : A.duration; return d && isFinite(d) ? d : (cur() ? cur().dur || 0 : 0); },
  play() { const k = E.k(); if (k === 'yt') { Dock.open(); YTP.play(); } else if (k === 'vid') { Dock.open(); VID.play().catch(() => {}); } else A.play().catch(() => {}); },
  pause() { const k = E.k(); if (k === 'yt') YTP.pause(); else if (k === 'vid') VID.pause(); else A.pause(); },
  seek(s) { const k = E.k(); if (k === 'yt') YTP.seek(s); else { try { (k === 'vid' ? VID : A).currentTime = s; } catch (e) {} } }
};
function stopOthers(k) {
  if (k !== 'aud' && A.getAttribute('src')) { A.pause(); A.removeAttribute('src'); try { A.load(); } catch (e) {} }
  if (k !== 'vid' && VID.getAttribute('src')) { VID.pause(); VID.removeAttribute('src'); try { VID.load(); } catch (e) {} }
  if (k !== 'yt') YTP.stop();
}
function buildOrder(start) {
  const o = [...Array(P.list.length).keys()];
  if (P.shuffle && o.length) { o.splice(start, 1); shuffleArr(o); o.unshift(start); P.pos = 0; } else P.pos = start;
  P.order = o; P.qEnd = P.pos;
}
function playFrom(list, i = 0, from = '', opts = {}) {
  list = list.filter(Boolean);
  if (!list.length) return;
  P.list = list.map(slim); P.from = from; P.fromHash = location.hash;
  if (opts.shuffle != null) P.shuffle = opts.shuffle;
  if (P.shuffle && opts.random) i = Math.floor(Math.random() * list.length);
  buildOrder(Math.min(i, list.length - 1));
  loadCur(true);
}
function pushHist(t) { if (!L.history[0] || L.history[0].id !== t.id) { L.history.unshift({ id: t.id, t: Date.now() }); if (L.history.length > 300) L.history.length = 300; } }
async function loadCur(autoplay, seek = 0, skips = 0) {
  const t = cur(); if (!t) return;
  const tok = ++P.tok; P.counted = false;
  if (!playable(t)) {
    if (skips < P.order.length && P.pos < P.order.length - 1) { toast('Hors ligne : titre non disponible, passage au suivant'); P.pos++; return loadCur(autoplay, 0, skips + 1); }
    toast('Hors ligne : ce titre n’est pas disponible'); syncNow(); return;
  }
  const k = kindOf(t);
  stopOthers(k);
  remember(t); pushHist(t);
  if (k === 'yt') { Dock.open(); syncNow(); setMedia(); savePlayer(); YTP.load(t.vid, autoplay, seek); return; }
  let src = '';
  if (isLocal(t) || L.dl[t.id]) {
    const b = await DB.get('blobs', t.id).catch(() => null);
    if (tok !== P.tok) return;
    if (b) src = URL.createObjectURL(b);
    else if (isLocal(t)) { toast('Fichier introuvable dans l’appli'); syncNow(); return; }
    else { delete L.dl[t.id]; save(); }
  }
  if (!src) src = audioUrl(t);
  const m = k === 'vid' ? VID : A;
  const slot = k === 'vid' ? 'vurl' : 'url';
  if (P[slot]) URL.revokeObjectURL(P[slot]);
  P[slot] = src.startsWith('blob:') ? src : null;
  m.src = src;
  if (seek) m.addEventListener('loadedmetadata', () => { try { m.currentTime = seek; } catch (e) {} }, { once: true });
  if (k === 'vid') Dock.open();
  syncNow(); setMedia(); savePlayer();
  if (autoplay) m.play().catch(() => syncPlay());
}
function toggle() {
  const t = cur(); if (!t) return;
  if (E.paused()) {
    const k = kindOf(t);
    const loaded = k === 'yt' ? YTP.vid === t.vid : k === 'vid' ? !!VID.getAttribute('src') : !!A.getAttribute('src');
    if (!loaded) { const r = P.resume || 0; P.resume = 0; loadCur(true, r); } else E.play();
  } else E.pause();
}
function onEnded() { const t = cur(); if (t) bumpPlay(t); next(true); }
function next(auto = false) {
  if (!cur()) return;
  if (auto && P.stopAfter) { P.stopAfter = false; E.pause(); renderPlayer(); toast('Lecture arrêtée'); return; }
  if (auto && P.repeat === 'one') { E.seek(0); E.play(); return; }
  if (P.pos < P.order.length - 1) { P.pos++; loadCur(true); }
  else if (P.repeat === 'all') { P.pos = 0; loadCur(true); }
  else if (!auto) { P.pos = 0; loadCur(false); }
  else { E.pause(); E.seek(0); syncPlay(); }
  if (P.qEnd < P.pos) P.qEnd = P.pos;
}
function prev() {
  if (!cur()) return;
  if (E.time() > 3 || P.pos === 0) { E.seek(0); return; }
  P.pos--; loadCur(true);
}
function toggleShuffle() {
  P.shuffle = !P.shuffle;
  if (cur()) buildOrder(P.order[P.pos]);
  toast(P.shuffle ? 'Lecture aléatoire activée' : 'Lecture aléatoire désactivée');
  syncModes(); savePlayer();
}
function cycleRepeat() {
  P.repeat = { off: 'all', all: 'one', one: 'off' }[P.repeat];
  toast({ off: 'Répétition désactivée', all: 'Répéter toute la liste', one: 'Répéter ce titre' }[P.repeat]);
  syncModes(); savePlayer();
}
function insertTracks(list, atNext) {
  list = list.filter(Boolean).map(slim); list.forEach(remember);
  if (!list.length) return;
  const n = list.length;
  if (!cur()) { P.list = list; P.order = list.map((_, i) => i); P.pos = 0; P.qEnd = 0; P.from = 'File d’attente'; loadCur(false); toast(n > 1 ? `${n} titres dans la file` : 'Ajouté à la file d’attente'); return; }
  if (P.qEnd < P.pos) P.qEnd = P.pos;
  let at = atNext ? P.pos + 1 : P.qEnd + 1;
  list.forEach(t => { P.list.push(t); P.order.splice(at++, 0, P.list.length - 1); P.qEnd++; });
  toast(atNext ? (n > 1 ? `${n} titres seront lus ensuite` : 'Sera lu ensuite') : (n > 1 ? `${n} titres ajoutés à la file` : 'Ajouté à la file d’attente'));
  savePlayer(); if (route.name === 'queue') render(true);
}
let saveP = 0;
function savePlayer() {
  clearTimeout(saveP);
  saveP = setTimeout(() => {
    L.player = P.list.length ? { list: P.list.slice(0, 1000), order: P.order, pos: P.pos, shuffle: P.shuffle, repeat: P.repeat, from: P.from, fromHash: P.fromHash, time: E.time(), qEnd: P.qEnd } : null;
    save();
  }, 400);
}
function setMedia() {
  const t = cur(); if (!t || !('mediaSession' in navigator)) return;
  try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album || '', artwork: [{ src: tcover(t), sizes: '300x300', type: 'image/jpeg' }] }); } catch (e) {}
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession, h = (a, f) => { try { ms.setActionHandler(a, f); } catch (e) {} };
  h('play', () => E.play()); h('pause', () => E.pause());
  h('previoustrack', prev); h('nexttrack', () => next());
  h('seekto', d => { if (d.seekTime != null) E.seek(d.seekTime); });
  h('seekbackward', d => E.seek(Math.max(0, E.time() - (d.seekOffset || 10))));
  h('seekforward', d => E.seek(Math.min(E.dur(), E.time() + (d.seekOffset || 10))));
  h('stop', () => E.pause());
}
[[A, 'aud'], [VID, 'vid']].forEach(([m, k]) => {
  m.addEventListener('play', () => { if (E.k() === k) syncPlay(); });
  m.addEventListener('pause', () => { if (E.k() === k) { syncPlay(); savePlayer(); } });
  m.addEventListener('ended', () => { if (E.k() === k) onEnded(); });
  m.addEventListener('timeupdate', () => { if (E.k() === k) tick(); });
  m.addEventListener('durationchange', () => { if (E.k() === k) progress(); });
  m.addEventListener('error', () => {
    if (E.k() !== k || !m.getAttribute('src')) return;
    toast(isLocal(cur()) ? 'Ce fichier ne peut pas être lu sur cet appareil' : online() ? 'Lecture impossible de ce titre, passage au suivant' : 'Hors ligne : titre non disponible');
    if (P.pos < P.order.length - 1) setTimeout(() => next(), 900); else syncPlay();
  });
});
function bumpPlay(t) { if (P.counted) return; P.counted = true; L.plays[t.id] = (L.plays[t.id] || 0) + 1; save(); }
let lastSave = 0;
function tick() {
  const t = cur(); if (!t) return;
  const c = E.time();
  if (!P.counted && c > 30) bumpPlay(t);
  if (P.sleepAt && Date.now() >= P.sleepAt) { P.sleepAt = 0; E.pause(); toast('Minuteur : lecture arrêtée'); renderPlayer(); }
  if (Date.now() - lastSave > 10000) { lastSave = Date.now(); savePlayer(); }
  const d = E.dur();
  if ('mediaSession' in navigator && d) { try { navigator.mediaSession.setPositionState({ duration: d, position: Math.min(c, d), playbackRate: 1 }); } catch (e) {} }
  progress();
}
let seeking = false;
function progress() {
  const d = E.dur(), c = E.time();
  const p = d ? Math.min(100, c / d * 100) : 0;
  $('#miniProg').style.width = p + '%';
  const sk = $('#seek');
  if (sk && !seeking) { sk.value = d ? Math.round(c / d * 1000) : 0; sk.style.setProperty('--p', p + '%'); $('#tCur').textContent = fmt(c); $('#tDur').textContent = fmt(d); }
  const tl = $('#tLeft'); if (tl) tl.textContent = P.sleepAt ? fmt((P.sleepAt - Date.now()) / 1000) : (P.stopAfter ? 'Fin du titre' : '');
}

/* lecteur YouTube officiel (IFrame API) */
const YTP = {
  p: null, ready: false, vid: '', playing: false, apiP: null, want: null, poll: 0,
  api() {
    if (this.apiP) return this.apiP;
    this.apiP = new Promise((res, rej) => {
      if (window.YT && window.YT.Player) return res();
      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prevCb) try { prevCb(); } catch (e) {} res(); };
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
      s.onerror = () => { this.apiP = null; rej(new Error('api')); };
      document.head.appendChild(s);
      setTimeout(() => { if (!(window.YT && window.YT.Player)) { this.apiP = null; rej(new Error('timeout')); } }, 15000);
    });
    return this.apiP;
  },
  async load(vid, autoplay, seek) {
    this.vid = vid; this.playing = false; this.want = { vid, autoplay, seek: Math.floor(seek || 0) };
    if (!online()) { toast('Hors ligne : YouTube n’est pas accessible'); return; }
    try { await this.api(); } catch (e) { toast('Impossible de charger le lecteur YouTube'); return; }
    if (this.vid !== vid) return;
    if (!this.p) {
      this.ready = false;
      this.p = new YT.Player('ytFrame', {
        host: 'https://www.youtube-nocookie.com', videoId: vid, width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, autoplay: autoplay ? 1 : 0, start: this.want.seek, origin: location.origin },
        events: {
          onReady: () => { this.ready = true; const w = this.want; if (!w) return; if (w.vid !== vid) this.apply(w); else if (w.autoplay) this.p.playVideo(); },
          onStateChange: e => this.state(e.data),
          onError: e => this.err(e.data)
        }
      });
    } else if (this.ready) this.apply(this.want);
    if (!this.poll) this.poll = setInterval(() => { if (E.k() === 'yt' && this.playing) tick(); }, 500);
  },
  apply(w) {
    try { if (w.autoplay) this.p.loadVideoById({ videoId: w.vid, startSeconds: w.seek }); else this.p.cueVideoById({ videoId: w.vid, startSeconds: w.seek }); } catch (e) {}
  },
  state(s) {
    if (E.k() !== 'yt') return;
    if (s === 1) this.playing = true;
    else if (s === 2 || s === 0 || s === -1 || s === 5) this.playing = false;
    syncPlay(); progress();
    if (s === 0) onEnded();
  },
  err(code) {
    if (E.k() !== 'yt') return;
    const msg = code === 101 || code === 150 ? 'Cette vidéo est bloquée hors de YouTube par son auteur' : code === 100 ? 'Vidéo supprimée ou privée' : 'Lecture YouTube impossible';
    toast(msg + (P.pos < P.order.length - 1 ? ', passage à la suivante' : ''));
    if (P.pos < P.order.length - 1) setTimeout(() => next(), 1500);
  },
  play() { if (this.p && this.ready) { try { this.p.playVideo(); } catch (e) {} } },
  pause() { if (this.p && this.ready) { try { this.p.pauseVideo(); } catch (e) {} } },
  seek(s) { if (this.p && this.ready) { try { this.p.seekTo(s, true); } catch (e) {} } },
  time() { try { return (this.p && this.ready && this.p.getCurrentTime()) || 0; } catch (e) { return 0; } },
  dur() { try { return (this.p && this.ready && this.p.getDuration()) || 0; } catch (e) { return 0; } },
  stop() { if (this.vid && this.p && this.ready) { try { this.p.stopVideo(); } catch (e) {} } this.vid = ''; this.playing = false; this.want = null; }
};

/* fenêtre vidéo : accrochée en haut, agrandie, plein écran, ou dans le lecteur */
const Dock = {
  el: $('#ytdock'), mode: 'top', closed: false,
  open() { this.closed = false; this.apply(); },
  close() { E.pause(); this.closed = true; if (this.mode === 'full') this.exitFull(); this.apply(); toast('Vidéo fermée : touche lecture pour la rouvrir'); },
  setMode(m) { this.mode = m; this.apply(); },
  toggleSize() { this.setMode(this.mode === 'big' ? 'top' : 'big'); },
  full() {
    if (this.mode === 'full') return this.exitFull();
    const k = E.k();
    if (k === 'vid' && !document.fullscreenEnabled && VID.webkitEnterFullscreen) { try { VID.webkitEnterFullscreen(); return; } catch (e) {} }
    this.before = this.mode === 'full' ? 'top' : this.mode; this.mode = 'full'; this.apply();
    const rq = this.el.requestFullscreen || this.el.webkitRequestFullscreen;
    if (rq && document.fullscreenEnabled !== false) { try { const r = rq.call(this.el); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
  },
  exitFull() {
    const fe = document.fullscreenElement || document.webkitFullscreenElement;
    if (fe) { try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
    this.mode = this.before || 'top'; this.apply();
  },
  apply() {
    const el = this.el, k = E.k(), on = (k === 'yt' || k === 'vid') && !this.closed;
    el.hidden = !on;
    if (!on) { document.body.classList.remove('dock-on'); document.documentElement.style.setProperty('--dockh', '0px'); return; }
    el.classList.toggle('is-vid', k === 'vid');
    const slotEl = !$('#player').hidden && this.mode !== 'full' ? $('#ytSlot') : null;
    const mode = slotEl ? 'slot' : this.mode;
    el.classList.remove('m-top', 'm-big', 'm-full', 'm-slot'); el.classList.add('m-' + mode);
    if (slotEl) { const r = slotEl.getBoundingClientRect(); el.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; }
    else el.style.cssText = '';
    $('#ytTitle').textContent = cur() ? cur().title : '';
    const sz = $('#ytSize'); sz.innerHTML = ic(this.mode === 'big' ? 'shorter' : 'taller'); sz.setAttribute('aria-label', this.mode === 'big' ? 'Taille normale' : 'Agrandir'); sz.hidden = this.mode === 'full';
    const fb = $('[data-act=ytfull]', el); fb.innerHTML = ic(this.mode === 'full' ? 'fullx' : 'full'); fb.setAttribute('aria-label', this.mode === 'full' ? 'Quitter le plein écran' : 'Plein écran');
    $('[data-act=ytclose]', el).innerHTML = ic('close');
    const occ = mode === 'top' || mode === 'big';
    document.body.classList.toggle('dock-on', occ);
    document.documentElement.style.setProperty('--dockh', (occ ? el.offsetHeight : 0) + 'px');
  }
};
['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => { if (!(document.fullscreenElement || document.webkitFullscreenElement) && Dock.mode === 'full') { Dock.mode = Dock.before || 'top'; Dock.apply(); } }));
window.addEventListener('resize', () => Dock.apply());
window.addEventListener('orientationchange', () => setTimeout(() => Dock.apply(), 300));

/* ---------- synchro de l'affichage ---------- */
function syncNow() {
  const t = cur();
  $('#mini').hidden = !t;
  if (t) { $('#miniCover').src = tcover(t); $('#miniCover').classList.toggle('wide', wide(t)); $('#miniTitle').textContent = t.title; $('#miniArtist').textContent = t.artist; }
  $$('.trk').forEach(r => r.classList.toggle('on', !!t && r.dataset.tid === t.id));
  syncPlay(); syncLikes(); Dock.apply();
  if (!$('#player').hidden) renderPlayer();
}
function syncPlay() {
  const pl = !!cur() && !E.paused();
  $('#miniPlay').innerHTML = ic(pl ? 'pause' : 'play');
  const b = $('#pPlay'); if (b) b.innerHTML = ic(pl ? 'pause' : 'play');
  $$('[data-act=playctx]').forEach(x => { const on = pl && P.ctxKey === x.dataset.ctx; x.innerHTML = ic(on ? 'pause' : 'play'); });
  if ('mediaSession' in navigator) try { navigator.mediaSession.playbackState = pl ? 'playing' : 'paused'; } catch (e) {}
}
function syncLikes() {
  const t = cur(); if (!t) return;
  const lk = isLiked(t.id);
  $('#miniLike').innerHTML = ic(lk ? 'heartf' : 'heart'); $('#miniLike').classList.toggle('on', lk);
  const pl = $('#pLike'); if (pl) { pl.innerHTML = ic(lk ? 'heartf' : 'heart'); pl.classList.toggle('on', lk); }
}
function syncModes() { if (!$('#player').hidden) renderPlayer(); }

/* ---------- lecteur plein écran ---------- */
let pOv = false;
function hueFor(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 42% 30%)`; }
function openPlayer() {
  const el = $('#player'); if (!cur()) return;
  el.hidden = false; renderPlayer();
  requestAnimationFrame(() => { el.classList.remove('hide'); setTimeout(() => Dock.apply(), 300); });
  if (!pOv) { history.pushState({ ov: 'player' }, ''); pOv = true; }
}
function closePlayer(fromPop) {
  const el = $('#player'); if (el.hidden) return;
  el.classList.add('hide');
  setTimeout(() => { el.hidden = true; Dock.apply(); }, 260);
  Dock.apply();
  if (pOv && !fromPop) { pOv = false; history.back(); }
  pOv = false;
}
function goFromPlayer(h) {
  const el = $('#player');
  if (pOv) { pOv = false; el.classList.add('hide'); el.hidden = true; history.replaceState(null, '', h); onNav(); }
  else { if (!el.hidden) { el.classList.add('hide'); el.hidden = true; } location.hash = h; }
  Dock.apply();
}
window.addEventListener('popstate', () => { if (pOv) { pOv = false; closePlayer(true); } });
function artistHref(t) {
  if (!t) return '#/home';
  if (t.src === 'yt') return t.ch ? '#/ytch/' + enc(t.ch) : '#/yt';
  if (t.src === 'jm') return '#/jma/' + enc(t.artist);
  if (isLocal(t)) return '#/locg/artist/' + enc(t.artist);
  return '#/artist/' + enc(t.artist);
}
function sourceLine(t) {
  if (t.src === 'yt') return `Vidéo YouTube · <a href="https://www.youtube.com/watch?v=${enc(t.vid)}" target="_blank" rel="noopener">ouvrir dans YouTube</a>`;
  if (t.src === 'jm') return `Licence ${esc(licName(t.lic))} · <a href="${esc(t.page || 'https://www.jamendo.com')}" target="_blank" rel="noopener">source Jamendo</a>`;
  if (isLocal(t)) return t.kind === 'video' ? 'Vidéo de ton téléphone' : 'Fichier de ton téléphone';
  return `Licence ${esc(licName(t.lic))} · <a href="https://archive.org/details/${enc(t.item)}" target="_blank" rel="noopener">source Internet Archive</a>`;
}
function renderPlayer() {
  const t = cur(), el = $('#player');
  if (!t) { el.hidden = true; return; }
  if (el.hidden) return;
  const k = kindOf(t);
  el.style.setProperty('--pc', hueFor(t.item || t.ch || t.artist));
  const lk = isLiked(t.id), dl = L.dl[t.id], dp = DLP[t.id];
  const media = k === 'yt' || k === 'vid'
    ? `<div class="p-cover vidc"><div id="ytSlot" class="ytslot"></div></div>`
    : `<div class="p-cover"><img src="${esc(tcover(t))}" alt=""></div>`;
  let side;
  if (k === 'yt' || k === 'vid') side = `<button class="ib" data-act="ytfull" aria-label="Plein écran">${ic('full')}</button>`;
  else if (canDl(t)) side = `<button class="ib${dl ? ' on' : ''}" data-act="dlcur" aria-label="Télécharger">${dp != null ? `<span class="dlp">${dp}%</span>` : ic(dl ? 'dlok' : 'dl')}</button>`;
  else if (isLocal(t)) side = `<button class="ib on" data-act="dlcur" aria-label="Sur le téléphone">${ic('dlok')}</button>`;
  else side = `<button class="ib dim" data-act="dlcur" aria-label="Écoute en ligne seulement">${ic('dl')}</button>`;
  el.innerHTML = `
  <div class="p-top"><button class="ib" data-act="closePlayer" aria-label="Fermer le lecteur">${ic('down')}</button>
    <a class="from" href="${esc(P.fromHash || '#/home')}"><span>Lecture depuis</span><b>${esc(P.from || 'Ondéa')}</b></a>
    <button class="ib" data-act="tmenu" data-src="player" aria-label="Options">${ic('more')}</button></div>
  ${media}
  <div class="p-info"><div><b>${esc(t.title)}</b><a href="${esc(artistHref(t))}">${esc(t.artist)}</a></div>
    <button class="ib${lk ? ' on' : ''}" id="pLike" data-act="likeCur" aria-label="J'aime">${ic(lk ? 'heartf' : 'heart')}</button></div>
  <div class="seek"><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Position"></div>
  <div class="times"><span id="tCur">0:00</span><span id="tDur">${fmt(t.dur)}</span></div>
  <div class="ctrls">
    <button class="ib${P.shuffle ? ' on' : ''} rep" data-act="shuffle" aria-label="Aléatoire">${ic('shuffle')}${P.shuffle ? '<small></small>' : ''}</button>
    <button class="ib" data-act="prev" aria-label="Précédent">${ic('prev', 'l')}</button>
    <button class="ib big" id="pPlay" data-act="toggle" aria-label="Lecture ou pause">${ic(E.paused() ? 'play' : 'pause')}</button>
    <button class="ib" data-act="next" aria-label="Suivant">${ic('next', 'l')}</button>
    <button class="ib${P.repeat !== 'off' ? ' on' : ''} rep" data-act="repeat" aria-label="Répéter">${ic(P.repeat === 'one' ? 'repeat1' : 'repeat')}${P.repeat !== 'off' ? '<small></small>' : ''}</button>
  </div>
  <div class="p-bot">
    <button class="ib${P.sleepAt || P.stopAfter ? ' on' : ''}" data-act="sleep" aria-label="Minuteur">${ic('timer')}</button>
    <span class="tlabel" id="tLeft"></span>
    ${side}
    <button class="ib" data-act="go" data-h="#/queue" aria-label="File d'attente">${ic('queue')}</button>
  </div>
  <p class="p-lic">${sourceLine(t)}</p>`;
  const sk = $('#seek');
  sk.addEventListener('input', () => { seeking = true; const d = E.dur(); $('#tCur').textContent = fmt(sk.value / 1000 * d); sk.style.setProperty('--p', sk.value / 10 + '%'); });
  sk.addEventListener('change', () => { const d = E.dur(); if (d) E.seek(sk.value / 1000 * d); seeking = false; });
  progress(); Dock.apply();
}
$('#player').addEventListener('scroll', () => Dock.apply(), { passive: true });
function sleepMenu() {
  const opts = [[5, '5 minutes'], [15, '15 minutes'], [30, '30 minutes'], [45, '45 minutes'], [60, '1 heure']];
  sheet(`<p class="sh-title">Minuteur de mise en veille</p>
    ${opts.map(([m, l]) => `<button class="opt" data-sleep="${m}">${ic('timer')}${l}</button>`).join('')}
    <button class="opt${P.stopAfter ? ' on' : ''}" data-sleep="end">${ic('stopafter')}Fin du titre en cours</button>
    ${P.sleepAt || P.stopAfter ? `<button class="opt" data-sleep="off">${ic('close')}Désactiver le minuteur</button>` : ''}`);
  $('#sheet').onclick = e => {
    const b = e.target.closest('[data-sleep]'); if (!b) return;
    const v = b.dataset.sleep; closeSheet();
    if (v === 'off') { P.sleepAt = 0; P.stopAfter = false; toast('Minuteur désactivé'); }
    else if (v === 'end') { P.sleepAt = 0; P.stopAfter = true; toast('Arrêt à la fin du titre'); }
    else { P.stopAfter = false; P.sleepAt = Date.now() + v * 60000; toast(`Arrêt dans ${v} minutes`); }
    renderPlayer();
  };
}

/* ---------- téléchargements (catalogue libre) ---------- */
const DLQ = []; const DLP = {}; let dlActive = 0;
function dlBadge(t) {
  if (DLP[t.id] != null) return `<span class="dlp">${DLP[t.id]}%</span>`;
  if (L.dl[t.id]) return `<span class="dlb">${ic('dlok')}</span>`;
  if (t.src === 'yt') return '<span class="srcb">YouTube</span>';
  return '';
}
async function persist() { try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {} }
function download(list) {
  const ok = list.filter(canDl), no = list.length - ok.length;
  if (!ok.length) { toast(list.some(t => t.src === 'yt') ? 'Les vidéos YouTube s’écoutent en ligne seulement' : list.some(isLocal) ? 'Déjà sur ton téléphone' : 'Ce titre s’écoute en ligne seulement'); return; }
  if (!online()) { toast('Hors ligne : impossible de télécharger'); return; }
  let n = 0;
  ok.forEach(t => { if (L.dl[t.id] || DLP[t.id] != null) return; remember(t); DLP[t.id] = 0; DLQ.push(slim(t)); n++; });
  if (n) { toast((n > 1 ? `Téléchargement de ${n} titres` : 'Téléchargement lancé') + (no ? ` (${no} en ligne seulement)` : '')); persist(); save(); pump(); refreshDl(); }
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
  } catch (e) { toast('Échec du téléchargement : ' + t.title); }
  finally { delete DLP[t.id]; refreshDl(t.id); }
}
async function removeDl(ids) {
  ids = ids.filter(id => L.dl[id]);
  for (const id of ids) { await DB.del('blobs', id).catch(() => {}); delete L.dl[id]; }
  save(); refreshDl(); toast(ids.length > 1 ? `${ids.length} téléchargements supprimés` : 'Téléchargement supprimé');
  if (route.name === 'dls') render(true);
}
function refreshDl(id) {
  $$('.trk').forEach(r => { if (id && r.dataset.tid !== id) return; const s = $('.meta span', r); if (!s) return; const old = $('.dlb,.dlp', s); if (old) old.remove(); const t = T(r.dataset.tid); if (t) s.insertAdjacentHTML('afterbegin', DLP[t.id] != null ? `<span class="dlp">${DLP[t.id]}%</span>` : L.dl[t.id] ? `<span class="dlb">${ic('dlok')}</span>` : ''); });
  $$('[data-act=dlctx]').forEach(b => { const l = (CTX[b.dataset.ctx] || {}).list || []; b.innerHTML = dlCtxIcon(l); b.classList.toggle('on', allDl(l)); });
  if (!$('#player').hidden && (!id || (cur() && cur().id === id))) renderPlayer();
}
const allDl = list => { const d = list.filter(canDl); return d.length > 0 && d.every(t => L.dl[t.id]); };
function dlCtxIcon(list) {
  const d = list.filter(canDl);
  const pend = d.filter(t => DLP[t.id] != null);
  if (pend.length) { const done = d.filter(t => L.dl[t.id]).length; return `<span class="dlp">${Math.round((done + pend.reduce((a, t) => a + DLP[t.id] / 100, 0)) / d.length * 100)}%</span>`; }
  return ic(allDl(list) ? 'dlok' : 'dl');
}

/* ---------- import des fichiers du téléphone ---------- */
const GEN = ['Blues', 'Classic Rock', 'Country', 'Dance', 'Disco', 'Funk', 'Grunge', 'Hip-Hop', 'Jazz', 'Metal', 'New Age', 'Oldies', 'Autre', 'Pop', 'R&B', 'Rap', 'Reggae', 'Rock', 'Techno', 'Industrial', 'Alternative', 'Ska', 'Death Metal', 'Pranks', 'Soundtrack', 'Euro-Techno', 'Ambient', 'Trip-Hop', 'Vocal', 'Jazz+Funk', 'Fusion', 'Trance', 'Classical', 'Instrumental', 'Acid', 'House'];
function decTxt(d) {
  const e = d[0]; let b = d.subarray(1), s = '';
  try {
    if (e === 0) s = new TextDecoder('windows-1252').decode(b);
    else if (e === 3) s = new TextDecoder('utf-8').decode(b);
    else {
      let le = e === 1;
      if (b[0] === 0xFF && b[1] === 0xFE) { le = true; b = b.subarray(2); } else if (b[0] === 0xFE && b[1] === 0xFF) { le = false; b = b.subarray(2); }
      s = new TextDecoder(le ? 'utf-16le' : 'utf-16be').decode(b);
    }
  } catch (x) {}
  return s.split('\0')[0].trim();
}
function decPic(d, v) {
  const e = d[0]; let i, mime;
  if (v === 2) { mime = 'image/' + String.fromCharCode(d[1], d[2], d[3]).toLowerCase().replace('jpg', 'jpeg'); i = 5; }
  else { i = 1; while (i < d.length && d[i] !== 0) i++; mime = String.fromCharCode(...d.subarray(1, i)) || 'image/jpeg'; i += 2; }
  if (e === 1 || e === 2) { while (i + 1 < d.length && !(d[i] === 0 && d[i + 1] === 0)) i += 2; i += 2; }
  else { while (i < d.length && d[i] !== 0) i++; i++; }
  if (!/^image\//.test(mime)) mime = 'image/jpeg';
  return i < d.length ? new Blob([d.slice(i)], { type: mime }) : null;
}
async function readTags(file) {
  const out = {};
  try {
    const h = new Uint8Array(await file.slice(0, 10).arrayBuffer());
    if (h[0] === 0x49 && h[1] === 0x44 && h[2] === 0x33) {
      const v = h[3], size = (h[6] & 127) << 21 | (h[7] & 127) << 14 | (h[8] & 127) << 7 | (h[9] & 127);
      const buf = new Uint8Array(await file.slice(10, 10 + Math.min(size, 12e6)).arrayBuffer());
      let p = 0;
      if (h[5] & 0x40) p = v === 4 ? ((buf[0] & 127) << 21 | (buf[1] & 127) << 14 | (buf[2] & 127) << 7 | (buf[3] & 127)) : (((buf[0] << 24) | (buf[1] << 16) | (buf[2] << 8) | buf[3]) >>> 0) + 4;
      const idLen = v === 2 ? 3 : 4, hdr = v === 2 ? 6 : 10;
      const MAP = { TIT2: 'title', TT2: 'title', TPE1: 'artist', TP1: 'artist', TPE2: 'aartist', TP2: 'aartist', TALB: 'album', TAL: 'album', TCON: 'genre', TCO: 'genre', TYER: 'year', TYE: 'year', TDRC: 'year', TRCK: 'n', TRK: 'n' };
      while (p + hdr < buf.length) {
        const id = String.fromCharCode(...buf.subarray(p, p + idLen));
        if (!/^[A-Z0-9]{3,4}$/.test(id)) break;
        let sz;
        if (v === 2) sz = buf[p + 3] << 16 | buf[p + 4] << 8 | buf[p + 5];
        else if (v === 4) sz = (buf[p + 4] & 127) << 21 | (buf[p + 5] & 127) << 14 | (buf[p + 6] & 127) << 7 | (buf[p + 7] & 127);
        else sz = ((buf[p + 4] << 24) | (buf[p + 5] << 16) | (buf[p + 6] << 8) | buf[p + 7]) >>> 0;
        if (sz <= 0 || p + hdr + sz > buf.length) break;
        const d = buf.subarray(p + hdr, p + hdr + sz); p += hdr + sz;
        const k = MAP[id];
        if (k && !out[k]) out[k] = decTxt(d);
        else if ((id === 'APIC' || id === 'PIC') && !out.pic) out.pic = decPic(d, v);
      }
    }
    if (!out.title && file.size > 128) {
      const t = new Uint8Array(await file.slice(file.size - 128).arrayBuffer());
      if (t[0] === 84 && t[1] === 65 && t[2] === 71) {
        const s = (a, b) => new TextDecoder('windows-1252').decode(t.subarray(a, b)).split('\0')[0].trim();
        out.title = s(3, 33); out.artist = out.artist || s(33, 63); out.album = out.album || s(63, 93); out.year = out.year || s(93, 97);
        if (!out.genre && t[127] < GEN.length) out.genre = GEN[t[127]];
      }
    }
  } catch (e) {}
  if (out.genre) { const m = out.genre.match(/^\(?(\d+)\)?$/); if (m && GEN[+m[1]]) out.genre = GEN[+m[1]]; out.genre = out.genre.replace(/^\(\d+\)/, '').trim(); }
  if (!out.artist && out.aartist) out.artist = out.aartist;
  return out;
}
function parseName(name) {
  const base = name.replace(/\.[^.]+$/, '').replace(/_/g, ' ').trim();
  const parts = base.split(/\s+-\s+/);
  if (parts.length >= 3 && /^\d+$/.test(parts[0])) return { n: +parts[0], artist: parts[1], title: parts.slice(2).join(' - ') };
  if (parts.length >= 2) return { artist: parts[0].replace(/^\d+[\s.]+/, ''), title: parts.slice(1).join(' - ') };
  return { title: base.replace(/^\d+[\s.-]+/, '') || base };
}
function probe(file, kind) {
  return new Promise(res => {
    const url = URL.createObjectURL(file);
    const m = document.createElement(kind === 'video' ? 'video' : 'audio');
    m.preload = 'metadata'; m.muted = true; m.playsInline = true;
    let done = false;
    const fin = (d, thumb) => { if (done) return; done = true; URL.revokeObjectURL(url); m.removeAttribute('src'); res({ dur: d && isFinite(d) ? d : 0, thumb: thumb || null }); };
    m.onloadedmetadata = () => { if (kind !== 'video') return fin(m.duration); try { m.currentTime = Math.min(1.5, (m.duration || 3) / 3); } catch (e) { fin(m.duration); } };
    m.onseeked = () => {
      try {
        const c = document.createElement('canvas'), w = 320, h = Math.max(1, Math.round(320 * (m.videoHeight || 9) / (m.videoWidth || 16)));
        c.width = w; c.height = h; c.getContext('2d').drawImage(m, 0, 0, w, h);
        c.toBlob(b => fin(m.duration, b), 'image/jpeg', 0.75);
      } catch (e) { fin(m.duration); }
    };
    m.onerror = () => fin(0);
    setTimeout(() => fin(m.duration), 12000);
    m.src = url;
  });
}
function pickFiles(accept, cb) {
  const i = document.createElement('input');
  i.type = 'file'; i.multiple = true; i.accept = accept; i.style.display = 'none';
  i.onchange = () => { const f = [...i.files]; i.remove(); if (f.length) cb(f); };
  document.body.appendChild(i); i.click();
}
const ACC_A = 'audio/*,.mp3,.m4a,.aac,.wav,.flac,.ogg,.opus,.wma';
const ACC_V = 'video/*,.mp4,.mov,.m4v,.webm,.mkv';
async function importFiles(files, kind) {
  persist();
  let n = 0, skip = 0, i = 0;
  for (const f of files) {
    i++;
    const k = kind || (/^video\//.test(f.type) ? 'video' : 'audio');
    if (L.locals.some(x => { const t = T(x.id); return t && t.fname === f.name && t.size === f.size; })) { skip++; continue; }
    toast(`Import ${i} sur ${files.length}…`, null, 60000);
    const id = 'loc:' + uid();
    const tg = k === 'audio' ? await readTags(f) : {};
    const fnm = parseName(f.name);
    const pr = await probe(f, k);
    try { await DB.put('blobs', id, f); } catch (e) { toast('Plus assez de place sur le téléphone pour importer'); break; }
    let hasCover = false; const pic = tg.pic || pr.thumb;
    if (pic) { try { await DB.put('blobs', 'cover:' + id, pic); COV[id] = URL.createObjectURL(pic); hasCover = true; } catch (e) {} }
    L.tracks[id] = { id, src: 'loc', kind: k, title: tg.title || fnm.title, artist: tg.artist || fnm.artist || 'Artiste inconnu', album: tg.album || (k === 'video' ? 'Vidéos' : 'Sans album'), genre: tg.genre || '', year: String(tg.year || '').slice(0, 4), n: parseInt(tg.n, 10) || fnm.n || 0, dur: pr.dur, size: f.size, fname: f.name, hasCover, added: Date.now() };
    L.locals.unshift({ id, t: Date.now() }); n++;
    if (n % 5 === 0) save();
  }
  save();
  toast(`${plural(n, 'fichier importé', 'fichiers importés')}${skip ? ` · ${skip} déjà présent${skip > 1 ? 's' : ''}` : ''}`);
  if (['loc', 'locg', 'lib', 'home'].includes(route.name)) render(true);
}
async function deleteLocal(ids) {
  for (const id of ids) {
    await DB.del('blobs', id).catch(() => {}); await DB.del('blobs', 'cover:' + id).catch(() => {});
    if (COV[id]) { URL.revokeObjectURL(COV[id]); delete COV[id]; }
    delete L.tracks[id];
    L.liked = L.liked.filter(x => x.id !== id);
    L.playlists.forEach(p => { p.tracks = p.tracks.filter(x => x !== id); });
  }
  const s = new Set(ids); L.locals = L.locals.filter(x => !s.has(x.id));
  save(); toast(ids.length > 1 ? `${ids.length} fichiers supprimés de l’appli` : 'Fichier supprimé de l’appli');
  render(true);
}
async function loadCovers() {
  const need = L.locals.map(x => T(x.id)).filter(t => t && t.hasCover && !COV[t.id]);
  for (const t of need) { const b = await DB.get('blobs', 'cover:' + t.id).catch(() => null); if (b) COV[t.id] = URL.createObjectURL(b); }
  for (const a of Object.values(L.localAlbums || {})) if (a.cover && !ACOV[a.id]) { const b = await DB.get('blobs', 'acover:' + a.id).catch(() => null); if (b) { ACOV[a.id] = URL.createObjectURL(b); need.push(a); } }
  for (const p of L.playlists) if (p.cover && !PCOV[p.id]) { const b = await DB.get('blobs', 'pcover:' + p.id).catch(() => null); if (b) { PCOV[p.id] = URL.createObjectURL(b); need.push(p); } }
  if (need.length && ['loc', 'locg', 'home', 'lib', 'pl', 'liked', 'hist', 'queue'].includes(route.name)) render(true);
  if (need.length) syncNow();
}
function editInfo(t) {
  const f = (k, l) => `<label class="fld"><span>${l}</span><input type="text" name="${k}" value="${esc(t[k] || '')}" autocomplete="off"></label>`;
  sheet(`<p class="sh-title">Modifier les infos</p><form id="edF">${f('title', 'Titre')}${f('artist', 'Artiste')}${f('album', 'Album')}${f('genre', 'Genre')}${f('year', 'Année')}</form>
    <div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">Enregistrer</button></div>`);
  const ok = () => {
    const fd = new FormData($('#edF')), o = L.tracks[t.id]; if (!o) return closeSheet();
    ['title', 'artist', 'album', 'genre', 'year'].forEach(k => { o[k] = String(fd.get(k) || '').trim(); });
    o.title = o.title || 'Sans titre'; o.artist = o.artist || 'Artiste inconnu'; o.year = o.year.slice(0, 4);
    P.list.forEach((x, i) => { if (x.id === t.id) P.list[i] = slim(o); });
    save(); closeSheet(); toast('Infos enregistrées'); syncNow(); render(true);
  };
  $('#edF').onsubmit = e => { e.preventDefault(); ok(); };
  $('#sheet [data-sh=ok]').onclick = ok;
  $('#sheet [data-sh=no]').onclick = closeSheet;
}

/* ---------- albums perso, pochettes et images de playlist ---------- */
function shrink(file, max = 640) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const r = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * r)); c.height = Math.max(1, Math.round(im.height * r)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? res(b) : rej(new Error('img')), 'image/jpeg', 0.86); };
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('img')); };
    im.src = u;
  });
}
function pickImage(cb) { pickFiles('image/*', async fs => { try { cb(await shrink(fs[0])); } catch (e) { toast('Image illisible'); } }); }
function laGet(name, create) { let a = L.localAlbums[name]; if (!a && create) a = L.localAlbums[name] = { id: uid(), artist: '', cover: false, t: Date.now() }; return a; }
function localAlbumNames() { const s = new Set(Object.keys(L.localAlbums)); localTracks().forEach(t => { if (t.kind !== 'video' && t.album && t.album !== 'Sans album') s.add(t.album); }); return [...s].sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' })); }
const albTracks = name => localTracks().filter(t => t.kind !== 'video' && (t.album || 'Sans album') === name).sort((a, b) => (a.n || 999) - (b.n || 999) || String(a.title).localeCompare(String(b.title), 'fr'));
function syncPList() { P.list = P.list.map(x => isLocal(x) && T(x.id) ? slim(T(x.id)) : x); }
function setTracksAlbum(ids, name) {
  const s = new Set(ids);
  let n = albTracks(name).filter(t => !s.has(t.id)).reduce((m, t) => Math.max(m, t.n || 0), 0);
  ids.map(T).filter(Boolean).forEach(t => { t.album = name; t.n = ++n; });
  const a = laGet(name, true); if (a.artist) ids.map(T).filter(Boolean).forEach(t => { t.artist = a.artist; });
  syncPList(); save(); syncNow();
}
function renumber(list) { list.forEach((t, i) => { const o = T(t.id); if (o) o.n = i + 1; }); syncPList(); save(); }
function pickTracks(title, cand, okLabel, cb) {
  if (!cand.length) { toast('Aucun titre à ajouter'); return; }
  const sel = new Set();
  sheet(`<p class="sh-title">${esc(title)}</p><div class="picklist">${cand.map(t => `<button class="pick" data-id="${esc(t.id)}"><span class="ck2">${ic('checkc')}</span><img class="${wide(t) ? 'wide' : ''}" src="${esc(tcover(t))}" alt=""><span class="meta"><b>${esc(t.title)}</b><span>${esc(t.artist)}${t.album ? ' · ' + esc(t.album) : ''}</span></span></button>`).join('')}</div>
    <div class="sh-btns stick"><button class="btn out" data-sh="all">Tout</button><span style="flex:1"></span><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">${esc(okLabel)}</button></div>`);
  const upd = () => { $('#sheet [data-sh=ok]').textContent = sel.size ? `${okLabel} (${sel.size})` : okLabel; };
  $('#sheet').onclick = e => {
    const b = e.target.closest('.pick');
    if (b) { const id = b.dataset.id; if (sel.has(id)) sel.delete(id); else sel.add(id); b.classList.toggle('chk', sel.has(id)); upd(); return; }
    const sh = e.target.closest('[data-sh]'); if (!sh) return;
    if (sh.dataset.sh === 'all') { const all = sel.size !== cand.length; cand.forEach(t => { if (all) sel.add(t.id); else sel.delete(t.id); }); $$('#sheet .pick').forEach(x => x.classList.toggle('chk', sel.has(x.dataset.id))); upd(); }
    else if (sh.dataset.sh === 'no') closeSheet();
    else if (sh.dataset.sh === 'ok') { if (!sel.size) return toast('Choisis au moins un titre'); closeSheet(); cb(cand.filter(t => sel.has(t.id))); }
  };
}
function albumPicker(ids) {
  const names = localAlbumNames();
  sheet(`<p class="sh-title">Ranger ${plural(ids.length, 'titre')} dans un album</p>
    <button class="opt" data-a="__new">${ic('plus')}Nouvel album</button>
    ${names.map(n => `<button class="opt" data-a="${esc(n)}">${albCover(n) ? `<img class="oimg" src="${esc(albCover(n))}" alt="">` : ic('album')}${esc(n)}<span class="r">${albTracks(n).length}</span></button>`).join('')}
    <button class="opt" data-a="Sans album">${ic('close')}Retirer de leur album</button>`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    let name = b.dataset.a;
    if (name === '__new') { name = await askText('Nom du nouvel album', '', 'Créer'); if (!name) return; }
    else closeSheet();
    if (name === 'Sans album') { ids.map(T).filter(Boolean).forEach(t => { t.album = 'Sans album'; t.n = 0; }); syncPList(); save(); toast('Titres retirés de leur album'); render(true); return; }
    setTracksAlbum(ids, name);
    toast(`${plural(ids.length, 'titre')} rangé${ids.length > 1 ? 's' : ''} dans « ${name} »`);
    render(true);
  };
}
function multiEdit(ids) {
  const f = (k, l) => `<label class="fld"><span>${l}</span><input type="text" name="${k}" placeholder="Laisser vide pour ne pas changer" autocomplete="off"></label>`;
  sheet(`<p class="sh-title">Modifier ${plural(ids.length, 'titre')}</p><form id="meF">${f('artist', 'Artiste')}${f('album', 'Album')}${f('genre', 'Genre')}${f('year', 'Année')}</form>
    <div class="sh-btns"><button class="btn out" data-sh="no">Annuler</button><button class="btn pri" data-sh="ok">Appliquer</button></div>`);
  const ok = () => {
    const fd = new FormData($('#meF')), ch = {};
    ['artist', 'genre', 'year'].forEach(k => { const v = String(fd.get(k) || '').trim(); if (v) ch[k] = k === 'year' ? v.slice(0, 4) : v; });
    const alb = String(fd.get('album') || '').trim();
    ids.map(T).filter(Boolean).forEach(t => Object.assign(t, ch));
    closeSheet();
    if (alb) setTracksAlbum(ids, alb); else { syncPList(); save(); syncNow(); }
    toast('Infos modifiées'); render(true);
  };
  $('#meF').onsubmit = e => { e.preventDefault(); ok(); };
  $('#sheet [data-sh=ok]').onclick = ok;
  $('#sheet [data-sh=no]').onclick = closeSheet;
}
function localAlbumMenu(name) {
  const a = laGet(name, false), list = albTracks(name), real = name !== 'Sans album';
  sheet(`<p class="sh-title">${esc(name)}</p>
    ${real ? `<button class="opt" data-m="rename">${ic('edit')}Renommer l’album</button>
    <button class="opt" data-m="artist">${ic('user')}Changer l’artiste (tous les titres)</button>
    <button class="opt" data-m="cover">${ic('album')}${a && a.cover ? 'Changer la pochette' : 'Ajouter une pochette (image)'}</button>
    ${a && a.cover ? `<button class="opt" data-m="nocover">${ic('close')}Retirer la pochette</button>` : ''}
    <button class="opt" data-m="add">${ic('plus')}Ajouter des titres</button>
    <button class="opt" data-m="order">${ic('sort')}${PLEDIT ? 'Terminer la modification' : 'Modifier l’ordre des titres'}</button>` : ''}
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>
    ${real ? `<button class="opt" data-m="del" style="color:#ff8a80">${ic('trash')}Supprimer l’album (les titres restent)</button>` : ''}`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; closeSheet();
    if (m === 'rename') {
      const n = (await askText('Nouveau nom de l’album', name, 'Renommer') || '').trim(); if (!n || n === name) return;
      const old = L.localAlbums[name];
      list.forEach(t => { T(t.id).album = n; });
      if (old) { if (!L.localAlbums[n]) L.localAlbums[n] = old; delete L.localAlbums[name]; }
      syncPList(); save(); syncNow(); history.replaceState(null, '', '#/locg/album/' + enc(n)); onNav(); toast('Album renommé');
    }
    else if (m === 'artist') { const n = (await askText('Artiste de l’album', (a && a.artist) || (list[0] && list[0].artist) || '', 'Appliquer') || '').trim(); if (!n) return; laGet(name, true).artist = n; list.forEach(t => { T(t.id).artist = n; }); syncPList(); save(); syncNow(); render(true); toast('Artiste modifié'); }
    else if (m === 'cover') pickImage(async blob => { const al = laGet(name, true); await DB.put('blobs', 'acover:' + al.id, blob); if (ACOV[al.id]) URL.revokeObjectURL(ACOV[al.id]); ACOV[al.id] = URL.createObjectURL(blob); al.cover = true; save(); syncNow(); render(true); toast('Pochette enregistrée'); });
    else if (m === 'nocover') { await DB.del('blobs', 'acover:' + a.id).catch(() => {}); if (ACOV[a.id]) URL.revokeObjectURL(ACOV[a.id]); delete ACOV[a.id]; a.cover = false; save(); syncNow(); render(true); }
    else if (m === 'add') pickTracks(`Ajouter à « ${name} »`, localTracks().filter(t => t.kind !== 'video' && t.album !== name), 'Ajouter', l => { setTracksAlbum(l.map(t => t.id), name); toast(`${plural(l.length, 'titre')} ajouté${l.length > 1 ? 's' : ''}`); render(true); });
    else if (m === 'order') { LS['locg:album/' + name] = { sort: 'order', q: '' }; PLEDIT = !PLEDIT; render(true); }
    else if (m === 'next') insertTracks(list, true);
    else if (m === 'queue') insertTracks(list, false);
    else if (m === 'addpl') addToPlaylist(list);
    else if (m === 'del') {
      if (!(await confirmBox(`Supprimer l’album « ${name} » ? Les titres restent dans Mes fichiers.`, 'Supprimer'))) return;
      list.forEach(t => { const o = T(t.id); o.album = 'Sans album'; o.n = 0; });
      if (a) { await DB.del('blobs', 'acover:' + a.id).catch(() => {}); delete ACOV[a.id]; delete L.localAlbums[name]; }
      syncPList(); save(); toast('Album supprimé'); LOCT.t = 'album'; location.hash = '#/loc';
    }
  };
}
async function newLocalAlbum() {
  const n = (await askText('Nom du nouvel album', '', 'Créer') || '').trim(); if (!n) return;
  laGet(n, true); save();
  location.hash = '#/locg/album/' + enc(n);
  setTimeout(() => pickTracks(`Ajouter à « ${n} »`, localTracks().filter(t => t.kind !== 'video' && t.album !== n), 'Ajouter', l => { setTracksAlbum(l.map(t => t.id), n); toast(`${plural(l.length, 'titre')} ajouté${l.length > 1 ? 's' : ''}`); render(true); }), 350);
}
function plCoverImg(p) { return p && p.cover && PCOV[p.id] ? PCOV[p.id] : ''; }

/* ---------- listes : tri, recherche, sélection ---------- */
const CTX = {};
function ctx(key, list, name) { CTX[key] = { list, name }; return key; }
const LS = {};
const SORTS = { order: 'Ordre d’origine', added: 'Ajout le plus récent', title: 'Titre (A à Z)', artist: 'Artiste (A à Z)', album: 'Album (A à Z)', genre: 'Genre', year: 'Année (récente d’abord)', dur: 'Durée (longue d’abord)', plays: 'Les plus écoutés' };
function applyLS(key, list) {
  const st = LS[key];
  let out = list;
  if (st.q) { const q = st.q.toLowerCase(); out = out.filter(t => [t.title, t.artist, t.album, t.genre].join(' ').toLowerCase().includes(q)); }
  const cmp = (a, b, f) => String(a[f] || '\uffff').localeCompare(String(b[f] || '\uffff'), 'fr', { numeric: true, sensitivity: 'base' });
  const s = st.sort;
  if (['title', 'artist', 'album', 'genre'].includes(s)) out = [...out].sort((a, b) => cmp(a, b, s) || cmp(a, b, 'title'));
  else if (s === 'year') out = [...out].sort((a, b) => (+b.year || 0) - (+a.year || 0));
  else if (s === 'dur') out = [...out].sort((a, b) => (b.dur || 0) - (a.dur || 0));
  else if (s === 'plays') out = [...out].sort((a, b) => (L.plays[b.id] || 0) - (L.plays[a.id] || 0));
  else if (s === 'added') out = [...out].sort((a, b) => (b.added || 0) - (a.added || 0));
  return out;
}
const LB = {};
function listBlock(key, all, name, o = {}) {
  const st = LS[key] || (LS[key] = { sort: o.def || 'order', q: '' });
  LB[key] = { all, name, o };
  const list = applyLS(key, all);
  ctx(key, list, name);
  const sl = st.sort === 'order' && o.orderLabel ? o.orderLabel : SORTS[st.sort];
  const tools = all.length > 1 ? `<div class="ltools"><label class="lsearch">${ic('search', 's')}<input type="search" data-lq="${esc(key)}" placeholder="Rechercher dans la liste" value="${esc(st.q)}" autocomplete="off"></label>
    <button class="btn out sm" data-act="lsort" data-k="${esc(key)}" aria-label="Trier">${ic('sort', 's')}<span>${esc(sl)}</span></button>
    <button class="btn out sm" data-act="selmode" data-k="${esc(key)}" aria-label="Sélectionner">${ic('select', 's')}<span>Choisir</span></button></div>` : '';
  return tools + `<div class="list" id="lst">${listRows(key, list, o)}</div>`;
}
function listRows(key, list, o) {
  const st = LS[key];
  if (!list.length) return st && st.q ? '<p class="empty">Aucun titre ne correspond.</p>' : `<div class="empty">${o.empty || 'Rien ici pour l’instant.'}</div>`;
  const edit = o.edit && PLEDIT && st.sort === 'order' && !st.q;
  return list.map((t, i) => trackRow(t, key, i, { edit, num: o.num, sub: o.sub })).join('');
}
function refreshList(key) { const b = LB[key], el = $('#lst'); if (!b || !el) return; const list = applyLS(key, b.all); ctx(key, list, b.name); el.innerHTML = listRows(key, list, b.o); }
function sortMenu(key) {
  const b = LB[key]; if (!b) return;
  const opts = b.o.sorts || ['order', 'title', 'artist', 'album', 'genre', 'year', 'dur', 'plays'];
  sheet(`<p class="sh-title">Trier</p>${opts.map(s => `<button class="opt${LS[key].sort === s ? ' on' : ''}" data-s="${s}">${ic(LS[key].sort === s ? 'check' : 'sort')}${esc(s === 'order' && b.o.orderLabel ? b.o.orderLabel : SORTS[s])}</button>`).join('')}`);
  $('#sheet').onclick = e => { const x = e.target.closest('[data-s]'); if (!x) return; LS[key].sort = x.dataset.s; closeSheet(); render(true); };
}
let SEL = null;
function enterSel(key, tid) {
  if (!CTX[key]) return;
  if (SEL && SEL.key !== key) exitSel();
  SEL = SEL || { key, ids: new Set() };
  if (tid) SEL.ids.add(tid);
  $$('.trk').forEach(r => { if (r.dataset.ctx === key) { r.classList.add('selon'); r.classList.toggle('chk', SEL.ids.has(r.dataset.tid)); } });
  selBar();
}
function exitSel() {
  if (!SEL) return; SEL = null;
  $$('.trk.selon').forEach(r => r.classList.remove('selon', 'chk'));
  const b = $('#selbar'); if (b) b.remove();
  document.body.classList.remove('selmode');
}
function toggleSelRow(r) {
  const id = r.dataset.tid;
  if (SEL.ids.has(id)) SEL.ids.delete(id); else SEL.ids.add(id);
  $$('.trk').forEach(x => { if (x.dataset.ctx === SEL.key && x.dataset.tid === id) x.classList.toggle('chk', SEL.ids.has(id)); });
  selBar();
}
const selTracks = () => SEL ? (CTX[SEL.key] ? CTX[SEL.key].list : []).filter((t, i, a) => SEL.ids.has(t.id) && a.findIndex(x => x.id === t.id) === i) : [];
function rmLabel(key) {
  if (key.startsWith('pl:')) return 'Retirer';
  if (key === 'liked') return 'Ne plus aimer';
  if (key === 'dls') return 'Supprimer';
  if (key === 'queue') return 'Retirer';
  if (key === 'hist') return 'Effacer';
  if (key === 'loc' || key === 'locv' || key.startsWith('locg:')) return 'Supprimer';
  return '';
}
function selBar() {
  document.body.classList.add('selmode');
  let b = $('#selbar');
  if (!b) { b = document.createElement('div'); b.id = 'selbar'; b.className = 'selbar'; document.body.appendChild(b); }
  const n = SEL.ids.size, rl = rmLabel(SEL.key), all = (CTX[SEL.key] || { list: [] }).list.length;
  const btn = (a, icn, l, dis) => `<button class="sb" data-sel="${a}"${dis ? ' disabled' : ''}>${ic(icn)}<span>${l}</span></button>`;
  const lk = SEL.key === 'loc' || SEL.key.startsWith('locg:') || (n > 0 && selTracks().every(t => isLocal(t) && t.kind !== 'video'));
  b.innerHTML = `<div class="sb-top"><button class="ib" data-sel="close" aria-label="Fermer la sélection">${ic('close')}</button><b>${n ? plural(n, 'sélectionné') : 'Touche les titres à choisir'}</b><button class="btn sm out" data-sel="all">${n === all && all ? 'Aucun' : 'Tout'}</button></div>
    <div class="sb-row">${btn('next', 'playnext', 'Lire ensuite', !n)}${btn('queue', 'addq', 'À la file', !n)}${btn('addpl', 'addpl', 'Playlist', !n)}${btn('like', 'heart', 'J’aime', !n)}${lk ? btn('album', 'album', 'Album', !n) + btn('info', 'edit', 'Infos', !n) : btn('dl', 'dl', 'Télécharger', !n)}${rl ? btn('rm', 'trash', rl, !n) : ''}</div>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-sel]'); if (!b || !SEL) return;
  const a = b.dataset.sel, key = SEL.key, list = selTracks();
  if (a === 'close') return exitSel();
  if (a === 'all') { const lst = (CTX[key] || { list: [] }).list; if (SEL.ids.size === lst.length) SEL.ids.clear(); else lst.forEach(t => SEL.ids.add(t.id)); enterSel(key); return; }
  if (!list.length) return;
  if (a === 'next') { insertTracks(list, true); exitSel(); }
  else if (a === 'queue') { insertTracks(list, false); exitSel(); }
  else if (a === 'addpl') { exitSel(); addToPlaylist(list); }
  else if (a === 'like') { const allL = list.every(t => isLiked(t.id)); list.slice().reverse().forEach(t => setLike(t, !allL)); save(); syncLikes(); toast(allL ? `${plural(list.length, 'titre')} retirés des likés` : `${plural(list.length, 'titre')} ajoutés aux likés`); exitSel(); if (route.name === 'liked') render(true); }
  else if (a === 'dl') { download(list); exitSel(); }
  else if (a === 'album') { const ids = list.filter(isLocal).map(t => t.id); exitSel(); albumPicker(ids); }
  else if (a === 'info') { const ids = list.filter(isLocal).map(t => t.id); exitSel(); multiEdit(ids); }
  else if (a === 'rm') {
    const ids = list.map(t => t.id), s = new Set(ids);
    if (key.startsWith('pl:')) { const p = L.playlists.find(x => 'pl:' + x.id === key); if (p) { const before = p.tracks.slice(); p.tracks = p.tracks.filter(x => !s.has(x)); p.u = Date.now(); save(); toast(`${plural(ids.length, 'titre')} retirés`, () => { p.tracks = before; save(); render(true); }); } }
    else if (key === 'liked') { const before = L.liked.slice(); L.liked = L.liked.filter(x => !s.has(x.id)); save(); syncLikes(); toast(`${plural(ids.length, 'titre')} retirés des likés`, () => { L.liked = before; save(); render(true); }); }
    else if (key === 'dls') { if (await confirmBox(`Supprimer ${plural(ids.length, 'téléchargement')} ?`, 'Supprimer')) await removeDl(ids); }
    else if (key === 'queue') { const before = P.order.slice(); const head = P.order.slice(0, P.pos + 1), tail = P.order.slice(P.pos + 1).filter(i => !s.has(P.list[i].id)); P.order = head.concat(tail); P.qEnd = Math.min(P.qEnd, P.order.length - 1); savePlayer(); toast('Retirés de la file', () => { P.order = before; savePlayer(); render(true); }); }
    else if (key === 'hist') { L.history = L.history.filter(x => !s.has(x.id)); save(); }
    else if (key === 'loc' || key === 'locv' || key.startsWith('locg:')) { if (!(await confirmBox(`Supprimer ${plural(ids.length, 'fichier')} de l’appli ? (le fichier d’origine reste sur ton téléphone)`, 'Supprimer'))) return; exitSel(); await deleteLocal(ids); return; }
    exitSel(); render(true);
  }
});
let lpT = 0, lpFired = false, lpXY = null;
const tgt = e => (e.target instanceof Element ? e.target : document.body);
document.addEventListener('touchstart', e => {
  const el = tgt(e), r = el.closest('.trk'); lpFired = false;
  if (!r || el.closest('button,input')) return;
  lpXY = [e.touches[0].clientX, e.touches[0].clientY];
  lpT = setTimeout(() => { lpFired = true; enterSel(r.dataset.ctx, r.dataset.tid); try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} }, 520);
}, { passive: true });
document.addEventListener('touchmove', e => { if (lpXY && (Math.abs(e.touches[0].clientX - lpXY[0]) > 8 || Math.abs(e.touches[0].clientY - lpXY[1]) > 8)) clearTimeout(lpT); }, { passive: true });
['touchend', 'touchcancel'].forEach(ev => document.addEventListener(ev, () => clearTimeout(lpT), { passive: true }));
document.addEventListener('contextmenu', e => { const r = e.target.closest('.trk'); if (r) { e.preventDefault(); enterSel(r.dataset.ctx, r.dataset.tid); } });
document.addEventListener('input', e => {
  const q = e.target.closest('[data-lq]'); if (!q) return;
  const key = q.dataset.lq; LS[key].q = q.value; clearTimeout(q._t); q._t = setTimeout(() => refreshList(key), 180);
});

function trackRow(t, key, i, o = {}) {
  const on = cur() && cur().id === t.id, off = !playable(t);
  const s = SEL && SEL.key === key, chk = s && SEL.ids.has(t.id);
  const right = o.edit
    ? `<span class="edit-btns"><button class="ib" data-act="mv" data-d="-1" data-i="${i}" data-tid="${esc(t.id)}" aria-label="Monter">${ic('up')}</button><button class="ib" data-act="mv" data-d="1" data-i="${i}" data-tid="${esc(t.id)}" aria-label="Descendre">${ic('down')}</button><button class="ib" data-act="rmrow" data-i="${i}" data-tid="${esc(t.id)}" aria-label="Retirer">${ic('close')}</button></span>`
    : `<button class="ib dim" data-act="tmenu" data-tid="${esc(t.id)}" data-ctx="${esc(key)}" data-i="${i}" aria-label="Options">${ic('more')}</button>`;
  const left = o.num && !wide(t) ? `<span class="num">${t.n || i + 1}</span>` : `<img class="th${wide(t) ? ' wide' : ''}" loading="lazy" src="${esc(tcover(t))}" alt="">`;
  return `<div class="trk${on ? ' on' : ''}${off ? ' off' : ''}${s ? ' selon' : ''}${chk ? ' chk' : ''}" data-ctx="${esc(key)}" data-i="${i}" data-tid="${esc(t.id)}">
    <span class="ck">${ic('checkc')}</span>${left}
    <div class="meta"><b>${esc(t.title)}</b><span>${dlBadge(t)}${esc(o.sub ? o.sub(t) : t.artist + (t.dur ? ' · ' + fmt(t.dur) : ''))}</span></div>${right}</div>`;
}
const card = a => `<a class="card" href="#/album/${enc(a.id)}" data-sid="${esc(a.id)}"><img loading="lazy" src="${cover(a.id)}" alt=""><b>${esc(a.title)}</b><span>${esc(a.year ? a.year + ' · ' : '')}${esc(a.artist)}</span></a>`;
const vcard = (t, key, i) => `<button class="card vc" data-act="ctxplay" data-ctx="${esc(key)}" data-i="${i}"><img loading="lazy" src="${esc(tcover(t))}" alt=""><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></button>`;
const skelCards = n => Array.from({ length: n }, () => '<div class="card"><div class="ph skel"></div><b class="skel" style="height:12px;width:80%"></b></div>').join('');

/* ---------- routeur ---------- */
const route = { name: 'home', arg: '', key: '' };
const scrolls = {};
let rt = 0;
function parseHash() { const h = (location.hash || '#/home').slice(2); const i = h.indexOf('/'); return i < 0 ? { name: h || 'home', arg: '' } : { name: h.slice(0, i), arg: decodeURIComponent(h.slice(i + 1)) }; }
const NAV = [location.hash || '#/home'];
function onNav() {
  scrolls[route.key] = scrollY;
  const h = location.hash || '#/home';
  if (NAV.length > 1 && NAV[NAV.length - 2] === h) NAV.pop(); else NAV.push(h);
  if (NAV.length > 60) NAV.splice(0, NAV.length - 60);
  closeSheet(); exitSel();
  render();
}
window.addEventListener('hashchange', onNav);
const TAB = { search: 'search', genre: 'search', yt: 'yt', ytch: 'yt', ytpl: 'yt', lib: 'lib', pl: 'lib', liked: 'lib', dls: 'lib', hist: 'lib', settings: 'lib', loc: 'lib', locg: 'lib' };
let lastTab = 'home';
let PLEDIT = false;
async function render(keepScroll) {
  const r = parseHash();
  if (route.key !== location.hash) PLEDIT = false;
  route.name = r.name; route.arg = r.arg; route.key = location.hash;
  const tab = TAB[r.name] || (['album', 'artist', 'queue', 'jma'].includes(r.name) ? lastTab : 'home'); lastTab = tab;
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  const tok = ++rt;
  const fn = VIEWS[r.name] || VIEWS.home;
  const y = keepScroll ? scrollY : (scrolls[route.key] || 0);
  try { await fn(r.arg, tok); }
  catch (e) { if (tok === rt) V.innerHTML = topbar('') + `<div class="empty"><b>Oups</b>${esc(online() ? 'Impossible de charger cette page. Réessaie.' : 'Hors ligne : cette page n’est pas disponible.')}<br><button class="btn" data-act="retry">Réessayer</button></div>`; }
  if (tok === rt) { window.scrollTo(0, y); observeLazy(); if (SEL) enterSel(SEL.key); }
}
const topbar = (title, right = '') => `<header class="top"><button class="ib" data-act="back" aria-label="Retour">${ic('back')}</button><h1>${esc(title)}</h1>${right}</header>`;
function back() { if (NAV.length > 1) history.back(); else location.hash = '#/home'; }

/* ---------- chargement paresseux ---------- */
let io = null;
function observeLazy() {
  if (io) io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); loadLazy(e.target); } }), { rootMargin: '300px' });
  $$('[data-lazy]').forEach(el => io.observe(el));
}
let PAGER = null;
function pager(q, sort, grid) { PAGER = { kind: 'ia', q, sort, grid, page: 1, loading: false, done: false }; return `<div class="grid" id="${grid}"></div><div class="more-load" data-lazy="more">Chargement…</div>`; }
function tpager(params, key, name) { PAGER = { kind: 'jm', params, key, page: 1, loading: false, done: false }; ctx(key, [], name); return `<div class="list" id="tgrid"></div><div class="more-load" data-lazy="more">Chargement…</div>`; }
async function loadLazy(el) {
  const kind = el.dataset.lazy, tok = rt;
  if (kind === 'shelf') {
    const box = $('.hs', el);
    try {
      const r = await search(el.dataset.q, { sort: el.dataset.sort, rows: 14 });
      if (tok !== rt) return;
      box.innerHTML = r.items.length ? r.items.map(card).join('') : '<p class="sh-msg">Rien pour le moment.</p>';
    } catch (e) { if (tok === rt) box.innerHTML = `<p class="sh-msg">${online() ? 'Chargement impossible.' : 'Hors ligne.'}</p>`; }
  } else if (kind === 'yttrend') {
    const box = $('.hs', el);
    try {
      const list = await ytTrending(); if (tok !== rt) return;
      ctx('yttrend', list, 'Tendances YouTube');
      box.innerHTML = list.map((t, i) => vcard(t, 'yttrend', i)).join('');
    } catch (e) { if (tok === rt) box.innerHTML = `<p class="sh-msg">${esc(ytErr(e))}</p>`; }
  } else if (kind === 'more') {
    const st = PAGER; if (!st || st.loading || st.done) return;
    st.loading = true;
    try {
      if (st.kind === 'jm') {
        const r = await ovSearch(st.params, st.page);
        if (tok !== rt) return;
        const c = CTX[st.key], off = c.list.length;
        c.list.push(...r.items);
        $('#tgrid').insertAdjacentHTML('beforeend', r.items.map((t, i) => trackRow(t, st.key, off + i)).join(''));
        st.page++;
        const cnt = $('#count'); if (cnt) cnt.textContent = r.total ? `${r.total.toLocaleString('fr-FR')} titres sur Jamendo` : '';
        if (!r.items.length || st.page > Math.min(r.pages, 12)) { st.done = true; el.textContent = r.total ? '' : 'Aucun titre trouvé.'; }
        else { st.loading = false; io.observe(el); }
      } else {
        const r = await search(st.q, { sort: st.sort, rows: 30, page: st.page });
        if (tok !== rt) return;
        st.page++;
        $('#' + st.grid).insertAdjacentHTML('beforeend', r.items.map(card).join(''));
        if (!r.items.length || st.page > Math.ceil(r.total / 30) || st.page > 40) { st.done = true; el.textContent = r.total ? '' : 'Aucun résultat.'; }
        else { st.loading = false; io.observe(el); }
        const c = $('#count'); if (c) c.textContent = r.total ? `${r.total.toLocaleString('fr-FR')} albums` : '';
      }
    } catch (e) {
      st.loading = false;
      if (tok === rt) el.innerHTML = st.kind === 'jm' ? `${esc(ovErr(e))}<br><button class="btn" data-act="retrymore">Réessayer</button>` : online() ? '<button class="btn" data-act="retrymore">Réessayer</button>' : 'Hors ligne : le catalogue n’est pas accessible. Tes titres téléchargés restent lisibles.';
    }
  }
}

/* ---------- vues ---------- */
const VIEWS = {};
function mosaicSmall(list, fallbackCls, fallbackIcon) {
  const t = list.find(Boolean);
  return t ? `<img src="${esc(tcover(t))}" alt="">` : `<span class="qi ${fallbackCls || 'g-pl'}">${ic(fallbackIcon || 'note')}</span>`;
}
function mosaic(items, cls, icon) {
  if (cls) return `<div class="mosaic ${cls}">${ic(icon || 'note')}</div>`;
  const urls = [...new Set(items.map(tcover))];
  if (!urls.length) return `<div class="mosaic g-pl">${ic('note')}</div>`;
  if (urls.length < 4) return `<div class="mosaic one"><img src="${esc(urls[0])}" alt=""></div>`;
  return `<div class="mosaic">${urls.slice(0, 4).map(u => `<img src="${esc(u)}" alt="">`).join('')}</div>`;
}
VIEWS.home = async () => {
  const hist = L.history.map(x => T(x.id)).filter(Boolean);
  const recentAlbums = [...new Set(hist.map(t => t.item).filter(Boolean))].slice(0, 14);
  const recentOther = [...new Map(hist.filter(t => !t.item).map(t => [t.id, t])).values()].slice(0, 14);
  const top = Object.entries(L.plays).sort((a, b) => b[1] - a[1]).map(([id]) => T(id)).filter(Boolean).slice(0, 5);
  const locs = localTracks();
  const quick = [
    `<a href="#/liked"><span class="qi g-liked">${ic('heartf')}</span><span>Titres likés</span></a>`,
    `<a href="#/loc"><span class="qi g-loc">${ic('folder')}</span><span>Mes fichiers</span></a>`,
    `<a href="#/dls"><span class="qi g-dl">${ic('dlok')}</span><span>Téléchargés</span></a>`,
    ...L.playlists.slice(0, 3).map(p => `<a href="#/pl/${enc(p.id)}">${plCoverImg(p) ? `<img src="${esc(plCoverImg(p))}" alt="">` : mosaicSmall(plTracks(p))}<span>${esc(p.name)}</span></a>`)
  ].slice(0, 6);
  const sh = (title, q, sort, more) => `<section class="shelf" data-lazy="shelf" data-q="${esc(q)}" data-sort="${esc(sort)}"><h2>${esc(title)}${more ? `<a href="${more}">Tout afficher</a>` : ''}</h2><div class="hs">${skelCards(4)}</div></section>`;
  const off = !online();
  const avail = [...locs, ...dlTracks()];
  const k = ctx('top', top, 'Tes plus écoutés');
  const ka = ctx('homeoff', avail, 'Disponibles hors ligne');
  const kr = ctx('recent', recentOther, 'Écoutés récemment');
  V.innerHTML = `<div class="pagehead brand"><img class="logo" src="icons/icon-192.png" alt=""><h1>Ondéa</h1><a class="ib" href="#/hist" aria-label="Historique">${ic('clock')}</a><a class="ib" href="#/settings" aria-label="Réglages">${ic('gear')}</a></div>
    <div class="quick">${quick.join('')}</div>
    ${off ? `<h2 class="h2">Disponibles hors ligne</h2>${avail.length ? `<div class="list">${avail.slice(0, 40).map((t, i) => trackRow(t, ka, i)).join('')}</div>` : '<p class="empty">Aucun titre sur le téléphone. Importe tes fichiers ou télécharge des albums quand tu es en ligne.</p>'}` : ''}
    ${recentAlbums.length ? `<section class="shelf"><h2>Albums écoutés récemment</h2><div class="hs">${recentAlbums.map(id => { const i = L.albumInfo[id] || {}; const t = hist.find(x => x.item === id); return card({ id, title: i.title || t.album, artist: i.artist || t.artist, year: i.year }); }).join('')}</div></section>` : ''}
    ${recentOther.length ? `<section class="shelf"><h2>Écoutés récemment</h2><div class="hs">${recentOther.map((t, i) => vcard(t, kr, i)).join('')}</div></section>` : ''}
    ${top.length >= 3 ? `<h2 class="h2">Tes plus écoutés</h2><div class="list">${top.map((t, i) => trackRow(t, k, i)).join('')}</div><div style="height:18px"></div>` : ''}
    ${!off && L.settings.ytKey ? `<section class="shelf" data-lazy="yttrend"><h2>Tendances YouTube<a href="#/yt">Ouvrir</a></h2><div class="hs">${skelCards(3)}</div></section>` : ''}
    ${off ? '' : [
      sh('Les plus écoutés', BASEQ, 'downloads desc', '#/genre/' + enc('*top')),
      sh('Nouveautés', BASEQ, 'publicdate desc', '#/genre/' + enc('*new')),
      ...['electronic', 'hip hop', 'jazz', 'lo-fi', 'rock', 'ambient', 'pop', 'chill', 'classical', 'folk', 'metal', 'reggae'].map(g => { const G = genreByKey(g); return sh(G[0], `${BASEQ} AND subject:("${g}")`, 'downloads desc', '#/genre/' + enc(g)); })
    ].join('')}`;
};

const SQ = { q: '', t: 0, filter: navigator.onLine === false ? 'mine' : 'albums' };
VIEWS.search = async () => {
  V.innerHTML = `<div class="sbox"><label>${ic('search')}<input id="sq" type="search" enterkeyhint="search" placeholder="Artistes, titres, albums, styles…" autocomplete="off" value="${esc(SQ.q)}"><button class="ib" data-act="sclear" aria-label="Effacer" ${SQ.q ? '' : 'hidden'}>${ic('close')}</button></label></div><div id="sres"></div>`;
  const inp = $('#sq');
  inp.addEventListener('input', () => { SQ.q = inp.value; $('[data-act=sclear]').hidden = !inp.value; clearTimeout(SQ.t); SQ.t = setTimeout(runSearch, 500); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(SQ.t); addSearch(SQ.q); runSearch(); inp.blur(); } });
  runSearch();
};
function cleanQ(q) { return q.replace(/[():"\\[\]{}^~*?!+\-]/g, ' ').replace(/\b(AND|OR|NOT)\b/g, ' ').trim().split(/\s+/).filter(Boolean); }
function runSearch() {
  const box = $('#sres'); if (!box) return;
  const q = SQ.q.trim();
  if (!q) {
    box.innerHTML = `${L.searches.length ? `<h2 class="h2">Recherches récentes</h2>${L.searches.slice(0, 8).map((s, i) => `<div class="recent"><button class="row" style="padding:0;min-height:44px;flex:1;text-align:left" data-act="sagain" data-q="${esc(s)}">${ic('clock')}<span class="meta"><b>${esc(s)}</b></span></button><button class="ib dim" data-act="sdel" data-i="${i}" aria-label="Retirer">${ic('close')}</button></div>`).join('')}<div style="height:16px"></div>` : ''}
      <h2 class="h2">Parcourir les styles</h2><div class="gtiles">${GENRES.map(g => `<a class="gtile" style="background:${g[2]}" href="#/genre/${enc(g[1])}">${esc(g[0])}</a>`).join('')}</div>`;
    return;
  }
  const words = cleanQ(q), lq = q.toLowerCase();
  const pool = new Map(); Object.values(L.tracks).forEach(t => pool.set(t.id, t));
  const local = [...pool.values()].filter(t => [t.title, t.artist, t.album, t.genre].join(' ').toLowerCase().includes(lq)).slice(0, 80);
  const k = ctx('slocal', local, 'Recherche');
  const chip = (f, l) => `<button class="chip${SQ.filter === f ? ' on' : ''}" data-act="sfilter" data-f="${f}">${l}</button>`;
  let body = '';
  if (SQ.filter === 'mine') body = local.length ? `<div class="list">${local.map((t, i) => trackRow(t, k, i)).join('')}</div>` : '<p class="empty">Aucun titre de ta bibliothèque ne correspond.</p>';
  else if (SQ.filter === 'tracks') body = `<p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${tpager({ q }, 'sjm', 'Recherche Jamendo')}`;
  else if (SQ.filter === 'yt') body = `<div class="empty">${L.settings.ytKey ? 'Recherche dans YouTube :' : 'YouTube demande une clé gratuite, à créer une fois.'}<br><a class="btn pri" href="#/yt" data-act="toyt">${ic('yt', 's')}Ouvrir dans l’onglet YouTube</a></div>`;
  else body = words.length ? `<p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(`${BASEQ} AND (${words.join(' AND ')})`, 'downloads desc', 'sgrid')}` : '';
  box.innerHTML = `<div class="chips">${chip('albums', 'Albums')}${chip('tracks', 'Titres')}${chip('mine', `Ma bibliothèque (${local.length})`)}${chip('yt', 'YouTube')}</div>${body}`;
  observeLazy();
}
function addSearch(q) { q = q.trim(); if (q.length < 2) return; L.searches = [q, ...L.searches.filter(s => s.toLowerCase() !== q.toLowerCase())].slice(0, 20); save(); }

const GS = {}, GM = {};
VIEWS.genre = async key => {
  const special = { '*top': ['Les plus écoutés', '#ff7a45'], '*new': ['Nouveautés', '#3d5afe'] }[key];
  const G = special ? [special[0], key, special[1]] : (genreByKey(key) || [key, key, '#555']);
  const mode = GM[key] || 'albums';
  const sort = GS[key] || (key === '*new' ? 'publicdate desc' : 'downloads desc');
  const q = key.startsWith('*') ? BASEQ : `${BASEQ} AND subject:("${key.replace(/"/g, '')}")`;
  const sorts = [['downloads desc', 'Populaires'], ['publicdate desc', 'Récents'], ['date desc', 'Par année'], ['titleSorter asc', 'A à Z']];
  const modes = key.startsWith('*') ? '' : `<div class="chips"><button class="chip${mode === 'albums' ? ' on' : ''}" data-act="gmode" data-k="${esc(key)}" data-m="albums">Albums</button><button class="chip${mode === 'tracks' ? ' on' : ''}" data-act="gmode" data-k="${esc(key)}" data-m="tracks">Titres</button></div>`;
  V.innerHTML = `${topbar(G[0])}<div style="height:6px;background:${G[2]};margin:0 16px 14px;border-radius:4px"></div>${modes}
    ${mode === 'tracks' ? `<p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${tpager({ q: key }, 'gjm:' + key, G[0])}`
      : `<div class="sorts">${sorts.map(([s, l]) => `<button class="chip${s === sort ? ' on' : ''}" data-act="gsort" data-s="${esc(s)}" data-k="${esc(key)}">${l}</button>`).join('')}</div>
    <p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(q, sort, 'ggrid')}`}`;
};

function heroActs(key, list, o = {}) {
  return `<div class="acts">
    ${o.left || ''}
    ${list.some(canDl) ? `<button class="ib${allDl(list) ? ' on' : ''}" data-act="dlctx" data-ctx="${esc(key)}" aria-label="Tout télécharger">${dlCtxIcon(list)}</button>` : ''}
    ${o.more ? `<button class="ib" data-act="${o.more}" ${o.moreData || ''} aria-label="Plus d'options">${ic('more')}</button>` : ''}
    <span class="sp"></span>
    <button class="ib${P.shuffle ? ' on' : ''}" data-act="shufctx" data-ctx="${esc(key)}" aria-label="Lecture aléatoire">${ic('shuffle')}</button>
    <button class="bigplay" data-act="playctx" data-ctx="${esc(key)}" aria-label="Lecture">${ic('play')}</button>
  </div>`;
}
VIEWS.album = async (id, tok) => {
  V.innerHTML = topbar('') + '<div class="load">Chargement…</div>';
  const al = await getAlbum(id);
  if (tok !== rt) return;
  rememberAlbum(al);
  const key = ctx('al:' + id, al.tracks, al.title);
  LB[key] = { all: al.tracks, name: al.title, o: {} };
  const total = al.tracks.reduce((a, t) => a + (t.dur || 0), 0);
  const saved = isAlbumSaved(id);
  V.innerHTML = `${topbar('', `<button class="ib" data-act="almenu" data-id="${esc(id)}" aria-label="Options">${ic('more')}</button>`)}
  <section class="hero"><img class="hcover" src="${cover(id)}" alt="">
    <h1>${esc(al.title)}</h1>
    <a class="by" href="#/artist/${enc(al.artist)}">${esc(al.artist)}</a>
    <p class="sub">Album${al.year ? ' · ' + esc(al.year) : ''} · ${plural(al.tracks.length, 'titre')}${total ? ' · ' + fmtLong(total) : ''}</p>
    ${heroActs(key, al.tracks, { left: `<button class="ib${saved ? ' on' : ''}" data-act="savealb" data-id="${esc(id)}" aria-label="Enregistrer l'album">${ic(saved ? 'heartf' : 'heart')}</button>`, more: 'almenu', moreData: `data-id="${esc(id)}"` })}
  </section>
  ${al.tracks.length ? `<div class="ltools"><span class="sp"></span><button class="btn out sm" data-act="selmode" data-k="${esc(key)}">${ic('select', 's')}<span>Choisir des titres</span></button></div><div class="list">${al.tracks.map((t, i) => trackRow(t, key, i, { num: true })).join('')}</div>` : '<p class="empty">Cet album ne contient pas de fichier MP3 lisible.</p>'}
  ${al.desc ? `<details class="about"><summary>À propos de cet album</summary><p>${esc(al.desc)}</p></details>` : ''}
  <p class="lic">Licence <a href="${esc(al.lic)}" target="_blank" rel="noopener">${esc(licName(al.lic))}</a> · Artiste : ${esc(al.artist)} · <a href="https://archive.org/details/${enc(id)}" target="_blank" rel="noopener">Source : Internet Archive</a></p>`;
  syncPlay();
};
VIEWS.artist = async name => {
  const n = name.replace(/"/g, '');
  const fol = L.artists.some(x => x.name === n && !x.yt);
  V.innerHTML = `${topbar('')}<section class="hero"><div class="mosaic g-pl" style="border-radius:50%">${ic('user')}</div><h1>${esc(n)}</h1><p class="sub">Artiste</p>
    <div class="acts"><button class="btn out" data-act="follow" data-n="${esc(n)}">${fol ? 'Abonné' : 'S’abonner'}</button><span class="sp"></span>
    <button class="ib" data-act="artshuffle" data-n="${esc(n)}" aria-label="Lecture aléatoire de l'artiste">${ic('shuffle')}</button></div></section>
    <h2 class="h2">Albums</h2><p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${pager(`${BASEQ} AND creator:("${n}")`, 'date desc', 'agrid')}`;
};
VIEWS.jma = async name => {
  const key = 'jma:' + name;
  V.innerHTML = `${topbar('')}<section class="hero"><div class="mosaic g-pl" style="border-radius:50%">${ic('user')}</div><h1>${esc(name)}</h1><p class="sub">Artiste · Jamendo</p>
    ${heroActs(key, [])}</section><p class="sh-msg" id="count" style="padding:0 16px 10px"></p>${tpager({ creator: name }, key, name)}`;
};

/* --- YouTube --- */
const YQ = { q: '', type: 'video', res: null, next: '', loading: false };
VIEWS.yt = async () => {
  if (!L.settings.ytKey) return ytSetup();
  const tchip = (t, l) => `<button class="chip${YQ.type === t ? ' on' : ''}" data-act="ytype" data-t="${t}">${l}</button>`;
  V.innerHTML = `<div class="sbox"><form id="ytF"><label>${ic('search')}<input id="yq" type="search" enterkeyhint="search" placeholder="Chercher sur YouTube (Drake, Aya Nakamura…)" autocomplete="off" value="${esc(YQ.q)}"><button class="ib" type="submit" aria-label="Rechercher">${ic('search')}</button></label></form></div>
    <div class="chips">${tchip('video', 'Vidéos')}${tchip('channel', 'Chaînes')}${tchip('playlist', 'Playlists')}<button class="chip" data-act="ytlink">${ic('link', 's')} Coller un lien</button><button class="chip" data-act="ytsettings">${ic('gear', 's')} Réglages</button></div>
    <div id="ytres"></div>`;
  $('#ytF').onsubmit = e => { e.preventDefault(); const v = $('#yq').value.trim(); $('#yq').blur(); if (!v) return; YQ.q = v; YQ.res = null; L.ytSearches = [v, ...L.ytSearches.filter(s => s.toLowerCase() !== v.toLowerCase())].slice(0, 20); save(); ytRun(); };
  ytShow();
};
async function ytRun(more) {
  const box = $('#ytres'); if (!box || YQ.loading) return;
  YQ.loading = true;
  if (!more) box.innerHTML = '<div class="load">Recherche…</div>';
  try {
    const r = await ytSearch(YQ.q, YQ.type, more ? YQ.next : '');
    YQ.res = more && YQ.res ? { type: YQ.type, items: YQ.res.items.concat(r.items) } : { type: YQ.type, items: r.items };
    YQ.next = r.next;
  } catch (e) { YQ.loading = false; if ($('#ytres')) $('#ytres').innerHTML = `<div class="empty">${esc(ytErr(e))}<br><button class="btn" data-act="ytretry">Réessayer</button></div>`; return; }
  YQ.loading = false; ytShow();
}
function ytShow() {
  const box = $('#ytres'); if (!box) return;
  if (!YQ.q || !YQ.res || YQ.res.type !== YQ.type) {
    if (YQ.q && (!YQ.res || YQ.res.type !== YQ.type)) return ytRun();
    box.innerHTML = `${L.ytSearches.length ? `<h2 class="h2">Recherches récentes</h2>${L.ytSearches.slice(0, 6).map((s, i) => `<div class="recent"><button class="row" style="padding:0;min-height:44px;flex:1;text-align:left" data-act="ytagain" data-q="${esc(s)}">${ic('clock')}<span class="meta"><b>${esc(s)}</b></span></button><button class="ib dim" data-act="ytsdel" data-i="${i}" aria-label="Retirer">${ic('close')}</button></div>`).join('')}<div style="height:14px"></div>` : ''}
      <h2 class="h2">Tendances musique en France</h2><div id="yttr" class="list"><div class="load">Chargement…</div></div>`;
    ytTrending().then(list => { const el = $('#yttr'); if (!el) return; ctx('yttrend', list, 'Tendances YouTube'); el.innerHTML = list.map((t, i) => trackRow(t, 'yttrend', i)).join(''); })
      .catch(e => { const el = $('#yttr'); if (el) el.innerHTML = `<p class="empty">${esc(ytErr(e))}</p>`; });
    return;
  }
  const items = YQ.res.items;
  let html;
  if (YQ.type === 'video') { ctx('ytres', items, 'YouTube : ' + YQ.q); html = items.length ? `<div class="ltools"><span class="sp"></span><button class="btn out sm" data-act="selmode" data-k="ytres">${ic('select', 's')}<span>Choisir</span></button></div><div class="list">${items.map((t, i) => trackRow(t, 'ytres', i)).join('')}</div>` : '<p class="empty">Aucune vidéo trouvée.</p>'; }
  else if (YQ.type === 'channel') html = items.map(c => `<a class="row round" href="#/ytch/${enc(c.id)}"><img loading="lazy" src="${esc(c.thumb || PH)}" alt=""><span class="meta"><b>${esc(c.title)}</b><span>Chaîne YouTube</span></span></a>`).join('') || '<p class="empty">Aucune chaîne trouvée.</p>';
  else html = items.map(p => `<a class="row" href="#/ytpl/${enc(p.id)}"><img class="wide" loading="lazy" src="${esc(p.thumb || PHV)}" alt=""><span class="meta"><b>${esc(p.title)}</b><span>Playlist · ${esc(p.ch)}</span></span></a>`).join('') || '<p class="empty">Aucune playlist trouvée.</p>';
  box.innerHTML = html + (YQ.next ? '<div class="more-load"><button class="btn" data-act="ytmore">Plus de résultats</button></div>' : '');
}
function ytSetup() {
  V.innerHTML = `<div class="pagehead"><h1>YouTube</h1></div>
  <div class="set">
    <p>Pour chercher sur YouTube depuis Ondéa, Google demande une clé gratuite et personnelle. Elle se crée une seule fois, en 5 minutes, avec ton compte Google. La clé reste sur ton téléphone, elle n’est envoyée qu’à Google.</p>
    <ol class="steps">
      <li><a href="https://console.cloud.google.com/projectcreate" target="_blank" rel="noopener">Crée un projet Google Cloud</a> (nom : Ondea). Aucun paiement n’est demandé pour cette API.</li>
      <li><a href="https://console.cloud.google.com/apis/library/youtube.googleapis.com" target="_blank" rel="noopener">Ouvre « YouTube Data API v3 »</a> et touche « Activer ».</li>
      <li><a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener">Va dans Identifiants</a>, puis « Créer des identifiants » et « Clé API ».</li>
      <li>Sur la clé, choisis « Restreindre la clé » : Sites web, ajoute <code>https://khalidawi44.github.io/*</code>, et limite-la à « YouTube Data API v3 ». Enregistre.</li>
      <li>Copie la clé et colle-la ici.</li>
    </ol>
    <form id="keyF" class="keyf"><input type="text" id="keyI" placeholder="Colle ta clé API ici" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn pri" type="submit">Enregistrer</button></form>
    <p>Google donne 10 000 unités par jour. Une recherche en coûte 100, donc environ 100 recherches par jour. Les tendances, les chaînes récentes et les playlists coûtent très peu. Les résultats sont gardés 6 heures pour économiser.</p>
    <h3>Sans clé</h3>
    <p>Tu peux déjà coller le lien d’une vidéo YouTube pour l’écouter et la ranger dans tes playlists.</p>
    <button class="btn" data-act="ytlink">${ic('link', 's')}Coller un lien YouTube</button>
  </div>`;
  $('#keyF').onsubmit = async e => {
    e.preventDefault();
    const k = $('#keyI').value.trim(); if (!k) return;
    const old = L.settings.ytKey; L.settings.ytKey = k;
    toast('Vérification de la clé…');
    try { await ytApi('videos', { part: 'id', chart: 'mostPopular', videoCategoryId: '10', regionCode: 'FR', maxResults: '1' }, 0); save(); toast('Clé enregistrée, YouTube est prêt'); render(); }
    catch (err) { L.settings.ytKey = old; toast(ytErr(err), null, 6000); }
  };
}
function ytSettings() {
  const k = L.settings.ytKey;
  sheet(`<p class="sh-title">Réglages YouTube</p>
    <p class="sh-msg">Clé enregistrée : ${k ? esc(k.slice(0, 6)) + '…' + esc(k.slice(-4)) : 'aucune'}</p>
    <button class="opt" data-m="change">${ic('edit')}Changer la clé</button>
    <button class="opt" data-m="clear">${ic('trash')}Vider l’historique de recherche YouTube</button>
    <button class="opt" data-m="del" style="color:#ff8a80">${ic('close')}Retirer la clé</button>`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; closeSheet();
    if (b.dataset.m === 'change') { const v = await askText('Nouvelle clé API YouTube', '', 'Enregistrer', 'AIza…'); if (!v) return; const old = L.settings.ytKey; L.settings.ytKey = v; try { await ytApi('videos', { part: 'id', chart: 'mostPopular', videoCategoryId: '10', regionCode: 'FR', maxResults: '1' }, 0); save(); toast('Clé enregistrée'); render(); } catch (err) { L.settings.ytKey = old; toast(ytErr(err), null, 6000); } }
    else if (b.dataset.m === 'clear') { L.ytSearches = []; save(); render(); }
    else if (b.dataset.m === 'del') { if (await confirmBox('Retirer la clé YouTube de ce téléphone ?', 'Retirer')) { L.settings.ytKey = ''; save(); render(); } }
  };
}
async function ytLinkSheet() {
  const v = await askText('Coller un lien YouTube', '', 'Ouvrir', 'https://youtu.be/…');
  if (!v) return;
  const { v: vid, list } = parseYtLink(v);
  if (list && L.settings.ytKey) { location.hash = '#/ytpl/' + enc(list); return; }
  if (!vid) { toast(list ? 'Les playlists YouTube demandent une clé (onglet YouTube)' : 'Lien YouTube non reconnu'); return; }
  let t = { id: 'yt:' + vid, src: 'yt', vid, title: 'Vidéo YouTube', artist: 'YouTube', album: 'YouTube', thumb: `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`, dur: 0 };
  try { const d = await fetchJSON('https://www.youtube.com/oembed?format=json&url=' + enc('https://www.youtube.com/watch?v=' + vid)); t.title = d.title || t.title; t.artist = cleanCh(d.author_name || 'YouTube'); } catch (e) {}
  if (L.settings.ytKey) { try { const d = await ytApi('videos', { part: 'snippet,contentDetails', id: vid }, 7 * 864e5); const it = (d.items || [])[0]; if (it) { const x = mkYt(it.snippet, vid); x.dur = isoDur(it.contentDetails.duration); t = x; } } catch (e) {} }
  remember(t);
  sheet(`<div class="sh-head"><img class="wide" src="${esc(t.thumb)}" alt=""><div><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div></div>
    <button class="opt" data-m="play">${ic('play')}Lire maintenant</button>
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="like">${ic('heart')}Ajouter aux titres likés</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>`);
  $('#sheet').onclick = e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; closeSheet();
    if (m === 'play') { P.ctxKey = 'link'; playFrom([t], 0, 'Lien YouTube'); }
    else if (m === 'next') insertTracks([t], true);
    else if (m === 'like') { setLike(t, true); save(); syncLikes(); toast('Ajouté aux titres likés'); }
    else addToPlaylist([t]);
  };
}
const YCH = {};
VIEWS.ytch = async (id, tok) => {
  V.innerHTML = topbar('') + '<div class="load">Chargement…</div>';
  const mode = YCH[id] || 'pop';
  const d = await ytApi('channels', { part: 'snippet,statistics,contentDetails', id }, 24 * 3600e3);
  const ch = (d.items || [])[0]; if (!ch) throw new Error('chaîne');
  const name = cleanCh(ch.snippet.title), th = ((ch.snippet.thumbnails || {}).medium || (ch.snippet.thumbnails || {}).default || {}).url || PH;
  const subs = ch.statistics && !ch.statistics.hiddenSubscriberCount ? (+ch.statistics.subscriberCount).toLocaleString('fr-FR') + ' abonnés' : 'Chaîne YouTube';
  let list = [];
  try {
    if (mode === 'pop') list = await ytApiSearchChannel(id);
    else list = await ytPlaylistItems(ch.contentDetails.relatedPlaylists.uploads, 50);
  } catch (e) { if (tok === rt) toast(ytErr(e)); }
  if (tok !== rt) return;
  const key = 'ytch:' + id + ':' + mode;
  const fol = L.artists.some(x => x.yt === id);
  V.innerHTML = `${topbar(name)}<section class="hero"><img class="hcover round" src="${esc(th)}" alt=""><h1>${esc(name)}</h1><p class="sub">${esc(subs)}</p>
    ${heroActs(key, list, { left: `<button class="btn out" data-act="followyt" data-id="${esc(id)}" data-n="${esc(name)}">${fol ? 'Abonné' : 'S’abonner'}</button>` })}</section>
    <div class="chips"><button class="chip${mode === 'pop' ? ' on' : ''}" data-act="ychmode" data-id="${esc(id)}" data-m="pop">Populaires</button><button class="chip${mode === 'new' ? ' on' : ''}" data-act="ychmode" data-id="${esc(id)}" data-m="new">Récentes</button></div>
    ${listBlock(key, list, name, { empty: 'Aucune vidéo lisible ici.', sorts: ['order', 'title', 'dur', 'plays'], orderLabel: mode === 'pop' ? 'Les plus vues' : 'Les plus récentes' })}`;
  syncPlay();
};
async function ytApiSearchChannel(id) {
  const d = await ytApi('search', { part: 'snippet', channelId: id, type: 'video', order: 'viewCount', maxResults: '30', videoEmbeddable: 'true' });
  return ytFill((d.items || []).filter(x => x.id && x.id.videoId).map(x => mkYt(x.snippet, x.id.videoId)));
}
VIEWS.ytpl = async (id, tok) => {
  V.innerHTML = topbar('') + '<div class="load">Chargement…</div>';
  const d = await ytApi('playlists', { part: 'snippet', id }, 24 * 3600e3);
  const pl = (d.items || [])[0]; if (!pl) throw new Error('playlist');
  const list = await ytPlaylistItems(id);
  if (tok !== rt) return;
  const title = dec(pl.snippet.title), key = 'ytpl:' + id;
  V.innerHTML = `${topbar('')}<section class="hero">${mosaic(list)}<h1>${esc(title)}</h1><p class="sub">Playlist YouTube · ${esc(cleanCh(pl.snippet.channelTitle))}</p>
    ${heroActs(key, list, { left: `<button class="btn out" data-act="ytimport" data-id="${esc(id)}" data-n="${esc(title)}">${ic('addpl', 's')}Copier dans mes playlists</button>` })}</section>
    ${listBlock(key, list, title, { empty: 'Playlist vide.' })}`;
  syncPlay();
};

/* --- bibliothèque --- */
const LIBF = { f: '', sort: 'recent' };
VIEWS.lib = async () => {
  const f = LIBF.f, so = LIBF.sort;
  const items = [];
  if (!f || f === 'pl') L.playlists.forEach(p => items.push({ t: p.u || p.t, name: p.name, html: `<a class="row" href="#/pl/${enc(p.id)}">${plCoverImg(p) ? `<img src="${esc(plCoverImg(p))}" alt="">` : mosaicSmall(plTracks(p))}<span class="meta"><b>${esc(p.name)}</b><span>Playlist · ${plural(p.tracks.length, 'titre')}</span></span></a>` }));
  if (!f || f === 'al') L.albums.forEach(a => { const i = L.albumInfo[a.id] || {}; items.push({ t: a.t, name: i.title || a.id, html: `<a class="row" href="#/album/${enc(a.id)}"><img loading="lazy" src="${cover(a.id)}" alt=""><span class="meta"><b>${esc(i.title || a.id)}</b><span>Album · ${esc(i.artist || '')}</span></span></a>` }); });
  if (!f || f === 'ar') L.artists.forEach(a => items.push({ t: a.t, name: a.name, html: `<a class="row round" href="${a.yt ? '#/ytch/' + enc(a.yt) : '#/artist/' + enc(a.name)}">${a.thumb ? `<img src="${esc(a.thumb)}" alt="">` : `<span class="qi g-pl" style="border-radius:50%">${ic('user')}</span>`}<span class="meta"><b>${esc(a.name)}</b><span>Artiste${a.yt ? ' · YouTube' : ''}</span></span></a>` }));
  items.sort(so === 'az' ? (a, b) => a.name.localeCompare(b.name, 'fr') : (a, b) => b.t - a.t);
  const nDl = Object.keys(L.dl).length, locs = localTracks();
  V.innerHTML = `<div class="pagehead"><h1>Bibliothèque</h1><button class="ib" data-act="newpl" aria-label="Créer une playlist">${ic('plus')}</button><a class="ib" href="#/settings" aria-label="Réglages">${ic('gear')}</a></div>
  <div class="chips">${[['', 'Tout'], ['pl', 'Playlists'], ['al', 'Albums'], ['ar', 'Artistes']].map(([k, l]) => `<button class="chip${f === k ? ' on' : ''}" data-act="libf" data-f="${k}">${l}</button>`).join('')}</div>
  <div style="padding:0 8px 4px 16px"><button class="btn out sm" data-act="libsort">${ic('sort', 's')}<span>${so === 'az' ? 'Ordre alphabétique' : 'Récents'}</span></button></div>
  ${!f ? `<a class="row" href="#/liked"><span class="qi g-liked">${ic('heartf')}</span><span class="meta"><b>Titres likés</b><span>Playlist · ${plural(L.liked.length, 'titre')}</span></span></a>
  <a class="row" href="#/loc"><span class="qi g-loc">${ic('folder')}</span><span class="meta"><b>Mes fichiers</b><span>${plural(locs.filter(t => t.kind !== 'video').length, 'musique')} · ${plural(locs.filter(t => t.kind === 'video').length, 'vidéo')} du téléphone</span></span></a>
  <a class="row" href="#/dls"><span class="qi g-dl">${ic('dlok')}</span><span class="meta"><b>Téléchargés</b><span>${plural(nDl, 'titre')} disponibles hors ligne</span></span></a>
  <a class="row" href="#/hist"><span class="qi g-hist">${ic('clock')}</span><span class="meta"><b>Historique d’écoute</b><span>${plural(L.history.length, 'écoute')}</span></span></a>` : ''}
  ${items.map(x => x.html).join('')}
  ${!items.length && f ? '<p class="empty">Rien ici pour l’instant.</p>' : ''}
  ${!f || f === 'pl' ? `<button class="row" style="width:100%;text-align:left" data-act="newpl"><span class="qi" style="background:var(--s2);border-radius:4px">${ic('plus')}</span><span class="meta"><b>Créer une playlist</b></span></button>` : ''}`;
};
function listPage({ title, key, list, name, cover: cv, sub, more, moreData, edit = false, empty, def, sorts, orderLabel }) {
  const total = list.reduce((a, t) => a + (t.dur || 0), 0);
  const blk = listBlock(key, list, name, { edit, empty, def, sorts, orderLabel });
  return `${topbar('', more ? `<button class="ib" data-act="${more}" ${moreData || ''} aria-label="Options">${ic('more')}</button>` : '')}
  <section class="hero">${cv}<h1>${esc(title)}</h1><p class="sub">${sub ? esc(sub) + ' · ' : ''}${plural(list.length, 'titre')}${total ? ' · ' + fmtLong(total) : ''}</p>
  ${heroActs(key, CTX[key].list, { more, moreData, left: edit ? `<button class="ib${PLEDIT ? ' on' : ''}" data-act="pledit" aria-label="Modifier l'ordre">${ic('edit')}</button>` : '' })}</section>
  ${blk}`;
}
VIEWS.pl = async id => {
  const p = L.playlists.find(x => x.id === id);
  if (!p) { V.innerHTML = topbar('') + '<div class="empty"><b>Playlist introuvable</b>Elle a peut-être été supprimée.</div>'; return; }
  const list = plTracks(p);
  V.innerHTML = listPage({ title: p.name, key: 'pl:' + id, list, name: p.name, cover: plCoverImg(p) ? `<img class="hcover" src="${esc(plCoverImg(p))}" alt="">` : mosaic(list), sub: 'Playlist', more: 'plmenu', edit: true, orderLabel: 'Ordre de la playlist', empty: '<b>Ta playlist est vide</b>Ajoute des titres avec le bouton ⋯ d’un morceau, ou en les choisissant dans une liste.<br><a class="btn pri" href="#/search">Trouver des titres</a>' });
  syncPlay();
};
VIEWS.liked = async () => {
  V.innerHTML = listPage({ title: 'Titres likés', key: 'liked', list: likedTracks(), name: 'Titres likés', cover: mosaic([], 'g-liked', 'heartf'), orderLabel: 'Ajout le plus récent', empty: '<b>Aucun titre liké</b>Touche le cœur d’un morceau pour le retrouver ici.' });
  syncPlay();
};
VIEWS.dls = async () => {
  const list = dlTracks(), size = Object.values(L.dl).reduce((a, x) => a + (x.size || 0), 0);
  V.innerHTML = listPage({ title: 'Téléchargés', key: 'dls', list, name: 'Téléchargés', cover: mosaic([], 'g-dl', 'dlok'), sub: fmtSize(size) + ' sur le téléphone', more: list.length ? 'dlsmenu' : '', orderLabel: 'Téléchargement le plus récent', empty: '<b>Aucun titre téléchargé</b>Touche ⤓ sur un album, une playlist ou un titre du catalogue pour l’écouter sans connexion.' });
  syncPlay();
};
VIEWS.hist = async () => {
  const seen = new Set(), list = [];
  L.history.forEach(h => { const t = T(h.id); if (t && !seen.has(t.id)) { seen.add(t.id); list.push({ ...t, added: h.t }); } });
  V.innerHTML = listPage({ title: 'Historique', key: 'hist', list, name: 'Historique', cover: mosaic([], 'g-hist', 'clock'), sub: 'Écoutés récemment', more: list.length ? 'histmenu' : '', orderLabel: 'Écoute la plus récente', empty: '<b>Aucune écoute pour l’instant</b>' });
  syncPlay();
};
const LOCT = { t: 'tracks' };
VIEWS.loc = async () => {
  const all = localTracks(), aud = all.filter(t => t.kind !== 'video'), vids = all.filter(t => t.kind === 'video');
  const size = all.reduce((a, t) => a + (t.size || 0), 0), tab = LOCT.t;
  const chip = (k, l) => `<button class="chip${tab === k ? ' on' : ''}" data-act="loct" data-t="${k}">${l}</button>`;
  let body;
  if (tab === 'tracks') body = aud.length ? `<div class="imp" style="padding-top:0"><button class="btn out sm" data-act="newlalb">${ic('album', 's')}Créer un album</button><button class="btn out sm" data-act="newpl">${ic('addpl', 's')}Créer une playlist</button></div><div class="hero" style="padding-top:0">${heroActs('loc', aud)}</div>` + listBlock('loc', aud, 'Mes fichiers', { def: 'added', sorts: ['added', 'title', 'artist', 'album', 'genre', 'year', 'dur', 'plays'] }) : '';
  else if (tab === 'videos') body = vids.length ? `<div class="hero" style="padding-top:0">${heroActs('locv', vids)}</div>` + listBlock('locv', vids, 'Mes vidéos', { def: 'added', sorts: ['added', 'title', 'artist', 'dur', 'plays'] }) : '';
  else {
    const f = { artist: 'artist', album: 'album', genre: 'genre' }[tab], groups = new Map();
    if (f === 'album') Object.keys(L.localAlbums).forEach(n => groups.set(n, []));
    aud.forEach(t => { const g = t[f] || (f === 'genre' ? 'Sans genre' : f === 'album' ? 'Sans album' : 'Artiste inconnu'); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(t); });
    const last = { 'Sans album': 1, 'Sans genre': 1, 'Artiste inconnu': 1 };
    body = (f === 'album' ? `<button class="row" style="width:100%;text-align:left" data-act="newlalb"><span class="qi" style="background:var(--s2);border-radius:4px">${ic('plus')}</span><span class="meta"><b>Créer un album</b><span>Choisis ensuite les titres à y ranger</span></span></button>` : '')
      + [...groups.entries()].sort((a, b) => (last[a[0]] || 0) - (last[b[0]] || 0) || a[0].localeCompare(b[0], 'fr', { sensitivity: 'base' })).map(([g, l]) => { const im = f === 'album' && albCover(g) ? albCover(g) : l.length ? tcover(l.find(x => x.hasCover) || l[0]) : PH; const ar = f === 'album' ? ((L.localAlbums[g] || {}).artist || (l[0] && l[0].artist) || '') : ''; return `<a class="row${f === 'artist' ? ' round' : ''}" href="#/locg/${f}/${enc(g)}"><img src="${esc(im)}" alt=""><span class="meta"><b>${esc(g)}</b><span>${plural(l.length, 'titre')}${ar ? ' · ' + esc(ar) : ''}</span></span></a>`; }).join('');
  }
  const emptyMsg = `<div class="empty"><b>${tab === 'videos' ? 'Aucune vidéo importée' : tab === 'album' ? 'Aucun album' : 'Aucune musique importée'}</b>Importe les fichiers de ton téléphone : ils sont copiés dans l’appli et restent lisibles sans connexion.</div>`;
  V.innerHTML = `${topbar('Mes fichiers', `<button class="ib" data-act="impmenu" aria-label="Importer">${ic('plus')}</button>`)}
    <div class="imp"><button class="btn pri" data-act="impa">${ic('music', 's')}Importer des musiques</button><button class="btn" data-act="impv">${ic('film', 's')}Importer des vidéos</button></div>
    <p class="sh-msg" style="padding:0 16px 12px">${plural(aud.length, 'musique')} · ${plural(vids.length, 'vidéo')} · ${fmtSize(size)}</p>
    <div class="chips">${chip('tracks', 'Titres')}${chip('artist', 'Artistes')}${chip('album', 'Albums')}${chip('genre', 'Genres')}${chip('videos', 'Vidéos')}</div>
    ${body || emptyMsg}`;
  syncPlay();
};
VIEWS.locg = async arg => {
  const i = arg.indexOf('/'), f = arg.slice(0, i), g = arg.slice(i + 1);
  const def = { artist: 'Artiste inconnu', album: 'Sans album', genre: 'Sans genre' }[f];
  if (f === 'album') {
    const list = albTracks(g), a = L.localAlbums[g] || {}, ac = albCover(g);
    const cv = ac ? `<img class="hcover" src="${esc(ac)}" alt="">` : mosaic(list);
    V.innerHTML = listPage({ title: g, key: 'locg:' + arg, list, name: g, cover: cv, sub: 'Album' + (a.artist || (list[0] && list[0].artist) ? ' · ' + (a.artist || list[0].artist) : '') + ' · Mes fichiers', more: 'lalmenu', moreData: `data-n="${esc(g)}"`, edit: g !== 'Sans album', orderLabel: 'Ordre de l’album', empty: `<b>Album vide</b>Ajoute des titres de tes fichiers.<br><button class="btn pri" data-act="laladd" data-n="${esc(g)}">${ic('plus', 's')}Ajouter des titres</button>` });
    syncPlay(); return;
  }
  const list = localTracks().filter(t => t.kind !== 'video' && (t[f] || def) === g);
  const lbl = { artist: 'Artiste', genre: 'Genre' }[f] || '';
  V.innerHTML = listPage({ title: g, key: 'locg:' + arg, list, name: g, cover: mosaic(list), sub: lbl + ' · Mes fichiers', empty: 'Aucun titre.' });
  syncPlay();
};
VIEWS.queue = async () => {
  const t = cur();
  if (!t) { V.innerHTML = topbar('File d’attente') + '<div class="empty"><b>Rien en lecture</b></div>'; return; }
  const after = P.order.slice(P.pos + 1).map(i => P.list[i]);
  ctx('qcur', [t], P.from);
  const k = ctx('queue', after, P.from);
  V.innerHTML = `${topbar('File d’attente')}
  <p class="qhead">En cours de lecture</p><div class="list">${trackRow(t, 'qcur', 0)}</div>
  <p class="qhead">À suivre${P.from ? ' · ' + esc(P.from) : ''}${after.length ? '<button data-act="qclear">Vider</button>' : ''}</p>
  ${after.length ? `<div class="ltools"><span class="sp"></span><button class="btn out sm" data-act="selmode" data-k="queue">${ic('select', 's')}<span>Choisir</span></button></div><div class="list">${after.map((x, i) => trackRow(x, k, i, { edit: true })).join('')}</div>` : '<p class="sh-msg" style="padding:0 16px">Rien à suivre.</p>'}
  <div class="acts" style="padding:12px 16px;margin:0;gap:8px;flex-wrap:wrap">
    <button class="btn${P.shuffle ? ' pri' : ''}" data-act="shuffle">${ic('shuffle', 's')}Aléatoire</button>
    <button class="btn${P.repeat !== 'off' ? ' pri' : ''}" data-act="repeat">${ic(P.repeat === 'one' ? 'repeat1' : 'repeat', 's')}${{ off: 'Répéter : non', all: 'Répéter la liste', one: 'Répéter le titre' }[P.repeat]}</button>
  </div>`;
};
VIEWS.settings = async () => {
  let used = 0, quota = 0, persisted = false;
  try { const e = await navigator.storage.estimate(); used = e.usage || 0; quota = e.quota || 0; persisted = await navigator.storage.persisted(); } catch (e) {}
  const dlSize = Object.values(L.dl).reduce((a, x) => a + (x.size || 0), 0), locSize = localTracks().reduce((a, t) => a + (t.size || 0), 0);
  V.innerHTML = `${topbar('Réglages')}<div class="set">
  <h3>Lecture</h3>
  <div class="line"><div>Qualité audio du catalogue<small>Économie : fichiers plus légers (moins de données, moins de place)</small></div>
    <div class="seg"><button class="${L.settings.quality !== 'eco' ? 'on' : ''}" data-act="qual" data-q="best">Haute</button><button class="${L.settings.quality === 'eco' ? 'on' : ''}" data-act="qual" data-q="eco">Économie</button></div></div>
  <h3>YouTube</h3>
  <div class="line"><div>Clé API YouTube<small>${L.settings.ytKey ? 'Enregistrée sur ce téléphone.' : 'Aucune clé : la recherche YouTube est désactivée.'}</small></div><a class="btn" href="#/yt">${L.settings.ytKey ? 'Gérer' : 'Configurer'}</a></div>
  <h3>Stockage</h3>
  <div class="line"><div>Mes fichiers importés : ${fmtSize(locSize)}<small>Téléchargements du catalogue : ${fmtSize(dlSize)} (${plural(Object.keys(L.dl).length, 'titre')})</small>${quota ? `<div class="meter"><i style="width:${Math.min(100, used / quota * 100).toFixed(1)}%"></i></div><small>${fmtSize(used)} utilisés sur ${fmtSize(quota)} disponibles pour l’appli</small>` : ''}</div></div>
  <div class="line"><div>Protéger mes fichiers<small>${persisted ? 'Activé : le téléphone ne les effacera pas pour faire de la place.' : 'Demande au téléphone de ne pas effacer tes titres quand il manque de place.'}</small></div>${persisted ? ic('check') : '<button class="btn" data-act="persist">Activer</button>'}</div>
  <div class="line"><div>Vider le cache<small>Pochettes et résultats de recherche gardés en mémoire. Tes fichiers et téléchargements sont conservés.</small></div><button class="btn" data-act="clearcache">Vider</button></div>
  <h3>Sauvegarde</h3>
  <div class="line"><div>Exporter ma bibliothèque<small>Favoris, playlists, albums, artistes, historique (fichier .json). Les fichiers audio et la clé YouTube ne sont pas inclus.</small></div><button class="btn" data-act="export">Exporter</button></div>
  <div class="line"><div>Importer une sauvegarde<small>Remplace la bibliothèque actuelle. Tes fichiers importés sont conservés.</small></div><button class="btn" data-act="import">Importer</button></div>
  <div class="line"><div>Tout effacer<small>Bibliothèque, fichiers importés, téléchargements et cache.</small></div><button class="btn danger" data-act="wipe">Effacer</button></div>
  <h3>À propos</h3>
  <p>Ondéa ${APPV}. Catalogue libre : labels indépendants archivés sur <a href="https://archive.org/details/netlabels" target="_blank" rel="noopener">Internet Archive</a> (albums sous licence Creative Commons ou domaine public) et titres <a href="https://www.jamendo.com" target="_blank" rel="noopener">Jamendo</a> trouvés via l’API publique Openverse. Chaque titre affiche sa licence et son artiste ; les licences « NC » interdisent l’usage commercial.</p>
  <p>YouTube : lecture par le lecteur officiel de YouTube, en ligne seulement. Les vidéos YouTube ne sont pas téléchargeables.</p>
  <p>Gestes : appui long sur un titre pour choisir plusieurs titres ; glisser vers le bas pour fermer le lecteur ou un menu ; le bouton retour du téléphone ferme le lecteur ; pour mettre à jour l’appli, garde le doigt 2 secondes en haut de l’écran, ou tire la page bien vers le bas.</p>
  <p>Installer sur iPhone : Safari, bouton Partager, puis « Sur l’écran d’accueil ». Sur Android : menu de Chrome, « Installer l’application ».</p>
  </div>`;
};

/* ---------- menus contextuels ---------- */
function trackMenu(t, key, i, src) {
  const lk = isLiked(t.id), dl = L.dl[t.id];
  const inPl = key && key.startsWith('pl:'), inQ = key === 'queue';
  let dlOpt;
  if (canDl(t)) dlOpt = `<button class="opt${dl ? ' on' : ''}" data-m="dl">${ic(dl ? 'dlok' : 'dl')}${dl ? 'Supprimer le téléchargement' : 'Télécharger'}</button>`;
  else if (isLocal(t)) dlOpt = (t.kind !== 'video' ? `<button class="opt" data-m="toalb">${ic('album')}Ranger dans un album</button>` : '') + `<button class="opt" data-m="edit">${ic('edit')}Modifier les infos (titre, artiste, genre…)</button><button class="opt" data-m="dellocal" style="color:#ff8a80">${ic('trash')}Supprimer de l’appli</button>`;
  else dlOpt = `<div class="opt dis">${ic('dl')}${t.src === 'yt' ? 'YouTube : écoute en ligne seulement' : 'Jamendo : écoute en ligne seulement'}</div>`;
  let nav = '';
  if (t.item) nav = `<a class="opt" href="#/album/${enc(t.item)}" data-m="nav">${ic('album')}Voir l’album</a>`;
  if (isLocal(t) && t.kind !== 'video') nav = `<a class="opt" href="#/locg/album/${enc(t.album || 'Sans album')}" data-m="nav">${ic('album')}Voir l’album</a>`;
  nav += `<a class="opt" href="${esc(artistHref(t))}" data-m="nav">${ic('user')}${t.src === 'yt' ? 'Voir la chaîne' : 'Voir l’artiste'}</a>`;
  let ext = '';
  if (t.src === 'yt') ext = `<a class="opt" href="https://www.youtube.com/watch?v=${enc(t.vid)}" target="_blank" rel="noopener">${ic('ext')}Ouvrir dans YouTube</a>`;
  else if (t.src === 'jm') ext = `<a class="opt" href="${esc(t.page || 'https://www.jamendo.com')}" target="_blank" rel="noopener">${ic('ext')}Licence ${esc(licName(t.lic))} · Jamendo</a>`;
  else if (t.item) ext = `<a class="opt" href="https://archive.org/details/${enc(t.item)}" target="_blank" rel="noopener">${ic('ext')}Licence ${esc(licName(t.lic))} · source</a>`;
  sheet(`<div class="sh-head"><img class="${wide(t) ? 'wide' : ''}" src="${esc(tcover(t))}" alt=""><div><b>${esc(t.title)}</b><span>${esc(t.artist)}</span></div></div>
    <button class="opt${lk ? ' on' : ''}" data-m="like">${ic(lk ? 'heartf' : 'heart')}${lk ? 'Retirer des titres likés' : 'Ajouter aux titres likés'}</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>
    ${inPl ? `<button class="opt" data-m="rmpl">${ic('rmpl')}Retirer de cette playlist</button>` : ''}
    ${inQ ? `<button class="opt" data-m="rmq">${ic('close')}Retirer de la file</button>` : ''}
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    ${key && CTX[key] && src !== 'player' ? `<button class="opt" data-m="sel">${ic('select')}Choisir plusieurs titres</button>` : ''}
    ${dlOpt}${nav}
    ${t.src !== 'loc' ? `<button class="opt" data-m="share">${ic('share')}Partager</button>` : ''}${ext}`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b || b.classList.contains('dis')) return;
    const m = b.dataset.m;
    if (m === 'nav') return;
    closeSheet();
    if (m === 'like') { toggleLike(t); if (route.name === 'liked') render(true); }
    else if (m === 'addpl') addToPlaylist([t]);
    else if (m === 'rmpl') { const p = L.playlists.find(x => 'pl:' + x.id === key); if (p) { const before = p.tracks.slice(); const ix = p.tracks.indexOf(t.id); if (ix >= 0) p.tracks.splice(ix, 1); p.u = Date.now(); save(); render(true); toast('Retiré de la playlist', () => { p.tracks = before; save(); render(true); }); } }
    else if (m === 'rmq') { const before = P.order.slice(); P.order.splice(P.pos + 1 + i, 1); if (P.qEnd > P.pos) P.qEnd--; savePlayer(); render(true); toast('Retiré de la file', () => { P.order = before; savePlayer(); render(true); }); }
    else if (m === 'next') insertTracks([t], true);
    else if (m === 'queue') insertTracks([t], false);
    else if (m === 'sel') enterSel(key, t.id);
    else if (m === 'dl') { if (dl) removeDl([t.id]); else download([t]); }
    else if (m === 'edit') editInfo(t);
    else if (m === 'toalb') albumPicker([t.id]);
    else if (m === 'dellocal') { if (await confirmBox('Supprimer ce fichier de l’appli ? (le fichier d’origine reste sur ton téléphone)', 'Supprimer')) deleteLocal([t.id]); }
    else if (m === 'share') shareItem(t);
  };
}
async function shareItem(t) {
  let url, title = t.title + ' · ' + t.artist;
  if (t.src === 'yt') url = 'https://www.youtube.com/watch?v=' + t.vid;
  else if (t.src === 'jm') url = t.page || 'https://www.jamendo.com';
  else url = location.origin + location.pathname + '#/album/' + enc(t.item || t.id);
  try { if (navigator.share) { await navigator.share({ title, text: title, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('Lien copié'); } catch (e) { toast(url); }
}
function addToPlaylist(tracks) {
  sheet(`<p class="sh-title">Ajouter ${tracks.length > 1 ? plural(tracks.length, 'titre') + ' ' : ''}à une playlist</p>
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
    toast(added ? `${added > 1 ? plural(added, 'titre') + ' ajoutés' : 'Ajouté'} à « ${p.name} »` : `Déjà dans « ${p.name} »`);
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
  sheet(`<div class="sh-head"><img src="${cover(id)}" alt=""><div><b>${esc(al.name)}</b><span>${esc((L.albumInfo[id] || {}).artist || '')}</span></div></div>
    <button class="opt${saved ? ' on' : ''}" data-m="save">${ic(saved ? 'heartf' : 'heart')}${saved ? 'Retirer de la bibliothèque' : 'Ajouter à la bibliothèque'}</button>
    <button class="opt" data-m="addpl">${ic('addpl')}Ajouter à une playlist</button>
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    <button class="opt" data-m="sel">${ic('select')}Choisir des titres</button>
    <button class="opt" data-m="dl">${ic(allDl(al.list) ? 'trash' : 'dl')}${allDl(al.list) ? 'Supprimer les téléchargements' : 'Télécharger l’album'}</button>
    <a class="opt" href="#/artist/${enc((L.albumInfo[id] || {}).artist || '')}" data-m="nav">${ic('user')}Voir l’artiste</a>
    <button class="opt" data-m="share">${ic('share')}Partager</button>
    <a class="opt" href="https://archive.org/details/${enc(id)}" target="_blank" rel="noopener">${ic('ext')}Voir sur Internet Archive</a>`);
  $('#sheet').onclick = e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; if (m === 'nav') return; closeSheet();
    if (m === 'save') saveAlbum(id);
    else if (m === 'addpl') addToPlaylist(al.list);
    else if (m === 'next') insertTracks(al.list, true);
    else if (m === 'queue') insertTracks(al.list, false);
    else if (m === 'sel') enterSel(k);
    else if (m === 'dl') { if (allDl(al.list)) removeDl(al.list.map(t => t.id)); else download(al.list); }
    else if (m === 'share') shareItem({ title: al.name, artist: (L.albumInfo[id] || {}).artist || '', item: id });
  };
}
function saveAlbum(id) {
  if (isAlbumSaved(id)) { L.albums = L.albums.filter(a => a.id !== id); toast('Album retiré de la bibliothèque'); }
  else { L.albums.unshift({ id, t: Date.now() }); toast('Album ajouté à la bibliothèque'); }
  save();
  $$('[data-act=savealb]').forEach(b => { const s = isAlbumSaved(id); b.classList.toggle('on', s); b.innerHTML = ic(s ? 'heartf' : 'heart'); });
}
function plMenu(id) {
  const p = L.playlists.find(x => x.id === id); if (!p) return;
  const list = plTracks(p);
  sheet(`<p class="sh-title">${esc(p.name)}</p>
    <button class="opt" data-m="rename">${ic('edit')}Renommer</button>
    <button class="opt" data-m="img">${ic('album')}${p.cover ? 'Changer l’image' : 'Mettre une image'}</button>
    ${p.cover ? `<button class="opt" data-m="noimg">${ic('close')}Retirer l’image</button>` : ''}
    ${localTracks().length ? `<button class="opt" data-m="addloc">${ic('folder')}Ajouter des titres de mes fichiers</button>` : ''}
    <button class="opt" data-m="edit">${ic('sort')}${PLEDIT ? 'Terminer la modification' : 'Modifier l’ordre et retirer des titres'}</button>
    <button class="opt" data-m="sel">${ic('select')}Choisir des titres</button>
    <button class="opt" data-m="next">${ic('playnext')}Lire ensuite</button>
    <button class="opt" data-m="queue">${ic('addq')}Ajouter à la file d’attente</button>
    ${list.some(canDl) ? `<button class="opt" data-m="dl">${ic(allDl(list) ? 'trash' : 'dl')}${allDl(list) ? 'Supprimer les téléchargements' : 'Tout télécharger'}</button>` : ''}
    <button class="opt" data-m="dup">${ic('addpl')}Dupliquer</button>
    <button class="opt" data-m="del" style="color:#ff8a80">${ic('trash')}Supprimer la playlist</button>`);
  $('#sheet').onclick = async e => {
    const b = e.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m; closeSheet();
    if (m === 'rename') { const n = await askText('Renommer la playlist', p.name); if (n) { p.name = n; p.u = Date.now(); save(); render(true); } }
    else if (m === 'img') pickImage(async blob => { await DB.put('blobs', 'pcover:' + p.id, blob); if (PCOV[p.id]) URL.revokeObjectURL(PCOV[p.id]); PCOV[p.id] = URL.createObjectURL(blob); p.cover = true; p.u = Date.now(); save(); render(true); toast('Image enregistrée'); });
    else if (m === 'noimg') { await DB.del('blobs', 'pcover:' + p.id).catch(() => {}); if (PCOV[p.id]) URL.revokeObjectURL(PCOV[p.id]); delete PCOV[p.id]; p.cover = false; save(); render(true); }
    else if (m === 'addloc') pickTracks(`Ajouter à « ${p.name} »`, localTracks().filter(t => !p.tracks.includes(t.id)), 'Ajouter', l => { l.forEach(t => p.tracks.push(t.id)); p.u = Date.now(); save(); toast(`${plural(l.length, 'titre')} ajouté${l.length > 1 ? 's' : ''}`); render(true); });
    else if (m === 'edit') { LS['pl:' + id] = { sort: 'order', q: '' }; PLEDIT = !PLEDIT; render(true); }
    else if (m === 'sel') enterSel('pl:' + id);
    else if (m === 'next') insertTracks(list, true);
    else if (m === 'queue') insertTracks(list, false);
    else if (m === 'dl') { if (allDl(list)) removeDl(list.map(t => t.id)); else download(list); }
    else if (m === 'dup') { const c = { ...p, id: uid(), name: p.name + ' (copie)', tracks: [...p.tracks], t: Date.now(), u: Date.now() }; L.playlists.unshift(c); save(); location.hash = '#/pl/' + enc(c.id); }
    else if (m === 'del') { if (await confirmBox(`Supprimer « ${p.name} » ?`, 'Supprimer')) { L.playlists = L.playlists.filter(x => x.id !== id); DB.del('blobs', 'pcover:' + id).catch(() => {}); delete PCOV[id]; save(); toast('Playlist supprimée'); location.hash = '#/lib'; } }
  };
}

/* ---------- clics ---------- */
document.addEventListener('click', async e => {
  if (e.target.closest('#selbar')) return;
  const ln = e.target.closest('a[href^="#/"]');
  if (ln && (ln.closest('#player') || (!$('#player').hidden && ln.closest('#sheet')))) { e.preventDefault(); closeSheet(); goFromPlayer(ln.getAttribute('href')); return; }
  if (ln && ln.closest('#tabs') && ln.getAttribute('href') === location.hash) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const a = e.target.closest('[data-act]');
  if (!a) {
    const row = e.target.closest('.trk');
    if (row && !e.target.closest('button')) {
      if (lpFired) { lpFired = false; return; }
      if (SEL && SEL.key === row.dataset.ctx) { toggleSelRow(row); return; }
      const c = CTX[row.dataset.ctx]; if (!c) return;
      const i = +row.dataset.i, t = c.list[i]; if (!t) return;
      if (!playable(t)) { toast('Hors ligne : ce titre n’est pas disponible'); return; }
      if (row.dataset.ctx === 'queue') { P.pos = P.pos + 1 + i; loadCur(true); render(true); return; }
      if (row.dataset.ctx === 'qcur') { toggle(); return; }
      if (cur() && cur().id === t.id && P.ctxKey === row.dataset.ctx) { toggle(); return; }
      P.ctxKey = row.dataset.ctx;
      playFrom(c.list, i, c.name);
      return;
    }
    if (e.target.closest('[data-sid]') && route.name === 'search') addSearch(SQ.q);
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
    case 'go': goFromPlayer(a.dataset.h); break;
    case 'sleep': sleepMenu(); break;
    case 'totop': window.scrollTo({ top: 0, behavior: 'smooth' }); break;
    case 'ytsize': Dock.toggleSize(); break;
    case 'ytfull': Dock.full(); break;
    case 'ytclose': Dock.close(); break;
    case 'dlcur': { const t = cur(); if (!t) break; if (isLocal(t)) { toast('Ce fichier est déjà sur ton téléphone'); break; } if (!canDl(t)) { download([t]); break; } if (L.dl[t.id]) { if (await confirmBox('Supprimer ce titre de tes téléchargements ?', 'Supprimer')) removeDl([t.id]); } else download([t]); break; }
    case 'tmenu': {
      const key = a.dataset.ctx, i = +a.dataset.i;
      const t = a.dataset.src === 'player' ? cur() : ((CTX[key] && CTX[key].list[i]) || T(a.dataset.tid));
      if (t) trackMenu(t, key, i, a.dataset.src); break;
    }
    case 'ctxplay': { const c = CTX[a.dataset.ctx]; if (!c) break; P.ctxKey = a.dataset.ctx; playFrom(c.list, +a.dataset.i, c.name); break; }
    case 'playctx': {
      const key = a.dataset.ctx, c = CTX[key]; if (!c || !c.list.length) { toast('Rien à lire ici'); break; }
      if (P.ctxKey === key && cur() && c.list.some(t => t.id === cur().id)) { toggle(); break; }
      const pl = c.list.filter(playable);
      if (!pl.length) { toast('Hors ligne : rien de disponible ici'); break; }
      P.ctxKey = key; playFrom(pl, 0, c.name, { shuffle: P.shuffle, random: P.shuffle }); break;
    }
    case 'shufctx': {
      const key = a.dataset.ctx, c = CTX[key]; if (!c || !c.list.length) break;
      const pl = c.list.filter(playable);
      if (!pl.length) { toast('Hors ligne : rien de disponible ici'); break; }
      P.ctxKey = key; playFrom(pl, 0, c.name, { shuffle: true, random: true }); syncModes();
      $$('[data-act=shufctx]').forEach(b => b.classList.add('on')); break;
    }
    case 'dlctx': {
      const c = CTX[a.dataset.ctx]; if (!c) break;
      if (allDl(c.list)) { if (await confirmBox('Supprimer ces titres de tes téléchargements ?', 'Supprimer')) removeDl(c.list.map(t => t.id)); }
      else download(c.list);
      break;
    }
    case 'selmode': enterSel(a.dataset.k); break;
    case 'lsort': sortMenu(a.dataset.k); break;
    case 'savealb': saveAlbum(a.dataset.id); break;
    case 'almenu': albumMenu(a.dataset.id); break;
    case 'plmenu': plMenu(route.arg); break;
    case 'pledit': { LS[route.name === 'pl' ? 'pl:' + route.arg : 'locg:' + route.arg] = { sort: 'order', q: '' }; PLEDIT = !PLEDIT; render(true); break; }
    case 'mv': {
      const i = +a.dataset.i, d = +a.dataset.d;
      if (route.name === 'pl') { const p = L.playlists.find(x => x.id === route.arg); if (!p) break; const j = i + d; if (j < 0 || j >= p.tracks.length) break; [p.tracks[i], p.tracks[j]] = [p.tracks[j], p.tracks[i]]; p.u = Date.now(); save(); render(true); }
      else if (route.name === 'locg' && route.arg.startsWith('album/')) { const l = albTracks(route.arg.slice(6)).slice(), j = i + d; if (j < 0 || j >= l.length) break; [l[i], l[j]] = [l[j], l[i]]; renumber(l); render(true); }
      else if (route.name === 'queue') { const a1 = P.pos + 1 + i, b1 = a1 + d; if (b1 <= P.pos || b1 >= P.order.length) break; [P.order[a1], P.order[b1]] = [P.order[b1], P.order[a1]]; savePlayer(); render(true); }
      break;
    }
    case 'rmrow': {
      const i = +a.dataset.i;
      if (route.name === 'pl') { const p = L.playlists.find(x => x.id === route.arg); if (p) { const before = p.tracks.slice(); p.tracks.splice(i, 1); p.u = Date.now(); save(); render(true); toast('Retiré de la playlist', () => { p.tracks = before; save(); render(true); }); } }
      else if (route.name === 'locg' && route.arg.startsWith('album/')) { const o = T(a.dataset.tid); if (o) { const ob = o.album, on = o.n; o.album = 'Sans album'; o.n = 0; syncPList(); save(); render(true); toast('Retiré de l’album', () => { o.album = ob; o.n = on; syncPList(); save(); render(true); }); } }
      else if (route.name === 'queue') { const before = P.order.slice(); P.order.splice(P.pos + 1 + i, 1); if (P.qEnd > P.pos) P.qEnd = Math.max(P.pos, P.qEnd - 1); savePlayer(); render(true); toast('Retiré de la file', () => { P.order = before; savePlayer(); render(true); }); }
      break;
    }
    case 'qclear': { const before = P.order.slice(); P.order.length = P.pos + 1; P.qEnd = P.pos; savePlayer(); render(true); toast('File vidée', () => { P.order = before; savePlayer(); render(true); }); break; }
    case 'newpl': newPlaylist(); break;
    case 'newlalb': newLocalAlbum(); break;
    case 'lalmenu': localAlbumMenu(a.dataset.n); break;
    case 'laladd': { const n = a.dataset.n; pickTracks(`Ajouter à « ${n} »`, localTracks().filter(t => t.kind !== 'video' && t.album !== n), 'Ajouter', l => { setTracksAlbum(l.map(t => t.id), n); toast(`${plural(l.length, 'titre')} ajouté${l.length > 1 ? 's' : ''}`); render(true); }); break; }
    case 'libf': LIBF.f = a.dataset.f; render(true); break;
    case 'libsort': LIBF.sort = LIBF.sort === 'az' ? 'recent' : 'az'; render(true); break;
    case 'loct': LOCT.t = a.dataset.t; render(true); break;
    case 'impa': pickFiles(ACC_A, f => importFiles(f, 'audio')); break;
    case 'impv': pickFiles(ACC_V, f => importFiles(f, 'video')); break;
    case 'impmenu': sheet(`<p class="sh-title">Importer depuis le téléphone</p><button class="opt" data-m="a">${ic('music')}Des musiques (Fichiers)</button><button class="opt" data-m="v">${ic('film')}Des vidéos (Photos ou Fichiers)</button>`); $('#sheet').onclick = ev => { const b = ev.target.closest('[data-m]'); if (!b) return; closeSheet(); if (b.dataset.m === 'a') pickFiles(ACC_A, f => importFiles(f, 'audio')); else pickFiles(ACC_V, f => importFiles(f, 'video')); }; break;
    case 'follow': {
      const n = a.dataset.n, has = L.artists.some(x => x.name === n && !x.yt);
      if (has) L.artists = L.artists.filter(x => !(x.name === n && !x.yt)); else L.artists.unshift({ name: n, t: Date.now() });
      save(); a.textContent = has ? 'S’abonner' : 'Abonné'; toast(has ? 'Abonnement retiré' : 'Artiste ajouté à ta bibliothèque'); break;
    }
    case 'followyt': {
      const id = a.dataset.id, has = L.artists.some(x => x.yt === id);
      if (has) L.artists = L.artists.filter(x => x.yt !== id); else { const img = $('.hero .hcover'); L.artists.unshift({ name: a.dataset.n, yt: id, thumb: img ? img.src : '', t: Date.now() }); }
      save(); a.textContent = has ? 'S’abonner' : 'Abonné'; toast(has ? 'Abonnement retiré' : 'Chaîne ajoutée à ta bibliothèque'); break;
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
    case 'gmode': GM[a.dataset.k] = a.dataset.m; render(); break;
    case 'sclear': SQ.q = ''; $('#sq').value = ''; a.hidden = true; runSearch(); $('#sq').focus(); break;
    case 'sagain': SQ.q = a.dataset.q; $('#sq').value = SQ.q; $('[data-act=sclear]').hidden = false; runSearch(); break;
    case 'sdel': L.searches.splice(+a.dataset.i, 1); save(); runSearch(); break;
    case 'sfilter': SQ.filter = a.dataset.f; runSearch(); break;
    case 'toyt': if (SQ.q && L.settings.ytKey) { YQ.q = SQ.q; YQ.res = null; } break;
    case 'ytype': YQ.type = a.dataset.t; render(true); break;
    case 'ytagain': YQ.q = a.dataset.q; YQ.res = null; render(true); break;
    case 'ytsdel': L.ytSearches.splice(+a.dataset.i, 1); save(); render(true); break;
    case 'ytmore': ytRun(true); break;
    case 'ytretry': YQ.res = null; ytRun(); break;
    case 'ytlink': ytLinkSheet(); break;
    case 'ytsettings': ytSettings(); break;
    case 'ychmode': YCH[a.dataset.id] = a.dataset.m; render(); break;
    case 'ytimport': {
      const c = CTX['ytpl:' + a.dataset.id]; if (!c || !c.list.length) break;
      const p = { id: uid(), name: a.dataset.n, tracks: [], t: Date.now(), u: Date.now() };
      c.list.forEach(t => { remember(t); if (!p.tracks.includes(t.id)) p.tracks.push(t.id); });
      L.playlists.unshift(p); save(); toast(`Playlist « ${p.name} » copiée (${plural(p.tracks.length, 'titre')})`); break;
    }
    case 'retry': render(true); break;
    case 'retrymore': { const el = a.closest('.more-load'); if (el) { el.textContent = 'Chargement…'; loadLazy(el); } break; }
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
      const data = JSON.stringify({ app: 'ondea', v: APPV, date: new Date().toISOString(), lib: { ...L, dl: {}, locals: [], localAlbums: {}, player: null, playlists: L.playlists.map(p => ({ ...p, cover: false })), settings: { ...L.settings, ytKey: '' }, tracks: Object.fromEntries(Object.entries(L.tracks).filter(([, t]) => !isLocal(t))) } });
      const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
      const d = new Date(), stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const ln2 = document.createElement('a'); ln2.href = url; ln2.download = `ondea-sauvegarde-${stamp}.json`; document.body.appendChild(ln2); ln2.click(); ln2.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000); toast('Sauvegarde exportée'); break;
    }
    case 'import': pickFiles('application/json,.json', async fs => {
      try {
        const d = JSON.parse(await fs[0].text());
        if (d.app !== 'ondea' || !d.lib) throw new Error('format');
        if (!(await confirmBox('Remplacer ta bibliothèque par cette sauvegarde ?', 'Remplacer'))) return;
        const keep = { la: L.localAlbums, dl: L.dl, locals: L.locals, player: L.player, ytKey: L.settings.ytKey, loc: Object.fromEntries(Object.entries(L.tracks).filter(([, t]) => isLocal(t))) };
        L = { ...blank(), ...d.lib, localAlbums: keep.la, dl: keep.dl, locals: keep.locals, player: keep.player, settings: { ...blank().settings, ...(d.lib.settings || {}), ytKey: keep.ytKey }, tracks: { ...(d.lib.tracks || {}), ...keep.loc } };
        save(); toast('Sauvegarde importée'); render();
      } catch (err) { toast('Fichier de sauvegarde invalide'); }
    }); break;
    case 'wipe': {
      if (!(await confirmBox('Tout effacer : bibliothèque, fichiers importés, téléchargements et cache ?', 'Tout effacer'))) break;
      stopOthers(''); A.pause(); P.list = []; P.order = []; P.pos = -1;
      await Promise.all(['kv', 'blobs', 'cache'].map(s => DB.clear(s).catch(() => {})));
      [COV, ACOV, PCOV].forEach(M => Object.keys(M).forEach(k => { URL.revokeObjectURL(M[k]); delete M[k]; }));
      L = blank(); save(); syncNow(); toast('Tout a été effacé'); location.hash = '#/home'; break;
    }
  }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea,select')) return;
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  if (e.key === 'Escape') { if (!$('#sheetWrap').hidden) closeSheet(); else if (SEL) exitSel(); else if (Dock.mode === 'full') Dock.exitFull(); else if (!$('#player').hidden) closePlayer(); }
});
(() => {
  let y0 = null; const el = $('#player');
  el.addEventListener('touchstart', e => { y0 = el.scrollTop <= 0 && !e.target.closest('input') ? e.touches[0].clientY : null; }, { passive: true });
  el.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) closePlayer(); y0 = null; }, { passive: true });
})();
window.addEventListener('scroll', () => { const b = $('#toTop'); const show = scrollY > 700; if (b.hidden === show) { b.hidden = !show; if (show && !b.innerHTML) b.innerHTML = ic('totop'); } }, { passive: true });

/* ---------- hors ligne ---------- */
function netState() { const off = !online(); $('#offline').hidden = !off; document.body.classList.toggle('is-off', off); }
window.addEventListener('online', () => { netState(); toast('De retour en ligne'); render(true); });
window.addEventListener('offline', () => { netState(); SQ.filter = 'mine'; render(true); });

/* ---------- mise à jour automatique ---------- */
function setupSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    const doReload = () => { if (reloading) return; reloading = true; savePlayer(); setTimeout(() => location.reload(), 450); };
    if (E.paused()) doReload();
    else { toast('Mise à jour prête : elle s’installera à la pause'); const w = setInterval(() => { if (E.paused()) { clearInterval(w); doReload(); } }, 2000); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    SWREG = reg;
    const chk = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') chk(); });
    setInterval(chk, 30 * 60e3);
  }).catch(() => {});
}

/* ---------- mise à jour au doigt : appui long en haut de l'écran, ou tirer vers le bas ---------- */
let SWREG = null;
async function forceUpdate() {
  const ind = $('#ptr'); ind.hidden = false; ind.classList.add('go'); ind.textContent = 'Mise à jour…';
  savePlayer(); await DB.put('kv', 'lib', L).catch(() => {});
  try { if (SWREG) { await SWREG.update(); if (SWREG.waiting) SWREG.waiting.postMessage('skip'); } } catch (e) {}
  setTimeout(() => location.reload(), 700);
}
(() => {
  const ind = document.createElement('div'); ind.id = 'ptr'; ind.className = 'ptr'; ind.hidden = true; document.body.appendChild(ind);
  let holdT = 0, hintT = 0, y0 = null, pulling = false;
  const cancelHold = () => { clearTimeout(holdT); clearTimeout(hintT); if (!pulling && !ind.classList.contains('go')) ind.hidden = true; };
  document.addEventListener('touchstart', e => {
    const y = e.touches[0].clientY, topZone = 44 + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0);
    if (!$('#sheetWrap').hidden || !$('#player').hidden || Dock.mode === 'full') return;
    const el = tgt(e);
    if (y < Math.max(56, topZone) && !el.closest('input,iframe,video')) {
      hintT = setTimeout(() => { ind.hidden = false; ind.classList.remove('go'); ind.style.setProperty('--d', '0px'); ind.textContent = 'Garde le doigt pour mettre à jour…'; }, 700);
      holdT = setTimeout(() => { try { navigator.vibrate && navigator.vibrate(25); } catch (x) {} forceUpdate(); }, 2000);
    }
    y0 = scrollY <= 0 && !el.closest('.hs,.chips,input,#selbar,#ytdock') ? y : null; pulling = false;
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    cancelHold();
    if (y0 == null) return;
    const d = e.touches[0].clientY - y0;
    if (d > 40 && scrollY <= 0) { pulling = true; ind.hidden = false; ind.classList.remove('go'); ind.style.setProperty('--d', Math.min(d, 180) + 'px'); ind.textContent = d > 160 ? 'Relâche pour mettre à jour' : 'Tire encore pour mettre à jour'; }
    else if (pulling) { ind.hidden = true; pulling = false; }
  }, { passive: true });
  document.addEventListener('touchend', e => {
    cancelHold();
    if (pulling) { const d = e.changedTouches[0].clientY - y0; if (d > 160) forceUpdate(); else ind.hidden = true; }
    pulling = false; y0 = null;
  }, { passive: true });
})();

/* ---------- démarrage ---------- */
(async () => {
  netState();
  $('#toTop').innerHTML = ic('totop');
  await DB.open();
  try {
    const saved = await DB.get('kv', 'lib');
    if (saved && saved.v) L = { ...blank(), ...saved, settings: { ...blank().settings, ...(saved.settings || {}) } };
  } catch (e) {}
  DB.keys('blobs').then(ks => { const s = new Set(ks); let ch = false; Object.keys(L.dl).forEach(id => { if (!s.has(id)) { delete L.dl[id]; ch = true; } }); if (ch) save(); }).catch(() => {});
  const ps = L.player;
  if (ps && ps.list && ps.list.length) {
    P.list = ps.list; P.order = Array.isArray(ps.order) && ps.order.length ? ps.order.filter(i => i < ps.list.length) : ps.list.map((_, i) => i);
    P.pos = Math.min(Math.max(0, ps.pos || 0), P.order.length - 1); P.shuffle = !!ps.shuffle; P.repeat = ps.repeat || 'off';
    P.from = ps.from || ''; P.fromHash = ps.fromHash || ''; P.qEnd = ps.qEnd != null ? ps.qEnd : P.pos; P.resume = ps.time || 0;
    if (kindOf(cur()) === 'yt' || kindOf(cur()) === 'vid') Dock.closed = true;
  }
  syncNow();
  await render();
  loadCovers();
  setupSW();
})();
window.ondeaDebug = { A, VID, P, E, Dock, YTP, ACOV, PCOV, get L() { return L; }, importFiles, readTags };
window.addEventListener('pagehide', () => { savePlayer(); DB.put('kv', 'lib', L).catch(() => {}); });
})();
