// Boleto de recuerdo con estética de boleto dorado ferroviario clásico.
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
  var t = document.createElement('article'); t.className = 'ticket-polar';
  var cab = document.createElement('div'); cab.className = 'ticket-cab'; cab.textContent = 'BOLETO DE INVITACIÓN'; t.appendChild(cab);
  var marca = document.createElement('div'); marca.className = 'ticket-marca'; marca.textContent = 'VIAJE A LA NAVIDAD'; t.appendChild(marca);
  var subt = document.createElement('div'); subt.className = 'ticket-sub'; subt.textContent = 'ENCENDIDA DEL ÁRBOL'; t.appendChild(subt);
  var linea = document.createElement('div'); linea.className = 'ticket-linea'; t.appendChild(linea);
  var datos = document.createElement('div'); datos.className = 'ticket-datos';
  [['PASAJERO','COMUNIDAD ESCOLAR'],['FECHA','17 DIC 2026'],['HORA','6:00 P. M.'],['DESTINO',CONFIG.LUGAR.toUpperCase()]].forEach(function (par) {
    var celda = document.createElement('div');
    var etiqueta = document.createElement('small'); etiqueta.textContent = par[0];
    var valor = document.createElement('strong'); valor.textContent = par[1];
    celda.appendChild(etiqueta); celda.appendChild(valor); datos.appendChild(celda);
  });
  t.appendChild(datos);
  var pie = document.createElement('div'); pie.className = 'ticket-pie'; pie.textContent = 'CONSERVA ESTE BOLETO · UNA NOCHE DE MAGIA'; t.appendChild(pie);
  App.pop('Tu boleto de invitación', '¡La Escuela Primaria Rafael Ramírez te espera!', t);
};
