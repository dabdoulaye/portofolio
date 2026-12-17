// Génère les images PNG (Open Graph, icônes) à partir de SVG, avec sharp (fourni par Astro).
// Usage : npm run og
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="85%" cy="10%" r="60%"><stop offset="0" stop-color="#7c5cff" stop-opacity=".75"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="5%" cy="100%" r="55%"><stop offset="0" stop-color="#2fd3c1" stop-opacity=".5"/><stop offset="1" stop-color="#2fd3c1" stop-opacity="0"/></radialGradient>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#9b84ff"/><stop offset="1" stop-color="#5ee6d6"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0d0d12"/>
  <rect width="1200" height="630" fill="url(#a)"/>
  <rect width="1200" height="630" fill="url(#b)"/>
  <rect x="80" y="80" width="72" height="72" rx="18" fill="url(#g)"/>
  <text x="116" y="128" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="800" text-anchor="middle" fill="#111118">AD</text>
  <text x="80" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="700" fill="#f5f5fa" letter-spacing="-3">Abdoulaye Diallo</text>
  <text x="80" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="500" fill="url(#g)">Senior Software Engineer · Freelance</text>
  <text x="80" y="540" font-family="Consolas, monospace" font-size="24" fill="#a3a3b5">Architecture · Full-stack · Interoperability</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
const icon = await readFile('public/favicon.svg');
await sharp(icon, { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(icon, { density: 1200 }).resize(512, 512).png().toFile('public/icon-512.png');
console.log('OG image and icons generated.');

// Texture de grain : une petite image statique, bien moins coûteuse qu'un filtre SVG.
const size = 128;
const px = Buffer.alloc(size * size * 2);
for (let i = 0; i < size * size; i++) {
  px[i * 2] = Math.random() * 255;
  px[i * 2 + 1] = 255;
}
await sharp(px, { raw: { width: size, height: size, channels: 2 } }).png({ compressionLevel: 9 }).toFile('public/noise.png');
console.log('Noise texture generated.');
