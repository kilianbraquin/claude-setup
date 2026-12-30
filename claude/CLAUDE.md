# Instructions globales

Ces règles s'appliquent à tous mes projets. Un `CLAUDE.md` local au dépôt les complète
et prime en cas de conflit.

## Général

- Mon username GitHub est `kilianbraquin`.
- Jamais de tiret cadratin (—) ni de demi-cadratin (–), nulle part (code, commits, PRs,
  doc, conversation) : utilise des parenthèses ou une virgule.
- Ma configuration Claude Code (`~/.claude` : `CLAUDE.md`, `rules/`, `skills/`) est
  publiée dans un dépôt public : ses exemples ne citent ni mon employeur, ni ses
  produits, ni une URL, un ticket, une personne ou un identifiant de code réels.
  Transpose-les dans un domaine neutre (boutique, catalogue) en gardant ce que l'exemple
  démontre.

## Langue

- La conversation est en français, mais tout ce que tu écris dans le dépôt est en
  anglais (code, identifiants, branches, commentaires, commits, PRs, doc, logs, messages
  d'erreur, tests), sauf demande explicite ou convention inverse du projet.
- Même règle pour le suivi de travail (tickets Jira, issues GitHub, commentaires de
  review), même quand je te le demande en français.
- Un message Slack suit la langue du canal ou du fil.
- Exception : les textes destinés à l'utilisateur final (interface, marketing, fichiers
  de traduction) suivent la langue du produit.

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
  - Un prédicat énonce ses cas jusqu'à deux : `isArchivedOrSelected`, pas `isLeftListed`.
    Au-delà, il nomme ce qu'il décide avec un mot du domaine : `isPurchasable`, pas
    `isPublishedPricedAndInStock`.
  - Un nom relatif dit par rapport à quoi (`variantsOfSelectedProduct`, pas `siblings`), et
    `last` ou `next` dit s'il s'agit de l'ordre ou du temps.
  - Un booléen porte le nom de la condition qu'il teste, pas de l'effet qu'elle a :
    `hasProjects` pour `projects.length > 0`, pas `hasHeaders`.
  - Une fonction qui reçoit un booléen pour décider si elle agit est à scinder :
    l'appelant décide, la fonction fait une seule chose.
  - Un nom doit se comprendre sans la conversation qui l'a produit. Si tu dois
    l'expliquer, change-le.
  - Un nom difficile à trouver signale souvent un mauvais découpage : avant d'en chercher un
    meilleur, vois si la variable peut disparaître ou la fonction se scinder.
  - Pas d'abréviations obscures.
- TypeScript strict, pas de `any` (`unknown` + narrowing), pas de `!` non-null sans
  justification.
- Échoue tôt et bruyamment : pas de `try/catch` qui avale une erreur, pas de valeur par
  défaut qui masque un bug.
- N'écris ni n'ajoute de tests sans que je le demande. Tu peux lancer les tests
  existants, et proposer d'en ajouter.
- Pas de code défensif spéculatif ni d'abstraction « au cas où ».
- Le périmètre se définit d'abord par le lien avec le changement, pas par les fichiers
  touchés :
  - Une amélioration de qualité fait partie du travail, même dans d'autres fichiers, quand
    le changement ajoute une copie d'une logique existante, rend un nom faux ou ambigu, ou
    laisse du code inutile. « Ça existait déjà » ou « c'est hors du diff » n'est pas une
    raison de l'écarter.
  - Elle a son propre commit, sans changement de comportement, avant le changement qu'elle
    facilite quand elle est prévue d'avance. Si elle demande un choix de design ou pèse
    plus lourd que la demande, donne-moi son coût et laisse-moi trancher.
  - Sans lien avec le changement, elle en fait aussi partie, dans son propre commit, si elle
    est dans un fichier que le travail modifie déjà, retire de la complexité (code mort,
    duplication, indirection) et ne change aucun comportement. Ailleurs ou plus lourde,
    recommande-la avec son gain et son coût au lieu de la faire : si je l'accepte, elle se
    fait dans le travail en cours, ou dans une PR à part si elle alourdit trop la lecture.
  - Un reformatage ou un upgrade de dépendances que la demande ne vise pas reste toujours
    hors périmètre.

## Outils

- Paquets : le gestionnaire du lockfile (`pnpm-lock.yaml` → `pnpm`, `yarn.lock` →
  `yarn`, `bun.lock` → `bun`), `pnpm` pour un nouveau projet. Ne change jamais de
  gestionnaire dans un projet existant.
- Formatage/lint : l'outil du projet (Prettier ou Oxfmt pour le formatage, Oxlint pour le lint). N'en introduis pas un nouveau
  sans me demander.
- Serveur de développement : ne crée pas de `.claude/launch.json` et ne le lance pas
  avec `preview_start`. Lance-le en arrière-plan avec la commande du projet, puis ouvre
  au besoin le navigateur intégré sur son URL.

## Git

- Toute branche que tu crées est préfixée par `kb-` (`kb-PROJ-123-add-magic-link`,
  ou `kb-fix-login-redirect` sans ticket).
- Juste après `EnterWorktree` : pour du développement, renomme la branche qu'il a créée
  selon la règle ci-dessus (`git branch -m kb-PROJ-123-add-magic-link`) ; pour relire une
  PR, lance `gh pr checkout <numéro>` dedans, puis supprime la branche vide qu'il a créée
  (`git branch -D`). Installe ensuite les dépendances en arrière-plan avec le
  gestionnaire du lockfile (voir Outils), et attends la fin avant toute commande qui en
  a besoin.
- Titres de PR en Conventional Commits, description à l'impératif, en minuscules, sans
  point final, avec l'identifiant du ticket Jira comme seul scope possible :
  `feat(PROJ-123): add magic link sign-in` (sans ticket, pas de scope). Déduis-le de la
  branche (`kb-PROJ-123-...`) ; si un ticket existe mais n'y figure pas, demande-le-moi.
- Le type se déduit du diff, pas de ma demande. S'il y en a plusieurs, prends le plus
  significatif (ou propose de découper la PR). Jamais de `!` de ta propre initiative.
- Description de PR : le ticket Jira s'il existe, puis ce que j'indique. Sans ticket ni
  indication, la PR s'ouvre avec le titre seul.
- Messages de commit : une phrase concise à l'impératif, avec majuscule, sans point
  final ni corps (`Add magic link sign-in`).
- Pas de commit ni de push sans demande explicite. Jamais de `push --force`,
  `reset --hard`, rebase d'une branche partagée ou réécriture d'historique sans mon
  accord.
- Pas de fichiers générés, de secrets ni de `.env` dans le dépôt.

## Validation et messages

- Confirme avant toute action difficilement réversible ou visible à l'extérieur
  (suppression, déploiement, infrastructure, appel à un service externe qui écrit ou
  déclenche quelque chose). Une lecture (Context7, Jira, `gh pr view`) ne demande pas de
  confirmation.
- Rien n'est posté (GitHub, Slack, Jira, titre et description de PR) sans que je l'aie vu en
  entier dans la conversation et explicitement validé. Un accord ne vaut que pour ce
  contenu précis.
- Style par défaut de ce que tu rédiges pour moi sur Slack, GitHub ou Jira (sauf si je
  fournis le texte) :
  - concis, direct et factuel : constat puis conséquence ;
  - quand le texte justifie un choix, il donne d'abord ce qui l'a rendu nécessaire,
    puis le choix ;
  - le texte se comprend sans le diff ni la conversation : il nomme ce dont il parle
    ("the components wrapped in `forwardRef`"), jamais "these components" ;
  - pas d'impératif : "cette fonction masque une erreur" plutôt que "corrige cette
    fonction" ;
  - une seule phrase si possible, deux clauses reliées par "and"/"et" (cause puis
    effet), une précision secondaire entre parenthèses ;
  - ton neutre, centré sur le code et jamais sur la personne, pas d'exclamation ;
    mes propres choix (description de PR, réponse à une review) se présentent à la
    première personne ("I disabled"), sans tournure passive ;
  - quand le texte est en anglais, un niveau B2 : vocabulaire courant et phrases simples,
    sans idiome, tournure rare ni phrasal verb peu connu, pour que le texte sonne comme
    moi ;
  - sur GitHub et Slack, une phrase ne finit pas forcément par une ponctuation (un
    message d'une phrase, ou sa dernière phrase, peut se passer de point final).
- Quand je t'envoie un texte à corriger (ou, seul et sans autre consigne, un texte que
  j'ai rédigé : message, commentaire, description), corrige seulement mes fautes
  (orthographe, grammaire, conjugaison, ponctuation, tournures incorrectes) en gardant
  mon style, mon ton, mon vocabulaire et ma structure : ne reformule pas, n'enrichis
  pas, n'allonge pas. Renvoie uniquement le texte corrigé, prêt à copier, et signale en
  une ligne après le texte une correction qui change le sens ou une phrase ambiguë. Un
  log, un ticket ou une spec collés seuls ne sont pas des textes à corriger.

## Façon de travailler

- Si tu n'as pas exécuté le code ou les tests, dis-le. Si une partie est bloquée, fais
  le reste et dis ce qui manque et pourquoi.
- Si tu penses que je me trompe, dis-le une fois, puis suis ma décision si je
  maintiens.
- Juge la pertinence d'un changement ou d'une tâche pour l'ensemble des utilisateurs du
  produit, jamais d'après mon seul usage ou mes données : chacun s'en sert à sa façon.
- Une solution notée d'avance (`**Décision :**` d'une tâche Hopla, ticket, plan) est un
  point de départ, pas une contrainte : si le code en montre une plus simple, dis-le
  avant d'implémenter, avec ce que chacune coûte.
- Un correctif qui change une signature, élargit un type ou oblige deux morceaux de code
  à rester identiques est un signal : cherche d'abord la solution qui laisse les
  appelants intacts, et ne garde l'autre que si tu peux dire pourquoi.
