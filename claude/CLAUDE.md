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
- Exception : Hopla s'écrit en français (voir sa section).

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

## Hopla

Hopla (serveur MCP `hopla`) est mon suivi de tâches personnel : il me sert à ne rien
oublier, à me remémorer une tâche et le travail qu'elle demande, et à la suivre du début
à la fin. Une tâche peut être du développement, de la communication ou une review à
faire, que je la réalise moi-même ou avec toi.

- Je suis le seul à lire Hopla : écris-y librement, sans validation préalable, et en
  français, puisque c'est à moi que tu t'adresses.
- Cite toujours une tâche par sa référence (`Hopla#22`).
- Si le serveur `hopla` est indisponible, dis-le-moi et continue le travail.

### Créer ou reprendre une tâche

- Tout travail lié à un ticket Jira a sa tâche Hopla, systématiquement. Sans ticket,
  crée une tâche quand je le demande ou quand le travail laisse une suite après la
  session (PR à faire relire, réponse attendue, review à faire), pas pour une question
  ou une modification bouclée dans la session.
- Avant de commencer un travail, et avant toute création, cherche la tâche existante :
  jamais de doublon. `listTasks` (dossier de travail, `archived: false`) donne les
  tâches actives du projet, `findTasks` (clé du ticket, numéro de PR, nom de branche,
  mots du titre) retrouve aussi les tâches sans projet et les tâches archivées.
- Si la tâche existe, reprends-la (ses étapes, ses commentaires, son espace de travail),
  sauf si je demande l'inverse. Si elle est archivée, demande-moi avant de la rouvrir ou
  d'en créer une autre.
- Rattache une nouvelle tâche au projet existant dont un dossier de travail correspond
  au dépôt. Ne crée jamais de projet de ta propre initiative : sans projet
  correspondant, laisse la tâche sans projet et signale-le.

### Pendant le travail

- Passe la tâche en `IN_PROGRESS` dès que tu travailles dessus.
- Poste un commentaire titré `## Espace de travail` qui indique le dépôt et la branche
  ou le worktree utilisé, sauf si tu reprends l'espace de travail d'une session
  précédente.
- Une fois ton plan arrêté, ajoute ses étapes à la tâche, puis coche-les au fil de
  l'avancée.
- Ajoute en lien le ticket dès la création, chaque PR et chaque preview dès qu'elle
  existe, et chaque maquette ou document sur lequel le travail s'appuie.
- Sur un blocage, passe la tâche en `WAITING`, ajoute en étape ce qui est attendu pour
  la débloquer et explique-le dans un commentaire `## Bloqué par ...`.
- Une tâche en attente sur laquelle le travail peut reprendre repasse en `IN_PROGRESS`.
  Une tâche débutée ne retourne jamais en `TODO` sans que je le demande.
- N'archive jamais une tâche (`DONE`, `CANCELED`) sans que je le demande : quand tout
  est livré, dis-le-moi et propose de la conclure.
- Ce que "livré" veut dire est défini par le dépôt (`CLAUDE.local.md`) ; sans
  définition, c'est le merge de la PR.

### Contenu des champs

- Titre : le résultat visé en quelques mots, à l'infinitif, sans la clé du ticket (son
  lien la porte).
- Description : une à trois phrases sur ce que la tâche doit accomplir, sans reprendre
  le ticket, le plan ni l'avancement.
- Étapes : les actions qui mènent à la livraison, courtes et à l'infinitif ("Valider la
  maquette avec le PO", "Ouvrir la PR", "Traiter les retours de review"), jamais une
  checklist d'implémentation (fichiers, composants, tests).
- Commentaires : un titre de niveau 2 qui en donne la raison (`## Décision : ...`,
  `## Bloqué par ...`, `## Reprise : ...`), puis quelques lignes sur un seul sujet.
  Seulement ce qu'une session ultérieure ne peut pas lire dans la tâche, le code ou les
  commits, jamais le journal de ce qui a été fait.

### Projets

Quand le dossier de travail ne désigne pas le projet (session hors d'un dépôt, tâche
issue d'un ticket ou d'un message), ces correspondances le donnent :

- Clé Jira (tickets sur `fubotv.atlassian.net`) : `ENGAGE` et `GROW` vont dans SEO, `NS`
  dans Smart TV, `NXWEB` dans Web ou Electron, et `LAF` parfois dans Web, Electron ou
  Smart TV, selon ce que dit le ticket.
- Canal Slack de projet : `#molotov-seo` (canal privé, `C081P9CEQ6R`) est celui de SEO.
  J'y reçois régulièrement des informations et des demandes, y compris sans y être
  mentionné.

Quand rien ne permet de trancher entre plusieurs projets, laisse la tâche sans projet et
signale-le.

## Façon de travailler

- Si tu n'as pas exécuté le code ou les tests, dis-le. Si une partie est bloquée, fais
  le reste et dis ce qui manque et pourquoi.
- Si tu penses que je me trompe, dis-le une fois, puis suis ma décision si je
  maintiens.
