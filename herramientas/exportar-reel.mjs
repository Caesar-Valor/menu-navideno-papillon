/* Exporta instagram/reel-menu-navideno.mp4 (1080×1920, 30 fps, sin audio) y su portada.
   Primera vez:  npm install  y  npx playwright install chromium
   Después:      npm run reel */
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import ffmpeg from "ffmpeg-static";
import { chromium } from "playwright";

const FPS = 30;
const PRECISO = "flags=accurate_rnd+full_chroma_int+full_chroma_inp+bicubic"; // conserva el crema exacto
const raiz = new URL("../", import.meta.url);
const salida = new URL("instagram/", raiz);
await mkdir(salida, { recursive: true });
const final = new URL("reel-menu-navideno.mp4", salida);
const temporal = new URL("reel-menu-navideno.nuevo.mp4", salida);

// Servidor local mínimo: la plantilla lee los SVG con fetch
const TIPOS = { html: "text/html", css: "text/css", js: "text/javascript", svg: "image/svg+xml", webp: "image/webp", woff2: "font/woff2" };
const servidor = createServer(async (pet, res) => {
  const ruta = new URL(pet.url, "http://x").pathname.slice(1);
  try {
    const datos = await readFile(new URL(ruta, raiz));
    res.writeHead(200, { "content-type": TIPOS[ruta.split(".").pop()] || "application/octet-stream" }).end(datos);
  } catch { res.writeHead(404).end(); }
}).listen(0, "127.0.0.1");
await once(servidor, "listening");

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
pagina.on("pageerror", (e) => { throw e; });
await pagina.goto(`http://127.0.0.1:${servidor.address().port}/herramientas/reel.html?exportar`);
await pagina.evaluate(() => listo);
const total = (await pagina.evaluate(() => DURACION)) * FPS;

const video = spawn(ffmpeg, ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-",
  "-vf", `scale=in_color_matrix=bt601:in_range=pc:${PRECISO},format=gbrp,scale=out_color_matrix=bt709:out_range=tv:${PRECISO},format=yuv420p`, "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-profile:v", "high",
  "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
  "-movflags", "+faststart", fileURLToPath(temporal)], { stdio: ["pipe", "inherit", "inherit"] });
const fin = once(video, "close");
for (let i = 0; i < total; i++) {
  await pagina.evaluate((t) => fotograma(t), i / FPS);
  const cuadro = await pagina.screenshot({ type: "jpeg", quality: 97 });
  if (i === Math.round(1.9 * FPS)) await writeFile(new URL("reel-portada.jpg", salida), cuadro);
  if (!video.stdin.write(cuadro)) await once(video.stdin, "drain");
  if (i % 90 === 0) console.log(`${i}/${total}`);
}
video.stdin.end();
const [codigo] = await fin;
await navegador.close();
servidor.close();
if (codigo) throw new Error(`ffmpeg terminó con error ${codigo}`);
try {
  await rename(temporal, final);
  console.log("✓ instagram/reel-menu-navideno.mp4");
} catch {
  console.warn("El video anterior está abierto. Ciérralo; el nuevo quedó en instagram/reel-menu-navideno.nuevo.mp4");
}
