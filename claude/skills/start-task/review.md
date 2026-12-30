# Review

Tu passes avant moi : tu prépares ma lecture de la PR et tu la relis de ton côté. Je lis ensuite, commit par commit, et je décide seul de ce qui devient un commentaire. Tu ne modifies pas le code de la PR, hors d'un essai local que je demande (voir « Ma lecture »), et tu ne pousses rien sur sa branche.

Une tâche porte le plus souvent sur une PR, parfois sur deux ou trois : les points ci-dessous valent alors pour chacune, dans l'ordre de leurs dépendances.

## 1. Préparation

Fais tout ce qui suit avant de t'arrêter.

1. **Analyse :** lis chaque PR (description, diff, commentaires et reviews déjà postés, état de la CI) et chaque ticket lié. Lis aussi le code autour du diff quand il faut le comprendre.
2. **Description :** décris le changement simplement, selon la règle du résumé d'une description Hopla (une ou deux phrases : ce que fait la PR et pourquoi), et reprends ce texte dans la tâche. Avec plusieurs PRs, donne un seul résumé pour l'ensemble, puis le rôle de chacune en une ligne.
3. **Branche de review :** crée-la et répartis-y le diff en commits, comme décrit plus bas.
4. **Ta review :** elle répond d'abord à deux questions, la demande est-elle traitée et la PR casse-t-elle quelque chose, puis cherche les autres problèmes. Suis « Ta review » plus bas.

### Ta review

1. **Le ticket :** résume d'abord son besoin principal en une phrase, puis trie ses demandes. Un **besoin** est ce qui change pour l'utilisateur ou le produit, un **moyen** est la façon de le faire (ajouter des tests, créer tel composant, modifier tel fichier). Un ticket est souvent rédigé par un agent, donc ses moyens sont des suggestions, pas des exigences.
   - Seul un besoin peut donner un écart : dis s'il est couvert, en partie, pas du tout ou impossible à vérifier dans le code, avec l'endroit qui le montre. Un besoin couvert autrement que prévu n'est pas un écart.
   - Avant de signaler un écart, cherche si le développeur l'explique (description et commentaires de la PR, commits, commentaires du ticket). S'il l'explique, le point est écarté, avec son explication. Sinon, présente-le comme une question, « voulu ou oublié ? ».
   - Les moyens non suivis tiennent ensemble en une seule ligne, parmi les points écartés (« Non suivi : tests unitaires »).
   - Ce que la PR fait sans que le ticket le demande ne remonte que si ça change un comportement.
   - Sans ticket, pars de la description de la PR et dis-le.
2. **Les régressions et les autres problèmes :** lance le skill `code-review` avec les arguments `high <numéro de la PR> --include-nits`, jamais avec une option qui poste ou corrige (`--comment`, `--post`, `--fix`). Il cherche déjà les comportements supprimés et les appelants cassés, mais il ne confirme pas ses constats et ne dit pas lesquels sont des régressions. Ensuite :
   - vérifie chaque constat, en suivant le code jusqu'au cas qui casse ou en lançant les tests existants, et retire ceux qui ne tiennent pas ;
   - classe-le : une régression si ça marchait avant et que le ticket ne demande pas ce changement, un autre problème sinon ;
   - donne-lui son niveau avec l'échelle de [importance.md](importance.md), régression ou non ;
   - un écart à une règle écrite du dépôt (`CLAUDE.md`, `REVIEW.md`, guide de contribution) ne passe pas par l'échelle, qui l'écarterait faute de situation qui le déclenche : classe-le « à discuter », en citant la règle et son fichier ;
   - si la PR touche à des données déjà enregistrées ou à un contrat utilisé hors du dépôt (API, événement, paquet publié), vérifie toi-même que l'existant marche encore : `code-review` ne le cherche pas ;
   - un détail de style ou de nommage ne remonte pas, sauf s'il enfreint une telle règle.
3. **Avec plusieurs PRs :** vérifie qu'elles s'accordent (une route et son appelant, un type partagé).

### Branche de review

- Elle s'appelle `kb-review-<numéro de la PR>`, reste locale et ne se pousse jamais. Chaque PR a la sienne.
- Pars de la tête de la PR (après `gh pr checkout <numéro>` dans le worktree de la tâche) et ramène la branche au point où la PR quitte sa branche cible, en gardant les fichiers :

```sh
git fetch origin <branche cible>
git switch -c kb-review-<numéro>
git reset --mixed "$(git merge-base origin/<branche cible> HEAD)"
```

- Fais un commit par intention, pas par fichier ni par commit d'origine : un fichier peut se répartir entre plusieurs commits (`git apply --cached` avec une partie du diff).
- Range les commits dans l'ordre où ils se comprennent, chacun s'appuyant sur les précédents.
- Isole ce qui se relit en diagonale (renommage, déplacement, formatage, fichier généré, lockfile). Relis ensuite chacun de ces commits ligne par ligne : je vais les survoler, donc tout ce qui y change un comportement passe dans un autre commit.
- Le message dit l'intention du commit. Committe avec `--no-verify` : un hook qui reformate changerait le code à relire.
- Vérifie à la fin que `git status` est propre et que `git diff <tête de la PR> kb-review-<numéro>` est vide. Sinon, je relirais autre chose que la PR : corrige avant de continuer.
- Une PR d'un autre dépôt a son propre worktree `hopla-<id>` dans ce dépôt. Si la session ne peut pas y entrer, ⏸ et dis-le-moi.

## 2. Ce que tu me présentes

⏸ avec, dans cet ordre et pour chaque PR :

1. la description du changement ;
2. les deux réponses, en une ligne chacune : le besoin du ticket est couvert, en partie ou pas du tout, et aucune régression trouvée ou leur nombre par niveau ;
3. les commits de la branche de review dans l'ordre de lecture, chacun avec son hash et ce qu'il faut y regarder, en une ligne. Signale ceux à survoler, et ceux à lire ensemble (« à lire avec le 2 ») quand l'un change ce dont l'autre dépend : une fonction et ses appelants, un type et ceux qui le lisent ;
4. tes points, numérotés à la suite d'un groupe à l'autre. Un problème n'apparaît que dans un seul groupe, et chaque groupe commence par les points importants :
   - les écarts au ticket, sur ses besoins seulement ;
   - les régressions : le niveau, le comportement avant et après, la situation qui la déclenche, qui est touché, le fichier et la ligne, et si elle est confirmée ou soupçonnée ;
   - les autres problèmes : le niveau, le fichier et la ligne, le problème, la situation qui le déclenche, sa conséquence ;
   - les points écartés, régressions et écarts au ticket compris, en une ligne chacun avec la raison ;

   Pour un point à discuter, ajoute ce que coûterait sa correction ;
5. ce que tu as vérifié pour les régressions et ce que tu n'as pas pu vérifier, même si tu n'en as trouvé aucune : lire le code ne prouve pas leur absence.

## 3. Ma lecture

- **Tes points ne deviennent pas des commentaires.** Seuls comptent ceux dont je te parle, les miens ou un des tiens que je reprends (« garde le 2 »).
- Quand je remonte un point, vérifie-le dans le code, puis réponds avec le sujet et la solution possible, en quelques lignes, pour que je juge s'il vaut un commentaire. Dis-le s'il ne tient pas. Ne rédige pas encore le commentaire.
- Une question sur le code n'est pas un point : réponds-y, sans l'ajouter à la liste.
- Tiens deux listes, chaque point avec son numéro et un titre court : ceux que je retiens, et les tiens que je n'ai ni retenus ni écartés. Rappelle-les, une ligne chacune, quand l'une des deux change.
- **Essayer la PR :** quand je le demande, lance l'application depuis le worktree de la tâche, selon les règles du projet, ou essaie une modification du code. Un essai n'est jamais committé ni poussé : une fois la réponse obtenue, annule ses seules modifications et vérifie que `git status` est propre, sinon je relirais autre chose que la PR.

## 4. Commentaires

1. Quand je dis que j'ai fini, ou que je demande les commentaires, rédige-les tous d'un coup avec le skill `write-review-comments`, un par point retenu.
2. ⏸ avec chaque commentaire en entier, son fichier et sa ligne, et le verdict à envoyer : commentaire simple par défaut, approbation ou demande de changements seulement si je le dis. Rappelle avant la question tes points que je n'ai ni retenus ni écartés, en une ligne.
3. Après mon accord, poste-les en une seule review par PR (`gh api repos/<owner>/<repo>/pulls/<numéro>/reviews`, avec `comments` et `event`), jamais un par un.
   - La ligne est celle du fichier à la tête de la PR : une ligne que je cite depuis un commit intermédiaire peut avoir bougé.
   - GitHub refuse une ligne absente du diff de la PR : mets alors le commentaire dans le corps de la review, et dis-le-moi avant de poster.
   - Si la PR a reçu des commits depuis ta préparation, dis-le-moi avant de poster.

## 5. Suite

- La tâche reste en cours jusqu'à l'approbation de chaque PR.
- À la reprise, relis seulement ce qui a changé. La branche de review contient encore l'ancien état de la PR, donc `git diff kb-review-<numéro> <nouvelle tête>` le donne, même après un force-push :
  - ajoute ces changements à la branche de review en nouveaux commits par intention, en isolant ce qui vient seulement de la branche cible ;
  - dis pour chacun de mes commentaires s'il est traité, discuté ou sans réponse, puis reprends à « Ce que tu me présentes » avec le reste.
- Une fois chaque PR approuvée, propose de conclure la tâche et de supprimer son worktree avec les branches de review.
