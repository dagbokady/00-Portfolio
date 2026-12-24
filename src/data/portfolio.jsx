export const identity = {
  name: 'Christ-Phanuel DAGBO',
  fullName: 'DAGBO Kady Christ-Phanuel',
  photo: '/files/photo.webp',
  role: 'Ingénieur logiciel · Full-stack & Cloud',
  degree: 'Étudiant en Master II @ ESATIC',
  cv: '/files/CV_DAGBO_Christ-Phanuel.pdf',
  schoolLogo: '/files/logos/esatic.jpg',
  bio: [
    <>
      Master II <strong>Génie logiciel</strong> option{' '}
      <strong>Ingénierie Data et Cloud Computing</strong>
    </>,
    "Recherche sur l'évaluation automatique de code et la montée en charge des systèmes de correction.",
  ],
  location: "Abidjan, Côte d'Ivoire",
  email: 'dagbokady@gmail.com',
  phone: '+225 07 79 03 14 54',
  links: [
    { label: 'GitHub', href: 'https://github.com/dagbokady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  ],
  languages: [
    { label: 'Français (natif)', flag: 'fr' },
    { label: 'Anglais (B2)', flag: 'gb' },
  ],
  softSkills: ['Autonomie', 'Rigueur', "Esprit d'analyse", 'Communication', 'Travail en équipe', 'Gestion de projet'],
}

// Page « Liens » (/liens) : pour ajouter un lien, ajouter une ligne ici.
// `icon` renvoie à une icône de ICONS dans App.jsx
export const linksName = 'Christ-Phanuel' // nom affiché sur cette page
export const linksPhoto = '/files/photo-liens.webp'
export const socials = [
  { label: 'LinkedIn', handle: 'Phanuel', href: 'https://www.linkedin.com/in/christ-phanuel-dagbo', icon: 'linkedin' },
  { label: 'GitHub', handle: '@dagbokady', href: 'https://github.com/dagbokady', icon: 'github' },
  { label: 'Instagram', handle: '@phanuel.kdy', href: 'https://www.instagram.com/phanuel.kdy/', icon: 'instagram' },
  { label: 'TikTok', handle: '@phanuel.kdy', href: 'https://www.tiktok.com/@phanuel.kdy', icon: 'tiktok' },
]

export const about = {
  intro: (
    <>
      Bonjour ! Je suis Christ-Phanuel DAGBO, <strong>ingénieur logiciel</strong> et étudiant en{' '}
      <strong>Master II Génie logiciel</strong>, option{' '}
      <strong>Ingénierie Data et Cloud Computing</strong>, à l'<strong>ESATIC</strong> (Abidjan).
      J'analyse les besoins réels et je conçois des solutions logicielles{' '}
      <strong>fiables, performantes et orientées utilisateur</strong>.
    </>
  ),
  interests: (
    <>
      Ma recherche porte sur la{' '}
      <strong>montée en charge des plateformes de correction automatique de programmes</strong> et sur la{' '}
      <strong>qualité des prompts de génération de code</strong> :
    </>
  ),
  topics: [
    'Évaluation automatique de programmes (correction par tests)',
    "Parallélisme et passage à l'échelle, sur un ou plusieurs serveurs",
    'Files de tâches persistantes et tolérance aux pannes',
    'Exécution de code isolée (sandbox)',
    "Évaluation et clarification des prompts de génération de code",
  ],
}

// Du plus récent au moins récent ; `year` est l'année de début, affichée devant le titre
export const research = [
  {
    authors: 'Christ-Phanuel DAGBO, Othniel Parfait YAO, Ibrahim Kalilou SOUMAHORO',
    supervisor: "sous la supervision du Dr Johnson Eps KOUASSI Grâce",
    title:
      "PromptQA : conception d'un chatbot d'évaluation explicable, de clarification et de reformulation des prompts de génération de code, validation expérimentale sur Java",
    venue: 'ESATIC',
    year: '2026',
    status: "en cours",
    page: '/recherche/promptqa',
    links: [{ label: "lire la présentation", href: '/recherche/promptqa' }],
  },
  {
    authors: 'Christ-Phanuel DAGBO',
    title:
      "Montée en charge de la plateforme de correction automatique CodEval : étude de quatre architectures de traitement et proposition d'une architecture fondée sur une file de tâches persistante en base de données",
    venue: 'ESATIC',
    year: '2026',
    page: '/recherche/codeval',
    links: [{ label: 'lire la recherche', href: '/recherche/codeval' }],
  },
]

export const projects = [
  {
    tag: 'SaaS',
    title: "CodEval · Plateforme d'évaluation pratique en programmation",
    url: 'https://codeval.space',
    repo: 'https://github.com/dagbokady/codevalpublic',
    page: '/projets/codeval',
    text: (
      <>
        Plateforme d'examens de programmation en ligne : l'enseignant prépare l'épreuve, les
        étudiants composent directement sur la plateforme et leurs copies sont{' '}
        <strong>corrigées et notées automatiquement</strong>. Conçue, développée et mise en ligne{' '}
        <strong>seul</strong>, elle est aussi l'objet de mon travail de recherche.
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'EsaticShare · Plateforme de ressources académiques',
    url: 'https://esaticshare.vercel.app',
    repo: 'https://github.com/dagbokady/esaticshare',
    page: '/projets/esaticshare',
    text: (
      <>
        La plateforme des étudiants de l'ESATIC : cours, sujets d'examens, devoirs, emploi du
        temps, élections et offres de stage <strong>au même endroit</strong>. Projet que j'ai{' '}
        <strong>lancé et dirigé</strong>, porté avec une petite équipe d'étudiants.
      </>
    ),
  },
  {
    tag: 'Web',
    title: 'Cantine Vatel · Gestion de cantine scolaire',
    url: 'https://cantine-vatel-ten.vercel.app',
    repo: 'https://github.com/dagbokady/cantine-vatel',
    page: '/projets/cantine-vatel',
    text: (
      <>
        Toute la cantine d'un établissement, du primaire au lycée : l'élève choisit son plat et sa
        portion à l'avance, <strong>ses allergies sont prises en compte automatiquement</strong>, et
        il passe au comptoir avec un ticket QR, sans file d'attente. Réalisé <strong>seul</strong>, lors d'un hackathon.
      </>
    ),
  },
  {
    tag: 'Projet perso',
    title: 'Finanza · Gestion de budget personnelle (PWA)',
    repo: 'https://github.com/dagbokady/coffre',
    page: '/projets/finanza',
    text: (
      <>
        Application personnelle pour suivre son argent là où il se trouve (cash, mobile money,
        banque) et <strong>mettre de côté pour ses objectifs sans le déplacer</strong>. Budget du
        mois, projections et bilan mensuel. Conçue et développée <strong>seul</strong>, pour mon
        propre usage.
      </>
    ),
  },
  {
    tag: 'Client',
    title: "Mc.Johnson & Partners · Site vitrine d'une agence d'architecture",
    url: 'https://mc-johnson-partners.com',
    text: (
      <>
        Site vitrine d'une agence d'architecture, d'urbanisme et de conseil en investissement
        immobilier à Abidjan : présentation de l'agence, de son équipe et de ses{' '}
        <strong>réalisations en images</strong>, projet par projet. Réalisé{' '}
        <strong>pour un client</strong>, le Dr Johnson Eps KOUASSI Grâce, et mis en ligne.
      </>
    ),
  },
]

// Réalisations et résultats plutôt que missions
export const experience = [
  {
    date: 'Avr. 2025 – Juin 2025',
    title: 'Stagiaire MOA & développeur full-stack',
    org: 'SUNU GROUP / SUNU DIGITECH',
    logo: '/files/logos/sunu-digitech.jpg',
    logoAlt: 'SUNU DigiTech',
    text: (
      <>
        Livré une <strong>plateforme interne de gestion des commandes et des stocks</strong>, de
        l'analyse des besoins à la mise en conteneur :
        <ul className="missions">
          <li>Besoins recueillis auprès du métier et modélisés en <strong>UML</strong>.</li>
          <li>
            API REST <strong>Java / Spring Boot</strong> sur PostgreSQL, sécurisée par JWT et
            contrôle d'accès par rôle.
          </li>
          <li>
            Interfaces <strong>React</strong> / Tailwind CSS ; application conteneurisée avec{' '}
            <strong>Docker</strong>.
          </li>
        </ul>
      </>
    ),
  },
  {
    date: 'Depuis juil. 2026',
    title: 'Responsable production digitale & communication',
    org: "A-LEX, Anciens du Lycée d'Excellence Alassane Ouattara (temps partiel, hybride)",
    logo: '/files/logos/a-lex.png',
    logoAlt: 'A-LEX',
    text: (
      <>
        <ul className="missions">
          <li>
            Conçu et mis en ligne le <strong>site des élections</strong> de l'association : vote et
            présentation des candidats, puis organigramme du Bureau exécutif élu.
          </li>
          <li>
            Publié les <strong>appels à candidature des commissions</strong>, avec envoi de la
            candidature en un clic par WhatsApp.
          </li>
        </ul>
      </>
    ),
  },
]

// Écrit du plus ancien au plus récent ; affiché à l'envers (voir data/index.js), un logo par établissement
export const education = [
  {
    school: "Lycée d'excellence Alassane Ouattara",
    logo: '/files/logos/lycee-alassane-ouattara.png',
    items: [{ date: '2022', title: 'Baccalauréat série C' }],
  },
  {
    school: 'ESATIC, Abidjan',
    logo: '/files/logos/esatic.jpg',
    items: [
      { date: '2022 – 2025', title: "Licence Systèmes d'Information et Génie Logiciel" },
      { date: 'En cours', title: 'Master II Génie logiciel, option Ingénierie Data et Cloud Computing' },
    ],
  },
]

export const skills = [
  { name: 'Langages', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'Scala', 'SQL'] },
  { name: 'Backend', items: ['FastAPI', 'Spring Boot', 'API REST', 'JWT'] },
  { name: 'Frontend & mobile', items: ['React', 'React Native', 'Tailwind CSS'] },
  { name: 'Données', items: ['PostgreSQL', 'Modélisation', 'ORM'] },
  { name: 'Systèmes', items: ['Docker', 'Linux', 'CI/CD', 'Sandbox', 'Files de tâches'] },
  { name: 'Recherche', items: ['Bancs de mesure reproductibles'] },
]

export const certifications = [
  {
    title: 'SAP BTP Solution Architect · SAP Learning',
    href: 'https://badger.learning.sap.com/verify/xavom-godup-tobyd-vohim-honug',
  },
  { title: 'React Native · Udemy', href: 'https://www.udemy.com/certificate/UC-a7fc0d81-e068-4c44-bc6d-cf562916ee62/' },
  { title: 'English · EF SET (B2)', href: 'https://cert.efset.org/fr/U4JHgB' },
]

// Textes de l'interface
export const references = [
  {
    name: 'Georges ASSAN',
    role: "Responsable Maîtrise d'Ouvrage, SUNU DigiTech · Tuteur de stage",
    email: 'georges.assan@sunu-group.ci',
  },
  {
    name: 'Dr Johnson Eps KOUASSI Grâce',
    role: 'ESATIC · Encadrement du travail de recherche',
    email: 'johnson.kouassi@esatic.edu.ci',
  },
]

export const ui = {
  view: 'Voir plus',
  more: 'En savoir plus sur le projet',
  site: 'Site du projet',
  skip: 'Aller au contenu',
  lang: 'fr',
  nav: [
    { id: 'about', label: 'À propos' },
    { id: 'projects', label: 'Projets' },
    { id: 'research', label: 'Recherche' },
    { id: 'experience', label: 'Parcours' },
  ],
  links: 'Liens',
  home: 'Accueil',
  translate: 'Traduire la page',
  downloadCv: 'Télécharger mon CV',
  available: <>Disponible pour un <strong>stage de 6 mois en ingénierie logicielle</strong> à partir de <strong>janvier 2027</strong></>,
  contact: 'Me contacter',
  contactSubject: 'Candidature stage – Christ-Phanuel DAGBO',
  softSkills: 'Compétences transversales',
  sections: { about: 'À propos', research: 'Travaux de recherche', projects: 'Projets', experience: 'Parcours' },
  email: 'Email',
  location: 'Localisation',
  details: 'détails',
  repo: 'dépôt public',
  experience: 'Expérience',
  skills: 'Compétences',
  certifications: 'Certifications',
  certificate: 'certificat',
  references: 'Références',
  education: 'Formation',
}
