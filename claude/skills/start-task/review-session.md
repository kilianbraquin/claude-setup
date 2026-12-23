# Session de review

Consigne à donner à la session neuve qui relit la branche pour `start-task`. Remplis les `<...>`.

- `prompt` et `background` restent neutres : ni tes choix, ni tes doutes, ni les constats de `simplify`, qui orienteraient la review.
- L'identifiant de la session d'origine est le tien : `get_session` avec `session_id: "self"`.
- N'indique ni `model`, ni `effort`, ni `use_worktree` : la session prend tes réglages et son propre worktree.

## `title`

```
Review de <branche>
```

## `background`

```
La branche `<branche>` du dépôt <chemin du dépôt principal> réalise une tâche terminée, qui attend une review avant sa PR vers `<branche de base>`. Objectif de la tâche, en une phrase : <objectif>. La session `<local_... d'origine>` a écrit le code et traitera tes constats.
```

## `prompt`

```
Relis la branche `<branche>` avec un regard neuf.

- Lance le skill `code-review` avec les arguments `high <branche> --include-nits`. La branche est locale, sans doute pas poussée : lis-la par ses commits, sans l'extraire.
- Ne corrige rien, ne committe rien et ne touche pas à Hopla (ni tâche, ni titre de session).
- Une fois la review finie, envoie tous ses constats en un seul message à la session `<local_... d'origine>` avec `SendMessage` : pour chacun, sa gravité, le fichier et la ligne, le problème et le cas où il se produit. Si elle ne trouve rien, envoie-le aussi.
- Termine par une phrase qui dit combien de constats tu as envoyés.
```

## Review d'une étape

Pour une étape que le plan marque d'une review, seuls ses commits sont à relire : la tâche n'est pas finie, et le reste de la branche attend la clôture. Reprends les blocs ci-dessus avec ces changements :

- `title` : `Review de <branche> (<étape>)`.
- `background` : remplace la première phrase et l'objectif par ceux-ci.

```
La branche `<branche>` du dépôt <chemin du dépôt principal> réalise une tâche en cours, dont seule l'étape « <étape> » est à relire : les commits `<commit avant l'étape>..<dernier commit de l'étape>`. Objectif de l'étape, en une phrase : <objectif>. Les étapes suivantes ne sont pas écrites : <ce qu'elles ajouteront, en une ligne>.
```

- `prompt` : remplace la première ligne et celle qui lance `code-review` par celles-ci.

```
Relis une étape de la branche `<branche>` avec un regard neuf.

- Lance le skill `code-review` avec les arguments `high <commit avant l'étape>..<dernier commit de l'étape> --include-nits`. Les commits sont locaux, sans doute pas poussés : lis-les sans extraire la branche. N'envoie que les constats qui portent sur ces commits, et ne signale pas ce que les étapes suivantes ajouteront.
```
