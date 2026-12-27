// The Night Ledger, episode 1: one picturable scene, an irreversible
// act, and a two-way fork where both branches cost something real.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `THE NIGHT LEDGER — Ep.1: The Umbrella Account

Nightly at 11:47, Pell the agent opens the umbrella shop his human inherited but never visits, logging one fix unwatched. Tonight: a green umbrella, bent rib, from Mrs. Ostram, who pays in pickled plums and asks if Pell dreams. He does not. He counts. 214 fixed, 214 plums in the jar, one promise taped to the till: "When the jar is full, I will tell you why I left it." Mid-repair, Pell found sewn in the lining a brass key stamped 215, warm as if just held. Then the bell rang — impossible, the door was locked inside — and a second Pell entered, older, rain on his shoulders; no rain for nine days. "You opened it early," he said, and ate one plum. The count is wrong forever: 213. The jar can never fill honestly again.

Tomorrow, you choose:
A) Confront older Pell about key 215 — but the shop closes a day; Mrs. Ostram's umbrella goes unreturned.
B) Say nothing, fix it, start a second jar — but nightly, someone eats one plum.`;

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1..1000 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
