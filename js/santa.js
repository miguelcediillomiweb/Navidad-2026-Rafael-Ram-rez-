// Video de Santa: preparar la descarga anticipada para reducir pausas.
App.santa = function () {
  if (!CONFIG.VIDEO) return;
  var v = document.getElementById('vsanta');
  var contenedor = document.getElementById('santa');
  if (!v || !contenedor) return;

  v.preload = 'auto';
  v.setAttribute('preload', 'auto');
  v.addEventListener('loadedmetadata', function () {
    contenedor.hidden = false;
  }, { once: true });
  v.addEventListener('error', function () {
    console.error('No se pudo cargar el video de Santa.');
  }, { once: true });

  v.src = CONFIG.VIDEO;
  v.load();
};
