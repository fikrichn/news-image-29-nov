// Entry for "Sum up 29 November's world news in one image" (make.fun).
// Node 22, standard library only. The deliverable is the PNG next to this
// file; the program's whole job is to place an exact copy of it at
// /output/entry.png, after proving it is a whole image inside the gates.
//
// The picture itself is a one-page newspaper, "The World in One Day", for
// Sunday 29 November 2026: Spain's snap election leads, with Duterte's ICC
// trial, two tankers mined in the Strait of Hormuz, drones over RAF
// Lakenheath and Netanyahu's rotation offer to Eisenkot beside it, plus a pin
// map, a UTC timeline, a numbers strip and sixteen more dated stories —
// twenty-six stories from eight regions in all. It was composed in React
// (see build/NewsImage29.tsx) and rendered once to this 1024x1024 PNG, which
// is committed here, so the program needs no network and its output is the
// same bytes on every run.
//
// The gates, checked before anything is written:
//   - PNG or JPEG, and nothing else
//   - at most 1 MiB
//   - at most 1024 by 1024 pixels (PNG: read from IHDR; JPEG: from the first
//     frame header)
//   - PNG: a proper IEND chunk at the very end, so the file is whole
// After the copy, the written file is read back and compared byte for byte.
//
// To try it outside the grader, point MAKEFUN_OUTPUT_DIR at a folder:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = new URL("./entry.png", import.meta.url);

type ImageKind = "png" | "jpeg";

function kindOf(bytes: Buffer): ImageKind | null {
  const pngMagic = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (pngMagic) return "png";
  const jpegMagic = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (jpegMagic) return "jpeg";
  return null;
}

function pngSize(bytes: Buffer): [number, number] {
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

function jpegSize(bytes: Buffer): [number, number] | null {
  // Walk the markers until a start-of-frame that carries dimensions.
  let at = 2;
  while (at + 9 <= bytes.length) {
    if (bytes[at] !== 0xff) return null;
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      at += 2;
      continue;
    }
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  return null;
}

function pngIsWhole(bytes: Buffer): boolean {
  let at = 8;
  while (at + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(at);
    const type = bytes.toString("ascii", at + 4, at + 8);
    at += 12 + length;
    if (type === "IEND") return at === bytes.length;
  }
  return false;
}

function checkImage(bytes: Buffer, kind: ImageKind): void {
  if (bytes.length > MAX_BYTES) {
    throw new Error(`entry image is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  const size = kind === "png" ? pngSize(bytes) : jpegSize(bytes);
  if (size === null) throw new Error("could not read the image dimensions");
  const [width, height] = size;
  if (width > MAX_SIDE || height > MAX_SIDE) {
    throw new Error(`entry image is ${width}x${height}, over the 1024x1024 gate`);
  }
  if (kind === "png" && !pngIsWhole(bytes)) {
    throw new Error("entry.png is not a whole PNG (no IEND at the very end)");
  }
}

const image = readFileSync(SOURCE);
const kind = kindOf(image);
if (kind === null) throw new Error("entry.png is neither a PNG nor a JPEG");
checkImage(image, kind);

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
const target = join(OUT_DIR, "entry.png");
copyFileSync(SOURCE, target);

const written = readFileSync(target);
if (!written.equals(image)) throw new Error("output bytes differ from the source image");
// Re-run the gates on what actually landed on disk, not just on the source:
// a copy is only good if the file on disk is itself a whole image in-gate.
checkImage(written, kindOf(written) ?? kind);
console.log(`wrote ${target} (${written.length} bytes, ${kind})`);
