// Pantalla 1: botón rojo "Enciende la magia". Al presionarlo se pone verde, sube y se enciende el árbol.
App.boton = function (alTerminar) {
  var s1 = document.getElementById('s1'), b = document.getElementById('btn'),
      bw = document.getElementById('bw'), hecho = false;
  App.arbol();
  b.addEventListener('click', function () {
    if (hecho) return; hecho = true;
    b.setAttribute('aria-pressed', 'true'); bw.classList.add('on'); s1.classList.add('on');
    document.getElementById('eti').textContent = '¡La magia está encendida!';
    App.encenderArbol(function () {
      s1.style.opacity = 0;
      setTimeout(function () { s1.remove(); alTerminar(); }, 1000);
    });
  });
};
