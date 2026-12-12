import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

const TARGET_URL = 'https://mahendramainali5-coder.github.io/kpop-beyond-music/';
const deliverablesDir = path.resolve('deliverables');
const publicAssetsDir = path.resolve('public/assets');

fs.mkdirSync(deliverablesDir, { recursive: true });
fs.mkdirSync(publicAssetsDir, { recursive: true });

// High error correction ('H') + generous 4-module quiet zone for crisp print scanning
const svgStr = await QRCode.toString(TARGET_URL, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 4,
  width: 600,
  color: { dark: '#080B14', light: '#FFFFFF' },
});

fs.writeFileSync(path.join(deliverablesDir, 'qr-code.svg'), svgStr, 'utf8');
fs.writeFileSync(path.join(publicAssetsDir, 'qr-code.svg'), svgStr, 'utf8');

await QRCode.toFile(path.join(deliverablesDir, 'qr-code.png'), TARGET_URL, {
  errorCorrectionLevel: 'H',
  margin: 4,
  width: 1200,
  color: { dark: '#080B14', light: '#FFFFFF' },
});

console.log('Generated QR SVG & PNG for:', TARGET_URL);
