// Programa completo en texto normal: sin esferas individuales.
App.esferas = function () {
  var contenedor = document.getElementById('esf');
  if (!contenedor || !window.CONFIG || !Array.isArray(CONFIG.PROGRAMA)) return;
  contenedor.textContent = '';
  var lista = document.createElement('ol');
  lista.className = 'programa-ordenado';
  CONFIG.PROGRAMA.forEach(function (actividad) {
    var item = document.createElement('li');
    var titulo = document.createElement('h4');
    titulo.textContent = actividad.titulo;
    item.appendChild(titulo);
    var detalle = document.createElement('ul');
    (Array.isArray(actividad.detalle) ? actividad.detalle : [actividad.detalle]).forEach(function (texto) {
      var linea = document.createElement('li');
      linea.textContent = texto;
      detalle.appendChild(linea);
    });
    item.appendChild(detalle);
    lista.appendChild(item);
  });
  contenedor.appendChild(lista);
};