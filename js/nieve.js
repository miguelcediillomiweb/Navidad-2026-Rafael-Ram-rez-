App.nieve = function () {
  for (var i = 0; i < 32; i++) {
    var d = document.createElement('i'), z = 2 + Math.random() * 4;
    d.className = 'sn';
    d.style.cssText = 'left:' + Math.random() * 100 + 'vw;width:' + z + 'px;height:' + z + 'px;animation-duration:' + (7 + Math.random() * 9) + 's;animation-delay:-' + Math.random() * 12 + 's;opacity:' + (.4 + Math.random() * .6);
    document.body.appendChild(d);
  }
};
