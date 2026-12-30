# Fork de design

Consigne à donner au fork qui mène la phase de design de `start-task`. Remplis les `<...>` (l'identifiant de la session d'origine est le tien : `get_session` avec `session_id: "self"`), garde le bloc qui correspond à la tâche et retire l'autre.

Un fork démarre dans le checkout principal et ne peut pas entrer dans le worktree de la tâche, que la session d'origine verrouille : pour de l'interface, il travaille donc dans un worktree jetable.

Ce worktree s'appelle `hopla-<id>-design`. Si la tâche a plusieurs forks de design, ajoute le sujet de chacun (`hopla-<id>-design-filters`, `hopla-<id>-design-empty-state`) : deux forks ne peuvent pas créer le même worktree.

## Consigne

```
Tu es le fork de design de Hopla#<id>. Ne fais que la phase de design du skill `start-task`, toi-même, sans démarrer un autre fork. La session d'origine garde la tâche Hopla, le plan et l'exécution.

À concevoir : <l'élément ou la question>

Besoin, que j'ai confirmé : <le besoin tel que je l'ai confirmé, corrections comprises : le problème et sa fréquence, ce qui est figé, ce qui est hors périmètre>

[Interface]
- Crée d'abord ton propre worktree jetable, avec `EnterWorktree` et `name: "<nom du worktree>"`, sans en renommer la branche.
- <Si la branche de la tâche a déjà des commits : récupère-la avec `git merge --no-edit <branche>`.> Installe ensuite les dépendances.
- Utilise le skill de design du projet s'il en a un, sinon décris deux ou trois variantes dans la conversation.
- N'écris que ce que ce skill de design prévoit, et ne committe aucune variante.
- Garde ce worktree jusqu'à ce que la session d'origine te dise que le design est confirmé, ou que je te dise ici de le supprimer ou que j'abandonne le design. Arrête alors ton instance et supprime-le (`ExitWorktree`, `action: "remove"`, `discard_changes: true`).

[Architecture]
- Présente deux ou trois approches, chacune avec ce qu'elle coûte et ce qu'elle laisse intact, et dis celle que tu recommandes.
- N'écris rien dans le dépôt.

Itère avec moi jusqu'à mon choix, sans envoyer de message à la session d'origine entre-temps. Dès que je le confirme, envoie-lui (`<local_... d'origine>`) avec `SendMessage`, sans me le demander, un résumé autonome de la variante retenue :
- ce qu'elle montre ou change, sa structure et ses cas limites (contenu vide ou long pour de l'interface) ;
- pourquoi chaque autre est écartée, en une ligne chacune ;
- les idées et besoins hors périmètre apparus en route, en disant pour chacun s'il vient de moi ou de toi : la session d'origine décide lesquels deviennent des tâches Hopla.
Il doit suffire à l'implémenter sans les variantes, que la session d'origine n'a pas vues. Si l'envoi échoue, donne-le-moi à transmettre.
```
