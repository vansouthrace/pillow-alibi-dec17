import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Blame the dream where you were already at work and doing great. I just provided the seating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
