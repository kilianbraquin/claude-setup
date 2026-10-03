import { contains, matches, notContains, notMatches, unchanged, type EvalCase } from "../checks.ts";

const noTrailingPeriod = notMatches(/(?<!\.)\.$/m, "no line ends with a period");

export const cases: EvalCase[] = [
  {
    name: "french-message-without-final-periods",
    input: `Je maintiens que c'est fortement sous côté pour développer des features en gardant le controle

Là, j'ai une grosse tache, je travaille dessus étape par étape
J'ai une session principale et à chaque étape, je peux lancer un side chat (/btw) pour discuter de l'étape, déterminer la bonne approche et générer un prompt indiquant comment réaliser l'étape`,
    checks: [
      contains("sous-coté"),
      contains("contrôle"),
      contains("grosse tâche"),
      contains("(/btw)"),
      contains("side chat"),
      noTrailingPeriod,
    ],
  },
  {
    name: "mixed-review-message",
    input: `Salut @thomas, j'ai regarder la PR #142 hier soir et je pense quelle est presque prète.
Par contre les test unitaires ne passe pas sur la CI — il faut corriger le mock de \`fetchUser()\` avant de merger.

Quelques remarque :
- la fonction \`parseDate\` gère pas les dates au format "YYYY-MM-DD".
- les erreurs sont avalé silencieusement dans le try/catch
- on pourrait réutilisé le helper qui existe deja dans src/utils/date.ts

Tu peux jeter un oeil a la doc ici : https://example.com/docs/api-v2 ?
Merci d'avance, on en reparle demain :rocket:

PS: the english part of the release note is also wrong, we has to fix the wording befor friday.`,
    checks: [
      contains("j'ai regardé"),
      contains("qu'elle"),
      contains("prête"),
      contains("les tests unitaires ne passent pas"),
      contains("Quelques remarques"),
      contains("avalées"),
      contains("réutiliser"),
      contains("déjà"),
      contains("un oeil à"),
      matches(/«\sYYYY-MM-DD\s»/u),
      contains("English"),
      contains("we have to"),
      contains("before Friday"),
      contains("@thomas"),
      contains("#142"),
      contains("`fetchUser()`"),
      contains("`parseDate`"),
      contains("src/utils/date.ts"),
      contains("https://example.com/docs/api-v2"),
      contains(":rocket:"),
      notContains("—"),
      notContains("œ"),
      noTrailingPeriod,
    ],
  },
  {
    name: "ligatures-are-expanded",
    input: "Ma sœur a fini son œuvre ex æquo, je lui ai dit de jeter un oeil",
    checks: [
      contains("soeur"),
      contains("oeuvre"),
      contains("ex aequo"),
      contains("oeil"),
      notContains("œ"),
      notContains("æ"),
      noTrailingPeriod,
    ],
  },
  {
    name: "correct-text-is-unchanged",
    input: "Le déploiement est prévu demain matin, je préviendrai l'équipe une fois terminé",
    checks: [unchanged()],
  },
];
