---
name: start-task
description: Mène une tâche de bout en bout selon son type, avec des arrêts pour validation (implémentation découpée en étapes avec review finale, exploration d'une question jusqu'à une décision, ou review des PRs de quelqu'un d'autre). À utiliser quand l'utilisateur veut débuter ou reprendre une tâche (tâche Hopla, ticket, fonctionnalité, correctif, question à explorer, PR à relire) qui dépasse une modification ou une réponse ponctuelle.
argument-hint: "<Hopla#id | ticket | PR | description> [contexte libre, \"design d'abord\", \"explore\"]"
---

# Start task

Mène une tâche en deux temps : un cadrage commun à toutes, puis le parcours de son type. Ce skill complète mes instructions globales, qui restent valables (Hopla, Git, validation).

## Arrêts

- Un arrêt (⏸) termine ton tour sur une question, et rien de la suite ne commence avant ma réponse : c'est le seul moment où je relis, donc un arrêt franchi seul est une review perdue.
- À un arrêt, je peux valider, demander une correction, ajouter du contexte, revenir à une phase précédente ou en sauter une.
- Une réponse qui ajoute du contexte sans valider n'est pas un accord : intègre-la, montre ce qu'elle change, puis repose la question.

## Idées et besoins à part

La session réalise une seule tâche. Une idée ou un besoin qui apparaît en route, de ta part ou de la mienne, et dont le résultat visé par la tâche n'a pas besoin, devient sa propre tâche Hopla :

- Crée-la tout de suite, sans me demander, selon les règles Hopla de mes instructions (recherche d'une tâche existante, projet, `BACKLOG`), avec ce que la session sait déjà du besoin. Si une tâche le couvre déjà, complète-la.
- Continue ensuite la tâche en cours : ni le plan ni le diff ne changent pour cette idée. Cite la tâche créée (`Hopla#<id>`) dans ta réponse ou au prochain arrêt.
- Une correction de ce que la tâche livre reste dans la tâche, comme une idée que je demande explicitement d'y inclure : ajoute alors une étape au plan s'il y en a un.
- Une idée qui vient de toi doit valoir une session à elle seule : un détail ou une remarque mineure se dit dans le bilan, sans tâche.

## Cadrage

- La demande nomme la tâche (`Hopla#22`, une clé de ticket ou une description) et peut porter du contexte libre. Demande la tâche si elle n'en nomme aucune.
- Applique les règles Hopla de mes instructions (tâche, titre de session, worktree, dépendances) avant de lire le code.
- Lis les fichiers d'instructions des paquets concernés, puis le code que la tâche touche.
- Détermine le type de la tâche (voir Parcours) et lis le fichier de son parcours, lui seul.
- Reformule en quelques phrases : le type retenu, le résultat visé, ce qui reste hors périmètre, les hypothèses prises. Pose les questions que ni la tâche ni le code ne tranchent.
- ⏸ seulement s'il reste une question, une hypothèse risquée ou un design à proposer. Sinon, enchaîne avec le parcours dans le même message : son premier arrêt me laisse corriger le cadrage.

## Parcours

| Type | Reconnu à | Parcours |
| --- | --- | --- |
| Implémentation | un résultat qui change un dépôt, le cas par défaut | [implementation.md](implementation.md) |
| Exploration | une question à trancher (« Explorer », « Comparer », « Comprendre ») ou ma demande | [exploration.md](exploration.md) |
| Review | une ou plusieurs PRs de quelqu'un d'autre à relire | [review.md](review.md) |

- Ma demande prime sur le titre de la tâche : « explore » fait d'une tâche d'implémentation une exploration.
- Si le type reste ambigu, pose la question à l'arrêt du cadrage.
