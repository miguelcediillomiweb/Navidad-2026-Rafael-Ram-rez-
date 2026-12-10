// Video de Santa: mostrar la sección y usar reproducción progresiva desde GitHub Pages.
App.santa = function () {
  var video = document.getElementById('vsanta');
  var contenedor = document.getElementById('santa');
  var estado = document.getElementById('santa-status');
  if (!video || !contenedor || !CONFIG.VIDEO) return;

  // La sección estaba marcada como hidden y nunca se retiraba ese atributo.
  contenedor.hidden = false;
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.src = CONFIG.VIDEO;
  video.load();

  if (estado) estado.textContent = '🎅 Cargando el mensaje de Santa…';
  video.addEventListener('loadedmetadata', function () {
    if (estado) estado.textContent = '🎅 ¡El mensaje de Santa está listo! Presiona reproducir.';
  }, { once: true });
  video.addEventListener('error', function () {
    if (estado) estado.textContent = 'No se pudo cargar el video. Intenta actualizar la página.';
  });
};
