import { mkdirSync, writeFileSync } from "node:fs";

const catLine =
  "My cat is a tiny landlord who pays no rent, judges every meal, and graciously allows me to sleep in the corner of my own bed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${catLine}\n`, "utf8");
console.log(catLine);
