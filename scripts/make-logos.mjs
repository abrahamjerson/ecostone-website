// One-off: builds transparent logo files from the original PNGs (which have white backgrounds).
//   public/logo.png        dark text, for light backgrounds
//   public/logo-white.png  white text, for dark backgrounds / over photos
//   src/app/icon.png       favicon (blue square only)
//   src/app/apple-icon.png home-screen icon
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.resolve(ROOT, "..");

async function load(file) {
  const { data, info } = await sharp(path.join(SRC, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}

// Keep only the blue rounded square of the icon (inside x < xMax); everything else there becomes transparent.
// The white building lines touch the square's edge, so a flood fill would eat them; a rounded-rect mask does not.
function maskIcon({ data, w, h }, xMax = w) {
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < xMax; x++) {
    const i = (y * w + x) * 4;
    if (data[i + 2] > 140 && data[i] < 110) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const r = Math.round((x1 - x0) * 0.08);
  const inside = (x, y) => {
    const cx = Math.min(Math.max(x, x0 + r), x1 - r), cy = Math.min(Math.max(y, y0 + r), y1 - r);
    const d = Math.hypot(x - cx, y - cy);
    return Math.max(0, Math.min(1, r + 0.5 - d)); // anti-aliased corner
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < xMax; x++) {
    const i = (y * w + x) * 4;
    const a = x < x0 || x > x1 || y < y0 || y > y1 ? 0 : inside(x + 0.5, y + 0.5);
    data[i + 3] = Math.round(data[i + 3] * a);
  }
}

async function titleLogo(textRGB, out) {
  const img = await load("Logo with Title.png");
  const { data, w, h } = img;
  const ICON_END = 200; // the blue square sits left of x=200, the lettering to the right
  maskIcon(img, ICON_END);
  for (let y = 0; y < h; y++) {
    for (let x = ICON_END; x < w; x++) {
      const i = (y * w + x) * 4;
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      const alpha = Math.max(0, Math.min(255, Math.round((255 - lum) * 1.15)));
      data[i] = textRGB[0]; data[i + 1] = textRGB[1]; data[i + 2] = textRGB[2]; data[i + 3] = alpha;
    }
  }
  await sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 0 }).png({ compressionLevel: 9 }).toFile(path.join(ROOT, out));
}

await titleLogo([15, 22, 38], "public/logo.png");
await titleLogo([255, 255, 255], "public/logo-white.png");

const icon = await load("ECOSTONE Logo Only.png");
maskIcon(icon);
const iconPng = sharp(icon.data, { raw: { width: icon.w, height: icon.h, channels: 4 } }).trim({ threshold: 0 });
const iconBuf = await iconPng.png().toBuffer();
await sharp(iconBuf).resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(ROOT, "src/app/icon.png"));
await sharp(iconBuf).resize(180, 180, { fit: "contain", background: "#ffffff" }).flatten({ background: "#ffffff" }).png().toFile(path.join(ROOT, "src/app/apple-icon.png"));
await sharp(iconBuf).resize(128, 128, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(ROOT, "public/logo-icon.png"));
console.log("Logos written.");
