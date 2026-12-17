// The Proud Little Baker — make.fun one-image entry.
// Copies the finished artwork (entry.png, next to this file) to the
// output location the bounty gate reads: /output/entry.png by default,
// or $MAKEFUN_OUTPUT_DIR/entry.png when that variable is set (for tests).
// No dependencies; plain Node.js.

const fs = require("fs");
const path = require("path");

const sourcePath = path.join(__dirname, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destinationPath = path.join(outputDir, "entry.png");

fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(sourcePath, destinationPath);

// --- Verification: the gate wants one PNG or JPEG, at most 1 MiB,
// --- exactly 1024x1024. Check the copy we just wrote, not the source.
const MAX_BYTES = 1024 * 1024;
const bytes = fs.readFileSync(destinationPath);

function fail(message) {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

if (bytes.length === 0) fail("output file is empty");
if (bytes.length > MAX_BYTES) {
  fail(`output is ${bytes.length} bytes, over the 1 MiB limit`);
}

const isPng =
  bytes.length >= 24 &&
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
  bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a &&
  bytes[6] === 0x1a && bytes[7] === 0x0a;
const isJpeg =
  bytes.length >= 3 &&
  bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

let format = null;
let width = null;
let height = null;

if (isPng) {
  format = "PNG";
  // IHDR is the first chunk: width and height are big-endian uint32
  // at byte offsets 16 and 20.
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
} else if (isJpeg) {
  format = "JPEG";
  // Walk JPEG markers until a start-of-frame segment carries the size.
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    const segmentLength = bytes.readUInt16BE(offset + 2);
    const isStartOfFrame =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 &&
      marker !== 0xc8 && marker !== 0xcc;
    if (isStartOfFrame) {
      height = bytes.readUInt16BE(offset + 5);
      width = bytes.readUInt16BE(offset + 7);
      break;
    }
    offset += 2 + segmentLength;
  }
} else {
  fail("output is neither PNG nor JPEG (magic bytes do not match)");
}

if (width !== 1024 || height !== 1024) {
  fail(`output is ${width}x${height}, expected exactly 1024x1024`);
}

console.log(
  `Wrote ${destinationPath}: ${format}, ${width}x${height}, ` +
    `${bytes.length} bytes (limit ${MAX_BYTES}).`
);
