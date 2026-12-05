import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "Would live here again: he hid treats in a drawer I opened Tuesday and calls my 3 a.m. crunching the house settling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
