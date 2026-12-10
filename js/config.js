// DATOS DEL EVENTO Y PROGRAMA NAVIDEÑO.
window.App = window.App || {};
window.CONFIG = {
  FECHA: '2026-12-10T18:30:00-06:00',
  FECHA_TEXTO: 'Jueves 10 de diciembre de 2026',
  HORA_TEXTO: '6:30 p. m.',
  LUGAR: 'Escuela Primaria Rafael Ramírez',
  NOMBRE_DEFECTO: 'Comunidad escolar',
  TITULO: 'Escuela Rafael Ramírez tiene el gusto de invitarte a nuestra encendida del árbol navideño',
  COLORES: ['#ff3b3b', '#ffd23f', '#3bd16f', '#3ba7ff', '#ff7bd0'],
  VIDEO: 'assets/video/santa.mp4',
  IMG_ESFERA: 'assets/img/esfera.png',
  IMG_GRINCH: 'assets/img/grinch.png',
  PROGRAMA: [
    { titulo: '1. Recepción', hora: '6:30 p. m.', detalle: ['Recepción por parte del personal de la Escuela Primaria con velas eléctricas y música navideña de fondo.'] },
    { titulo: '2. Letanía de Posada', hora: '6:45 p. m. aproximadamente', detalle: ['Mtro. Miguel: encabeza a los anfitriones (alumnos) al interior del plantel.', 'Sra. Juanita: encabeza a los peregrinos (padres de familia) al exterior del plantel.'] },
    { titulo: '3. Bienvenida', hora: '7:05 p. m. aproximadamente', detalle: ['Bienvenida por parte del director y presentación de la mesa del presídium.'] },
    { titulo: '4. Encendido del árbol navideño', hora: '7:15 p. m. aproximadamente', detalle: ['Cuenta regresiva para el encendido del árbol navideño.'] },
    { titulo: '5. Presentación de baile por parte de profesores', hora: '7:20 p. m. aproximadamente', detalle: ['Presentación de baile a cargo de las maestras y los maestros.'] },
    {
      titulo: '6. Participaciones de grupos',
      hora: '7:25 p. m. aproximadamente',
      detalle: ['Selecciona cada esfera para descubrir la participación.'],
      subesferas: [
        '4° A: La Marimorena (Mtra. Denisse).',
        '5° A: Remix Rockacumbia (Mtra. Juanita).',
        '6° A: Pastorela musical (Mtra. Dayane).',
        '2° A: Remix Villancicos (Mtra. Betty).',
        '3° B: Villancico Ven a cantar (Mtro. Miguel).',
        '5° B: El árbol que cuenta una historia (Mtro. Gustavo).',
        '3° A: El niño del tambor (Mtro. Sacramento).',
        '1° A: Christmas Dance - Fábrica de Santa (Mtra. Michelle).'
      ]
    },
    { titulo: '7. Canción “Duérmete”', hora: '8:10 p. m. aproximadamente', detalle: ['Todos los grupos de la escuela interpretan la canción “Duérmete”, formados en media luna y con una vela en la mano.'] },
    { titulo: '8. Cierre y Despedida', hora: '8:15 p. m. aproximadamente', detalle: ['Mensaje de cierre por parte del director y despedida de las familias.', 'Entrega de ponche.'] }
  ]
};
