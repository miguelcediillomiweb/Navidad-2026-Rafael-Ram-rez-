// Pantalla 1: enchufe que se arrastra (o se toca) hasta el contacto.
App.enchufe = function (alConectar) {
  var sv = document.getElementById('sv'), pl = document.getElementById('pl'), cb = document.getElementById('cb'),
      am = document.getElementById('am'), mn = document.getElementById('mn'), sp = document.getElementById('sp');
  var px = 205, py = 230, drag = false, done = false, sx = 0, sy = 0;
  function draw() {
    pl.setAttribute('transform', 'translate(' + px + ' ' + py + ')');
    cb.setAttribute('d', 'M180 -5C180 ' + py * .5 + ' ' + px + ' ' + py * .3 + ' ' + px + ' ' + (py - 32));
    am.setAttribute('x2', px - 17); am.setAttribute('y2', py - 16);
    mn.setAttribute('cx', px - 17); mn.setAttribute('cy', py - 16);
  }
  function pt(e) { var p = sv.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(sv.getScreenCTM().inverse()); }
  pl.addEventListener('pointerdown', function (e) { if (done) return; drag = true; sx = e.clientX; sy = e.clientY; pl.setPointerCapture(e.pointerId); });
  pl.addEventListener('pointermove', function (e) {
    if (!drag) return; var p = pt(e);
    px = Math.max(30, Math.min(330, p.x)); py = Math.max(60, Math.min(480, p.y + 12)); draw();
  });
  pl.addEventListener('pointerup', function (e) {
    if (!drag) return; drag = false;
    if (Math.hypot(e.clientX - sx, e.clientY - sy) < 8 || Math.hypot(px - 180, py - 470) < 45) conectar();
  });
  function conectar() {
    if (done) return; done = true;
    var x0 = px, y0 = py, t0 = performance.now();
    (function f(t) {
      var k = Math.min(1, (t - t0) / 450);
      px = x0 + (180 - x0) * k; py = y0 + (470 - y0) * k; draw();
      k < 1 ? requestAnimationFrame(f) : chispa();
    })(t0);
  }
  function chispa() {
    var s1 = document.getElementById('s1');
    sp.classList.add('go'); s1.style.opacity = 0;
    setTimeout(function () { s1.remove(); alConectar(); }, 1100);
  }
  draw();
};
