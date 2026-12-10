// Luces LED que encienden el título palabra por palabra.
App.luces = function (alTerminar) {
  var t = document.getElementById('t'), ws = (CONFIG.TEXTO_LUCES || CONFIG.TITULO).split(' ');
  ws.forEach(function (w, i) {
    var s = document.createElement('span'); s.className = 'w'; s.textContent = w;
    s.style.setProperty('--c', CONFIG.COLORES[i % CONFIG.COLORES.length]); t.appendChild(s);
    setTimeout(function () { s.classList.add('on'); }, 500 + i * 420);
  });
  setTimeout(alTerminar, 500 + ws.length * 420 + 1200);
};
