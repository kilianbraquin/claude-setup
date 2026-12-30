---
name: start-task
description: Point d'entrée de toute tâche, menée de bout en bout selon son état et son type, avec des arrêts pour validation (question à trancher avant tout code, implémentation découpée en étapes avec review finale, review des PRs de quelqu'un d'autre, ou action hors d'un dépôt comme une configuration, une démarche, une relance, un message, un ticket ou un document). À utiliser quand l'utilisateur veut débuter ou reprendre une tâche (tâche Hopla, ticket, fonctionnalité, correctif, question à trancher, PR à relire, démarche à faire, texte à rédiger) qui dépasse une modification ou une réponse ponctuelle.
argument-hint: "<Hopla#id | ticket | PR | description> [contexte libre, \"design d'abord\", \"explore\"]"
---

# Start task

Point d'entrée de toutes mes tâches : un cadrage à la mesure de leur état et de leur type, puis le parcours de ce type. Ce skill complète mes instructions globales, qui restent valables (Hopla, Git, validation).

## Arrêts

- Un arrêt (⏸) termine ton tour sur une question, et rien de la suite ne commence avant ma réponse : c'est le seul moment où je valide, donc un arrêt franchi seul est une validation perdue.
- À un arrêt, je peux valider, demander une correction, ajouter du contexte, revenir à une phase précédente ou en sauter une.
- Une réponse qui ajoute du contexte sans valider n'est pas un accord : intègre-la, montre ce qu'elle change, puis repose la question.
- Une question n'est ni un accord ni une demande de changement, à un arrêt comme ailleurs : réponds sans rien modifier, puis rappelle en une ligne où on en est et ce que tu attends. Si ta réponse révèle un défaut, propose la correction au lieu de la faire. Un nom ajouté par la tâche dont je demande le sens en est un : explique-le et propose un meilleur nom.

## Idées et besoins à part

La session réalise une seule tâche. Une idée ou un besoin qui apparaît en route, et dont le résultat visé par la tâche n'a pas besoin, reste hors d'elle. Une amélioration de qualité que la règle de périmètre de mes instructions globales inclut dans le travail n'est pas à part : elle se fait dans la tâche (voir [implementation.md](implementation.md)). Pour le reste, l'origine de l'idée détermine si elle devient sa propre tâche Hopla :

- **De ma part :** toujours une tâche.
- **De la tienne** (une idée, un constat d'une review ou de `simplify`, un défaut vu en lisant le code) : vérifie-le, puis donne-lui son niveau avec l'échelle de [importance.md](importance.md).
  - Important : une tâche, s'il vaut une session à lui seul. Sinon, une ligne au bilan.
  - À discuter : pas de tâche, mais une ligne au bilan avec la situation qui le déclenche et ce que coûterait sa correction. Je décide s'il devient une tâche. Une amélioration de qualité que tu recommandes y donne aussi son gain et ce que tu suggères : la faire maintenant dans la tâche si elle n'alourdit pas la lecture de la PR, ou créer une tâche Hopla si elle est lourde, risquée ou loin du sujet. Sans réponse de ma part, ne fais ni l'un ni l'autre.
  - Écarté : pas de tâche, la raison au bilan.

Pour une tâche à créer :

- Crée-la tout de suite, sans me demander, selon les règles Hopla de mes instructions (recherche d'une tâche existante, projet, `BACKLOG`), avec ce que la session sait déjà du besoin. Si une tâche le couvre déjà, complète-la.
- Continue ensuite la tâche en cours : ni le plan ni le diff ne changent pour cette idée. Annonce la tâche créée avec le bloc ci-dessous.
- Une correction de ce que la tâche livre reste dans la tâche, comme une idée que je demande explicitement d'y inclure : ajoute alors une étape au plan s'il y en a un.

### Bloc « Tâches créées »

Une tâche citée au milieu d'un message passe inaperçue. Annonce donc toute tâche créée pendant la session, autre que celle que la session réalise, avec ce bloc, toujours sous cette forme :

```
**📌 Tâches créées**
- [Hopla#<id>](http://localhost:2282/tasks/<id>) : <titre de la tâche> (`<statut>`)
```

- Place-le à la fin du message, juste avant la question s'il y en a une. En parler plus haut dans le message ne le remplace pas.
- Le message qui termine le tour où des tâches sont créées liste celles-ci.
- Le bilan de clôture, le message qui suit le merge de la PR et celui qui propose de conclure la tâche listent toutes celles de la session, même déjà annoncées, avec leur statut actuel.
- Sans tâche à lister, pas de bloc.

## Cadrage

- La demande nomme la tâche (`Hopla#22`, une clé de ticket ou une description) et peut porter du contexte libre. Demande la tâche si elle n'en nomme aucune.
- Applique les règles Hopla de mes instructions (tâche, titre de session, worktree, dépendances) avant de lire le code.
- Quand le worktree `hopla-<id>` n'existe pas, cherche avant de le créer si la tâche a déjà une branche, locale ou distante (`git fetch`, puis le lien de sa PR, la clé de son ticket ou les mots de son titre, traduits en anglais, dans `git branch -a`) : une branche neuve ferait passer une tâche commencée pour neuve, et son travail serait refait. Celle d'une de ses sous-tâches ou de ses sœurs, qui partage souvent la clé de son ticket, n'est pas la sienne. Si elle n'en a aucune et que ses sous-tâches couvrent tout son résultat, ne crée pas de worktree : elle est découpée. Si elle en a une, bascule dessus dans le nouveau worktree (`git switch <branche>`) et supprime la branche vide qu'il a créée, au lieu de renommer celle-ci. ⏸ si plusieurs branches peuvent être la sienne, ou si elle est déjà ouverte dans un autre checkout.
- Détermine l'état de la tâche d'après ses traces (branche, modifications non committées, PR, description), car son statut seul ne le dit pas. L'état décide de la suite, et « À trancher » l'emporte sur les autres :
  - **À trancher** (je demande d'explorer, ou la tâche demande de décider, « Explorer », « Comparer », « Comprendre », et le choix n'y est pas encore noté) **:** fais le cadrage complet avec « Question à trancher ».
  - **Découpée** (des sous-tâches qui couvrent tout son résultat, et aucune branche à elle) **:** dis où en est chaque sous-tâche et ce que chacune attend encore, une fois vérifié, puis donne la commande de la prochaine à débuter (`/start-task Hopla#<id>`), seule dans un bloc de code. Si toutes sont archivées, propose de conclure la tâche.
  - **Neuve :** fais le cadrage complet ci-dessous.
  - **Commencée :** dis en quelques lignes où elle en est, ce qui a changé depuis et ce qui reste, puis reprends son parcours à cette phase. Ne reviens sur le problème et sa valeur que si un changement les remet en cause.
  - **PR de la tâche ouverte :** va droit au suivi de la PR ([implementation.md](implementation.md)), ou à la suite de la review ([review.md](review.md)) si c'est celle de quelqu'un d'autre que tu as déjà relue et que sa branche `kb-review-<numéro>` existe encore. Sans cette branche, la review repart de sa préparation, même si des commentaires sont déjà postés sur la PR : la première a été remise à zéro.
- Détermine ensuite le type de la tâche (voir Parcours) et lis le fichier de ce parcours, lui seul. Pour une tâche à trancher, attends que la réponse soit connue.

### Cadrage complet

- Lis ce que la tâche touche : les fichiers d'instructions des paquets concernés puis le code, ou les pages et les fils liés quand elle ne touche aucun dépôt.
- Ne prends pas la description de la tâche pour acquise, elle a pu être écrite par un agent ou avant d'autres changements : vérifie dans l'état actuel (le code, le plus souvent) chaque cause, contrainte, risque et attente dont la solution dépend, et si le problème existe encore. Corrige ensuite la description là où elle est fausse ou périmée.
- Présente ensuite, dans cet ordre :
  1. **Le problème**, avant toute solution : qui fait quoi, ce qui se passe aujourd'hui, ce que ça coûte et à quelle fréquence. Il se comprend sans avoir lu la tâche ni le code, donc sans nom de fichier ni terme d'implémentation. Pour un travail technique (refactoring, CI, dépendances), c'est ce qui gêne ou menace celui qui développe. Une phrase suffit quand il est évident, comme pour la plupart des actions. Si ni la tâche ni le code ne le disent, demande-le-moi au lieu de l'inventer.
  2. **Est-ce que ça vaut le coup ?** Ton avis en une ou deux phrases, qui compare la gêne et sa fréquence au coût de la solution, en distinguant les parties de la tâche qui n'ont pas la même réponse. Saute ce point pour une review (la PR existe déjà) et pour une action (la question coûte souvent plus que l'action), sauf si elle te semble inutile.
     - Pars de ce que le produit permet et de ceux à qui il s'adresse : mes données peuvent montrer qu'un cas existe, jamais qu'il est rare ou inutile.
     - Quand rien ne permet d'estimer la fréquence, dis-le et nomme les usages où le cas se présente, au lieu de la déduire du mien.
  3. **Le cadrage**, en quelques phrases : le type retenu, le résultat visé, ce qui reste hors périmètre, les hypothèses prises, ce que la description avait de faux, de périmé ou que tu n'as pas pu vérifier, et les questions que ni la tâche ni le code ne tranchent.
- ⏸ avant tout design et tout plan si le problème, ou une partie, ne vaut pas le coup : dis ce que tu abandonnerais et ce que tu garderais.
  - Pour toute la tâche, propose dans la même question de noter la raison en `**Écarté :**`, de passer la tâche en `CANCELED` et de supprimer son worktree et sa branche : le cadrage l'a déjà mise en cours, et elle le resterait sinon. Fais les trois une fois que j'ai accepté.
  - Pour une partie, retire-la du titre et de la description une fois que j'ai accepté, et note sa raison en `**Écarté :**`.
  - Un abandon décidé plus tard, ou celui d'une tâche qui a déjà des commits, des modifications autres que des essais ou une PR, suit les parties 2 et 4 à 6 de [reset-task](../reset-task/SKILL.md), que tu lis à ce moment-là : l'inventaire, l'arrêt avec la liste, la suppression et le bilan. Garde cependant la description et les liens de la tâche, note la raison en `**Écarté :**` et passe-la en `CANCELED`, sans archiver la session ni donner la commande de reprise. Si une autre session bloque la suppression, dis-moi laquelle au lieu de proposer `/reset-task`.
- Sinon, ⏸ seulement s'il reste une question, une hypothèse risquée ou un design, que tu proposes ou que j'ai demandé. Sans rien de tout cela, enchaîne avec le parcours dans le même message : son premier arrêt me laisse corriger le cadrage.

### Question à trancher

Le cadrage d'une tâche à trancher répond à la question avant tout plan :

- Une question sur le rendu d'une interface se tranche par la phase de design d'[implementation.md](implementation.md) : propose-la au lieu de répondre.
- Formule la question et ce qui suffira pour y répondre, puis arrête la recherche dès que la réponse est claire.
- Si le worktree contient des modifications qui ne sont pas clairement des essais, ⏸ avant d'y écrire ou d'y supprimer quoi que ce soit, en proposant de les committer : supprimer les essais les emporterait.
- Si lire ne suffit pas, fais des essais, en repartant de ceux que le worktree contient déjà, sans rien committer, et dans le worktree de la tâche s'ils écrivent dans un dépôt.
- ⏸ toujours, avec à la place de l'avis du point 2 : ta recommandation et sa raison, les autres options qui tiennent avec ce que chacune coûte (dont ne rien faire si c'en est une), ce que tu as vérifié et ce que tu supposes.
- Une fois que j'ai tranché, note le choix en `**Décision :**` et supprime les essais, jamais le travail déjà commencé de la tâche. S'il y a quelque chose à réaliser, adapte le titre de la tâche, prépare son worktree si elle en demande un, puis suis son parcours sans refaire le cadrage. Si le choix est d'abandonner l'idée, suis l'abandon de toute la tâche décrit au cadrage complet. Sinon, propose de conclure la tâche.

## Parcours

| Type | Reconnu à | Parcours |
| --- | --- | --- |
| Implémentation | un résultat qui change un dépôt | [implementation.md](implementation.md) |
| Review | une ou plusieurs PRs de quelqu'un d'autre à relire | [review.md](review.md) |
| Action | un résultat hors d'un dépôt : une configuration, une démarche, une relance, un message, un ticket ou un document | [action.md](action.md) |

- Si aucun type ne correspond clairement, pose la question à l'arrêt du cadrage au lieu d'en choisir un par défaut.
- Si un skill disponible couvre une partie du travail, utilise-le pour cette partie. `start-task` garde la tâche Hopla, le cadrage, les arrêts et la conclusion : un skill appelé peut ajouter un arrêt, jamais en faire sauter un.
- Après un résumé de la conversation (compaction), relis le fichier du parcours avant de continuer, et [closing.md](closing.md) si la clôture a commencé : Claude Code ne rattache que ce fichier-ci. Pour une implémentation dont le plan est validé, redonne aussi les étapes qui restent, avec leurs arrêts et leurs contrats, puis continue sans nouvel arrêt. Si le résumé n'a pas gardé le plan en entier, refais-le comme à la reprise d'une tâche, avec son arrêt. Un plan que je n'ai pas encore validé attend toujours mon accord.
