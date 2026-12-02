import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
// Refuses a Worker release whose D1 lacks lesson_purchases (drizzle/0021), which single-class access reads.
const batches=JSON.parse(readFileSync(process.argv[2],'utf8'));
const tables=batches.flatMap(batch=>batch.results||[]).map(row=>row.name).sort();
assert.deepEqual(tables,['lesson_purchases'],'lesson_purchases must match drizzle/0021');
console.log('Verified lesson purchase table: '+tables.join(', ')+'.');
