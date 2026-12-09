// Agendar y confirmar: todo en ventanas dentro de la misma página.
App.pop = function (titulo, texto, extra) {
  var c = document.getElementById('pc'); c.textContent = '';
  var h = document.createElement('h3'); h.className = 'fd'; h.textContent = titulo; c.appendChild(h);
  var p = document.createElement('p'); p.textContent = texto; c.appendChild(p);
  if (extra) c.appendChild(extra);
  var b = document.createElement('button'); b.className = 'bt c'; b.textContent = 'Cerrar'; b.onclick = App.cerrar; c.appendChild(b);
  document.getElementById('pop').classList.add('on');
};
App.cerrar = function () { document.getElementById('pop').classList.remove('on'); };
App.ics = function () {
  var F = CONFIG.FECHA, f = function (d) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; };
  var fin = new Date(F.getTime() + 2 * 3600000); // duración supuesta: 2 horas
  var s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Escuela Rafael Ramirez//ES', 'BEGIN:VEVENT',
    'UID:encendida-' + f(F) + '@escuela', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(F), 'DTEND:' + f(fin),
    'SUMMARY:Encendida del árbol navideño', 'LOCATION:' + CONFIG.LUGAR, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'encendida-arbol.ics';
  document.body.appendChild(a); a.click(); a.remove();
};
App.agendar = function () {
  if (CONFIG.FECHA) App.ics();
  App.pop('¡Evento agendado!', 'Gracias, hemos agendado este grandioso evento.');
};
App.confirmar = function () {
  var n = document.getElementById('nm').textContent;
  document.getElementById('bc').textContent = 'Asistencia confirmada ✓';
  var t = document.createElement('div'); t.className = 'tk';
  var s = document.createElement('strong'); s.textContent = 'Encendida del árbol navideño'; t.appendChild(s);
  [n, CONFIG.LUGAR, document.getElementById('fe').textContent + ' · ' + document.getElementById('ho').textContent].forEach(function (x) {
    var d = document.createElement('div'); d.textContent = x; t.appendChild(d);
  });
  App.pop('¡Boleto reservado!', 'Gracias, ' + n + ', tu boleto ha sido reservado.', t);
};
