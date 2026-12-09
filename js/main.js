// Inicio protegido: un módulo secundario no debe impedir que funcione el botón.
function iniciarModulo(nombre) {
  try {
    if (typeof App[nombre] === 'function') App[nombre]();
    else console.warn('No está disponible App.' + nombre);
  } catch (e) {
    console.error('Error en App.' + nombre + ':', e);
  }
}

iniciarModulo('nombre');
iniciarModulo('santa');
iniciarModulo('esferas');

App.boton(function () {
  iniciarModulo('nieve');
  try {
    App.luces(function () {
      document.body.classList.add('done');
      iniciarModulo('cuenta');
    });
  } catch (e) {
    console.error('Error en las luces LED:', e);
    document.body.classList.add('done');
    iniciarModulo('cuenta');
  }
});