# Last-Line Deduper (Node 22)

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/zqzqzq68/last-line-deduper-36dbe133/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133/zqzqzq68/last-line-deduper-36dbe133/reward.svg)

Entry for the make.fun bounty
[Last-Line Deduper: fastest Node 22 dedup](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133).

`main.ts` reads the only file in `/input`, keeps each distinct line
once at its last occurrence (byte-exact, order of last occurrences),
and writes `/output/<id>.out`. One forward pass over the bytes finds
line starts and hashes every line; a backward pass over an
open-addressing table (full byte comparison on hash matches) marks
the kept lines, which are then copied out in order.

Run: `node main.ts` (Node.js 22, built-in modules only).
