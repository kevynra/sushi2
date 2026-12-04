/* ==========================================================
   YŪGŌ SUSHI · DATOS EDITABLES
   Aquí cambias TODO lo que cambia seguido: precios, platos,
   horario, agotados, reseñas, preguntas frecuentes…
   No hace falta tocar index.html ni app.js.
   Lo que dice  // COMPLETAR  es un dato que aún falta.
   ========================================================== */
window.YUGO = {

  /* ---------- DATOS DEL NEGOCIO ---------- */
  config: {
    nombre: 'Yūgō Sushi',
    whatsapp: '573216150844',            // sin + ni espacios
    whatsappVisible: '321 615 0844',
    instagram: 'sushi_yugo',
    direccion: 'Cra. 26s #72x1-10, Morroquín I, Cali, Valle del Cauca',
    lat: 3.4256983, lng: -76.4851615,
    rating: '4,9', resenas: 86,
    googleMaps: 'https://www.google.com/maps/search/Sushi%20Yugo/@3.42569828,-76.48516146,17z?hl=es',
    googleReview: 'https://www.google.com/maps/search/Sushi%20Yugo/@3.42569828,-76.48516146,17z?hl=es', // COMPLETAR: enlace directo para "Dejar mi reseña" (Google Business → Compartir formulario de reseñas)
    zona: 'America/Bogota'
  },

  /* ---------- HORARIO ----------
     Por día: ['abre','cierra'] en 24 h, o null si ese día no abren.
     0 = domingo, 1 = lunes … 6 = sábado.
     // COMPLETAR: hoy hay un horario de ejemplo (4:30 p. m. – 10:00 p. m. todos los días).
     Si lo cambias, cambia también "openingHoursSpecification" en index.html. */
  horario: {
    0: ['16:30', '22:00'],
    1: ['16:30', '22:00'],
    2: ['16:30', '22:00'],
    3: ['16:30', '22:00'],
    4: ['16:30', '22:00'],
    5: ['16:30', '22:00'],
    6: ['16:30', '22:00']
  },

  /* ---------- PEDIDO, DOMICILIO Y PAGOS ---------- */
  pedido: {
    minimo: null,            // COMPLETAR: pedido mínimo en pesos (ej. 25000). null = sin mínimo.
    minimoSoloDomicilio: true, // true = el mínimo aplica solo a domicilios
    costoDomicilio: null,    // COMPLETAR: número fijo (ej. 5000). null = "por confirmar por WhatsApp".
    zonas: [],               // COMPLETAR: barrios o comunas que cubren (ej. ['Morroquín I', 'Morroquín II']). Vacío = no se muestra.
    nequi: null,             // COMPLETAR: número de Nequi (ej. '3216150844'). null = se envía por WhatsApp.
    nequiQR: 'assets/nequi-qr.png' // Foto del QR. Si el archivo no existe, simplemente no se muestra.
  },

  /* ---------- CATEGORÍAS ----------
     Las que no tengan platos se ocultan solas.
     k = letra japonesa decorativa. */
  cats: [
    { id: 'Makis',    k: '巻' },
    { id: 'Entradas', k: '前菜' },
    { id: 'Platos',   k: '料理' },
    { id: 'Combos',   k: '組' },
    { id: 'Bebidas',  k: '飲' },
    { id: 'Postres',  k: '甘' },
    { id: 'Extras',   k: '添' }
  ],

  /* "Combina con…": al agregar un plato de la categoría de la izquierda,
     se sugieren platos de la categoría de la derecha. */
  combina: { Makis: 'Entradas', Entradas: 'Makis', Platos: 'Entradas', Combos: 'Bebidas', Bebidas: 'Makis', Postres: 'Bebidas', Extras: 'Makis' },

  /* ---------- LA CARTA ----------
     c = categoría · id = identificador único (sin espacios) · n = nombre
     p = precio en pesos (null = "Consultar") · i = foto · d = descripción
     a: true  → se ve "Agotado" y no se puede agregar
     op: ['A','B'] → el cliente elige una opción (ej. de mariscos / de pollo)
     Para cambiar una foto: reemplaza el archivo en assets/ con el mismo nombre. */
  items: [
    { c: 'Makis', id: 'maguro', n: 'Maki Maguro Oriental', p: 30000, i: 'assets/maguro.jpg', d: 'Atún salteado con salsa ponsu de la casa y aguacate, envuelto en queso crema flameado, con reducción de atún y zanahoria al hilo.' },
    { c: 'Makis', id: 'tako', n: 'Maki Tako Furay', p: 33000, i: 'assets/tako.jpg', d: 'Maki crocante de langostino, queso crema y aguacate en panko, con tempura de wasabi y pulpo al olivo.' },
    // COMPLETAR: en el afiche este maki dice $3.000 y aquí está en $33.000. Confirma cuál es el precio correcto.
    { c: 'Makis', id: 'tako2', n: 'Maki Ebi Tako Acevichado', p: 33000, i: 'assets/tako2.jpg', d: 'Langostino furay, pulpo y aguacate envueltos en aguacate, con salsa acevichada y tanuki bitsu.' },
    { c: 'Makis', id: 'ceviche', n: 'Maki Ceviche', p: 30000, i: 'assets/ceviche.jpg', d: 'Langostino furay y aguacate en arroz sazonado, coronado con ceviche de pescado blanco y mariscos y cancha crocante.' },
    { c: 'Makis', id: 'cblack', n: 'Maki Ceviche Black', p: 33000, i: 'assets/cblack.jpg', d: 'Aguacate, calamar furay y arroz negro, con topping de ceviche de mariscos.' },
    { c: 'Makis', id: 'volcan', n: 'Maki Volcán', p: 26000, i: 'assets/volcan.jpg', d: 'Palmito apanado con queso crema y envuelto en aguacate, con salsa volcán, salsa spice, salsa tare y ajonjolí. 10 bocados.' },
    { c: 'Makis', id: 'tataki', n: 'Maki Salmón Tataki', p: 30000, i: 'assets/tataki.jpg', d: 'Langostino furay y aguacate envueltos en salmón sopleteado estilo tataki, con salsa acevichada y furikake.' },
    { c: 'Makis', id: 'panter', n: 'Maki Black Panter', p: 33000, i: 'assets/panter.jpg', d: 'Queso crema, aguacate y salmón en arroz negro, con topping de tártara de salmón.' },
    { c: 'Makis', id: 'almond', n: 'Maki Almond White', p: 25000, i: 'assets/almond.jpg', d: 'Pollo teriyaki y aguacate envueltos en queso crema, con almendras tostadas y salsa tare. 10 piezas.' },
    { c: 'Makis', id: 'huancaina', n: 'Maki Huancaína', p: 25000, i: 'assets/huancaina.jpg', d: 'Pollo furay y queso crema envueltos en aguacate, con salsa huancaína y papas hilo.' },
    { c: 'Makis', id: 'veggie', n: 'Maki Avocado Veggie', p: 28000, i: 'assets/veggie.jpg', d: 'Aguacate, zanahoria caramelizada y pimentón ahumado envueltos en aguacate, con salsa de remolacha y quinua crocante.' },

    { c: 'Entradas', id: 'ebi', n: 'Ebi Mozzarella Furay', p: 20000, i: 'assets/ebi.jpg', d: 'Langostinos rellenos de mozzarella, apanados en panko, con salsas de la casa.' },
    { c: 'Entradas', id: 'kani', n: 'Kani Mozzarella Furay', p: 15000, i: 'assets/kani.jpg', d: 'Palitos de cangrejo rellenos de mozzarella, apanados en panko, con salsa acevichada.' },

    { c: 'Platos', id: 'chaufa', n: 'Arroz Chaufa', p: 28000, i: 'assets/chaufa.jpg', d: 'Arroz salteado al wok con verduras.', op: ['Con verduras', 'De mariscos', 'De pollo'] }

    // ---------- EJEMPLOS PARA CATEGORÍAS NUEVAS ----------
    // Para activar uno: borra los // del inicio, ponle precio y foto, y pon una coma (,) al final del plato anterior.
    // { c: 'Combos',  id: 'combo1',   n: 'Combo para dos', p: null, i: 'assets/combo1.jpg',   d: 'COMPLETAR: qué incluye.' },
    // { c: 'Bebidas', id: 'te',       n: 'Té frío',        p: null, i: 'assets/te.jpg',       d: 'COMPLETAR.' },
    // { c: 'Postres', id: 'mochi',    n: 'Mochi',          p: null, i: 'assets/mochi.jpg',    d: 'COMPLETAR.' },
    // { c: 'Extras',  id: 'soya',     n: 'Salsa de soya',  p: null, i: 'assets/soya.jpg',     d: 'COMPLETAR.' },
    // { c: 'Extras',  id: 'jengibre', n: 'Jengibre',       p: null, i: 'assets/jengibre.jpg', d: 'COMPLETAR.' },
    // { c: 'Extras',  id: 'wasabi',   n: 'Wasabi',         p: null, i: 'assets/wasabi.jpg',   d: 'COMPLETAR.' }
  ],

  /* ---------- PLATO DESTACADO (sección "Hecho al momento") ----------
     id = el id de un plato de la carta. */
  destacado: 'veggie',

  /* ---------- EL CHEF ---------- */
  chef: {
    nombre: 'Samir Abdala',
    foto: null,   // COMPLETAR: ej. 'assets/chef.jpg'. Mientras sea null se muestra el sello 融合.
    texto: [
      'Yūgō (融合) es una palabra japonesa que significa “fusión”. Así cocina el chef Samir Abdala: técnicas del sushi japonés con sabores y productos que nos encantan en Colombia.',
      'COMPLETAR: cuenta aquí en 2 o 3 líneas la historia del chef y de Yūgō (dónde aprendió, cómo nació la idea, qué lo inspira).'
    ]
  },

  /* ---------- RESEÑAS ----------
     Copia reseñas REALES de Google. Solo se muestran las que tengan texto.
     (No inventes reseñas: es engañoso para tus clientes.) */
  resenas: [
    { autor: '', texto: '', estrellas: 5 },   // COMPLETAR
    { autor: '', texto: '', estrellas: 5 },   // COMPLETAR
    { autor: '', texto: '', estrellas: 5 }    // COMPLETAR
  ],

  /* ---------- PREGUNTAS FRECUENTES ---------- */
  faq: [
    { q: '¿Hacen domicilios?', a: 'Sí. Armas tu pedido aquí, lo envías por WhatsApp y te confirmamos el valor y el tiempo del domicilio según tu dirección.' },
    { q: '¿A qué zonas llegan?', a: 'COMPLETAR: escribe aquí los barrios o comunas que cubres. Si tu dirección queda lejos, escríbenos y lo revisamos.' },
    { q: '¿Cuánto se demora el pedido?', a: 'COMPLETAR: tiempo aproximado (ej. 40 a 60 minutos). Cada plato se prepara al momento, así que en horas de mucha demanda puede tardar un poco más.' },
    { q: '¿Cómo puedo pagar?', a: 'Con Nequi o en efectivo. Si pagas en efectivo, dinos con cuánto pagas para llevarte el cambio.' },
    { q: 'Tengo alergias, ¿qué hago?', a: 'Nuestros platos pueden contener pescado, mariscos, gluten, soya, ajonjolí, frutos secos y lácteos. Cuéntanos tu alergia en las notas del pedido o por WhatsApp antes de confirmar.' },
    { q: '¿Hay pedido mínimo?', a: 'COMPLETAR: indica si hay pedido mínimo y de cuánto (por ejemplo, para domicilios).' }
  ]
};
