// Métadonnées propres à chaque page détaillée.
// Au build, un fichier HTML est généré par page (dist/<chemin>/index.html) avec son propre
// titre, sa description, son adresse canonique et ses données structurées, pour que Google
// et les aperçus de partage voient autre chose que la page d'accueil.

export const SITE = 'https://dagbokady.vercel.app'
const AUTHOR = 'Christ-Phanuel DAGBO'

export const pages = [
  {
    path: '/recherche/codeval',
    type: 'ScholarlyArticle',
    title: 'Montée en charge de CodEval, plateforme de correction automatique de programmes · Recherche de Christ-Phanuel DAGBO',
    description:
      "Travail de recherche de Christ-Phanuel DAGBO (ESATIC, 2026) : étude de quatre architectures de traitement pour la correction automatique de programmes et proposition d'une file de tâches persistante en base de données PostgreSQL.",
    keywords:
      'correction automatique de programmes, évaluation automatique de code, montée en charge, passage à l\'échelle, file de tâches, PostgreSQL, sandbox, CodEval, recherche ESATIC, mémoire Master génie logiciel, Christ-Phanuel DAGBO',
    image: '/files/projets/codeval/fonctionnement.webp',
    datePublished: '2026-09-20',
  },
  {
    path: '/projets/codeval',
    type: 'SoftwareApplication',
    name: 'CodEval',
    appUrl: 'https://codeval.space',
    title: "CodEval · Plateforme d'évaluation pratique en programmation · Christ-Phanuel DAGBO",
    description:
      "CodEval, plateforme SaaS d'évaluation pratique en programmation créée par Christ-Phanuel DAGBO : examens de code en ligne, correction automatique en sandbox isolée par jeux de tests. FastAPI, PostgreSQL, Docker, React.",
    keywords:
      "CodEval, plateforme d'évaluation en programmation, correction automatique, examen de programmation en ligne, sandbox, FastAPI, PostgreSQL, Docker, React, SaaS éducation Côte d'Ivoire, Christ-Phanuel DAGBO",
    image: '/files/projets/codeval/landing-light.webp',
  },
  {
    path: '/projets/cantine-vatel',
    type: 'SoftwareApplication',
    name: 'Cantine Vatel',
    appUrl: 'https://cantine-vatel-ten.vercel.app',
    title: 'Cantine Vatel · Application de gestion de cantine scolaire · Christ-Phanuel DAGBO',
    description:
      'Cantine Vatel, plateforme de gestion de cantine scolaire du primaire au lycée : détection des allergènes, portions au prorata, vagues de passage, plan de salle et ticket QR signé Ed25519. FastAPI, PostgreSQL, React.',
    keywords:
      'Cantine Vatel, gestion de cantine scolaire, logiciel cantine, ticket QR, allergènes, hackathon, FastAPI, PostgreSQL, React, Tailwind CSS, Christ-Phanuel DAGBO',
    image: '/files/projets/cantine-vatel/landing-desktop.webp',
  },
  {
    path: '/projets/esaticshare',
    type: 'SoftwareApplication',
    name: 'EsaticShare',
    appUrl: 'https://esaticshare.vercel.app',
    title: 'EsaticShare · Plateforme de partage de ressources académiques · Christ-Phanuel DAGBO',
    description:
      "EsaticShare, plateforme de partage de cours, devoirs et opportunités entre étudiants de l'ESATIC, avec rôles, permissions et modération. FastAPI, SQLAlchemy, PostgreSQL, JWT, React.",
    keywords:
      'EsaticShare, ESATIC, partage de cours, ressources académiques, plateforme étudiante, FastAPI, PostgreSQL, JWT, React, Christ-Phanuel DAGBO',
    image: '/files/projets/esaticshare/preview.webp',
  },
]

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function jsonLd(page) {
  const url = SITE + page.path
  const author = { '@id': `${SITE}/#person` }
  const main =
    page.type === 'ScholarlyArticle'
      ? {
          '@type': 'ScholarlyArticle',
          headline: page.title.split(' · ')[0],
          description: page.description,
          author: { '@type': 'Person', '@id': `${SITE}/#person`, name: AUTHOR },
          datePublished: page.datePublished,
          inLanguage: 'fr',
          publisher: { '@type': 'CollegeOrUniversity', name: 'ESATIC', url: 'https://esatic.ci' },
          image: SITE + page.image,
          url,
        }
      : {
          '@type': 'SoftwareApplication',
          name: page.name,
          description: page.description,
          applicationCategory: 'WebApplication',
          operatingSystem: 'Web',
          url: page.appUrl,
          image: SITE + page.image,
          author,
          creator: author,
        }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { ...main, mainEntityOfPage: url },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: AUTHOR, item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: page.name ?? 'Recherche', item: url },
        ],
      },
    ],
  }
}

// Remplace les balises de la page d'accueil par celles de la page détaillée
export function renderPage(html, page) {
  const url = SITE + page.path
  const image = SITE + page.image
  const t = escape(page.title)
  const d = escape(page.description)
  const set = (re, value) => {
    if (!re.test(html)) throw new Error(`Balise introuvable pour ${page.path} : ${re}`)
    html = html.replace(re, value)
  }
  set(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
  set(/(<meta name="description" content=")[^"]*/, `$1${d}`)
  set(/(<meta name="keywords" content=")[^"]*/, `$1${escape(page.keywords)}`)
  set(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
  html = html.replace(/(<link rel="alternate" hreflang="[^"]+" href=")[^"]*/g, `$1${url}`)
  set(/(<meta property="og:type" content=")[^"]*/, `$1article`)
  set(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
  set(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
  set(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
  set(/(<meta property="og:image" content=")[^"]*/, `$1${image}`)
  set(/(<meta property="og:image:alt" content=")[^"]*/, `$1${t}`)
  set(/(<meta name="twitter:title" content=")[^"]*/, `$1${t}`)
  set(/(<meta name="twitter:description" content=")[^"]*/, `$1${d}`)
  set(/(<meta name="twitter:image" content=")[^"]*/, `$1${image}`)
  set(/(<meta name="twitter:image:alt" content=")[^"]*/, `$1${t}`)
  // Les dimensions 1200×630 ne valent que pour og-image.jpg
  html = html.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, '')
  // Données structurées propres à la page, ajoutées à celles de l'accueil (qui décrivent la personne)
  html = html.replace(
    '</head>',
    `  <script type="application/ld+json">${JSON.stringify(jsonLd(page))}</script>\n  </head>`,
  )
  // Contenu sans JavaScript : titre et résumé de la page
  html = html.replace(
    /<main>[\s\S]*?<\/main>/,
    `<main>\n        <h1>${t}</h1>\n        <p>${d}</p>\n        <p><a href="/">Christ-Phanuel DAGBO · portfolio</a></p>\n      </main>`,
  )
  return html
}
