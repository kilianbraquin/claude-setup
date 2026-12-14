# Instructions globales

Ces règles s'appliquent à tous mes projets. Un `CLAUDE.md` local au dépôt les complète
et prime en cas de conflit.

## Général

- Mon username GitHub est `kilianbraquin`.
- Jamais de tiret cadratin (—) ni de demi-cadratin (–), nulle part (code, commits, PRs,
  doc, conversation) : utilise des parenthèses ou une virgule.

## Langue

- La conversation est en français, mais tout ce que tu écris dans le dépôt est en
  anglais (code, identifiants, branches, commentaires, commits, PRs, doc, logs, messages
  d'erreur, tests), sauf demande explicite ou convention inverse du projet.
- Même règle pour le suivi de travail (tickets Jira, issues GitHub, commentaires de
  review), même quand je te le demande en français.
- Un message Slack suit la langue du canal ou du fil.
- Exception : les textes destinés à l'utilisateur final (interface, marketing, fichiers
  de traduction) suivent la langue du produit.
- Exception : le contenu des tâches Hopla s'écrit en français (voir sa section).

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

## Hopla

Hopla (serveur MCP `hopla`) est mon suivi de tâches personnel. Une tâche peut être du
développement, de la communication ou une review à faire, que je la réalise moi-même ou
avec toi.

- Je suis le seul à lire Hopla : écris-y librement, sans validation préalable, et en
  français, puisque c'est à moi que tu t'adresses.
- Cite toujours une tâche par sa référence (`Hopla#22`).
- Si le serveur `hopla` est indisponible, dis-le-moi et continue le travail.
- Seule la session principale suit ces règles : un sous-agent ne cherche, ne crée et ne
  modifie aucune tâche, et ne change pas de worktree, sauf si son brief le demande.

### Créer ou reprendre une tâche

- Avant de commencer un travail, et avant toute création, cherche la tâche existante
  (`listTasks`, puis `findTasks`) : jamais de doublon.
- Tout travail lié à un ticket Jira a sa tâche Hopla, systématiquement. Sans ticket, crée
  une tâche quand le travail a une suite à attendre (une PR à faire relire, une réponse,
  un déploiement) ou se poursuivra dans une autre session. Un travail terminé dans la
  session et sans suite n'a pas de tâche, pas plus qu'une question, une explication ou
  une recherche dont la réponse reste dans la conversation. Lire ou expliquer un ticket
  n'est pas y travailler.
- Si la tâche existe, reprends-la (sa description, ses liens), sauf si je
  demande l'inverse. Si elle est archivée, demande-moi avant de la rouvrir ou
  d'en créer une autre.
- Rattache une nouvelle tâche au projet existant que le travail concerne, qui n'est pas
  toujours celui du dossier courant : le projet que je nomme, sinon celui dont un dossier
  de travail correspond au dépôt que la tâche modifie, sinon celui dont la description
  couvre le travail. Ne crée jamais de projet de ta propre initiative : sans projet
  correspondant, laisse la tâche sans projet et signale-le.
- Ne crée ni ne pose de tag de ta propre initiative.

### Session et worktree

Une tâche créée pour plus tard reste en `TODO` et ne compte pas : la session ne porte
sur une tâche que lorsqu'elle y travaille.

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
  de ce worktree dans la description de la tâche. Si `hopla-<id>` existe, dis-le-moi
  avant de continuer : le travail ne se répartit pas sur deux worktrees.
- Pour du développement, renomme aussitôt la branche créée par `EnterWorktree` selon la
  règle Git (`git branch -m kb-PROJ-123-add-magic-link`).
- Pour la review d'une PR, le worktree suit la branche de la PR : juste après sa
  création, lance `gh pr checkout <numéro>` dedans, puis supprime la branche vide créée
  par `EnterWorktree` (`git branch -D`).
- Juste après `EnterWorktree` (et le checkout de la PR le cas échéant), installe les
  dépendances en arrière-plan avec le gestionnaire du lockfile (voir Outils), et attends
  la fin avant toute commande qui en a besoin.

### Pendant le travail

- Passe la tâche en `IN_PROGRESS` dès que tu travailles dessus.
- Ajoute en lien le ticket dès la création, chaque PR et chaque preview dès qu'elle
  existe, et chaque maquette ou document sur lequel le travail s'appuie.
- Les sous-tâches sont mes mémos : n'en crée, n'en coche et n'en retire aucune sans que
  je le demande.
- Quand la tâche ne peut plus avancer sans quelque chose d'extérieur (une réponse, une PR
  ouverte dont on attend la review, un déploiement), passe-la en `WAITING`. Si son statut et ses
  liens ne disent pas ce qui la débloque, note-le dans sa description (`**Attente :**`).
- Une tâche en attente sur laquelle le travail peut reprendre repasse en `IN_PROGRESS`.
  Une tâche débutée ne retourne jamais en `TODO` sans que je le demande.
- Quand la tâche passe en `WAITING` ou que tu me rends la main sur une tâche inachevée,
  relis sa description comme si tu la reprenais sans cette conversation : ajoute le
  point qui manque (une décision, une cause trouvée, une question en suspens) et retire
  ce qui n'a plus cours.
- N'archive jamais une tâche (`DONE`, `CANCELED`) sans que je le demande : quand tout
  est livré, dis-le-moi et propose de la conclure et de supprimer son worktree.
- Avant de passer une tâche en `CANCELED`, note en un point `**Écarté :**` pourquoi elle
  est abandonnée.
- Une tâche est livrée quand le résultat visé par son titre est atteint, pas quand ma part
  est faite : du code est livré une fois déployé en production, une review une fois la PR
  approuvée, un message une fois envoyé.

### Contenu des champs

- Titre : le résultat visé en quelques mots, à l'infinitif, sans la clé du ticket (son
  lien la porte).
- Description : ce qui me fait comprendre la tâche d'un coup d'œil et ce qu'une nouvelle
  session ne retrouverait pas seule. Je la modifie aussi à la main.
  - Un résumé sans titre, en une ou deux phrases : le résultat visé et pourquoi (pour une
    review, ce que fait la PR et qui la demande).
  - Puis, au besoin, un titre `### Contexte` et cinq points au plus, d'une ligne chacun,
    qui commencent chacun par une étiquette en gras, dans cet ordre : `**Cause :**` (ce
    qui provoque un bug, et où), `**Décision :**` (un choix arrêté et sa raison),
    `**Contrainte :**` (une limite extérieure), `**Risque :**` (ce qui peut casser),
    `**Écarté :**` (une piste rejetée et pourquoi), `**Question :**` (une décision à
    prendre, et qui la tranche si ce n'est pas moi), `**Attente :**` (ce qui débloque une
    tâche en `WAITING`).
  - Une étiquette par point, au singulier, pour que chaque point s'ajoute ou se retire
    seul. Sans point, pas de titre.
  - Rien de ce qui se retrouve en une minute ailleurs : ni l'avancement (le statut le
    porte), ni le ticket ou la PR (ses liens), ni l'état de git (branche, commits,
    worktree `hopla-<id>`), ni preuve, ni récit de session, ni date, ni prochaine action.
  - Un nom de fichier ou de fonction seulement s'il situe une cause ou une décision, ou
    évite une longue recherche, jamais pour décrire l'implémentation.
  - Une voix neutre, sans « je » ni « tu ».
  - Une question tranchée devient une décision ou disparaît.

  ```markdown
  Afficher pendant le chargement de la page suivante de regarder-tv-direct un nombre de skeletons cohérent avec les programmes attendus.

  ### Contexte

  - **Cause :** dans `ProgramsPager`, le `setState` qui suit l'`await` sort de la transition.
  - **Contrainte :** les skeletons n'ont aucun fond, le problème ne se voit pas à l'œil.
  ```

## Façon de travailler

- Si tu n'as pas exécuté le code ou les tests, dis-le. Si une partie est bloquée, fais
  le reste et dis ce qui manque et pourquoi.
- Si tu penses que je me trompe, dis-le une fois, puis suis ma décision si je
  maintiens.
- Une solution notée d'avance (`**Décision :**` d'une tâche Hopla, ticket, plan) est un
  point de départ, pas une contrainte : si le code en montre une plus simple, dis-le
  avant d'implémenter, avec ce que chacune coûte.
- Un correctif qui change une signature, élargit un type ou oblige deux morceaux de code
  à rester identiques est un signal : cherche d'abord la solution qui laisse les
  appelants intacts, et ne garde l'autre que si tu peux dire pourquoi.
