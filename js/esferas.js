// Esferas seleccionables del programa. Cada esfera revela su actividad.
App.esferas = function () {
  var contenedor = document.getElementById('esf');
  if (!contenedor || !window.CONFIG || !Array.isArray(CONFIG.PROGRAMA)) return;
  contenedor.textContent = '';

  function crearEsfera(padre, numero, etiqueta, clase, alTocar) {
    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = clase || 'es';
    boton.setAttribute('aria-label', etiqueta);
    boton.setAttribute('aria-expanded', 'false');
    var imagen = document.createElement('img');
    imagen.src = CONFIG.IMG_ESFERA;
    imagen.alt = '';
    var numeroEl = document.createElement('span');
    numeroEl.className = 'es-numero';
    numeroEl.textContent = String(numero);
    boton.appendChild(imagen);
    boton.appendChild(numeroEl);
    boton.addEventListener('click', function () {
      boton.classList.remove('sw');
      void boton.offsetWidth;
      boton.classList.add('sw', 'seleccionada');
      boton.setAttribute('aria-expanded', 'true');
      alTocar(boton);
    });
    padre.appendChild(boton);
    return boton;
  }

  CONFIG.PROGRAMA.forEach(function (actividad, indice) {
    var fila = document.createElement('div');
    fila.className = 'esfera-item ' + (indice % 2 ? 'izquierda' : 'derecha');
    var panel = document.createElement('div');
    panel.className = 'actividad-esfera';
    panel.setAttribute('aria-live', 'polite');

    crearEsfera(fila, indice + 1, 'Esfera ' + (indice + 1) + ': ' + actividad.titulo, 'es', function (seleccionada) {
      contenedor.querySelectorAll('.es').forEach(function (otra) {
        if (otra !== seleccionada) {
          otra.classList.remove('seleccionada');
          otra.setAttribute('aria-expanded', 'false');
        }
      });
      contenedor.querySelectorAll('.actividad-esfera').forEach(function (otroPanel) {
        if (otroPanel !== panel) {
          otroPanel.classList.remove('encendida');
          otroPanel.textContent = '';
        }
      });
      panel.textContent = '';
      var titulo = document.createElement('h4');
      titulo.className = 'actividad-titulo';
      titulo.textContent = actividad.titulo;
      panel.appendChild(titulo);

      var participaciones = actividad.titulo === 'Participaciones de grupos'
        ? actividad.detalle
        : null;

      if (Array.isArray(participaciones) && participaciones.length) {
        var indicacion = document.createElement('p');
        indicacion.className = 'subesferas-indicacion';
        indicacion.textContent = 'Selecciona una esfera para descubrir cada participación:';
        panel.appendChild(indicacion);
        var grupo = document.createElement('div');
        grupo.className = 'subesferas-grupo';
        participaciones.forEach(function (texto, n) {
          var detalle = document.createElement('div');
          detalle.className = 'subesfera-detalle';
          detalle.hidden = true;
          detalle.textContent = texto;
          crearEsfera(grupo, n + 1, 'Participación ' + (n + 1) + ': ' + texto, 'es es-mini', function (subSeleccionada) {
            grupo.querySelectorAll('.es-mini').forEach(function (otra) {
              if (otra !== subSeleccionada) {
                otra.classList.remove('seleccionada');
                otra.setAttribute('aria-expanded', 'false');
              }
            });
            grupo.querySelectorAll('.subesfera-detalle').forEach(function (otro) { otro.hidden = true; });
            detalle.hidden = false;
          });
          grupo.appendChild(detalle);
        });
        panel.appendChild(grupo);
      } else {
        var lista = document.createElement('ul');
        var detalles = Array.isArray(actividad.detalle) ? actividad.detalle : [actividad.detalle];
        detalles.forEach(function (texto) {
          var li = document.createElement('li');
          li.textContent = texto;
          lista.appendChild(li);
        });
        panel.appendChild(lista);
      }
      panel.classList.add('encendida');
    });
    fila.appendChild(panel);
    contenedor.appendChild(fila);
  });
};
