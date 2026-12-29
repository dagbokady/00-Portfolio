// Schémas des pages projets, dans le même style que ceux du mémoire
import { Box, Diagram, Edge, Group, Label, Step } from './Diagram.jsx'
import { TONES } from './tones.js'

// Annotation à droite d'un bloc, reliée par un trait fin
function Aside({ x, y, lines }) {
  return (
    <g>
      <line className="dg-fade" x1={x - 30} y1={y - 4} x2={x - 8} y2={y - 4} stroke="#3a3a3a" strokeOpacity=".6" />
      {lines.map((line, i) => (
        <text key={i} className="dg-fade dg-note" x={x} y={y + i * 15}>{line}</text>
      ))}
    </g>
  )
}

export function CodevalWorkflow() {
  const [T, E, S] = [130, 420, 710]
  const send = (from, to, y, label, note) => (
    <Edge
      seq
      points={[[from, y], [to, y]]}
      flow={to === S ? 'worker' : 'api'}
      label={label}
      lx={(from + to) / 2}
      ly={y - 8}
      note={note}
      nx={to + 12}
      ny={y + 18}
    />
  )
  const self = (y, text) => (
    <Step>
      <circle cx={T} cy={y - 4} r="4" fill={TONES.queue} />
      <text className="dg-elabel" x={T + 12} y={y}>{text}</text>
    </Step>
  )
  return (
    <Diagram h={560} caption="Déroulement d'une épreuve, de la création à l'export des notes">
      <Box x={T - 95} y={15} w={190} h={52} tone="queue" title="Enseignant" />
      <Box x={E - 95} y={15} w={190} h={52} tone="api" title="Étudiant" />
      <Box x={S - 95} y={15} w={190} h={52} tone="worker" title="Système" />
      {[T, E, S].map((x) => (
        <line key={x} className="dg-fade" x1={x} y1={67} x2={x} y2={545} stroke="#3a3a3a" strokeOpacity=".45" strokeDasharray="4 5" />
      ))}
      {self(105, "prépare le sujet et son corrigé")}
      {send(T, E, 160, 'programme la session', "voit l'épreuve à venir")}
      {send(T, E, 215, 'ouvre la session', 'compose en plein écran')}
      {send(E, S, 270, 'rend sa copie', 'fige la production')}
      {send(T, S, 325, 'clôture (ou fin du temps)', 'gèle toutes les copies')}
      {send(T, S, 380, 'lance la correction', 'workers : comparent, exécutent, notent')}
      {self(430, 'relit, ajuste, annote')}
      {send(T, E, 485, 'publie les résultats', 'consulte sa copie, peut réclamer')}
      {self(535, 'exporte (Excel)')}
    </Diagram>
  )
}

export function CodevalArchitecture() {
  return (
    <Diagram h={470} caption="Architecture de CodEval">
      <Label x={150} y={60} anchor="middle" kind="head">navigateur</Label>
      <Edge points={[[200, 55], [300, 55]]} flow="api" />
      <Box x={300} y={25} w={340} h={60} tone="api" title="React 19 + Vite (SPA)" />
      <Aside x={690} y={59} lines={['3 espaces : admin · enseignant · étudiant']} />
      <Edge points={[[470, 85], [470, 140]]} both flow="api" label="REST + JWT" lx={482} ly={117} anchor="start" />
      <Box x={300} y={140} w={340} h={66} tone="api" title="API FastAPI" lines={['+ planificateur']} />
      <Aside x={690} y={168} lines={['autorisation à chaque requête,', 'ouverture des sessions programmées']} />
      <Edge points={[[470, 206], [470, 260]]} both flow="db" />
      <Box x={300} y={260} w={340} h={60} tone="db" title="PostgreSQL (Supabase)" />
      <Aside x={690} y={294} lines={['données + file de tâches (une table)']} />
      <Edge points={[[381, 380], [381, 320]]} flow="worker" />
      <Edge points={[[558, 380], [558, 320]]} flow="worker" label="SELECT … FOR UPDATE SKIP LOCKED" lx={570} ly={356} anchor="start" />
      <Box x={300} y={380} w={163} h={70} tone="worker" title="Worker code" lines={['bac à sable']} />
      <Box x={477} y={380} w={163} h={70} tone="worker" title="Worker IA" lines={['en option']} />
      <Aside x={690} y={411} lines={['réplicables, voies séparées :', 'pas d\'Internet côté bac à sable']} />
    </Diagram>
  )
}

const STATES = ['draft', 'scheduled', 'running', 'closed', 'correcting', 'corrected', 'validated']

export function CodevalLifecycle() {
  const w = 118
  const gap = 20
  const x0 = 27
  const cx = (i) => x0 + i * (w + gap) + w / 2
  return (
    <Diagram h={170} caption="Cycle de vie d'une évaluation">
      {STATES.map((s, i) => (
        <Box key={s} x={x0 + i * (w + gap)} y={40} w={w} h={46} tone={i === 6 ? 'db' : i >= 4 ? 'worker' : 'api'} mono title={s} />
      ))}
      {STATES.slice(1).map((s, i) => (
        <Edge key={s} points={[[x0 + i * (w + gap) + w, 63], [x0 + (i + 1) * (w + gap), 63]]} flow="api" />
      ))}
      <Edge points={[[cx(4), 86], [cx(4), 140], [cx(4) + 60, 140]]} flow="worker" />
      <Label x={cx(4) + 70} y={144} kind="elabel">relance : nouvelle campagne numérotée</Label>
    </Diagram>
  )
}

export function EsaticShareArchitecture() {
  return (
    <Diagram h={520} caption="Architecture d'EsaticShare">
      <Group x={20} y={30} w={300} h={270} label="client : PWA (Vercel)" tone="api" />
      <Box x={40} y={65} w={260} h={80} tone="api" title="React 19 + React Router 7" lines={['Context API · Axios']} />
      <Box x={40} y={190} w={260} h={80} tone="sandbox" title="Service Worker" lines={['Web Push · installation']} />
      <Group x={420} y={30} w={560} h={330} label="API : FastAPI (Render)" tone="worker" />
      <Box x={440} y={65} w={250} h={70} tone="worker" title="26 routeurs REST" lines={['+ WebSocket (jeux)']} />
      <Box x={710} y={65} w={250} h={70} tone="neutral" title="Middlewares" lines={['CORS · en-têtes sécurité', 'erreurs JSON']} />
      <Box x={440} y={165} w={520} h={70} tone="worker" title="Couche services" lines={['permissions · élections · migration · veille · e-mails · push']} />
      <Box x={440} y={265} w={520} h={70} tone="queue" title="Tâches asyncio de fond" lines={['rappels · scrutins · rentrée · palmarès']} />
      <Edge points={[[300, 92], [440, 92]]} flow="api" label="HTTPS / JWT" lx={370} ly={84} />
      <Edge points={[[300, 120], [440, 120]]} both flow="worker" label="WebSocket" lx={370} ly={138} />
      <Edge points={[[440, 228], [300, 228]]} dashed label="Web Push (VAPID)" lx={370} ly={220} />
      <Edge points={[[565, 135], [565, 165]]} flow="worker" />
      <Edge points={[[700, 265], [700, 235]]} flow="queue" />
      <Box x={20} y={430} w={220} h={70} tone="db" title="PostgreSQL" lines={['SQLAlchemy 2.0']} />
      <Box x={270} y={430} w={220} h={70} tone="ext" title="Cloudflare R2" lines={['stockage S3']} />
      <Box x={520} y={430} w={220} h={70} tone="queue" title="E-mails" lines={['Brevo · Mailjet', 'Resend · SMTP']} />
      <Box x={770} y={430} w={210} h={70} tone="neutral" title="Sources d'offres" lines={['flux publics']} />
      <Edge points={[[480, 360], [130, 430]]} flow="db" />
      <Edge points={[[560, 360], [380, 430]]} flow="ext" />
      <Edge points={[[660, 360], [630, 430]]} flow="queue" />
      <Edge points={[[880, 360], [875, 430]]} flow="neutral" />
    </Diagram>
  )
}

export function CantineVatelArchitecture() {
  return (
    <Diagram h={420} caption="Architecture de Cantine Vatel">
      <Group x={20} y={30} w={300} h={250} label="client : React (Vercel)" tone="api" />
      <Box x={40} y={65} w={260} h={80} tone="api" title="React 19 + Tailwind" lines={['mobile first · borne']} />
      <Box x={40} y={180} w={260} h={80} tone="sandbox" title="QR" lines={['génération · scan caméra']} />
      <Group x={420} y={30} w={560} h={250} label="API : FastAPI (Render)" tone="worker" />
      <Box x={440} y={65} w={250} h={80} tone="worker" title="Routeurs par rôle" lines={['identité issue du JWT']} />
      <Box x={710} y={65} w={250} h={80} tone="neutral" title="Signature Ed25519" lines={['tickets à usage unique']} />
      <Box x={440} y={180} w={520} h={80} tone="worker" title="Couche services" lines={['commande · allergènes · cuisine · paiement · statistiques']} />
      <Edge points={[[300, 105], [440, 105]]} flow="api" label="HTTPS / JWT" lx={370} ly={97} />
      <Edge points={[[300, 220], [440, 220]]} flow="api" label="ticket signé" lx={370} ly={212} />
      <Edge points={[[565, 145], [565, 180]]} flow="worker" />
      <Edge points={[[835, 145], [835, 180]]} flow="neutral" />
      <Box x={560} y={330} w={280} h={70} tone="db" title="PostgreSQL" lines={['SQLAlchemy 2 · Alembic']} />
      <Edge points={[[700, 260], [700, 330]]} flow="db" label="FOR UPDATE" lx={760} ly={300} />
    </Diagram>
  )
}

export function GazGestionArchitecture() {
  return (
    <Diagram h={330} caption="Architecture de GazGestion">
      <Group x={20} y={30} w={400} h={270} label="téléphone : PWA" tone="api" />
      <Box x={40} y={65} w={170} h={80} tone="api" title="Interface" lines={['JavaScript · Three.js']} />
      <Box x={230} y={65} w={170} h={80} tone="sandbox" title="Service Worker" lines={['hors ligne']} />
      <Box x={40} y={195} w={170} h={80} tone="db" title="localStorage" lines={['le dépôt complet']} />
      <Box x={230} y={195} w={170} h={80} tone="queue" title="Fusion" lines={['notes datées']} />
      <Edge points={[[125, 145], [125, 195]]} both flow="db" />
      <Edge points={[[210, 235], [230, 235]]} both flow="queue" />
      <Box x={560} y={195} w={180} h={80} tone="worker" title="Fonction Node.js" lines={['Neon']} />
      <Box x={810} y={195} w={170} h={80} tone="db" title="PostgreSQL" lines={['notes · journal']} />
      <Edge points={[[400, 235], [560, 235]]} both flow="worker" label="si partagé" lx={490} ly={225} />
      <Edge points={[[740, 235], [810, 235]]} both flow="db" />
    </Diagram>
  )
}

export function VisualizerArchitecture() {
  return (
    <Diagram h={330} caption="Architecture de Visualizer">
      <Group x={20} y={30} w={620} h={270} label="ma machine" tone="api" />
      <Box x={40} y={65} w={260} h={80} tone="api" title="React 19 + TypeScript" lines={['schémas 3D et 2D · totaux']} />
      <Box x={40} y={195} w={260} h={80} tone="db" title="localStorage" lines={['projets · export JSON']} />
      <Box x={410} y={195} w={210} h={80} tone="worker" title="Relais local" lines={['lecture seule']} />
      <Edge points={[[170, 145], [170, 195]]} both flow="db" />
      <Edge points={[[300, 125], [515, 125], [515, 195]]} flow="worker" label="/relais/…" lx={450} ly={145} />
      <Box x={740} y={65} w={240} h={80} tone="ext" title="GitHub · Vercel" lines={['appel direct']} />
      <Box x={740} y={195} w={240} h={80} tone="ext" title="Autres hébergeurs" lines={['Render · Neon · Supabase…', 'registre .ci']} />
      <Edge points={[[300, 90], [740, 90]]} flow="ext" label="clé en lecture seule" lx={520} ly={81} />
      <Edge points={[[620, 235], [740, 235]]} flow="ext" />
    </Diagram>
  )
}
