import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
// Refuses a Worker release whose D1 lacks student_year_reviews (drizzle/0024), which /api/balance-2026 writes.
const batches=JSON.parse(readFileSync(process.argv[2],'utf8'));
const tables=batches.flatMap(batch=>batch.results||[]).map(row=>row.name).sort();
assert.deepEqual(tables,['student_year_reviews'],'student_year_reviews must match drizzle/0024');
console.log('Verified student year reviews table: '+tables.join(', ')+'.');
