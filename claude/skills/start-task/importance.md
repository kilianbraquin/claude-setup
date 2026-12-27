# Importance d'un constat

La gravité que donne `code-review` ne se reprend pas telle quelle : il préfère en signaler trop, et un déclencheur rare n'y baisse pas la gravité. Reclasse chaque constat, une fois vérifié dans le code, avec trois questions :

1. **Est-ce que ça arrive vraiment ?** Nomme la situation réelle qui le déclenche : qui fait quoi, avec quelles données. « Si la valeur était nulle » n'en est pas une tant que rien ne montre qu'elle peut l'être. C'est la situation d'un utilisateur plausible du produit, pas forcément la mienne : qu'elle n'arrive pas dans mon usage ou mes données ne la rend ni rare ni irréelle.
2. **Qu'est-ce que ça provoque ?** Une donnée perdue n'a pas le poids d'un affichage imparfait.
3. **Que coûte la correction ?** Compare la complexité qu'elle ajoute au code au problème qu'elle évite.

Un constat de qualité (duplication, nom trompeur, code inutile) n'a pas d'effet pour l'utilisateur : aux deux premières questions, réponds par ce qu'il coûtera au prochain changement. Nomme ce changement et ce qu'il obligera à faire, comme corriger la même erreur à cinq endroits ou se tromper de concept à cause d'un nom.

| Niveau | Quand |
| --- | --- |
| **Important** | confirmé, et arrive en usage normal, ou rare mais grave (données perdues ou fausses, sécurité) ; pour la qualité, un changement probable coûtera plus cher ou risque d'introduire un bug |
| **À discuter** | réel, mais peu fréquent ou coûteux à corriger ; ou grave mais pas confirmé |
| **Écarté** | rare et sans gravité, sans situation réelle à nommer, ou correction pire que le problème ; pour la qualité, une préférence de style ou une abstraction « au cas où » |

- Un constat non confirmé n'est jamais important : dis ce qui permettrait de le confirmer.
- Entre deux niveaux, prends le plus bas : un faux « important » fait perdre confiance dans les vrais.
- Une liste sans aucun point important est un résultat normal.
