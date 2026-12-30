---
name: collect-config
description: Rapatrie la configuration Claude Code de ~/.claude dans ce dépôt, puis la committe et la pousse après validation.
disable-model-invocation: true
---

# Collect config

Copie `~/.claude` vers `claude/` avec `mise run collect`, sans perdre une modification faite seulement dans le dépôt. Un arrêt (⏸) termine ton tour sur une question.

## 1. Vérifier avant de copier

La copie écrase `claude/` et supprime de `claude/rules` et `claude/skills` ce qui n'existe pas dans `~/.claude`.

- `git fetch`, puis `git status -sb`. ⏸ si `claude/` a des modifications non committées, ou si la branche est en retard sur le distant.
- Compare `CLAUDE.md`, `settings.json`, `rules` et `skills` entre `claude/` et `~/.claude` (`diff -ruN -x .DS_Store`, où `-N` montre aussi le contenu des fichiers présents d'un seul côté). Sans différence, dis-le et passe à la fin de l'étape 3 s'il reste des commits à pousser.
- Cherche ce que le dépôt contient et qui n'a jamais été installé :
  - un fichier qui n'existe que dans le dépôt (jamais installé, ou supprimé exprès de `~/.claude`) ;
  - un fichier différent dont la version locale ressemble plus à un ancien commit qu'au dernier. Cette commande donne le commit le plus proche, à comparer avec `git log -1 --format=%h -- "$repo_file"` :

    ```sh
    repo_file=claude/settings.json
    installed_file=~/.claude/settings.json
    for commit in $(git log --format=%h -- "$repo_file"); do
      echo "$(git show "$commit:$repo_file" 2>/dev/null | diff - "$installed_file" | grep -c '^[<>]') $commit"
    done | sort -sn | head -1
    ```

- ⏸ s'il y en a : montre ce que la copie ferait perdre et propose, pour chaque fichier, de l'installer, de fusionner ou de l'abandonner. Écris le résultat dans `~/.claude`, avant la copie et pour ce fichier seulement (`cp claude/<fichier> ~/.claude/<fichier>` pour installer). Jamais `mise run install`, qui écraserait les autres modifications locales, ni une fusion dans `claude/`, que la copie écraserait.
- ⏸ si une différence contient un secret (clé, token, mot de passe) : cite le fichier et la ligne, jamais la valeur.
- ⏸ si une différence contient un nom propre à mon employeur ou à un projet privé (produit, URL, ticket, personne, identifiant de code) : cite le fichier et la ligne, et propose une version neutre qui démontre la même chose, à écrire dans `~/.claude` avant la copie.

## 2. Copier

- Lance `mise run collect`, puis relis `git status --short -uall claude` et `git diff claude`.
- Résume ce qui change, un point par fichier, en signalant les ajouts et les suppressions de fichiers.

## 3. Committer et pousser

- ⏸ Propose le message de commit, qui dit ce que les changements apportent (jamais `update`), et demande si tu committes et pousses.
- Ne committe que `claude/`, sur la branche courante. Ne pousse que si mon accord le couvre, sinon ⏸ après le commit.
