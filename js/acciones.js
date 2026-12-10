// Grinch: imagen visible, frases rotativas y emojis animados.
(function () {
  var imagen = document.getElementById('grinch');
  if (imagen && window.CONFIG && CONFIG.IMG_GRINCH) {
    imagen.src = CONFIG.IMG_GRINCH;
    imagen.alt = 'El Grinch saludando';
  }

  var frases = [
    '«¡Odio la Navidad!»',
    '«¡Qué fastidio! ¡Otra vez Navidad!»',
    '«La Navidad me pone de mal humor».',
    '«¡Una cosa es segura: no pienso participar!»',
    '«¡Tal vez la Navidad no venga de una tienda!»',
    '«¡Qué empalagosa puede llegar a ser la felicidad!»',
    '«¡Son todos unos locos! ¡Y yo soy el más cuerdo!»',
    '«¡Solo quiero que me dejen en paz!»'
  ];
  var indice = 0;

  // Detener el audio al abandonar la invitación, cerrar la pestaña o salir de la app.
  function detenerMusica() {
    var audio = document.getElementById('musica-fondo');
    if (!audio) return;
    audio.pause();
    try { audio.currentTime = 0; } catch (e) {}
  }
  window.addEventListener('pagehide', detenerMusica);
  window.addEventListener('beforeunload', detenerMusica);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') detenerMusica();
  });

  // Despedida final: mensaje navideño, nieve y apagado de televisión antigua.
  var botonSalir = document.getElementById('salir-invitacion');
  var ventana = document.getElementById('pop');
  var panel = document.getElementById('pc');
  if (botonSalir && ventana && panel) {
    botonSalir.addEventListener('click', function () {
      if (ventana.classList.contains('despedida-activa')) return;
      panel.innerHTML =
        '<h2 class="despedida-titulo">🎄 ¡Feliz Navidad! ✨</h2>' +
        '<p class="despedida-texto">Que la alegría de estas fiestas ilumine cada hogar, que nunca falten la salud, la unión, la esperanza y muchas razones para sonreír. 🌟🎁</p>' +
        '<p class="despedida-texto">A nuestros queridos alumnos y a sus familias: gracias por ser parte de esta gran comunidad escolar. Que el Año Nuevo llegue lleno de sueños, aprendizajes y bendiciones. ❤️☃️</p>' +
        '<p class="despedida-firma">Con cariño,<br>Profesores y personal administrativo<br>de la Escuela Primaria Rafael Ramírez</p>' +
        '<div class="santa-final-cruce" aria-hidden="true"><img src="assets/img/santa-cruzando.gif" alt="" onerror="this.style.display=\'none\'"></div>' +
        '<audio id="risa-santa-final" src="audio/santa-risa.mp3" preload="auto"></audio>' +
        '<p class="despedida-contador">La magia de esta invitación se despedirá en unos segundos… ❄️</p>';
      ventana.classList.remove('tv-apagando');
      ventana.classList.add('despedida-activa');
      ventana.setAttribute('aria-hidden', 'false');
      for (var n = 0; n < 38; n++) {
        var copo = document.createElement('span');
        copo.className = 'copo-despedida';
        copo.textContent = n % 3 === 0 ? '❄' : '✦';
        copo.style.left = (Math.random() * 100) + '%';
        copo.style.animationDuration = (5 + Math.random() * 7) + 's';
        copo.style.animationDelay = (-Math.random() * 8) + 's';
        copo.style.opacity = (.35 + Math.random() * .65);
        ventana.appendChild(copo);
      }
      var risaSanta = document.getElementById('risa-santa-final');
      if (risaSanta) { risaSanta.volume = 0.85; var reproduccion = risaSanta.play(); if (reproduccion && reproduccion.catch) reproduccion.catch(function () {}); }
      window.setTimeout(function () {
        ventana.classList.add('tv-apagando');
        window.setTimeout(function () {
          document.querySelectorAll('audio, video').forEach(function (medio) { medio.pause(); try { medio.currentTime = 0; } catch (e) {} });
          ventana.classList.remove('despedida-activa', 'tv-apagando');
          ventana.setAttribute('aria-hidden', 'true');
          panel.innerHTML = '';
          ventana.querySelectorAll('.copo-despedida').forEach(function (n) { n.remove(); });
          document.body.classList.add('invitacion-cerrada');
          var cierre = document.createElement('div');
          cierre.id = 'pantalla-cerrada';
          cierre.style.cssText = 'position:fixed;inset:0;background:#000;z-index:10000;';
          document.body.appendChild(cierre);
        }, 4000);
      }, 11000);
    });
  }
  var frase = document.getElementById('frase-grinch');
  if (!frase) return;
  window.setInterval(function () {
    indice = (indice + 1) % frases.length;
    frase.classList.add('frase-saliendo');
    window.setTimeout(function () {
      frase.textContent = frases[indice];
      frase.classList.remove('frase-saliendo');
      frase.classList.remove('frase-entra');
      void frase.offsetWidth;
      frase.classList.add('frase-entra');
    }, 220);
  }, 4000);
})();
