---
name: start-task
description: Mène une tâche de bout en bout selon son type, avec des arrêts pour validation (implémentation découpée en étapes avec review finale, exploration d'une question jusqu'à une décision, review des PRs de quelqu'un d'autre, ou rédaction d'un message, d'un ticket ou d'un document). À utiliser quand l'utilisateur veut débuter ou reprendre une tâche (tâche Hopla, ticket, fonctionnalité, correctif, question à explorer, PR à relire, texte à rédiger) qui dépasse une modification ou une réponse ponctuelle.
argument-hint: "<Hopla#id | ticket | PR | description> [contexte libre, \"design d'abord\", \"explore\"]"
---

# Start task

Mène une tâche en deux temps : un cadrage commun à toutes, puis le parcours de son type. Ce skill complète mes instructions globales, qui restent valables (Hopla, Git, validation).

## Arrêts

- Un arrêt (⏸) termine ton tour sur une question, et rien de la suite ne commence avant ma réponse : c'est le seul moment où je relis, donc un arrêt franchi seul est une review perdue.
- À un arrêt, je peux valider, demander une correction, ajouter du contexte, revenir à une phase précédente ou en sauter une.
- Une réponse qui ajoute du contexte sans valider n'est pas un accord : intègre-la, montre ce qu'elle change, puis repose la question.

## Idées et besoins à part

La session réalise une seule tâche. Une idée ou un besoin qui apparaît en route, et dont le résultat visé par la tâche n'a pas besoin, reste hors d'elle. Une amélioration de qualité liée au changement n'est pas à part : elle suit la règle de périmètre de mes instructions globales et se fait dans la tâche (voir [implementation.md](implementation.md)). Pour le reste, l'origine de l'idée détermine si elle devient sa propre tâche Hopla :

- **De ma part :** toujours une tâche.
- **De la tienne** (une idée, un constat d'une review ou de `simplify`, un défaut vu en lisant le code) : vérifie-le, puis donne-lui son niveau avec l'échelle de [importance.md](importance.md).
  - Important : une tâche, s'il vaut une session à lui seul. Sinon, une ligne au bilan.
  - À discuter : pas de tâche, mais une ligne au bilan avec la situation qui le déclenche et ce que coûterait sa correction. Je décide s'il devient une tâche.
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
- Lis les fichiers d'instructions des paquets concernés, puis le code que la tâche touche.
- Ne prends pas la description de la tâche pour acquise, elle a pu être écrite par un agent ou avant d'autres changements : vérifie dans le code actuel chaque cause, contrainte et risque dont la solution dépend, et si le problème existe encore. Corrige ensuite la description là où elle est fausse ou périmée.
- Détermine le type de la tâche (voir Parcours) et lis le fichier de son parcours, lui seul.
- Présente ensuite, dans cet ordre :
  1. **Le problème**, avant toute solution : qui fait quoi, ce qui se passe aujourd'hui, ce que ça coûte et à quelle fréquence. Il se comprend sans avoir lu la tâche ni le code, donc sans nom de fichier ni terme d'implémentation. Pour un travail technique (refactoring, CI, dépendances), c'est ce qui gêne ou menace celui qui développe. Une phrase suffit quand il est évident. Si ni la tâche ni le code ne le disent, demande-le-moi au lieu de l'inventer.
  2. **Est-ce que ça vaut le coup ?** Ton avis en une ou deux phrases, qui compare la gêne et sa fréquence au coût de la solution, en distinguant les parties de la tâche qui n'ont pas la même réponse. Pour une review, saute ce point : la PR existe déjà.
     - Juge pour l'ensemble des utilisateurs du produit, pas d'après mon usage : chacun a sa façon de s'en servir (volume de données, réglages, habitudes), et je n'en suis qu'un. Pars de ce que le produit permet et de ceux à qui il s'adresse.
     - Ne va pas chercher dans mes données si le cas est fréquent. Elles peuvent montrer qu'il existe, jamais qu'il est rare ou inutile.
     - Quand rien ne permet d'estimer la fréquence, dis-le et nomme les usages où le cas se présente, au lieu de la déduire du mien.
  3. **Le cadrage**, en quelques phrases : le type retenu, le résultat visé, ce qui reste hors périmètre, les hypothèses prises, ce que la description avait de faux, de périmé ou que tu n'as pas pu vérifier, et les questions que ni la tâche ni le code ne tranchent.
- ⏸ avant tout design et tout plan si le problème, ou une partie, ne vaut pas le coup : dis ce que tu abandonnerais et ce que tu garderais.
  - Pour toute la tâche, propose dans la même question de noter la raison en `**Écarté :**`, de passer la tâche en `CANCELED` et de supprimer son worktree et sa branche : le cadrage l'a déjà mise en cours, et elle le resterait sinon. Fais les trois une fois que j'ai accepté.
  - Pour une partie, retire-la du titre et de la description une fois que j'ai accepté, et note sa raison en `**Écarté :**`.
  - Un abandon décidé plus tard se traite de la même façon, en disant d'abord quels commits et quelles modifications seraient perdus.
- Sinon, ⏸ seulement s'il reste une question, une hypothèse risquée ou un design à proposer. Sans rien de tout cela, enchaîne avec le parcours dans le même message : son premier arrêt me laisse corriger le cadrage.

## Parcours

| Type | Reconnu à | Parcours |
| --- | --- | --- |
| Implémentation | un résultat qui change un dépôt, le cas par défaut | [implementation.md](implementation.md) |
| Exploration | une question à trancher (« Explorer », « Comparer », « Comprendre ») ou ma demande | [exploration.md](exploration.md) |
| Review | une ou plusieurs PRs de quelqu'un d'autre à relire | [review.md](review.md) |
| Rédaction | un message, un ticket ou un document à produire hors d'un dépôt | [writing.md](writing.md) |

- Ma demande prime sur le titre de la tâche : « explore » fait d'une tâche d'implémentation une exploration.
- Si le type reste ambigu, pose la question à l'arrêt du cadrage.
- Après un résumé de la conversation (compaction), relis le fichier du parcours avant de continuer : Claude Code ne rattache que ce fichier-ci. Pour une implémentation dont le plan est validé, redonne aussi les étapes qui restent, avec leurs arrêts et leurs contrats, puis continue sans nouvel arrêt. Si le résumé n'a pas gardé le plan en entier, refais-le comme à la reprise d'une tâche, avec son arrêt.
