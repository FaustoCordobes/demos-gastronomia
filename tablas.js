/* Tablas que se leen bien en el celular — F-C Web Studio
   En pantallas angostas cada fila se muestra como una tarjeta: el primer dato como título
   y el resto con su nombre (tomado del encabezado de la tabla) a la izquierda.
   No hace falta tocar cómo se arma cada tabla: se aplica sola a todas, también a las que se redibujan. */
(function () {
  'use strict';
  const CSS = `
@media (max-width:640px){
  .rt-wrap{overflow:visible!important;border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important}
  table.rt,table.rt tbody,table.rt tr,table.rt td{display:block;width:100%}
  table.rt{border:0;font-size:1rem}
  table.rt thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  table.rt tr{background:#fff;border:1px solid var(--line,#e2ddd3);border-radius:14px;padding:.35rem .85rem .55rem;margin:0 0 .65rem;box-shadow:0 1px 3px rgb(0 0 0 / .04)}
  table.rt td{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.45rem 0;border:0;border-bottom:1px dashed var(--line,#e2ddd3);text-align:right!important;min-width:0;overflow-wrap:anywhere;position:static}
  table.rt td::before{content:attr(data-label);flex:0 0 auto;max-width:48%;text-align:left;font-weight:600;font-size:.88rem;color:var(--ink-2,#5c5c5c);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
  table.rt td > *{min-width:0}
  table.rt td.rt-head{display:block;text-align:left!important;font-size:1.05rem;padding:.55rem 0 .5rem;border-bottom:1px solid var(--line,#e2ddd3)}
  table.rt td.rt-head::before,table.rt td.rt-nolabel::before{content:none}
  table.rt td.rt-nolabel{display:block;text-align:left!important}
  table.rt td.rt-act{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:.4rem;border-bottom:0;padding-top:.6rem}
  table.rt td.rt-act::before{content:none}
  table.rt td.rt-act .btn,table.rt td.rt-act button{flex:1 1 auto}
  table.rt tr > td:last-child{border-bottom:0}
  table.rt td input:not([type=checkbox]):not([type=radio]),table.rt td select{max-width:58%;width:auto;flex:0 1 58%;text-align:left}
  table.rt td .muted{display:block}
  table.rt td .bar{flex:0 1 55%;width:55%}
  table.rt td input[type=checkbox],table.rt td input[type=radio]{width:24px;height:24px;min-height:0;flex:0 0 auto;margin:0}
}`;
  function label(table) {
    const ths = table.querySelectorAll('thead th');
    if (!ths.length) return;
    const names = [];
    ths.forEach((th) => { const n = th.colSpan || 1; const t = th.textContent.trim(); for (let k = 0; k < n; k++) names.push(t); });
    table.classList.add('rt');
    const wrap = table.parentElement;
    if (wrap && wrap.tagName !== 'BODY' && getComputedStyle(wrap).overflowX !== 'visible') wrap.classList.add('rt-wrap');
    table.querySelectorAll('tbody tr').forEach((tr) => {
      let col = 0;
      [...tr.children].forEach((td, i) => {
        if (td.tagName !== 'TD' && td.tagName !== 'TH') return;
        const span = td.colSpan || 1;
        const name = span > 1 ? '' : (names[col] || '');
        col += span;
        td.setAttribute('data-label', name);
        td.classList.toggle('rt-head', i === 0 && span === 1);
        const onlyButtons = !name && td.querySelector('button,a.btn');
        td.classList.toggle('rt-act', !!onlyButtons);
        td.classList.toggle('rt-nolabel', !name && !onlyButtons && i !== 0);
      });
    });
  }
  function run() { document.querySelectorAll('table').forEach(label); }
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  let t = 0;
  const go = () => { cancelAnimationFrame(t); t = requestAnimationFrame(run); };
  new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
