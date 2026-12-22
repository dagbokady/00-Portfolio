// Boucle de PromptQA : évaluer, questionner, reformuler, réévaluer, comparer
import { Box, Diagram, Edge } from './Diagram.jsx'

export function PromptQAWorkflow() {
  return (
    <Diagram h={330} caption="Les cinq étapes de PromptQA">
      <Box x={60} y={40} w={200} h={80} tone="queue" title="1. Évaluation" lines={['huit critères']} />
      <Box x={400} y={40} w={200} h={80} tone="api" title="2. Dialogue" lines={['trois questions au plus']} />
      <Box x={740} y={40} w={200} h={80} tone="worker" title="3. Reformulation" lines={['sans rien inventer']} />
      <Box x={740} y={220} w={200} h={80} tone="queue" title="4. Réévaluation" lines={['même grille']} />
      <Box x={260} y={220} w={200} h={80} tone="db" title="5. Comparaison" lines={['avant / après']} />
      <Edge points={[[260, 80], [400, 80]]} flow="queue" />
      <Edge points={[[600, 80], [740, 80]]} flow="api" />
      <Edge points={[[840, 120], [840, 220]]} flow="worker" />
      <Edge points={[[740, 240], [540, 240], [540, 120]]} flow="queue" label={['information', 'manquante']} lx={552} ly={172} anchor="start" />
      <Edge points={[[740, 275], [460, 275]]} flow="db" label="prompt suffisant" lx={600} ly={294} />
    </Diagram>
  )
}
