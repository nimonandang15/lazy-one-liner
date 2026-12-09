import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My fitness tracker threw a party for my 47 steps today, then whispered, 'At this pace, the fridge is a Thursday trip.'";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
