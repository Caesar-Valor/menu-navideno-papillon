/* Utilidades compartidas por index.html y resumen.html */
const dinero = (n) => "RD$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* Devuelve el dato de config.js, o "" si está vacío o pendiente */
const dato = (campo) => {
  const v = String(window.CONFIG?.[campo] ?? "").trim();
  return v.toUpperCase().includes("PENDIENTE") ? "" : v;
};

const enDesarrollo = ["", "localhost", "127.0.0.1"].includes(location.hostname);

/* Crea un elemento: el("p", { class: "x" }, "texto", otroElemento) */
const el = (etiqueta, atributos = {}, ...hijos) => {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(atributos)) {
    if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...hijos.filter((h) => h != null));
  return e;
};

/* Título del producto, con la segunda parte más pequeña si la tiene */
const tituloProducto = (p, etiqueta = "h2") =>
  p.titulo
    ? el(etiqueta, {}, p.titulo[0] + " ", el("small", {}, p.titulo[1]))
    : el(etiqueta, {}, p.nombre);
