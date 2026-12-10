// Grinch: imagen visible, frases rotativas y emojis animados.
(function () {
  var imagen = document.getElementById('grinch');
  if (imagen && window.CONFIG && CONFIG.IMG_GRINCH) {
    imagen.src = CONFIG.IMG_GRINCH;
    imagen.alt = 'El Grinch saludando';
  }

  var frases = [
    '«¡Odio la Navidad!»',
    '«¡Qué fastidio! ¡Otra vez Navidad!»',
    '«La Navidad me pone de mal humor».',
    '«¡Una cosa es segura: no pienso participar!»',
    '«¡Tal vez la Navidad no venga de una tienda!»',
    '«¡Qué empalagosa puede llegar a ser la felicidad!»',
    '«¡Son todos unos locos! ¡Y yo soy el más cuerdo!»',
    '«¡Solo quiero que me dejen en paz!»'
  ];
  var indice = 0;
  var frase = document.getElementById('frase-grinch');
  if (!frase) return;
  window.setInterval(function () {
    indice = (indice + 1) % frases.length;
    frase.classList.add('frase-saliendo');
    window.setTimeout(function () {
      frase.textContent = frases[indice];
      frase.classList.remove('frase-saliendo');
      frase.classList.remove('frase-entra');
      void frase.offsetWidth;
      frase.classList.add('frase-entra');
    }, 220);
  }, 4000);
})();
