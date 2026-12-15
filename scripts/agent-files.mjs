// llms.txt, the Markdown project pages and profile.json, built from src/content/site.js.
// The build writes these to dist; the dev server serves them directly (see vite.config.js).
import { person as me, projects, roles, more } from '../src/content/site.js'

// Set SITE_URL to the production domain when deploying.
export const SITE = (process.env.SITE_URL || 'https://sarthakviche-tech.vercel.app').replace(/\/$/, '')
export const files = {}

export const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: me.name,
  jobTitle: me.role,
  description: me.status,
  email: `mailto:${me.email}`,
  url: SITE,
  sameAs: [me.github, me.linkedin, me.instagram],
  address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
  knowsAbout: me.stack,
  subjectOf: projects.map((p) => ({
    '@type': 'SoftwareSourceCode',
    name: p.name,
    description: p.summary,
    url: `${SITE}/work/${p.slug}`,
    programmingLanguage: p.stack,
    codeRepository: p.links.find((l) => l.label.startsWith('Source')).url,
  })),
}

const md = (p) => `# ${p.name}: ${p.line}

${p.summary}

- **Space:** ${p.space}
- **Built for:** ${p.audience}
- **Type:** ${p.kind}
- **Sarthak's role:** ${p.role}
- **Status:** ${p.status}
- **Stack:** ${p.stack.join(', ')}
${p.links.map((l) => `- **${l.label}:** ${l.url}`).join('\n')}

## Problem

${p.problem}

## What it shows

${roles.map((r) => `- **${r.label}:** ${p.proof[r.id]}`).join('\n')}

## How it's built

${p.approach.map((a) => `### ${a.title}\n\n${a.body}`).join('\n\n')}
`
for (const p of projects) files[`work/${p.slug}.md`] = md(p)

const contact = `## Contact

- Email: ${me.email}
- GitHub: ${me.github}
- LinkedIn: ${me.linkedin}
- Resume: ${me.resume}`

const guide = `## Where to start

${roles.map((r) => `- **${r.label}:** ${r.body} Start with ${r.order.slice(0, 3).map((s) => projects.find((p) => p.slug === s).name).join(', ')}. (${SITE}/?role=${r.id})`).join('\n')}

## Smaller builds

${more.map((m) => `- [${m.name}](${m.url}) (${m.field}): ${m.line}`).join('\n')}`

files['llms.txt'] = `# ${me.name}

> ${me.role}. ${me.status}. ${me.intro}

${me.statement}

## Projects

${projects.map((p) => `- [${p.name}](${SITE}/work/${p.slug}.md): ${p.line}`).join('\n')}

${guide}

## Machine-readable

- [Everything in one file](${SITE}/llms-full.txt)
- [Structured profile (schema.org JSON)](${SITE}/profile.json)

${contact}
`
files['llms-full.txt'] = `# ${me.name}\n\n${me.role}. ${me.status}. Based in ${me.location}.\n\n${me.statement}\n\n${me.about.join('\n\n')}\n\nTools: ${me.stack.join(', ')}\n\n${guide}\n\n${contact}\n\n${projects.map(md).join('\n---\n\n')}`
files['profile.json'] = JSON.stringify(profile, null, 2)
