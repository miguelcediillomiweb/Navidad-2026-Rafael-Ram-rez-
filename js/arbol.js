// Árbol de luces: se construye apagado y se enciende por filas, de abajo hacia arriba.
App.arbol = function () {
  var c = document.getElementById('arbol');
  var COL = ['#D8334A', '#FFCE54', '#2ECC71', '#5D9CEC'];
  var R = 11, n = 0;
  if (!c) return;

  c.innerHTML = '<div class="cono"></div><div class="tr"></div><div id="est"><i></i></div>';
  App._filas = [];

  for (var r = 0; r < R; r++) {
    var y = 9 + 84 * (r + 0.6) / R;
    var wf = (y - 9) / 84 + 0.04;
    var k = Math.max(1, Math.round(wf * 9));
    var fila = [];

    for (var j = 0; j < k; j++) {
      var d = document.createElement('i');
      d.className = 'lz';
      d.style.left = (50 + (j - (k - 1) / 2) * (wf * 86 / k)) + '%';
      d.style.top = y + '%';
      d.style.setProperty('--c', COL[n++ % COL.length]);
      d.style.animationDelay = (Math.random() * 1.6) + 's';
      c.appendChild(d);
      fila.push(d);
    }
    App._filas.push(fila);
  }
};

App.encenderArbol = function (alTerminar) {
  var F = App._filas || [];
  var paso = 230, t0 = 300;

  for (var i = F.length - 1; i >= 0; i--) {
    (function (fila, ms) {
      fila.forEach(function (d, j) {
        setTimeout(function () { d.classList.add('on'); }, ms + j * 35);
      });
    })(F[i], t0 + (F.length - 1 - i) * paso);
  }

  setTimeout(function () {
    var estrella = document.getElementById('est');
    if (estrella) estrella.classList.add('on');
  }, t0 + F.length * paso);

  setTimeout(function () {
    if (typeof alTerminar === 'function') alTerminar();
  }, t0 + F.length * paso + 1000);
};
