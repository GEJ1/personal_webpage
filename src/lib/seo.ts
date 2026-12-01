// Datos estructurados (JSON-LD) para buscadores e IAs, generados desde content.ts
import { type Lang, t, profile, publications, selfAuthor, current } from '../data/content';

const doiOf = (p: { url: string; bibtex?: string }) =>
  p.bibtex?.match(/doi\s*=\s*\{([^}]+)\}/)?.[1] ?? p.url.match(/10\.\d{4,}\/[^\s?#]+/)?.[0]?.replace(/v\d+(\.abstract)?$/, '');

export function jsonLd(site: URL, lang: Lang) {
  const personId = new URL('/#person', site).href;
  const uba = { '@type': 'CollegeOrUniversity', name: 'Universidad de Buenos Aires', url: 'https://www.uba.ar' };
  const conicet = { '@type': 'GovernmentOrganization', name: 'CONICET', url: 'https://www.conicet.gov.ar' };
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    givenName: 'Gustavo',
    familyName: 'Juantorena',
    alternateName: ['Gustavo E. Juantorena', 'Gustavo Ezequiel Juantorena'],
    url: new URL('/', site).href,
    image: new URL(profile.photo, site).href,
    jobTitle: 'Technical Project Manager',
    description: lang === 'es'
      ? 'Neurocientífico y doctor en Ciencias de la Computación (UBA). Lidera proyectos de tecnología para la evaluación educativa en el LIAA (UBA–CONICET).'
      : 'Neuroscientist with a PhD in Computer Science (UBA). Leads technology projects in educational assessment at LIAA (UBA–CONICET).',
    worksFor: {
      '@type': 'ResearchOrganization',
      name: t(current.role, lang).split(' · ')[1],
      alternateName: 'LIAA',
      url: 'http://liaa.dc.uba.ar/',
      parentOrganization: [uba, conicet],
    },
    alumniOf: uba,
    hasCredential: profile.degrees.map((d) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: t(d, lang),
      recognizedBy: uba,
    })),
    knowsAbout: ['Educational assessment', 'Computational psychiatry', 'Digital neuropsychology', 'Eye tracking', 'Machine learning', 'Data science', 'Neuroscience'],
    knowsLanguage: ['es', 'en'],
    identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0000-0001-8248-7630' },
    sameAs: profile.links.map((l) => l.url),
  };
  const website = {
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    url: new URL('/', site).href,
    name: profile.name,
    inLanguage: ['en', 'es'],
    about: { '@id': personId },
  };
  const articles = publications.map((p) => {
    const doi = doiOf(p);
    return {
      '@type': 'ScholarlyArticle',
      headline: p.title,
      name: p.title,
      datePublished: String(p.year),
      url: p.url,
      ...(doi ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: doi }, sameAs: `https://doi.org/${doi}` } : {}),
      isPartOf: { '@type': 'Periodical', name: p.venue },
      ...(p.abstract ? { abstract: p.abstract } : {}),
      author: p.authors.split(', ').map((a) => {
        const name = a.replace('*', '').trim();
        return selfAuthor.test(a) ? { '@id': personId } : { '@type': 'Person', name };
      }),
    };
  });
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, website, ...articles] });
  return json.replace(/</g, '\\u003c');
}
