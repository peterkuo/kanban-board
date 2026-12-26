// Original Kanban board icon (3 calm vertical columns with card bars).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function uint32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([uint32(data.length), input, uint32(crc32(input))]);
}

function inRoundRect(x, y, rx, ry, rw, rh, rad) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = x < rx + rad ? rx + rad : x > rx + rw - rad ? rx + rw - rad : x;
  const cy = y < ry + rad ? ry + rad : y > ry + rh - rad ? ry + rh - rad : y;
  return Math.hypot(x - cx, y - cy) <= rad;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const bg = [0x2e, 0x5a, 0x47];
  const tray = [0x41, 0x70, 0x5b];
  const card = [0xf5, 0xf3, 0xec];
  const softCard = [0xdf, 0xe7, 0xe0];
  const colW = n * 0.21;
  const gap = n * 0.045;
  const startX = (n - (colW * 3 + gap * 2)) / 2;
  const topY = n * 0.21;
  const colHeights = [n * 0.58, n * 0.45, n * 0.34];
  const rad = n * 0.032;
  const cPad = colW * 0.14;
  const cw = colW - cPad * 2;
  const cr = n * 0.018;

  const cards = [
    [0, 0.04, 0.11, card],
    [0, 0.18, 0.14, card],
    [0, 0.35, 0.11, softCard],
    [1, 0.04, 0.13, card],
    [1, 0.20, 0.11, softCard],
    [2, 0.04, 0.11, card],
    [2, 0.18, 0.09, softCard]
  ];

  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    data[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      let color = bg;
      for (let c = 0; c < 3; c++) {
        const cx = startX + c * (colW + gap);
        if (inRoundRect(px, py, cx, topY, colW, colHeights[c], rad)) {
          color = tray;
          break;
        }
      }
      for (const [c, cyOff, ch, col] of cards) {
        const cx = startX + c * (colW + gap) + cPad;
        const cy = topY + n * cyOff;
        if (inRoundRect(px, py, cx, cy, cw, n * ch, cr)) {
          color = col;
          break;
        }
      }
      const p = rowOffset + 1 + x * 3;
      data[p] = color[0];
      data[p + 1] = color[1];
      data[p + 2] = color[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([uint32(n), uint32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated kanban-board icons (180, 192, 512).');
