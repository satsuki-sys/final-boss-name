// Name the Final Boss — make.fun entry (u-shino-name-the-final-boss-bba81f6d).
// Writes one original final-boss name, nothing else, to /output/entry.txt.
// Revised choice: "The Gallows Saint". The first draft ("The Bone Liturgy")
// was atmospheric but soft-spoken — "liturgy" blunts the threat aloud and
// "bone" is a worn gothic staple. "Gallows" is a hard, grim concrete noun
// with real spoken weight, and pairing it with the holy title "Saint" makes
// a combination no familiar boss name uses: menace and scale in three words,
// repeatable days later.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Gallows Saint";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
