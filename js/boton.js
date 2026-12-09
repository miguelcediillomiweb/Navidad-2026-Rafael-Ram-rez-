// Pantalla inicial: activa el árbol y continúa aunque falle una animación secundaria.
App.boton = function (alTerminar) {
  var s1 = document.getElementById('s1');
  var b = document.getElementById('btn');
  var bw = document.getElementById('bw');
  var eti = document.getElementById('eti');
  var iniciado = false;

  if (!s1 || !b || !bw) {
    console.error('Faltan elementos de la pantalla inicial.');
    return;
  }

  try {
    if (typeof App.arbol === 'function') App.arbol();
  } catch (e) {
    console.error('No se pudo dibujar el árbol:', e);
  }

  function activar(e) {
    if (iniciado) return;
    iniciado = true;
    if (e && e.preventDefault) e.preventDefault();

    b.setAttribute('aria-pressed', 'true');
    bw.classList.add('on');
    s1.classList.add('on');
    if (eti) eti.textContent = '¡La magia está encendida!';

    var continuar = function () {
      s1.style.opacity = '0';
      setTimeout(function () {
        if (s1.parentNode) s1.parentNode.removeChild(s1);
        if (typeof alTerminar === 'function') alTerminar();
      }, 800);
    };

    try {
      if (typeof App.encenderArbol === 'function') {
        App.encenderArbol(continuar);
        // Respaldo por si una animación no entrega su callback.
        setTimeout(continuar, 6500);
      } else {
        continuar();
      }
    } catch (err) {
      console.error('Error al encender el árbol:', err);
      continuar();
    }
  }

  b.addEventListener('click', activar);
  b.addEventListener('pointerup', activar);
};