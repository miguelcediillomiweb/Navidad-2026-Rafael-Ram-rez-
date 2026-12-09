// Video de Santa: aparece solo si el archivo carga bien.
App.santa = function () {
  if (!CONFIG.VIDEO) return;
  var v = document.getElementById('vsanta');
  v.addEventListener('loadedmetadata', function () { document.getElementById('santa').hidden = false; });
  v.src = CONFIG.VIDEO;
};
