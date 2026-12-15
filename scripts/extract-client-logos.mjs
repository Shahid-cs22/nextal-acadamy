import fs from 'node:fs';
import path from 'node:path';
import * as mupdf from 'mupdf';

const PDF_PATH = path.resolve('Nextal Portfolio v2 .pdf');
const OUT_DIR = path.resolve('public/assets/clients');

function isNonWhite(pixels, width, x, y, channels, threshold = 242) {
  const idx = (y * width + x) * channels;
  return pixels[idx] < threshold || pixels[idx + 1] < threshold || pixels[idx + 2] < threshold;
}

function findSegments(counts, minLen = 8, mergeGap = 14) {
  const segments = [];
  let start = -1;
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] > 0) {
      if (start === -1) start = i;
    } else if (start !== -1) {
      if (i - start >= minLen) segments.push([start, i - 1]);
      start = -1;
    }
  }
  if (start !== -1 && counts.length - start >= minLen) {
    segments.push([start, counts.length - 1]);
  }

  const merged = [];
  for (const seg of segments) {
    if (merged.length > 0 && seg[0] - merged[merged.length - 1][1] <= mergeGap) {
      merged[merged.length - 1][1] = seg[1];
    } else {
      merged.push([...seg]);
    }
  }
  return merged;
}

function cropPixmapToPng(srcPixels, srcW, channels, x0, y0, x1, y1, pad = 10) {
  const cx0 = Math.max(0, x0 - pad);
  const cy0 = Math.max(0, y0 - pad);
  const cx1 = Math.min(srcW - 1, x1 + pad);
  const cy1 = y1 + pad;
  const cw = cx1 - cx0 + 1;
  const ch = cy1 - cy0 + 1;

  const out = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [0, 0, cw, ch], false);
  const outPixels = out.getPixels();
  outPixels.fill(255);

  for (let y = 0; y < ch; y++) {
    const sy = cy0 + y;
    for (let x = 0; x < cw; x++) {
      const sx = cx0 + x;
      const sIdx = (sy * srcW + sx) * channels;
      const dIdx = (y * cw + x) * 3;
      outPixels[dIdx] = srcPixels[sIdx];
      outPixels[dIdx + 1] = srcPixels[sIdx + 1];
      outPixels[dIdx + 2] = srcPixels[sIdx + 2];
    }
  }
  return out.asPNG();
}

function tightenBox(pixels, w, channels, x0, y0, x1, y1) {
  let tx0 = x1;
  let tx1 = x0;
  let ty0 = y1;
  let ty1 = y0;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (isNonWhite(pixels, w, x, y, channels)) {
        if (x < tx0) tx0 = x;
        if (x > tx1) tx1 = x;
        if (y < ty0) ty0 = y;
        if (y > ty1) ty1 = y;
      }
    }
  }
  return [tx0, ty0, tx1, ty1];
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const f of fs.readdirSync(OUT_DIR)) {
    fs.unlinkSync(path.join(OUT_DIR, f));
  }

  const data = fs.readFileSync(PDF_PATH);
  const doc = mupdf.Document.openDocument(data, 'application/pdf');
  const page = doc.loadPage(1);
  const pixmap = page.toPixmap(
    mupdf.Matrix.scale(2.5, 2.5),
    mupdf.ColorSpace.DeviceRGB,
    false,
    true
  );

  const w = pixmap.getWidth();
  const h = pixmap.getHeight();
  const channels = pixmap.getNumberOfComponents();
  const pixels = pixmap.getPixels();

  const scanTop = 1080;
  const scanBottom = Math.floor(h * 0.94);
  const marginX = Math.floor(w * 0.04);

  const rowCounts = new Array(h).fill(0);
  for (let y = scanTop; y < scanBottom; y++) {
    let cnt = 0;
    for (let x = marginX; x < w - marginX; x++) {
      if (isNonWhite(pixels, w, x, y, channels)) cnt++;
    }
    rowCounts[y] = cnt;
  }

  const rowBands = findSegments(rowCounts, 12, 8);
  let logoIndex = 0;

  for (let rIdx = 0; rIdx < rowBands.length; rIdx++) {
    const [ry0, ry1] = rowBands[rIdx];
    const isBottomTableRow = rIdx === rowBands.length - 1;

    if (!isBottomTableRow) {
      const colCounts = new Array(w).fill(0);
      for (let x = marginX; x < w - marginX; x++) {
        let cnt = 0;
        for (let y = ry0; y <= ry1; y++) {
          if (isNonWhite(pixels, w, x, y, channels)) cnt++;
        }
        colCounts[x] = cnt;
      }
      const colBands = findSegments(colCounts, 15, 16);
      for (const [cx0, cx1] of colBands) {
        const [tx0, ty0, tx1, ty1] = tightenBox(pixels, w, channels, cx0, ry0, cx1, ry1);
        if (tx1 <= tx0 || ty1 <= ty0) continue;
        logoIndex++;
        const png = cropPixmapToPng(pixels, w, channels, tx0, ty0, tx1, ty1, 10);
        fs.writeFileSync(path.join(OUT_DIR, `logo-${String(logoIndex).padStart(2, '0')}.png`), png);
      }
    } else {
      // Bottom row is a 6-column bordered table: find vertical border lines & crop inside each cell
      const innerY0 = ry0 + 14;
      const innerY1 = ry1 - 14;
      const tableLeft = 127;
      const tableRight = 1367;
      const cellCount = 6;
      const cellWidth = (tableRight - tableLeft) / cellCount;

      for (let c = 0; c < cellCount; c++) {
        const cx0 = Math.round(tableLeft + c * cellWidth) + 16;
        const cx1 = Math.round(tableLeft + (c + 1) * cellWidth) - 16;
        const [tx0, ty0, tx1, ty1] = tightenBox(pixels, w, channels, cx0, innerY0, cx1, innerY1);
        if (tx1 <= tx0 || ty1 <= ty0) continue;
        logoIndex++;
        const png = cropPixmapToPng(pixels, w, channels, tx0, ty0, tx1, ty1, 10);
        fs.writeFileSync(path.join(OUT_DIR, `logo-${String(logoIndex).padStart(2, '0')}.png`), png);
      }
    }
  }

  console.log(`Total extracted logos: ${logoIndex}`);
}

main();
