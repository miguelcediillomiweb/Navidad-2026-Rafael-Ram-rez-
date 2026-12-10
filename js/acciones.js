// El boleto personalizado y su entrega se activarán al integrar el diseño aprobado y el canal de envío.
App.pop = function (titulo, contenido) {
  var c = document.getElementById('pc');
  c.textContent = '';
  var h = document.createElement('h3'); h.className = 'fd'; h.textContent = titulo; c.appendChild(h);
  if (contenido) c.appendChild(contenido);
  var b = document.createElement('button'); b.className = 'bt c'; b.textContent = 'Cerrar'; b.onclick = App.cerrar; c.appendChild(b);
  document.getElementById('pop').classList.add('on');
};
App.cerrar = function () { document.getElementById('pop').classList.remove('on'); };
App.boleto = function () {
  var caja = document.createElement('div'); caja.className = 'solicitud-boleto';
  var p = document.createElement('p');
  p.textContent = '🎟️ Estamos preparando tu invitación personalizada. El boleto llevará el nombre del alumno y los datos del evento.';
  caja.appendChild(p);
  var aviso = document.createElement('p'); aviso.className = 'nota-boleto';
  aviso.textContent = 'Para enviarlo directamente al WhatsApp que indique la familia, debemos conectar el WhatsApp oficial de la escuela. Así podremos enviar el mensaje y la imagen del boleto sin guardar el teléfono en una base de datos. El diseño final se incorporará cuando recibamos la referencia del boleto.';
  caja.appendChild(aviso);
  App.pop('¡Tu boleto navideño! 🎄', caja);
};
