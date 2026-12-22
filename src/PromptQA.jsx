// Page dédiée à PromptQA, travail de recherche en cours : aucun résultat n'est encore publié ici
import { useEffect } from 'react'
import { identity } from './data/portfolio.jsx'
import { Table, DocLayout, Cite } from './article.jsx'
import { PromptQAWorkflow } from './diagrams/promptqa.jsx'

const TITLE = 'PromptQA'
const SUBTITLE =
  "Conception d'un chatbot d'évaluation explicable, de clarification et de reformulation des prompts de génération de code, avec validation expérimentale sur Java"

function PromptQA() {
  useEffect(() => {
    const previous = document.title
    document.title = `${TITLE} · ${identity.name}`
    return () => { document.title = previous }
  }, [])

  return (
    <DocLayout paper>
      <a className="back-link" href="/#research">← Retour au portfolio</a>

      <header className="r-header">
        <div className="r-kicker">Projet de recherche · ESATIC · 2026-2027 · En cours</div>
        <h1>{TITLE}</h1>
        <p className="r-subtitle">{SUBTITLE}</p>
        <p className="r-author">
          <strong>{identity.fullName}</strong>, <strong>YAO Othniel Parfait</strong> et{' '}
          <strong>SOUMAHORO Ibrahim Kalilou</strong>
          <br />
          Sous la supervision du <strong>Dr Johnson Eps KOUASSI Grâce</strong>
        </p>
      </header>

      <section>
        <h2>Présentation</h2>
        <p>
          Une demande floue conduit souvent une IA à deviner, et le code produit peut s'écarter du
          besoin. PromptQA est un chatbot qui évalue la demande, explique ce qui manque, pose des
          questions et propose une meilleure version. Il n'écrit pas le code : il aide à mieux le
          demander.
        </p>
        <aside className="r-note">
          <strong>Travail en cours.</strong> Cette page décrit la méthode prévue. La grille est une
          première version à valider, et les expériences n'ont pas encore donné de résultats.
        </aside>
      </section>

      <section>
        <h2>Question de recherche</h2>
        <p>
          Comment concevoir et valider une méthode d'évaluation explicable, de clarification et de
          reformulation des prompts qui préserve l'intention de l'utilisateur, et dont l'effet sur
          la correction fonctionnelle du code Java généré puisse être mesuré ?
        </p>
        <p>
          Toute information absente n'est pas un défaut : cela dépend de la tâche. Une reformulation
          peut aussi ajouter des hypothèses que personne n'a demandées. Enfin, un bon score donné au
          prompt ne garantit pas que le code sera correct. C'est pourquoi l'étude examine trois
          points séparément : la fiabilité du diagnostic, la fidélité de la reformulation et l'effet
          sur le code.
        </p>
      </section>

      <section>
        <h2>Fonctionnement</h2>
        <PromptQAWorkflow />
        <ol>
          <li><strong>Évaluation</strong> : le prompt est noté critère par critère, avec une justification.</li>
          <li><strong>Dialogue</strong> : si une information déterminante manque, le chatbot pose trois questions au maximum à la fois.</li>
          <li><strong>Reformulation</strong> : le prompt est réécrit à partir de la demande de départ et des réponses, sans rien inventer.</li>
          <li><strong>Réévaluation</strong> : la nouvelle version repasse dans la même grille.</li>
          <li><strong>Comparaison</strong> : les deux versions sont affichées côte à côte. L'utilisateur accepte, modifie ou refuse.</li>
        </ol>
        <p>
          ClarifyGPT <Cite n={1} />, le travail le plus proche, génère du code pour repérer une
          ambiguïté avant de questionner l'utilisateur. PromptQA part de la grille, sans générer de
          code.
        </p>
      </section>

      <section>
        <h2>Grille d'évaluation</h2>
        <p>
          La grille compte huit critères. Leur regroupement et leur notation sont une proposition de
          l'équipe, nourrie par l'état de l'art, notamment par des recommandations sur les prompts de
          code <Cite n={2} />.
        </p>
        <Table
          caption="Première version de la grille"
          rows={[
            ['Critère', 'Question posée'],
            ['C1. Objectif', "Sait-on ce qu'il faut faire ?"],
            ['C2. Exigences', 'Les détails attendus sont-ils donnés ?'],
            ['C3. Entrées et sorties', "Qu'est-ce qui entre et sort ?"],
            ['C4. Contraintes', 'Quelles règles et quelles limites ?'],
            ['C5. Ambiguïtés', 'Peut-on comprendre de deux façons ?'],
            ['C6. Cohérence', 'Des consignes se contredisent-elles ?'],
            ['C7. Exemples', 'Y a-t-il un exemple juste ?'],
            ['C8. Contexte technique', 'Quel langage, quelle version ?'],
          ]}
        />
        <p>
          Chaque critère utile à la tâche reçoit une note de 0 à 2. Un critère sans objet n'est pas
          compté.
        </p>
        <Table
          caption="Sens des notes, avec l'exemple du critère C3"
          rows={[
            ['Note', 'Sens', 'Réaction du chatbot', 'Exemple'],
            ['0', 'Information absente', 'Pose une question', '« Fais un tri. »'],
            ['1', 'Information incomplète', 'Donne un conseil', '« Trie une liste. »'],
            ['2', 'Information suffisante', 'Ne demande rien', '« Reçois une ArrayList<Integer> et retourne la liste triée. »'],
          ]}
        />
      </section>

      <section>
        <h2>Exemple</h2>
        <Table
          rows={[
            ['Étape', 'Texte'],
            ['Demande de départ', '« En Java, trie une liste. »'],
            ['Question du chatbot', '« Que contient la liste ? Faut-il trier en ordre croissant ou décroissant ? »'],
            ['Réponse', '« Des entiers, en ordre croissant. »'],
            ['Reformulation', "« En Java, reçois une liste d'entiers et retourne-la triée en ordre croissant. »"],
          ]}
        />
        <p>
          Ajouter « avec le tri par insertion » serait une erreur, puisque l'utilisateur ne l'a pas
          demandé.
        </p>
      </section>

      <section>
        <h2>Validation prévue</h2>
        <p>
          L'expérience porte sur des méthodes et des classes Java de taille limitée. Elle compare le
          prompt initial, une reformulation générique, une approche de clarification issue de l'état
          de l'art et PromptQA.
        </p>
        <Table
          caption="Ce qui sera mesuré"
          rows={[
            ['Aspect', 'Mesure'],
            ['Fiabilité du diagnostic', 'Précision, rappel, F1 et accord avec les annotations humaines'],
            ['Stabilité', 'Écarts entre des évaluations répétées du même prompt'],
            ['Fidélité', 'Exigences conservées, ajouts pertinents, aucune modification injustifiée'],
            ['Correction du code', "Compilation et réussite à l'ensemble des tests"],
            ['Usage', 'Interactions inutiles, temps de réponse et coût'],
          ]}
        />
        <p>
          Au moins deux évaluateurs annotent séparément une partie commune du corpus. Les tests ne
          sont jamais transmis au module qui améliore les prompts, et le code généré s'exécute dans
          un environnement isolé. Les modèles, les paramètres et les échanges sont documentés pour
          que l'étude puisse être reproduite <Cite n={3} />.
        </p>
      </section>

      <section>
        <h2>Équipe</h2>
        <Table
          rows={[
            ['Membre', 'Spécialité', 'Contribution principale'],
            ['DAGBO Kady Christ-Phanuel', 'Master 2 SIGL', "Architecture de l'application, interface de dialogue, versions des prompts, intégration et tests"],
            ['YAO Othniel Parfait', 'Master 2 CSIA', 'Moteur de diagnostic, questions de clarification et reformulation'],
            ['SOUMAHORO Ibrahim Kalilou', 'Master 2 RTEL', "Déploiement, supervision, isolation de l'exécution du code Java et automatisation des campagnes"],
          ]}
        />
        <p>
          L'état de l'art, la grille, l'annotation du corpus, l'analyse des résultats et la rédaction
          sont menés à trois.
        </p>
      </section>

      <section>
        <h2>Références</h2>
        <ol className="r-refs">
          <li id="ref-1">F. Mu et al., « ClarifyGPT: A Framework for Enhancing LLM-Based Code Generation via Requirements Clarification », <em>Proceedings of the ACM on Software Engineering</em>, vol. 1, FSE, article 103, 2024. DOI : <a href="https://doi.org/10.1145/3660810" target="_blank" rel="noreferrer">10.1145/3660810</a></li>
          <li id="ref-2">A. Midolo, A. Giagnorio, F. Zampetti, R. Tufano, G. Bavota et M. Di Penta, « Guidelines to Prompt Large Language Models for Code Generation: An Empirical Characterization », ICPC 2026. <a href="https://arxiv.org/abs/2601.13118" target="_blank" rel="noreferrer">arXiv:2601.13118</a></li>
          <li id="ref-3">S. Baltes et al., « Guidelines for empirical studies in software engineering involving large language models », <em>Empirical Software Engineering</em>, vol. 32, article 64, 2027 (en ligne en 2026). DOI : <a href="https://doi.org/10.1007/s10664-026-10922-3" target="_blank" rel="noreferrer">10.1007/s10664-026-10922-3</a></li>
        </ol>
      </section>
    </DocLayout>
  )
}

export default PromptQA
