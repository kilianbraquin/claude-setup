---
name: reset-task
description: Annule tout ce qu'une tâche Hopla commencée a produit (worktree, branches, PR, décisions notées dans la tâche) et la remet à débuter, pour la reprendre de zéro.
argument-hint: "[Hopla#id | ticket | titre] [contexte libre, \"en priorité\", \"sans archiver\", décision à garder]"
disable-model-invocation: true
---

# Reset task

Remet une tâche commencée dans l'état où une nouvelle session la débutera sans rien suivre de la première tentative. Ce skill complète mes instructions globales, qui restent valables (Hopla, Git, validation). Le lancer vaut demande de remettre la tâche en `BACKLOG` ou en `NEXT`, pas accord pour supprimer : cet accord se donne à l'arrêt.

Un arrêt (⏸) termine ton tour sur une question, et rien de la suite ne commence avant ma réponse. Une question de ma part n'est pas un accord.

## 1. Trouver la tâche

- Prends celle que je nomme, sinon celle sur laquelle porte la session, sinon celle du worktree courant (`hopla-<id>`). Demande-la-moi si rien ne la désigne ou si plusieurs correspondent.
- Si elle est archivée, dis-le à l'arrêt avant suppression : mon accord vaut alors pour la rouvrir.

## 2. Inventorier, sans rien modifier

Seul ce que la tâche a créé se supprime. Une PR, une branche distante ou un commentaire posté qui vient de quelqu'un d'autre, ou d'une review de sa PR, ne se touche jamais : pour une review, seuls les worktrees et les branches locales se suppriment.

Commence, dans chaque dépôt que la tâche modifie et après un `git fetch --prune`, par ce qui peut tout arrêter :

- **Autres sessions** sur la tâche (`list_sessions` avec `limit: 100`, titre `Hopla#<id>` ou dossier dans un de ses worktrees) et verrou de chaque worktree (`git worktree list --porcelain`), qui donne le processus de la session qui l'occupe.
- **PR :** son état, son auteur, et les PRs ouvertes qui ciblent la branche de la tâche (`gh pr list --base <branche>`), que la suppression de cette branche fermerait.
- **Branches :** toutes celles créées pour la tâche, avec leur version distante, leurs commits absents de la branche cible et les auteurs de ces commits. Ce sont celles de ses worktrees, leurs sauvegardes `<branche>-before-split` et, pour une review, la copie locale de la branche de chaque PR et `kb-review-<numéro>`.

⏸ sans proposer de suppression dans ces cas :

- une autre session travaille sur la tâche ou occupe un de ses worktrees (le processus du verrou tourne, `ps -p <pid>`). Une session ouverte mais inactive qui l'occupe compte. Propose-moi de lancer `/reset-task` dans cette session plutôt que de l'archiver : l'archivage supprime le worktree avec ses fichiers ignorés par git ;
- un worktree ou une branche de la tâche sert aussi à une autre tâche (`hopla-<autre id>`, cité par la description) : dis quels commits semblent appartenir à chacune ;
- une PR créée par la tâche est mergée : l'annuler demande un revert, qui est un autre travail ;
- quelqu'un d'autre a des commits sur une branche distante à supprimer, ou une autre PR la cible.

Relève ensuite le reste :

- **Worktrees :** `hopla-<id>`, celui que cite la description, et ceux de design (`hopla-<id>-design*`). Pour chacun, ses modifications non committées, ses fichiers ignorés qui ne se régénèrent pas (`.env`, base locale) et une fusion ou un rebase en cours.
- **Instance de développement** lancée depuis un de ces worktrees.
- **Tâche Hopla :** sa description, ses liens, ses sous-tâches, et les tâches créées en route si la session les connaît.

## 3. Préparer la tâche remise à zéro

- **Description :** pars de la version d'avant le travail si la session l'a lue, sinon de l'actuelle, au format de mes règles Hopla.
  - Garde le besoin, tout point qui précède le travail ou que je demande de garder et, parmi ceux nés du travail, les `**Contrainte :**` et les `**Cause :**`. Une cause que la session n'a pas vérifiée dans la branche cible devient une hypothèse, sans enquête : la reprise la vérifiera.
  - Retire tout le reste, chemin d'un worktree compris, et signale à l'arrêt un point retiré dont tu ne connais pas l'origine.
- **Titre :** reprends celui d'avant si le travail l'a changé.
- **Liens :** retire ceux des PRs de la tâche et des previews. Garde les autres, dont la PR à relire d'une review.
- **Statut :** celui que je demande (« en priorité » veut dire `NEXT`), sinon celui que mes règles Hopla donnent à une tâche créée pour plus tard.

## 4. Arrêt avant suppression

⏸ avec, dans cet ordre :

1. la référence et le titre de la tâche ;
2. **ce qui est supprimé :** chaque worktree, chaque branche (locale et distante) avec ses commits et le hash du dernier, les modifications non committées, la PR à fermer, l'instance à arrêter ;
3. **ce qui est perdu sans retour :** les fichiers ignorés relevés à l'inventaire ;
4. **ce qui reste :** les tâches créées en route, les sous-tâches, les autres sessions, et ce que la tâche a changé hors du dépôt (réglage, message, ticket, document), que le skill n'annule pas ;
5. la nouvelle description en entier, avec les points retirés, les liens retirés et le statut ;
6. l'archivage de cette session à la fin, avec les sessions qu'elle a démarrées et qu'il archive aussi (`list_sessions` avec `linked: true` : celles qui partagent son worktree ou qui sont terminées), si elle a travaillé sur la tâche et que je n'ai pas demandé de la garder ;
7. la commande pour reprendre plus tard, seule dans un bloc de code : `/start-task Hopla#<id>`. Elle est donnée dès ici, car l'archivage peut fermer la conversation avant que je lise le bilan.

Sans rien à supprimer, dis-le à la place des points 2 et 3.

Mon accord couvre cette liste, elle seule. Si l'état a changé quand tu supprimes (un nouveau commit, une modification apparue), ⏸ de nouveau.

## 5. Supprimer

Suis cet ordre et ⏸ au premier échec, en disant ce qui est déjà fait. La tâche Hopla vient en dernier : tant que le nettoyage n'est pas complet, elle reste en cours.

1. Arrête l'instance de développement, par son identifiant de tâche ou de processus.
2. Rends le travail récupérable. Committe dans chaque worktree ce qui ne l'est pas (`git add -A && git commit --no-verify -m "Save work before reset"`), sans le pousser ni annuler une fusion ou un rebase en cours, ce qui perdrait les conflits déjà résolus. Note ensuite le hash du dernier commit de chaque branche, distante comprise si elle diffère, et celui du `HEAD` de chaque worktree qui n'est sur aucune branche (rebase en cours).
3. Ferme la PR sans commentaire (`gh pr close <URL>`), puis supprime la branche distante (`git -C <checkout principal> push origin --delete <branche>`).
4. Supprime les worktrees :
   - celui que cette session a créé, avec `ExitWorktree` (`action: "remove"`, `discard_changes: true`) ;
   - un autre, avec `git -C <checkout principal> worktree remove --force <chemin>`, après `ExitWorktree` (`action: "keep"`) si la session s'y trouve. Un verrou laissé par cette session ou par un processus terminé se retire avant (`worktree unlock`), jamais celui d'une autre session ouverte.
5. Supprime les branches locales qui restent (`git -C <checkout principal> branch -D <branche>`).
6. Mets à jour la tâche Hopla : description, titre, liens, puis statut.

## 6. Vérifier et conclure

- Relis l'état réel (`git worktree list`, `git branch -a`, la PR, la tâche) et compare-le à la liste validée.
- Termine par un bilan court : ce qui est supprimé, ce qui reste, et pour chaque hash noté la commande qui le récupère (`git branch <branche> <hash>`), en précisant que git finit par effacer ces commits. Redonne la commande `/start-task Hopla#<id>`, à lancer dans une nouvelle session : celle-ci garde la première tentative en mémoire.
- Si l'archivage est validé et que tout a réussi, archive ensuite cette session (`archive_session`, `session_id: "self"`) : c'est la dernière action, car elle met fin à la conversation. Si l'app la refuse ou si l'outil manque, dis-le et laisse-moi l'archiver.
