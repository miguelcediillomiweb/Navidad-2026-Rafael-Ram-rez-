// Solicitud de invitación por WhatsApp. El teléfono nunca se almacena ni se envía a este sitio.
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
  var intro = document.createElement('p');
  intro.textContent = 'Escribe el WhatsApp del padre, madre o tutor. El número solo se utilizará para abrir la conversación; no se guarda ni se envía a ningún servidor.';
  caja.appendChild(intro);
  var etiqueta = document.createElement('label'); etiqueta.textContent = 'Número de celular (10 dígitos)';
  var campo = document.createElement('input'); campo.type = 'tel'; campo.inputMode = 'numeric'; campo.autocomplete = 'tel-national'; campo.maxLength = 10; campo.placeholder = 'Ej. 5512345678';
  etiqueta.appendChild(campo); caja.appendChild(etiqueta);
  var nota = document.createElement('p'); nota.className = 'nota-boleto'; nota.textContent = 'WhatsApp abrirá el chat con el mensaje listo. El padre o tutor deberá revisar y pulsar Enviar.';
  caja.appendChild(nota);
  var enviar = document.createElement('button'); enviar.type = 'button'; enviar.className = 'bt enviar-wa'; enviar.textContent = 'Continuar a WhatsApp  💬';
  enviar.onclick = function () {
    var numero = campo.value.replace(/\D/g, '');
    if (numero.length !== 10) { campo.setCustomValidity('Escribe los 10 dígitos del celular.'); campo.reportValidity(); return; }
    campo.setCustomValidity('');
    var params = new URLSearchParams(location.search);
    var alumno = params.get('nombre') || 'Comunidad escolar';
    var enlace = location.href;
    var mensaje = '🎄✨ ¡Gracias por ser parte de nuestro evento navideño! ✨🎄\n\n' +
      'La Escuela Primaria Rafael Ramírez agradece de corazón tu participación y te desea unas felices fiestas llenas de alegría, amor y unión. ❤️🎁\n\n' +
      '🎅❄️ ¡Te esperamos para compartir una noche mágica! 🌟⛄\n\n' +
      '🎟️ Invitación para: ' + alumno + '\n📅 17 de diciembre de 2026\n🕕 6:00 p. m.\n📍 ' + CONFIG.LUGAR + '\n\n' +
      'Consulta tu invitación aquí: ' + enlace;
    window.open('https://wa.me/52' + numero + '?text=' + encodeURIComponent(mensaje), '_blank', 'noopener');
  };
  caja.appendChild(enviar);
  App.pop('Tu invitación navideña 🎟️', caja);
  setTimeout(function () { campo.focus(); }, 80);
};
