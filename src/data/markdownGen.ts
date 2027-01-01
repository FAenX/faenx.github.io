import { publishedArticleFiles } from '../lib/articles-files';
import { info, projects, domains, proofPoints, publications, certifications, experiences, education } from './data';
import { personPage, crawlProjects, expertisePages } from './searchPages';

const SITE = 'https://faenx.github.io';

export function homeMarkdown(): string {
  const topCerts = certifications.filter((c) => c.title.includes('KCNA') || c.title.includes('AWS'));
  const featured = projects;
  return `# ${info.name} — ${info.title}

${info.name} builds and operates cloud-native platforms, data infrastructure, and agent systems.

- Location: ${info.location} (UTC+3)
- LinkedIn: ${info.linkedin}
- GitHub: ${info.links.find(l => l.name === 'GitHub')?.href}
- Medium: ${info.medium}
- Certifications: ${topCerts.map(c => c.title.split(':')[0].split(' — ')[0]).join(', ')}

## Latest articles

${publishedArticleFiles().slice(0, 3).map((a) => `- [${a.title}](https://faenx.github.io/blog/${a.id}/) — ${a.description} (${a.date})`).join('\n')}

All articles: https://faenx.github.io/blog/ · RSS: https://faenx.github.io/blog/rss.xml

## Domains of expertise

${domains.map(d => `### ${d.label}

${d.summary}

**Top abilities:**
${d.abilities.slice(0, 3).map(a => '- ' + a).join('\n')}

**Skills:** ${d.skills.slice(0, 5).join(', ')}
`).join('\n')}

## What the work delivers

${proofPoints.map(p => `- ${p.statement} (${p.grounding})`).join('\n')}

## Selected projects

${featured.map(p => `### [${p.title}](/projects/${p.id}/)

${p.metaDescription ?? p.description}

Category: ${p.category}${p.year ? ' · ' + p.year : ''}
${p.githubUrl ? 'Code: ' + p.githubUrl : ''}
${p.liveUrl ? 'Live: ' + p.liveUrl : ''}
`).join('\n')}

## Publications

${publications.map(p => `- [${p.title}](${p.url}) — ${p.description}`).join('\n')}

---
Canonical: ${SITE}/
`;
}

export function personMarkdown(): string {
  return `# ${personPage.headline}

${personPage.intro}

## Sections

${personPage.sections.map(s => `### ${s.title}

${s.body}
${s.bullets ? '\n' + s.bullets.map(b => '- ' + b).join('\n') : ''}
`).join('\n')}

## What the work delivers

${proofPoints.map(p => `- ${p.statement} (${p.grounding})`).join('\n')}

## Experience

${experiences.map(e => `### ${e.label}

**${e.title}** · ${e.date}

${e.description.map(d => '- ' + d).join('\n')}
`).join('\n')}

## Certifications

${certifications.map(c => `- **${c.title}** — ${c.issuer} · ${c.date}${c.expires ? ' · Expires ' + c.expires : ''}
  ${c.description}${c.credlyBadgeId ? ' [Verify on Credly](https://www.credly.com/badges/' + c.credlyBadgeId + ')' : ''}
`).join('\n')}

## Education

${education.map(e => `- **${e.label}** — ${e.date}
  ${e.description}`).join('\n')}

---
Canonical: ${SITE}/${personPage.slug}/
`;
}

export function projectMarkdown(projectId: string): string {
  const project = projects.find(p => p.id === projectId);
  if (!project) return 'Project not found';

  let md = `# ${project.title}

${project.metaDescription ?? project.description}

- Category: ${project.category}
${project.year ? '- Year: ' + project.year : ''}
${project.githubUrl ? '- Code: ' + project.githubUrl : ''}
${project.liveUrl ? '- Live: ' + project.liveUrl : ''}
`;

  if (project.problem) md += `\n## Problem\n\n${project.problem}\n`;
  if (project.role) md += `\n## Role\n\n${project.role}\n`;
  if (project.approach) md += `\n## Approach\n\n${project.approach}\n`;
  for (const diagram of project.diagrams ?? []) {
    md += `\n## ${diagram.heading}\n\n![${diagram.caption}](${SITE}${diagram.url})\n`;
  }
  if (project.projectOutcomes) {
    md += `\n## Outcomes\n\n${project.projectOutcomes.map(o => '- ' + o).join('\n')}\n`;
  }
  if (project.capabilities.length > 0) {
    md += `\n## Capabilities\n\n${project.capabilities.map(c => '- ' + c).join('\n')}\n`;
  }

  md += `\n---\nCanonical: ${SITE}/projects/${project.id}/\n`;
  return md;
}

export function llmsFullTxt(): string {
  const sections = [
    homeMarkdown(),
    personMarkdown(),
    ...crawlProjects.map(p => projectMarkdown(p.id)),
  ];
  return sections.join('\n\n---\n\n');
}

export function llmsTxt(): string {
  const topCerts = certifications.filter((c) => c.title.includes('KCNA') || c.title.includes('AWS'));
  return `# ${info.name}

> ${info.name} is a ${info.title} building cloud-native platforms, data infrastructure, and agent systems. KCNA and AWS Solutions Architect Associate certified. Based in ${info.location}, open to remote.

## Links

- [Home page](${SITE}/index.md)
- [About ${info.name}](${SITE}/emmanuel-davidson.md)
${expertisePages.map(p => `- [${p.navLabel}](${SITE}/expertise/${p.slug}/)`).join('\n')}
${crawlProjects.map(p => `- [${p.title} project](${SITE}/projects/${p.id}.md)`).join('\n')}

## Full content

- [All pages in one file](${SITE}/llms-full.txt)

## Details

- LinkedIn: ${info.linkedin}
- GitHub: ${info.links.find(l => l.name === 'GitHub')?.href}
- Medium: ${info.medium}
- Certifications: ${topCerts.map(c => c.title.split(':')[0].split(' — ')[0]).join(', ')}
`;
}
