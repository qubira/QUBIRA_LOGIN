/* ============================================================
   Modo navideño del acceso de QUBIRA (login.html y modulo.html)
   - Activo del 1 de diciembre al 6 de enero (hora de Lima).
     Para verlo fuera de fecha: ?navidad=1
   - Nieve suave, guirnalda de luces, gorro en el logo y saludo.
   - Botón para apagar la nieve (se recuerda en este navegador).
   - Con "reducir movimiento" del sistema no cae nieve ni parpadean las luces.
   ============================================================ */
(function () {
  'use strict';
  var forzar = /[?&]navidad=1\b/.test(location.search);
  var hoy = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Lima' }));
  var mes = hoy.getMonth(), dia = hoy.getDate();
  if (!forzar && !(mes === 11 || (mes === 0 && dia <= 6))) return;

  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CLAVE = 'qubira_nieve';
  var COLORES = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f97316', '#e879f9'];

  var css = [
    '.qn-guirnalda{position:relative;height:18px;overflow:hidden;pointer-events:none}',
    '.qn-guirnalda svg{position:absolute;left:0;top:0;width:100%;height:18px}',
    '.qn-luz{position:absolute;top:5px;width:6px;height:9px;margin-left:-3px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;box-shadow:0 0 6px currentColor}',
    '.qn-luz::before{content:"";position:absolute;left:1.5px;top:-2px;width:3px;height:3px;border-radius:1px;background:#475569}',
    '@keyframes qn-brillo{0%,100%{opacity:1;box-shadow:0 0 7px currentColor}50%{opacity:.4;box-shadow:none}}',
    '.qn-anim .qn-luz{animation:qn-brillo 1.8s ease-in-out infinite}',
    '.qn-gorro-caja{position:relative;display:inline-block;line-height:0;flex-shrink:0}',
    '.qn-gorro{position:absolute;pointer-events:none;transform:rotate(-24deg);filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}',
    '.qn-saludo{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:11px;letter-spacing:.06em;text-transform:uppercase;',
    'color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;border-radius:999px;padding:4px 10px;margin-left:8px;vertical-align:middle}',
    '.qn-saludo svg{flex-shrink:0}',
    '.qn-saludo.osc{color:#fecaca;background:rgba(239,68,68,.16);border-color:rgba(254,202,202,.35)}',
    '#qn-nieve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:250}',
    '.qn-boton{position:fixed;left:14px;bottom:14px;z-index:260;display:inline-flex;align-items:center;gap:6px;font:600 12px Inter,system-ui,sans-serif;',
    'color:#334155;background:rgba(255,255,255,.92);border:1px solid rgba(148,163,184,.5);border-radius:999px;padding:6px 12px;cursor:pointer;',
    'box-shadow:0 4px 14px rgba(15,23,42,.12);backdrop-filter:blur(6px)}',
    '.qn-boton:hover{border-color:#ef4444;color:#b91c1c}.qn-boton:focus-visible{outline:2px solid #ef4444;outline-offset:2px}',
    '.qn-boton[aria-pressed=false]{opacity:.75}',
  ].join('');

  /* ---------- Piezas ---------- */
  function guirnalda(n) {
    var paso = 1000 / n, cable = 'M0,2 ', luces = '';
    for (var i = 0; i < n; i++) {
      cable += 'Q' + (i * paso + paso / 2) + ',11 ' + ((i + 1) * paso) + ',2 ';
      var c = COLORES[i % COLORES.length];
      luces += '<i class="qn-luz" style="left:' + ((i + 0.5) / n * 100).toFixed(3) + '%;color:' + c + ';background:' + c + ';animation-delay:' + ((i % 5) * 0.35).toFixed(2) + 's"></i>';
    }
    var d = document.createElement('div');
    d.className = 'qn-guirnalda' + (quieto ? '' : ' qn-anim');
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="0 0 1000 18" preserveAspectRatio="none"><path d="' + cable + '" fill="none" stroke="#64748b" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>' + luces;
    return d;
  }

  function gorro(img, tam) {
    if (!img || img.dataset.qnGorro) return;
    img.dataset.qnGorro = '1';
    var caja = document.createElement('span');
    caja.className = 'qn-gorro-caja';
    img.parentNode.insertBefore(caja, img);
    caja.appendChild(img);
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 40 34'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'qn-gorro');
    s.setAttribute('width', tam); s.setAttribute('height', Math.round(tam * 0.85));
    s.style.left = Math.round(-tam * 0.34) + 'px'; s.style.top = Math.round(-tam * 0.5) + 'px';
    s.innerHTML = '<path d="M6 26C8 14 16 4 28 5c5 .4 8 4 7 9-2-3-5-4-8-3 1 5 1 10 0 15z" fill="#dc2626"/>' +
      '<path d="M15 9c4-3 9-4 13-3" stroke="#f87171" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<rect x="3" y="24" width="27" height="7" rx="3.5" fill="#f8fafc"/><circle cx="35" cy="15" r="4" fill="#f8fafc"/>';
    caja.appendChild(s);
  }

  function saludo(oscuro) {
    var s = document.createElement('span');
    s.className = 'qn-saludo' + (oscuro ? ' osc' : '');
    s.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 5h-2l3.5 5H14l4 6H6l4-6H7.5L11 7H9z" fill="#16a34a"/><rect x="11" y="18" width="2" height="4" fill="#92400e"/><circle cx="12" cy="2.5" r="1.6" fill="#facc15"/></svg>Felices fiestas';
    return s;
  }

  /* ---------- Nieve ---------- */
  var lienzo, ctx, copos = [], animando = false, idAnim = 0;
  function crearCopos() {
    var n = Math.round(Math.min(90, Math.max(28, innerWidth * innerHeight / 22000)));
    copos = [];
    for (var i = 0; i < n; i++) copos.push(nuevoCopo(true));
  }
  function nuevoCopo(cualquierAltura) {
    return { x: Math.random() * innerWidth, y: cualquierAltura ? Math.random() * innerHeight : -8, r: 1 + Math.random() * 2.6,
      v: 0.35 + Math.random() * 0.9, fase: Math.random() * 6.28, a: 0.45 + Math.random() * 0.45 };
  }
  function medir() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = innerWidth * dpr; lienzo.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function cuadro() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = 0; i < copos.length; i++) {
      var c = copos[i];
      c.y += c.v; c.fase += 0.012; c.x += Math.sin(c.fase) * 0.35;
      if (c.y > innerHeight + 6) copos[i] = c = nuevoCopo(false);
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, 6.283);
      ctx.fillStyle = 'rgba(241,245,249,' + c.a + ')';
      ctx.shadowColor = 'rgba(100,116,139,.7)'; ctx.shadowBlur = 3;
      ctx.fill();
    }
    idAnim = requestAnimationFrame(cuadro);
  }
  function nieve(si) {
    if (si && !animando) {
      if (!lienzo) {
        lienzo = document.createElement('canvas'); lienzo.id = 'qn-nieve'; lienzo.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lienzo); ctx = lienzo.getContext('2d');
        addEventListener('resize', function () { if (animando) { medir(); crearCopos(); } });
        document.addEventListener('visibilitychange', function () {
          if (!animando) return;
          if (document.hidden) cancelAnimationFrame(idAnim); else idAnim = requestAnimationFrame(cuadro);
        });
      }
      lienzo.hidden = false; medir(); crearCopos(); animando = true; idAnim = requestAnimationFrame(cuadro);
    } else if (!si && animando) {
      animando = false; cancelAnimationFrame(idAnim); ctx.clearRect(0, 0, innerWidth, innerHeight); lienzo.hidden = true;
    }
  }

  /* ---------- Montaje ---------- */
  function montar() {
    var st = document.createElement('style'); st.id = 'qn-estilos'; st.textContent = css; document.head.appendChild(st);

    // Hub de módulos
    var acento = document.querySelector('.header-accent');
    if (acento) acento.parentNode.insertBefore(guirnalda(36), acento.nextSibling);
    gorro(document.querySelector('header .brand img'), 30);
    var tag = document.querySelector('.page-head .tag');
    if (tag) tag.parentNode.insertBefore(saludo(false), tag.nextSibling);

    // Login
    var lado = document.querySelector('.brand-side');
    if (lado) { var g = guirnalda(22); g.style.cssText = 'position:absolute;left:0;right:0;top:0;z-index:1'; lado.insertBefore(g, lado.firstChild); }
    gorro(document.querySelector('.brand-side .brand-logo'), 44);
    gorro(document.querySelector('.form-mobile-logo'), 30);
    var ceja = document.querySelector('.hero .eyebrow');
    if (ceja) ceja.parentNode.insertBefore(saludo(true), ceja.nextSibling);

    if (quieto) return; // sin nieve ni botón
    var encendida = localStorage.getItem(CLAVE) !== '0';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'qn-boton';
    var pintar = function () {
      b.setAttribute('aria-pressed', String(encendida));
      b.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4 7l16 10M20 7L4 17M9 4l3 2 3-2M9 20l3-2 3 2"/></svg>' + (encendida ? 'Nieve: sí' : 'Nieve: no');
      b.title = encendida ? 'Apagar la nieve' : 'Encender la nieve';
    };
    b.addEventListener('click', function () { encendida = !encendida; localStorage.setItem(CLAVE, encendida ? '1' : '0'); pintar(); nieve(encendida); });
    pintar(); document.body.appendChild(b);
    nieve(encendida);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
