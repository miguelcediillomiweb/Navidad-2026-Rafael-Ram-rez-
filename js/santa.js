// Descarga el video completo antes de habilitarlo para evitar pausas por búfer.
App.santa = function () {
  if (!CONFIG.VIDEO) return;
  var v = document.getElementById('vsanta');
  var contenedor = document.getElementById('santa');
  var estado = document.getElementById('santa-status');
  if (!v || !contenedor) return;
  contenedor.hidden = false;
  v.preload = 'none'; v.controls = false;
  if (estado) estado.textContent = 'Preparando el video de Santa…';
  fetch(CONFIG.VIDEO, { cache: 'force-cache' }).then(function (respuesta) {
    if (!respuesta.ok) throw new Error('No se pudo descargar el video.');
    if (!respuesta.body || !respuesta.body.getReader) return respuesta.blob();
    var lector = respuesta.body.getReader(), partes = [], recibido = 0;
    var total = Number(respuesta.headers.get('content-length')) || 0;
    function leer() {
      return lector.read().then(function (r) {
        if (r.done) return new Blob(partes, { type: 'video/mp4' });
        partes.push(r.value); recibido += r.value.length;
        if (estado && total) estado.textContent = 'Preparando a Santa… ' + Math.round(recibido / total * 100) + '%';
        return leer();
      });
    }
    return leer();
  }).then(function (blob) {
    var url = URL.createObjectURL(blob);
    v.src = url; v.load();
    v.addEventListener('canplay', function () {
      v.controls = true;
      if (estado) estado.textContent = '🎅 ¡Santa está listo! Presiona reproducir.';
    }, { once: true });
  }).catch(function (error) {
    console.warn('No se pudo preparar el video completo; se usará reproducción normal.', error);
    v.src = CONFIG.VIDEO; v.preload = 'metadata'; v.load(); v.controls = true;
    if (estado) estado.textContent = 'Conexión lenta: el video se reproducirá conforme cargue.';
  });
};
