{
const D = window.SKY;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PATCH = new Set(['hubble','webb','xmm','meerkat','vst']);
const SHORT = {carina:'Carina',lmc:'LMC',fornax:'Fornax A',abell:'Abell 3128',gc:'Milky Way core',orion:'Orion'};

/* ---------- hero: one comparison, one sweep ---------- */
{
  const st = $('hstage'), r = $('hrng');
  let pos = 100, drag = false;
  const set = p => { pos = Math.min(100, Math.max(0, p)); st.style.setProperty('--p', pos + '%'); r.value = pos; };
  const fromX = x => { const b = st.getBoundingClientRect(); set((x - b.left) / b.width * 100); };
  let sx = 0, sy = 0, touch = false;
  st.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; sx = e.clientX; sy = e.clientY; drag = !touch; cancel(); if (!touch) { st.setPointerCapture(e.pointerId); fromX(e.clientX); } });
  st.addEventListener('pointermove', e => { if (touch && !drag) { const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy); if (dx > 8 && dx > dy) { drag = true; try { st.setPointerCapture(e.pointerId); } catch {} } } if (drag) fromX(e.clientX); });
  st.addEventListener('click', e => { if (touch) fromX(e.clientX); });
  const up = () => { drag = false; touch = false; }; st.addEventListener('pointerup', () => { drag = false; }); st.addEventListener('pointercancel', up);
  r.addEventListener('input', () => { cancel(); set(+r.value); });
  let raf = 0; const cancel = () => { cancelAnimationFrame(raf); raf = 0; };
  const sweep = () => {
    if (reduce) { set(50); return; }
    const t0 = performance.now(), dur = 1800, from = 100, to = 50;
    const ease = t => 1 - Math.pow(2, -10 * t);
    const step = now => { const t = Math.min(1, (now - t0) / dur); set(from + (to - from) * ease(t)); if (t < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  const imgs = [...st.querySelectorAll('img')];
  Promise.all(imgs.map(i => i.complete ? 1 : new Promise(res => { i.onload = i.onerror = res; }))).then(() => setTimeout(sweep, 350));
  set(100);
}

/* ---------- explorer ---------- */
const stage = $('stage'), rng = $('rng'), pzs = [$('pzR'), $('pzL'), $('pzB')];
let T, V, LI = 0, pos = 50, z = 1, tx = 0, ty = 0, maxZ = 4, routedOnce = false;

$('topnav').innerHTML = D.targets.map(t => `<a href="#${t.key}" data-k="${t.key}">${esc(SHORT[t.key] || t.name)}</a>`).join('');
$('fields').innerHTML = D.targets.map(t => `<button data-k="${t.key}" aria-pressed="false"><img src="thumbs/${t.key}.webp" alt="" width="360" height="270" loading="lazy"><span>${esc(t.name)}<small>Fig. ${D.targets.indexOf(t) + 1} · <span class="mono">${esc(t.dist).replace(/light-years/g, 'light\u2011years')}</span></small></span></button>`).join('');
$('fields').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.k); };
$('topnav').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); go(a.dataset.k); $('explore').scrollIntoView({block: 'start'}); };

const full = () => T.views[0];
const meta = i => full().layers[i];
const layerId = () => full().layers[LI].id;
const hashFor = () => [T.key, V.id, layerId(), Math.round(pos)].join('-');
function go(k, v) { location.hash = k + (v && v !== 'full' ? '-' + v : ''); }
let hashTimer = 0;
function syncHash() { clearTimeout(hashTimer); hashTimer = setTimeout(() => history.replaceState(null, '', '#' + hashFor()), 250); }

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [k, v, l, p] = h.split('-');
  const t = D.targets.find(t => t.key === k);
  if (!t && routedOnce) return;
  const target = t || T || D.targets[0];
  if (target !== T) {
    const prevId = T ? layerId() : null;
    T = target;
    LI = Math.max(0, full().layers.findIndex(x => x.id === prevId));
    for (const b of $('fields').children) b.setAttribute('aria-pressed', b.dataset.k === T.key);
    for (const a of $('topnav').children) a.setAttribute('aria-current', a.dataset.k === T.key);
    tcard();
  }
  if (t && l) { const i = full().layers.findIndex(x => x.id === l); if (i >= 0) LI = i; }
  if (t && p !== undefined && p !== '' && !isNaN(+p)) setPosVal(+p);
  showView(T.views.find(x => x.id === v) || T.views[0]);
  if (t && !routedOnce) requestAnimationFrame(() => $('explore').scrollIntoView({block: 'start'}));
  routedOnce = true;
}

function tcard() {
  $('tcard').innerHTML = `<h3>${esc(T.name)}</h3><p>${esc(T.blurb)}</p>
  <dl><dt>how far</dt><dd class="mono">${esc(T.dist)}</dd><dt>Roman's time on it</dt><dd>${esc(T.obs)}</dd><dt>Roman's filters</dt><dd class="mono">${esc(T.filters)}</dd></dl>
  <h4>How Roman's colours were made</h4><p>${esc(T.roman_recipe)} Assigned by NASA's image processors at STScI and Caltech/IPAC.</p>
  <p class="remark">mostly infrared light, so NASA's image team chose these colours; no eye sees it like this</p>
  <p class="cr">Roman filter centres: ${esc(D.filters)}</p><p class="cr">Roman image: ${esc(T.credit)}</p>`;
}

function showView(v) {
  V = v;
  const ti = D.targets.indexOf(T) + 1, vi = T.views.indexOf(V) + 1;
  $('views').innerHTML = `<button data-v="full" aria-pressed="${V.id === 'full'}">Full field</button><span class="sep">Close-ups</span>` +
    T.views.slice(1).map(x => `<button data-v="${x.id}" aria-pressed="${x === V}">${esc(x.label)}</button>`).join('');
  const vs = $('views'), cur = vs.querySelector('[aria-pressed=true]'); if (cur) vs.scrollLeft = Math.max(0, cur.offsetLeft - vs.clientWidth / 2 + cur.offsetWidth / 2);
  stage.style.aspectRatio = `${V.w}/${V.h}`;
  stage.style.maxWidth = `calc(min(100vh - 120px, 1100px) * ${(V.w / V.h).toFixed(4)})`;
  requestAnimationFrame(fitSticky);
  $('ro').src = V.roman; $('ro').alt = `Roman image: ${T.name}, ${V.label}`;
  const isFull = V.id === 'full';
  $('boxlab').hidden = !isFull;
  $('boxes').setAttribute('viewBox', `0 0 ${V.w} ${V.h}`);
  const fs = V.w * 0.014;
  const placed = [];
  $('boxes').innerHTML = isFull ? T.views.slice(1).map((s, k) => {
    const [x, y, w, h] = s.box.map((f, i) => f * (i % 2 ? V.h : V.w));
    let ly = k % 2 ? y + h + fs * 1.1 : y - V.w * 0.006;
    const lw = s.label.length * fs * 0.58;
    const hit = yy => placed.some(p => x < p.x + p.w && p.x < x + lw && yy - fs < p.y && p.y - fs < yy);
    for (let n = 0; n < 6 && hit(ly); n++) ly += (k % 2 ? 1 : -1) * fs * 1.25;
    placed.push({x, y: ly, w: lw});
    return `<rect data-spot="${s.id}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" vector-effect="non-scaling-stroke"><title>${esc(s.label)}</title></rect><text x="${x.toFixed(1)}" y="${ly.toFixed(1)}" font-size="${fs.toFixed(1)}">${esc(s.label)}</text>`;
  }).join('') : '';
  $('boxes').style.display = isFull && $('showboxes').checked ? '' : 'none';
  $('obs').innerHTML = V.layers.map((l, i) => { const m = meta(i);
    return `<button data-i="${i}" aria-pressed="false" ${l.src ? '' : 'disabled'}><b>${esc(m.tel)}</b><i>${esc(m.kind)}</i><span>${esc(m.band)} · <span class="mono">${esc(m.years)}</span>${l.src ? '' : ' · no data here'}</span></button>`; }).join('');
  if (!V.layers[LI] || !V.layers[LI].src) LI = Math.max(0, V.layers.findIndex(l => l.src));
  $('cap').innerHTML = `<b>Fig. ${ti}.${vi}</b>${esc(isFull ? T.name + '. ' + T.blurb : V.label + '. ' + V.what)} <span class="mono" style="color:var(--blue-ink)">${V.scale.toFixed(2)}″/px</span>`;
  $('hint').textContent = isFull ? 'Scroll, pinch, double-click or use + to zoom; drag to pan. Dashed boxes are close-ups: click one to open it.' : 'Roman at full resolution here; every other telescope is resampled to the same grid.';
  maxZ = Math.max(4, Math.min(12, 3 * V.w / (stage.clientWidth || 800)));
  setZoom(1, 0, 0); pickLayer(LI, true); compass();
  V.layers.forEach(l => { if (l.src) { const i = new Image(); i.src = l.src; } });
}

function pickLayer(i, silent) {
  LI = i; const l = V.layers[i], m = meta(i);
  [...$('obs').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  if (l.src) { $('ly').src = l.src; $('ly').hidden = false; $('nodata').hidden = true; } else { $('ly').hidden = true; $('nodata').hidden = false; }
  $('ly').alt = `${m.tel} image: ${T.name}, ${V.label}`;
  $('tagL').innerHTML = `${esc(m.tel)}, <span class="mono">${esc(m.years)}</span>`;
  const cov = PATCH.has(m.id) && l.src && l.cov < 0.97 ? `<dt>coverage</dt><dd>${Math.max(1, Math.round(l.cov * 100))}% of this view</dd>` : '';
  $('lcard').innerHTML = `<h3>${esc(m.tel)}</h3><dl><dt>instrument</dt><dd>${esc(m.inst)}</dd><dt>light</dt><dd>${esc(m.band)}</dd><dt>from</dt><dd>${esc(m.kind)} · <span class="mono">${esc(m.years)}</span></dd>${cov}</dl>
  ${m.note && V.id === 'full' ? `<p class="note">${esc(m.note)}</p>` : ''}<h4>How the colours were made</h4><p>${esc(m.recipe)}</p>${m.adj ? `<p>${esc(m.adj)}</p>` : ''}<p>Resampled onto the Roman pixel grid with CDS hips2fits.</p><p class="cr">${esc(m.cr)}</p>`;
  if (!silent) syncHash(); else if (routedOnce || location.hash.length > 1) syncHash();
}

$('views').onclick = e => { const b = e.target.closest('button'); if (b) go(T.key, b.dataset.v); };
$('obs').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) pickLayer(+b.dataset.i); };
$('showboxes').onchange = () => { $('boxes').style.display = $('showboxes').checked ? '' : 'none'; };

function setPosVal(p) { pos = Math.min(100, Math.max(0, p)); stage.style.setProperty('--p', pos + '%'); rng.value = pos; }
function setPos(clientX) { const r = stage.getBoundingClientRect(); setPosVal((clientX - r.left) / r.width * 100); syncHash(); }
rng.oninput = () => { setPosVal(+rng.value); syncHash(); };

function setZoom(nz, ntx, nty) {
  const W = stage.clientWidth, H = stage.clientHeight; z = Math.min(maxZ, Math.max(1, nz));
  tx = Math.min(0, Math.max(W - W * z, ntx)); ty = Math.min(0, Math.max(H - H * z, nty));
  const t = `translate(${tx}px,${ty}px) scale(${z})`; pzs.forEach(p => p.style.transform = t);
  stage.classList.toggle('zoomed', z > 1.001); $('boxes').classList.toggle('zin', z > 1.3); $('zr').textContent = z.toFixed(1) + '×';
  $('zout').disabled = z <= 1.001; $('zin').disabled = z >= maxZ - 0.001; scalebar();
}
function zoomAt(cx, cy, nz) { const r = stage.getBoundingClientRect(), x = cx - r.left, y = cy - r.top; nz = Math.min(maxZ, Math.max(1, nz)); setZoom(nz, x - (x - tx) * nz / z, y - (y - ty) * nz / z); }
const ptrs = new Map(); let mode = null, st = {}, moved = false, downT = null, pin = null;
const mid = () => { const p = [...ptrs.values()]; return {x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2, d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)}; };
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('.zc')) return;
  stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (ptrs.size === 2) { mode = 'pinch'; pin = {...mid(), z}; return; }
  moved = false; downT = e.target; const r = stage.getBoundingClientRect(), bx = r.left + r.width * pos / 100;
  mode = (Math.abs(e.clientX - bx) < 32 || z <= 1.001) ? 'slide' : 'pan'; st = {x: e.clientX, y: e.clientY, tx, ty};
});
stage.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (mode === 'pinch' && ptrs.size === 2) { const m = mid(); zoomAt(m.x, m.y, pin.z * m.d / pin.d); return; }
  if (Math.hypot(e.clientX - st.x, e.clientY - st.y) > 5) moved = true;
  if (mode === 'slide') setPos(e.clientX);
  else if (mode === 'pan' && z > 1) setZoom(z, st.tx + e.clientX - st.x, st.ty + e.clientY - st.y);
});
const end = e => {
  if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
  if (mode === 'pinch') { mode = ptrs.size === 0 ? null : 'none'; return; }
  if (!moved && (mode === 'pan' || mode === 'slide')) { const sp = downT && downT.closest && downT.closest('[data-spot]'); if (sp) go(T.key, sp.dataset.spot); else if (mode === 'slide') setPos(e.clientX); }
  if (ptrs.size === 0) mode = null;
};
stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
stage.addEventListener('wheel', e => { if ((z <= 1.001 && e.deltaY > 0) || (z >= maxZ - 0.001 && e.deltaY < 0)) return; e.preventDefault(); zoomAt(e.clientX, e.clientY, z * Math.exp(-e.deltaY * 0.0018)); }, {passive: false});
stage.addEventListener('dblclick', e => { if (!e.target.closest('.zc')) zoomAt(e.clientX, e.clientY, z * 2); });
const cz = f => { const r = stage.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, z * f); };
$('zin').onclick = () => cz(1.7); $('zout').onclick = () => cz(1 / 1.7); $('zreset').onclick = () => setZoom(1, 0, 0);

function compass() {
  const [n, e] = T.orient, arm = (a, lab) => { const r = a * Math.PI / 180, x = Math.sin(r) * 19, y = -Math.cos(r) * 19, X = Math.sin(r) * 25, Y = -Math.cos(r) * 25;
    return `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#fff" stroke-width="2"/><text x="${X.toFixed(1)}" y="${Y.toFixed(1)}" fill="#fff" font-size="9" font-weight="700" text-anchor="middle" dominant-baseline="central">${lab}</text>`; };
  $('compass').innerHTML = arm(n, 'N') + arm(e, 'E');
}
function scalebar() {
  if (!V) return; const W = stage.clientWidth || 1, a = V.scale * V.w / (W * z), target = W * 0.16 * a;
  const o = [1, 2, 5, 10, 20, 30, 60, 120, 300, 600, 900, 1200, 1800, 3600]; let s = o[0]; for (const v of o) if (v <= target) s = v;
  $('sb').style.width = (s / a).toFixed(1) + 'px'; $('sbt').textContent = s >= 60 ? `${s / 60}′` : `${s}″`;
}

/* copy link */
$('copy').onclick = async () => {
  history.replaceState(null, '', '#' + hashFor());
  const lab = $('copy').querySelector('span'), url = location.href;
  try { await navigator.clipboard.writeText(url); lab.textContent = 'Link copied'; }
  catch { prompt('Copy this link:', url); }
  setTimeout(() => { lab.textContent = 'Copy link to this view'; }, 2000);
};

function fitSticky() { const col = stage.parentElement; col.classList.remove('tall'); col.classList.toggle('tall', col.offsetHeight > innerHeight - 24); }
addEventListener('resize', fitSticky);
new ResizeObserver(() => { if (V) { maxZ = Math.max(4, Math.min(12, 3 * V.w / (stage.clientWidth || 800))); setZoom(z, tx, ty); } }).observe(stage);
addEventListener('hashchange', route);
route();
}
