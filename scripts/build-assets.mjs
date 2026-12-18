import sharp from "sharp";
import fs from "fs";
const root = process.argv[2];
const sym = `${root}/public/brand/station-one-autos-symbol.webp`;
await sharp(sym).resize(512, 512).png().toFile(`${root}/public/icon.png`);
await sharp(sym).resize(180, 180).png().toFile(`${root}/public/apple-icon.png`);
// favicon.ico with embedded 32px and 16px PNGs
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(sym).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length; const dir = [];
sizes.forEach((s, i) => { const e = Buffer.alloc(16); e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(pngs[i].length, 8); e.writeUInt32LE(offset, 12); offset += pngs[i].length; dir.push(e); });
fs.writeFileSync(`${root}/public/favicon.ico`, Buffer.concat([header, ...dir, ...pngs]));
await sharp(`${root}/public/brand/station-one-autos-logo.webp`).png().toFile(`${root}/public/brand/station-one-autos-logo.png`);
// Open Graph image: authentic McLaren 570S photo, darkened, with the real logo.
const W = 1200, H = 630;
const photo = await sharp(`${root}/public/media/${process.argv[3]}`).resize(W, H, { fit: "cover", position: "attention" }).toBuffer();
const shade = Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#07080a" stop-opacity=".92"/><stop offset=".55" stop-color="#07080a" stop-opacity=".55"/><stop offset="1" stop-color="#07080a" stop-opacity=".1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>
<text x="64" y="380" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#f3f1ec">Luxury car repair,</text>
<text x="64" y="448" font-family="Arial, Helvetica, sans-serif" font-size="58" font-weight="700" fill="#f3f1ec">done properly.</text>
<rect x="64" y="490" width="72" height="3" fill="#c9a46a"/>
<text x="64" y="540" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#c8c8c8" letter-spacing="2">AL QUOZ INDUSTRIAL AREA 1 · DUBAI</text></svg>`);
const logo = await sharp(`${root}/public/brand/station-one-autos-logo.webp`).resize(360).toBuffer();
await sharp(photo).composite([{ input: shade }, { input: logo, left: 56, top: 60 }]).jpeg({ quality: 84, mozjpeg: true }).toFile(`${root}/public/og/station-one-autos-og.jpg`);
console.log("ok");
