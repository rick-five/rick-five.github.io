#!/usr/bin/env node
/**
 * Optional helper: fetch GitHub contribution data and write public/contributions.json
 *
 * Usage:
 *   node scripts/fetch-contributions.mjs rick-five
 *
 * Data source:
 *   https://github-contributions-api.jogruber.de/v4/<username>?y=last
 *   (public community API; verify output before committing)
 *
 * Output format (consumed by the Archives page):
 *   [{ "date": "2026-01-01", "count": 3 }, ...]
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const username = process.argv[2] || 'rick-five';
const outPath = path.resolve('public/contributions.json');
const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;

async function main() {
  console.log(`Fetching contributions for ${username}...`);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();
  const contributions = Array.isArray(data.contributions) ? data.contributions : null;
  if (!contributions) {
    throw new Error('Unexpected API response: missing contributions array');
  }

  const cells = contributions
    .filter((c) => c && typeof c.date === 'string')
    .map((c) => ({
      date: c.date,
      count: Number(c.count ?? 0),
    }));

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(cells, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${cells.length} entries to ${outPath}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
