// Pages détaillées des projets : contenu public de chaque projet (repris de son dépôt vitrine)
import { useEffect } from 'react'
import { identity, projects } from './data/portfolio.jsx'
import { APP_LOGOS } from './data/techs.js'
import { Picture, Table, Code, DocLayout, Cite } from './article.jsx'
import { CodevalArchitecture, CodevalLifecycle, CodevalWorkflow, EsaticShareArchitecture, CantineVatelArchitecture, GazGestionArchitecture, VisualizerArchitecture } from './diagrams/projects.jsx'

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
    />
  </svg>
)

const SITE_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42L17.59 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  </svg>
)

function ProjectLinks({ site, repo }) {
  if (!site && !repo) return null
  return (
    <div className="p-links">
      {/* Un projet sans démo en ligne n'affiche que son dépôt */}
      {site && (
        <a className="download-button" href={site} target="_blank" rel="noreferrer">
          {SITE_ICON}
          Voir le projet
        </a>
      )}
      {repo && (
        <a className={site ? 'download-button secondary' : 'download-button'} href={repo} target="_blank" rel="noreferrer">
          {GITHUB_ICON}
          Dépôt public
        </a>
      )}
    </div>
  )
}

const CONTACT_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm8 7.2L19.2 7H4.8L12 12.2Zm0 2.4L4 8.8V17h16V8.8l-8 5.8Z" />
  </svg>
)

// Applications pour téléphone : trois écrans côte à côte en haut de page, coupés en bas
function PhoneHero({ images }) {
  return (
    <div className="p-hero">
      {images.map(([src, alt]) => <img key={src} src={src} alt={alt} width="620" height="1342" />)}
    </div>
  )
}

// Projet suivant, dans l'ordre de la page d'accueil, parmi ceux qui ont une page ; le dernier renvoie au premier
function NextProject({ title }) {
  const pages = projects.filter((project) => project.page?.startsWith('/projets/'))
  const index = pages.findIndex((project) => project.title.startsWith(`${title} · `))
  const next = pages[(index + 1) % pages.length]
  const [name, description] = next.title.split(' · ')
  return (
    <a className="p-next" href={next.page}>
      {APP_LOGOS[name] && <img src={`/files/logos/projets/${APP_LOGOS[name]}.webp`} alt="" width="40" height="40" />}
      <span className="p-next-text">
        <small>Projet suivant</small>
        <strong>{name}</strong>
        <span>{description}</span>
      </span>
      <span className="p-next-arrow" aria-hidden="true">→</span>
    </a>
  )
}

// Liste numérotée des références ; chaque entrée est appelée dans le texte par <Cite n={…} />
function References({ items }) {
  return (
    <section>
      <h2>Références</h2>
      <ol className="r-refs">
        {items.map((ref, i) => (
          <li key={i} id={`ref-${i + 1}`}>
            {ref.text}
            {ref.href && (
              <>
                {' '}
                <a href={ref.href} {...(ref.href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                  {ref.href.startsWith('/') ? 'lire en ligne' : ref.href.replace(/^https?:\/\//, '')}
                </a>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

const CODEVAL_REFS = [
  { text: <>C.-P. Dagbo, « Montée en charge de la plateforme de correction automatique CodEval », travail de recherche, ESATIC, 2026.</>, href: '/recherche/codeval' },
  { text: <>S. Wasik et al., « A Survey on Online Judge Systems and Their Applications », <em>ACM Computing Surveys</em>, vol. 51, n° 1, 2018.</>, href: 'https://doi.org/10.1145/3143560' },
  { text: <>PostgreSQL, documentation de <code>SELECT</code> : clause de verrouillage <code>FOR UPDATE … SKIP LOCKED</code>.</>, href: 'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE' },
  { text: <>SQLAlchemy 2.0, documentation.</>, href: 'https://docs.sqlalchemy.org/en/20/' },
  { text: <>FastAPI, documentation.</>, href: 'https://fastapi.tiangolo.com/' },
  { text: <>Alembic, documentation des migrations.</>, href: 'https://alembic.sqlalchemy.org/' },
  { text: <>IETF, RFC 7208 (SPF), RFC 6376 (DKIM) et RFC 7489 (DMARC).</>, href: 'https://www.rfc-editor.org/rfc/rfc7489' },
]

const ESATICSHARE_REFS = [
  { text: <>OWASP, <em>File Upload Cheat Sheet</em> (contrôle du type réel des fichiers, liste blanche).</>, href: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html' },
  { text: <>IETF, RFC 6266 : utilisation de l'en-tête <code>Content-Disposition</code> en HTTP.</>, href: 'https://www.rfc-editor.org/rfc/rfc6266' },
  { text: <>IETF, RFC 7519 : JSON Web Token (JWT).</>, href: 'https://www.rfc-editor.org/rfc/rfc7519' },
  { text: <>IETF, RFC 6797 : HTTP Strict Transport Security (HSTS).</>, href: 'https://www.rfc-editor.org/rfc/rfc6797' },
  { text: <>IETF, RFC 9309 : Robots Exclusion Protocol (<code>robots.txt</code>).</>, href: 'https://www.rfc-editor.org/rfc/rfc9309' },
  { text: <>IETF, RFC 8292 : identification du serveur d'application pour le Web Push (VAPID).</>, href: 'https://www.rfc-editor.org/rfc/rfc8292' },
  { text: <>FastAPI, documentation des WebSockets.</>, href: 'https://fastapi.tiangolo.com/advanced/websockets/' },
  { text: <>MDN, applications web progressives (manifeste et Service Worker).</>, href: 'https://developer.mozilla.org/fr/docs/Web/Progressive_web_apps' },
]

function ProjectPage({ title, tagline, kicker, site, repo, publicSource, hero, children }) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} · ${identity.name}`
    return () => { document.title = previous }
  }, [title])

  return (
    <DocLayout>
      <a className="back-link" href="/#projects">← Retour au portfolio</a>
      <header className="r-header">
        <div className="r-kicker">{kicker}</div>
        <h1>
          {APP_LOGOS[title] && <img className="app-logo" src={`/files/logos/projets/${APP_LOGOS[title]}.webp`} alt="" width="34" height="34" />}
          {title}
        </h1>
        <p className="r-subtitle">{tagline}</p>
        <ProjectLinks site={site} repo={repo} />
        {hero && <PhoneHero images={hero} />}
      </header>
      {children}
      <div className="r-download">
        <p>
          {publicSource
            ? "Une question sur ce projet, ou envie d'une démonstration ? Le code source complet est public."
            : "Une question sur ce projet, ou envie d'une démonstration ? Le code source est privé, avec accès en lecture sur demande."}
        </p>
        <div className="p-links">
          <a className="download-button p-contact" href={`mailto:${identity.email}?subject=${encodeURIComponent(`À propos de ${title}`)}`}>
            {CONTACT_ICON}
            Me contacter
          </a>
        </div>
        <p className="p-email">{identity.email}</p>
        <ProjectLinks site={site} repo={repo} />
      </div>
      <NextProject title={title} />
      <a className="back-link p-back" href="/#projects">← Retour au portfolio</a>
    </DocLayout>
  )
}

const CODEVAL_IMG = '/files/projets/codeval'

export function CodEval() {
  return (
    <ProjectPage
      title="CodEval"
      kicker="SaaS · Projet personnel · En production"
      tagline="Des épreuves universitaires en ligne, toutes matières, corrigées dès la clôture."
      site="https://codeval.space"
      repo="https://github.com/dagbokady/codevalpublic"
    >
      <section>
        <Picture src={`${CODEVAL_IMG}/accueil.webp`} alt="Page d'accueil de CodEval, avec une copie de droit corrigée" caption="Page d'accueil de CodEval" />
        <p>
          Droit, économie, sciences, lettres ou informatique : l'enseignant prépare le sujet et son
          corrigé, CodEval fait passer l'épreuve et note chaque copie. Dès la clôture, les copies
          sont figées puis corrigées question par question ; les programmes, eux, sont compilés et
          exécutés dans un bac à sable. L'enseignant relit, ajuste et garde le dernier mot.
        </p>
        <aside className="r-note">
          <strong>Le code source est privé.</strong> Le dépôt public présente le projet : ce qu'il
          fait, comment il est construit et les choix techniques qui le structurent.
        </aside>
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <p>
          Le parcours complet d'une épreuve, vu par l'enseignant puis par l'étudiant. Les noms et
          les notes des captures sont fictifs.
        </p>

        <h3>Côté enseignant</h3>
        <p>
          <strong>Suivre ses classes.</strong> L'accueil réunit la session en cours, les copies à
          corriger, l'évolution de la moyenne, l'agenda et les élèves à suivre. Les étudiants
          rejoignent une classe par code ou par lien d'invitation.
        </p>
        <Picture src={`${CODEVAL_IMG}/prof-accueil.webp`} alt="Accueil de l'enseignant : session en direct, évolution de la moyenne, agenda et élèves à suivre" caption="L'accueil de l'enseignant" />
        <p>
          <strong>Composer le sujet.</strong> Il s'écrit <strong>sur la feuille elle-même</strong>,
          telle que l'étudiant la recevra, avec le corrigé à l'encre rouge. Les exercices se
          rangent dans une banque réutilisable ou se partagent entre enseignants dans un espace
          communautaire.
        </p>
        <Picture src={`${CODEVAL_IMG}/prof-sujet.webp`} alt="Éditeur de sujet : QCM et vrai ou faux avec les bonnes réponses entourées en rouge" caption="Le sujet et son corrigé se préparent au même endroit" />
        <p>
          <strong>Surveiller en direct.</strong> Qui compose, qui a rendu, qui a quitté la page :
          tout se lit pendant l'épreuve, que l'enseignant peut prolonger ou clôturer à tout moment.
        </p>
        <Picture src={`${CODEVAL_IMG}/prof-session.webp`} alt="Suivi de session : temps restant, étudiants connectés, sorties détectées et copies rendues" caption="Le suivi de l'épreuve en temps réel" />
        <p>
          <strong>Relire et ajuster.</strong> Les notes arrivent dès la clôture. L'enseignant relit
          chaque copie, écrit ses appréciations et modifie une note si besoin ; chaque{' '}
          <strong>réajustement est tracé</strong> (auteur, ancienne note, motif, date). Il rend les
          copies quand il le décide.
        </p>
        <Picture src={`${CODEVAL_IMG}/prof-resultats.webp`} alt="Résultats d'un devoir : moyenne, répartition des notes et relevé par exercice" caption="Les résultats d'un devoir, avant la remise des copies" />
        <Picture src={`${CODEVAL_IMG}/prof-copie.webp`} alt="Copie de langage C corrigée : le programme de l'étudiant et le résultat des jeux de tests" caption="Un programme compilé, lancé et noté sur ses jeux de tests" />
        <p>
          <strong>Tenir le relevé.</strong> Notes et moyennes par matière, rattrapage réservé aux
          étudiants choisis, export Excel.
        </p>
        <Picture src={`${CODEVAL_IMG}/notes-classe.webp`} alt="Tableau des notes de la classe avec moyennes et export Excel" caption="Notes et moyennes de la classe, prêtes à exporter" />

        <h3>Côté étudiant</h3>
        <p>
          <strong>Retrouver ses épreuves.</strong> En cours, à venir ou terminées, avec le temps
          restant et les notes publiées.
        </p>
        <Picture src={`${CODEVAL_IMG}/etudiant-accueil.webp`} alt="Accueil de l'étudiant : épreuve en cours, épreuve à venir et notes des épreuves terminées" caption="L'accueil de l'étudiant" />
        <p>
          <strong>Composer comme dans une salle d'examen.</strong> L'étudiant avance de question en
          question, avec le temps restant et l'état de l'enregistrement toujours visibles.
        </p>
        <Picture src={`${CODEVAL_IMG}/etudiant-epreuve.webp`} alt="Épreuve en cours : une question de biologie, le compte à rebours et l'avancement" caption="L'épreuve, côté étudiant" />
        <ul>
          <li><strong>Plein écran, collage bloqué, sorties de page signalées</strong>, selon les règles fixées par l'enseignant. Au-delà du nombre de sorties autorisé, la copie est gelée.</li>
          <li><strong>Résistance aux coupures</strong> : les réponses restent sur l'appareil et repartent vers le serveur au retour du réseau.</li>
          <li><strong>Compte à rebours synchronisé sur l'horloge du serveur</strong>, pas sur celle du poste.</li>
        </ul>
        <p>
          <strong>Comprendre sa note.</strong> Une fois les résultats publiés, l'étudiant retrouve
          sa copie annotée, question par question, avec l'appréciation de l'enseignant et le corrigé.
        </p>
        <Picture src={`${CODEVAL_IMG}/etudiant-copie.webp`} alt="Copie de biologie corrigée et notée 16 sur 20" caption="La copie corrigée" />
        <Picture src={`${CODEVAL_IMG}/etudiant-corrige.webp`} alt="Corrigé du devoir, avec les réponses attendues en vert" caption="Le corrigé, disponible après la publication" />
        <p>
          <strong>Contester une question.</strong> L'étudiant explique ce qui mérite d'être relu ;
          l'enseignant accepte ou refuse, en répondant dans les deux cas.
        </p>
        <Picture src={`${CODEVAL_IMG}/etudiant-reclamation.webp`} alt="Fenêtre de réclamation sur une question, avec le motif de l'étudiant" caption="Une réclamation porte sur une question précise" />

        <h3>Des questions pour chaque matière</h3>
        <Table
          rows={[
            ['Type', 'Correction'],
            ['QCM', 'Choix unique ou multiple, note partielle'],
            ['Vrai ou faux', "Proportion d'affirmations correctement tranchées"],
            ['Correspondance', 'Proportion de paires correctement reliées'],
            ['Réponse rédigée', "Formulations acceptées ou notions attendues, chacune rapportant ses points ; évaluation par IA si l'enseignant l'active"],
            ['Texte à trous et tableau', 'Chaque case est notée à part, avec une image dans l\'énoncé si besoin'],
            ['Code en langage C', 'Compilation, exécution en bac à sable et jeux de tests (C++ et Python bientôt ouverts)'],
            ['Algorithme', "Écrit dans la notation du cours, traduit en Python, puis soumis au même bac à sable et aux mêmes tests"],
          ]}
        />
        <Picture src={`${CODEVAL_IMG}/copie-informatique.webp`} alt="Copie d'algorithmique et langage C corrigée" caption="En informatique, le programme est compilé puis lancé sur les jeux de tests" />
        <Picture src={`${CODEVAL_IMG}/copie-biologie.webp`} alt="Copie de biologie corrigée, avec un schéma et un texte à trous" caption="En biologie, un schéma et un texte à trous" />

        <h3>L'IA, en option</h3>
        <p>
          Les QCM, les vrais ou faux et les programmes sont corrigés sans IA. L'enseignant peut
          brancher sa propre clé (Gemini, OpenAI, Anthropic ou Mistral) pour évaluer des réponses
          rédigées ou préparer un sujet. Aucune note n'est visible avant qu'il ne la publie.
        </p>

        <h3>Côté administration</h3>
        <p>
          Validation des demandes d'accès des enseignants, gestion des écoles, des utilisateurs et
          des classes, ouverture ou fermeture des langages, journal d'audit filtrable.
        </p>

        <h3>Sur téléphone</h3>
        <p>
          CodEval s'installe comme une application depuis le navigateur, sans passer par un store,
          sur Android, iPhone, iPad et ordinateur.
        </p>
        <div className="p-phones p-single">
          <Picture src={`${CODEVAL_IMG}/mobile.webp`} alt="CodEval sur téléphone" caption="Version mobile" />
        </div>
      </section>

      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Rôle', 'Conception, développement et déploiement, seul, de bout en bout'],
            ['Public', 'Universités et écoles : TD, TP, partiels et rattrapages'],
            ['Stack', 'Python 3.12 · FastAPI · SQLAlchemy 2 · PostgreSQL · Alembic · React 19 · Vite · TanStack Query · CodeMirror'],
            ['Infra', 'VPS Contabo (migré depuis Render) · Docker · Caddy (HTTPS) · base Supabase · e-mails transactionnels'],
            ['Utilisateurs', 'Administration, enseignants et étudiants'],
          ]}
        />
      </section>

      <section>
        <h2>Le problème</h2>
        <p>
          Corriger des dizaines ou des centaines de copies prend des soirées entières, et les
          étudiants attendent leurs notes. Passer l'épreuve sur machine pose d'autres problèmes :
          copier-coller, onglets ouverts à côté, coupures de réseau et, en informatique, des
          programmes à compiler un par un.
        </p>
        <p>
          CodEval est né pour les épreuves de programmation, puis s'est ouvert à toutes les
          matières. Il reprend les règles de l'épreuve sur papier (temps limité, copie rendue et
          figée, pas d'exécution du code pendant l'épreuve) et automatise le reste : la
          surveillance, le gel des copies, la correction et le relevé de notes.
        </p>
      </section>

      <section>
        <h2>Comment ça fonctionne</h2>
        <CodevalWorkflow />
        <Picture src={`${CODEVAL_IMG}/correction.webp`} alt="Correction en cours : les notes apparaissent copie par copie" caption="À la clôture, chaque réponse est comparée au corrigé (données d'exemple)" />
      </section>

      <section>
        <h2>Architecture</h2>
        <CodevalArchitecture />
        <CodevalLifecycle />
        <h3>Choix techniques</h3>
        <ul>
          <li><strong>Correction hors de l'API.</strong> Les réponses sont corrigées par des workers distincts et réplicables, pour qu'une correction massive ne ralentisse pas les étudiants qui composent au même moment.</li>
          <li><strong>Une tâche par réponse.</strong> C'est l'architecture proposée dans mon travail de recherche <Cite n={1} /> : lancer une correction dépose une tâche par copie et par exercice, et chaque worker réserve un lot.</li>
          <li><strong>Pas d'infrastructure superflue.</strong> Pas de Redis ni de RabbitMQ : la file est une table PostgreSQL, et la réservation sans attente (<code>SKIP LOCKED</code>) <Cite n={3} /> suffit à faire coexister plusieurs workers.</li>
          <li><strong>Reprise après panne.</strong> Chaque tâche réservée porte un bail, prolongé tant que le worker vit. S'il s'arrête, ses tâches reviennent à la file, sans doublon.</li>
          <li><strong>Des voies séparées.</strong> Le worker qui exécute les programmes n'a ni accès à Internet ni clés secrètes ; celui qui appelle l'IA n'exécute jamais de code étudiant.</li>
          <li><strong>Intégrité des corrigés.</strong> Les bonnes réponses ne quittent jamais le serveur avant la publication des résultats : elles sont retirées de tout ce qui est envoyé à l'étudiant.</li>
          <li><strong>Copies figées à la clôture.</strong> L'API refuse ensuite toute écriture : la correction ne démarre jamais sur une copie encore modifiable.</li>
          <li><strong>Multi-établissements.</strong> Les données sont rattachées à une organisation et filtrées à chaque requête ; un enseignant ne voit que ses propres évaluations.</li>
          <li><strong>Traçabilité.</strong> Ajustements de note, opérations sensibles et incidents sont journalisés.</li>
        </ul>
        <p>Le principe de la réservation d'un lot, simplifié en SQL :</p>
        <Code>{`UPDATE correction_tasks
SET status = 'running', worker = :worker, lease_until = :bail
WHERE id IN (
  SELECT id FROM correction_tasks
  WHERE status = 'pending'
     OR (status = 'running' AND lease_until < now())
  ORDER BY priority DESC, id
  LIMIT :lot
  FOR UPDATE SKIP LOCKED
)
RETURNING *;`}</Code>
      </section>

      <section>
        <h2>Qualité et déploiement</h2>
        <ul>
          <li><strong>Tests sur PostgreSQL</strong> (mêmes types et mêmes verrous qu'en production) couvrant le parcours complet : rôles, création d'une évaluation, session, sauvegarde, gel, <strong>correction réelle avec compilation et exécution</strong>, ajustement tracé, export.</li>
          <li><strong>Migrations</strong> Alembic <Cite n={6} />, schéma reproductible sur base vide.</li>
          <li><strong>Déploiement</strong> conteneurisé (Docker) sur un <strong>VPS Contabo</strong>, après migration depuis Render, HTTPS automatique, sauvegardes automatisées.</li>
          <li><strong>E-mails</strong> transactionnels avec domaine authentifié (SPF / DKIM / DMARC) <Cite n={7} />.</li>
        </ul>
      </section>

      <section>
        <h2>Ce que ce projet m'a appris</h2>
        <ul>
          <li>Concevoir un système où <strong>l'intégrité est garantie côté serveur</strong>, pas par l'interface.</li>
          <li>Faire tourner <strong>du code non fiable</strong> en limitant ce qu'il peut atteindre.</li>
          <li>Utiliser PostgreSQL comme <strong>file de tâches concurrente</strong> et rendre un traitement <strong>idempotent</strong>.</li>
          <li><strong>Mesurer avant d'optimiser</strong> : le banc de mesure a montré où se trouvait vraiment la limite de passage à l'échelle.</li>
          <li><strong>Élargir un produit</strong> d'une matière à toutes, sans réécrire son moteur de correction.</li>
        </ul>
      </section>

      <References items={CODEVAL_REFS} />
    </ProjectPage>
  )
}

const ESATICSHARE_REPO = 'https://github.com/dagbokady/esaticshare'

export function EsaticShare() {
  return (
    <ProjectPage
      title="EsaticShare"
      kicker="Web · PWA · En production"
      tagline="La plateforme collaborative des étudiants de l'ESATIC (Abidjan, Côte d'Ivoire) : cours, examens, devoirs, emploi du temps, élections, stages et jeux, en un seul endroit."
      site="https://esaticshare.vercel.app"
      repo={ESATICSHARE_REPO}
    >
      <section>
        <Picture src="/files/projets/esaticshare/preview.webp" alt="Page d'accueil d'EsaticShare" caption="Page d'accueil d'EsaticShare" />
        <aside className="r-note">
          <strong>Le dépôt public est une vitrine.</strong> Le code source complet est dans un dépôt
          privé, parce que l'application est en production et gère des données d'étudiants. Le
          dépôt public présente le projet, l'architecture, les choix techniques et quelques
          extraits de code.
        </aside>
      </section>

      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Problème', 'Les supports de cours, sujets d\'examens et informations de classe circulaient en vrac sur WhatsApp : ils se perdaient, se retrouvaient en double et n\'étaient pas vérifiés.'],
            ['Solution', 'Une application web installable (PWA) organisée par classe, où chaque promotion partage, valide et retrouve ses ressources, avec la vie de classe autour (devoirs, annonces, élections, sondages).'],
            ['Utilisateurs', "Étudiants de l'ESATIC, du cycle préparatoire au master, ainsi que les délégués, les présidents de promotion et le bureau des étudiants (C2E)."],
            ['Mon rôle', 'Initiateur et développeur principal (full-stack) : environ 90 % des 300+ commits, de la conception de la base de données au déploiement. Le reste vient d\'une petite équipe d\'étudiants contributeurs.'],
            ['Période', "Mars 2026 à aujourd'hui, en développement actif"],
            ['Production', 'Frontend sur Vercel, API sur Render, base PostgreSQL, fichiers sur Cloudflare R2'],
          ]}
        />
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <h3>Scolarité</h3>
        <ul>
          <li><strong>Documents de classe</strong> : dépôt de cours, TD, sujets et corrigés (PDF, images, Word, PowerPoint), puis <strong>validation communautaire</strong>. Un fichier est publié quand <strong>70 % des membres actifs</strong> l'ont approuvé.</li>
          <li><strong>Devoirs</strong> : publiés par le délégué, avec calendrier, échéances et <strong>rappels automatiques</strong>.</li>
          <li><strong>Emploi du temps</strong> : un éditeur visuel pour les délégués, une consultation simple pour tous.</li>
          <li><strong>Simulateur de moyennes</strong> : calcul par UE et ECUE, avec les coefficients réels de chaque filière.</li>
          <li><strong>Mémoires</strong> : la bibliothèque des mémoires de fin d'études.</li>
        </ul>
        <h3>Vie de classe et gouvernance</h3>
        <ul>
          <li><strong>Hiérarchie de rôles</strong> : étudiant, (vice-)délégué, président de promotion, président C2E, admin. Un même compte peut <strong>cumuler deux rôles</strong>.</li>
          <li><strong>Élection du délégué</strong>, entièrement automatisée : ouverture du scrutin à J+7 après la rentrée, clôture à J+14, le 1er devient délégué et le 2e vice-délégué.</li>
          <li><strong>Migration de fin d'année</strong> : chaque étudiant passe au niveau suivant selon un <strong>graphe de progression</strong> qui décrit les filières (cycle ingénieur fermé, licences qui se ramifient en L2, passerelle vers le master par concours, puis statut alumni).</li>
          <li><strong>Annonces ciblées</strong> (par classe, niveau ou filière), <strong>sondages</strong>, <strong>discussion générale</strong>, notifications.</li>
        </ul>
        <h3>Insertion professionnelle</h3>
        <ul>
          <li><strong>Veille automatique d'offres de stage et d'emploi</strong> : collecte depuis des sources ivoiriennes publiques, dans le respect de <code>robots.txt</code> <Cite n={5} />, puis filtrage par pays et par filière tech. Rien n'est publié sans validation de l'admin.</li>
          <li><strong>Annuaire des entreprises d'accueil</strong>, <strong>parrainage</strong> par les anciens (alumni).</li>
          <li><strong>Carte de membre</strong> numérique, exportable, avec une page publique partageable.</li>
        </ul>
        <h3>Communauté</h3>
        <ul>
          <li><strong>Jeu de dames en ligne, en temps réel</strong> (WebSocket) : matchmaking, chronomètre, spectateurs, chat, réactions, propositions de nul.</li>
          <li><strong>Word Bomb</strong>, un jeu de mots multijoueur sur un dictionnaire français normalisé.</li>
          <li><strong>Tournois</strong> et <strong>palmarès mensuel</strong>, arrêté automatiquement le 27 de chaque mois.</li>
        </ul>
        <h3>Administration</h3>
        <ul>
          <li><strong>Feature flags</strong> à 3 états (actif / test / inactif) : une fonctionnalité peut être ouverte aux seuls comptes testeurs avant sa sortie publique.</li>
          <li>Validation des inscriptions, modération, statistiques d'usage, retours utilisateurs, journal d'audit.</li>
          <li><strong>Mode « sudo »</strong> : les actions sensibles exigent de ressaisir le mot de passe, ce qui donne un jeton court de 15 min.</li>
        </ul>
      </section>

      <section>
        <h2>Architecture</h2>
        <EsaticShareArchitecture />
        <p>
          <strong>Organisation du backend</strong> : <code>routers/</code> (HTTP) →{' '}
          <code>services/</code> (règles métier) → <code>models/</code> (SQLAlchemy), avec{' '}
          <code>utils/</code> pour l'authentification, la validation, le rate limiting, les uploads
          et la session sudo. La logique métier ne vit jamais dans les routeurs.
        </p>
        <p>
          <strong>Organisation du frontend</strong> : <code>pages/</code> →{' '}
          <code>components/</code> → <code>services/</code> (un client API par domaine), état
          global dans <code>context/</code> (auth, feature flags, jeu), hooks maison
          (<code>useMediaQuery</code>, <code>useSeo</code>).
        </p>
      </section>

      <section>
        <h2>Sécurité</h2>
        <p>
          Comme la plateforme stocke des données d'étudiants et des fichiers envoyés par les
          utilisateurs, la sécurité fait partie du cahier des charges dès le départ. Les mesures
          suivent les recommandations de l'OWASP <Cite n={1} /> et les RFC citées en références
          <Cite n={2} /> <Cite n={3} /> <Cite n={4} /> :
        </p>
        <Table
          rows={[
            ['Menace', 'Mesure'],
            ['Faux type de fichier (exécutable renommé en .pdf)', 'Vérification des magic bytes côté serveur, avec une liste blanche stricte : on ne fait pas confiance au Content-Type du client'],
            ['Path traversal via le nom de fichier', 'Les fichiers sont stockés sous un UUID et le nom est assaini à l\'envoi au client, avec un filename* UTF-8 conforme à la RFC 6266'],
            ['Brute force sur la connexion', 'Rate limiting par IP à fenêtre glissante'],
            ['Compromission de compte', 'Mots de passe hachés avec bcrypt, double authentification par code e-mail, réinitialisation par lien à usage unique'],
            ['Action admin depuis une session volée', 'Session sudo : un JWT court (15 min) obtenu en ressaisissant le mot de passe'],
            ['Élévation de privilèges', 'Autorisations vérifiées côté serveur à chaque requête. Le front ne fait que masquer les boutons inutiles'],
            ['Usurpation d\'identité en WebSocket', 'L\'identité vient du jeton, jamais du paramètre user_id de l\'URL'],
            ['Clickjacking, sniffing, fuite du referrer', 'En-têtes X-Frame-Options: DENY, nosniff, Referrer-Policy, HSTS en production'],
            ['Découverte de l\'API', 'Swagger, ReDoc et openapi.json désactivés en production'],
            ['Fuite d\'informations en cas d\'erreur', 'Middleware qui transforme toute exception en 500 JSON générique et journalise la stack trace côté serveur'],
          ]}
        />
      </section>

      <section>
        <h2>Défis techniques</h2>
        <h3>Une migration annuelle de toute l'école, sans intervention humaine</h3>
        <p>
          À chaque rentrée (le 15 septembre), tous les étudiants changent de classe. Les parcours ne
          sont pas linéaires : le cycle ingénieur est fermé, la licence SRIT se divise en 4 filières
          en L2, et le passage de L3 en Master se fait par concours, avec un choix libre de filière.
          Ces règles sont décrites dans <strong>un graphe de progression unique</strong>, qui sert de
          source de vérité au backend comme à l'interface. Le traitement est{' '}
          <strong>idempotent</strong> : on peut le relancer sans risque. Il remet aussi les rôles à
          zéro (les délégués redeviennent étudiants), ce qui <strong>déclenche automatiquement les
          élections</strong> une semaine plus tard.
        </p>
        <h3>Un jeu de dames multijoueur en temps réel</h3>
        <p>
          Un moteur de règles complet (prises obligatoires, rafles, promotion en dame), une file de
          matchmaking, un chronomètre côté serveur, des spectateurs, un chat et des réactions, le
          tout en <strong>WebSocket</strong> avec FastAPI <Cite n={7} />. En cas de déconnexion, l'abandon est{' '}
          <strong>différé</strong> pour laisser au joueur le temps de revenir. Les résultats
          alimentent un classement et un palmarès mensuel.
        </p>
        <h3>Envoyer des e-mails depuis un hébergeur qui bloque le SMTP</h3>
        <p>
          Depuis septembre 2025, Render bloque les ports SMTP sur son offre gratuite. Le service
          d'e-mail choisit donc le transport au démarrage : <strong>API HTTP</strong> (Brevo,
          Mailjet ou Resend, sur le port 443) si une clé est configurée, sinon repli sur le{' '}
          <strong>SMTP</strong>. Les codes 2FA et les réinitialisations de mot de passe continuent
          d'arriver sans changer d'offre.
        </p>
        <h3>Le schéma de base qui évolue en production sans casser</h3>
        <p>
          Au démarrage, <code>create_all</code> crée les tables manquantes, puis une série de{' '}
          <strong>patchs SQL idempotents</strong> ajoute les colonnes, valeurs d'ENUM et index
          manquants, et enfin un seed insère les données de référence. On peut déployer en continu
          sans étape manuelle de migration.
        </p>
        <h3>Des fonctionnalités en préparation sans branche à part</h3>
        <p>
          Un <strong>registre de feature flags</strong> sert de source de vérité au backend et à
          l'interface d'administration. Chaque fonctionnalité peut être active, en test (visible
          seulement par les comptes testeurs et l'admin) ou inactive. Les fonctionnalités
          essentielles ne peuvent jamais être coupées.
        </p>
      </section>

      <section>
        <h2>Qualité et workflow</h2>
        <ul>
          <li><strong>CI GitHub Actions</strong> sur chaque push et chaque PR : côté backend, lint <strong>ruff</strong>, vérification du démarrage de l'app et <strong>334 tests pytest</strong> ; côté frontend, lint <strong>ESLint</strong> (avec les règles des hooks React) et build Vite de production.</li>
          <li><strong>Prettier</strong> et ESLint côté front, <strong>ruff</strong> côté back.</li>
          <li>Commits conventionnels (<code>feat:</code>, <code>fix:</code>…) et <strong>semantic-release</strong> pour le changelog.</li>
          <li>Déploiement continu : Vercel pour le front, Render (Blueprint <code>render.yaml</code>) pour l'API.</li>
          <li>La configuration ne passe que par des variables d'environnement, aucun secret n'est versionné.</li>
        </ul>
      </section>

      <section>
        <h2>Stack technique</h2>
        <Table
          rows={[
            ['Couche', 'Technologies'],
            ['Frontend', 'React 19, React Router 7, Vite 8, Axios, React Markdown, SheetJS (export Excel), CSS maison avec thème, PWA (manifest et Service Worker)'],
            ['Backend', 'Python 3.11, FastAPI, Pydantic 2, SQLAlchemy 2.0, Uvicorn, WebSockets, asyncio, httpx'],
            ['Données', 'PostgreSQL, Cloudflare R2 (compatible S3 via boto3)'],
            ['Auth et sécurité', 'JWT (python-jose / PyJWT), bcrypt, 2FA par e-mail, rate limiting, contrôle des magic bytes'],
            ['Notifications', 'Web Push (VAPID / pywebpush), e-mails via Brevo / Mailjet / Resend / SMTP'],
            ['Qualité', 'pytest, ruff, ESLint, Prettier, GitHub Actions, semantic-release'],
            ['Hébergement', 'Vercel (front), Render (API)'],
          ]}
        />
      </section>

      <section>
        <h2>Extraits de code</h2>
        <p>Quelques modules autonomes, publiés dans le dépôt public tels qu'ils tournent en production :</p>
        <Table
          rows={[
            ['Fichier', 'Ce qu\'il montre'],
            [<a href={`${ESATICSHARE_REPO}/blob/main/extraits/backend/filesig.py`} target="_blank" rel="noreferrer">extraits/backend/filesig.py</a>, 'Validation du contenu réel des uploads par magic bytes, avec liste blanche stricte'],
            [<a href={`${ESATICSHARE_REPO}/blob/main/extraits/backend/ratelimit.py`} target="_blank" rel="noreferrer">extraits/backend/ratelimit.py</a>, 'Rate limiting à fenêtre glissante, sans dépendance externe'],
            [<a href={`${ESATICSHARE_REPO}/blob/main/extraits/backend/telechargement.py`} target="_blank" rel="noreferrer">extraits/backend/telechargement.py</a>, 'Assainissement des noms de fichiers et Content-Disposition UTF-8 (RFC 6266)'],
            [<a href={`${ESATICSHARE_REPO}/blob/main/extraits/frontend/roles.js`} target="_blank" rel="noreferrer">extraits/frontend/roles.js</a>, 'Hiérarchie des rôles et cumul de rôles côté client'],
          ]}
        />
      </section>

      <References items={ESATICSHARE_REFS} />
    </ProjectPage>
  )
}

const CANTINE_IMG = '/files/projets/cantine-vatel'

const CANTINE_REFS = [
  { text: <>IETF, RFC 8032 : Edwards-Curve Digital Signature Algorithm (EdDSA, Ed25519).</>, href: 'https://www.rfc-editor.org/rfc/rfc8032' },
  { text: <>PostgreSQL, documentation de <code>SELECT</code> : clause de verrouillage <code>FOR UPDATE</code>.</>, href: 'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE' },
  { text: <>IETF, RFC 7519 : JSON Web Token (JWT).</>, href: 'https://www.rfc-editor.org/rfc/rfc7519' },
  { text: <>FastAPI, documentation.</>, href: 'https://fastapi.tiangolo.com/' },
  { text: <>Alembic, documentation des migrations.</>, href: 'https://alembic.sqlalchemy.org/' },
]

export function CantineVatel() {
  return (
    <ProjectPage
      title="Cantine Vatel"
      kicker="Web · Hackathon · Mobile first"
      tagline="Zéro file, zéro gaspillage, zéro risque allergique : une seule plateforme pour gérer la cantine d'un établissement, du primaire au lycée."
      site="https://cantine-vatel-ten.vercel.app"
      repo="https://github.com/dagbokady/cantine-vatel"
      publicSource
    >
      <section>
        <Picture src={`${CANTINE_IMG}/landing-desktop.webp`} alt="Page d'accueil de Cantine Vatel" caption="Page d'accueil de Cantine Vatel" />
      </section>

      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Problème', 'Files d\'attente aux heures de pointe, gaspillage faute de planification, allergies mal suivies, menus et tarifs découverts au comptoir, comptage à la main.'],
            ['Solution', 'Une application web où chaque profil a son espace : l\'élève commande et choisit sa portion, la cuisine prépare ce qui sera mangé, le comptoir scanne un ticket QR, le parent suit et recharge.'],
            ['Utilisateurs', 'Six rôles : élève, parent, cuisine, agent de comptoir, enseignant, administration.'],
            ['Rôle', 'Conception, développement et déploiement, seul, de bout en bout'],
            ['Contexte', 'Projet de hackathon, à partir d\'un cahier des charges imposé : toutes les fonctionnalités minimum sont couvertes, ainsi que la plupart des bonus.'],
            ['Période', 'Novembre 2026'],
            ['Production', 'Frontend sur Vercel, API sur Render, base PostgreSQL'],
          ]}
        />
      </section>

      <section>
        <h2>Deux modes pour un même établissement</h2>
        <p>
          Un enfant de primaire ne commande pas son repas comme un lycéen. L'administration choisit
          donc, niveau par niveau, l'un des deux modes suivants. Ils ne se mélangent jamais : la
          cuisine compte ses couverts à partir des réservations dans un cas, à partir de l'effectif
          moins les absents dans l'autre.
        </p>
        <Table
          rows={[
            ['', 'Mode Classe (primaire)', 'Mode Commande (collège, lycée)'],
            ['Qui choisit le repas', 'Personne : l\'élève est inscrit d\'office', 'L\'élève, sur son téléphone ou sur la borne'],
            ['Portion', 'Standard, ajustable par la cuisine', '1/3, 2/3 ou 3/3, prix proportionnel'],
            ['Passage', 'Une vague par classe, à heure fixe', 'Une vague de 20 minutes et une place sur le plan de salle'],
            ['Présence', 'Appel fait par l\'enseignant', 'Scan du ticket QR au comptoir'],
            ['Allergies', 'Plat sans allergène servi d\'office', 'Plats incompatibles masqués et refusés par le serveur'],
          ]}
        />
        <Picture src={`${CANTINE_IMG}/landing-presentation.webp`} alt="Avant et avec Cantine Vatel" caption="Avant et avec Cantine Vatel" />
      </section>

      <section>
        <h2>Les nouveaux processus</h2>
        <h3>Avec les enseignants (primaire)</h3>
        <p>
          Au primaire, l'enfant ne commande rien : il est inscrit d'office et sa classe passe à une
          heure fixe. L'enseignant devient le point de contrôle.
        </p>
        <ol>
          <li>Le matin, la cuisine voit ses couverts : effectif de chaque classe, réparti entre plat principal et plateaux <strong>sans allergène nominatifs</strong>.</li>
          <li>À l'heure de passage, l'enseignant ouvre la liste de sa classe sur son téléphone. Les élèves allergiques sont mis en évidence avec leur allergène.</li>
          <li>Il <strong>valide la classe d'un geste</strong>, puis décoche les absents. Les absents sont retirés des couverts de la cuisine.</li>
          <li>L'élève allergique reçoit son plateau sans allergène, préparé et étiqueté à son nom.</li>
          <li>Le parent est notifié : repas servi avec l'heure, ou absence.</li>
        </ol>
        <div className="p-phones p-single">
          <Picture src={`${CANTINE_IMG}/appel.webp`} alt="L'appel : allergies à surveiller, absents décochés" caption="L'appel : allergies à surveiller, absents décochés" />
        </div>
        <h3>Avec les élèves qui ont un téléphone (collège, lycée)</h3>
        <p>L'élève n'a jamais d'argent en main : le parent recharge son crédit, et payer, pour lui, c'est commander.</p>
        <ol>
          <li>Dès la veille à 18 h, il se connecte avec son <strong>matricule et son PIN</strong>.</li>
          <li>Il choisit un plat parmi ceux <strong>compatibles avec ses allergies</strong> (les autres sont affichés à part, avec l'allergène en cause).</li>
          <li>Il choisit sa portion (1/3, 2/3 ou 3/3) sur une assiette qui se remplit, et paie au prorata.</li>
          <li>Le jour même, à partir de la récréation, il choisit sa <strong>vague de 20 minutes</strong> et sa <strong>place</strong> sur le plan de salle.</li>
          <li>Il reçoit un <strong>ticket QR signé</strong>, qu'il présente au comptoir. L'agent le scanne, sert la portion commandée, et l'élève va s'asseoir à sa place.</li>
          <li>Annulation possible avant 10 h, avec remboursement automatique.</li>
        </ol>
        <div className="p-phones">
          <Picture src={`${CANTINE_IMG}/plat.webp`} alt="1. Le plat" caption="1. Le plat" />
          <Picture src={`${CANTINE_IMG}/portion.webp`} alt="2. La portion" caption="2. La portion" />
          <Picture src={`${CANTINE_IMG}/vague.webp`} alt="3. La vague" caption="3. La vague" />
          <Picture src={`${CANTINE_IMG}/place.webp`} alt="4. La place" caption="4. La place" />
          <Picture src={`${CANTINE_IMG}/ticket.webp`} alt="5. Le ticket" caption="5. Le ticket" />
        </div>
        <h3>Avec les élèves sans téléphone</h3>
        <p>Aucun élève n'est exclu faute de téléphone : l'école installe une <strong>borne</strong>, une tablette partagée.</p>
        <ol>
          <li>L'élève se connecte sur la borne avec son matricule puis son PIN.</li>
          <li>Il suit le même parcours : plat compatible, portion, vague et place.</li>
          <li>En plus du QR, la borne affiche un <strong>code de secours à 6 caractères</strong>, facile à retenir ou à noter.</li>
          <li>La session se ferme seule après 30 secondes, pour l'élève suivant.</li>
          <li>Au comptoir, l'agent saisit le code de secours au lieu de scanner : mêmes contrôles, même service.</li>
        </ol>
        <div className="p-phones">
          <Picture src={`${CANTINE_IMG}/borne.webp`} alt="La borne de l'école" caption="La borne de l'école" />
          <Picture src={`${CANTINE_IMG}/comptoir.webp`} alt="Le comptoir : fiche de service après saisie du code" caption="Le comptoir : fiche de service" />
        </div>
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <h3>Élève</h3>
        <ul>
          <li><strong>Commande en quatre étapes</strong> : plat, portion, vague de passage, place sur le plan de salle. Le ticket QR est délivré à la fin.</li>
          <li><strong>Portion équitable</strong> : un curseur à 3 crans remplit une assiette dessinée, le prix suit la portion et s'arrondit à 25 F.</li>
          <li>Les plats contenant un de ses allergènes sont affichés à part avec la raison (« Contient poisson ») et <strong>ne peuvent pas être commandés</strong>.</li>
          <li><strong>Mode borne</strong> sur tablette partagée : déconnexion automatique après chaque commande.</li>
        </ul>
        <h3>Parent</h3>
        <ul>
          <li>Rattachement de plusieurs enfants par matricule, <strong>déclaration des allergies</strong> (le parent est le seul à pouvoir les modifier).</li>
          <li><strong>Recharge Mobile Money</strong> simulée (Wave, MTN MoMo, Orange Money, Moov Money), avec transaction en attente puis validée ou échouée.</li>
          <li>Historique de ce que l'enfant a réellement mangé, notifications à chaque étape et alerte de solde bas.</li>
        </ul>
        <h3>Cuisine et comptoir</h3>
        <ul>
          <li><strong>Plats composés à partir d'ingrédients</strong> : les allergènes sont déduits, avec le nombre et le pourcentage d'élèves concernés. Aucune saisie manuelle, donc aucun oubli.</li>
          <li>Service du jour en <strong>portions équivalentes</strong> par vague, plateaux sans allergène nominatifs.</li>
          <li><strong>Retours d'assiettes</strong> : terminée ou non, appréciée ou non. Ces saisies alimentent les statistiques de gaspillage.</li>
          <li><strong>Scan du ticket</strong> à la caméra : nom, plat, portion, vague et place, ou une alerte claire si le ticket est faux, déjà servi ou d'un autre jour.</li>
        </ul>
        <h3>Enseignant et administration</h3>
        <ul>
          <li><strong>Appel</strong> d'un geste en mode Classe : les absents sont retirés des couverts de la cuisine.</li>
          <li>Tableau de bord et statistiques qui ne mélangent jamais trois notions : <strong>commandé, servi, consommé</strong>.</li>
          <li><strong>Suggestions de portion</strong> calculées sur les 20 derniers repas d'un élève, jamais appliquées sans validation de l'administration.</li>
          <li>Paramétrage du mode par niveau, des horaires, du découvert autorisé, des vagues et du plan de salle.</li>
        </ul>
        <div className="p-gallery">
          <Picture src={`${CANTINE_IMG}/landing-fonctionnalites.webp`} alt="Un espace par profil" caption="Un espace par profil" />
          <Picture src={`${CANTINE_IMG}/landing-mobile.webp`} alt="Version mobile" caption="Version mobile" narrow />
        </div>
      </section>

      <section>
        <h2>Architecture</h2>
        <CantineVatelArchitecture />
        <p>
          <strong>Routeurs fins, services épais.</strong> Les routes lisent la requête et l'identité,
          toute la logique métier vit dans <code>services/</code> et se teste indépendamment.
          L'identité vient uniquement du jeton <Cite n={3} /> : un élève ne peut jamais agir pour un
          autre, un parent n'accède qu'à ses enfants.
        </p>
      </section>

      <section>
        <h2>Défis techniques</h2>
        <h3>Une commande, une transaction</h3>
        <p>
          Créer une réservation verrouille l'élève, le menu, la vague et la place
          (<code>SELECT … FOR UPDATE</code> <Cite n={2} />), puis vérifie dans l'ordre la fenêtre de
          commande, les allergènes, le stock, la capacité, la place, le solde et le doublon avant de
          débiter. Pas de double débit, pas de place vendue deux fois, pas de stock négatif. Une
          contrainte d'unicité sur la place par vague sert de dernier rempart, et les erreurs
          métier remontent en HTTP 409 avec un message en français.
        </p>
        <h3>Un ticket infalsifiable</h3>
        <p>
          Le ticket QR est signé en <strong>Ed25519</strong> <Cite n={1} /> avec une clé privée
          hors du dépôt, et ne peut servir qu'une fois. La clé publique est exposée sur{' '}
          <code>/public-key</code> : elle prépare une vérification hors ligne au comptoir.
        </p>
        <h3>Des allergènes déduits, pas saisis</h3>
        <p>
          La base relie chaque ingrédient à ses allergènes (arachide, gluten, poisson, crustacés,
          œuf, lait, soja, fruits à coque, piment). Un plat hérite des allergènes de
          ses ingrédients, et la règle est appliquée côté serveur : un plat incompatible n'est ni
          proposé ni accepté, quel que soit le client.
        </p>
        <h3>Des stocks en tiers de portion</h3>
        <p>
          Comme l'élève choisit 1/3, 2/3 ou 3/3, les stocks sont comptés en tiers. La cuisine lit
          directement le nombre de portions pleines équivalentes à préparer, vague par vague.
        </p>
      </section>

      <section>
        <h2>Règles de gestion</h2>
        <Table
          rows={[
            ['Règle', 'Détail'],
            ['Prix', 'Prix du plat × portion, arrondi au multiple de 25 F supérieur'],
            ['Fenêtre de commande', 'Ouverture la veille à 18 h, clôture au début de la dernière vague moins le délai de préparation'],
            ['Annulation', 'Remboursée uniquement avant 10 h'],
            ['Découvert', 'Jusqu\'à moins 1 500 F (paramétrable), plus aucune commande avec un solde négatif'],
            ['Paiement', 'Crédité une seule fois par transaction grâce à une clé d\'idempotence'],
            ['Suggestions de portion', 'Jamais automatiques, et une suggestion refusée n\'est pas reproposée pendant 14 jours'],
          ]}
        />
      </section>

      <section>
        <h2>Stack technique</h2>
        <Table
          rows={[
            ['Couche', 'Technologies'],
            ['Frontend', 'React 19, Vite 8, Tailwind CSS 4, React Router 7, Axios, qrcode.react, html5-qrcode'],
            ['Backend', 'Python 3, FastAPI, SQLAlchemy 2, Alembic, Pydantic 2, PyJWT'],
            ['Données', 'PostgreSQL, migrations Alembic'],
            ['Sécurité', 'bcrypt (mots de passe et PIN), JWT, signature Ed25519 (cryptography)'],
            ['Hébergement', 'Vercel (front), Render (API)'],
          ]}
        />
        <Picture src={`${CANTINE_IMG}/landing-ecoles.webp`} alt="Ce que l'école y gagne" caption="Ce que l'école y gagne" />
      </section>

      <References items={CANTINE_REFS} />
    </ProjectPage>
  )
}

const FINANZA_IMG = '/files/projets/coffre'

const FINANZA_REFS = [
  { text: <>MDN, applications web progressives (manifeste et Service Worker).</>, href: 'https://developer.mozilla.org/fr/docs/Web/Progressive_web_apps' },
  { text: <>FastAPI, documentation.</>, href: 'https://fastapi.tiangolo.com/' },
  { text: <>SQLAlchemy 2.0, documentation.</>, href: 'https://docs.sqlalchemy.org/en/20/' },
  { text: <>Vite PWA, documentation du plugin (Workbox, mise à jour automatique).</>, href: 'https://vite-pwa-org.netlify.app/' },
]

export function Finanza() {
  return (
    <ProjectPage
      title="Finanza"
      hero={[
        [`${FINANZA_IMG}/accueil.webp`, "Accueil : patrimoine, mois en cours et poches"],
        [`${FINANZA_IMG}/coffres.webp`, "Coffres : progression de chaque objectif"],
        [`${FINANZA_IMG}/budget.webp`, "Budget : enveloppes du mois"],
      ]}
      kicker="PWA · Projet personnel · Finances personnelles"
      tagline="Gérer son argent poche par poche : savoir où il se trouve réellement, et à quoi il est destiné."
      repo="https://github.com/dagbokady/coffre"
      publicSource
    >
      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Problème', 'L\'argent est éparpillé entre le cash, le mobile money et la banque. On sait ce qu\'on a, mais pas combien on peut dépenser sans toucher à ce qu\'on met de côté.'],
            ['Solution', 'Une PWA qui sépare la réalité (où est l\'argent) de la projection (à quoi il sert), avec des objectifs d\'épargne qui ne déplacent pas l\'argent.'],
            ['Utilisateur', 'Moi : application personnelle, installée sur mon téléphone depuis le navigateur, sans passer par un store.'],
            ['Démo', 'Pas de démo en ligne : l\'instance contient mes vraies finances. Les captures ci-dessous viennent d\'une base de démonstration (trois mois d\'opérations fictives).'],
            ['Période', 'Décembre 2026'],
          ]}
        />
      </section>

      <section>
        <h2>Deux notions : poches et coffres</h2>
        <ul>
          <li><strong>Poches</strong> : les endroits réels où se trouve l'argent (cash, Orange Money, Wave, compte bancaire, investissement).</li>
          <li><strong>Coffres</strong> : des objectifs (maison, voiture, fonds d'urgence). Une partie de l'argent d'une poche y est <strong>fléchée</strong>, sans être déplacée.</li>
        </ul>
        <p>
          La <strong>part libre</strong> d'une poche est son solde moins ce qui est fléché vers les
          coffres. Si une dépense dépasse cette part libre, la saisie prévient qu'on entame un coffre.
        </p>
        <div className="p-phones">
          <Picture src={`${FINANZA_IMG}/accueil.webp`} alt="Accueil : patrimoine, mois en cours et poches" caption="Accueil" />
          <Picture src={`${FINANZA_IMG}/coffres.webp`} alt="Coffres : progression et statut de chaque objectif" caption="Coffres" />
          <Picture src={`${FINANZA_IMG}/coffre-detail.webp`} alt="Détail d'un coffre : plan, rythme réel et date estimée" caption="Détail d'un coffre" />
        </div>
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <ul>
          <li><strong>Saisie rapide</strong> : type, montant, catégorie, poche, puis Enregistrer. La dernière poche et la dernière catégorie sont présélectionnées, et les montants acceptent <code>15000</code>, <code>15k</code> ou <code>1,5m</code>.</li>
          <li><strong>Transactions</strong> : répartition des dépenses par catégorie, filtres par poche et par catégorie, liste groupée par jour.</li>
          <li><strong>Budget</strong> : enveloppes du mois avec jauges vert, orange, rouge, comparées au rythme du mois écoulé.</li>
          <li><strong>Projections</strong> : trois scénarios (comme maintenant, −10 %, −20 % de dépenses) à 1, 3 et 6 mois, et leur effet sur chaque coffre.</li>
          <li><strong>Profil</strong> : récap mensuel avec un score de santé sur 100, gestion des poches et des catégories, export CSV et JSON.</li>
          <li><strong>Masquage des montants</strong> d'un geste, pour ouvrir l'app en public.</li>
        </ul>
        <div className="p-phones">
          <Picture src={`${FINANZA_IMG}/saisie.webp`} alt="Saisie rapide d'une dépense" caption="Saisie rapide" />
          <Picture src={`${FINANZA_IMG}/transactions.webp`} alt="Transactions : dépenses par catégorie" caption="Transactions" />
          <Picture src={`${FINANZA_IMG}/budget.webp`} alt="Budget : enveloppes du mois" caption="Budget" />
          <Picture src={`${FINANZA_IMG}/projections.webp`} alt="Projections à 1, 3 et 6 mois" caption="Projections" />
          <Picture src={`${FINANZA_IMG}/profil.webp`} alt="Profil : score de santé et mois précédents" caption="Score de santé" />
        </div>
      </section>

      <section>
        <h2>Règles de calcul</h2>
        <Table
          rows={[
            ['Règle', 'Détail'],
            ['Solde d\'une poche', 'Solde initial + entrées − dépenses ± transferts. Un transfert (retrait Orange Money vers le cash, par exemple) ne compte ni en revenu ni en dépense.'],
            ['Ajustement', 'Saisir le solde réel crée une transaction d\'ajustement : l\'historique reste juste.'],
            ['Statut d\'un coffre', 'Montant fléché comparé au plan mensuel multiplié par les mois écoulés, avec une tolérance d\'un quart de mensualité.'],
            ['Date estimée', 'Rythme réel des 3 derniers mois, ou à défaut le plan mensuel.'],
            ['Projections', 'Moyenne des 3 derniers mois complets ; l\'épargne de chaque scénario est répartie entre les coffres au prorata de leur plan.'],
            ['Score de santé', '60 points pour le taux d\'épargne (plein à 30 %), 20 pour les enveloppes respectées, 20 pour les coffres dans les temps.'],
          ]}
        />
        <p>Tous les montants sont des entiers en FCFA : aucun arrondi de virgule flottante.</p>
      </section>

      <section>
        <h2>Architecture</h2>
        <p>
          Un seul service : <strong>FastAPI</strong> <Cite n={2} /> sert à la fois l'API REST et la
          PWA construite <Cite n={1} />. Les calculs (soldes, coffres, budget, projections, score)
          sont regroupés dans un module à part, séparé des routes, et testés avec pytest. L'accès
          est protégé par un code secret demandé au premier lancement, puis gardé sur le téléphone.
        </p>
        <p>
          La base est <strong>PostgreSQL</strong> en production et SQLite en local, via
          SQLAlchemy <Cite n={3} />. Le service worker <Cite n={4} /> met l'interface en cache et
          interroge l'API en priorité réseau : l'app s'ouvre même avec une connexion lente.
        </p>
      </section>

      <section>
        <h2>Stack technique</h2>
        <Table
          rows={[
            ['Couche', 'Technologies'],
            ['Frontend', 'React 19, TypeScript, Vite, React Router 7, vite-plugin-pwa'],
            ['Backend', 'Python 3.12, FastAPI, SQLAlchemy 2, Pydantic 2, pytest'],
            ['Données', 'PostgreSQL (Neon), SQLite en local'],
            ['Déploiement', 'Docker, Render'],
          ]}
        />
      </section>

      <References items={FINANZA_REFS} />
    </ProjectPage>
  )
}

const GAZ_IMG = '/files/projets/gazgestion'

const GAZ_REFS = [
  { text: <>Three.js, documentation.</>, href: 'https://threejs.org/docs/' },
  { text: <>MDN, Service Worker API (fonctionnement hors ligne).</>, href: 'https://developer.mozilla.org/fr/docs/Web/API/Service_Worker_API' },
  { text: <>PostgreSQL, documentation de <code>SELECT</code> : clause de verrouillage <code>FOR UPDATE</code>.</>, href: 'https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE' },
  { text: <>Neon, documentation.</>, href: 'https://neon.com/docs' },
]

export function GazGestion() {
  return (
    <ProjectPage
      title="GazGestion"
      hero={[
        [`${GAZ_IMG}/journee.webp`, "Journée : caisse, argent du jour et stock"],
        [`${GAZ_IMG}/fiche.webp`, "Bouteille de gaz en 3D"],
        [`${GAZ_IMG}/historique.webp`, "Historique d'un mois"],
      ]}
      kicker="PWA · 3D · Mobile first"
      tagline="Le cahier d'un dépôt de gaz, sur téléphone : on compte ce qui reste le soir, l'application calcule les ventes et la caisse."
    >
      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Problème', "Dans un petit dépôt de gaz, les livraisons, les ventes et l'argent se notent dans un cahier. Difficile de savoir ce qui a été vendu, ce qui reste et ce qu'il devrait y avoir en caisse."],
            ['Solution', "Une application pour téléphone où l'on compte seulement les bouteilles restantes le soir. Les ventes, l'argent du jour, le stock et la caisse s'en déduisent."],
            ['Utilisateurs', "Un dépôt familial : plusieurs personnes, chacune sur son téléphone, sans compte à créer."],
            ['Rôle', 'Conception, design, modélisation 3D et développement, seul'],
            ['Démo', "Pas de démo publique : l'application est réservée au dépôt. Les captures montrent des données fictives."],
            ['Période', 'Décembre 2026'],
          ]}
        />
      </section>

      <section>
        <h2>Une seule saisie par jour</h2>
        <p>
          Noter chaque vente au moment où elle se fait est irréaliste quand les clients attendent.
          L'application part de l'inverse : le soir, on écrit combien de bouteilles il reste, et le
          reste est calculé.
        </p>
        <Table
          rows={[
            ['Valeur', 'Calcul'],
            ['Vendues', 'stock du matin + entrées − reste compté'],
            ['Argent du jour', "ventes au prix du jour − bouteilles payées au camion"],
            ['Caisse', "argent de départ + argent de chaque jour depuis"],
          ]}
        />
        <p>
          Un total impossible, comme plus de bouteilles le soir que le matin sans livraison, est
          refusé et expliqué. Un nouveau prix ne change jamais les jours passés.
        </p>
        <div className="p-phones">
          <Picture src={`${GAZ_IMG}/journee.webp`} alt="Journée : caisse, argent du jour, bouteilles vendues et stock" caption="Journée" />
          <Picture src={`${GAZ_IMG}/entrees.webp`} alt="Entrées : saisie d'une livraison, bouteille par bouteille, en 3D" caption="Entrées" />
          <Picture src={`${GAZ_IMG}/historique.webp`} alt="Historique d'un mois : argent, bouteilles vendues et entrées, puis chaque jour" caption="Historique d'un mois" />
        </div>
      </section>

      <section>
        <h2>Des bouteilles en 3D, reconnaissables au premier regard</h2>
        <p>
          On choisit une bouteille en la voyant, pas en lisant une liste. Les 19 bouteilles de six
          gammes vendues en Côte d'Ivoire (Pétro Ivoire, Petroci, Simam, Total, Oryx bleu et Oryx rouge)
          sont modélisées avec <strong>Three.js</strong> <Cite n={1} />, à partir de cotes relevées
          sur des photos : pied, soudures, collerette, robinet et logo.
        </p>
        <div className="p-phones">
          <Picture src={`${GAZ_IMG}/fiche.webp`} alt="Bouteille Total B6 en 3D" caption="Vue 3D d'une bouteille" />
          <Picture src={`${GAZ_IMG}/selection.webp`} alt="Démarrage guidé : choix des bouteilles vendues, en 3D" caption="Démarrage guidé" />
          <Picture src={`${GAZ_IMG}/reglages.webp`} alt="Réglages : prix d'achat et bénéfice par bouteille" caption="Prix et bénéfice" />
        </div>
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <ul>
          <li><strong>Hors ligne</strong> : installée depuis le navigateur, l'application s'ouvre et enregistre sans Internet <Cite n={2} />.</li>
          <li><strong>Partage en famille</strong> : un code secret suffit pour noter dans le même dépôt depuis plusieurs téléphones.</li>
          <li><strong>Suivi des modifications</strong> : la personne qui partage voit quel téléphone a changé quoi, et quand.</li>
          <li><strong>Argent masqué</strong> à chaque ouverture, révélé d'un geste, et mot de passe facultatif.</li>
          <li><strong>Historique</strong> rangé par année, mois, semaine et jour, avec les totaux à chaque niveau.</li>
          <li><strong>Copie de secours</strong> à télécharger et à reprendre sur un autre téléphone.</li>
        </ul>
      </section>

      <section>
        <h2>Architecture</h2>
        <GazGestionArchitecture />
        <ul>
          <li><strong>Le téléphone d'abord.</strong> Les données vivent dans l'appareil ; le serveur ne sert qu'au partage.</li>
          <li><strong>Fusion par petites notes.</strong> Le dépôt est découpé en notes datées et la plus récente gagne. Un comptage par bouteille et par jour ne fait qu'une note : deux personnes qui comptent la même chose ne créent pas de doublon.</li>
          <li><strong>Aucune note sautée.</strong> Un verrou <code>FOR UPDATE</code> <Cite n={3} /> fait passer les téléphones l'un après l'autre.</li>
          <li><strong>Secrets.</strong> La base ne connaît que l'empreinte du code de partage. Le mot de passe, dérivé avec PBKDF2, ne quitte jamais le téléphone.</li>
          <li><strong>Sans framework.</strong> Du JavaScript natif, pour rester léger sur des téléphones modestes. Les calculs sont séparés de l'affichage et testés.</li>
        </ul>
      </section>

      <section>
        <h2>Stack technique</h2>
        <Table
          rows={[
            ['Couche', 'Technologies'],
            ['Interface', 'JavaScript, HTML, CSS, Three.js, Vite, Service Worker'],
            ['Serveur', <>Node.js, une seule fonction hébergée chez Neon <Cite n={4} /></>],
            ['Données', 'localStorage sur le téléphone, PostgreSQL (Neon) pour le partage, PGlite en local'],
            ['Tests', '29 tests : calculs, fusion, partage, mot de passe'],
          ]}
        />
      </section>

      <References items={GAZ_REFS} />
    </ProjectPage>
  )
}

const VISUALIZER_IMG = '/files/projets/visualizer'

const VISUALIZER_REFS = [
  { text: <>React Flow, documentation.</>, href: 'https://reactflow.dev/' },
  { text: <>IETF, RFC 9083 : réponses JSON du protocole RDAP (registres de noms de domaine).</>, href: 'https://www.rfc-editor.org/rfc/rfc9083' },
  { text: <>GNU Affero General Public License, version 3.</>, href: 'https://www.gnu.org/licenses/agpl-3.0.html' },
]

export function Visualizer() {
  return (
    <ProjectPage
      title="Visualizer"
      kicker="Web · Open source · Outil pour développeurs"
      tagline="Tous ses projets déployés sur un seul écran : architecture, hébergeurs, prix et renouvellements."
      site="https://visualizer.dagbokady.workers.dev/"
      repo="https://github.com/dagbokady/visualizer"
      publicSource
    >
      <section>
        <Picture src={`${VISUALIZER_IMG}/projet-3d.webp`} alt="Architecture d'un projet en 3D : domaine, site, API, base de données et services" caption="L'architecture d'un projet, bloc par bloc (projet fictif)" />
      </section>

      <section>
        <h2>En bref</h2>
        <Table
          rows={[
            ['Point', 'Détail'],
            ['Problème', "Un site chez Vercel, une API chez Render, une base chez Neon, un domaine ailleurs : après quelques projets, on ne sait plus ce qui tourne où, combien ça coûte, ni ce qui expire bientôt."],
            ['Solution', 'Un tableau de bord qui dessine l\'architecture de chaque projet, additionne les prix et annonce les échéances.'],
            ['Utilisateurs', 'Les développeurs qui ont plusieurs projets en ligne, moi le premier.'],
            ['Rôle', 'Conception, design et développement, seul'],
            ['Démo', "En ligne, sans compte : saisie à la main, import depuis GitHub et Vercel. Pour lire les autres hébergeurs, l'outil se lance sur sa propre machine en deux commandes. Les captures montrent des projets fictifs."],
            ['Licence', 'AGPL-3.0 ou ultérieure'],
            ['Période', 'Décembre 2026'],
          ]}
        />
      </section>

      <section>
        <h2>Fonctionnalités</h2>
        <h3>Savoir ce qu'on paie, et quand</h3>
        <ul>
          <li><strong>Total par mois et par an</strong>, séparé par devise, sans conversion ni taux inventé.</li>
          <li><strong>Échéances sous 30 jours</strong> : renouvellements, domaines et fins d'offres gratuites.</li>
          <li><strong>Prix manquant signalé</strong> : il n'est jamais confondu avec un service gratuit.</li>
          <li><strong>Abonnement partagé</strong> entre plusieurs projets compté une seule fois.</li>
        </ul>
        <Picture src={`${VISUALIZER_IMG}/accueil.webp`} alt="Accueil : total mensuel, échéances sous 30 jours et projets" caption="Accueil : total, échéances et projets" />

        <h3>Voir l'architecture</h3>
        <ul>
          <li><strong>Vue 3D</strong> isométrique que l'on fait tourner, et <strong>vue 2D</strong> à blocs déplaçables <Cite n={1} />.</li>
          <li><strong>Vue d'ensemble</strong> : tous les projets réunis, un socle par hébergeur. Un clic sur un bloc suit son projet.</li>
        </ul>
        <Picture src={`${VISUALIZER_IMG}/vue-ensemble.webp`} alt="Vue d'ensemble : tous les projets regroupés par hébergeur" caption="Vue d'ensemble, un socle par hébergeur" />
        <Picture src={`${VISUALIZER_IMG}/projet-2d.webp`} alt="Le même projet en 2D" caption="Le même projet en 2D" />

        <h3>Remplir sans tout saisir</h3>
        <ul>
          <li><strong>Import depuis GitHub</strong> : l'outil lit un dépôt, repère les services utilisés et propose un schéma à valider.</li>
          <li><strong>Connexions</strong> à Vercel, Render, Supabase, Neon, Cloudflare, Namecheap et Contabo pour lire offres, prix et dates quand le service les donne.</li>
          <li><strong>Domaines achetés ailleurs</strong> : la date d'expiration vient des registres publics <Cite n={2} />, y compris pour les <code>.ci</code>.</li>
        </ul>
        <Picture src={`${VISUALIZER_IMG}/connexions.webp`} alt="Fenêtre de connexion aux hébergeurs" caption="Connexion aux hébergeurs" />
      </section>

      <section>
        <h2>Architecture</h2>
        <VisualizerArchitecture />
        <ul>
          <li><strong>Pas de compte, pas de serveur distant.</strong> Les projets restent dans le navigateur, avec export et import en JSON.</li>
          <li><strong>Un relais local en lecture seule.</strong> Plusieurs hébergeurs refusent les appels venus d'un navigateur : un petit relais, limité à une liste d'adresses de lecture, les transmet.</li>
          <li><strong>Clés protégées.</strong> Elles ne sont ni affichées ni ajoutées aux exports, et disparaissent à la fermeture de l'onglet, sauf choix contraire.</li>
          <li><strong>Vrais fichiers <code>.env</code> jamais demandés.</strong> Dans <code>.env.example</code>, seuls les noms des variables sont gardés.</li>
        </ul>
      </section>

      <section>
        <h2>Stack technique</h2>
        <Table
          rows={[
            ['Couche', 'Technologies'],
            ['Interface', 'React 19, TypeScript, Vite, React Flow, vue 3D dessinée en SVG'],
            ['Relais', 'Extension Vite en TypeScript, active seulement en local'],
            ['Données', 'localStorage, export et import JSON'],
            ['Tests', '54 tests Vitest : échéances, totaux, détection, imports, abonnements partagés'],
          ]}
        />
        <p>Le code est public sous licence AGPL <Cite n={3} /> : toute version modifiée doit aussi partager le sien.</p>
      </section>

      <References items={VISUALIZER_REFS} />
    </ProjectPage>
  )
}
