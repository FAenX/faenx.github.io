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
// Reports sit in .lighthouseci or in the configured outputDir below it.
const walk = (d) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.json') ? [path.join(d, e.name)] : []) : [];
const files = fs.existsSync(dir) ? walk(dir).filter((f) => !f.endsWith('manifest.json')).sort() : [];
const budgeted = ['performance', 'accessibility', 'seo'];
const out = [];
for (const file of files) {
  const lh = JSON.parse(fs.readFileSync(file, 'utf8'));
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
      out.push(`- [${cat}] ${a.id} (${a.score}): ${a.title}${a.displayValue ? ` — ${a.displayValue}` : ''}`);
    }
  }
}
const text = out.join('\n');
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}
// Workflow annotations: readable through the public checks API by someone who
// cannot open the job log. One notice per report, bounded in length.
if (process.env.GITHUB_ANNOTATIONS) {
  for (const block of `\n${out.join('\n')}`.split('\n## ').slice(1)) {
    const firstBreak = block.indexOf('\n');
    const title = block.slice(0, firstBreak).trim();
    const body = block.slice(firstBreak).replace(/^\s+|\s+$/g, '').replace(/\n{2,}/g, '\n').replace(/%/g, '%25').replace(/\n/g, '%0A').slice(0, 1800);
    console.log(`::notice title=${title.replace(/,/g, '%2C').slice(0, 120)}::${body}`);
  }
}
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`);
}
