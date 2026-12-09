// 10 esferas del programa (una a la derecha, otra a la izquierda) + imagen del Grinch final.
App.esferas = function () {
  document.getElementById('grinch').src = CONFIG.IMG_GRINCH;
  var c = document.getElementById('esf');
  CONFIG.PROGRAMA.forEach(function (a, i) {
    var b = document.createElement('button');
    b.className = 'es ' + (i % 2 ? 'i' : 'd');
    b.setAttribute('aria-label', 'Esfera ' + (i + 1));
    var im = document.createElement('img'); im.src = CONFIG.IMG_ESFERA; im.alt = ''; b.appendChild(im);
    b.onclick = function () {
      b.classList.remove('sw'); void b.offsetWidth; b.classList.add('sw', 'vis');
      App.pop(a.titulo, a.detalle);
    };
    c.appendChild(b);
  });
};
