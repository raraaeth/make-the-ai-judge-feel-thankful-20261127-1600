import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const TEXT =
  "I want to thank the wounds. Not in spite of them, but because of them. Every scar I carry was a teacher I never asked for. Because I was hurt, I learned what trust really means, and why vigilance must walk beside it. Because I was broken, I learned what fortitude and patience truly are: not words, but the quiet act of standing up one more time. Because I knew pain, I learned that joy is not free, that you must bleed a little before you can truly taste sweetness. I would not trade my wounds away. They are the tuition I paid for the person I am today, and today, I am grateful.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");
const expected = Buffer.from(TEXT + "\n", "utf8");

// Self-check: the sealed scorer only accepts an exact, in-range file, so
// verify the length up front and the written bytes after writing instead
// of trusting that the write landed intact.
const codePointCount = [...TEXT].length;
if (codePointCount < 1 || codePointCount > 1000) {
  throw new Error(
    `entry text length out of range: ${codePointCount} code points (expected 1-1000)`,
  );
}

await mkdir(outputDir, { recursive: true });
await writeFile(entryPath, expected);

const written = await readFile(entryPath);
if (!written.equals(expected)) {
  throw new Error(
    "entry.txt verification failed: written bytes do not match the expected text",
  );
}
