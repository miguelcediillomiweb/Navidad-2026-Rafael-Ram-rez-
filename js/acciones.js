// Boleto general de invitación para toda la comunidad escolar.
App.pop = function (titulo, texto, extra) {
  var c = document.getElementById('pc'); c.textContent = '';
  var h = document.createElement('h3'); h.className = 'fd'; h.textContent = titulo; c.appendChild(h);
  var p = document.createElement('p'); p.textContent = texto; c.appendChild(p);
  if (extra) c.appendChild(extra);
  var b = document.createElement('button'); b.className = 'bt c'; b.textContent = 'Cerrar'; b.onclick = App.cerrar; c.appendChild(b);
  document.getElementById('pop').classList.add('on');
};
App.cerrar = function () { document.getElementById('pop').classList.remove('on'); };
App.boleto = function () {
  var t = document.createElement('div'); t.className = 'tk boleto';
  var sello = document.createElement('span'); sello.className = 'tk-sello'; sello.textContent = '✦ INVITACIÓN ESPECIAL ✦'; t.appendChild(sello);
  var nombre = document.createElement('strong'); nombre.textContent = 'COMUNIDAD ESCOLAR'; t.appendChild(nombre);
  var evento = document.createElement('div'); evento.className = 'tk-evento'; evento.textContent = 'Encendida del árbol navideño'; t.appendChild(evento);
  var fecha = document.createElement('div'); fecha.textContent = '17 DE DICIEMBRE DE 2026 · 6:00 P. M.'; t.appendChild(fecha);
  var lugar = document.createElement('div'); lugar.textContent = CONFIG.LUGAR; t.appendChild(lugar);
  App.pop('Tu boleto de invitación', '¡La Escuela Primaria Rafael Ramírez te espera para compartir una tarde llena de luz, música y alegría!', t);
};
