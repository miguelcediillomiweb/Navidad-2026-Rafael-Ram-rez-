// Orden de la experiencia. Para agregar una etapa nueva, se agrega un paso aquí.
App.nombre();
App.santa();
App.enchufe(function () {
  App.nieve();
  App.luces(function () {
    document.body.classList.add('done');
    App.cuenta();
  });
});
