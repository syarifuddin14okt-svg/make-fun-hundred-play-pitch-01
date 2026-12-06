import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hundred-Play Pitch Jam: exactly four lines (Name, Hook, Core loop,
// Why replay), plain text, within 120 words / 800 characters.
// Gate (sealed scorer): UTF-8 text, 1-800 chars, not only whitespace.
// Judged replayability first, then originality, clarity, buildability.

// Draft pitch (first write).
const draft = [
  "Name: Secondhand Storm",
  "Hook: Every weapon you drop keeps fighting, for whoever picks it up next, including the monsters.",
  "Core loop: In a 90-second arena, grab a blaster, blast slimes, swap weapons constantly because ammo is tiny, and dodge your own discarded guns now possessed by enemies.",
  "Why replay: Lots of weapons and mutators, daily arenas and unlocks make every run different.",
].join("\n");

function checkGate(text: string, label: string): void {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  const lines = text.split("\n");
  const prefixes = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  if (chars < 1 || chars > 800) throw new Error(`${label}: gate failed, ${chars} chars`);
  if (words > 120) throw new Error(`${label}: gate failed, ${words} words`);
  if (text.trim().length === 0) throw new Error(`${label}: gate failed, whitespace only`);
  if (lines.length !== 4) throw new Error(`${label}: gate failed, ${lines.length} lines`);
  lines.forEach((line, i) => {
    if (!line.startsWith(prefixes[i])) throw new Error(`${label}: line ${i + 1} must start "${prefixes[i]}"`);
  });
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

checkGate(draft, "draft");
writeFileSync(join(outDir, "entry.txt"), draft, "utf8");
console.log(`wrote draft entry.txt (${[...draft].length} chars)`);

// Revision (second write, overwrites the draft): replayability is judged
// first, so the vague "lots of weapons" became quantified combinatorics
// (forty weapons, pick-1-of-3 mutators with concrete examples, seeded
// daily arenas, ghost races, unlockables); the core loop got concrete
// first-seconds actions (six-shot blaster, toss for a shotgun, a slime
// fires your old gun back); the hook was tightened to one clean twist.
const entry = [
  "Name: Secondhand Storm",
  "Hook: Every weapon you drop keeps fighting for whoever grabs it next — even the monsters hunting you.",
  "Core loop: In a 90-second arena, blast waves with a six-shot blaster, toss it for a shotgun, then dodge your old gun as a slime picks it up and fires back.",
  "Why replay: Forty weapons plus pick-1-of-3 mutators between waves (ricochet, low gravity, duplicate-on-drop) create thousands of builds; seeded daily arenas, ghost races against your best run, and unlockable weapons keep every run a fresh puzzle.",
].join("\n");

checkGate(entry, "final");
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(
  `wrote final entry.txt (${[...entry].length} chars, ${entry.trim().split(/\s+/).length} words, 4 lines)`,
);
