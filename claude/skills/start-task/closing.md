# Clôture

Quatrième phase d'[implementation.md](implementation.md), de la dernière étape au premier push.

Suis cet ordre, sans t'arrêter avant le bilan, hors des cas marqués ⏸. Committe tout avant les points 3, 4, 7 et 8, qui partent des commits de la branche.

1. Récupère la branche que la PR ciblera (`main` le plus souvent, avec `git fetch origin main`) et, si elle a avancé, fusionne-la dans celle de la tâche, sans rebase : la review et les checks portent alors sur ce qui sera mergé. ⏸ si un conflit oblige à choisir entre deux comportements.
2. Lance tous les checks du projet.
3. Lance le skill `simplify` sur le diff complet de la branche et committe ses corrections, sauf si elle modifie une douzaine de lignes au plus, ajouts et suppressions compris (`git diff --shortstat origin/<branche cible>...HEAD`) : la review du point 4 suffit alors. Une remarque dans le périmètre, au sens de mes instructions globales, ne s'écarte pas parce qu'elle touche un fichier hors du diff ou du code qui existait déjà :
   - simple (mécanique, vérifiée par les checks, sans revenir sur un choix que j'ai validé) : fais-la dans un commit à part ;
   - sinon : parmi les points à discuter, avec son coût, selon la règle du point 5.

   Hors du périmètre, une remarque que tu recommandes va au bilan, avec son gain et son coût.
4. Fais relire la branche par un sous-agent neuf, avec la consigne de [review-agent.md](review-agent.md). Dis-le en une ligne, puis termine ton tour : ses constats te réveillent.
   Si le sous-agent échoue ou finit sans rendre la review, ⏸ et donne-moi la commande à lancer dans une nouvelle session, seule dans un bloc de code et avec le niveau choisi et le nom réel de la branche (`/code-review high kb-add-archive-tag-filter --include-nits --max-findings all`).
5. Traite les constats sans attendre mon accord, qu'ils viennent du sous-agent ou que je te les colle. Vérifie chacun dans le code, puis applique la première ligne qui convient :
   - un nom à changer, ou un élément inutile ou trop complexe, que j'ai validé au plan ou à un arrêt : à discuter au bilan, avec ce que tu proposes et ce qu'on y perdrait ;
   - une convention du projet non respectée ou un autre nom à changer, si la correction n'ajoute pas de complexité : corrige ;
   - un autre constat de qualité, dont un élément inutile ou trop complexe : la règle du point 3 ;
   - un point important selon l'échelle de [importance.md](importance.md) : corrige ;
   - un point à discuter selon cette échelle : corrige si tu le recommandes, qu'il est confirmé et dans le périmètre, qu'une seule solution est valable et que la correction ne touche ni à ce que j'ai validé, ni à un texte affiché à l'utilisateur. Sinon, il attend ma décision au bilan.

   Les corrections ont leurs propres commits, dont un par point à discuter corrigé. ⏸ avant une correction qui change un comportement que j'ai validé.
6. Fais lire à l'aveugle les noms que la branche ajoute, avec la section « Lecture des noms » de [review-agent.md](review-agent.md) : tu connais le contexte, donc tes noms te paraissent toujours clairs. Attends la réponse, puis compare chaque lecture à la réalité, y compris celles jugées claires.
   - Renomme quand la lecture est fausse ou que deux lectures sont plausibles, dans un commit à part et selon mes règles de nommage. Un nom seulement jugé vague reste, si la lecture est juste.
   - Un nom que j'ai validé au plan va parmi les points à discuter, avec celui que tu proposes.
   - Ne recommence pas la lecture après ces renommages.
7. Relance tous les checks si un commit a suivi ceux du point 2, puis fais relire les corrections committées depuis la dernière review, selon ce qu'elles changent (la ligne la plus exigeante l'emporte) :

   | Corrections depuis la dernière review | Relecture |
   | --- | --- |
   | Renommage (sauf d'une donnée enregistrée ou d'un contrat utilisé hors du dépôt), texte, commentaire ou déplacement, quelle que soit la taille | aucune, les checks suffisent |
   | Tout autre changement, refactoring compris, une douzaine de lignes au plus (`git diff --shortstat <dernier commit relu>..HEAD`) | review ciblée |
   | Tout autre changement, plus d'une douzaine de lignes | `simplify` ciblé, puis review ciblée |
   | Approche remplacée | clôture complète, à partir du point 1 |

   - « Ciblé » veut dire limité aux commits `<dernier commit relu>..HEAD`. La review ciblée suit la section « Review des corrections » de [review-agent.md](review-agent.md), et se lance comme au point 4.
   - Leurs remarques se traitent comme aux points 3 et 5, puis les checks repassent si un commit a suivi.
   - Ne fais relire ces nouvelles corrections, selon le même tableau, que si la review ciblée a trouvé un point important. Sinon, continue.
8. Redécoupe les commits de la branche, pour que je ne lise que du code définitif. Saute ce point si elle n'a qu'un commit, ou si elle a déjà été poussée : ses commits ne se réécrivent plus.

   ```sh
   git branch <branche>-before-split
   git reset --mixed "$(git merge-base origin/<branche cible> HEAD)"
   ```

   - Fais un commit par intention, dans l'ordre où ils se comprennent, en commençant dès que possible par ceux qui portent la structure. Un fichier peut se répartir entre plusieurs commits (`git apply --cached` avec une partie du diff).
   - Garde à part, à la fin, chaque point à discuter corrigé sans attendre ma décision (point 5), pour que je puisse le refuser seul.
   - Isole ce qui se survole (renommage, déplacement, fichier généré) : rien n'y change un comportement.
   - Le message suit la convention du projet. Committe avec `--no-verify` : les checks ont déjà passé sur le résultat, et un hook qui reformate changerait le code.
   - Vérifie que `git status` est propre et que `git diff <branche>-before-split` est vide. Sinon, corrige avant de continuer, ou ⏸ si tu n'y arrives pas.
9. ⏸ avec le bilan, et propose d'ouvrir la PR. C'est là que je lis le code, pour la première fois :
   - en premier, le problème de départ et l'avant/après, en quelques phrases qui se comprennent sans relire la conversation ;
   - ce qui est livré, avec la raison de ce qui ne va pas de soi, le résultat des derniers checks, et `simplify` s'il a été sauté ;
   - ce qui a changé dans le comportement depuis mon essai (`simplify`, review, fusion de la branche cible), donc ce qu'il faut réessayer, ou que rien n'a changé ;
   - le guide de lecture, commit par commit et dans l'ordre : le hash de chacun, ce qu'il faut y regarder, ceux à survoler et ceux à lire ensemble. Dis lesquels montrent la direction (la structure et les ajouts, chacun avec son besoin), en signalant les ajouts que le plan ne prévoyait pas. Si les commits n'ont pas pu être redécoupés, guide-moi dans le diff final (`git diff origin/<branche cible>...HEAD`), par intention. Ouvre le premier commit à côté si l'app le permet ;
   - les points à discuter que tu as corrigés sans attendre ma décision, chacun avec le hash de son commit, la situation qui le déclenche et ce que change la correction ;
   - les points à discuter qui restent, de la review ou vus en route, chacun avec la situation qui le déclenche et ce que coûterait sa correction, en disant lesquels sortent du périmètre : ceux-là ne se font, ou ne deviennent une tâche, que si je le demande. Pour une amélioration de qualité hors du périmètre que tu recommandes, donne aussi son gain et suggère de la faire maintenant ou de créer une tâche, selon [SKILL.md](SKILL.md) ;
   - les remarques de la review que tu écartes, chacune avec la raison ;
   - le titre de la PR et sa description en entier, selon mes instructions globales (le titre seul quand elles ne prévoient pas de description), pour que mon accord porte sur ce texte précis ;
   - en dernier, le bloc « Tâches créées » de [SKILL.md](SKILL.md) avec toutes celles de la session, y compris pour un point important de la review qui sort du périmètre.
10. Une retouche que je demande à ma lecture fait un commit à part, pour que je ne relise qu'elle, jamais un `amend` : `git commit --fixup=<hash>` du commit qu'elle corrige, ou un commit normal si elle n'en corrige aucun ou si la branche est déjà poussée. Elle passe les checks du projet. ⏸ ensuite avec son hash et ce qu'elle change, sans refaire tout le bilan, sauf si ma demande donne déjà l'accord pour pousser ou ouvrir la PR et que le titre et la description de la PR restent justes.
    Mes retouches se relisent toutes ensemble, une seule fois : attends mon accord pour pousser ou ouvrir la PR, puis suis le tableau du point 7 avant de pousser, en partant du dernier commit qui les précède. Si cette relecture amène un commit ou un point à discuter, ⏸ avec le hash et l'effet du commit, ou le point à trancher : mon accord ne les couvrait pas.
11. Après mon accord pour pousser ou ouvrir la PR, et avant le premier push, fonds les retouches dans leurs commits :

    ```sh
    git branch -f <branche>-before-split
    git rebase --autosquash "$(git merge-base origin/<branche cible> HEAD)"
    ```

    - En cas de conflit, annule le rebase (`git rebase --abort`) et réunis les retouches en un seul commit à la fin de la branche, avec un vrai message.
    - Vérifie que `git diff <branche>-before-split` est vide avant de pousser, puis supprime cette sauvegarde une fois la branche poussée.
