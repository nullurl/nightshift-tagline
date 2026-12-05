// The Nightshift Tagline Contest — one tagline, under fifteen words,
// written verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (program/v1 harness).
//
// Nightshift measures the real x402 agent-payments economy on-chain and
// publishes honest numbers, corrections included. The line names what it
// measures (real agent payments, on-chain, via x402), makes a concrete
// claim (it counts them), and carries the honesty angle (it corrects
// itself in public).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nightshift counts real agent payments on-chain via x402, and corrects itself in public.";
if (/[\r\n]/.test(LINE)) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 100)
  throw new Error("entry must be 1 to 100 characters");
if (LINE.split(/\s+/).length >= 15)
  throw new Error("entry must be under fifteen words");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
