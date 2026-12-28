import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);
const n = buf.length;

let cap = 8192;
let starts = new Int32Array(cap);
let lineHash = new Uint32Array(cap);
let count = 0;
let start = 0;
let h = 2166136261;
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 10) {
    if (count === cap) {
      const ns = new Int32Array(cap * 2);
      ns.set(starts);
      starts = ns;
      const nh = new Uint32Array(cap * 2);
      nh.set(lineHash);
      lineHash = nh;
      cap *= 2;
    }
    starts[count] = start;
    const mixed = Math.imul(h ^ (i - start), 16777619);
    lineHash[count] = (mixed ^ (mixed >>> 16)) >>> 0;
    count++;
    start = i + 1;
    h = 2166136261;
  } else {
    h = Math.imul(h ^ b, 16777619);
  }
}

let tableCap = 1024;
while (tableCap < count * 2) tableCap *= 2;
const table = new Int32Array(tableCap);
const mask = tableCap - 1;
const kept = new Int32Array(count);
let keptCount = 0;
let keptBytes = 0;

for (let i = count - 1; i >= 0; i--) {
  const lh = lineHash[i];
  let slot = lh & mask;
  let dup = false;
  while (table[slot] !== 0) {
    const other = table[slot] - 1;
    if (lineHash[other] === lh) {
      const s = starts[i];
      const e = i + 1 < count ? starts[i + 1] - 1 : n - 1;
      const os = starts[other];
      const oe = other + 1 < count ? starts[other + 1] - 1 : n - 1;
      if (oe - os === e - s && buf.subarray(s, e).equals(buf.subarray(os, oe))) {
        dup = true;
        break;
      }
    }
    slot = (slot + 1) & mask;
  }
  if (!dup) {
    table[slot] = i + 1;
    kept[keptCount++] = i;
    const e = i + 1 < count ? starts[i + 1] - 1 : n - 1;
    keptBytes += e - starts[i] + 1;
  }
}

const out = Buffer.allocUnsafe(keptBytes);
let p = 0;
for (let k = keptCount - 1; k >= 0; k--) {
  const i = kept[k];
  const s = starts[i];
  const e = i + 1 < count ? starts[i + 1] - 1 : n - 1;
  buf.copy(out, p, s, e + 1);
  p += e + 1 - s;
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);
