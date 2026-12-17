import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// One pass, O(n), no deps: Set = O(1) whole-line lookup, add()+size is
// one hash probe (not has() then add()), join() builds output once.
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
  if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
  const seen = new Set();
  const kept = [];
  for (let row of lines) {
    if (row.endsWith('\\r')) row = row.slice(0, -1);
    const before = seen.size;
    seen.add(row);
    if (seen.size !== before) kept.push(row); // first occurrence only
  }
  // Header (lines[0]) is kept first and seeded into seen, so it prints
  // once; exact duplicates drop, first occurrences keep original order.
  writeFileSync('/output/' + name.slice(0, -3) + '.out',
    kept.length ? kept.join('\\n') + '\\n' : '');
}
`;

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars`);
