// Photo viewer, citations and shared helpers.
const KEY = 'prakash-profile-added';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const when = d => { const [y, m] = String(d || '').split('-'); return m ? MON[m - 1] + ' ' + y : y || ''; };
const KIND = {paper:'Paper', talk:'Talk', award:'Award', event:'Event organised', patent:'Patent', gallery:'Gallery photo', vasanth:"Vasanth's achievement"};
const TOPICS = ['Data and AI', 'Health', 'Cloud', 'Networks'];
let added = [];
const list = k => [...added.filter(x => x.k === k), ...(DATA[k] || [])].sort((a, b) => String(b.d).slice(0, 4) - String(a.d).slice(0, 4) || (b.id ? 1 : 0) - (a.id ? 1 : 0));
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
const link = x => safeUrl(x.u) ? `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>` : esc(x.t);
const tag = x => (x.r ? ' <em class="ret">Retracted</em>' : '') + (x.c ? ' <em class="ret">Expression of concern</em>' : '') + (x.id ? ` <button class="rm" data-rm="${esc(x.id)}">Remove</button>` : '');
const src = x => x.img ? (/^data:image\//.test(x.img) ? [x.img] : []) : (x.imgs || []).map(n => `photos/${n}.webp`);
const dims = s => { const d = SIZE[s.slice(7, -5)]; return d ? ` width="${d[0]}" height="${d[1]}"` : ''; };
// The small sharp thumbnail when there is one; the full photo opens in the viewer. Certificates are shown whole.
const num = s => /^photos\//.test(s) ? +s.slice(7, -5) : 0;
const thumb = (s, big) => !big && THUMB.has(num(s)) ? `photos/t${num(s)}.webp` : s;
const shot = (x, i = 0, cls = '') => { const s = src(x), big = /big/.test(cls); return s[i] ? `<button class="shot ${cls}${DOCS.has(num(s[i])) ? ' doc' : ''}" data-g="${esc(x.k)}" data-s="${esc(s[i])}" aria-label="Open photo: ${esc(x.t || 'Vasanth')}"><img src="${esc(thumb(s[i], big))}"${dims(s[i])} alt="${esc(x.t || 'Vasanth')}" loading="lazy">${s.length > 1 && !i && !/one/.test(cls) ? `<span>${s.length} photos</span>` : ''}</button>` : ''; };
const cite = x => `${x.a ? x.a + ' ' : ''}(${String(x.d).slice(0, 4)}). ${x.t}. ${x.p}.${safeUrl(x.u) ? ' ' + x.u : ''}`;
const FACE = 'prakash-samples-portrait';
let face = ''; 
function drawFace() {
  document.querySelectorAll('.portrait').forEach(p => { p.innerHTML = `<img src="${face || 'photos/portrait.webp'}" alt="Dr. Prakash M">`; });
}
function shrink(file, size, done, fail) {
  const im = new Image(), src = URL.createObjectURL(file);
  im.onload = () => { const s = Math.min(1, size / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(src); done(c.toDataURL('image/jpeg', .82)); };
  im.onerror = fail; im.src = src;
}
function toast(t) { const e = document.getElementById('toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => e.className = '', 4200); }
let redraw = () => {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(added)); return true; } catch { return false; } }

function startSite(draw) {
  redraw = draw;
  document.body.insertAdjacentHTML('beforeend', `<div id="toast" role="status"></div>
<dialog id="lb" aria-label="Photo"><img id="lbI" alt=""><div class="cap"><p id="lbC"></p><div><button id="lbP">Previous</button><button id="lbN">Next</button><button id="lbX">Close</button></div></div></dialog>`);
  viewer();
  drawFace();
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cite]');
    if (c) { const x = list('paper').find(x => 'p' + x.n === c.dataset.cite); navigator.clipboard.writeText(cite(x)).then(() => toast('Citation copied.'), () => toast(cite(x))); }
  });
  addEventListener('hashchange', () => { redraw(); const h = location.hash.slice(1); if (h) document.getElementById(h)?.scrollIntoView(); });
  redraw();
}

// Full-size photo viewer: moves through every photo of the same section
function viewer() {
  const $ = i => document.getElementById(i), d = $('lb'); let L = [], n = 0;
  const show = i => { n = (i + L.length) % L.length; $('lbI').src = L[n].s; $('lbI').alt = L[n].x.t || 'Vasanth'; $('lbC').textContent = [L[n].x.t, L[n].x.p].filter(Boolean).join('. ') + (L.length > 1 ? `${L[n].x.t ? '  ·  ' : ''}${n + 1} of ${L.length}` : ''); };
  document.addEventListener('click', e => {
    const b = e.target.closest('.shot'); if (!b) return;
    L = list(b.dataset.g).flatMap(x => src(x).map(s => ({s, x}))); show(Math.max(0, L.findIndex(o => o.s === b.dataset.s))); d.showModal();
  });
  $('lbP').onclick = () => show(n - 1); $('lbN').onclick = () => show(n + 1); $('lbX').onclick = () => d.close();
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(n - 1); if (e.key === 'ArrowRight') show(n + 1); });
}

function drawVasanth() {
  const v = list('vasanth'), a = list('album');
  document.getElementById('vasanth').innerHTML = `<div class="wrap"><a class="backlink" href="#overview">Back to Dr. Prakash M</a><h1>Vasanth's achievements</h1>
  <div class="feat">${v.map(x => `<article data-id="${esc(x.id)}">${src(x).length ? `<div class="set n${Math.min(4, src(x).length)}">${src(x).slice(0, 4).map((_, i) => shot(x, i, i ? 'one' : 'one big')).join('')}</div>` : ''}<div><h2>${link(x)}</h2><p>${esc(x.id ? [x.p, when(x.d)].filter(Boolean).join(', ') : x.p)}</p>${tag(x)}</div></article>`).join('')}</div>
  <h2 class="alb">Album</h2><div class="mas">${a.map(x => `<figure>${shot(x)}${x.t ? `<figcaption>${esc(x.t)}</figcaption>` : ''}</figure>`).join('')}</div></div>`;
}
