// Invitación por WhatsApp al mismo número que captura la familia.
// Sin API ni almacenamiento: WhatsApp abre el chat con el mensaje preparado;
// la persona confirma el envío desde su propia cuenta.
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
  p.textContent = '🎟️ Escribe tu número de WhatsApp y te prepararemos el mensaje con los datos de la invitación.';
  caja.appendChild(p);

  var label = document.createElement('label');
  label.htmlFor = 'telefono-invitacion';
  label.textContent = 'Tu número de WhatsApp (10 dígitos)';
  caja.appendChild(label);

  var input = document.createElement('input');
  input.id = 'telefono-invitacion';
  input.type = 'tel';
  input.inputMode = 'numeric';
  input.autocomplete = 'tel-national';
  input.maxLength = 10;
  input.placeholder = 'Ej. 5512345678';
  input.setAttribute('aria-label', 'Número de WhatsApp de diez dígitos');
  caja.appendChild(input);

  var error = document.createElement('p');
  error.className = 'nota-boleto';
  error.setAttribute('aria-live', 'polite');
  caja.appendChild(error);

  var enviar = document.createElement('button');
  enviar.type = 'button';
  enviar.className = 'bt enviar-wa';
  enviar.textContent = 'Abrir WhatsApp y obtener invitación';
  enviar.onclick = function () {
    var numero = input.value.replace(/\\D/g, '');
    if (!/^\\d{10}$/.test(numero)) {
      error.textContent = 'Escribe los 10 dígitos de tu número de WhatsApp.';
      input.focus();
      return;
    }
    var mensaje = '🎄✨ ¡Mi invitación a la Encendida del Árbol! ✨🎄\\n\\n' +
      'La Escuela Primaria Rafael Ramírez te invita a compartir esta noche de luz, música y alegría.\\n' +
      '📅 17 de diciembre de 2026\\n' +
      '🕕 6:00 p. m.\\n' +
      '📍 Escuela Primaria Rafael Ramírez\\n\\n' +
      '🎟️ Consulta la invitación y los detalles aquí: ' + window.location.href;
    var url = 'https://wa.me/52' + numero + '?text=' + encodeURIComponent(mensaje);
    window.location.href = url;
  };
  caja.appendChild(enviar);

  var aviso = document.createElement('p'); aviso.className = 'nota-boleto';
  aviso.textContent = 'WhatsApp abrirá una conversación contigo mismo con el mensaje listo. Solo tendrás que tocar Enviar. No guardamos tu número. El boleto como archivo de imagen se añadirá cuando quede aprobado su diseño.';
  caja.appendChild(aviso);
  App.pop('¡Obtén tu invitación! 🎄', caja);
};
