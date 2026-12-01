// make.fun entry: "Sell Ice to a Penguin in One Line"
// A sales pitch for one ice cube: a toboggan you can eat. Emperor penguins
// walk up to ~70 km to the sea, so the pitch sells the cube as the vehicle
// for that waddle — a sled that doubles as a drink and ends as a foot spa.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your 70 km waddle to the sea deserves a vehicle you can eat: this cube is a toboggan AND a drink — slide on it, sip your own sled, and it melts into a foot spa at the finish line. No parking fees.";

// The bounty asks for one single line, at most 199 characters.
if (!LINE.trim() || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error("entry line must be one line of at most 199 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log("Wrote entry.txt:", LINE);
