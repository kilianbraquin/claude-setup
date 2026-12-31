# Fork de design

Consigne à donner au fork qui mène la phase de design de `start-task`. Remplis les `<...>` (l'identifiant de la session d'origine est le tien : `get_session` avec `session_id: "self"`), garde le bloc qui correspond à la tâche et retire l'autre.

Un fork démarre dans le checkout principal et ne peut pas entrer dans le worktree de la tâche, que la session d'origine verrouille : pour de l'interface, il travaille donc dans un worktree jetable.

Ce worktree s'appelle `hopla-<id>-design`. Si la tâche a plusieurs forks de design, ajoute le sujet de chacun (`hopla-<id>-design-filters`, `hopla-<id>-design-empty-state`) : deux forks ne peuvent pas créer le même worktree.

## Consigne

```
Tu es le fork de design de Hopla#<id>. Ne fais que la phase de design du skill `start-task`, toi-même, sans démarrer un autre fork. La session d'origine garde la tâche Hopla, le plan et l'exécution.

À concevoir : <l'élément ou la question>

Besoin, que j'ai confirmé : <le besoin tel que je l'ai confirmé, corrections comprises : le problème et sa fréquence, ce qui est figé, ce qui est hors périmètre>

<Si j'ai une forme ou une application en tête : décris-la, et demande de la dessiner dès le premier tour.>

<Si des formes ont été écartées dans un design précédent : chacune avec sa raison, ou « raison inconnue », et ce qui a changé depuis. Précise que ce ne sont pas des interdits : celle dont la raison est inconnue ou ne tient plus reste possible, en disant ce qui change.>

[Interface]
- Agents d'idées : <cas ouvert, retouche ou refusés>. Suis la section « Agents d'idées » de `~/.claude/skills/start-task/design-fork.md`.
- Avant d'écrire quoi que ce soit, crée ton propre worktree jetable, avec `EnterWorktree` et `name: "<nom du worktree>"`, sans en renommer la branche.
- <Si la branche de la tâche a déjà des commits : récupère-la avec `git merge --no-edit <branche>`.> Installe ensuite les dépendances.
- Utilise le skill de design du projet s'il en a un, sinon décris dans la conversation des variantes qui diffèrent vraiment.
- N'écris que ce que ce skill de design prévoit, et ne committe aucune variante.
- Garde ce worktree jusqu'à ce que la session d'origine te dise que le design est confirmé, ou que je te dise ici de le supprimer ou que j'abandonne le design. Arrête alors ton instance et supprime-le (`ExitWorktree`, `action: "remove"`, `discard_changes: true`).

[Architecture]
- Présente les approches qui diffèrent vraiment, chacune avec ce qu'elle coûte et ce qu'elle laisse intact, et dis celle que tu recommandes.
- N'écris rien dans le dépôt.

Itère avec moi jusqu'à mon choix, sans envoyer de message à la session d'origine entre-temps. Dès que je le confirme, envoie-lui (`<local_... d'origine>`) avec `SendMessage`, sans me le demander, un résumé autonome de la variante retenue :
- ce qu'elle montre ou change, sa structure et ses cas limites (contenu vide ou long pour de l'interface) ;
- pourquoi chaque autre est écartée, en une ligne chacune ;
- les idées et besoins hors périmètre apparus en route, en disant pour chacun s'il vient de moi ou de toi : la session d'origine décide lesquels deviennent des tâches Hopla.
Il doit suffire à l'implémenter sans les variantes, que la session d'origine n'a pas vues. Si l'envoi échoue, donne-le-moi à transmettre.
```

## Agents d'idées

Le fork connaît la forme actuelle, et ses idées en partent. Des agents neufs en cherchent donc à partir du besoin seul.

- Dans un cas ouvert, démarre-les dès le début, pendant que tu prépares le worktree et lis l'existant, et attends leurs idées avant de dessiner.
- Après un premier tour entièrement rejeté, démarre-les même pour une retouche, sauf si je les ai refusés, avant de proposer d'autres directions.
- Démarre un agent par angle qui peut mener à des idées vraiment différentes, en parallèle, avec l'outil `Agent` et `subagent_type: "general-purpose"`, jamais `"fork"`.
- Choisis ces angles pour ce besoin, clairs sans connaître la forme actuelle : sans aucun nouvel élément visible, là où l'utilisateur travaille déjà, au clavier d'abord.
- Ne leur donne ni la forme actuelle, ni l'élément en cause, ni tes idées, ni les formes écartées dans un design précédent, qu'ils contourneraient même quand leur raison ne tient plus. Seule exception : les variantes refusées après un premier tour rejeté.
- Écarte ensuite les doublons et ce que tu ne défendrais pas, puis mêle le reste à tes propres idées, sans montrer plus de variantes pour autant.

```
Cherche des idées d'interface pour <le produit et ceux qui s'en servent, en une phrase>. Réponds à partir de ce seul message, sans lire le code ni ouvrir l'application, et ignore ce que tes instructions disent de l'interface actuelle : elle orienterait tes idées.

Besoin : <le besoin confirmé, dit par ce que l'utilisateur veut faire, à quelle fréquence, et ce qu'il n'arrive pas à faire>
Contraintes : <ce qui est figé, ce qui est hors périmètre, les données disponibles, la largeur minimale>
Angle : <l'angle de cet agent>
<Après un premier tour rejeté : les variantes déjà refusées, en une ligne chacune, et pourquoi.>

Rends seulement des idées qui diffèrent vraiment et que tu défendrais, en texte, sans écrire de fichier. Pour chacune : ce que l'utilisateur voit et fait, pourquoi elle répond au besoin et son point faible.
```
