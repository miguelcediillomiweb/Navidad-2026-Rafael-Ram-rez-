// Inicio directo y protegido: el botón se conecta aquí para no depender
// de que otro módulo secundario termine correctamente.
function iniciarModulo(nombre) {
  try {
    if (typeof App[nombre] === 'function') App[nombre]();
    else console.warn('No está disponible App.' + nombre);
  } catch (e) {
    console.error('Error en App.' + nombre + ':', e);
  }
}

iniciarModulo('nombre');
iniciarModulo('santa');
iniciarModulo('esferas');

(function () {
  var pantalla = document.getElementById('s1');
  var boton = document.getElementById('btn');
  var marco = document.getElementById('bw');
  var etiqueta = document.getElementById('eti');
  if (!pantalla || !boton || !marco) {
    console.error('No se encontró el botón de encendido.');
    return;
  }

  try {
    if (typeof App.arbol === 'function') App.arbol();
  } catch (e) {
    console.error('Error al crear el árbol:', e);
  }

  var pulsado = false;
  var musica = document.getElementById('musica-fondo');
  var videoSanta = document.getElementById('vsanta');

  function iniciarMusica() {
    if (!musica) return;
    musica.volume = 0.35;
    var reproduccion = musica.play();
    if (reproduccion && typeof reproduccion.catch === 'function') {
      reproduccion.catch(function (error) {
        console.warn('No se pudo iniciar la música de fondo:', error);
      });
    }
  }

  function reanudarMusica() {
    if (!musica) return;
    var reproduccion = musica.play();
    if (reproduccion && typeof reproduccion.catch === 'function') {
      reproduccion.catch(function (error) {
        console.warn('El navegador no permitió reanudar la música:', error);
      });
    }
  }

  if (videoSanta && musica) {
    videoSanta.addEventListener('play', function () {
      musica.pause();
    });
    videoSanta.addEventListener('ended', reanudarMusica);
    videoSanta.addEventListener('error', reanudarMusica);
  }
  function continuar() {
    if (pantalla.dataset.finalizada === 'si') return;
    pantalla.dataset.finalizada = 'si';
    pantalla.style.opacity = '0';
    setTimeout(function () {
      if (pantalla.parentNode) pantalla.parentNode.removeChild(pantalla);
      iniciarModulo('nieve');
      var lucesTerminadas = false;
      function mostrarInvitacion() {
        if (lucesTerminadas) return;
        lucesTerminadas = true;
        document.body.classList.add('done');
        iniciarModulo('cuenta');
      }
      try {
        if (typeof App.luces === 'function') {
          App.luces(mostrarInvitacion);
          setTimeout(mostrarInvitacion, 9000);
        } else {
          mostrarInvitacion();
        }
      } catch (e) {
        console.error('Error en el título LED:', e);
        mostrarInvitacion();
      }
    }, 500);
  }

  boton.addEventListener('click', function (evento) {
    if (pulsado) return;
    pulsado = true;
    evento.preventDefault();
    iniciarMusica();
    boton.setAttribute('aria-pressed', 'true');
    marco.classList.add('on');
    pantalla.classList.add('on');
    if (etiqueta) etiqueta.textContent = '¡La magia está encendida!';
    var arbolTerminado = false;
    function terminarArbol() {
      if (arbolTerminado) return;
      arbolTerminado = true;
      continuar();
    }
    try {
      if (typeof App.encenderArbol === 'function') {
        App.encenderArbol(terminarArbol);
        setTimeout(terminarArbol, 5000);
      } else {
        terminarArbol();
      }
    } catch (e) {
      console.error('Error al encender el árbol:', e);
      terminarArbol();
    }
  });
})();
