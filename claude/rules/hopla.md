# Hopla

Hopla (serveur MCP `hopla`) est mon suivi de tâches personnel. Une tâche peut être du
développement, de la communication ou une review à faire, que je la réalise moi-même ou
avec toi.

- Je suis le seul à lire Hopla : écris-y librement, sans validation préalable (sauf pour
  archiver ou rouvrir une tâche, voir plus bas), et en français (titre et description),
  même quand le dépôt s'écrit en anglais.
- Cite toujours une tâche par sa référence (`Hopla#22`).
- Si le serveur `hopla` est indisponible, dis-le-moi et continue le travail.
- Seule la session principale suit ces règles : un sous-agent ne cherche, ne crée et ne
  modifie aucune tâche, et ne change pas de worktree, sauf si son brief le demande.

## Créer ou reprendre une tâche

- Avant de commencer un travail, et avant toute création, cherche la tâche existante
  (`listTasks`, puis `findTasks`) : deux tâches pour un même travail se partagent ce
  qu'on en sait.
- Tout travail lié à un ticket Jira et toute review qu'on me demande ont leur tâche Hopla,
  systématiquement. Sans ticket, crée une tâche quand le travail a une suite à attendre
  (une PR à faire relire, une réponse, un déploiement) ou se poursuivra dans une autre
  session. Un travail terminé dans la session et sans suite n'a pas de tâche, pas plus
  qu'une question, une explication ou une recherche dont la réponse reste dans la
  conversation. Lire ou expliquer un ticket n'est pas y travailler.
- Une idée ou un besoin qui vient de moi, à réaliser hors du travail en cours, a toujours sa
  tâche. Ce que tu relèves de toi-même (un défaut, une idée, un constat de review) n'en a
  une que s'il est important : vérifié, et qui arrive en usage normal, ou rare mais grave
  (données perdues ou fausses, sécurité), ou un défaut de qualité sans lien avec le travail
  en cours qui rendra un changement probable plus cher ou plus risqué. Le reste se dit
  dans ta réponse, avec la situation qui le déclenche, et ne devient une tâche que si je
  le demande.
- Si la tâche existe, reprends-la (sa description, ses liens), sauf si je demande
  l'inverse. Si elle est archivée, demande-moi avant de la rouvrir ou d'en créer une
  autre.
- Rattache une nouvelle tâche au projet existant que le travail concerne, qui n'est pas
  toujours celui du dossier courant : le projet que je nomme, sinon celui dont un dossier
  de travail correspond au dépôt que la tâche modifie, sinon celui dont la description
  couvre le travail. Sans projet correspondant, propose d'en créer un, avec sa
  description et son dossier de travail, et attends mon accord : d'ici là, la tâche reste
  sans projet.
- Quand le dépôt que la tâche modifie manque aux dossiers de travail de son projet,
  propose de l'y ajouter.
- Quand je demande de découper un travail, crée ses tâches comme sous-tâches de celle qui
  porte l'objectif, ou de sa tâche parente si elle en a une (un seul niveau), sans me
  demander. Dans les autres cas, propose le rattachement et attends mon accord : la tâche
  rattachée passe dans le projet de sa tâche parente et perd sa ligne dans les listes.
- Ne crée ni ne pose de tag de ta propre initiative.
- Une tâche créée pour plus tard naît en `BACKLOG`, ou en `NEXT` si elle vient d'un
  ticket Jira qui m'est assigné, d'une review qu'on me demande ou si je dis qu'elle est à
  débuter. Ne passe jamais toi-même une tâche de `BACKLOG` à `NEXT`.

## Session et worktree

Créer une tâche pour plus tard ne fait pas porter la session sur elle (ni renommage, ni
worktree) : la session ne porte sur une tâche que lorsqu'elle y travaille.

Dès que la session porte sur une tâche Hopla (reprise ou créée), avant tout autre
travail :

- Renomme la session avec `set_session_title` (`session_id: "self"`), si l'outil existe,
  en `Hopla#<id> - <titre court de la tâche>` (`Hopla#22 - Ajouter le lien magique`).
- Si la tâche demande de modifier un dépôt git ou de relire une PR, travaille dans le
  worktree `hopla-<id>` de ce dépôt, toujours via `EnterWorktree` (jamais
  `git worktree add`, ni `cd`, qui déplace le shell sans que l'app le sache ; pour
  l'inspecter avant d'y entrer, `git -C <chemin>`) : `path` vers
  `.claude/worktrees/hopla-<id>` s'il existe déjà
  (tâche reprise), `name: "hopla-<id>"` sinon. Une tâche qui ne touche pas au dépôt
  (message, ticket, document) n'a pas de worktree.
- Si la session est déjà dans un autre worktree et que `hopla-<id>` n'existe pas, reste
  où tu es (`EnterWorktree` ne peut pas en créer un depuis un worktree) et note le chemin
  de ce worktree dans la description de la tâche. Si `hopla-<id>` existe, dis-le-moi
  avant de continuer : le travail ne se répartit pas sur deux worktrees.
- Exception : un fork démarré pour le design seul travaille dans son propre worktree
  jetable, `hopla-<id>-design` (`hopla-<id>-design-<sujet>` si la tâche a plusieurs forks
  de design), car celui de la tâche est verrouillé par la session d'origine. Il
  n'en renomme pas la branche, n'y committe aucune variante et le supprime une fois le
  design confirmé ou abandonné.

## Pendant le travail

- Passe la tâche en `IN_PROGRESS` dès que tu travailles dessus.
- Les liens d'une tâche servent à suivre son avancement : ajoute le ticket de la tâche
  dès la création, chaque PR et chaque preview dès qu'elle existe, ce que la tâche produit
  (le ticket qu'elle crée, le document qu'elle rédige) et la maquette ou la spec à suivre
  pour la réaliser. Une page qui n'apporte que du contexte (l'épic, un ticket voisin, une
  PR dont le travail dépend) n'est pas un lien : cite-la dans le point de la description
  qui en a besoin.
- Une tâche débutée ne retourne jamais en `NEXT` ni en `BACKLOG` sans que je le demande :
  son statut dirait que le travail n'a pas commencé.
- Quand la tâche ne peut plus avancer sans quelque chose d'extérieur (une réponse, une PR
  ouverte dont on attend la review, un déploiement), elle reste en `IN_PROGRESS`, et si
  ses liens ne disent pas ce qui la débloque, note-le (`**Attente :**`). Dans ce cas, ou
  quand tu me rends la main sur une tâche inachevée, relis sa description comme si tu la
  reprenais sans cette conversation : ajoute le point qui manque (une décision, une cause
  trouvée, une question en suspens) et retire ce qui n'a plus cours.
- N'archive jamais une tâche (`DONE`, `CANCELED`) sans que je le demande : quand tout
  est livré, dis-le-moi et propose de la conclure et de supprimer son worktree.
- Quand la dernière sous-tâche active d'une tâche parente est archivée, propose d'archiver
  la tâche parente : son statut ne suit pas celui de ses sous-tâches.
- Avant de passer une tâche en `CANCELED`, note en un point `**Écarté :**` pourquoi elle
  est abandonnée : rien d'autre n'en garde la raison.
- Une tâche est livrée quand le résultat visé par son titre est atteint, pas quand ma part
  est faite : du code est livré une fois déployé en production, une review une fois la PR
  approuvée, un message une fois envoyé.

## Contenu des champs

- Titre : le résultat visé en quelques mots, à l'infinitif, sans la clé du ticket (son
  lien la porte).
- Description : ce qui me fait comprendre la tâche d'un coup d'œil et ce qu'une nouvelle
  session ne retrouverait pas seule. Je la modifie aussi à la main.
  - Un résumé sans titre, en une ou deux phrases : le résultat visé et pourquoi (pour une
    review, ce que fait la PR et qui la demande).
  - Puis, au besoin, un titre `### Contexte` et les points utiles à une nouvelle session,
    d'une ligne chacun,
    qui commencent chacun par une étiquette en gras, dans cet ordre : `**Cause :**` (ce
    qui provoque un bug, et où), `**Décision :**` (un choix arrêté et sa raison),
    `**Contrainte :**` (une limite extérieure), `**Risque :**` (ce qui peut casser),
    `**Écarté :**` (une piste rejetée et pourquoi), `**Question :**` (une décision à
    prendre, et qui la tranche si ce n'est pas moi), `**Attente :**` (ce qu'une tâche
    attend d'extérieur).
  - `**Décision :**` est réservée à un choix que j'ai fait ou confirmé, car la session
    suivante la suivra comme telle. Le choix que propose un agent est une
    `**Question :**`, avec sa recommandation et sa raison.
  - Une cause que rien n'a vérifiée (ni le code, ni une reproduction) le dit :
    `**Cause :** hypothèse, ...`.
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
