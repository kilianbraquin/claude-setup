# Agent de review

Consigne à donner au sous-agent neuf qui relit la branche pour `start-task`. Remplis les `<...>`.

- Démarre-le avec l'outil `Agent` et `subagent_type: "general-purpose"`, jamais `"fork"` : un fork hérite de la conversation, donc de tes présupposés.
- La consigne reste neutre : ni tes choix, ni la liste des ajouts du plan, ni tes doutes, ni les constats de `simplify`, qui orienteraient la review.
- Indique `effort: "high"`, quel que soit l'effort de la session : cette review est le dernier contrôle de ce qu'elle relit. N'indique ni `model`, ni `isolation` : il prend ton modèle et lit le worktree de la tâche.
- Choisis le `<niveau>` de `code-review` : `high` si la branche touche à un point où une erreur coûte cher (données enregistrées, sécurité, concurrence, contrat utilisé hors du dépôt comme une API, un événement ou un paquet publié), quelle que soit sa taille, ou si elle modifie 100 lignes ou plus, ajouts et suppressions compris (`git diff --shortstat origin/<branche de base>...HEAD`) ; `medium` sinon, où il trouve autant de défauts que `high` pour moins de tokens. La review d'une étape reste toujours en `high` : une erreur y coûte cher.
- Ne modifie rien dans ce worktree tant qu'il n'a pas rendu ses constats : il lirait un code qui change.

## Consigne

```
Relis la branche `<branche>` avec un regard neuf, dans le worktree <chemin du worktree>. Elle réalise une tâche terminée, qui attend une review avant sa PR vers `<branche de base>`. Objectif de la tâche, en une phrase : <objectif>.

- Lance le skill `code-review` avec les arguments `<niveau> <branche> --include-nits --max-findings all`. La branche est locale, sans doute pas poussée : lis-la par ses commits.
- Ne corrige rien, ne committe rien, ne change pas de branche et ne touche pas à Hopla.
- Termine par tous les constats de la review, sans en écarter : pour chacun, sa gravité, le fichier et la ligne, le problème et le cas où il se produit. Si elle ne trouve rien, dis-le.
- Réponds ensuite, dans une partie séparée, à une question que `code-review` ne pose pas : qu'est-ce que ce diff ajoute sans que l'objectif en ait besoin, ou qui pourrait être plus simple ? Examine chaque élément ajouté (fichier, dépendance, composant, état, réglage, abstraction) et cherche si le dépôt n'offrait pas déjà de quoi s'en passer. Pour chaque élément en trop : le fichier et la ligne, ce qui le remplacerait et ce qu'on perdrait. S'il n'y en a pas, dis-le.
```

## Review d'une étape

Pour une étape que le plan marque d'une review, seuls ses commits sont à relire : la tâche n'est pas finie, et le reste de la branche attend la clôture. Reprends la consigne ci-dessus en remplaçant son premier paragraphe et la ligne qui lance `code-review` par ceux-ci :

```
Relis une étape de la branche `<branche>` avec un regard neuf, dans le worktree <chemin du worktree>. La tâche est en cours, et seule l'étape « <étape> » est à relire : les commits `<commit avant l'étape>..<dernier commit de l'étape>`. Objectif de l'étape, en une phrase : <objectif>. Les étapes suivantes ne sont pas écrites : <ce qu'elles ajouteront, en une ligne>.

- Lance le skill `code-review` avec les arguments `high <commit avant l'étape>..<dernier commit de l'étape> --include-nits --max-findings all`. Ne rends que les constats qui portent sur ces commits, et ne signale pas ce que les étapes suivantes ajouteront.
```

## Review des corrections

Pour les corrections committées depuis la dernière review (point 7 de [closing.md](closing.md)), le reste de la branche est déjà relu. Choisis le `<niveau>` avec la même règle que pour la branche, appliquée à ces seuls commits (`git diff --shortstat <dernier commit relu>..HEAD`). Reprends la section « Consigne » en remplaçant son premier paragraphe et la ligne qui lance `code-review` par ceux-ci :

```
Relis des corrections de la branche `<branche>` avec un regard neuf, dans le worktree <chemin du worktree>. Le reste de la branche est déjà relu, et seuls les commits `<dernier commit relu>..<dernier commit>` sont à relire. Objectif de la tâche, en une phrase : <objectif>. Ce que ces commits doivent changer, en une phrase : <changement voulu>.

- Lance le skill `code-review` avec les arguments `<niveau> <dernier commit relu>..<dernier commit> --include-nits --max-findings all`. Ne rends que les constats que ces commits causent, y compris quand ils cassent du code qu'ils ne modifient pas.
```

## Lecture des noms

Démarre un autre sous-agent neuf, avec les mêmes options, sauf l'effort que tu laisses par défaut. Donne-lui les noms ajoutés par la branche (fonctions, variables, props, types, constantes, colonnes), chacun avec l'endroit où il se trouve et sa déclaration seule. Ne joins ni le corps, ni les commentaires, ni l'objectif de la tâche, ni ce que le nom veut dire. Laisse de côté les noms qu'une bibliothèque impose. Saute cette lecture si la branche n'ajoute aucun nom.

```
Réponds à partir de ce seul message, sans ouvrir aucun fichier. Ces noms viennent du code de <le produit, en une phrase>. Tu vois chaque déclaration seule, comme un relecteur la découvre dans un diff.

Pour chaque nom, donne :
- ce qu'il contient ou fait selon toi, en une phrase précise, ou les deux lectures si deux sont plausibles ;
- `clair`, `vague` ou `trompeur` ;
- s'il n'est pas clair, la question que tu poserais à son auteur.

Ne suppose ni que certains sont mauvais, ni qu'ils sont tous bons.

<liste numérotée : l'endroit, puis la déclaration>
```
