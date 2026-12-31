import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

if (existsSync('.env.local')) loadEnvFile('.env.local');
const file = resolve(process.env.BTB_DATA_DIR || 'data', 'enquiries.sqlite');
if (!existsSync(file)) {
  console.log('No enquiry database at the configured location.');
} else {
  const db = new DatabaseSync(file, { readOnly: true });
  const ref = process.argv[2];
  if (ref) {
    const row = db.prepare('SELECT payload FROM enquiries WHERE id=?').get(ref);
    console.log(row?.payload || 'Reference not found.');
  } else {
    console.table(
      db
        .prepare(
          "SELECT id, datetime(created / 1000, 'unixepoch') AS utc, notification FROM enquiries ORDER BY created DESC",
        )
        .all(),
    );
  }
  db.close();
}
