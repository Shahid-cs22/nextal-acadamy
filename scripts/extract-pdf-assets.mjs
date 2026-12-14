import fs from 'node:fs';
import path from 'node:path';
import * as mupdf from 'mupdf';

const PDF_PATH = path.resolve('Nextal Portfolio v2 .pdf');
const OUT_DIR = path.resolve('public/assets/pdf');
const PAGES_TO_RENDER = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const data = fs.readFileSync(PDF_PATH);
  const doc = mupdf.Document.openDocument(data, 'application/pdf');
  const totalPages = doc.countPages();
  console.log(`Loaded PDF (${totalPages} pages)`);

  for (const pageNum of PAGES_TO_RENDER) {
    if (pageNum > totalPages) continue;
    const page = doc.loadPage(pageNum - 1);
    const pixmap = page.toPixmap(
      mupdf.Matrix.scale(1.6, 1.6),
      mupdf.ColorSpace.DeviceRGB,
      false,
      true
    );
    const pngBuffer = pixmap.asPNG();
    const outPath = path.join(OUT_DIR, `page-${pageNum}.png`);
    fs.writeFileSync(outPath, pngBuffer);
    console.log(`Rendered page-${pageNum}.png (${pngBuffer.length} bytes)`);
  }
}

main();
