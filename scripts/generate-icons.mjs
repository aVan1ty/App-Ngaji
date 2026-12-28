import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

// 1. Favicon SVG monogram huruf Alif dengan hamzah di bingkai emerald
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="2" y="2" width="60" height="60" rx="16" fill="#0F766E"/>
  <rect x="7" y="7" width="50" height="50" rx="12" fill="none" stroke="#5EEAD4" stroke-width="1.5" stroke-opacity="0.55"/>
  <rect x="29" y="25" width="6" height="25" rx="3" fill="#FAF7F2"/>
  <path d="M26 20c0-3 2.5-5 6-5 2 0 3.5 1 4.2 2.4h-2.9c-.4-.4-.9-.6-1.5-.6-1.6 0-2.6.9-2.6 2.2 0 1.3.9 2.1 2.6 2.1h5.1v2.8H26.4v-1.2c0-1 .5-1.9 1.4-2.4-.9-.3-1.8-.9-1.8-2.3z" fill="#FBBF24"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');

// Helper CRC32 & PNG encoder murni tanpa dependency native
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createIconPng(size) {
  const width = size;
  const height = size;
  const raw = Buffer.alloc((width * 4 + 1) * height);

  const bgR = 0x0f, bgG = 0x76, bgB = 0x6e; // #0F766E emerald
  const borderR = 0x5e, borderG = 0xea, borderB = 0xd4; // #5EEAD4 subtle inner frame
  const inkR = 0xfa, inkG = 0xf7, inkB = 0xf2; // #FAF7F2 warm paper Alif
  const goldR = 0xfb, goldG = 0xbf, goldB = 0x24; // #FBBF24 hamzah accent

  const pad = size * 0.11;
  const innerRadius = size * 0.18;

  function insideRoundedRect(x, y, x0, y0, w, h, r) {
    const cx = Math.min(Math.max(x, x0 + r), x0 + w - r);
    const cy = Math.min(Math.max(y, y0 + r), y0 + h - r);
    const dx = x - cx;
    const dy = y - cy;
    return dx * dx + dy * dy <= r * r;
  }

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < width; x++) {
      let r = bgR, g = bgG, b = bgB, a = 255;

      // Garis bingkai mushaf halus di bagian dalam ikon
      const inOuter = insideRoundedRect(x, y, pad, pad, size - pad * 2, size - pad * 2, innerRadius);
      const t = Math.max(2, size * 0.018);
      const inInner = insideRoundedRect(x, y, pad + t, pad + t, size - (pad + t) * 2, size - (pad + t) * 2, innerRadius - t * 0.7);
      if (inOuter && !inInner) {
        r = Math.round(bgR * 0.45 + borderR * 0.55);
        g = Math.round(bgG * 0.45 + borderG * 0.55);
        b = Math.round(bgB * 0.45 + borderB * 0.55);
      }

      // Batang huruf Alif vertikal
      const nx = x / size;
      const ny = y / size;
      if (insideRoundedRect(nx, ny, 0.455, 0.39, 0.09, 0.39, 0.042)) {
        r = inkR; g = inkG; b = inkB;
      }

      // Bentuk hamzah geometris hangat di atas Alif
      const inHamzahTop = (nx - 0.505) ** 2 / (0.08 ** 2) + (ny - 0.285) ** 2 / (0.055 ** 2) <= 1;
      const inHamzahHole = (nx - 0.525) ** 2 / (0.045 ** 2) + (ny - 0.288) ** 2 / (0.028 ** 2) <= 1;
      const inHamzahBase = insideRoundedRect(nx, ny, 0.425, 0.315, 0.165, 0.036, 0.015);
      if ((inHamzahTop && !inHamzahHole) || inHamzahBase) {
        r = goldR; g = goldG; b = goldB;
      }

      const idx = rowStart + 1 + x * 4;
      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = a;
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

fs.writeFileSync(path.join(publicDir, 'pwa-192.png'), createIconPng(192));
fs.writeFileSync(path.join(publicDir, 'pwa-512.png'), createIconPng(512));
console.log('Generated public/favicon.svg, public/pwa-192.png, public/pwa-512.png');
