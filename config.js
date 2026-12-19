/* ─────────────────────────────────────────────────────────────
   DATOS DEL MENÚ · Papillon
   Cambia cada "[PENDIENTE]" por el dato real, entre comillas.
   Lo que siga en "[PENDIENTE]" o vacío ("") NO se muestra al cliente.
   ───────────────────────────────────────────────────────────── */
window.CONFIG = {
  // Número de pedidos en formato internacional, solo dígitos. Ej.: "1809XXXXXXX"
  whatsapp: "18498813704",

  // Hasta cuándo se aceptan encargos para cada fecha. Ej.: "lunes 21 de diciembre"
  fechaLimite24: "[PENDIENTE]",
  fechaLimite31: "[PENDIENTE]",

  // Retiro en el local / delivery / ambos (y zonas o costo si aplica)
  modalidadEntrega: "[PENDIENTE]",

  // Dirección del local y enlace de Google Maps
  direccion: "[PENDIENTE]",
  mapsUrl: "[PENDIENTE]",

  // Ej.: "Transferencia, efectivo"
  formasDePago: "[PENDIENTE]",

  instagram: "https://www.instagram.com/papillon_pan/",

  // NO se edita a mano: la escribe herramientas/generar-qr.mjs
  urlMenu: "https://caesar-valor.github.io/menu-navideno-papillon/",
};
