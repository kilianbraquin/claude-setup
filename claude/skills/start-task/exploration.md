# Exploration

Le but est de trancher une question, pas de livrer du code. Après le cadrage, un seul arrêt est prévu, sur la réponse.

Une question sur le rendu d'une interface n'est pas une exploration : dis-le au cadrage et propose une implémentation qui commence par le design.

1. **Question :** au cadrage, formule la question à trancher et ce qui suffira pour y répondre.
2. **Recherche :** lis le code et la documentation, et fais des essais si lire ne suffit pas, sans rien committer. Un essai qui écrit dans un dépôt se fait dans le worktree de la tâche, jamais dans le checkout principal : entres-y d'abord si le cadrage ne l'a pas fait. Arrête-toi dès que la réponse est claire.
3. **Réponse :** ⏸ avec, dans cet ordre :
   - ta recommandation et sa raison ;
   - les autres options qui tiennent, chacune avec ce qu'elle coûte, dont ne rien faire si c'en est une ;
   - ce que tu as vérifié et ce que tu supposes ;
   - s'il y a quelque chose à réaliser, la question de continuer ici ou dans une nouvelle tâche.
4. **Suite :** une fois que j'ai tranché, note le choix en `**Décision :**` dans la tâche Hopla et supprime les essais. Pour continuer ici, adapte le titre de la tâche, prépare le worktree, le nom de sa branche et les dépendances, puis suis [implementation.md](implementation.md) sans refaire le cadrage. Sinon, crée la nouvelle tâche s'il en faut une, puis propose de conclure celle-ci.
