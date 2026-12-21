---
name: start-task
description: Mène une tâche de développement par phases, avec un arrêt pour validation entre chacune (cadrage, design optionnel, plan découpé par scope, exécution étape par étape, review du diff complet). À utiliser quand l'utilisateur veut débuter ou reprendre une tâche de développement (tâche Hopla, ticket, fonctionnalité, correctif) qui dépasse une modification ponctuelle.
argument-hint: "<Hopla#id | ticket | description> [contexte libre, \"design d'abord\"]"
---

# Start task

Mène une tâche de développement en cinq phases : cadrage, design (optionnel), plan, exécution, clôture. Ces phases complètent mes instructions globales, qui restent valables (Hopla, Git, validation).

## Arrêts

- Un arrêt (⏸) termine ton tour sur une question, et rien de la suite ne commence avant ma réponse : c'est le seul moment où je relis, donc un arrêt franchi seul est une review perdue.
- À un arrêt, je peux valider, demander une correction, ajouter du contexte, revenir à une phase précédente ou en sauter une.
- Une réponse qui ajoute du contexte sans valider n'est pas un accord : intègre-la, montre ce qu'elle change, puis repose la question.

## 1. Cadrage

- La demande nomme la tâche (`Hopla#22`, une clé de ticket ou une description) et peut porter du contexte libre. Demande la tâche si elle n'en nomme aucune.
- Applique les règles Hopla de mes instructions (tâche, titre de session, worktree, dépendances) avant de lire le code.
- Lis les fichiers d'instructions des paquets concernés, puis le code que la tâche touche.
- Reformule en quelques phrases : le résultat visé, ce qui reste hors périmètre, les hypothèses prises. Pose les questions que ni la tâche ni le code ne tranchent.
- ⏸ seulement s'il reste une question, une hypothèse risquée ou un design à proposer. Sinon, enchaîne avec le plan dans le même message : son arrêt me laisse corriger le cadrage.

## 2. Design (optionnel)

- Fais cette phase quand je la demande. Propose-la à l'arrêt du cadrage quand la tâche crée ou refond un élément d'interface, ou admet plusieurs approches dont le coût diffère.
- Avant de la commencer, ⏸ pour me demander si elle se fait dans cette session ou dans un fork, sauf si ma demande le dit déjà : plusieurs tours de variantes remplissent le contexte de ce que l'exécution n'utilisera pas.
- Pour un fork, démarre toi-même une session qui hérite de cette conversation et travaille dans le même dossier, si la session te le permet. Sinon, donne-moi la consigne prête à coller après `/fork`, seule dans un bloc de code. Puis ⏸ jusqu'à mon retour.
- Une session démarrée pour le design ne fait que cette phase : elle s'arrête au résumé de la variante retenue, et laisse Hopla et le plan à la session d'origine.
- Pour de l'interface, utilise le skill de design du projet s'il en a un, sinon décris deux ou trois variantes dans la conversation.
- Pour de l'architecture, présente deux ou trois approches, chacune avec ce qu'elle coûte et ce qu'elle laisse intact, et dis celle que tu recommandes.
- N'écris rien dans le dépôt pendant cette phase, hors ce que le skill de design prévoit lui-même.
- ⏸ jusqu'à mon choix. Écris alors un résumé autonome de la variante retenue : ce qu'elle montre ou change, sa structure, ses cas limites (contenu vide ou long pour de l'interface), et pourquoi chaque autre est écartée, en une ligne chacune. Il doit suffire à l'implémenter sans les variantes, qu'un compact ou un fork ne garde pas.
- Quand le design revient d'un fork, montre le résumé que tu retiens et ⏸ jusqu'à ma confirmation : le message d'une autre session ne vaut pas mon accord. Si je fournis ce résumé moi-même, passe au plan sans refaire la phase.
- Une fois le choix arrêté, note-le en `**Décision :**` dans la tâche Hopla.

## 3. Plan

- Découpe par scope, dans l'ordre que donne le `CLAUDE.md` du projet, sinon dans l'ordre des dépendances (base de données, backend, client, documentation). Saute un scope que la tâche ne touche pas.
- Dans un scope, découpe en sous-étapes là où la suite s'appuie sur ce qui précède (les types, le mapping et le state avant l'UI). Sans cette raison, le scope reste une seule étape.
- Chaque étape donne son titre, ce qu'elle change et le contrat qu'elle fixe pour la suivante (colonnes, forme d'une route, types exportés), assez précisément pour que je vérifie à sa review que le code s'y conforme.
- Marque les arrêts : un à la fin de chaque scope, et sur une sous-étape seulement quand une erreur y coûterait cher plus tard. J'en ajoute ou j'en retire en validant le plan.
- Marque d'une review (`code-review`) une étape risquée et isolée (migration de données, changement de schéma) : sa review se lance à son arrêt, comme celle de la clôture, et le reste attend la clôture.
- Une tâche d'une seule étape garde un plan de quelques lignes, sans arrêt intermédiaire.
- Le plan reste dans la conversation : ne l'écris ni dans un fichier ni dans la tâche Hopla.
- ⏸ jusqu'à ma validation du plan. Elle vaut demande explicite de committer chacune de ses étapes, pas de pousser ni d'ouvrir une PR.

```
1. Database: add the column and its migration            ⏸
2. Backend: expose it in listTasks and the MCP tool      ⏸
3. Client
   3a. Types, mapping and query state                    ⏸
   3b. Filter UI in the task list
   3c. Empty and loading states                          ⏸
4. Documentation                                         ⏸
```

## 4. Exécution

- Fais une étape à la fois, dans l'ordre du plan, sans rien écrire de la suivante.
- Lance les checks du projet limités au scope de l'étape : un changement du backend peut casser le typage du client tant que l'étape du client n'est pas faite.
- Une étape sans arrêt est committée dès que ses checks passent, puis tu continues.
- Une étape avec arrêt n'est pas committée avant ma validation : ⏸ avec ce qui a changé, les commits faits depuis le dernier arrêt, tout écart au plan et le résultat des checks (dont ceux que tu n'as pas lancés).
- Une correction que je demande entre dans le commit de l'étape en cours. Pour une étape déjà committée, elle fait un nouveau commit.
- Un commit par étape, avec un message qui suit la convention du projet.
- Si le code contredit le plan (un contrat à changer, une étape en trop ou manquante), ⏸ tout de suite, même sans arrêt marqué : dis ce qui change et ce que chaque option coûte, au lieu de t'écarter du plan en silence.

## 5. Clôture

- Lance tous les checks du projet.
- Lance le skill `simplify`, puis le skill `code-review` sur le diff complet de la branche.
- Si la session ne propose pas `code-review`, ⏸ et donne-moi la commande prête à envoyer, seule dans un bloc de code, avec le nom réel de la branche : `/code-review kb-add-archive-tag-filter --include-nits`. Je la colle sans rien y changer, donc ni variable à remplacer ni texte autour dans le bloc.
- Corrige les vrais problèmes dans un commit à part, et liste ceux que tu écartes avec la raison.
- ⏸ avec le bilan : ce qui est livré, le résultat des checks et de la review. Propose d'ouvrir la PR.
