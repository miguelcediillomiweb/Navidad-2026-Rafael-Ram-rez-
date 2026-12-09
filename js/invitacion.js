// Nombre de la invitación, datos del evento y cuenta regresiva.
App.nombre = function () {
  var q = new URLSearchParams(location.search).get('nombre');
  var escuela = new URLSearchParams(location.search).get('tipo') === 'escuela';
  var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  var nombre = escuela
    ? 'Alumnos y padres de familia de la Escuela Rafael Ramírez'
    : (q || h || CONFIG.NOMBRE_DEFECTO);
  document.getElementById('nm').textContent = nombre;
  document.getElementById('lu').textContent = CONFIG.LUGAR;
  var fecha = new Date(CONFIG.FECHA);
  if (!isNaN(fecha.getTime())) {
    document.getElementById('fe').textContent = '17 de diciembre de 2026';
    document.getElementById('ho').textContent = '6:00 p. m.';
  }
};

App.cuenta = function () {
  var ids = {
    d: document.getElementById('d'),
    h: document.getElementById('h'),
    m: document.getElementById('minutos'),
    s: document.getElementById('s')
  };
  var fecha = CONFIG.FECHA ? new Date(CONFIG.FECHA) : null;
  function dos(n) { return n < 10 ? '0' + n : String(n); }
  function actualizar() {
    if (!fecha || isNaN(fecha.getTime())) return;
    var restante = Math.max(0, fecha.getTime() - Date.now());
    var total = Math.floor(restante / 1000);
    ids.d.textContent = dos(Math.floor(total / 86400));
    ids.h.textContent = dos(Math.floor(total % 86400 / 3600));
    ids.m.textContent = dos(Math.floor(total % 3600 / 60));
    ids.s.textContent = dos(total % 60);
    if (restante > 0) setTimeout(actualizar, 1000);
  }
  actualizar();
};
