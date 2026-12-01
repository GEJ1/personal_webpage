// Resumen en texto plano para modelos de lenguaje (convención llms.txt), generado desde content.ts
import type { APIRoute } from 'astro';
import { t, profile, current, previous, publications, software, press, teaching, supervision, jury } from '../data/content';

export const GET: APIRoute = ({ site }) => {
  const L = 'en' as const;
  const pubs = [...publications].sort((a, b) => b.year - a.year)
    .map((p) => `- [${p.title}](${p.url}): ${p.authors}. ${p.venue}${p.preprint ? ' (preprint)' : ''}, ${p.year}.`).join('\n');
  const md = `# ${profile.name}

> Neuroscientist with a PhD in Computer Science (Universidad de Buenos Aires, 2026, highest honors) and a Licentiate in Biological Sciences (Neuroscience, UBA). Technical Project Manager at the Laboratory of Applied Artificial Intelligence (LIAA, ICC, UBA–CONICET), leading technology projects in educational assessment. Research on digital neuropsychology, computational psychiatry, eye tracking and machine learning.

Website: ${new URL('/', site).href} (English) · ${new URL('/es/', site).href} (Spanish)

## Profiles
${profile.links.map((l) => `- [${l.label}](${l.url})`).join('\n')}

## Current work
- ${t(current.role, L)} (${t(current.period, L)}): ${current.body.map((b) => t(b, L)).join(' ')}
${previous.map((x) => `- Previously: ${t(x.title, L)}, ${t(x.where, L)} (${x.period}). ${t(x.text, L)}`).join('\n')}

## Publications
${pubs}

## Software
${software.map((s) => `- [${s.name}](${s.url}): ${t(s.text, L)}`).join('\n')}

## Teaching and supervision
${teaching.map((c) => `- ${t(c.title, L)}, ${t(c.where, L)} (${c.period.replace(/–\s*$/, '– present')})`).join('\n')}
${supervision.map((x) => `- Co-supervised B.Sc. thesis: ${x.student}, "${t(x.title, L)}" (${t(x.status, L)})`).join('\n')}
${jury.map((x) => `- Thesis committee member: ${x.student}, "${x.title}" (${t(x.degree, L)}, ${x.year})`).join('\n')}

## Press
${press.map((p) => `- [${p.title}](${p.url}), ${p.outlet}, ${p.date}`).join('\n')}
`;
  return new Response(md, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
