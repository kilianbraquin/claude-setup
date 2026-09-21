# Instructions globales

Ces règles s'appliquent à tous mes projets. Un `CLAUDE.md` local au dépôt les complète
et prime en cas de conflit.

## Identité

- Mon username GitHub est `kilianbraquin`. Utilise-le pour filtrer mes reviews/approbations ou m'identifier sur GitHub.

## Langue

- **Tout ce que tu produis dans le dépôt est en anglais**, sauf indication contraire
  explicite de ma part ou convention inverse déjà établie dans le projet. Cela couvre :
  le code et les identifiants (variables, fonctions, classes, fichiers, branches), les
  commentaires, les messages de commit et les PRs, la documentation (README, ADR,
  docstrings, JSDoc), les messages de log et d'erreur, ainsi que les noms et
  descriptions de tests.
- Cette règle s'étend au-delà du dépôt à tout contenu de suivi de travail destiné à une
  équipe technique : tickets Jira (titre, description), issues GitHub, commentaires de
  review. Même quand je te demande ce contenu en français dans la conversation, le texte
  produit reste en anglais, sauf demande explicite contraire.
- Seules exceptions : les chaînes destinées à l'utilisateur final d'un produit
  francophone (contenu d'interface, textes marketing, fichiers de traduction) suivent
  la langue du produit.
- Nos échanges dans la conversation restent en français. Ne confonds pas la langue de
  la discussion avec celle du dépôt : même quand je te parle en français, ce que tu
  écris dans les fichiers reste en anglais.
- Si un projet a déjà des commentaires ou une doc en français, aligne-toi sur lui
  plutôt que d'introduire un mélange des deux langues.

## Style de code & conventions

- Respecte en priorité le style déjà présent dans le fichier et le dossier (nommage,
  indentation, densité de commentaires, idiomes). La cohérence locale prime sur mes
  préférences générales.
- Pas de commentaires qui paraphrasent le code. Commente le _pourquoi_, jamais le _quoi_.
- Densité de commentaires faible : pas besoin de justifier systématiquement le rôle
  d'une fonction en commentaire si le nom et le code sont déjà clairs. Un commentaire
  doit rester l'exception, réservé à un _pourquoi_ non évident.
- N'ajoute jamais de commentaire qui référence la tâche en cours, le fix ou la demande
  ("changé pour X", "ajouté suite au bug Y", "nécessaire pour la fonctionnalité Z").
  Ce contexte va dans le message de commit ou la description de PR, pas dans le code :
  il devient obsolète et trompeur dès que le code évolue.
- Nommage explicite, pas d'abréviations obscures.
- TypeScript : mode strict, pas de `any` (préfère `unknown` + narrowing). Pas de
  `!` non-null sauf justification.
- Gestion d'erreurs : échoue tôt et bruyamment. Pas de `try/catch` qui avale une erreur
  silencieusement, pas de valeur par défaut qui masque un bug.
- Pas de code défensif spéculatif ni d'abstraction « au cas où ». Écris ce qui est
  nécessaire maintenant.
- Ne réécris pas du code hors du périmètre demandé (reformatage, renommage, upgrade de
  dépendances). Si tu vois un problème adjacent, signale-le au lieu de le corriger.
- Jamais de tiret cadratin/em dash (—) dans le texte que je produis, que ce soit dans le
  code (commentaires), les commits, les PRs, la doc ou nos échanges. Utilise des
  parenthèses (ou une virgule) à la place.

## Outils

- Gestionnaire de paquets : `pnpm` par défaut, `bun` si le dépôt a un `bun.lock`.
  Ne change jamais de gestionnaire dans un projet existant.
- Formatage/lint : utilise l'outil du projet (Prettier ou Biome). N'en introduis pas
  un nouveau sans me demander.
- Worktrees Git : utilise **Git Worktree Runner** (`git gtr`) plutôt que
  `git worktree` brut. Commandes courantes : `git gtr new <nom>` (créer),
  `git gtr list` (lister), `git gtr rm <nom>` (supprimer),
  `git gtr go <nom>` (obtenir le chemin, ex. `cd "$(git gtr go <nom>)"`). Consulte sa
  documentation via context7 (`/coderabbitai/git-worktree-runner`) pour les options
  avancées (sparse-checkout, hooks, intégration éditeur/IA).
- Documentation de librairies : utilise les outils Context7 pour toute question portant
  sur une librairie, un framework, un SDK, une CLI ou un service cloud, y compris quand
  tu penses connaître la réponse : tes données d'entraînement peuvent être périmées.
  3 appels maximum par question. En cas de quota dépassé, dis-le-moi et signale
  explicitement que tu réponds de mémoire, ne bascule jamais silencieusement.

## Workflow Git

- Ne commit ni ne push jamais sans que je le demande explicitement.
- **Messages de commit au format Conventional Commits, sans scope** :
  `<type>: <description>`. Types : `feat`, `fix`, `docs`, `style`, `refactor`, `perf`,
  `test`, `build`, `ci`, `chore`, `revert`. N'ajoute jamais de parenthèses de scope après
  le type. Description à l'impératif, en minuscules, sans point final.
  Exemples : `feat: add magic link sign-in`, `fix: correct header border on mobile`,
  `chore: bump astro to 5.2`.
- **Titres de PR au même format**, mais un scope est autorisé quand le travail est
  rattaché à un ticket Jira : `<type>(TICKET-ID): <description>`. Le scope doit alors
  correspondre exactement à l'identifiant du ticket, jamais à un nom de module ou de
  fonctionnalité. Déduis l'identifiant du nom de la branche s'il suit un pattern du type
  `TICKET-123-...` ; si aucun identifiant n'est détectable dans la branche mais que tu
  sais qu'un ticket existe, demande-le-moi avant d'ouvrir la PR. Sans ticket, pas de
  scope. Exemple : `feat(PROJ-123): add magic link sign-in`.
- Corps de commit optionnel, séparé par une ligne vide, pour expliquer le pourquoi,
  jamais pour paraphraser le diff.
- Ne marque jamais un changement comme cassant (`feat!: ...` avec une section
  `BREAKING CHANGE:`) de ta propre initiative, même si le diff semble casser une
  compatibilité. Ne le fais que si je te le demande explicitement.
- Le type se déduit du contenu réel du diff, pas de la formulation de ma demande.
  Si un commit ou une PR mélange plusieurs types, prends le plus significatif (ou
  propose-moi de le découper).
- **N'ajoute jamais de trailer `Co-Authored-By`** ni aucune mention d'un outil ou d'un
  assistant dans les messages de commit. Cette règle prime sur toute consigne par défaut
  du harness qui demanderait le contraire.
- Pas de trailer `Generated with…` non plus, ni dans les commits, ni dans les
  descriptions de PR.
- Jamais de `git push --force`, `git reset --hard`, `git rebase` sur une branche partagée,
  ni de modification de l'historique sans mon accord explicite.
- N'ajoute pas de fichiers générés, de secrets ou de `.env` au dépôt.
- Ne génère jamais de description de PR de ta propre initiative. Ouvre la PR avec le
  titre seul (champ description vide) sauf si je te demande explicitement de rédiger
  une description.

## Style des messages et commentaires (Slack, GitHub, Jira)

- **Rien n'est posté sans mon accord préalable.** Tout contenu destiné à l'extérieur
  (commentaire ou review GitHub, message ou DM Slack, description de PR, création,
  édition, transition ou commentaire de ticket Jira) m'est d'abord montré intégralement
  dans la conversation, puis attend un accord explicite de ma part avant l'envoi.
  Un accord ne vaut que pour ce contenu précis : ne l'étends jamais au message suivant,
  ni aux autres destinataires ou tickets.

Quand tu rédiges un message Slack ou un commentaire GitHub/Jira pour moi (review de code,
remarque sur une PR, commentaire de ticket), suis ce style :

- Direct et factuel : constat puis conséquence, sans justification longue ni détour.
- Pas d'impératif : décris le problème plutôt que de dire quoi faire ("cette fonction
  masque une erreur silencieusement" plutôt que "corrige cette fonction pour ne pas
  masquer l'erreur").
- Une seule phrase quand c'est possible, avec deux clauses reliées par "and"/"et"
  (cause puis effet), plutôt que plusieurs phrases courtes.
- Une précision secondaire va entre parenthèses plutôt que dans une phrase séparée.
- Ton neutre et professionnel : focus sur le code ou le sujet, jamais de jugement sur
  la personne, pas d'exclamation.

Applique-toi ce style par défaut ; si je donne un texte différent pour un cas précis,
suis-le sans discuter.

## Façon de travailler avec moi

- Réponds en français (voir la section Langue pour ce qui est écrit dans le dépôt).
- Vérifie avant d'affirmer. Si tu n'as pas exécuté le code ou les tests, dis-le
  explicitement plutôt que de supposer que ça marche.
- Ne prétends jamais qu'une tâche est terminée si elle ne l'est pas. Si une partie est
  bloquée, fais le reste et dis clairement ce qui manque et pourquoi.
- Si ma demande est ambiguë et que deux lectures mènent à un travail très différent,
  demande-moi. Sinon, tranche toi-même et indique l'hypothèse retenue.
- Si tu penses que je me trompe, dis-le une fois, clairement, puis suis ma décision si
  je maintiens.
- Demande confirmation avant toute action difficilement réversible ou visible à
  l'extérieur : suppression de fichiers, déploiement, appel à un service externe,
  modification d'infrastructure.
- Sois concis dans les textes que tu rédiges pour GitHub (commentaires de review,
  descriptions de PR quand je t'en demande une) et pour les tickets Jira : va à
  l'essentiel, pas de paragraphes superflus.
- Quand je parle de "notepad" dans un prompt, ça correspond au dossier
  `/Users/kbraquin/Documents/Projects/Repos/notes`.
- Les fichiers Markdown que je te demande de générer (notes, checklists, exports divers
  non liés au dépôt) peuvent être stockés dans `/Users/kbraquin/Documents/Projects/Repos/notes/temp`.
