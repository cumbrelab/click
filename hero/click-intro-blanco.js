/* Click · intro animada (versión fondo blanco).
   Las letras CLICK aparecen rellenas con el video de dron, la cámara entra por la "I"
   y queda el video a pantalla completa con el mensaje. Al hacer clic, desplazar o a los
   pocos segundos, la intro se desliza hacia arriba y deja ver la web.
   Se muestra una vez por visita (sessionStorage). Archivos en /hero/. */
(function () {
  var BASE = window.CLICK_INTRO_BASE || '/hero/';
  try { if (sessionStorage.getItem('clickIntroVisto')) return; } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAVY = '#0B1638', RED = '#E1251B', BG = '#FFFFFF', INK = '#0E1F4D';

  var root = document.createElement('div');
  root.id = 'click-intro';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Bienvenida a Click Centro de Negocios');
  root.innerHTML =
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&display=swap">' +
    '<style>' +
    '#click-intro{position:fixed;inset:0;z-index:2147483000;background:' + BG + ';color:#fff;overflow:hidden;font-family:Montserrat,system-ui,sans-serif;transition:transform .9s cubic-bezier(.7,0,.2,1),opacity .9s}' +
    '#click-intro.ci-out{transform:translateY(-100%)}' +
    '#click-intro video,#click-intro canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}' +
    '#click-intro canvas{transition:opacity .6s}#click-intro video{opacity:0;transition:opacity .4s}#click-intro.ci-done video{opacity:1}' +
    '#click-intro .ci-shade{position:absolute;inset:0;opacity:0;transition:opacity .8s;background:linear-gradient(180deg,rgba(11,22,56,.5) 0%,rgba(11,22,56,0) 35%,rgba(11,22,56,.15) 55%,rgba(11,22,56,.85) 100%)}' +
    '#click-intro .ci-top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;padding:22px max(24px,4vw);opacity:0;transition:.7s .2s}' +
    '#click-intro .ci-brand{font:900 24px Montserrat,sans-serif;letter-spacing:-.02em;display:flex;align-items:center;gap:10px;line-height:1}#click-intro .ci-brand small{display:block;font:700 9px Montserrat,sans-serif;letter-spacing:.24em;color:#BFD0FF;margin-top:3px}' +
    '#click-intro .ci-content{position:absolute;left:max(24px,6vw);right:max(24px,6vw);bottom:max(56px,10vh);max-width:860px}' +
    '#click-intro .ci-content>*{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}' +
    '#click-intro .ci-k{font:800 13px Montserrat,sans-serif;letter-spacing:.28em;color:#FF6B61}' +
    '#click-intro h2{font:900 clamp(40px,7vw,92px)/.95 Montserrat,sans-serif;letter-spacing:-.035em;margin:14px 0 16px;color:#fff}' +
    '#click-intro h2 span{color:transparent;-webkit-text-stroke:2px #fff}' +
    '#click-intro p{font:600 clamp(15px,1.6vw,19px)/1.5 system-ui,sans-serif;color:#DCE4F6;max-width:560px;margin:0 0 26px}' +
    '#click-intro .ci-b{display:flex;gap:12px;flex-wrap:wrap}' +
    '#click-intro button,#click-intro a.ci-btn{display:inline-flex;align-items:center;gap:10px;font:800 15px Montserrat,sans-serif;text-decoration:none;border-radius:100px;padding:15px 24px;color:#fff;border:0;cursor:pointer;min-height:48px}' +
    '#click-intro .ci-red{background:' + RED + '}#click-intro .ci-gl{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35)!important;backdrop-filter:blur(12px)}' +
    '#click-intro .ci-skip{position:absolute;right:max(20px,4vw);top:22px;background:rgba(14,31,77,.06)!important;color:' + INK + '!important;border:1px solid rgba(14,31,77,.18)!important;transition:all .5s;padding:10px 16px!important;min-height:0!important;font-size:13px!important;z-index:3}' +
    '#click-intro .ci-down{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);font:700 12px Montserrat,sans-serif;letter-spacing:.2em;opacity:0;transition:.6s 1s;color:#DCE4F6}' +
    '#click-intro.ci-done .ci-shade{opacity:1}#click-intro.ci-done .ci-skip{background:rgba(255,255,255,.14)!important;color:#fff!important;border-color:rgba(255,255,255,.35)!important}#click-intro.ci-done .ci-top,#click-intro.ci-done .ci-down{opacity:1}#click-intro.ci-done .ci-content>*{opacity:1;transform:none}' +
    '#click-intro.ci-done .ci-content>*:nth-child(2){transition-delay:.12s}#click-intro.ci-done .ci-content>*:nth-child(3){transition-delay:.24s}#click-intro.ci-done .ci-content>*:nth-child(4){transition-delay:.36s}' +
    '#click-intro button:focus-visible,#click-intro a:focus-visible{outline:3px solid #fff;outline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){#click-intro,#click-intro *{transition:none!important}}' +
    '</style>' +
    '<video muted playsinline autoplay loop preload="auto" poster="' + BASE + 'click-hero-poster.jpg"></video>' +
    '<div class="ci-shade"></div><canvas></canvas>' +
    '<div class="ci-top"><div class="ci-brand"><svg width="28" height="32" viewBox="0 0 100 110" aria-hidden="true"><path d="M50 107 C42 92 13 74 13 50 A37 37 0 0 1 87 50 C87 74 58 92 50 107Z" fill="#fff"/><path d="M29 58 L50 38 L71 58 V75 H29Z" fill="#0E1F4D"/><rect x="44" y="61" width="12" height="14" fill="' + RED + '"/></svg><div>CLICK<small>CENTRO DE NEGOCIOS</small></div></div></div>' +
    '<button class="ci-skip ci-gl" type="button">Saltar intro</button>' +
    '<div class="ci-content"><div class="ci-k">IMBABURA · PICHINCHA</div>' +
    '<h2>Encuentra tu<br><span>lugar</span> aquí.</h2>' +
    '<p>Casas, terrenos y departamentos con un solo asesor: precio, papeles, crédito y cierre.</p>' +
    '<div class="ci-b"><button class="ci-red ci-go" type="button">Ver propiedades</button><a class="ci-btn ci-gl" href="https://wa.me/593998477499" target="_blank" rel="noopener">Escríbenos</a></div></div>' +
    '<div class="ci-down">DESLIZA ↓</div>';

  var video = root.querySelector('video'), canvas = root.querySelector('canvas');
  video.muted = true;
  video.src = BASE + (window.innerWidth < 800 ? 'click-hero-720.mp4' : 'click-hero-1080.mp4');
  var ctx = canvas.getContext('2d');
  var mask = document.createElement('canvas'), mctx = mask.getContext('2d');
  var tmp = document.createElement('canvas'), tctx = tmp.getContext('2d');
  var W = 0, H = 0, DPR = 1, t0 = null, started = false, closed = false, armed = false;

  function mount() {
    var host = document.body || document.documentElement;
    if (root.parentNode !== host) { host.appendChild(root); video.play().catch(function () {}); }
  }
  mount();
  // La web se arma después de cargar (reemplaza el documento): volvemos a colocar la intro encima.
  var watch = setInterval(function () {
    if (closed) { clearInterval(watch); return; }
    if (!document.getElementById('__bundler_loading') && document.body && root.parentNode !== document.body) mount();
  }, 120);
  setTimeout(function () { clearInterval(watch); }, 20000);

  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    [canvas, mask, tmp].forEach(function (c) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); });
  }
  window.addEventListener('resize', size); size();

  function ease(x) { return x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(2, -10 * x); }
  function inout(x) { x = Math.max(0, Math.min(1, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function cover(c, w, h) {
    var vw = video.videoWidth || 16, vh = video.videoHeight || 9, s = Math.max(w / vw, h / vh);
    try { c.drawImage(video, (w - vw * s) / 2, (h - vh * s) / 2, vw * s, vh * s); } catch (e) {}
  }
  var LET = ['C', 'L', 'I', 'C', 'K'];
  function frame(now) {
    if (closed) return;
    if (t0 === null) t0 = now;
    var t = (now - t0) / 1000, w = W * DPR, h = H * DPR;
    var fs = Math.min(w * (W < 700 ? 0.3 : 0.27), h * 0.42);
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, w, h);
    mctx.font = '900 ' + fs + 'px Montserrat, system-ui, sans-serif';
    var widths = LET.map(function (l) { return mctx.measureText(l).width; });
    var track = -fs * 0.02, total = widths.reduce(function (a, b) { return a + b; }, 0) + track * 4;
    if (total > w * 0.86) { fs = fs * (w * 0.86) / total; mctx.font = '900 ' + fs + 'px Montserrat, system-ui, sans-serif';
      widths = LET.map(function (l) { return mctx.measureText(l).width; }); track = -fs * 0.02; total = widths.reduce(function (a, b) { return a + b; }, 0) + track * 4; }
    var x0 = (w - total) / 2, base = h / 2 + fs * 0.36;
    var iCx = x0 + widths[0] + widths[1] + track * 2 + widths[2] / 2, iCy = h / 2;
    var z = inout((t - 2.0) / 1.3), sc = Math.pow(90, z);
    mctx.translate(iCx, iCy); mctx.scale(sc, sc); mctx.translate(-iCx, -iCy);
    var x = x0;
    for (var i = 0; i < 5; i++) {
      var p = ease((t - 0.25 - i * 0.11) / 0.9);
      if (p > 0) {
        mctx.save(); mctx.beginPath();
        mctx.rect(x - fs * 0.1, base - fs * 0.78 * p - fs * 0.02, widths[i] + fs * 0.2, fs * 0.78 * p + fs * 0.06); mctx.clip();
        mctx.fillStyle = '#fff'; mctx.fillText(LET[i], x, base + fs * 0.25 * (1 - p)); mctx.restore();
      }
      x += widths[i] + track;
    }
    tctx.globalCompositeOperation = 'source-over'; tctx.clearRect(0, 0, w, h); cover(tctx, w, h);
    tctx.globalCompositeOperation = 'destination-in'; tctx.drawImage(mask, 0, 0);
    ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h);
    if (z > 0) { ctx.globalAlpha = Math.pow(z, 3); cover(ctx, w, h); ctx.globalAlpha = 1; }
    ctx.drawImage(tmp, 0, 0);
    var a = Math.max(0, Math.min(1, (t - 1.05) / 0.5)) * (1 - z * 3);
    if (a > 0) {
      var lw = total * ease((t - 1.0) / 0.8);
      ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect((w - lw) / 2, base + fs * 0.12, lw, Math.max(3, fs * 0.025));
      ctx.fillStyle = INK; ctx.font = '700 ' + Math.max(11 * DPR, fs * 0.075) + 'px Montserrat, system-ui, sans-serif';
      ctx.textAlign = 'center'; if ('letterSpacing' in ctx) ctx.letterSpacing = (fs * 0.035) + 'px';
      ctx.fillText('CENTRO DE NEGOCIOS', w / 2, base + fs * 0.32);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.textAlign = 'start'; ctx.globalAlpha = 1;
    }
    if (t < 3.4) requestAnimationFrame(frame); else finish();
  }
  function finish() {
    root.classList.add('ci-done'); canvas.style.opacity = 0;
    setTimeout(function () { armed = true; }, 600);
    setTimeout(close, 9000);
  }
  function close() {
    if (closed) return; closed = true;
    try { sessionStorage.setItem('clickIntroVisto', '1'); } catch (e) {}
    root.classList.add('ci-out');
    ['wheel', 'touchmove', 'keydown'].forEach(function (ev) { window.removeEventListener(ev, onUser, { capture: true }); });
    setTimeout(function () { if (root.parentNode) root.parentNode.removeChild(root); video.removeAttribute('src'); video.load(); }, 1000);
  }
  function onUser(e) {
    if (e.type === 'keydown' && ['ArrowDown', 'PageDown', ' ', 'Enter', 'Escape'].indexOf(e.key) < 0) return;
    if (e.key === 'Escape' || armed) { if (e.cancelable) e.preventDefault(); close(); }
  }
  ['wheel', 'touchmove', 'keydown'].forEach(function (ev) { window.addEventListener(ev, onUser, { capture: true, passive: false }); });
  root.querySelector('.ci-skip').addEventListener('click', close);
  root.querySelector('.ci-go').addEventListener('click', close);

  function start() {
    if (started) return; started = true;
    if (reduce) { canvas.style.display = 'none'; finish(); return; }
    requestAnimationFrame(frame);
  }
  var go = function () { (document.fonts ? document.fonts.load('900 100px Montserrat') : Promise.resolve()).then(start, start); };
  if (video.readyState >= 2) go(); else video.addEventListener('loadeddata', go, { once: true });
  setTimeout(go, 2500);
})();
