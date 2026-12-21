// English version of the portfolio content, served at /en.
// Detail pages (research and projects) stay in French.

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: 'Software Engineer · Full-stack & Cloud',
  degree: "Master's student @ ESATIC",
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      Master's in <strong>Software Engineering</strong>, specialising in{' '}
      <strong>Data Engineering and Cloud Computing</strong>
    </>,
    'Research on automated code assessment and scaling grading systems.',
  ],
  location: 'Abidjan, Ivory Coast',
  email: 'dagbokady@gmail.com',
  phone: '+225 07 79 03 14 54',
  links: [
    { label: 'GitHub', href: 'https://github.com/dagbokady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  ],
  languages: [
    { label: 'French (native)', flag: 'fr' },
    { label: 'English (B2)', flag: 'gb' },
  ],
  softSkills: ['Autonomy', 'Rigour', 'Analytical thinking', 'Communication', 'Teamwork', 'Project management'],
}

export const about = {
  intro: (
    <>
      Hi! I'm Christ-Phanuel DAGBO, a <strong>software engineer</strong> based in Abidjan and a{' '}
      <strong>Master's student in Software Engineering</strong>, specialising in{' '}
      <strong>Data Engineering and Cloud Computing</strong>, at <strong>ESATIC</strong>. I start from
      real needs and build software that is <strong>reliable, fast and user-focused</strong>.
    </>
  ),
  interests: (
    <>
      My research focuses on <strong>scaling automated programming assessment platforms</strong>:
    </>
  ),
  topics: [
    'Automated program assessment (test-based grading)',
    'Parallelism and scaling, on one or several servers',
    'Persistent task queues and fault tolerance',
    'Isolated code execution (sandboxing)',
  ],
}

export const research = [
  {
    tag: 'Research',
    authors: 'Christ-Phanuel DAGBO',
    title:
      'Scaling the CodEval automated grading platform: a study of four processing architectures and a proposed architecture built on a persistent database-backed task queue',
    venue: 'Research work, ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: 'read the research (French)', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    tag: 'SaaS',
    title: 'CodEval · Practical programming assessment platform',
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        Teachers create exams, students write code in a controlled environment, and a worker grades it
        by running the code (C, pseudo-code transpiled to Python) in an <strong>isolated sandbox</strong>{' '}
        against test suites. Designed, built and deployed <strong>on my own</strong>, end to end. The
        subject of my research.
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'EsaticShare · Academic resource sharing platform',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        Students share course material, assignments and opportunities, with a{' '}
        <strong>role and permission system</strong> for uploading, moderation and access, and work on
        application security (authentication, file validation).
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'Cantine Vatel · School canteen management',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        Hackathon project: a single platform for school canteens from primary to high school. Meals
        built from ingredients with <strong>automatic allergen detection</strong>, portions paid pro
        rata, serving waves and seating plan, and a single-use{' '}
        <strong>Ed25519-signed QR ticket</strong>. Food waste tracked per plate.
      </>
    ),
  },
  {
    tag: 'Personal',
    title: 'Finanza · Personal budgeting app (PWA)',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        A personal app, installable on a phone, to track money{' '}
        <strong>pocket by pocket</strong> (cash, mobile money, bank) and earmark part of it for
        savings <strong>vaults</strong> without moving it. Envelope budgeting, 6-month projections
        and a monthly health score.
      </>
    ),
  },
]

export const experience = [
  {
    date: 'Apr. 2025 – Jun. 2025',
    title: 'Business analyst (MOA) intern & full-stack developer',
    org: 'SUNU GROUP / SUNU DIGITECH',
    logo: '/files/logos/sunu-digitech.jpg',
    logoAlt: 'SUNU DigiTech',
    text: (
      <>
        Delivered an <strong>internal order and inventory management platform</strong>, from
        requirements analysis to containerisation:
        <ul className="missions">
          <li>Gathered requirements from business teams and modelled them in <strong>UML</strong>.</li>
          <li>
            <strong>Java / Spring Boot</strong> REST API on PostgreSQL, secured with JWT and role-based
            access control.
          </li>
          <li>
            <strong>React</strong> / Tailwind CSS interfaces; application containerised with{' '}
            <strong>Docker</strong>.
          </li>
        </ul>
      </>
    ),
  },
  {
    date: 'Since Jul. 2026',
    title: 'Head of digital production & communication',
    org: 'A-LEX, alumni of Lycée d\'Excellence Alassane Ouattara (part-time, hybrid)',
    logo: '/files/logos/a-lex.png',
    logoAlt: 'A-LEX',
    text: (
      <>
        <ul className="missions">
          <li>
            Designed and launched the association's <strong>election website</strong>: voting,
            candidate profiles, then the elected executive board's organisation chart.
          </li>
          <li>
            Published the <strong>committee calls for applications</strong>, with one-click
            application through WhatsApp.
          </li>
        </ul>
      </>
    ),
  },
]

export const education = [
  {
    school: "Lycée d'excellence Alassane Ouattara",
    logo: '/files/logos/lycee-alassane-ouattara.png',
    items: [{ date: '2022', title: 'Baccalauréat, mathematics and physics (série C)' }],
  },
  {
    school: 'ESATIC, Abidjan',
    logo: '/files/logos/esatic.jpg',
    items: [
      { date: '2022 – 2025', title: "Bachelor's in Information Systems and Software Engineering" },
      { date: 'In progress', title: "Master's in Software Engineering, Data Engineering and Cloud Computing" },
    ],
  },
]

export const skills = [
  { name: 'Languages', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'Scala', 'SQL'] },
  { name: 'Backend', items: ['FastAPI', 'Spring Boot', 'REST APIs', 'JWT'] },
  { name: 'Frontend & mobile', items: ['React', 'React Native', 'Tailwind CSS'] },
  { name: 'Data', items: ['PostgreSQL', 'Data modelling', 'ORM'] },
  { name: 'Systems', items: ['Docker', 'Linux', 'CI/CD', 'Sandboxing', 'Task queues'] },
  { name: 'Research', items: ['Reproducible benchmarks'] },
]

export const certifications = [
  {
    title: 'SAP BTP Solution Architect · SAP Learning',
    href: 'https://badger.learning.sap.com/verify/xavom-godup-tobyd-vohim-honug',
  },
  { title: 'React Native · Udemy', href: 'https://www.udemy.com/certificate/UC-a7fc0d81-e068-4c44-bc6d-cf562916ee62/' },
  { title: 'English · EF SET (B2)', href: 'https://cert.efset.org/fr/U4JHgB' },
]

export const references = [
  {
    name: 'Georges ASSAN',
    role: 'Head of Business Analysis (MOA), SUNU DigiTech · Internship supervisor',
    email: 'georges.assan@sunu-group.ci',
  },
  {
    name: 'Dr Johnson Eps KOUASSI Grâce',
    role: 'ESATIC · Research supervisor',
    email: 'johnson.kouassi@esatic.edu.ci',
  },
]

export const ui = {
  lang: 'en',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'research', label: 'Research' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Background' },
  ],
  home: 'Home',
  translate: 'Translate this page',
  downloadCv: 'Download my CV',
  available: <>Available for a <strong>6-month software engineering internship</strong> starting <strong>January 2027</strong></>,
  contact: 'Contact me',
  contactSubject: 'Internship – Christ-Phanuel DAGBO',
  softSkills: 'Soft skills',
  sections: { about: 'About', research: 'Research', projects: 'Projects', experience: 'Background' },
  email: 'Email',
  location: 'Location',
  details: 'details, in French',
  repo: 'public repo',
  experience: 'Experience',
  skills: 'Skills',
  certifications: 'Certifications',
  certificate: 'certificate',
  references: 'References',
  education: 'Education',
}
