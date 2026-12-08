import type { ReactNode } from "react";

/** Copy and media lists of https://www.cocinaconconchi.com/, verbatim and in source order. */

export const BOOK_TITLE = "El recetario de la abuela Conchi";

export const dishes: { file: string; name: string }[] = [
  { file: "plato-003-v.jpg", name: "Cocido castellano" },
  { file: "plato-023-v.jpg", name: "Tortilla de patatas" },
  { file: "plato-058-v.jpg", name: "Torrijas" },
  { file: "plato-062-v.jpg", name: "Croquetas de cocido" },
  { file: "plato-004-v.jpg", name: "Lentejas con chorizo" },
  { file: "plato-070-v.jpg", name: "Flan de huevo" },
  { file: "plato-030-v.jpg", name: "Huevos a la flamenca" },
  { file: "plato-045-v.jpg", name: "Albóndigas de la abuela" },
  { file: "plato-069-v.jpg", name: "Arroz con leche" },
  { file: "plato-095-v.jpg", name: "Hornazo de Salamanca" },
  { file: "plato-014-v.jpg", name: "Sopa de ajo" },
  { file: "plato-055-v.jpg", name: "Merluza en salsa verde" },
  { file: "plato-034-v.jpg", name: "Huevos rellenos" },
  { file: "plato-077-v.jpg", name: "Bizcocho de pueblo" },
  { file: "plato-043-v.jpg", name: "Rabo de toro" },
  { file: "plato-028-v.jpg", name: "Patatas panaderas" },
];

export const recipePages: { file: string; page: number }[] = [
  { file: "libro-p164-07accb72.jpg", page: 164 },
  { file: "libro-p165-b5cba8f4.jpg", page: 165 },
  { file: "libro-p166-1490cb81.jpg", page: 166 },
  { file: "libro-p167-5bf1fc48.jpg", page: 167 },
];

export const recipeOrder: ReactNode[] = [
  <><strong>La foto del plato terminado</strong>, para saber cómo tiene que quedar.</>,
  <><strong>Para cuántos es y cuánto tarda</strong>, arriba del todo.</>,
  <><strong>Los ingredientes con su medida exacta</strong>: gramos, mililitros y cucharadas, nada «a ojo».</>,
  <><strong>El paso a paso, en orden</strong>, con el fuego y los minutos de cada paso.</>,
  <><strong>Por qué sale bien</strong>, y <strong>qué hacer si algo sale mal</strong>.</>,
  <><strong>Cambios y variantes</strong>, y <strong>cómo se guarda</strong> y cuántos días aguanta.</>,
];

export const numbers: { n: string; label: string }[] = [
  { n: "100", label: "recetas en 9 capítulos" },
  { n: "359", label: "páginas" },
  { n: "331", label: "trucos de cocina" },
  { n: "3", label: "libros de regalo" },
];

export const chapters: { title: string; dishes: string; count: string; page: string }[] = [
  { title: "Legumbres y guisos", dishes: "Cocido castellano, lentejas con chorizo, judiones de La Granja", count: "13 recetas", page: "10" },
  { title: "Sopas y caldos", dishes: "Sopa de ajo, caldo de puchero, crema de calabaza", count: "9 recetas", page: "55" },
  { title: "Patatas, huerta y huevos", dishes: "Tortilla de una vuelta, patatas revolconas, pisto castellano", count: "12 recetas", page: "83" },
  { title: "Carnes, caza y la matanza", dishes: "Rabo de toro, albóndigas de la abuela, conejo al ajillo", count: "13 recetas", page: "121" },
  { title: "Pescados y bacalao", dishes: "Bacalao a la riojana, merluza en salsa verde, soldaditos de Pavía", count: "9 recetas", page: "168" },
  { title: "Aprovechamiento: pan duro y sobras", dishes: "Migas de pastor, torrijas, croquetas de cocido", count: "12 recetas", page: "200" },
  { title: "Dulces y postres del pueblo", dishes: "Arroz con leche, flan de huevo, rosquillas de anís", count: "12 recetas", page: "239" },
  { title: "La despensa: conservas y membrillo", dishes: "Dulce de membrillo, tomate frito casero, pimientos asados", count: "8 recetas", page: "277" },
  { title: "Días de fiesta", dishes: "Hornazo de Salamanca, sopa de almendras, rosco de Reyes", count: "12 recetas", page: "302" },
];

export const realPages: { file: string; caption: string }[] = [
  { file: "mira-p003-4227a3e6.jpg", caption: "La carta de Conchi" },
  { file: "mira-p005-e626cb45.jpg", caption: "La despensa de Conchi" },
  { file: "mira-p022-343cf86e.jpg", caption: "Lentejas estofadas" },
  { file: "mira-p023-c1b00837.jpg", caption: "…y su página de receta" },
  { file: "mira-p216-477af860.jpg", caption: "Croquetas de cocido" },
  { file: "mira-p217-d87840c7.jpg", caption: "…y su página de receta" },
  { file: "mira-p243-5afd92ba.jpg", caption: "Flan de huevo" },
  { file: "mira-p244-441ca00e.jpg", caption: "…y su página de receta" },
  { file: "mira-p204-094f1a65.jpg", caption: "Torrijas" },
  { file: "mira-p205-6b08b4ac.jpg", caption: "…y su página de receta" },
  { file: "mira-p345-8feca384.jpg", caption: "Si algo sale mal: el índice de fallos" },
];

export const gifts: { file: string; title: string; text: string }[] = [
  {
    file: "regalo-1-6d2b37d6.jpg",
    title: "La guía de ahorro",
    text: "Cómo comprar mejor, aprovechar las sobras y gastar menos luz y gas. Con lo que cuesta cada plato.",
  },
  {
    file: "regalo-2-a22b9b9e.jpg",
    title: "El menú de 4 semanas",
    text: "Comida y cena para dos en otoño e invierno, con la lista de la compra de cada semana.",
  },
  {
    file: "regalo-3-73b70872.jpg",
    title: "El calendario de temporada",
    text: "Qué comprar cada mes, cuando suele estar más barato, y qué guisar con ello.",
  },
];

export const reviews: { quote: string; name: string; place: string }[] = [
  {
    quote: "“Me ha encantado. Muchas recetas me recuerdan a lo que cocinaba mi madre cuando éramos pequeños. Ya he hecho las lentejas y salieron buenísimas.”",
    name: "María del Carmen G.",
    place: "Ávila",
  },
  {
    quote: "“Por fin un recetario con comida normal, de la que hemos comido toda la vida. Sin ingredientes raros ni cosas difíciles de encontrar.”",
    name: "José Luis R.",
    place: "Salamanca",
  },
  {
    quote: "“Soy de un pueblo de Ávila y me ha hecho mucha ilusión encontrar recetas que se preparaban en mi casa. Me ha traído muy buenos recuerdos.”",
    name: "Teresa G.",
    place: "Arenas de San Pedro",
  },
  {
    quote: "“Mi abuela hacía unas patatas parecidas a las que salen aquí. Llevaba años intentando acordarme de cómo las preparaba. Qué alegría encontrarlas.”",
    name: "Rosario F.",
    place: "Talavera de la Reina",
  },
  {
    quote: "“Se lo regalé a mi hija porque siempre me pregunta cómo hago los platos de casa. Así puede ir aprendiendo sin tener que llamarme cada dos por tres.”",
    name: "Isabel C.",
    place: "Valladolid",
  },
  {
    quote: "“Lo que más me gusta es que son recetas que se pueden hacer cualquier día, con lo que tienes en casa. Nada de complicarse la vida. Así da gusto cocinar.”",
    name: "Carmen M.",
    place: "Zamora",
  },
  {
    quote: "“Hay platos que hacía mi madre cuando éramos pequeños y que ya casi no se ven. Me ha encantado volver a encontrar esas recetas explicadas de forma tan sencilla.”",
    name: "Antonio G.",
    place: "Valladolid",
  },
  {
    quote: "“Tengo 68 años y llevo toda la vida cocinando, pero siempre viene bien recordar algún truquillo. Hay recetas muy buenas y otras que tenía completamente olvidadas.”",
    name: "Pilar S.",
    place: "Toledo",
  },
  {
    quote: "“Se agradece encontrar un recetario de los de antes, con platos de cuchara, guisos y comidas de toda la vida. Además, está todo explicado sin complicaciones.”",
    name: "Mercedes R.",
    place: "Cuenca",
  },
];

/* Titles and questions keep the source's non-breaking spaces ( ), which control their line breaks. */
export const steps: { title: string; text: string }[] = [
  { title: "Compra de forma segura", text: "Pulsa el botón y se abre la página de pago. Paga con tarjeta o PayPal." },
  { title: "Descárgalo al momento", text: "Al terminar aparece el botón de descarga, y te llega también un correo con el enlace." },
  { title: "Úsalo cuando quieras", text: "En el móvil, la tableta o el ordenador, o imprímelo en casa." },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Nunca he comprado nada por internet, ¿es difícil?",
    a: "No. Pulsas el botón de comprar y se abre la página de pago: pones tu correo, eliges tarjeta o PayPal y pagas. Al momento aparece el botón para descargar el libro, y te llega también un correo con el enlace.",
  },
  {
    q: "¿Cómo lo recibo después de pagar?",
    a: "Nada más pagar, en la misma ventana aparece el botón para descargarlo. Además te llega un correo con el enlace, para que lo tengas guardado y lo puedas descargar siempre que quieras.",
  },
  {
    q: "¿Qué es exactamente lo que recibo?",
    a: "Un libro digital en PDF con las 100 recetas, la chuleta de la cocina (una hoja con los tiempos y medidas que más se usan) y tres regalos, también en PDF: la guía de ahorro, el menú de 4 semanas con su lista de la compra y el calendario de temporada. Se lee en el teléfono, la tableta o el ordenador, y se puede imprimir en casa.",
  },
  {
    q: "¿Cómo lo abro en el móvil?",
    a: "Al terminar de pagar, toca el botón de descarga y el libro se guarda en el teléfono, normalmente en la carpeta de «Descargas» o «Archivos». Después solo tienes que tocarlo para abrirlo, como abrirías una foto.",
  },
  {
    q: "¿Puedo regalárselo a mi madre o a mi padre?",
    a: "Sí. Cómpralo tú y reenvíale el correo con el enlace de descarga, o ábreselo tú mismo en su móvil o su tableta.",
  },
  {
    q: "¿Lo puedo imprimir?",
    a: "Sí, el libro está pensado también para imprimirse en casa, entero o receta a receta, en cualquier impresora normal.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Con tarjeta o PayPal. El cobro lo gestiona Payhip, una plataforma de pagos segura: nosotros nunca vemos los datos de tu tarjeta.",
  },
];
