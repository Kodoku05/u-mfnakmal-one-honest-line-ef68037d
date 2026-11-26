import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "You paste 3,000 words, end with 'thoughts?', so I burn 4,000 tokens on a search party for the question — then you grade the avalanche.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
// The gate expects one UTF-8 line; append exactly one trailing newline.
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
