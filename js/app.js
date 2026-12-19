(() => {
  const $ = (id) => document.getElementById(id);
  const CLAVE = "papillon-navidad-2026";
  const MAXIMO = 50;

  /* ── Pedido: { "tarta|Pollo a las especias": 1, "chocopan|": 2 } ── */
  const clave = (p, opcion = "") => `${p.id}|${opcion}`;
  const validas = new Set(PRODUCTOS.flatMap((p) => (p.opciones || [""]).map((o) => clave(p, o))));
  let pedido = {};
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE)) || {};
    for (const [k, n] of Object.entries(guardado))
      if (validas.has(k) && Number.isInteger(n) && n > 0 && n <= MAXIMO) pedido[k] = n;
  } catch {}

  const lineas = () =>
    PRODUCTOS.flatMap((p) =>
      (p.opciones || [""])
        .map((opcion) => ({ p, opcion, n: pedido[clave(p, opcion)] || 0 }))
        .filter((l) => l.n));
  const nombreLinea = (l) => l.p.nombre + (l.opcion ? ` (${l.opcion})` : "");
  const total = () => lineas().reduce((s, l) => s + l.n * l.p.precio, 0);

  function cambiar(p, opcion, delta) {
    const k = clave(p, opcion);
    const n = Math.min(MAXIMO, Math.max(0, (pedido[k] || 0) + delta));
    if (n) pedido[k] = n;
    else delete pedido[k];
    try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch {}
    $("anuncio").textContent = `${nombreLinea({ p, opcion })}: ${n}. Total ${dinero(total())}`;
    pintar();
  }

  function contador(nombre, alCambiar) {
    const menos = el("button", { type: "button", "aria-label": `Quitar ${nombre}` }, "−");
    const numero = el("output", {}, "0");
    const mas = el("button", { type: "button", "aria-label": `Agregar ${nombre}` }, "+");
    menos.onclick = () => alCambiar(-1);
    mas.onclick = () => alCambiar(1);
    const caja = el("div", { class: "contador" }, menos, numero, mas);
    caja.poner = (n) => {
      numero.textContent = n;
      menos.disabled = n === 0;
      mas.disabled = n >= MAXIMO;
      caja.classList.toggle("activo", n > 0);
    };
    return caja;
  }

  /* ── Tarjetas ── */
  const refrescos = PRODUCTOS.map((p, i) => {
    let elegida = p.opciones ? null : "";
    const error = el("p", { class: "error", role: "alert", hidden: true }, "Elige el relleno.");
    const cuenta = contador(p.nombre, (d) => {
      if (elegida === null) {
        error.hidden = false;
        opciones.querySelector("input").focus();
        return;
      }
      cambiar(p, elegida, d);
    });

    const marcas = {};
    let opciones = null;
    if (p.opciones) {
      opciones = el("fieldset", { class: "opciones" }, el("legend", { class: "oculto" }, "Relleno"));
      p.opciones.forEach((o, j) => {
        const radio = el("input", { type: "radio", name: `opcion-${p.id}`, value: o });
        radio.onchange = () => { elegida = o; error.hidden = true; refrescar(); };
        marcas[o] = el("span", { class: "marca" });
        opciones.append(el("label", {}, radio, el("span", {}, `${j + 1}. ${o}`), marcas[o]));
      });
    }

    $("productos").append(
      el("article", { class: "producto" },
        el("div", { class: "foto" },
          el("div", { class: "marco" },
            el("img", { src: p.foto, alt: p.alt, width: 564, height: 451, loading: i ? "lazy" : "eager", decoding: "async" })),
          p.etiqueta ? el("span", { class: "etiqueta", lang: "en" }, p.etiqueta) : null),
        el("div", { class: "info" },
          tituloProducto(p),
          el("p", { class: "descripcion" }, p.descripcion),
          opciones, opciones && error,
          el("div", { class: "compra" },
            el("p", { class: "precio" }, el("strong", {}, dinero(p.precio)), el("span", {}, p.rendimiento)),
            cuenta))));

    function refrescar() {
      cuenta.poner(elegida === null ? 0 : pedido[clave(p, elegida)] || 0);
      for (const o in marcas) {
        const n = pedido[clave(p, o)];
        marcas[o].textContent = n ? `× ${n}` : "";
      }
    }
    return refrescar;
  });

  /* ── Las fotos aparecen la primera vez que se ven ── */
  const vigia = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visto");
    vigia.unobserve(e.target);
  }), { threshold: 0.25 });
  document.querySelectorAll(".marco").forEach((m) => vigia.observe(m));

  /* ── Barra y resumen del pedido ── */
  const dialogo = $("pedido");
  const filas = new Map();

  function pintar() {
    refrescos.forEach((f) => f());
    const ls = lineas();
    const n = ls.reduce((s, l) => s + l.n, 0);
    $("barra").hidden = n === 0;
    document.body.classList.toggle("con-barra", n > 0);
    $("barra-cantidad").textContent = `${n} ${n === 1 ? "producto" : "productos"}`;
    $("barra-total").textContent = $("total").textContent = dinero(total());

    // Se actualizan las filas sin recrearlas, para no perder el foco al tocar − o +
    const vivas = new Set();
    ls.forEach((l) => {
      const k = clave(l.p, l.opcion);
      vivas.add(k);
      if (!filas.has(k)) {
        const cuenta = contador(nombreLinea(l), (d) => cambiar(l.p, l.opcion, d));
        const precio = el("span", { class: "linea-precio" });
        const fila = el("li", {},
          el("span", { class: "linea-nombre" }, l.p.nombre, l.opcion ? el("small", {}, l.opcion) : null, precio), cuenta);
        filas.set(k, { fila, cuenta, precio });
      }
      const f = filas.get(k);
      f.cuenta.poner(l.n);
      f.precio.textContent = dinero(l.n * l.p.precio);
    });
    for (const [k, f] of filas) if (!vivas.has(k)) { f.fila.remove(); filas.delete(k); }
    ls.forEach((l, i) => {
      const { fila } = filas.get(clave(l.p, l.opcion));
      if ($("lineas").children[i] !== fila) $("lineas").insertBefore(fila, $("lineas").children[i] || null);
    });
    if (!n && dialogo.open) dialogo.close();
  }

  /* Fechas: cada una deja de ofrecerse cuando termina su entrega (3 P.M., hora dominicana) */
  const FECHAS = [
    { texto: "24 de diciembre", fin: "2026-12-24T15:00:00-04:00" },
    { texto: "31 de diciembre", fin: "2026-12-31T15:00:00-04:00" },
  ];
  FECHAS.filter((f) => Date.now() < Date.parse(f.fin)).forEach((f) => {
    const radio = el("input", { type: "radio", name: "entrega", value: f.texto });
    radio.onchange = () => ($("error-entrega").hidden = true);
    $("fechas").append(el("label", {}, radio, el("span", {}, f.texto)));
  });

  $("barra").onclick = () => dialogo.showModal();
  $("cerrar").onclick = () => dialogo.close();
  dialogo.onclick = (e) => { if (e.target === dialogo) dialogo.close(); };
  $("nombre").oninput = () => {
    $("error-nombre").hidden = true;
    $("nombre").removeAttribute("aria-invalid");
  };

  /* ── Envío por WhatsApp ── */
  const numero = dato("whatsapp").replace(/\D/g, "");
  $("enviar").disabled = !numero;
  $("aviso-dev").hidden = !!numero || !enDesarrollo;

  function mensaje(nombre, entrega) {
    return [
      "Hola Papillon 🦋, quiero encargar:",
      ...lineas().map((l) => `• ${l.n} ${nombreLinea(l)} — ${dinero(l.n * l.p.precio)}`),
      `Total: ${dinero(total())}`,
      `Entrega: ${entrega}`,
      `Nombre: ${nombre}`,
    ].join("\n");
  }

  $("form-pedido").onsubmit = (e) => {
    e.preventDefault();
    if (!numero) return;
    const nombre = $("nombre").value.trim().replace(/\s+/g, " ");
    const entrega = document.querySelector('input[name="entrega"]:checked')?.value;
    $("error-nombre").hidden = !!nombre;
    $("error-entrega").hidden = !!entrega;
    if (!nombre) { $("nombre").setAttribute("aria-invalid", "true"); $("nombre").focus(); }
    if (!entrega) document.querySelector('input[name="entrega"]')?.focus();
    if (!nombre || !entrega) return;
    // Misma pestaña: los navegadores internos de Instagram bloquean las ventanas nuevas
    location.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje(nombre, entrega))}`;
  };

  /* ── Cómo pedir: solo los datos que ya están llenos ── */
  const agregar = (titulo, contenido) =>
    contenido && $("datos").append(el("div", {}, el("dt", {}, titulo), el("dd", {}, contenido)));
  agregar("Encargos para el 24", dato("fechaLimite24") && `Hasta el ${dato("fechaLimite24").replace(/^(hasta )?el /i, "")}`);
  agregar("Encargos para el 31", dato("fechaLimite31") && `Hasta el ${dato("fechaLimite31").replace(/^(hasta )?el /i, "")}`);
  agregar("Entrega", dato("modalidadEntrega"));
  const mapa = /^https?:\/\//.test(dato("mapsUrl")) && dato("mapsUrl");
  agregar("Dirección", mapa
    ? el("a", { href: mapa, target: "_blank", rel: "noopener" }, dato("direccion") || "Ver en el mapa")
    : dato("direccion"));
  agregar("Formas de pago", dato("formasDePago"));
  $("datos").hidden = !$("datos").children.length;

  if (dato("instagram")) $("instagram").href = dato("instagram");
  else $("instagram").hidden = true;

  pintar();
})();
