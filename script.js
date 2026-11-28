// ===== Flor cosmos (con tallo) generada en SVG =====
(function () {
  let g = '<path d="M0 8C-4 90 40 150 18 300" fill="none" stroke="#3b3a3f" stroke-width="3.5" stroke-linecap="round" opacity=".85" transform="translate(90 90)"/>';
  g += '<g transform="translate(90 90)">';
  const petalo = 'M0 0C-24-18-34-58-16-84L-6-76L0-84L6-76L16-84C34-58 24-18 0 0Z';
  for (let i = 0; i < 8; i++) {
    g += `<path d="${petalo}" fill="url(#g-petalo)" stroke="rgba(120,90,185,.35)" stroke-width=".7" transform="rotate(${i * 45 + 8})"/>`;
    g += `<path d="M0-8L0-62" stroke="rgba(120,90,185,.28)" stroke-width=".6" transform="rotate(${i * 45 + 8})"/>`;
  }
  g += '<circle r="15" fill="#8b6cc4"/><circle r="9" fill="#6f4fae"/>';
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * Math.PI / 180;
    g += `<circle cx="${(Math.cos(a) * 12).toFixed(1)}" cy="${(Math.sin(a) * 12).toFixed(1)}" r="1.6" fill="#e9c27a"/>`;
  }
  g += '</g>';
  document.getElementById('defs').insertAdjacentHTML('beforeend',
    `<symbol id="cosmos" viewBox="0 0 180 400" overflow="visible">${g}</symbol>`);
})();

// ===== Parámetros de la URL: ?nombre=Maria&cantidad=3 =====
// También admite: ?i=Maria&p=3 y ?personas=3
const params = new URLSearchParams(window.location.search);
const invitado = (params.get('nombre') || params.get('invitado') || params.get('i') || '').trim().slice(0, 60);
const pRaw = params.get('cantidad') || params.get('personas') || params.get('p');
const cantidad = /^\d{1,2}$/.test((pRaw || '').trim()) ? Number(pRaw) : 0;

if (cantidad >= 1 && cantidad <= 99) {
  document.getElementById('cantidad').textContent = cantidad;
  document.getElementById('etiqueta').textContent = cantidad === 1 ? 'persona' : 'personas';
  if (invitado) {
    const invitadoEl = document.getElementById('invitado');
    invitadoEl.textContent = `Invitación para ${invitado}`;
  }
  document.getElementById('seccion-personas').hidden = false;
}

// WhatsApp con mensaje armado
let msg = 'Hola Lilian, confirmo mi asistencia a tu graduación el 18 de diciembre';
if (cantidad >= 1 && cantidad <= 99) msg += ` (${cantidad} ${cantidad === 1 ? 'persona' : 'personas'})`;
msg += invitado ? `. Soy ${invitado}.` : '.';
document.getElementById('confirmacion').href = `https://wa.me/595991587894?text=${encodeURIComponent(msg)}`;

// ===== Foto opcional (foto.jpg junto al index) =====
const foto = document.getElementById('foto');
if (window.location.protocol !== 'file:') {
  fetch('foto.jpg', { method: 'HEAD' }).then(r => {
    if (r.ok) { foto.src = 'foto.jpg'; foto.hidden = false; }
  }).catch(() => {});
}

// ===== Pétalos cayendo =====
const petalos = document.createDocumentFragment();
for (let i = 0; i < 18; i++) {
  const p = document.createElement('i');
  p.className = 'petalo';
  p.setAttribute('aria-hidden', 'true');
  p.style.left = `${Math.random() * 100}%`;
  p.style.setProperty('--s', `${6 + Math.random() * 12}px`);
  p.style.setProperty('--deriva', `${-60 + Math.random() * 120}px`);
  p.style.animationDuration = `${14 + Math.random() * 9}s`;
  p.style.animationDelay = `${-Math.random() * 20}s`;
  if (Math.random() < 0.45) {
    p.classList.add('petalo--gira');
    p.style.setProperty('--giro-duracion', `${9 + Math.random() * 8}s`);
    p.style.setProperty('--rotacion', `${Math.random() < 0.5 ? -1 : 1}turn`);
  }
  petalos.append(p);
}
document.body.append(petalos);

// ===== Abrir el sobre =====
const sobre = document.getElementById('sobre');
const inv = document.getElementById('inv');
function abrir() {
  sobre.classList.add('abierto');
  inv.classList.add('visible');
  setTimeout(() => sobre.remove(), 1000);
}
sobre.addEventListener('click', abrir);
sobre.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') abrir(); });

// ===== Cuenta regresiva =====
const destino = new Date(document.getElementById('cuenta').dataset.fecha.replace(' ', 'T'));
const el = id => document.getElementById(id);
function actualizar() {
  const diff = Math.max(0, destino - new Date());
  el('d').textContent = Math.floor(diff / 864e5);
  el('h').textContent = String(Math.floor(diff / 36e5) % 24).padStart(2, '0');
  el('m').textContent = String(Math.floor(diff / 6e4) % 60).padStart(2, '0');
  el('s').textContent = String(Math.floor(diff / 1e3) % 60).padStart(2, '0');
}
actualizar();
setInterval(actualizar, 1000);

// ===== Aparecer al bajar =====
const obs = new IntersectionObserver(items => {
  items.forEach(i => { if (i.isIntersecting) { i.target.classList.add('on'); obs.unobserve(i.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.ver').forEach(s => obs.observe(s));
