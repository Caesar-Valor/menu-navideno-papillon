/* Genera qr-menu.svg y qr-menu.png, y pone el enlace en config.js y en las etiquetas para compartir.
   1. Escribe aquí abajo el enlace definitivo del menú.
   2. Ejecuta:  npm install  (solo la primera vez)  y luego  npm run qr                              */
const URL_MENU = "https://caesar-valor.github.io/menu-navideno-papillon/"; // ← enlace definitivo

import { readFile, writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const raiz = new URL("../", import.meta.url);
const enlace = new URL(URL_MENU).href;
const provisional = /USUARIO|REPOSITORIO/.test(URL_MENU);

const opciones = { errorCorrectionLevel: "Q", margin: 4, color: { dark: "#4A2608", light: "#FFFFFF" } };
await writeFile(new URL("qr-menu.svg", raiz), await QRCode.toString(enlace, { ...opciones, type: "svg" }));
await writeFile(new URL("qr-menu.png", raiz), await QRCode.toBuffer(enlace, { ...opciones, width: 1200 }));

async function cambiar(archivo, pares) {
  const ruta = new URL(archivo, raiz);
  let texto = await readFile(ruta, "utf8");
  for (const [patron, valor] of pares) {
    if (!patron.test(texto)) throw new Error(`No encontré ${patron} en ${archivo}`);
    texto = texto.replace(patron, (_, antes, despues) => antes + valor + despues);
  }
  await writeFile(ruta, texto);
}
await cambiar("config.js", [[/(urlMenu: ")[^"]*(")/, provisional ? "[PENDIENTE]" : enlace]]);
await cambiar("index.html", [
  [/(property="og:url" content=")[^"]*(")/, provisional ? "" : enlace],
  [/(property="og:image" content=")[^"]*(")/, provisional ? "img/og-portada.jpg" : new URL("img/og-portada.jpg", enlace).href],
]);

console.log(`QR generado → ${enlace}`);
if (provisional) console.warn("OJO: es un enlace de ejemplo. No imprimas este QR; pon el enlace real en URL_MENU y vuelve a ejecutar.");
