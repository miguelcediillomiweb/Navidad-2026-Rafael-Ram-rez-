// Cada esfera revela una actividad completa con horario y descripción.
App.esferas = function () {
  var grinch = document.getElementById('grinch');
  if (grinch) grinch.src = CONFIG.IMG_GRINCH;
  var c = document.getElementById('esf');
  if (!c) return;
  c.textContent = '';
  CONFIG.PROGRAMA.forEach(function (a, i) {
    var item = document.createElement('div');
    item.className = 'esfera-item ' + (i % 2 ? 'izquierda' : 'derecha');
    var b = document.createElement('button');
    b.className = 'es';
    b.type = 'button';
    b.setAttribute('aria-label', 'Esfera ' + (i + 1) + ': ' + a.titulo);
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
        esfera.setAttribute('aria-expanded', 'false');
      });
      c.querySelectorAll('.actividad-esfera').forEach(function (panel) {
        panel.classList.remove('encendida');
        panel.textContent = '';
      });
      b.classList.remove('sw'); void b.offsetWidth;
      b.classList.add('sw', 'seleccionada');
      b.setAttribute('aria-expanded', 'true');

      var titulo = document.createElement('h4');
      titulo.className = 'actividad-titulo';
      titulo.textContent = a.titulo;
      salida.appendChild(titulo);

      if (a.hora) {
        var hora = document.createElement('p');
        hora.className = 'actividad-hora';
        hora.textContent = a.hora;
        salida.appendChild(hora);
      }

      var lista = document.createElement('ul');
      (Array.isArray(a.detalle) ? a.detalle : [a.detalle]).forEach(function (texto) {
        var li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);
      });
      salida.appendChild(lista);
      salida.classList.add('encendida');
    };
    item.appendChild(b);
    item.appendChild(salida);
    c.appendChild(item);
  });
};
