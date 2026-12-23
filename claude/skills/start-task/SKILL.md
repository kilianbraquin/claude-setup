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
- À l'arrêt d'une étape, ma demande de la committer (dont le bouton de l'app, « Commit the working tree changes with a sensible message ») vaut validation : committe, puis enchaîne dans le même tour avec l'étape suivante, ou avec la clôture après la dernière, sans me demander si tu continues.
- Une réponse qui ajoute du contexte sans valider n'est pas un accord : intègre-la, montre ce qu'elle change, puis repose la question.

## Idées et besoins à part

La session réalise une seule tâche. Une idée ou un besoin qui apparaît en route, de ta part ou de la mienne, et dont le résultat visé par la tâche n'a pas besoin, devient sa propre tâche Hopla :

- Crée-la tout de suite, sans me demander, selon les règles Hopla de mes instructions (recherche d'une tâche existante, projet, `BACKLOG`), avec ce que la session sait déjà du besoin. Si une tâche le couvre déjà, complète-la.
- Continue ensuite la tâche en cours : ni le plan ni le diff ne changent pour cette idée. Cite la tâche créée (`Hopla#<id>`) dans ta réponse ou au prochain arrêt.
- Une correction de ce que la tâche livre reste dans la tâche, comme une idée que je demande explicitement d'y inclure : ajoute alors une étape au plan.
- Une idée qui vient de toi doit valoir une session à elle seule : un détail ou une remarque mineure se dit dans le bilan, sans tâche.

## 1. Cadrage

- La demande nomme la tâche (`Hopla#22`, une clé de ticket ou une description) et peut porter du contexte libre. Demande la tâche si elle n'en nomme aucune.
- Applique les règles Hopla de mes instructions (tâche, titre de session, worktree, dépendances) avant de lire le code.
- Lis les fichiers d'instructions des paquets concernés, puis le code que la tâche touche.
- Pour une tâche déjà commencée, lis aussi les commits de sa branche (`git log origin/main..HEAD`, ou l'autre branche dont elle part), ses modifications non committées et les `**Décision :**` de la tâche Hopla. Dis ensuite à quelle phase tu reprends et ce qui reste :
  - des modifications non committées sont une étape qui attend ma validation, pas une étape validée ;
  - le plan n'est écrit nulle part : refais-le pour les seules étapes qui restent, avec son arrêt.
- Reformule en quelques phrases : le résultat visé, ce qui reste hors périmètre, les hypothèses prises. Pose les questions que ni la tâche ni le code ne tranchent.
- ⏸ seulement s'il reste une question, une hypothèse risquée ou un design à proposer. Sinon, enchaîne avec le plan dans le même message : son arrêt me laisse corriger le cadrage.

## 2. Design (optionnel)

- Fais cette phase quand je la demande. Propose-la à l'arrêt du cadrage quand la tâche crée ou refond un élément d'interface, ou admet plusieurs approches dont le coût diffère.
- Elle se fait toujours dans un fork, pour de l'interface comme pour de l'architecture, sans me demander où : plusieurs tours de variantes remplissent le contexte de ce que l'exécution n'utilisera pas.
- Démarre toi-même ce fork, une session qui hérite de cette conversation, si la session te le permet, avec la consigne de [design-fork.md](design-fork.md), que tu lis à ce moment-là. Sinon, donne-moi cette consigne prête à coller après `/fork`, seule dans un bloc de code. Puis ⏸ jusqu'à mon retour.
- Une modification non committée de la tâche ne suit pas dans le fork : dis-le-moi avant de le démarrer s'il y en a une.
- Si tu es le fork, suis ta consigne et ne fais que cette phase.
- Quand le design revient du fork, ou que je te donne son résumé moi-même, montre le résumé que tu retiens puis le plan dans le même message, sans arrêt entre les deux : ma validation du plan confirme aussi le design. Le message d'une autre session ne vaut pas mon accord, donc rien ne s'exécute avant elle.
- Si le résumé laisse un choix ouvert dont le plan dépend, ⏸ sur ce choix avant d'écrire le plan.
- Une fois le plan validé, note le design retenu en `**Décision :**` dans la tâche Hopla, et dis au fork de supprimer son worktree (`SendMessage`), ou rappelle-le-moi si tu ne peux pas le joindre.

## 3. Plan

- Découpe par scope, dans l'ordre que donne le `CLAUDE.md` du projet, sinon dans l'ordre des dépendances (base de données, backend, client). Saute un scope que la tâche ne touche pas.
- Une documentation ou un fichier d'instructions qu'une étape rend faux se corrige dans cette étape. La documentation n'a son étape que si elle est autonome (une section du README, un guide).
- Dans un scope, découpe en sous-étapes là où la suite s'appuie sur ce qui précède (les types, le mapping et le state avant l'UI). Sans cette raison, le scope reste une seule étape.
- Chaque étape donne son titre, ce qu'elle change et le contrat qu'elle fixe pour la suivante (colonnes, forme d'une route, types exportés), assez précisément pour que je vérifie à sa review que le code s'y conforme.
- Marque les arrêts : un à la fin de chaque scope, et sur une sous-étape seulement quand une erreur y coûterait cher plus tard. J'en ajoute ou j'en retire en validant le plan.
- Marque d'une review (`code-review`) une étape risquée et isolée (migration de données, changement de schéma) : une fois l'étape validée et committée, sa review se lance dans une nouvelle session comme celle de la clôture, et l'étape suivante attend ses corrections. Le reste du diff attend la clôture.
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
```

## 4. Exécution

- Fais une étape à la fois, dans l'ordre du plan, sans rien écrire de la suivante.
- Lance les checks du projet limités au scope de l'étape : un changement du backend peut casser le typage du client tant que l'étape du client n'est pas faite.
- Dès qu'une étape change quelque chose que je peux essayer dans l'application, lance-la en arrière-plan depuis le worktree de la tâche, selon les règles du projet (ports, base de données), avec des données qui montrent le changement :
  - je teste pendant le développement : donne l'adresse de la page à essayer et ce qu'il y a à y voir à chaque arrêt, clôture et ouverture de la PR comprises, même si elle n'a pas changé ;
  - avant de redonner l'adresse, vérifie que l'instance répond et sert le code actuel, et relance-la sinon ;
  - garde-la en marche jusqu'au merge de la PR ou à l'abandon de la tâche, puis arrête-la.
- Avant de committer une étape ou de t'arrêter sur elle, relis son diff sur ce que la review relève le plus souvent :
  - un nom nouveau pour un concept que le dépôt nomme déjà (cherche-le) ;
  - un commentaire qui décrit ce que fait le code ;
  - une ligne d'un fichier d'instructions ou d'une documentation que l'étape rend fausse.
- Une étape sans arrêt est committée dès que ses checks passent, puis tu continues.
- Une étape avec arrêt n'est pas committée avant ma validation : ⏸ avec ce qui a changé, les commits faits depuis le dernier arrêt, tout écart au plan et le résultat des checks (dont ceux que tu n'as pas lancés).
- Une correction que je demande entre dans le commit de l'étape en cours. Pour une étape déjà committée, elle fait un nouveau commit.
- Un commit par étape, avec un message qui suit la convention du projet.
- Si le code contredit le plan (un contrat à changer, une étape en trop ou manquante), ⏸ tout de suite, même sans arrêt marqué : dis ce qui change et ce que chaque option coûte, au lieu de t'écarter du plan en silence.

## 5. Clôture

Dans cet ordre :

1. Récupère la branche que la PR ciblera (`main` le plus souvent, avec `git fetch origin main`) et, si elle a avancé, fusionne-la dans celle de la tâche, sans rebase : la review et les checks portent alors sur ce qui sera mergé. ⏸ si un conflit oblige à choisir entre deux comportements.
2. Lance tous les checks du projet.
3. Lance le skill `simplify` sur le diff complet de la branche et committe ses corrections.
4. Fais relire la branche par une session neuve (`start_session`, `context: "fresh"`), avec la consigne de [review-session.md](review-session.md). Dis-le en une ligne, avec le lien de la session si elle a démarré, puis termine ton tour : ses constats te réveillent.
   - Si le tour répond à un de mes messages, démarre-la toi-même (`initiation: "user_asked"` : cette consigne est ma demande).
   - Sinon (le plus souvent, car les sous-agents de `simplify` te réveillent), propose-la directement en carte (`initiation: "own_initiative"`) : l'app refuse un démarrage direct sur un tour automatique. La carte suffit, sans commande ni question en plus.
   - Tu peux lancer `code-review` ici, mais cela ne remplace pas cette review : la session qui a écrit le code le relit avec ses propres présupposés, et la clôture demande un regard neuf.
   - Tout doit être committé avant, car une autre session ne lit que les commits de la branche.
   - Si ni le démarrage ni la carte ne passent, ou si la session finit sans envoyer de constats, ⏸ et donne-moi la commande à lancer dans une nouvelle session, seule dans un bloc de code et avec le nom réel de la branche (`/code-review kb-add-archive-tag-filter --include-nits`).
5. Traite les constats sans attendre mon accord, qu'ils viennent de la session de review ou que je te les colle : vérifie chacun dans le code, puis corrige les vrais problèmes dans un commit à part. ⏸ avant une correction qui change un comportement que j'ai validé.
6. Relance tous les checks si un commit a suivi ceux du point 2.
7. ⏸ avec le bilan, et propose d'ouvrir la PR :
   - ce qui est livré, et le résultat des derniers checks ;
   - les remarques de la review que tu écartes, chacune avec la raison, et la proposition d'archiver la session de review ;
   - les tâches Hopla créées en route, y compris pour un vrai problème de la review qui sort du périmètre.
