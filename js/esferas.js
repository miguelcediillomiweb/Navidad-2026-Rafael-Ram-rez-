// Programa de 10 esferas; al tocar una, el detalle aparece debajo en la página.
App.esferas = function () {
  var grinch = document.getElementById('grinch');
  if (grinch) grinch.src = CONFIG.IMG_GRINCH;
  var c = document.getElementById('esf');
  var salida = document.getElementById('actividad-actual');
  CONFIG.PROGRAMA.forEach(function (a, i) {
    var b = document.createElement('button');
    b.className = 'es ' + (i % 2 ? 'i' : 'd');
    b.setAttribute('aria-label', 'Esfera ' + (i + 1));
    var im = document.createElement('img'); im.src = CONFIG.IMG_ESFERA; im.alt = ''; b.appendChild(im);
    b.onclick = function () {
      c.querySelectorAll('.es').forEach(function (esfera) { esfera.classList.remove('seleccionada'); });
      b.classList.remove('sw'); void b.offsetWidth; b.classList.add('sw', 'vis', 'seleccionada');
      if (salida) {
        salida.innerHTML = '';
        var numero = document.createElement('div');
        numero.className = 'led-numero';
        numero.textContent = String(i + 1).padStart(2, '0');
        var titulo = document.createElement('div');
        titulo.className = 'led-titulo';
        titulo.textContent = a.titulo;
        var detalle = document.createElement('div');
        detalle.className = 'led-detalle';
        detalle.textContent = a.detalle;
        salida.appendChild(numero);
        salida.appendChild(titulo);
        salida.appendChild(detalle);
        salida.classList.remove('encendida');
        void salida.offsetWidth;
        salida.classList.add('encendida');
      }
    };
    c.appendChild(b);
  });
};
