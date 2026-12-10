// Ocho esferas principales: al seleccionar una se muestra su contenido completo.
App.esferas = function () {
  var contenedor = document.getElementById('esf');
  if (!contenedor || !window.CONFIG || !Array.isArray(CONFIG.PROGRAMA)) return;
  contenedor.textContent = '';

  CONFIG.PROGRAMA.forEach(function (actividad, indice) {
    var fila = document.createElement('div');
    fila.className = 'esfera-item ' + (indice % 2 ? 'izquierda' : 'derecha');

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'es';
    boton.setAttribute('aria-label', 'Ver ' + actividad.titulo);
    boton.setAttribute('aria-expanded', 'false');

    var imagen = document.createElement('img');
    imagen.src = CONFIG.IMG_ESFERA;
    imagen.alt = '';
    var numero = document.createElement('span');
    numero.className = 'es-numero';
    numero.textContent = String(indice + 1);
    boton.appendChild(imagen);
    boton.appendChild(numero);

    var panel = document.createElement('div');
    panel.className = 'actividad-esfera';
    panel.setAttribute('aria-live', 'polite');

    boton.addEventListener('click', function () {
      var estabaAbierta = panel.classList.contains('encendida');
      contenedor.querySelectorAll('.actividad-esfera').forEach(function (p) {
        p.classList.remove('encendida');
        p.textContent = '';
      });
      contenedor.querySelectorAll('.es').forEach(function (b) {
        b.classList.remove('seleccionada');
        b.setAttribute('aria-expanded', 'false');
      });
      if (estabaAbierta) return;

      boton.classList.remove('sw');
      void boton.offsetWidth;
      boton.classList.add('sw', 'seleccionada');
      boton.setAttribute('aria-expanded', 'true');

      var titulo = document.createElement('h4');
      titulo.className = 'actividad-titulo';
      titulo.textContent = actividad.titulo;
      panel.appendChild(titulo);

      var lista = document.createElement('ul');
      var detalles = Array.isArray(actividad.detalle) ? actividad.detalle : [actividad.detalle];
      detalles.forEach(function (texto) {
        var li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);
      });
      panel.appendChild(lista);
      panel.classList.add('encendida');
    });

    fila.appendChild(boton);
    fila.appendChild(panel);
    contenedor.appendChild(fila);
  });
};
