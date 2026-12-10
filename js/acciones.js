// Flujo navideño del boleto. El teléfono solo se usa para abrir WhatsApp;
// nunca se almacena ni se envía nada sin confirmación de la familia.
App.pop = function (titulo, contenido) {
  var c = document.getElementById('pc');
  c.textContent = '';
  var h = document.createElement('h3'); h.className = 'fd'; h.textContent = titulo; c.appendChild(h);
  if (contenido) c.appendChild(contenido);
  var b = document.createElement('button'); b.className = 'bt c'; b.textContent = 'Cerrar'; b.onclick = App.cerrar; c.appendChild(b);
  document.getElementById('pop').classList.add('on');
};
App.cerrar = function () {
  document.getElementById('pop').classList.remove('on','pop-regalo');
};
App.boleto = function () {
  var pop = document.getElementById('pop');
  var pc = document.getElementById('pc');
  pc.textContent = '';
  pop.classList.add('on','pop-regalo');

  var flow = document.createElement('section');
  flow.className = 'flujo-navidad';
  flow.innerHTML =
    '<button type="button" class="regalo-cerrar" aria-label="Cerrar">✕</button>' +
    '<div class="regalo-cielo" aria-hidden="true"><span>❄</span><span>✦</span><span>❄</span><span>✧</span></div>' +
    '<div class="regalo-titulo"><span class="regalo-santa">🎅</span><p class="regalo-kicker">EL TALLER DE SANTA CLAUS</p><h2>Santa Claus está preparando tu boleto</h2><p class="regalo-sub">Una sorpresa navideña te espera junto al árbol…</p></div>' +
    '<div class="regalo-sala"><div class="regalo-ventana">✦</div><div class="regalo-chimenea"><div class="regalo-repisas"></div><div class="regalo-hueco"></div><div class="regalo-botas">🧦　🧦</div></div><div class="regalo-arbol" aria-label="Árbol navideño">🎄</div><div class="regalo-piso"></div><button type="button" class="regalo-caja" aria-label="Abrir regalo">🎁</button></div>' +
    '<p class="regalo-instruccion" id="regalo-instruccion">Presiona aquí para que aparezca tu regalo.</p>' +
    '<button type="button" class="bt regalo-accion" id="regalo-accion">✨ Presiona aquí ✨</button>' +
    '<div class="regalo-formulario" id="regalo-formulario" hidden><h3>🎁 ¡Tu regalo ha llegado!</h3><p>Abre el regalo e introduce tu número de WhatsApp para recibir tu invitación.</p><label for="telefono-invitacion">Tu número de WhatsApp (10 dígitos)</label><input id="telefono-invitacion" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="Ej. 5512345678"><p class="regalo-error" id="regalo-error" aria-live="polite"></p><button type="button" class="bt enviar-wa" id="regalo-enviar">💚 Preparar mi invitación</button><small>Tu número no se guarda. WhatsApp abrirá el mensaje y tú confirmarás con Enviar.</small></div>' +
    '<p class="regalo-pie">Escuela Primaria Rafael Ramírez · Navidad 2026</p>';
  pc.appendChild(flow);

  var instruccion = flow.querySelector('#regalo-instruccion');
  var accion = flow.querySelector('#regalo-accion');
  var caja = flow.querySelector('.regalo-caja');
  var formulario = flow.querySelector('#regalo-formulario');
  var abrir = function () {
    caja.classList.add('abierto');
    formulario.hidden = false;
    instruccion.textContent = '¡La magia de la Navidad llegó! Completa tus datos para recibir tu boleto.';
    accion.hidden = true;
    formulario.scrollIntoView({behavior:'smooth',block:'nearest'});
    var campo = flow.querySelector('#telefono-invitacion');
    if (campo) campo.focus({preventScroll:true});
  };
  var mostrarRegalo = function () {
    flow.classList.add('regalo-aparecio');
    caja.classList.add('visible');
    instruccion.textContent = '🎁 ¡Un regalo mágico apareció! Tócalo para abrirlo.';
    accion.textContent = '🎁 ¡Abre el regalo!';
    accion.onclick = abrir;
    caja.onclick = abrir;
  };
  accion.onclick = mostrarRegalo;
  flow.querySelector('.regalo-cerrar').onclick = App.cerrar;
  flow.querySelector('#regalo-enviar').onclick = function () {
    var campo = flow.querySelector('#telefono-invitacion');
    var numero = campo.value.replace(/\D/g,'');
    var error = flow.querySelector('#regalo-error');
    if (!/^\d{10}$/.test(numero)) {
      error.textContent = 'Por favor, escribe los 10 dígitos de tu número de WhatsApp.';
      campo.focus();
      return;
    }
    var destinatario = (document.getElementById('nm') || {}).textContent || 'Familia';
    var mensaje = '🎄✨ ¡La magia de la Navidad está por llegar! ✨🎄\n\n' +
      'La Escuela Primaria Rafael Ramírez les desea una Navidad llena de amor, unión y momentos inolvidables. ❤️\n' +
      'Que el Año Nuevo llegue con salud, alegría y nuevas ilusiones. 🌟🎁\n\n' +
      '🎟️ Tu invitación para: ' + destinatario + '\n' +
      '🎄 ENCENDIDA DEL ÁRBOL NAVIDEÑO 🎄\n' +
      '📅 17 de diciembre de 2026\n🕕 6:00 p. m.\n📍 Escuela Primaria Rafael Ramírez\n\n' +
      'Consulta tu invitación personalizada aquí: ' + window.location.href + '\n\n' +
      '¡Te esperamos para compartir una noche llena de luz y alegría! 🎅❄️✨';
    var url = 'https://wa.me/52' + numero + '?text=' + encodeURIComponent(mensaje);
    window.location.href = url;
  };
};
