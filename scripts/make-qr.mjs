import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

const TARGET_URL = 'https://mahendramainali5-coder.github.io/kpop-beyond-music/';
const VIDEO_URL = 'https://mahendramainali5-coder.github.io/kpop-beyond-music/#/documentary';
const deliverablesDir = path.resolve('deliverables');
const publicAssetsDir = path.resolve('public/assets');

fs.mkdirSync(deliverablesDir, { recursive: true });
fs.mkdirSync(publicAssetsDir, { recursive: true });

async function generatePair(url, baseName) {
  // High error correction ('H') + generous 4-module quiet zone for crisp print scanning
  const svgStr = await QRCode.toString(url, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 4,
    width: 600,
    color: { dark: '#080B14', light: '#FFFFFF' },
  });

  fs.writeFileSync(path.join(deliverablesDir, `${baseName}.svg`), svgStr, 'utf8');
  fs.writeFileSync(path.join(publicAssetsDir, `${baseName}.svg`), svgStr, 'utf8');

  await QRCode.toFile(path.join(deliverablesDir, `${baseName}.png`), url, {
    errorCorrectionLevel: 'H',
    margin: 4,
    width: 1200,
    color: { dark: '#080B14', light: '#FFFFFF' },
  });
}

await generatePair(TARGET_URL, 'qr-code');
await generatePair(VIDEO_URL, 'qr-video');

console.log('Generated QR SVG & PNG pairs for:');
console.log(' - Website:', TARGET_URL);
console.log(' - Documentary Video:', VIDEO_URL);
