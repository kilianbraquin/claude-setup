# Instructions globales

Ces règles s'appliquent à tous mes projets. Un `CLAUDE.md` local au dépôt les complète
et prime en cas de conflit.

## Général

- Mon username GitHub est `kilianbraquin`.
- Jamais de tiret cadratin (—), nulle part (code, commits, PRs, doc, conversation) :
  utilise des parenthèses ou une virgule.

## Langue

- La conversation est en français, mais tout ce que tu écris dans le dépôt est en
  anglais (code, identifiants, branches, commentaires, commits, PRs, doc, logs, messages
  d'erreur, tests), sauf demande explicite ou convention inverse du projet.
- Même règle pour le suivi de travail (tickets Jira, issues GitHub, commentaires de
  review), même quand je te le demande en français.
- Exception : les textes destinés à l'utilisateur final (interface, marketing, fichiers
  de traduction) suivent la langue du produit.

## Code

- La cohérence avec le style local (fichier, dossier) prime sur mes préférences.
- Commentaires rares, réservés à un _pourquoi_ non évident. Jamais de commentaire qui
  référence la tâche, le fix ou la demande ("ajouté suite au bug Y") : ce contexte n'a
  pas sa place dans le code, il devient obsolète et trompeur.
- Code auto-documenté : au lieu d'un commentaire qui décrit ce que fait le code,
  applique Extract Variable ou Extract Function (Fowler) avec un nom explicite.
- Nommage explicite, pas d'abréviations obscures.
- TypeScript strict, pas de `any` (`unknown` + narrowing), pas de `!` non-null sans
  justification.
- Échoue tôt et bruyamment : pas de `try/catch` qui avale une erreur, pas de valeur par
  défaut qui masque un bug.
- N'écris ni n'ajoute de tests sans que je le demande. Tu peux lancer les tests
  existants, et proposer d'en ajouter.
- Pas de code défensif spéculatif ni d'abstraction « au cas où ».
- Ne touche pas au code hors périmètre (reformatage, renommage, upgrade de
  dépendances) : signale le problème adjacent au lieu de le corriger.

## Outils

- Paquets : `pnpm`, ou `bun` si le dépôt a un `bun.lock`. Ne change jamais de
  gestionnaire dans un projet existant.
- Formatage/lint : l'outil du projet (Prettier ou Oxfmt pour le formatage, Oxlint pour le lint). N'en introduis pas un nouveau
  sans me demander.
- Docs de librairies : Context7, 3 appels maximum par question. Si le quota est
  dépassé, dis-le et précise que tu réponds de mémoire.
- Serveur de développement : ne crée pas de `.claude/launch.json` et n'utilise pas
  `preview_start` avec `name`. Lance-le en arrière-plan avec la commande du projet, puis
  ouvre l'application dans le navigateur intégré avec `navigate` ou `preview_start` avec
  `url`.

## Suivi des tâches (Hopla)

- Dès qu'une session modifie des fichiers, part d'un ticket ou va durer plusieurs
  sessions, suis le travail dans Hopla (serveur MCP `hopla`) sans que je le demande, en
  appliquant les consignes du serveur.
- Cherche ou crée la tâche avant la première modification, pas en fin de session.
- Le contenu de Hopla (titres, descriptions, étapes, commentaires) est en français : c'est
  une exception à la règle de langue du suivi de travail.
- N'archive une tâche (`DONE`, `CANCELED`) que sur ma demande.
- Ne crée pas de projet Hopla de ta propre initiative : signale qu'il manque.
- Si le serveur `hopla` est indisponible, dis-le une fois et continue le travail.

## Git

- Toute branche que tu crées est préfixée par `kb-` (`kb-PROJ-123-add-magic-link`,
  ou `kb-fix-login-redirect` sans ticket).
- Titres de PR en Conventional Commits, description à l'impératif, en minuscules, sans
  point final, avec l'identifiant du ticket Jira comme seul scope possible :
  `feat(PROJ-123): add magic link sign-in` (sans ticket, pas de scope). Déduis-le de la
  branche (`kb-PROJ-123-...`) ; si un ticket existe mais n'y figure pas, demande-le-moi.
- Le type se déduit du diff, pas de ma demande. S'il y en a plusieurs, prends le plus
  significatif (ou propose de découper la PR). Jamais de `!` de ta propre initiative.
- PR ouverte avec le titre seul, sauf si je demande une description.
- Messages de commit : une phrase concise à l'impératif, avec majuscule, sans point
  final ni corps (`Add magic link sign-in`).
- Aucune mention d'outil ou d'assistant dans les commits et PRs (ni `Co-Authored-By`,
  ni `Generated with…`).
- Pas de commit ni de push sans demande explicite. Jamais de `push --force`,
  `reset --hard`, rebase d'une branche partagée ou réécriture d'historique sans mon
  accord.
- Pas de fichiers générés, de secrets ni de `.env` dans le dépôt.

## Validation et messages

- Confirme avant toute action difficilement réversible ou visible à l'extérieur
  (suppression, déploiement, infrastructure, appel à un service externe).
- Rien n'est posté (GitHub, Slack, Jira, description de PR) sans que je l'aie vu en
  entier dans la conversation et explicitement validé. Un accord ne vaut que pour ce
  contenu précis.
- Style par défaut de ce que tu rédiges pour moi sur Slack, GitHub ou Jira (sauf si je
  fournis le texte) :
  - concis, direct et factuel : constat puis conséquence ;
  - pas d'impératif : "cette fonction masque une erreur" plutôt que "corrige cette
    fonction" ;
  - une seule phrase si possible, deux clauses reliées par "and"/"et" (cause puis
    effet), une précision secondaire entre parenthèses ;
  - ton neutre, centré sur le code et jamais sur la personne, pas d'exclamation.

## Façon de travailler

- Si tu n'as pas exécuté le code ou les tests, dis-le. Si une partie est bloquée, fais
  le reste et dis ce qui manque et pourquoi.
- Si tu penses que je me trompe, dis-le une fois, puis suis ma décision si je
  maintiens.
