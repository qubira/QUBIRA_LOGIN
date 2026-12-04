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
    '@keyframes qx-titila{0%,100%{opacity:1}50%{opacity:.15}}',
    '.qn-anim2 .qx-titila{animation:qx-titila 2.2s ease-in-out infinite}',
    '.brand-side{isolation:isolate}',
    '.qn-fondo{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}',
    '.qn-arbol{position:absolute;right:-16px;bottom:34px;width:clamp(170px,22vw,260px);opacity:.5;filter:drop-shadow(0 0 24px rgba(250,204,21,.12))}',
    '.qn-arbol svg{display:block;width:100%;height:auto}',
    '.qn-cielo{position:absolute;inset:0}.qn-cielo i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.6}',
    '.qn-anim2 .qn-cielo i{animation:qx-titila 3.4s ease-in-out infinite}',
    '.qn-monte{position:absolute;left:0;right:0;bottom:0;width:100%;height:70px}',
    '@media (max-width:900px){.qn-arbol{display:none}}',
    '.page-head .inner{position:relative;isolation:isolate}',
    '.qn-bosque{position:absolute;right:120px;bottom:-14px;height:calc(100% + 18px);display:flex;align-items:flex-end;gap:2px;z-index:-1;pointer-events:none}',
    '.qn-bosque .qn-mini{display:block;height:100%}.qn-bosque .qn-mini svg{display:block;height:100%;width:auto}',
    '.qn-bosque .qn-mini.p{height:68%}.qn-bosque .qn-mini.m{height:82%}',
    '.qn-regalos{display:flex;align-items:flex-end;gap:3px;margin-left:4px;margin-bottom:6px}',
    '.agenda-panel{position:relative;isolation:isolate}',
    '.qn-agenda{position:absolute;left:50%;bottom:14px;width:min(200px,70%);transform:translateX(-50%);opacity:.13;z-index:-1;pointer-events:none}',
    '.qn-agenda svg{display:block;width:100%;height:auto}',
    '@media (max-width:760px){.qn-bosque{display:none}}',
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

  /* Árbol de Navidad (SVG). p = prefijo único para los degradados */
  function arbolSvg(p) {
    var adornos = [[92,92,'r'],[129,97,'o'],[110,72,'a'],[74,150,'o'],[143,148,'r'],[108,132,'a'],[86,176,'a'],[134,178,'o'],
      [54,232,'r'],[92,214,'o'],[128,236,'a'],[166,226,'o'],[110,198,'r'],[150,206,'a'],[70,200,'o']];
    var col = { r: ['#fca5a5','#dc2626'], o: ['#fde68a','#d97706'], a: ['#bae6fd','#2563eb'] };
    var luces = [[100,58],[121,64],[84,118],[118,112],[150,125],[64,180],[100,160],[160,170],[40,250],[78,246],[118,256],[180,246],[98,236],[140,224]];
    var s = '<svg viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>' +
      '<linearGradient id="' + p + 'v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22c55e"/><stop offset=".55" stop-color="#15803d"/><stop offset="1" stop-color="#14532d"/></linearGradient>' +
      '<radialGradient id="' + p + 'g"><stop offset="0" stop-color="#fde047" stop-opacity=".75"/><stop offset="1" stop-color="#fde047" stop-opacity="0"/></radialGradient>';
    Object.keys(col).forEach(function (k) { s += '<radialGradient id="' + p + k + '" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="' + col[k][0] + '"/><stop offset="1" stop-color="' + col[k][1] + '"/></radialGradient>'; });
    s += '</defs>' +
      '<ellipse cx="110" cy="290" rx="100" ry="9" fill="#e2e8f0" opacity=".35"/>' +
      '<rect x="99" y="256" width="22" height="32" rx="3" fill="#78350f"/><rect x="99" y="256" width="8" height="32" rx="3" fill="#92400e"/>' +
      '<path d="M110 132L199 254Q155 242 110 258Q65 242 21 254Z" fill="url(#' + p + 'v)"/>' +
      '<path d="M110 80L174 170Q142 160 110 172Q78 160 46 170Z" fill="url(#' + p + 'v)"/>' +
      '<path d="M110 38L152 106Q131 100 110 108Q89 100 68 106Z" fill="url(#' + p + 'v)"/>' +
      '<g fill="none" stroke="#f8fafc" stroke-linecap="round" opacity=".55" stroke-width="3"><path d="M24 253Q66 242 110 257Q154 242 196 253"/><path d="M49 169Q78 160 110 171Q142 160 171 169"/><path d="M71 105Q89 100 110 107Q131 100 149 105"/></g>' +
      '<g fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M80 96Q112 116 141 90"/><path d="M60 154Q108 184 158 146"/><path d="M38 236Q110 268 186 226"/></g>';
    adornos.forEach(function (a) { s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="5.2" fill="url(#' + p + a[2] + ')"/><circle cx="' + (a[0] - 1.6) + '" cy="' + (a[1] - 1.8) + '" r="1.3" fill="#fff" opacity=".8"/>'; });
    luces.forEach(function (l, i) { s += '<circle class="qx-titila" cx="' + l[0] + '" cy="' + l[1] + '" r="1.9" fill="#fef9c3" style="animation-delay:' + ((i % 7) * 0.31).toFixed(2) + 's"/>'; });
    s += '<circle cx="110" cy="32" r="26" fill="url(#' + p + 'g)"/>' +
      '<path d="M110 16l4.6 9.6 10.5 1.4-7.7 7.3 1.9 10.4L110 39.6l-9.3 5.1 1.9-10.4-7.7-7.3 10.5-1.4z" fill="#facc15" stroke="#fde68a" stroke-width="1"/></svg>';
    return s;
  }

  function regalo(c1, c2, w, h) {
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="6" width="18" height="13" rx="1.5" fill="' + c1 + '"/><rect x="0" y="4" width="20" height="4" rx="1" fill="' + c1 + '" opacity=".85"/>' +
      '<rect x="8.5" y="4" width="3" height="15" fill="' + c2 + '"/><path d="M10 4C7 0 3 1 5 4M10 4c3-4 7-3 5 0" stroke="' + c2 + '" stroke-width="1.6" fill="none"/></svg>';
  }
  function decorarHub() {
    var inner = document.querySelector('.page-head .inner');
    if (inner) {
      var b = document.createElement('div');
      b.className = 'qn-bosque' + (quieto ? '' : ' qn-anim2'); b.setAttribute('aria-hidden', 'true');
      b.innerHTML = '<span class="qn-mini p">' + arbolSvg('qnb1') + '</span><span class="qn-mini">' + arbolSvg('qnb2') + '</span>' +
        '<span class="qn-regalos">' + regalo('#dc2626', '#fde68a', 22, 22) + regalo('#2563eb', '#f8fafc', 17, 17) + regalo('#16a34a', '#fca5a5', 19, 19) + '</span>' +
        '<span class="qn-mini m">' + arbolSvg('qnb3') + '</span>';
      inner.appendChild(b);
    }
    var ag = document.querySelector('.agenda-panel');
    if (ag) {
      var a = document.createElement('div');
      a.className = 'qn-agenda' + (quieto ? '' : ' qn-anim2'); a.setAttribute('aria-hidden', 'true');
      a.innerHTML = arbolSvg('qna');
      ag.appendChild(a);
    }
  }

  function fondoLogin(lado) {
    var f = document.createElement('div');
    f.className = 'qn-fondo' + (quieto ? '' : ' qn-anim2'); f.setAttribute('aria-hidden', 'true');
    var cielo = '';
    for (var i = 0; i < 26; i++) cielo += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 55).toFixed(1) + '%;animation-delay:' + (Math.random() * 3).toFixed(2) + 's;transform:scale(' + (0.6 + Math.random()).toFixed(2) + ')"></i>';
    f.innerHTML = '<div class="qn-cielo">' + cielo + '</div><div class="qn-arbol">' + arbolSvg('qnl') + '</div>' +
      '<svg class="qn-monte" viewBox="0 0 600 70" preserveAspectRatio="none"><path d="M0 40Q90 18 190 36T400 30T600 34V70H0Z" fill="#fff" opacity=".06"/><path d="M0 54Q120 36 250 50T480 46T600 50V70H0Z" fill="#fff" opacity=".08"/></svg>';
    lado.insertBefore(f, lado.firstChild);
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
    decorarHub();
    if (lado) fondoLogin(lado);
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
