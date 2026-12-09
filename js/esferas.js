// Diez esferas numeradas; cada actividad se revela justo debajo de su esfera.
App.esferas = function () {
  var grinch = document.getElementById('grinch');
  if (grinch) grinch.src = CONFIG.IMG_GRINCH;
  var c = document.getElementById('esf');
  if (!c) return;
  CONFIG.PROGRAMA.forEach(function (a, i) {
    var item = document.createElement('div');
    item.className = 'esfera-item ' + (i % 2 ? 'izquierda' : 'derecha');
    var b = document.createElement('button');
    b.className = 'es';
    b.type = 'button';
    b.setAttribute('aria-label', 'Esfera número ' + (i + 1));
    var im = document.createElement('img');
    im.src = CONFIG.IMG_ESFERA; im.alt = '';
    var num = document.createElement('span');
    num.className = 'es-numero'; num.textContent = String(i + 1);
    b.appendChild(im); b.appendChild(num);
    var salida = document.createElement('div');
    salida.className = 'actividad-esfera';
    salida.setAttribute('aria-live', 'polite');
    b.onclick = function () {
      c.querySelectorAll('.es').forEach(function (esfera) {
        esfera.classList.remove('seleccionada', 'sw');
      });
      c.querySelectorAll('.actividad-esfera').forEach(function (panel) {
        panel.classList.remove('encendida');
        panel.innerHTML = '';
      });
      b.classList.remove('sw'); void b.offsetWidth;
      b.classList.add('sw', 'seleccionada');
      var linea = document.createElement('div');
      linea.className = 'actividad-led';
      (a.titulo + ' · ' + a.detalle).split(' ').forEach(function (palabra, n) {
        var luz = document.createElement('span');
        luz.className = 'w';
        luz.textContent = palabra;
        luz.style.setProperty('--c', CONFIG.COLORES[n % CONFIG.COLORES.length]);
        linea.appendChild(luz);
        setTimeout(function () { luz.classList.add('on'); }, 120 + n * 260);
      });
      salida.appendChild(linea);
      salida.classList.add('encendida');
    };
    item.appendChild(b);
    item.appendChild(salida);
    c.appendChild(item);
  });
};
