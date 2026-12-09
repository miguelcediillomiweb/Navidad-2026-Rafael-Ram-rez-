// Pantalla 1: al tocar el botón, cambia a verde, aparece el árbol y comienza la transición.
App.boton = function (alTerminar) {
  var s1 = document.getElementById('s1');
  var b = document.getElementById('btn');
  var bw = document.getElementById('bw');
  var eti = document.getElementById('eti');
  var hecho = false;

  if (!s1 || !b || !bw || typeof App.arbol !== 'function' || typeof App.encenderArbol !== 'function') {
    console.error('No se pudo iniciar la pantalla del botón: faltan elementos o funciones del árbol.');
    return;
  }

  App.arbol();

  b.addEventListener('click', function () {
    if (hecho) return;
    hecho = true;

    b.setAttribute('aria-pressed', 'true');
    bw.classList.add('on');
    s1.classList.add('on');
    if (eti) eti.textContent = '¡La magia está encendida!';

    App.encenderArbol(function () {
      s1.style.opacity = '0';
      setTimeout(function () {
        if (s1.parentNode) s1.parentNode.removeChild(s1);
        if (typeof alTerminar === 'function') alTerminar();
      }, 800);
    });
  }, { once: true });
};
