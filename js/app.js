/* ==========================================================
   YŪGŌ SUSHI · LÓGICA DEL SITIO
   Lee todo desde js/data.js. Normalmente no necesitas editar este archivo.
   ========================================================== */
(() => {
'use strict';
const D = window.YUGO, CF = D.config, PD = D.pedido;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const cop = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const waLink = t => `https://wa.me/${CF.whatsapp}?text=${encodeURIComponent(t)}`;
const ITEMS = D.items, BY = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const CATS = D.cats.filter(c => ITEMS.some(i => i.c === c.id));

/* ---------- 1. HORARIO (hora de Colombia) ---------- */
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const mn = t => { const [a, b] = t.split(':'); return +a * 60 + +b; };
const hr = t => { let [a, b] = t.split(':').map(Number); const s = a >= 12 ? 'p. m.' : 'a. m.'; a = a % 12 || 12; return a + ':' + String(b).padStart(2, '0') + ' ' + s; };
function ahora() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: CF.zona, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: (+p.hour % 24) * 60 + +p.minute };
}
function proximaApertura() {            // texto: "hoy a las 4:30 p. m." / "mañana a las…" / "el lunes a las…"
  const { d, m } = ahora(), h = D.horario[d];
  if (h && m < mn(h[0])) return 'hoy a las ' + hr(h[0]);
  for (let k = 1; k <= 7; k++) { const x = D.horario[(d + k) % 7]; if (x) return (k === 1 ? 'mañana' : 'el ' + DIA[(d + k) % 7]) + ' a las ' + hr(x[0]); }
  return null;
}
function estado() {
  const { d, m } = ahora(), h = D.horario[d];
  if (h && m >= mn(h[0]) && m < mn(h[1])) return { on: 1, det: 'cierra a las ' + hr(h[1]) };
  const p = proximaApertura();
  return { on: 0, det: p ? 'abre ' + p : '' };
}
function pintaHorario() {
  const e = estado(), d = ahora().d;
  $('#status').className = 'status ' + (e.on ? 'on' : 'off');
  $('#status').innerHTML = `<i></i><span>${e.on ? 'Abierto' : 'Cerrado'}<span class="det"> · ${esc(e.det)}</span></span>`;
  const t = $('#est2'); t.className = 'ab ' + (e.on ? 'on' : 'off'); t.innerHTML = `<i></i><span>${e.on ? 'Abierto ahora' : 'Cerrado'} · ${esc(e.det)}</span>`;
  $('#hl').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(k => `<li class="${k === d ? 'hoy' : ''}"><span>${DIA[k][0].toUpperCase() + DIA[k].slice(1)}</span><span>${D.horario[k] ? hr(D.horario[k][0]) + ' – ' + hr(D.horario[k][1]) : 'Cerrado'}</span></li>`).join('');
  if (typeof renderTotales === 'function') renderTotales();
}

/* ---------- 2. DATOS FIJOS ---------- */
function fillStatic() {
  const hola = waLink('Hola Yūgō Sushi 🍣 Quiero hacer un pedido.');
  $('#heroWa').href = hola; $('#waFab').href = hola;
  $$('[data-rating]').forEach(e => e.textContent = CF.rating);
  $$('[data-nres]').forEach(e => e.textContent = CF.resenas);
  $('#iAddr').textContent = CF.direccion;
  const wa = $('#iWa'); wa.href = hola; wa.textContent = CF.whatsappVisible;
  const ig = $('#iIg'); ig.href = 'https://www.instagram.com/' + CF.instagram + '/'; ig.textContent = '@' + CF.instagram;
  $('#dirLink').href = `https://www.google.com/maps/dir/?api=1&destination=${CF.lat},${CF.lng}`;
  $('#mapsLink').href = CF.googleMaps; $('#reviewLink').href = CF.googleReview;
  $('#yr').textContent = new Date().getFullYear();
  const precios = ITEMS.filter(i => i.p && !i.a).map(i => i.p);
  $('#desde').textContent = precios.length ? cop(Math.min(...precios)) : '';
  const mq = ['Makis', 'Entradas', 'Platos', 'Fusión japonesa', 'Hecho al momento', '融合'].map(t => `<span>${t}</span><i>✦</i>`).join('');
  $('#mq').innerHTML = mq + mq;
  const ch = D.chef; $('#chefH').innerHTML = `Detrás de cada maki, <em>${esc(ch.nombre)}</em>.`;
  $('#chefTxt').innerHTML = ch.texto.map(t => `<p>${esc(t)}</p>`).join('');
  $('#chefPh').innerHTML = ch.foto ? `<img src="${esc(ch.foto)}" alt="Chef ${esc(ch.nombre)}" loading="lazy">` : `<span class="k" aria-hidden="true">融合</span><small>Yūgō · fusión</small>`;
  const rv = D.resenas.filter(r => r.texto && r.texto.trim());
  $('#revGrid').innerHTML = rv.map(r => `<figure class="rev reveal" style="margin:0"><div class="stars" aria-label="${r.estrellas || 5} de 5">${'★'.repeat(r.estrellas || 5)}</div><p>“${esc(r.texto)}”</p><footer>${esc(r.autor || 'Cliente')} · Reseña en Google</footer></figure>`).join('');
  $('#acc').innerHTML = D.faq.map(f => `<details class="reveal"><summary>${esc(f.q)}</summary><div class="a">${esc(f.a)}</div></details>`).join('');
  const dest = BY[D.destacado];
  if (dest) $('#featCard').innerHTML = `<img src="${esc(dest.i)}" alt="" loading="lazy"><div><h3>${esc(dest.n)}</h3><p>${dest.p ? cop(dest.p) : 'Consultar precio'}</p></div>${dest.p && !dest.a ? `<button class="btn btn-g btn-sm" type="button" data-add="${dest.id}">Agregar</button>` : ''}`;
  else $('#featCard').hidden = true;
}

/* ---------- 3. CARTA ---------- */
let cat = 'Todo', query = '';
const tabsEl = $('#tabs'), ind = $('#tabInd');
function buildTabs() {
  tabsEl.insertAdjacentHTML('beforeend', ['Todo', ...CATS.map(c => c.id)].map(c => `<button class="tab" type="button" data-cat="${c}" aria-pressed="${c === 'Todo'}">${c}</button>`).join(''));
  tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; markTab(); renderGrid(); });
  addEventListener('resize', markTab);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(markTab);
}
function markTab() {
  $$('.tab').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
  const a = $('.tab[aria-pressed=true]'); if (!a) return;
  ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`;
  a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
}
function cardHTML(m, i) {
  const out = m.a, consulta = !m.p;
  const op = m.op ? `<select class="opt" aria-label="Opción de ${esc(m.n)}" data-opt="${m.id}">${m.op.map(o => `<option>${esc(o)}</option>`).join('')}</select>` : '';
  const buy = out ? `<span class="price" style="color:var(--mut)">Agotado</span>`
    : consulta ? `<span class="price">Consultar</span><a class="btn btn-o btn-sm" target="_blank" rel="noopener" href="${waLink('Hola, ¿cuánto vale el ' + m.n + '?')}">Preguntar</a>`
    : `<span class="price">${cop(m.p)}</span><button class="btn btn-g btn-sm" type="button" data-add="${m.id}">Agregar</button>`;
  return `<article class="card${out ? ' out' : ''}" style="animation:cardin .6s var(--ease) both;animation-delay:${Math.min(i, 8) * 45}ms"><div class="ph"><img src="${esc(m.i)}" alt="${esc(m.n)}" loading="lazy" decoding="async">${out ? '<span class="tag">Agotado</span>' : m.tag ? `<span class="tag">${esc(m.tag)}</span>` : ''}</div><div class="cb"><h4>${esc(m.n)}</h4><p>${esc(m.d)}</p>${out ? '' : op}<div class="buy">${buy}</div></div></article>`;
}
function renderGrid() {
  const q = norm(query.trim());
  const L = ITEMS.filter(m => (cat === 'Todo' || m.c === cat) && (!q || norm(m.n + ' ' + m.d + ' ' + m.c).includes(q)));
  let n = 0;
  $('#grid').innerHTML = CATS.map(c => {
    const xs = L.filter(m => m.c === c.id); if (!xs.length) return '';
    return `<div class="cat-h"><span class="k" aria-hidden="true">${c.k}</span><h3>${c.id}</h3></div><div class="cards">${xs.map(m => cardHTML(m, n++)).join('')}</div>`;
  }).join('');
  $('#empty').hidden = !!L.length;
}

/* ---------- 4. CARRITO ---------- */
let cart = store.get('yugo_pedido', {});
for (const k of Object.keys(cart)) { if (!BY[k.split('::')[0]] || BY[k.split('::')[0]].a || !BY[k.split('::')[0]].p) delete cart[k]; }
const lineas = () => Object.entries(cart).map(([k, q]) => { const [id, op] = k.split('::'); return { k, m: BY[id], op, q }; });
const subtotal = () => lineas().reduce((s, l) => s + l.m.p * l.q, 0);
const cuenta = () => lineas().reduce((s, l) => s + l.q, 0);
const tipo = () => $('#chk').tipo.value;
const domicilio = () => tipo() === 'Domicilio' ? (typeof PD.costoDomicilio === 'number' ? PD.costoDomicilio : null) : 0;
const faltaMinimo = () => { if (!PD.minimo) return 0; if (PD.minimoSoloDomicilio && tipo() !== 'Domicilio') return 0; return Math.max(0, PD.minimo - subtotal()); };

function toast(t) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2200);
  while ($('#toasts').children.length > 2) $('#toasts').firstChild.remove();
}
function bump(el) { if (reduce || !el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function persist() { store.set('yugo_pedido', cart); }

function add(id, op, from) {
  const m = BY[id]; if (!m || m.a || !m.p) return;
  const k = op ? id + '::' + op : id; cart[k] = (cart[k] || 0) + 1; persist(); renderCart();
  toast(m.n + ' agregado ✓');
  if (from && !reduce) {
    const img = from.closest('.card,.feat-card')?.querySelector('img'), r = (img || from).getBoundingClientRect();
    const dst = !$('#cartBar').hidden && innerWidth < 721 ? $('#cartBar') : $('#cartBtn'), z = dst.getBoundingClientRect();
    const d = document.createElement('div'); d.className = 'fly'; d.style.backgroundImage = `url("${m.i}")`;
    d.style.left = r.left + r.width / 2 - 28 + 'px'; d.style.top = r.top + r.height / 2 - 28 + 'px'; document.body.appendChild(d);
    d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${z.left + z.width / 2 - r.left - r.width / 2}px,${z.top + z.height / 2 - r.top - r.height / 2}px) scale(.25)`, opacity: .85 }], { duration: 650, easing: 'cubic-bezier(.45,-.1,.7,.6)' }).onfinish = () => { d.remove(); bump($('#cartBtn')); bump($('#cartBar')); };
  } else { bump($('#cartBtn')); }
}
function renderCart() {
  const L = lineas(), n = cuenta();
  $('#cartN').textContent = n; $('#cbN').textContent = n; $('#cbT').textContent = cop(subtotal());
  $('#cartBar').hidden = !n || drawerOpen;
  $('#dEmpty').hidden = !!n; $('#chk').hidden = !n; $('#dFoot').hidden = !n;
  $('#lines').innerHTML = L.map(l => `<li class="line"><img src="${esc(l.m.i)}" alt=""><div><b>${esc(l.m.n)}</b><small>${l.op ? esc(l.op) + ' · ' : ''}${cop(l.m.p)} c/u</small></div><div class="qty"><button type="button" data-q="${esc(l.k)}" data-d="-1" aria-label="Quitar uno de ${esc(l.m.n)}">−</button><span aria-live="polite">${l.q}</span><button type="button" data-q="${esc(l.k)}" data-d="1" aria-label="Agregar uno de ${esc(l.m.n)}">+</button></div></li>`).join('');
  renderCombina(); renderTotales();
}
function renderCombina() {
  const L = lineas(), box = $('#combina'); if (!L.length) { box.hidden = true; return; }
  const ultima = L[L.length - 1].m, objetivo = D.combina[ultima.c];
  const sug = ITEMS.filter(i => i.c === objetivo && i.p && !i.a && !Object.keys(cart).some(k => k.split('::')[0] === i.id)).slice(0, 2);
  if (!sug.length) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = `<h3>Combina con…</h3>` + sug.map(s => `<div class="cmb"><img src="${esc(s.i)}" alt=""><span>${esc(s.n)}<em>${cop(s.p)}</em></span><button class="btn btn-o btn-sm" type="button" data-add="${s.id}">Agregar</button></div>`).join('');
}
function renderTotales() {
  if (!$('#chk')) return;
  const sub = subtotal(), dom = domicilio(), t = tipo(), falta = faltaMinimo();
  $('#dSub').textContent = cop(sub);
  $('#rowDom').hidden = t !== 'Domicilio';
  $('#dDom').textContent = dom === null ? 'Por confirmar' : cop(dom);
  $('#dTot').textContent = cop(sub + (dom || 0)) + (dom === null && t === 'Domicilio' ? ' + domicilio' : '');
  const mn_ = $('#dMin'); mn_.hidden = !falta; mn_.textContent = falta ? `Pedido mínimo ${cop(PD.minimo)}${PD.minimoSoloDomicilio ? ' para domicilio' : ''}. Te faltan ${cop(falta)}.` : '';
  const e = estado(), cn = $('#closedNote');
  cn.hidden = !!e.on || !cuenta();
  if (!e.on) cn.textContent = 'Ahora estamos cerrados. ' + (proximaApertura() ? `Tu pedido lo atendemos ${proximaApertura().replace(/\.$/, '')}. ` : '') + 'Puedes enviarlo igual y te respondemos en cuanto abramos.';
}

/* clics de carrito */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) { const sel = a.closest('.card')?.querySelector('[data-opt]'); add(a.dataset.add, sel ? sel.value : (BY[a.dataset.add].op ? BY[a.dataset.add].op[0] : null), a); return; }
  const q = e.target.closest('[data-q]');
  if (q) { const k = q.dataset.q; cart[k] = (cart[k] || 0) + +q.dataset.d; if (cart[k] <= 0) delete cart[k]; persist(); renderCart(); if (!cuenta()) toast('Tu pedido quedó vacío'); }
});
$('#clear').onclick = () => { cart = {}; persist(); renderCart(); };

/* ---------- 5. PANEL (drawer) con foco controlado ---------- */
const dr = $('#drawer'), scrim = $('#scrim'); let drawerOpen = false, lastFocus = null;
function openDrawer() {
  if (drawerOpen) return; drawerOpen = true; lastFocus = document.activeElement;
  document.body.classList.add('dopen'); dr.classList.add('on'); scrim.classList.add('on'); dr.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  $('#cartBar').hidden = true; setTimeout(() => $('#dClose').focus(), 60);
}
function closeDrawer() {
  if (!drawerOpen) return; drawerOpen = false;
  document.body.classList.remove('dopen'); dr.classList.remove('on'); scrim.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
  dr.style.transform = ''; renderCart(); if (lastFocus && lastFocus.focus) lastFocus.focus();
}
['#cartBtn', '#cartBar'].forEach(s => $(s).onclick = openDrawer);
$('#dClose').onclick = scrim.onclick = closeDrawer;
$('#dGoMenu').onclick = () => { closeDrawer(); location.hash = '#carta'; };
addEventListener('keydown', e => {
  if (!drawerOpen) return;
  if (e.key === 'Escape') { closeDrawer(); return; }
  if (e.key === 'Tab') {
    const f = $$('button:not([disabled]),input:not([disabled]):not([type=hidden]),textarea,select,a[href]', dr).filter(x => x.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
/* deslizar hacia abajo para cerrar (celular) */
(() => { let y0 = null, dy = 0; const h = $('#grab'), hh = $('.d-h');
  [h, hh].forEach(el => {
    el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; dy = 0; dr.style.transition = 'none'; }, { passive: true });
    el.addEventListener('touchmove', e => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); dr.style.transform = `translateY(${dy}px)`; }, { passive: true });
    el.addEventListener('touchend', () => { if (y0 === null) return; dr.style.transition = ''; if (dy > 100) closeDrawer(); else dr.style.transform = ''; y0 = null; });
  }); })();

/* ---------- 6. FORMULARIO Y WHATSAPP ---------- */
const fm = $('#chk');
function syncForm() {
  const t = tipo(), dom = t === 'Domicilio', loc = t === 'Comer en el local', efe = fm.pago.value === 'Efectivo';
  $('#fDirW').hidden = !dom; $('#fPersW').hidden = !loc; $('#fCambioW').hidden = !efe;
  const zonas = PD.zonas && PD.zonas.length ? ' Cobertura: ' + PD.zonas.join(', ') + '.' : '';
  $('#nd').textContent = dom ? (typeof PD.costoDomicilio === 'number' ? 'Domicilio: ' + cop(PD.costoDomicilio) + '.' : 'El valor del domicilio te lo confirmamos por WhatsApp.') + zonas
    : loc ? 'Te confirmamos por WhatsApp y te esperamos en el local.' : 'Te avisamos por WhatsApp cuando esté listo para recoger.';
  const nq = $('#nequiBox'); nq.hidden = efe;
  if (!efe) nq.innerHTML = PD.nequi
    ? `<span>Paga por Nequi a este número y envíanos el comprobante por WhatsApp:</span><b>${esc(PD.nequi)}</b><button class="btn btn-o btn-sm" type="button" id="copyNq">Copiar número</button>${PD.nequiQR ? `<img src="${esc(PD.nequiQR)}" alt="Código QR de Nequi" hidden onload="this.hidden=false" onerror="this.remove()">` : ''}`
    : '<span>Te enviamos el número de Nequi por WhatsApp y confirmas con el comprobante.</span>';
  renderTotales();
}
fm.addEventListener('change', syncForm);
document.addEventListener('click', e => { if (e.target.id === 'copyNq') { (navigator.clipboard ? navigator.clipboard.writeText(PD.nequi) : Promise.reject()).then(() => toast('Número copiado ✓'), () => toast('Cópialo manualmente: ' + PD.nequi)); } });
fm.addEventListener('input', e => e.target.classList && e.target.classList.remove('bad'));

function validar() {
  const t = tipo(), err = [];
  [['#fName', 'tu nombre'], ['#fTel', 'tu celular']].forEach(([s, n]) => { const el = $(s); if (!el.value.trim()) { el.classList.add('bad'); err.push(n); } });
  const tel = $('#fTel').value.replace(/\D/g, ''); if ($('#fTel').value.trim() && tel.length < 7) { $('#fTel').classList.add('bad'); err.push('un celular válido'); }
  if (t === 'Domicilio' && !$('#fDir').value.trim()) { $('#fDir').classList.add('bad'); err.push('tu dirección'); }
  if (!$('#acp').checked) err.push('aceptar los términos');
  let m = err.length ? 'Falta: ' + err.join(', ') + '.' : '';
  const falta = faltaMinimo(); if (falta) m += (m ? ' ' : '') + `El pedido mínimo es ${cop(PD.minimo)}; te faltan ${cop(falta)}.`;
  return m;
}
fm.addEventListener('submit', e => {
  e.preventDefault(); const L = lineas(); if (!L.length) return;
  const m = validar(), box = $('#err'); box.hidden = !m; box.textContent = m;
  if (m) { const b = $('.bad', fm); if (b) b.focus(); else if (/términos/.test(m)) $('#acp').focus(); return; }
  const d = new FormData(fm), t = d.get('tipo'), sub = subtotal(), dom = domicilio();
  const ab = estado();
  const msg = [
    'Hola Yūgō Sushi 🍣, quiero hacer un pedido:', '',
    ...L.map(l => `• ${l.q} x ${l.m.n}${l.op ? ' (' + l.op + ')' : ''} — ${cop(l.m.p * l.q)}`), '',
    `Subtotal: ${cop(sub)}`,
    ...(t === 'Domicilio' ? [`Domicilio: ${dom === null ? 'por confirmar' : cop(dom)}`] : []),
    `Total: ${cop(sub + (dom || 0))}${dom === null && t === 'Domicilio' ? ' + domicilio' : ''}`, '',
    `Nombre: ${d.get('nombre')}`, `Celular: ${d.get('tel')}`,
    `Entrega: ${t}${t === 'Comer en el local' && d.get('pers') ? ' (' + d.get('pers') + ' personas)' : ''}`,
    ...(t === 'Domicilio' ? [`Dirección: ${d.get('dir')}`] : []),
    `Pago: ${d.get('pago')}${d.get('pago') === 'Efectivo' && d.get('cambio') ? ' (paga con ' + d.get('cambio') + ')' : ''}`,
    ...(d.get('nota') ? [`Notas: ${d.get('nota')}`] : []),
    ...(!ab.on ? ['', '⏰ Envié el pedido fuera de horario' + (proximaApertura() ? '; entiendo que lo atienden ' + proximaApertura().replace(/\.$/, '') : '') + '.'] : [])
  ].join('\n');
  window.open(waLink(msg), '_blank', 'noopener');
  toast('Abriendo WhatsApp con tu pedido…');
});

/* ---------- 7. DIÁLOGOS, COOKIES Y MAPA ---------- */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-dlg]'); if (o) { $('#' + o.dataset.dlg).showModal(); return; }
  if (e.target.closest('[data-cerrar]')) e.target.closest('dialog').close();
});
$$('dialog').forEach(x => x.addEventListener('click', e => { if (e.target === x) x.close(); }));
function loadMap() { const f = $('#map'); if (!f.src) f.src = `https://www.google.com/maps?q=${CF.lat},${CF.lng}&z=17&hl=es&output=embed`; f.hidden = false; $('#mapGate').hidden = true; }
const KC = 'yugo_cookies'; let ck = null; try { ck = localStorage.getItem(KC); } catch (e) {}
const setCk = v => { try { localStorage.setItem(KC, v); } catch (e) {} $('#ck').hidden = true; if (v === 'all') loadMap(); };
if (ck === 'all') loadMap(); if (!ck) $('#ck').hidden = false;
$('#cka').onclick = () => setCk('all'); $('#ckn').onclick = () => setCk('min'); $('#mapBtn').onclick = loadMap;

/* ---------- 8. EFECTOS ---------- */
function efectos() {
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  $$('.reveal').forEach((el, i) => { if (io) { el.style.setProperty('--d', (i % 3) * 80 + 'ms'); io.observe(el); } else el.classList.add('in'); });
  const pr = $('#progress'); let tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { const h = document.documentElement.scrollHeight - innerHeight; pr.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; tick = false; }); }, { passive: true });
  const art = $('#heroArt'), fl = $$('.float', art);
  if (fine && !reduce) $('#hero').addEventListener('mousemove', e => { const r = art.getBoundingClientRect(), x = (e.clientX - r.left - r.width / 2) / r.width, y = (e.clientY - r.top - r.height / 2) / r.height; fl.forEach(f => f.style.transform = `translate(${x * f.dataset.depth}px,${y * f.dataset.depth}px)`); });
}

/* ---------- ARRANQUE ---------- */
fillStatic(); buildTabs(); renderGrid(); markTab();
$('#q').addEventListener('input', e => { query = e.target.value; renderGrid(); });
pintaHorario(); setInterval(pintaHorario, 30000);
syncForm(); renderCart(); efectos();
})();
