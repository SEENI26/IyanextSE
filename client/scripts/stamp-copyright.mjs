// Writes IYANEXT copyright details into JPEG files as EXIF metadata (Artist and Copyright), without
// re-encoding the picture: the image data is copied byte for byte. Files that already carry EXIF
// are left alone, so the script can be run again safely.
//
// Usage: node scripts/stamp-copyright.mjs public/images/billing public/images/boutique
// Only stamp images IYANEXT owns (its own product screenshots), not client or third-party images.
import fs from 'node:fs';
import path from 'node:path';

const ARTIST = 'IYANEXT';
const COPYRIGHT = `Copyright ${new Date().getFullYear()} IYANEXT. All rights reserved. https://iyanext.com`;

// A minimal big-endian TIFF block with two ASCII tags: Artist (0x013B) and Copyright (0x8298).
function exifSegment() {
  const tags = [[0x013b, ARTIST], [0x8298, COPYRIGHT]].map(([tag, text]) => [tag, Buffer.from(text + '\0', 'ascii')]);
  const ifdSize = 2 + tags.length * 12 + 4;
  let dataOffset = 8 + ifdSize;
  const head = Buffer.alloc(8 + ifdSize);
  head.write('MM', 0, 'ascii');
  head.writeUInt16BE(42, 2);
  head.writeUInt32BE(8, 4);
  head.writeUInt16BE(tags.length, 8);
  const data = [];
  tags.forEach(([tag, value], i) => {
    const at = 10 + i * 12;
    head.writeUInt16BE(tag, at);
    head.writeUInt16BE(2, at + 2); // ASCII
    head.writeUInt32BE(value.length, at + 4);
    head.writeUInt32BE(dataOffset, at + 8);
    data.push(value);
    dataOffset += value.length;
  });
  head.writeUInt32BE(0, 10 + tags.length * 12); // no next IFD
  const tiff = Buffer.concat([head, ...data]);
  const payload = Buffer.concat([Buffer.from('Exif\0\0', 'binary'), tiff]);
  const len = Buffer.alloc(2);
  len.writeUInt16BE(payload.length + 2);
  return Buffer.concat([Buffer.from([0xff, 0xe1]), len, payload]);
}

function stamp(file) {
  const buf = fs.readFileSync(file);
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return 'not a JPEG';
  // Walk the header segments: stop if EXIF exists; insert after APP0 (JFIF) when present.
  let pos = 2;
  let insertAt = 2;
  while (pos + 4 <= buf.length && buf[pos] === 0xff) {
    const marker = buf[pos + 1];
    if (marker === 0xda) break; // start of image data
    const size = buf.readUInt16BE(pos + 2);
    if (marker === 0xe1 && buf.toString('binary', pos + 4, pos + 10) === 'Exif\0\0') return 'already has EXIF';
    if (marker === 0xe0) insertAt = pos + 2 + size;
    pos += 2 + size;
  }
  fs.writeFileSync(file, Buffer.concat([buf.subarray(0, insertAt), exifSegment(), buf.subarray(insertAt)]));
  return 'stamped';
}

for (const dir of process.argv.slice(2)) {
  for (const name of fs.readdirSync(dir).filter((n) => /\.jpe?g$/i.test(n)).sort()) {
    const file = path.join(dir, name);
    console.log(`${stamp(file).padEnd(16)} ${file}`);
  }
}
