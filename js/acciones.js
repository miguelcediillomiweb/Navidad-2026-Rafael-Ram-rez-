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

  function detenerTodosLosMedios() {
    document.querySelectorAll('audio, video').forEach(function (medio) {
      medio.pause();
      try { medio.currentTime = 0; } catch (e) {}
    });
  }
  window.addEventListener('pagehide', detenerTodosLosMedios);
  window.addEventListener('beforeunload', detenerTodosLosMedios);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') detenerTodosLosMedios();
  });

  // Despedida: 10 segundos completos de lectura y después apagado de TV.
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
        '<p class="despedida-firma">Con cariño,<br>Profesores y personal administrativo</p>' +
        '<p class="despedida-contador">Gracias por acompañarnos. ¡Felices fiestas! ❄️</p>';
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

      window.setTimeout(function () {
        // Recuperar la risa de Santa al terminar la lectura del mensaje final.
        var risaSanta = document.createElement('audio');
        risaSanta.id = 'risa-santa-final';
        risaSanta.preload = 'auto';
        risaSanta.src = 'audio/risa.mp3?v=20261210-21';
        document.body.appendChild(risaSanta);

        var cierreIniciado = false;
        function cerrarConEfectoTV() {
          if (cierreIniciado) return;
          cierreIniciado = true;
          document.documentElement.classList.add('tv-apagando-web');
          window.setTimeout(function () {
            detenerTodosLosMedios();
            document.documentElement.classList.remove('tv-apagando-web');
            document.body.innerHTML = '';
            document.body.style.cssText = 'margin:0;min-height:100vh;background:#000;overflow:hidden;';
            document.body.classList.add('invitacion-cerrada');
            var cierre = document.createElement('div');
            cierre.id = 'pantalla-cerrada';
            cierre.style.cssText = 'position:fixed;inset:0;background:#000;z-index:10000;';
            document.body.appendChild(cierre);
          }, 2200);
        }

        risaSanta.addEventListener('ended', cerrarConEfectoTV, { once: true });
        risaSanta.addEventListener('error', cerrarConEfectoTV, { once: true });
        risaSanta.play().catch(cerrarConEfectoTV);
        // Respaldo por si el navegador no dispara ended.
        window.setTimeout(cerrarConEfectoTV, 6000);
      }, 10000);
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