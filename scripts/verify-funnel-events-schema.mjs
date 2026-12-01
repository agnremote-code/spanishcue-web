import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
// Refuses a Worker release whose D1 lacks funnel_events (drizzle/0022), which /api/funnel and the billing webhooks write.
const batches=JSON.parse(readFileSync(process.argv[2],'utf8'));
const tables=batches.flatMap(batch=>batch.results||[]).map(row=>row.name).sort();
assert.deepEqual(tables,['funnel_events'],'funnel_events must match drizzle/0022');
console.log('Verified funnel events table: '+tables.join(', ')+'.');
