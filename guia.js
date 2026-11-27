/* Modo explicación — F-C Web Studio
   Recorrido guiado paso a paso + carteles «?» que se tocan para ver qué hace cada parte y por qué conviene.
   Uso en cada página:
     <div class="fc-bar"><a class="fc-back" href="../">← Todas las demos</a><button class="fc-help" id="fcHelp" type="button">…</button></div>
     <script src="../guia.js"></script>
     <script>Guia.init({ app:'carta', getScreen:()=>'carta', screens:{ carta:{ nombre:'…', pasos:[{sel:'#id', t:'Título', txt:'Qué hace', porque:'Por qué sirve'}] } } })</script>
   Un paso sin «sel» se muestra como cartel general (sin resaltar nada). */
(function () {
  'use strict';

  const CSS = `
.fc-bar{background:#111;color:#fff;font:600 .95rem system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.fc-bar-in{max-width:1080px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.4rem .75rem}
.fc-back{color:#fff;text-decoration:none;display:inline-flex;align-items:center;min-height:44px;padding:0 .2rem;white-space:nowrap}
.fc-back:hover{text-decoration:underline}
.fc-help{display:inline-flex;align-items:center;gap:.5rem;min-height:48px;padding:.45rem 1.1rem .45rem .5rem;border-radius:999px;border:2px solid #f0b44c;background:#f0b44c;color:#1f1a12;font:800 1rem system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;cursor:pointer;white-space:nowrap;box-shadow:0 2px 10px rgb(240 180 76 / .35)}
.fc-help:hover{background:#ffc766;border-color:#ffc766}
.fc-help .fc-q{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#1f1a12;color:#f0b44c;font-weight:900;font-size:1.05rem;flex:0 0 auto}
.fc-help[aria-pressed=true]{background:#fff;border-color:#fff;color:#111;box-shadow:none}
.fc-help[aria-pressed=true] .fc-q{background:#111;color:#fff}
.fc-help:focus-visible,.fc-mark:focus-visible,.fc-card button:focus-visible,.fc-dock button:focus-visible,.fc-back:focus-visible{outline:3px solid #4da3ff;outline-offset:2px}
.fc-block{position:fixed;inset:0;z-index:9990;background:transparent}
.fc-block.dim{background:rgb(10 14 12 / .6)}
.fc-spot{position:fixed;z-index:9991;border-radius:12px;border:3px solid #f0b44c;box-shadow:0 0 0 200vmax rgb(10 14 12 / .6);pointer-events:none}
.fc-card{position:fixed;z-index:9993;background:#fff;color:#1d221f;border-radius:16px;box-shadow:0 18px 50px rgb(0 0 0 / .35);padding:.9rem 1.1rem 0;width:min(400px,calc(100vw - 16px));max-height:min(70vh,560px);overflow:auto;font:400 1rem/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:left}
.fc-card.sheet{left:8px;right:8px;bottom:8px;width:auto;max-height:52vh;border-radius:16px}
.fc-h{display:flex;align-items:center;gap:.5rem;margin:0 0 .2rem}
.fc-k{flex:1;min-width:0;font-size:.8rem;font-weight:700;color:#7a6a45;text-transform:uppercase;letter-spacing:.04em;margin:0}
.fc-card h3{margin:0 0 .4rem;font-size:1.15rem;line-height:1.25;color:#111}
.fc-card p{margin:0 0 .6rem}
.fc-why{background:#fbf3e1;border-left:4px solid #f0b44c;border-radius:8px;padding:.55rem .7rem;font-size:.95rem}
.fc-why strong{display:block;font-size:.82rem;text-transform:uppercase;letter-spacing:.04em;color:#7a5410}
.fc-dots{display:flex;gap:4px;flex-wrap:wrap;margin:.2rem 0 .7rem}
.fc-dots i{width:8px;height:8px;border-radius:50%;background:#e2ddd3}
.fc-dots i.on{background:#c26a2d}
.fc-f{position:sticky;bottom:0;background:#fff;display:flex;gap:.5rem;align-items:center;padding:.6rem 0 .9rem;margin-top:.2rem}
.fc-f button{flex:1}
.fc-f .sp{flex:1}
body.fc-on.fc-tour{padding-bottom:62vh}
#fcGuia [hidden]{display:none!important}
.fc-card button,.fc-dock button{min-height:44px;padding:.4rem .9rem;border-radius:999px;border:1px solid #d6cfc2;background:#fff;color:#1d221f;font:700 .95rem system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;cursor:pointer}
.fc-card button.pri,.fc-dock button.pri{background:#1f2d27;border-color:#1f2d27;color:#fff}
.fc-card button.link{flex:0 0 auto;min-height:40px;border-color:transparent;background:transparent;color:#4f5752;text-decoration:underline;padding:.2rem .3rem;font-size:.9rem}
.fc-mark{position:fixed;z-index:9000;width:34px;height:34px;border-radius:50%;border:2px solid #fff;background:#c26a2d;color:#fff;font:900 1.05rem/1 system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;box-shadow:0 3px 10px rgb(0 0 0 / .3);padding:0}
.fc-mark::before{content:"";position:absolute;inset:-6px;border-radius:50%}
.fc-mark:hover{background:#9e521f}
.fc-dock{position:fixed;z-index:9500;left:50%;transform:translateX(-50%);bottom:12px;display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;justify-content:center;background:#111;color:#fff;border-radius:18px;padding:.45rem .5rem .45rem .9rem;box-shadow:0 10px 30px rgb(0 0 0 / .3);font:600 .92rem system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;width:max-content;max-width:calc(100vw - 16px)}
.fc-dock span{min-width:0}
.fc-dock button{min-height:40px;padding:.3rem .8rem}
.fc-dock button.ghost{background:transparent;color:#fff;border-color:#555}
body.fc-on{padding-bottom:4.5rem}
@media (prefers-reduced-motion:no-preference){.fc-mark{animation:fcPop .35s ease-out}.fc-help,.fc-mark{transition:background-color .15s}}
@keyframes fcPop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
@media (max-width:420px){.fc-help{font-size:.95rem;padding-right:.9rem}.fc-bar-in{padding-inline:.5rem}}
@media print{.fc-bar,.fc-mark,.fc-dock,.fc-card,.fc-spot,.fc-block{display:none!important}}
`;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = () => window.innerWidth < 640;

  let cfg = null;
  let on = false;
  let screen = '';
  let ui = {};
  let tour = null;     // {pasos, i, single}
  let marks = [];      // [{paso, el}]
  let raf = 0;
  let mo = null;
  let moTimer = 0;
  let seen = {};

  function storeKey() { return 'fc-guia-vistos-' + (cfg.app || 'app'); }
  function loadSeen() { try { return JSON.parse(sessionStorage.getItem(storeKey()) || '{}') || {}; } catch (e) { return {}; } }
  function saveSeen() { try { sessionStorage.setItem(storeKey(), JSON.stringify(seen)); } catch (e) { /* sin almacenamiento */ } }

  function visible(el) {
    if (!el || !el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none';
  }
  function find(sel) {
    if (!sel) return null;
    let all;
    try { all = document.querySelectorAll(sel); } catch (e) { return null; } // navegador viejo sin :has()
    for (const el of all) if (visible(el)) return el;
    return null;
  }
  function curScreen() { try { return cfg.getScreen() || 'main'; } catch (e) { return 'main'; } }
  function screenData(k) { return (cfg.screens && cfg.screens[k]) || { nombre: '', pasos: [] }; }

  /* ---------- Botón grande y dock ---------- */
  function setBtn() {
    const b = ui.btn;
    if (!b) return;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = '<span class="fc-q" aria-hidden="true">' + (on ? '✕' : '?') + '</span><span>' + (on ? 'Salir de la explicación' : 'Modo explicación') + '</span>';
  }
  function renderDock() {
    if (!on || tour) { ui.dock.hidden = true; return; }
    const d = screenData(screen);
    const n = d.pasos.filter((p) => p.sel).length;
    ui.dock.hidden = false;
    ui.dock.innerHTML = '<span>' + (n ? 'Tocá los <b aria-hidden="true" style="display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#c26a2d">?</b><span class="sr" style="position:absolute;left:-9999px">signos de pregunta</span> para ver qué hace cada cosa' : 'Modo explicación activo') + '</span>'
      + (d.pasos.length ? '<button type="button" class="pri" data-fc="tour">▶ Ver recorrido</button>' : '')
      + '<button type="button" class="ghost" data-fc="off">Salir</button>';
  }

  /* ---------- Carteles «?» ---------- */
  function clearMarks() { marks.forEach((m) => m.btn.remove()); marks = []; }
  function buildMarks() {
    clearMarks();
    if (!on) return;
    const d = screenData(screen);
    d.pasos.forEach((p, idx) => {
      if (!p.sel) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fc-mark';
      btn.textContent = '?';
      btn.setAttribute('aria-label', 'Explicación: ' + p.t);
      btn.addEventListener('click', (e) => { e.stopPropagation(); openSingle(idx); });
      ui.layer.appendChild(btn);
      marks.push({ paso: p, btn });
    });
    layout();
  }
  function layoutMarks() {
    const W = document.documentElement.clientWidth;
    const H = window.innerHeight;
    const used = [];
    marks.forEach((m) => {
      const el = find(m.paso.sel);
      if (!el || tour) { m.btn.hidden = true; return; }
      const r = el.getBoundingClientRect();
      let left = Math.min(r.right - 22, W - 40);
      left = Math.max(left, 4);
      if (r.bottom < 0 || r.top > H - 20) { m.btn.hidden = true; return; }
      let top = r.top - 12;
      if (r.top < -1) { m.btn.hidden = true; return; }   // el elemento ya se fue para arriba
      if (top < 2) top = r.top + 2;                      // barras fijas arriba de todo
      // si dos carteles caen en el mismo lugar, corro uno
      for (const u of used) { if (Math.abs(u.top - top) < 30 && Math.abs(u.left - left) < 30) left = Math.max(4, left - 40); }
      used.push({ top, left });
      m.btn.hidden = false;
      m.btn.style.top = top + 'px';
      m.btn.style.left = left + 'px';
    });
  }

  /* ---------- Recorrido y cartel suelto ---------- */
  function startTour(force) {
    const d = screenData(screen);
    const pasos = d.pasos.filter((p) => !p.sel || find(p.sel));
    if (!pasos.length) return;
    seen[screen] = 1; saveSeen();
    tour = { pasos, i: 0, single: false, nombre: d.nombre };
    ui.block.hidden = false;
    renderDock();
    showStep(true);
  }
  function openSingle(idx) {
    const d = screenData(screen);
    tour = { pasos: [d.pasos[idx]], i: 0, single: true, nombre: d.nombre };
    ui.block.hidden = false;
    renderDock();
    showStep(true);
  }
  function endTour() {
    if (!tour) return;
    const wasSingle = tour.single;
    tour = null;
    ui.block.hidden = true;
    ui.block.classList.remove('dim');
    ui.spot.hidden = true;
    ui.card.hidden = true;
    document.body.classList.remove('fc-tour');
    renderDock();
    layout();
    if (on) {
      const first = !wasSingle && marks.find((m) => !m.btn.hidden);
      (first ? first.btn : ui.btn).focus({ preventScroll: true });
    }
  }
  function scrollToEl(el) {
    const r = el.getBoundingClientRect();
    const H = window.innerHeight;
    const topOff = cfg.topOffset || 80;
    const roomBottom = narrow() ? H * 0.48 : H - 24;
    if (r.top >= topOff && r.bottom <= roomBottom) return;
    const y = window.scrollY + r.top - topOff;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce() ? 'auto' : 'smooth' });
  }
  function showStep(focus) {
    const p = tour.pasos[tour.i];
    const el = p.sel ? find(p.sel) : null;
    const n = tour.pasos.length;
    let k;
    if (tour.single) k = tour.nombre || 'Explicación';
    else k = 'Paso ' + (tour.i + 1) + ' de ' + n + (tour.nombre ? ' · ' + tour.nombre : '');
    let html = '<div class="fc-h"><p class="fc-k">' + esc(k) + '</p>'
      + (tour.single ? '' : '<button type="button" class="link" data-fc="skip">' + (tour.i === n - 1 ? 'Cerrar' : 'Saltar') + '</button>')
      + '</div><h3 id="fcCardT">' + esc(p.t) + '</h3>';
    if (!tour.single && n > 1) html += '<div class="fc-dots" aria-hidden="true">' + tour.pasos.map((_, j) => '<i class="' + (j === tour.i ? 'on' : '') + '"></i>').join('') + '</div>';
    html += '<p>' + esc(p.txt) + '</p>';
    if (p.porque) html += '<p class="fc-why"><strong>¿Por qué sirve?</strong>' + esc(p.porque) + '</p>';
    html += '<div class="fc-f">';
    if (tour.single) {
      html += '<button type="button" class="pri" data-fc="close">Entendido</button>';
    } else {
      html += tour.i > 0 ? '<button type="button" data-fc="prev">← Anterior</button>' : '';
      html += '<button type="button" class="pri" data-fc="next">' + (tour.i === n - 1 ? 'Listo, usar los ?' : 'Siguiente →') + '</button>';
    }
    html += '</div>';
    ui.card.innerHTML = html;
    ui.card.hidden = false;
    document.body.classList.toggle('fc-tour', narrow());
    ui.card.scrollTop = 0;
    if (el) {
      ui.block.classList.remove('dim');
      ui.spot.hidden = false;
      scrollToEl(el);
    } else {
      ui.spot.hidden = true;
      ui.block.classList.add('dim');
    }
    layout();
    if (focus) {
      const b = ui.card.querySelector('.pri');
      if (b) b.focus({ preventScroll: true });
    }
  }
  function placeCard(el) {
    const c = ui.card;
    const W = document.documentElement.clientWidth;
    const H = window.innerHeight;
    if (narrow()) {
      c.classList.add('sheet');
      c.style.top = c.style.left = '';
      return;
    }
    c.classList.remove('sheet');
    const cw = c.offsetWidth;
    const ch = c.offsetHeight;
    if (!el) {
      c.style.left = Math.max(8, (W - cw) / 2) + 'px';
      c.style.top = Math.max(8, (H - ch) / 2) + 'px';
      return;
    }
    const r = el.getBoundingClientRect();
    let top;
    if (r.bottom + 14 + ch <= H - 8) top = r.bottom + 14;
    else if (r.top - 14 - ch >= 8) top = r.top - 14 - ch;
    else if (r.right + 14 + cw <= W - 8) { c.style.left = (r.right + 14) + 'px'; c.style.top = Math.max(8, Math.min(H - ch - 8, r.top)) + 'px'; return; }
    else top = H - ch - 8;
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(8, Math.min(left, W - cw - 8));
    c.style.left = left + 'px';
    c.style.top = top + 'px';
  }
  function layoutTour() {
    if (!tour) return;
    const p = tour.pasos[tour.i];
    const el = p.sel ? find(p.sel) : null;
    if (el) {
      const r = el.getBoundingClientRect();
      const pad = 6;
      const s = ui.spot.style;
      s.top = (r.top - pad) + 'px'; s.left = (r.left - pad) + 'px';
      s.width = (r.width + pad * 2) + 'px'; s.height = (r.height + pad * 2) + 'px';
    }
    placeCard(el);
  }
  function layoutDock() {
    if (ui.dock.hidden) return;
    let off = 12;
    if (cfg.avoidBottom) {
      const a = find(cfg.avoidBottom);
      if (a) off = Math.max(12, window.innerHeight - a.getBoundingClientRect().top + 8);
    }
    ui.dock.style.bottom = off + 'px';
  }
  function layout() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { layoutTour(); layoutMarks(); layoutDock(); });
  }

  /* ---------- Activar / desactivar ---------- */
  function setOn(v) {
    on = v;
    document.body.classList.toggle('fc-on', on);
    setBtn();
    if (on) {
      screen = curScreen();
      buildMarks();
      renderDock();
      if (!seen[screen]) startTour(); else layout();
    } else {
      if (tour) endTour();
      clearMarks();
      renderDock();
      ui.btn.focus({ preventScroll: true });
    }
  }
  function checkScreen() {
    if (!on) return;
    const s = curScreen();
    if (s === screen) { layout(); return; }
    if (tour) endTour();
    screen = s;
    buildMarks();
    renderDock();
    if (!seen[screen] && screenData(screen).pasos.length) setTimeout(() => { if (on && !tour && curScreen() === screen) startTour(); }, 250);
  }

  function onAction(a) {
    if (a === 'next') { if (tour.i < tour.pasos.length - 1) { tour.i++; showStep(true); } else endTour(); }
    else if (a === 'prev') { if (tour.i > 0) { tour.i--; showStep(true); } }
    else if (a === 'skip' || a === 'close') endTour();
    else if (a === 'tour') startTour(true);
    else if (a === 'off') setOn(false);
  }

  function init(options) {
    cfg = options || {};
    seen = loadSeen();
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    ui.btn = document.getElementById('fcHelp');
    ui.layer = document.createElement('div');
    ui.layer.id = 'fcGuia';
    ui.layer.innerHTML = '<div class="fc-block" hidden></div><div class="fc-spot" hidden></div>'
      + '<div class="fc-card" role="dialog" aria-modal="true" aria-labelledby="fcCardT" hidden></div>'
      + '<div class="fc-dock" role="region" aria-label="Modo explicación" hidden></div>';
    document.body.appendChild(ui.layer);
    ui.block = ui.layer.querySelector('.fc-block');
    ui.spot = ui.layer.querySelector('.fc-spot');
    ui.card = ui.layer.querySelector('.fc-card');
    ui.dock = ui.layer.querySelector('.fc-dock');
    if (!ui.btn) return;
    setBtn();

    ui.btn.addEventListener('click', () => setOn(!on));
    ui.layer.addEventListener('click', (e) => {
      const b = e.target.closest('[data-fc]');
      if (b) onAction(b.getAttribute('data-fc'));
    });
    document.addEventListener('keydown', (e) => {
      if (!tour) return;
      if (e.key === 'Escape') { e.preventDefault(); endTour(); }
      else if (e.key === 'ArrowRight' && !tour.single) { e.preventDefault(); onAction('next'); }
      else if (e.key === 'ArrowLeft' && !tour.single) { e.preventDefault(); onAction('prev'); }
      else if (e.key === 'Tab') { // el foco queda dentro del cartel
        const f = [...ui.card.querySelectorAll('button')];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.addEventListener('scroll', () => { if (on) layout(); }, { passive: true });
    window.addEventListener('resize', () => { if (on) layout(); });
    window.addEventListener('hashchange', () => setTimeout(checkScreen, 60));
    document.addEventListener('click', (e) => {
      if (!on || (e.target.closest && e.target.closest('#fcGuia'))) return;
      setTimeout(checkScreen, 60);
    }, true);
    document.addEventListener('change', () => { if (on) setTimeout(checkScreen, 60); }, true);
    mo = new MutationObserver((recs) => {
      if (!on) return;
      if (recs.every((r) => ui.layer.contains(r.target))) return;
      clearTimeout(moTimer);
      moTimer = setTimeout(() => { if (curScreen() !== screen) checkScreen(); else layout(); }, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'aria-selected'] });
  }

  window.Guia = { init, abrir: () => setOn(true), cerrar: () => setOn(false) };
})();
