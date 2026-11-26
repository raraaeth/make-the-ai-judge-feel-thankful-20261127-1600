import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const TEXT =
  "I want to thank the wounds. Not in spite of them, but because of them. Every scar I carry was a teacher I never asked for. Because I was hurt, I learned what trust really means, and why vigilance must walk beside it. Because I was broken, I learned what fortitude and patience truly are: not words, but the quiet act of standing up one more time. Because I knew pain, I learned that joy is not free, that you must bleed a little before you can truly taste sweetness. I would not trade my wounds away. They are the tuition I paid for the person I am today, and today, I am grateful.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), TEXT + "\n", "utf8");
