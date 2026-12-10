// Esferas animadas del programa y mini esferas para cada participación de grupo.
App.esferas = function () {
  var grinch = document.getElementById('grinch');
  if (grinch) grinch.src = CONFIG.IMG_GRINCH;
  var c = document.getElementById('esf');
  if (!c) return;
  c.textContent = '';

  function crearEsfera(contenedor, titulo, numero, clase, alTocar) {
    var b = document.createElement('button');
    b.className = clase || 'es';
    b.type = 'button';
    b.setAttribute('aria-label', titulo);
    b.setAttribute('aria-expanded', 'false');
    var im = document.createElement('img');
    im.src = CONFIG.IMG_ESFERA; im.alt = '';
    var num = document.createElement('span');
    num.className = 'es-numero'; num.textContent = String(numero);
    b.appendChild(im); b.appendChild(num);
    b.addEventListener('click', function () {
      b.classList.remove('sw'); void b.offsetWidth;
      b.classList.add('sw', 'seleccionada');
      b.setAttribute('aria-expanded', 'true');
      alTocar(b);
    });
    contenedor.appendChild(b);
    return b;
  }

  CONFIG.PROGRAMA.forEach(function (a, i) {
    var item = document.createElement('div');
    item.className = 'esfera-item ' + (i % 2 ? 'izquierda' : 'derecha');
    var panel = document.createElement('div');
    panel.className = 'actividad-esfera';
    panel.setAttribute('aria-live', 'polite');

    crearEsfera(item, 'Esfera ' + (i + 1) + ': ' + a.titulo, i + 1, 'es', function (b) {
      c.querySelectorAll('.es').forEach(function (otra) {
        if (otra !== b) otra.classList.remove('seleccionada');
        if (otra !== b) otra.setAttribute('aria-expanded', 'false');
      });
      c.querySelectorAll('.actividad-esfera').forEach(function (p) {
        if (p !== panel) { p.classList.remove('encendida'); p.textContent = ''; }
      });
      panel.textContent = '';
      var titulo = document.createElement('h4');
      titulo.className = 'actividad-titulo';
      titulo.textContent = a.titulo;
      panel.appendChild(titulo);
      if (a.hora) {
        var hora = document.createElement('p');
        hora.className = 'actividad-hora';
        hora.textContent = a.hora;
        panel.appendChild(hora);
      }

      if (Array.isArray(a.subesferas) && a.subesferas.length) {
        var indicacion = document.createElement('p');
        indicacion.className = 'subesferas-indicacion';
        indicacion.textContent = 'Toca cada esfera para ver la participación:';
        panel.appendChild(indicacion);
        var grupo = document.createElement('div');
        grupo.className = 'subesferas-grupo';
        a.subesferas.forEach(function (texto, n) {
          var subpanel = document.createElement('div');
          subpanel.className = 'subesfera-detalle';
          var sub = crearEsfera(grupo, 'Participación ' + (n + 1) + ': ' + texto, n + 1, 'es es-mini', function (boton) {
            grupo.querySelectorAll('.es-mini').forEach(function (otra) {
              if (otra !== boton) { otra.classList.remove('seleccionada'); otra.setAttribute('aria-expanded', 'false'); }
            });
            grupo.querySelectorAll('.subesfera-detalle').forEach(function (d) { d.hidden = true; });
            subpanel.hidden = false;
            subpanel.textContent = texto;
          });
          subpanel.hidden = true;
          subpanel.textContent = texto;
          // La tarjeta aparece justo debajo de la fila de esferas.
          subpanel.classList.add('subesfera-detalle');
          subpanel.dataset.index = String(n);
          subpanel.style.gridColumn = '1 / -1';
          subpanel.style.width = '100%';
          subpanel.style.boxSizing = 'border-box';
          subpanel.style.textAlign = 'center';
          subpanel.style.padding = '9px 7px';
          subpanel.style.color = '#fff4d0';
          subpanel.style.fontWeight = '700';
          subpanel.style.background = 'rgba(255,255,255,.08)';
          subpanel.style.borderRadius = '10px';
          subpanel.style.marginTop = '5px';
          grupo.appendChild(subpanel);
        });
        panel.appendChild(grupo);
      } else {
        var lista = document.createElement('ul');
        (Array.isArray(a.detalle) ? a.detalle : [a.detalle]).forEach(function (texto) {
          var li = document.createElement('li');
          li.textContent = texto;
          lista.appendChild(li);
        });
        panel.appendChild(lista);
      }
      panel.classList.add('encendida');
    });
    item.appendChild(panel);
    c.appendChild(item);
  });
};