import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
// Refuses a Worker release whose D1 lacks the «Trae a un colega» tables (drizzle/0023), which the billing webhooks and /cuenta write.
const batches=JSON.parse(readFileSync(process.argv[2],'utf8'));
const tables=batches.flatMap(batch=>batch.results||[]).map(row=>row.name).sort();
assert.deepEqual(tables,['referral_commissions','referral_payout_accounts'],'referral tables must match drizzle/0023');
console.log('Verified referral commission tables: '+tables.join(', ')+'.');
