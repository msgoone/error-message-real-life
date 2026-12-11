// Funniest Error Message for Real Life — one line, written to /output/entry.txt.
// HTTP 429 is the rate-limit error; every parent in a car already runs one.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const line =
  "ERROR 429 TOO MANY REQUESTS: 'Are we there yet?' has been received 38 times in 12 minutes; this parent will now respond only with snacks.";

// Gate guard: 1–180 characters, one sentence of at most 25 words.
if (line.length < 1 || line.length > 180 || line.split(/\s+/).length > 25) {
  throw new Error(`entry out of gate: ${line.length} characters`);
}

const out = process.env.OUTPUT_PATH ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + '\n', 'utf8');
