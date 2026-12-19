/* PRODUCTOS · cambia aquí textos, precios y fotos sin tocar el diseño.
   precio: solo el número, sin comas (1300 se muestra como RD$1,300). */
window.PRODUCTOS = [
  {
    id: "pan-de-jamon",
    nombre: "Pan de jamón",
    descripcion: "Masa enrollada con jamón planchado, tocineta, pasas y aceitunas.",
    precio: 1300,
    rendimiento: "Rinde de 12 a 14 rebanadas.",
    foto: "img/pan-de-jamon.webp", // PROVISIONAL: recorte del menú, reemplazar
    alt: "Pan de jamón cortado sobre una tabla de madera, con el relleno de jamón, pasas y aceitunas a la vista",
  },
  {
    id: "chocopan",
    nombre: "Chocopan",
    descripcion: "Deliciosa masa dulce con toques de naranja, chips de chocolate y topping glasé.",
    precio: 550,
    rendimiento: "Pan en molde.",
    foto: "img/chocopan.webp", // PROVISIONAL: recorte del menú, reemplazar
    alt: "Rebanadas de Chocopan con trozos de chocolate y glasé blanco por encima",
  },
  {
    id: "tarta",
    nombre: "Tarta",
    descripcion: "Base de masa sablé, rellena de:",
    // El cliente elige una de estas opciones
    opciones: ["Puerro, queso y tocineta", "Pollo a las especias"],
    precio: 1300,
    rendimiento: "Rinde de 6 a 8 trozos.",
    foto: "img/tarta.webp", // PROVISIONAL: recorte del menú, reemplazar
    alt: "Tarta salada dorada con un trozo cortado que deja ver el relleno cremoso",
  },
  {
    id: "lasana",
    nombre: "Lasaña de la abuela",
    // Cómo se parte el nombre en el título: la segunda parte va más pequeña y en verde
    titulo: ["Lasaña", "de la abuela"],
    etiqueta: "New!",
    descripcion: "Deliciosa lasaña en capas de sabores, una receta familiar con la que queremos honrar el legado culinario.",
    precio: 1500,
    rendimiento: "Rinde de 4 a 6 trozos.",
    foto: "img/lasana.webp", // PROVISIONAL: recorte del menú, reemplazar
    alt: "Lasaña recién horneada con queso gratinado y dorado",
  },
];
