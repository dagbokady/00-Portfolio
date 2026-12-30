// English version of the portfolio content, served at /en.
// Detail pages (research and projects) stay in French.

export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: 'Software Engineer · Full-stack, Cloud & DevOps',
  degree: "Master's student @ ESATIC",
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      Master's in <strong>Software Engineering</strong>, specialising in{' '}
      <strong>Data Engineering and Cloud Computing</strong>
    </>,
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
}

// Du plus récent au moins récent ; `year` est l'année de début, affichée devant le titre
export const research = [
  {
    authors: 'Christ-Phanuel DAGBO, Othniel Parfait YAO, Ibrahim Kalilou SOUMAHORO',
    supervisor: "supervised by Dr Johnson Eps KOUASSI Grâce",
    title:
      "PromptQA: designing a chatbot for explainable assessment, clarification and rewriting of code generation prompts, with experimental validation on Java",
    venue: 'ESATIC',
    year: '2026',
    status: "in progress",
    page: '/recherche/promptqa',
    links: [{ label: "read the overview (French)", href: '/recherche/promptqa' }],
  },
  {
    authors: 'Christ-Phanuel DAGBO',
    title:
      'Scaling the CodEval automated grading platform: a study of four processing architectures and a proposed architecture built on a persistent database-backed task queue',
    venue: 'ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: 'read the research (French)', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    title: "CodEval · Online university exams, graded automatically",
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        Law, economics, science or computing: the teacher prepares the paper and its answer key,
        students take the exam online, and every script is <strong>graded as soon as it closes</strong>,
        with the teacher having the final say. Designed, built and deployed{' '}
        <strong>on my own</strong>, it is also the subject of my research work.
      </>
    ),
  },
  {
    title: 'EsaticShare · Academic resource sharing platform',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        The ESATIC students' platform: courses, past exam papers, assignments, timetable, elections
        and internship offers <strong>in one place</strong>. A project I{' '}
        <strong>started and led</strong>, carried out with a small team of students.
      </>
    ),
  },
  {
    title: 'Cantine Vatel · School canteen management',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        A whole school canteen, from primary to high school: students choose their dish and portion
        in advance, <strong>their allergies are taken into account automatically</strong>, and they
        are served at the counter with a QR ticket, with no queue. Built <strong>on my own</strong> during a hackathon.
      </>
    ),
  },
  {
    title: 'Visualizer · Architecture and costs of your live projects',
    url: 'https://visualizer.dagbokady.workers.dev/',
    repo: 'https://github.com/dagbokady/visualizer',
    page: '/projets/visualizer',
    text: (
      <>
        A dashboard for developers: the architecture of each deployed project{' '}
        <strong>in 3D or 2D</strong>, its hosting providers, <strong>what it costs and what expires
        soon</strong>. Fills itself in from GitHub and the providers. Public code, designed and
        built <strong>on my own</strong>.
      </>
    ),
  },
  {
    title: "GazGestion · Gas bottle depot management (PWA)",
    page: '/projets/gazgestion',
    text: (
      <>
        A family gas depot's notebook, on a phone: count the bottles left in the evening, and{' '}
        <strong>sales, stock and cash are worked out automatically</strong>. Bottles in{' '}
        <strong>3D</strong>, offline use and sharing across several phones. Designed and built{' '}
        <strong>on my own</strong>.
      </>
    ),
  },
  {
    title: 'Finanza · Personal budgeting app (PWA)',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        A personal app to track money wherever it is (cash, mobile money, bank) and{' '}
        <strong>set it aside for goals without moving it</strong>. Monthly budget, projections and a
        monthly review. Designed and built <strong>on my own</strong>, for my own use.
      </>
    ),
  },
  {
    title: "Mc.Johnson & Partners · Showcase website for an architecture firm",
    url: 'https://mc-johnson-partners.com',
    text: (
      <>
        Showcase website for an architecture, urban planning and real estate investment advisory
        firm in Abidjan: the firm, its team and its{' '}
        <strong>projects in pictures</strong>, one by one. Built{' '}
        <strong>for a client</strong>, Dr Johnson Eps KOUASSI Grâce, and put online.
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
  view: 'See more',
  more: 'More about the project',
  site: 'Project website',
  skip: 'Skip to content',
  lang: 'en',
  nav: [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'research', label: 'Research' },
    { id: 'experience', label: 'Background' },
  ],
  links: 'Links',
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
