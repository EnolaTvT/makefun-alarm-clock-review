import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★★★★ — at 6:30 it shrieks like I owe it money; its snooze button sells me nine minutes of lying to myself in installments.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
