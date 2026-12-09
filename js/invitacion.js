// Nombre del niño (?nombre=Ana), lugar, fecha, hora y cuenta regresiva.
App.nombre = function () {
  var q = new URLSearchParams(location.search).get('nombre');
  var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  document.getElementById('nm').textContent = (q || h || CONFIG.NOMBRE_DEFECTO) + ' y familia';
  document.getElementById('lu').textContent = CONFIG.LUGAR;
};
App.cuenta = function () {
  var c = document.getElementById('cd'), F = CONFIG.FECHA;
  if (!F) { c.textContent = 'Muy pronto compartiremos la fecha y la hora'; return; }
  document.getElementById('fe').textContent = F.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  document.getElementById('ho').textContent = F.toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' }) + ' h';
  (function tick() {
    var s = Math.max(0, Math.floor((F - new Date()) / 1000));
    c.textContent = 'Faltan ' + Math.floor(s / 86400) + ' d ' + Math.floor(s % 86400 / 3600) + ' h ' + Math.floor(s % 3600 / 60) + ' min ' + s % 60 + ' s';
    setTimeout(tick, 1000);
  })();
};
