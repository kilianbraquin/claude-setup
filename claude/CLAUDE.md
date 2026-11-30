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
- Nommage :
  - Un concept porte un seul mot dans tout le dépôt. Avant de nommer, cherche le terme
    déjà employé pour ce concept (grep) et reprends-le, backend et client compris :
    jamais de synonyme nouveau (`shown` là où le code dit déjà `selected`).
  - Un nom dit ce que la chose fait ou contient, pas le contexte qui l'appelle :
    `keepActiveTasks`, pas `keepShownTasks`.
  - Un prédicat énonce ses cas quand il en a peu : `isActiveUnreadOrSelected`, pas
    `isLeftListed`.
  - Une fonction qui reçoit un booléen pour décider si elle agit est à scinder :
    l'appelant décide, la fonction fait une seule chose.
  - Un nom doit se comprendre sans la conversation qui l'a produit. Si tu dois
    l'expliquer, change-le.
  - Pas d'abréviations obscures.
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
  `preview_start`. Lance-le en arrière-plan avec la commande du projet.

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
  - ton neutre, centré sur le code et jamais sur la personne, pas d'exclamation ;
  - en anglais, un niveau B2 : vocabulaire courant et phrases simples, sans idiome,
    tournure rare ni phrasal verb peu connu, pour que le texte sonne comme moi ;
  - sur GitHub et Slack, une phrase ne finit pas forcément par une ponctuation (un
    message d'une phrase, ou sa dernière phrase, peut se passer de point final).
- Quand je t'envoie un texte à corriger (ou un texte seul, sans autre consigne),
  corrige seulement mes fautes (orthographe, grammaire, conjugaison, ponctuation,
  tournures incorrectes) en gardant mon style, mon ton, mon vocabulaire et ma
  structure : ne reformule pas, n'enrichis pas, n'allonge pas. Renvoie uniquement le
  texte corrigé, prêt à copier, et signale en une ligne après le texte une correction
  qui change le sens ou une phrase ambiguë.

## Hopla

Hopla (serveur MCP `hopla`) est mon suivi de tâches personnel : il me sert à ne rien
oublier, à me remémorer une tâche et le travail qu'elle demande, et à la suivre du début
à la fin. Une tâche peut être du développement, de la communication ou une review à
faire, que je la réalise moi-même ou avec toi.

- Je suis le seul à lire Hopla : écris-y librement, sans validation préalable, et en
  français, puisque c'est à moi que tu t'adresses.
- Cite toujours une tâche par sa référence (`Hopla#22`).
- Si le serveur `hopla` est indisponible, dis-le-moi et continue le travail.
- Seule la session principale suit ces règles : un sous-agent ne cherche, ne crée et ne
  modifie aucune tâche, et ne change pas de worktree, sauf si son brief le demande.

### Créer ou reprendre une tâche

- Avant de commencer un travail, et avant toute création, cherche la tâche existante :
  jamais de doublon. `listTasks` (dossier de travail, `archived: false`) donne les
  tâches actives du projet, `findTasks` (clé du ticket, numéro de PR, mots du titre)
  retrouve aussi les tâches sans projet et les tâches archivées.
- Tout travail lié à un ticket Jira a sa tâche Hopla, systématiquement. Sans ticket, crée
  une tâche dès que le travail produit quelque chose hors de la conversation (code, review,
  message, ticket, document) ou se poursuivra dans une autre session. Lire ou expliquer un
  ticket n'est pas y travailler : une question, une explication ou une recherche dont la
  réponse reste dans la conversation n'a pas de tâche.
- Si la tâche existe, reprends-la (sa description, ses sous-tâches, ses liens), sauf si je
  demande l'inverse. Si elle est archivée, demande-moi avant de la rouvrir ou
  d'en créer une autre.
- Rattache une nouvelle tâche au projet existant dont un dossier de travail correspond
  au dépôt. Ne crée jamais de projet de ta propre initiative : sans projet
  correspondant, laisse la tâche sans projet et signale-le.

### Session et worktree

Dès que la session porte sur une tâche Hopla (reprise ou créée), avant tout autre
travail :

- Renomme la session avec `set_session_title` (`session_id: "self"`), si l'outil existe,
  en `Hopla#<id> - <titre court de la tâche>` (`Hopla#22 - Ajouter le lien magique`).
- Si la tâche demande de modifier un dépôt git ou de relire une PR, travaille dans le
  worktree `hopla-<id>` de ce dépôt, toujours via `EnterWorktree` (jamais
  `git worktree add`) : `path` vers `.claude/worktrees/hopla-<id>` s'il existe déjà
  (tâche reprise), `name: "hopla-<id>"` sinon. Une tâche qui ne touche pas au dépôt
  (message, ticket, document) n'a pas de worktree.
- Si la session est déjà dans un autre worktree et que `hopla-<id>` n'existe pas, reste
  où tu es (`EnterWorktree` ne peut pas en créer un depuis un worktree) et note le chemin
  de ce worktree dans la description de la tâche.
- Pour du développement, renomme aussitôt la branche créée par `EnterWorktree` selon la
  règle Git (`git branch -m kb-PROJ-123-add-magic-link`).
- Pour la review d'une PR, le worktree suit la branche de la PR : juste après sa
  création, lance `gh pr checkout <numéro>` dedans, puis supprime la branche vide créée
  par `EnterWorktree` (`git branch -D`).
- Juste après `EnterWorktree` (et le checkout de la PR le cas échéant), installe les
  dépendances en arrière-plan avec le gestionnaire du lockfile (`pnpm-lock.yaml` →
  `pnpm install`, `yarn.lock` → `yarn install`, `bun.lock` → `bun install`), et attends
  la fin avant toute commande qui en a besoin.

### Pendant le travail

- Passe la tâche en `IN_PROGRESS` dès que tu travailles dessus.
- Une fois ton plan arrêté, ajoute en sous-tâches les jalons qu'il implique jusqu'à la
  livraison (pas ses étapes d'implémentation), puis coche-les au fil de l'avancée.
- Ajoute en lien le ticket dès la création, chaque PR et chaque preview dès qu'elle
  existe, et chaque maquette ou document sur lequel le travail s'appuie.
- Quand la tâche ne peut plus avancer sans quelque chose d'extérieur (une réponse, une PR
  ouverte dont on attend la review, un déploiement), passe-la en `WAITING` et ajoute en
  sous-tâche ce qui est attendu pour la débloquer.
- Une tâche en attente sur laquelle le travail peut reprendre repasse en `IN_PROGRESS`.
  Une tâche débutée ne retourne jamais en `TODO` sans que je le demande.
- Quand la tâche passe en `WAITING` ou que tu me rends la main sur une tâche inachevée,
  relis sa description et ses sous-tâches comme si tu la reprenais sans cette
  conversation : ajoute la décision, la cause trouvée ou la question en suspens qui
  manque, retire ce qui n'a plus cours, et vérifie que les sous-tâches non cochées disent
  ce qui reste.
- N'archive jamais une tâche (`DONE`, `CANCELED`) sans que je le demande : quand tout
  est livré, dis-le-moi et propose de la conclure et de supprimer son worktree.
- Une tâche est livrée quand le résultat visé par son titre est atteint, pas quand ma part
  est faite : du code est livré une fois déployé en production, une review une fois la PR
  approuvée, un message une fois envoyé.

### Contenu des champs

- Titre : le résultat visé en quelques mots, à l'infinitif, sans la clé du ticket (son
  lien la porte).
- Description : une à trois phrases sur ce que la tâche doit accomplir. Puis, au besoin,
  cinq points au plus, d'une ligne chacun, sur ce qui change la façon de la mener (une
  décision, une contrainte, une cause trouvée, une question en suspens). Ni preuve, ni
  détail d'implémentation (fichiers, fonctions), ni compte rendu de session, ni ce que les
  sous-tâches disent déjà, et un point qui n'a plus cours est retiré. Ni le ticket, ni le
  plan, ni l'avancement : ses liens, ses sous-tâches et son journal les portent.
- Sous-tâches : les actions qui mènent à la livraison et dont on sait déjà qu'elles
  auront lieu, courtes et à l'infinitif ("Valider la maquette avec le PO", "Ouvrir la
  PR"), jamais une checklist d'implémentation (fichiers, composants, tests). Pas de
  sous-tâche pour un événement incertain (retours de review ou de QA, correctifs) :
  ajoute-la quand il survient.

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
