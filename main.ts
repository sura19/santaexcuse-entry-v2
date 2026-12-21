// Santa's Late Delivery Excuse, second attempt.
//
// The first version sent Santa to a karaoke night in Leeds; it was
// funny, but it wandered away from the doorstep moment the brief
// asks for. This one keeps the apology at the door and blames a
// village pantomime instead — a corner of Christmas the rest of
// the field (chimneys, reindeer, doorbell cameras) never visits.
// The setup is five words of trouble ("was short a cow"), the
// delay is the whole evening, and the humiliation lands last:
// Santa spent it as the back end of the cow. An earlier draft had
// him "cast as" the cow; this wording is shorter, turns faster,
// and does not echo the one nativity entry built on being cast.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late, love — the village panto was short a cow, so " +
  "I spent the whole evening as the back end of one.";

// The gate reads UTF-8 text of 1-140 characters on a single line,
// not only white space. Count code points so the em dash measures
// as one character, the way the gate counts it.
const characters = [...excuse].length;
if (characters < 1 || characters > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${characters}`);
}
if (excuse.trim() !== excuse || excuse.trim() === "" || /[\r\n]/.test(excuse)) {
  throw new Error("excuse must be one line with no padding");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, excuse, "utf8");
console.log(`wrote ${characters}-character excuse to ${target}`);
