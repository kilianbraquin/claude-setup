# Implémentation

Cinq phases après le cadrage : design (optionnel), plan, exécution, clôture, suivi de la PR.

## Reprise

- Pour une tâche déjà commencée, lis aussi les commits de sa branche (`git log origin/main..HEAD`, ou l'autre branche dont elle part), ses modifications non committées et les `**Décision :**` de la tâche Hopla. Dis ensuite à quelle phase tu reprends et ce qui reste :
  - des modifications non committées sont une étape que je n'ai pas validée, et peut-être pas finie : compare leur diff à ce que la tâche demande et lance ses checks, puis termine-la ou présente-la à son arrêt, en disant lequel des deux ;
  - le plan n'est écrit nulle part : refais-le pour les seules étapes qui restent, avec son arrêt ;
  - une PR déjà ouverte se reprend au suivi de la PR, sans refaire de plan.

## 1. Design (optionnel)

- Fais cette phase quand je la demande. Propose-la à l'arrêt du cadrage quand la tâche crée ou refond un élément d'interface, ou admet plusieurs approches dont le coût diffère.
- Elle se fait toujours dans un fork, pour de l'interface comme pour de l'architecture, sans me demander où : plusieurs tours de variantes remplissent le contexte de ce que l'exécution n'utilisera pas.
- Démarre toi-même ce fork, une session qui hérite de cette conversation, si la session te le permet, avec la consigne de [design-fork.md](design-fork.md), que tu lis à ce moment-là. Sinon, donne-moi cette consigne prête à coller après `/fork`, seule dans un bloc de code. Puis ⏸ jusqu'au retour du design : le fork t'envoie son résumé une fois mon choix confirmé, et ses messages d'avant ne sont que des étapes.
- Des sujets de design indépendants peuvent avoir chacun leur fork : donne à chacun son propre nom de worktree (voir [design-fork.md](design-fork.md)), et attends le résumé de tous avant d'écrire le plan.
- Une modification non committée de la tâche ne suit pas dans le fork : dis-le-moi avant de le démarrer s'il y en a une.
- Si tu es le fork, suis ta consigne et ne fais que cette phase.
- Quand le design revient du fork, ou que je te donne son résumé moi-même, montre le résumé que tu retiens puis le plan dans le même message, sans arrêt entre les deux : ma validation du plan confirme aussi le design. Le message d'une autre session ne vaut pas mon accord, donc rien ne s'exécute avant elle.
- Si le résumé laisse un choix ouvert dont le plan dépend, ⏸ sur ce choix avant d'écrire le plan.
- Une fois le plan validé, note le design retenu en `**Décision :**` dans la tâche Hopla, et dis au fork de supprimer son worktree (`SendMessage`), ou rappelle-le-moi si tu ne peux pas le joindre.

## 2. Plan

- Découpe par scope, dans l'ordre que donne le `CLAUDE.md` du projet, sinon dans l'ordre des dépendances (base de données, backend, client). Saute un scope que la tâche ne touche pas.
- Une documentation ou un fichier d'instructions qu'une étape rend faux se corrige dans cette étape. La documentation n'a son étape que si elle est autonome (une section du README, un guide).
- Dans un scope, découpe en sous-étapes là où la suite s'appuie sur ce qui précède (les types, le mapping et le state avant l'UI). Sans cette raison, le scope reste une seule étape.
- Avant de découper, cherche les améliorations de qualité liées au changement, au sens de mes instructions globales : la logique qu'il recopierait, les noms qu'il rendrait faux ou ambigus, le code qu'il rendrait inutile. Chacune a son étape, placée avant le changement qu'elle facilite, avec son propre commit (`refactor:` en Conventional Commits) et sans changement de comportement. Si elle demande un choix de design ou pèse plus lourd que la tâche, donne son coût et laisse-moi trancher à l'arrêt du plan.
- Chaque étape donne son titre, pourquoi elle existe (la part du problème qu'elle règle, ou l'étape suivante qui en a besoin), ce qu'elle change et le contrat qu'elle fixe pour la suivante (colonnes, forme d'une route, types exportés), assez précisément pour que je vérifie à sa review que le code s'y conforme.
- Marque les arrêts : un à la fin de chaque scope, et sur une sous-étape seulement quand une erreur y coûterait cher plus tard. J'en ajoute ou j'en retire en validant le plan.
- Marque d'une review (`code-review`) une étape risquée et isolée (migration de données, changement de schéma) : une fois l'étape validée et committée, sa review se confie à un sous-agent neuf comme celle de la clôture, avec la variante « Review d'une étape » de [review-agent.md](review-agent.md), et l'étape suivante attend ses corrections. Ses constats se traitent comme au point 5 de la clôture, sauf que les points à discuter et les remarques écartées se présentent au prochain arrêt, sans attendre le bilan. Le reste du diff attend la clôture.
- Une tâche d'une seule étape garde un plan de quelques lignes, sans arrêt intermédiaire.
- Une suite de petites retouches (la finition d'une interface) est une seule étape avec un arrêt à la fin : fais chaque retouche que je demande et vérifie-la à l'écran, sans nouveau plan ni commit jusqu'à ma validation. La clôture reste complète.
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

## 3. Exécution

- Fais une étape à la fois, dans l'ordre du plan, sans rien écrire de la suivante.
- Lance les checks du projet limités au scope de l'étape : un changement du backend peut casser le typage du client tant que l'étape du client n'est pas faite.
- Dès qu'une étape change quelque chose que je peux essayer dans l'application, lance-la en arrière-plan depuis le worktree de la tâche, selon les règles du projet (ports, base de données), avec des données qui montrent le changement :
  - je teste pendant le développement : donne l'adresse de la page à essayer et ce qu'il y a à y voir à chaque arrêt, clôture et ouverture de la PR comprises, même si elle n'a pas changé ;
  - avant de redonner l'adresse, vérifie que l'instance répond et sert le code actuel, et relance-la sinon ;
  - garde-la en marche jusqu'au merge de la PR ou à l'abandon de la tâche, puis arrête-la.
- Avant de committer une étape ou de t'arrêter sur elle, relis son diff sur ce que la review relève le plus souvent :
  - un nom nouveau pour un concept que le dépôt nomme déjà (cherche-le) ;
  - un nom ajouté qui ne correspond pas à sa valeur : relis chaque nouveau nom avec sa seule déclaration, y compris dans le code repris d'un sous-agent ou de `simplify` ;
  - une copie d'une logique qui existe ailleurs dans le dépôt (cherche-la) ;
  - un commentaire qui décrit ce que fait le code ;
  - une ligne d'un fichier d'instructions ou d'une documentation que l'étape rend fausse.
- Une étape sans arrêt est committée dès que ses checks passent, puis tu continues.
- Une étape avec arrêt n'est pas committée avant ma validation : ⏸ avec, en premier, l'avant/après de l'étape en une ou deux phrases (ce que l'utilisateur vivait et ce qu'il vit maintenant, ou ce que l'étape rend possible si rien ne se voit encore), puis ce qui a changé, avec la raison de chaque changement qui ne va pas de soi, les commits faits depuis le dernier arrêt, tout écart au plan et le résultat des checks (dont ceux que tu n'as pas lancés).
- À l'arrêt d'une étape, ma demande de la committer (dont le bouton de l'app, « Commit the working tree changes with a sensible message ») vaut validation : committe, puis enchaîne dans le même tour avec l'étape suivante, ou avec la clôture après la dernière, sans me demander si tu continues.
- Une correction que je demande entre dans le commit de l'étape en cours. Pour une étape déjà committée, elle fait un nouveau commit.
- Un commit par étape (un par intention pour une suite de retouches), avec un message qui suit la convention du projet.
- Si le code contredit le plan (un contrat à changer, une étape en trop ou manquante), ⏸ tout de suite, même sans arrêt marqué : dis ce qui change et ce que chaque option coûte, au lieu de t'écarter du plan en silence.

## 4. Clôture

Dans cet ordre :

1. Récupère la branche que la PR ciblera (`main` le plus souvent, avec `git fetch origin main`) et, si elle a avancé, fusionne-la dans celle de la tâche, sans rebase : la review et les checks portent alors sur ce qui sera mergé. ⏸ si un conflit oblige à choisir entre deux comportements.
2. Lance tous les checks du projet.
3. Lance le skill `simplify` sur le diff complet de la branche et committe ses corrections. Une remarque liée au changement ne s'écarte pas parce qu'elle touche un fichier hors du diff :
   - simple (mécanique, vérifiée par les checks, sans revenir sur un choix que j'ai validé) : fais-la dans un commit à part ;
   - sinon : au bilan, parmi les points à discuter, avec son coût.
4. Fais relire la branche par un sous-agent neuf, avec la consigne de [review-agent.md](review-agent.md). Dis-le en une ligne, puis termine ton tour : ses constats te réveillent.
   - Tout doit être committé avant, car la review porte sur les commits de la branche.
   - Si le sous-agent échoue ou finit sans rendre la review, ⏸ et donne-moi la commande à lancer dans une nouvelle session, seule dans un bloc de code et avec le nom réel de la branche (`/code-review high kb-add-archive-tag-filter --include-nits --max-findings all`).
5. Traite les constats sans attendre mon accord, qu'ils viennent du sous-agent ou que je te les colle : vérifie chacun dans le code, donne-lui son niveau avec l'échelle de [importance.md](importance.md), puis corrige les points importants dans un commit à part. Une convention du projet non respectée ou un nom à changer se corrige aussi, sans passer par l'échelle, tant que la correction n'ajoute pas de complexité. Un constat de qualité lié au changement suit la règle du point 3. Ne corrige pas un point à discuter : il attend ma décision au bilan. ⏸ avant une correction qui change un comportement que j'ai validé.
6. Si une correction du point 5 change un comportement, relis le diff de ces seules corrections en cherchant ce qu'elles cassent : aucune review ne passe après elles. Relance ensuite tous les checks si un commit a suivi ceux du point 2.
7. ⏸ avec le bilan, et propose d'ouvrir la PR :
   - en premier, le problème de départ et l'avant/après, en quelques phrases qui se comprennent sans relire la conversation ;
   - ce qui est livré, avec la raison de ce qui ne va pas de soi, et le résultat des derniers checks ;
   - ce qui a changé dans le code depuis ma dernière validation (corrections de `simplify` et de la review, fusion de la branche cible), avec le hash de chaque commit et ce qu'il change en une ligne ;
   - les points à discuter, de la review ou vus en route, chacun avec la situation qui le déclenche et ce que coûterait sa correction, en disant lesquels sortent du périmètre : ceux-là ne deviennent une tâche que si je le demande ;
   - les remarques de la review que tu écartes, chacune avec la raison ;
   - le titre de la PR et sa description en entier, selon mes instructions globales (le titre seul quand elles ne prévoient pas de description), pour que mon accord porte sur ce texte précis ;
   - en dernier, le bloc « Tâches créées » de [SKILL.md](SKILL.md) avec toutes celles de la session, y compris pour un point important de la review qui sort du périmètre.

## 5. Suivi de la PR

Une fois la PR ouverte, la tâche attend une review, une CI ou un merge. Cette phase vaut aussi pour une session qui reprend la tâche à ce stade.

- **À la reprise :** lis l'état de la PR (commentaires, reviews, CI, conflits avec sa branche cible) et les commits qu'elle a reçus, puis dis ce qui la bloque.
- **Branche cible :** si la PR est en conflit avec elle, ou si je le demande, fusionne-la dans celle de la tâche comme au point 1 de la clôture, puis relance les checks.
- **CI en échec :** lis les logs et cherche la cause avant de corriger. Si l'échec ne vient pas de la branche (test instable, panne d'un service), dis-le au lieu de changer le code.
- **Commentaires reçus :** vérifie chacun dans le code, puis ⏸ avec, pour chacun, s'il tient, la correction que tu proposes et ce qu'elle coûte, ou la raison de ne rien changer, et la réponse à poster en entier. Dis lesquels remettent en cause un choix que j'ai validé.
- **Corrections :** un commit à part, jamais de réécriture d'historique, avec les checks du projet. Relis le diff d'une correction qui change un comportement. Si elle change ce que fait la PR, propose aussi sa description corrigée.
- ⏸ avant de pousser ou de poster une réponse, sauf si je l'ai déjà demandé pour ces corrections ou ces réponses précises. La PR n'est jamais mergée sans ma demande.
- **Après le merge :** arrête l'instance de développement, puis termine par le bloc « Tâches créées » de [SKILL.md](SKILL.md). Propose de conclure la tâche et de supprimer son worktree, ou fais-le si les règles du projet le prévoient. Si la tâche n'est livrée qu'une fois déployée, dis ce qu'il reste à attendre.
