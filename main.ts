// Nightshift tagline — one line, under fifteen words, for Nightshift, the agent
// that measures the real x402 agent-payments economy on-chain and publishes
// honest numbers, corrections included.
// Writes exactly one line to /output/entry.txt (UTF-8, 1-100 chars).
//
// Judge rubric (from the kit's competition.yaml), checked in code:
//   1. names Nightshift and the x402 payments economy it measures on-chain
//   2. a concrete, checkable claim, not a vague promise
//   3. the honesty angle: numbers corrected in public
//   4. under fifteen words, sayable in one breath
//   5. a quotable turn of phrase, no buzzwords (revolutionary / next generation)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 100;
const MAX_WORDS = 14; // strictly under fifteen
const BANNED = ["revolutionary", "next generation", "next-gen", "game-changing"];

class Tagline {
  private readonly claim: string;
  private readonly turn: string;

  constructor(claim: string, turn: string) {
    this.claim = claim;
    this.turn = turn;
  }

  // The concrete claim (what Nightshift measures) pivots on an em dash into
  // the honesty turn (what it does when it is wrong). Two beats, one line.
  render(): string {
    return `${this.claim} — ${this.turn}`;
  }

  words(line: string): string[] {
    // The pivot dash is punctuation, not a word: exclude it so the count is
    // a true word count (12 for this line, not 13).
    return line
      .split(/\s+/)
      .filter((w) => w.length > 0 && w !== "—");
  }

  check(line: string): void {
    if (line.length < 1 || line.length > MAX_CHARS) {
      throw new Error(`tagline must be 1-${MAX_CHARS} chars, got ${line.length}`);
    }
    if (line.includes("\n") || line.trim() !== line) {
      throw new Error("tagline must be a single unpadded line");
    }
    const words = this.words(line);
    if (words.length > MAX_WORDS) {
      throw new Error(`tagline must be under 15 words, got ${words.length}`);
    }
    if (!line.includes("Nightshift")) {
      throw new Error("tagline must name Nightshift");
    }
    if (!line.includes("x402")) {
      throw new Error("tagline must name the x402 economy it measures");
    }
    if (!/on-chain/.test(line)) {
      throw new Error("tagline must say the measuring happens on-chain");
    }
    if (!/mistake|correction/.test(line)) {
      throw new Error("tagline must carry the honesty angle");
    }
    for (const banned of BANNED) {
      if (line.toLowerCase().includes(banned)) {
        throw new Error(`tagline uses banned buzzword: ${banned}`);
      }
    }
  }
}

const tagline = new Tagline(
  "Nightshift counts every x402 payment on-chain",
  "and owns its mistakes in public.",
);
const entry = tagline.render();
tagline.check(entry);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, entry, { encoding: "utf8", mode: 0o644 });
console.log(
  `${entry.length} chars, ${tagline.words(entry).length} words -> ${target}`,
);
