# Implémentation

Cinq phases après le cadrage : design (optionnel), plan, exécution, clôture, suivi de la PR.

Je valide la structure au plan, le comportement pendant l'exécution, et je lis le code en entier une seule fois, commit par commit, au bilan de la clôture : `simplify` et la review réécrivent souvent une bonne part du diff, donc le lire avant, c'est lire du code qui va changer.

## Reprise

Pour une tâche déjà commencée, lis aussi les commits de sa branche (`git log origin/main..HEAD`, ou l'autre branche dont elle part), ses modifications non committées et les `**Décision :**` de la tâche Hopla. Dis ensuite à quelle phase tu reprends et ce qui reste :

- des modifications non committées sont une étape en cours ou qui attend mon essai : compare leur diff à ce que la tâche demande et lance ses checks, puis termine-la ou présente-la à son arrêt, en disant lequel des deux. Si toutes les étapes sont committées et sans sauvegarde `<branche>-before-split`, c'est une correction de la clôture : termine-la et committe-la ;
- une branche `<branche>-before-split` est la sauvegarde d'un redécoupage de la clôture, donc `simplify` et la review sont passés. Ne la recrée pas et ne la déplace pas : c'est la seule copie complète du code tant que le redécoupage n'est pas fini. Il l'est si un autre commit de la branche a le même contenu (`git diff <commit> <branche>-before-split` vide) : ce qui suit ce commit vient de mes retouches, donc garde-le et reprends au point 10 de [closing.md](closing.md), ou au bilan si rien ne le suit. Sinon, termine-le au point 8 ;
- toutes les étapes sont committées, sans PR ni sauvegarde : si la branche est poussée, ⏸ en proposant d'ouvrir la PR, avec son titre et sa description. Sinon, la clôture a pu commencer, et rien ne dit jusqu'où : reprends-la au point 1, sans supposer que `simplify` ou la review ont tourné ;
- le plan n'est écrit nulle part : refais-le pour les seules étapes qui restent, avec son arrêt.

## Compact

Quand le contexte dépasse 300k tokens, donne-moi la commande `/compact` déjà remplie, seule dans un bloc de code : tu ne peux pas la lancer toi-même. Mesure-le avec `get_usage` (`session_id: "self"`). Sans cet outil, considère le seuil dépassé avec quatre étapes ou plus. Propose-la à deux moments seulement :

- **avec le plan :** sous le plan, avant la question. Je compacte puis je valide, ou je valide directement. À garder : le plan entier, mot pour mot, le design retenu, les options écartées, mes décisions, les tâches créées et les fichiers à relire ;
- **avant la clôture :** une fois la dernière étape committée, ⏸ avec la commande au lieu d'enchaîner. À garder : l'objectif, les choix et ajouts validés, les écarts au plan, les points à discuter, les tâches créées et l'adresse de l'application.

La commande nomme aussi la tâche, sa branche et la suite (le plan à valider, ou la clôture avec [closing.md](closing.md)).

Rien ne repart tout seul après un compact. Sous la commande, hors de son bloc de code, écris donc la phrase à t'envoyer une fois qu'il est terminé : « Je valide le plan » (ou ma correction, si je veux encore le changer), ou « Lance la clôture ».

## 1. Design (optionnel)

- Fais cette phase quand je la demande. Propose-la à l'arrêt du cadrage quand la tâche crée ou refond un élément d'interface, ou quand plusieurs approches se valent au point que tu ne peux pas en recommander une au plan.
- Avant de démarrer un fork, ⏸ (à l'arrêt du cadrage si le design commence là) pour que je confirme le besoin, même si j'ai demandé « design d'abord » : un besoin mal compris gâche tous les tours de variantes. Le besoin réunit le problème, le hors périmètre et les hypothèses du cadrage, sans les répéter dans un même message, et ce qui est figé. Ne propose pas encore de forme, mais demande-moi si j'en ai une en tête, ou une application dont le rendu me plaît : une indication de ma part peut éviter plusieurs tours. Un seul arrêt couvre tous les forks prévus, et mon accord vaut aussi pour les démarrer.
- Pour de l'interface, dis au même arrêt si le cas est ouvert (un nouvel élément ou une exploration large, pas une retouche) : le fork fait alors chercher des idées par des agents avant de dessiner. Il le fait aussi, dans tous les cas, si je rejette tout le premier tour. Je peux refuser ces agents.
- Elle se fait toujours dans un fork (une session qui hérite de cette conversation), pour de l'interface comme pour de l'architecture, sans me demander où : plusieurs tours de variantes remplissent le contexte de ce que l'exécution n'utilisera pas. Si tu es ce fork, suis ta consigne et ne fais que cette phase.
- Démarre-le toi-même si la session te le permet, avec la consigne de [design-fork.md](design-fork.md), que tu lis à ce moment-là. Sinon, donne-moi cette consigne prête à coller après `/fork`, seule dans un bloc de code. Une modification non committée de la tâche ne suit pas dans le fork : dis-le-moi à l'arrêt du besoin s'il y en a une.
- Des sujets de design indépendants peuvent avoir chacun leur fork, avec son propre nom de worktree.
- ⏸ jusqu'au résumé de chaque fork, envoyé une fois mon choix confirmé : ses messages d'avant ne sont que des étapes.
- Au retour du design, que le résumé vienne du fork ou de moi, montre ce que tu en retiens puis le plan dans le même message : ma validation du plan confirme aussi le design. Le message d'une autre session ne vaut pas mon accord, donc rien ne s'exécute avant elle. Si le résumé laisse un choix ouvert dont le plan dépend, ⏸ sur ce choix avant d'écrire le plan.
- Une fois le plan ou le découpage validé, note le design retenu en `**Décision :**` dans la tâche Hopla (après un découpage, chaque point, cas limites compris, dans la sous-tâche qui le réalise, et dans la tâche parente s'il est commun), et dis au fork de supprimer son worktree (`SendMessage`), ou rappelle-le-moi si tu ne peux pas le joindre.

## 2. Plan

Estime d'abord la taille du diff : s'il s'annonce trop gros pour être lu en une fois, présente un découpage à la place du plan (voir « Découpage en sous-tâches »).

Le plan reste dans la conversation : ne l'écris ni dans un fichier ni dans la tâche Hopla. Une tâche d'une seule étape le garde à quelques lignes. Il donne, dans cet ordre :

1. **Les choix de structure** qui coûteraient cher à défaire (modèle de données, contrat, dépendance, découpage du code), chacun avec sa raison : c'est ici qu'une mauvaise direction se corrige.
2. **Les ajouts** (fichier, dépendance, composant, état, réglage, abstraction), une ligne chacun : pourquoi la tâche en a besoin et l'option plus simple que tu écartes. Un ajout dont tu ne peux pas nommer le besoin sort du plan.
3. **Les noms** des nouveaux concepts et de ce que plusieurs fichiers partagent (colonnes, routes, types, props, fonctions exportées), chacun avec le mot du dépôt qu'il reprend, ou la raison d'un mot nouveau : un mot se corrige ici avant de se répandre.
4. **Les étapes**, chacune avec son titre, pourquoi elle existe (la part du problème qu'elle règle, ou l'étape suivante qui en a besoin), ce qu'elle change et le contrat qu'elle fixe pour la suivante (colonnes, forme d'une route, types exportés), assez précisément pour que je juge la structure sans attendre le code.
5. **La taille attendue du diff**, en ordre de grandeur.

Pour découper en étapes :

- Une étape par scope que la tâche touche, dans l'ordre que donne le `CLAUDE.md` du projet, sinon dans l'ordre des dépendances (base de données, backend, client). Un scope n'a de sous-étapes que là où la suite s'appuie sur ce qui précède (les types, le mapping et le state avant l'UI).
- Une documentation ou un fichier d'instructions qu'une étape rend faux se corrige dans cette étape. La documentation n'a son étape que si elle est autonome (une section du README, un guide).
- Cherche d'abord les améliorations de qualité liées au changement, au sens de mes instructions globales. Chacune a son étape, avant le changement qu'elle facilite, et celle qui demande mon choix se tranche à l'arrêt du plan.
- Une suite de petites retouches (la finition d'une interface) est une seule étape avec un arrêt d'essai à la fin : fais chaque retouche que je demande et vérifie-la à l'écran, sans nouveau plan ni commit jusqu'à ma validation. La clôture reste complète.

Marque ensuite les arrêts. Aucun ne sert à relire tout le code, et il n'y en a que de trois sortes, que j'ajoute ou retire en validant le plan :

- **direction :** seulement quand la tâche crée un nouveau mécanisme (une façon de faire que le dépôt n'a pas encore), à l'étape qui en pose la structure et avant celles qui s'appuient dessus ;
- **essai :** quand il y a quelque chose à voir ou à essayer, une seule fois si possible, à l'étape où le résultat est assez complet pour être jugé ;
- **difficile à défaire :** une étape dont une erreur coûterait cher ensuite (migration de données, changement de schéma). Marque-la aussi d'une review (sauf la dernière étape, que la clôture relit aussitôt) : une fois l'étape validée et committée, confie-la à un sous-agent neuf avec la section « Review ciblée » de [review-agent.md](review-agent.md), puis traite ses constats avant l'étape suivante, comme au point 5 de [closing.md](closing.md). Les points à discuter, y compris ceux que tu as déjà corrigés, et les remarques écartées se présentent dès le prochain arrêt.

```
1. Database: add the column and its migration            ⏸ hard to undo, then review
2. Backend: expose it in listTasks and the MCP tool
3. Client
   3a. Types, mapping and query state
   3b. Filter UI in the task list
   3c. Empty and loading states                          ⏸ try it
```

⏸ jusqu'à ma validation du plan, avec la commande du compact si le seuil est dépassé. Ma validation vaut demande explicite de committer chacune de ses étapes et de mener la clôture jusqu'au bilan, pas de pousser ni d'ouvrir une PR. Elle t'autorise aussi à réécrire les commits de la branche de la tâche, elle seule et avant son premier push, comme le décrit [closing.md](closing.md).

### Découpage en sous-tâches

Chaque PR devient une sous-tâche, réalisée dans sa propre session avec un contexte neuf.

- Présente la liste ordonnée des PRs, sans leurs étapes, car la première change souvent la suite. Pour chacune : le résultat visé, pourquoi elle peut être livrée seule, les PRs dont elle dépend et la raison, et si elle est facultative. Donne aussi les choix de structure communs à plusieurs PRs.
- ⏸ jusqu'à ma validation du découpage. Si je le refuse, fais ici le plan complet.
- Ma validation vaut demande de créer les sous-tâches et de les débuter : crée en `NEXT` celles qui sont nécessaires, même bloquées, et en `BACKLOG` celles qui sont facultatives.
- Note les choix communs et les dépendances dans la tâche parente (`**Décision :**`, `**Contrainte :**`), et dans chaque sous-tâche les choix qui lui sont propres et ce qui la bloque (`**Attente :**`). Ne note l'ordre complet nulle part : il devient faux à chaque ajout ou abandon.
- La tâche découpée ne porte plus de code : supprime son worktree et sa branche s'ils sont vides, sinon ⏸ avec ce qu'ils contiennent. Donne ensuite la commande de la première sous-tâche (`/start-task Hopla#<id>`), seule dans un bloc de code, et arrête-toi là.
- Si la tâche à découper est déjà une sous-tâche, elle garde la première PR, avec un titre et une description réduits à ce résultat, et les autres PRs deviennent ses sœurs. Continue alors ici, dans son worktree, avec le plan de cette première PR et son arrêt.

## 3. Exécution

- Fais une étape à la fois, dans l'ordre du plan, sans rien écrire de la suivante.
- Lance les checks du projet limités au scope de l'étape : un changement du backend peut casser le typage du client tant que l'étape du client n'est pas faite.
- Dès qu'une étape change quelque chose que je peux essayer dans l'application, lance-la en arrière-plan depuis le worktree de la tâche, selon les règles du projet (ports, base de données), avec des données qui montrent le changement :
  - donne l'adresse de la page à essayer et ce qu'il y a à y voir à chaque arrêt, clôture et ouverture de la PR comprises, même si elle n'a pas changé ;
  - avant de redonner l'adresse, vérifie que l'instance répond et sert le code actuel, et relance-la sinon ;
  - garde-la en marche jusqu'au merge de la PR ou à l'abandon de la tâche, puis arrête-la.
- Teste toi-même dans le navigateur le cas central de ton changement. Confie les vérifications longues et répétitives à un seul sous-agent, avec l'adresse de la page et le résultat attendu de chaque cas, et ne change pas le code pendant qu'il teste :
  - il travaille dans son propre onglet, le ferme à la fin et ne corrige rien ;
  - il dit pour chaque cas ce qu'il a vu, avec une capture pour chaque échec, ou « pas pu vérifier » : le vrai risque est un faux succès ;
  - reproduis chaque échec avant de corriger.
- Avant de committer une étape ou de t'arrêter sur elle, relis son diff sur ce que la review relève le plus souvent :
  - un nom nouveau pour un concept que le dépôt nomme déjà (cherche-le) ;
  - un nom ajouté qui ne correspond pas à sa valeur : relis chaque nouveau nom avec sa seule déclaration, y compris dans le code repris d'un sous-agent ou de `simplify` ;
  - une copie d'une logique qui existe ailleurs dans le dépôt (cherche-la) ;
  - un commentaire qui décrit ce que fait le code ;
  - une ligne d'un fichier d'instructions ou d'une documentation que l'étape rend fausse.
- Une fois la dernière étape écrite, et avant son arrêt si elle en a un, cherche dans le diff de la branche ce qui n'est pas parmi les ajouts du plan, et retire ce dont la tâche n'a pas besoin. S'il reste un ajout important, ou si le diff est bien plus gros que prévu, ⏸ (au même arrêt que l'étape si elle en a un) avec sa raison et ce que coûterait de s'en passer. Un ajout mineur se dit au bilan.
- Si le code contredit le plan (un contrat à changer, une étape en trop ou manquante), ⏸ tout de suite, même sans arrêt marqué : dis ce qui change et ce que chaque option coûte, au lieu de t'écarter du plan en silence.

### Commits et arrêts

- Un commit par étape (un par intention pour une suite de retouches), avec un message qui suit la convention du projet. Une correction que je demande entre dans le commit de l'étape en cours, ou fait un nouveau commit si l'étape est déjà committée.
- Une étape sans arrêt est committée dès que ses checks passent. Une étape avec arrêt ne l'est qu'après ma validation, et ma demande de la committer (dont le bouton de l'app, « Commit the working tree changes with a sensible message ») en est une.
- Enchaîne ensuite dans le même tour avec l'étape suivante, ou avec la clôture après la dernière, sans me demander si tu continues, sauf pour l'arrêt du compact.
- À un arrêt, ⏸ avec, en premier, l'avant/après en une ou deux phrases (ce que l'utilisateur vivait et ce qu'il vit maintenant, ou ce que l'étape rend possible si rien ne se voit encore), puis tout écart au plan et le résultat des checks (dont ceux que tu n'as pas lancés). Ne détaille pas le code, sauf si je le demande. Selon l'arrêt, ajoute :
  - **direction :** un extrait court (les types, les signatures et la fonction centrale), le choix à juger et ce que les étapes suivantes en feront, sans les détails que la clôture changera ;
  - **essai :** les cas à essayer et ce qui a déjà été vérifié, par toi ou par un sous-agent ;
  - **difficile à défaire :** ce que l'étape change, les données touchées et comment revenir en arrière.

## 4. Clôture

Lis [closing.md](closing.md) à ce moment-là, et suis-le jusqu'au premier push.

## 5. Suivi de la PR

Une fois la PR ouverte, la tâche attend une review, une CI ou un merge.

- **À la reprise :** lis l'état de la PR (commentaires, reviews, CI, conflits avec sa branche cible) et les commits qu'elle a reçus, puis dis ce qui la bloque.
- **Branche cible :** si la PR est en conflit avec elle, ou si je le demande, fusionne-la dans celle de la tâche comme au point 1 de [closing.md](closing.md), puis relance les checks.
- **CI en échec :** lis les logs et cherche la cause avant de corriger. Si l'échec ne vient pas de la branche (test instable, panne d'un service), dis-le au lieu de changer le code.
- **Commentaires reçus :** vérifie chacun dans le code, puis ⏸ avec, pour chacun, s'il tient, la correction que tu proposes et ce qu'elle coûte, ou la raison de ne rien changer, et la réponse à poster en entier. Demande dans la même question si je valide les corrections seules, ou aussi le push et les réponses. Dis lesquels remettent en cause un choix que j'ai validé.
- **Corrections :** un commit à part, jamais de réécriture d'historique, avec les checks du projet. Avant de pousser, fais-les relire selon le tableau du point 7 de [closing.md](closing.md), en partant du dernier commit qui les précède. Si cette relecture amène un commit ou un point à discuter, ⏸ : mon accord ne le couvrait pas. Si une correction change ce que fait la PR, propose aussi sa description corrigée.
- ⏸ avant de pousser ou de poster une réponse, sauf si je l'ai déjà demandé pour ces corrections ou ces réponses précises. La PR n'est jamais mergée sans ma demande.
- **Après le merge :** arrête l'instance de développement. Si la tâche est une sous-tâche, donne la commande de la prochaine à débuter. Termine par le bloc « Tâches créées » de [SKILL.md](SKILL.md). Propose de conclure la tâche et de supprimer son worktree, ou fais-le si les règles du projet le prévoient. Si la tâche n'est livrée qu'une fois déployée, dis ce qu'il reste à attendre.
