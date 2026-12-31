#!/usr/bin/env node
/**
 * Summarize the Lighthouse CI reports in .lighthouseci/ for people who cannot
 * open the job log: category scores per URL, then every audit with a score
 * below 1 in the categories the site budgets (performance, accessibility,
 * SEO). Prints to stdout and, when GITHUB_STEP_SUMMARY is set, to the job
 * summary. The raw reports are pushed to the `lighthouse-reports` branch by
 * the workflow, so they can be read without repository administration rights.
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), '.lighthouseci');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
if (!files.length) {
  console.log('No Lighthouse reports found.');
  process.exit(0);
}
const budgeted = ['performance', 'accessibility', 'seo'];
const out = [];
for (const file of files) {
  const lh = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const url = lh.finalDisplayedUrl ?? lh.finalUrl ?? file;
  out.push(`## ${lh.finalDisplayedUrl ?? lh.finalUrl ?? file}`);
  for (const cat of budgeted) {
    out.push(`- ${cat}: ${lh.categories[cat]?.score ?? 'n/a'}`);
  }
  out.push('');
  for (const cat of budgeted) {
    const ids = lh.categories[cat]?.auditRefs?.map((r) => r.id) ?? [];
    const failing = ids
      .map((id) => lh.audits[id])
      .filter((a) => a && a.score !== null && a.score < 1 && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'informative')
      .sort((a, b) => a.score - b.score);
    for (const a of failing) {
      const detail = a.details?.type === 'opportunity' || a.details?.type === 'metric' ? '' : '';
      out.push(`- [${cat}] ${a.id} (${a.score}): ${a.title}${a.displayValue ? ` — ${a.displayValue}` : ''}${detail}`);
    }
  }
  out.push('');
}
const text = out.join('\n');
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}
