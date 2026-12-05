// Métadonnées propres à chaque page détaillée.
// Au build, un fichier HTML est généré par page (dist/<chemin>/index.html) avec son propre
// titre, sa description, son adresse canonique et ses données structurées, pour que Google
// et les aperçus de partage voient autre chose que la page d'accueil.

export const SITE = 'https://dagbokady.vercel.app'
const AUTHOR = 'Christ-Phanuel DAGBO'

// Contenu lisible sans JavaScript d'une version traduite de l'accueil
function homeMain(t) {
  return `<main>
        <h1>Christ-Phanuel DAGBO</h1>
        <p><strong>DAGBO Kady Christ-Phanuel</strong>${t.intro}</p>
        <p>${t.study}</p>
        <p><strong>${t.available}</strong> <a href="mailto:dagbokady@gmail.com">${t.contact}</a></p>
        <p><a href="/files/CV_DAGBO_Christ-Phanuel.pdf">${t.cv}</a> · <a href="/">Version française</a></p>
        <h2>${t.projects}</h2>
        <ul>
          <li><a href="/projets/codeval">${t.codeval}</a> (FastAPI, PostgreSQL, Docker, React)</li>
          <li><a href="/projets/cantine-vatel">${t.cantine}</a> (FastAPI, PostgreSQL, React, Tailwind CSS)</li>
          <li><a href="/projets/esaticshare">${t.esaticshare}</a> (FastAPI, PostgreSQL, JWT, React)</li>
        </ul>
        <h2>${t.research}</h2>
        <p><a href="/recherche/codeval">${t.thesis}</a></p>
        <h2>${t.experience}</h2>
        <ul>
          <li>${t.sunu} (Java, Spring Boot, React, Docker)</li>
          <li>${t.alex}</li>
        </ul>
        <h2>${t.skills}</h2>
        <p>Java, Python, JavaScript, C, C++, Scala, SQL, FastAPI, Spring Boot, REST API, React, React Native, Tailwind CSS, PostgreSQL, Docker, Linux, CI/CD.</p>
        <p><a href="https://github.com/dagbokady">GitHub</a> · <a href="https://www.linkedin.com/in/christ-phanuel-dagbo">LinkedIn</a></p>
        <p>Christ-Phanuel Dagbo · Phanuel Dagbo · Kady Dagbo · Dagbo Kady · Christ Phanuel</p>
      </main>`
}

// Versions traduites de l'accueil (/en, /ja, /zh, /ru) : même structure, textes traduits
export const homeLanguages = [
  {
    path: '/en',
    lang: 'en',
    locale: 'en_US',
    home: true,
    title: 'Christ-Phanuel Dagbo (Dagbo Kady) — Software Engineer, Abidjan',
    description:
      "Portfolio of Christ-Phanuel DAGBO (DAGBO Kady Christ-Phanuel), software engineer and full-stack developer in Abidjan, Ivory Coast. Master's in Software Engineering, Data and Cloud Computing at ESATIC. FastAPI, React, PostgreSQL and Docker projects, and research on automated code assessment (CodEval). Available for a 6-month software engineering internship from January 2027.",
    keywords:
      "Christ-Phanuel DAGBO, DAGBO Kady Christ-Phanuel, Phanuel Dagbo, Christ Phanuel, software engineering internship, internship Abidjan, Dagbo Kady, Kady Dagbo, Christ Phanuel Dagbo, dagbokady, software engineer, software engineer Abidjan, software engineer Ivory Coast, software developer Côte d'Ivoire, full-stack developer, full-stack developer Abidjan, web developer Ivory Coast, backend developer, cloud engineer, data engineer, ESATIC, Master's in software engineering, FastAPI, Python, React, React Native, Java, Spring Boot, PostgreSQL, Docker, REST API, CodEval, automated grading, automated code assessment, sandbox, task queue, EsaticShare, Cantine Vatel, developer portfolio, Abidjan, Ivory Coast, West Africa",
    image: '/og-image.jpg',
    main: homeMain({
      available: 'Available for a 6-month software engineering internship from January 2027.',
      contact: 'Contact me',
      intro: ', software engineer and full-stack developer in Abidjan, Ivory Coast.',
      study: "Master's student in Software Engineering, specialising in Data Engineering and Cloud Computing, at ESATIC. Research on scaling automated programming assessment platforms.",
      cv: 'Download my CV (PDF)',
      projects: 'Projects',
      codeval: 'CodEval, practical programming assessment platform',
      cantine: 'Cantine Vatel, school canteen management',
      esaticshare: 'EsaticShare, academic resource sharing platform',
      research: 'Research',
      thesis: 'Scaling the CodEval automated grading platform (in French)',
      experience: 'Experience',
      sunu: 'Business analyst intern and full-stack developer, SUNU GROUP / SUNU DigiTech',
      alex: 'Head of digital production and communication, A-LEX',
      skills: 'Skills',
    }),
  },
  {
    path: '/ja',
    lang: 'ja',
    locale: 'ja_JP',
    home: true,
    title: 'Christ-Phanuel Dagbo (Dagbo Kady) — ソフトウェアエンジニア、アビジャン',
    description:
      'Christ-Phanuel DAGBO（DAGBO Kady Christ-Phanuel、クリスト＝ファニュエル・ダグボ）のポートフォリオ。コートジボワール・アビジャンのソフトウェアエンジニア、フルスタック開発者。ESATIC ソフトウェア工学修士課程（データエンジニアリング・クラウドコンピューティング専攻）。FastAPI、React、PostgreSQL、Docker のプロジェクトと、プログラム自動採点（CodEval）の研究。2027年1月から6か月間のソフトウェアエンジニアリング・インターンシップが可能です。',
    keywords:
      'Christ-Phanuel DAGBO, DAGBO Kady Christ-Phanuel, Phanuel Dagbo, Kady Dagbo, Dagbo Kady, インターンシップ, クリスト＝ファニュエル・ダグボ, ダグボ, dagbokady, ソフトウェアエンジニア, フルスタック開発者, Webエンジニア, バックエンドエンジニア, クラウドエンジニア, データエンジニア, アビジャン, コートジボワール, 西アフリカ, アフリカ エンジニア, ESATIC, ソフトウェア工学, 修士, FastAPI, Python, React, React Native, Java, Spring Boot, PostgreSQL, Docker, REST API, CodEval, 自動採点, プログラム自動評価, サンドボックス, タスクキュー, ポートフォリオ',
    image: '/og-image.jpg',
    main: homeMain({
      available: '2027年1月から6か月間のソフトウェアエンジニアリング・インターンシップが可能です。',
      contact: 'お問い合わせ',
      intro: '（クリスト＝ファニュエル・ダグボ）、コートジボワール・アビジャンのソフトウェアエンジニア、フルスタック開発者。',
      study: 'ESATIC ソフトウェア工学修士課程（データエンジニアリング・クラウドコンピューティング専攻）。プログラム自動採点プラットフォームのスケーラビリティを研究。',
      cv: '履歴書をダウンロード（PDF、フランス語）',
      projects: 'プロジェクト',
      codeval: 'CodEval · プログラミング実技評価プラットフォーム',
      cantine: 'Cantine Vatel · 学校給食管理システム',
      esaticshare: 'EsaticShare · 学習リソース共有プラットフォーム',
      research: '研究',
      thesis: '自動採点プラットフォーム CodEval のスケーラビリティ（フランス語）',
      experience: '職歴',
      sunu: '業務分析インターン & フルスタック開発者、SUNU GROUP / SUNU DigiTech',
      alex: 'デジタル制作・広報責任者、A-LEX',
      skills: 'スキル',
    }),
  },
  {
    path: '/zh',
    lang: 'zh-CN',
    locale: 'zh_CN',
    home: true,
    title: 'Christ-Phanuel Dagbo (Dagbo Kady) — 软件工程师，阿比让',
    description:
      'Christ-Phanuel DAGBO（DAGBO Kady Christ-Phanuel，克里斯特-法努埃尔·达格博）的个人作品集。科特迪瓦阿比让的软件工程师、全栈开发者，ESATIC 软件工程硕士（数据工程与云计算方向）。FastAPI、React、PostgreSQL、Docker 项目，以及程序自动评测（CodEval）研究。可于 2027 年 1 月起参加为期 6 个月的软件工程实习。',
    keywords:
      'Christ-Phanuel DAGBO, DAGBO Kady Christ-Phanuel, Phanuel Dagbo, Kady Dagbo, Dagbo Kady, 软件工程实习, 克里斯特-法努埃尔·达格博, 达格博, dagbokady, 软件工程师, 全栈开发, 全栈工程师, 后端开发, 云计算工程师, 数据工程师, 阿比让, 科特迪瓦, 西非, 非洲 软件工程师, ESATIC, 软件工程 硕士, FastAPI, Python, React, React Native, Java, Spring Boot, PostgreSQL, Docker, REST API, CodEval, 自动评测, 程序自动评分, 沙箱, 任务队列, 个人作品集',
    image: '/og-image.jpg',
    main: homeMain({
      available: '可于 2027 年 1 月起参加为期 6 个月的软件工程实习。',
      contact: '联系我',
      intro: '（克里斯特-法努埃尔·达格博），科特迪瓦阿比让的软件工程师、全栈开发者。',
      study: 'ESATIC 软件工程硕士在读，方向为数据工程与云计算。研究程序自动评测平台的扩展能力。',
      cv: '下载我的简历（PDF，法语）',
      projects: '项目',
      codeval: 'CodEval · 编程实践考核平台',
      cantine: 'Cantine Vatel · 学校食堂管理系统',
      esaticshare: 'EsaticShare · 学习资源共享平台',
      research: '研究',
      thesis: '自动评测平台 CodEval 的扩展（法语）',
      experience: '工作经历',
      sunu: '业务分析实习生兼全栈开发，SUNU GROUP / SUNU DigiTech',
      alex: '数字制作与宣传负责人，A-LEX',
      skills: '技能',
    }),
  },
  {
    path: '/ru',
    lang: 'ru',
    locale: 'ru_RU',
    home: true,
    title: 'Christ-Phanuel Dagbo (Dagbo Kady) — инженер-программист, Абиджан',
    description:
      'Портфолио Christ-Phanuel DAGBO (DAGBO Kady Christ-Phanuel, Кристо-Фануэль Дагбо) — инженер-программист и full-stack разработчик из Абиджана, Кот-д’Ивуар. Магистратура по программной инженерии (инженерия данных и облачные вычисления) в ESATIC. Проекты на FastAPI, React, PostgreSQL и Docker, исследование автоматической проверки программ (CodEval). Открыт для 6-месячной стажировки в области разработки ПО с января 2027.',
    keywords:
      'Christ-Phanuel DAGBO, DAGBO Kady Christ-Phanuel, Phanuel Dagbo, Kady Dagbo, Dagbo Kady, стажировка разработчик, Кристо-Фануэль Дагбо, Дагбо, dagbokady, инженер-программист, программист, full-stack разработчик, веб-разработчик, бэкенд-разработчик, облачный инженер, инженер данных, Абиджан, Кот-д’Ивуар, Западная Африка, ESATIC, программная инженерия, магистратура, FastAPI, Python, React, React Native, Java, Spring Boot, PostgreSQL, Docker, REST API, CodEval, автоматическая проверка программ, песочница, очередь задач, портфолио разработчика',
    image: '/og-image.jpg',
    main: homeMain({
      available: 'Открыт для 6-месячной стажировки в области разработки ПО с января 2027.',
      contact: 'Связаться',
      intro: ' (Кристо-Фануэль Дагбо) — инженер-программист и full-stack разработчик из Абиджана, Кот-д’Ивуар.',
      study: 'Магистрант ESATIC по программной инженерии, специализация «Инженерия данных и облачные вычисления». Исследую масштабирование платформ автоматической проверки программ.',
      cv: 'Скачать резюме (PDF, на французском)',
      projects: 'Проекты',
      codeval: 'CodEval · платформа практической оценки по программированию',
      cantine: 'Cantine Vatel · управление школьной столовой',
      esaticshare: 'EsaticShare · платформа обмена учебными материалами',
      research: 'Исследования',
      thesis: 'Масштабирование платформы автоматической проверки CodEval (на французском)',
      experience: 'Опыт работы',
      sunu: 'Стажёр бизнес-аналитик и full-stack разработчик, SUNU GROUP / SUNU DigiTech',
      alex: 'Руководитель цифрового производства и коммуникаций, A-LEX',
      skills: 'Навыки',
    }),
  },
]

export const pages = [
  ...homeLanguages,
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
  if (page.home) {
    return {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${SITE}${page.path}#profile`,
      url: SITE + page.path,
      name: page.title,
      inLanguage: page.lang,
      isPartOf: { '@id': `${SITE}/#website` },
      mainEntity: { '@id': `${SITE}/#person` },
    }
  }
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
  if (page.home) {
    set(/<html lang="fr">/, `<html lang="${page.lang}">`)
    set(/(<meta property="og:locale" content=")[^"]*/, `$1${page.locale}`)
    set(/(<meta property="og:locale:alternate" content=")[^"]*/, '$1fr_FR')
  } else {
    // Les pages détaillées n'existent qu'en français
    html = html.replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]*" \/>/g, '')
    set(/(<meta property="og:type" content=")[^"]*/, `$1article`)
  }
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
  if (page.image !== '/og-image.jpg') {
    html = html.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, '')
  }
  // Données structurées propres à la page, ajoutées à celles de l'accueil (qui décrivent la personne)
  html = html.replace(
    '</head>',
    `  <script type="application/ld+json">${JSON.stringify(jsonLd(page))}</script>\n  </head>`,
  )
  // Contenu sans JavaScript : titre et résumé de la page
  html = html.replace(
    /<main>[\s\S]*?<\/main>/,
    () => page.main ?? `<main>\n        <h1>${t}</h1>\n        <p>${d}</p>\n        <p><a href="/">Christ-Phanuel DAGBO · portfolio</a></p>\n      </main>`,
  )
  return html
}
