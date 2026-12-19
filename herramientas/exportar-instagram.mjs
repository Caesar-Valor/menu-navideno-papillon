/* Exporta las piezas de Instagram a la carpeta instagram/ a partir de herramientas/instagram.html
   Primera vez:  npm install  y  npx playwright install chromium
   Después, cada vez que cambies precios, fotos o fechas:  npm run instagram */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const plantilla = new URL("instagram.html", import.meta.url).href;
const salida = new URL("../instagram/", import.meta.url);
await mkdir(salida, { recursive: true });

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 }, reducedMotion: "reduce" });
pagina.on("pageerror", (e) => { throw e; });
await pagina.goto(plantilla);
for (const nombre of await pagina.evaluate(() => NOMBRES)) {
  await pagina.goto(`${plantilla}?pieza=${nombre}`, { waitUntil: "networkidle" });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.locator(".lienzo").screenshot({ path: fileURLToPath(new URL(`${nombre}.jpg`, salida)), type: "jpeg", quality: 95 });
  console.log("✓", nombre);
}
if (await pagina.evaluate(() => !dato("fechaLimite24") && !dato("fechaLimite31")))
  console.warn("OJO: faltan las fechas límite en config.js; la historia de últimos días salió sin fecha.");
await navegador.close();
