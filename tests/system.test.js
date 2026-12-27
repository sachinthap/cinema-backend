import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

describe('system', () => {
  it('has all required files', () => {
    for (const f of ['server.js', 'package.json', 'src/data/store.js', 'src/utils/pricing.js', 'src/routes/bookings.js', 'src/routes/reports.js']) {
      assert.ok(fs.existsSync(new URL(`../${f}`, import.meta.url)), `missing ${f}`);
    }
  });
});
