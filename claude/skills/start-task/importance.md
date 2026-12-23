# Importance d'un constat

La gravité que donne `code-review` ne se reprend pas telle quelle : il préfère en signaler trop, et un déclencheur rare n'y baisse pas la gravité. Reclasse chaque constat, une fois vérifié dans le code, avec trois questions :

1. **Est-ce que ça arrive vraiment ?** Nomme la situation réelle qui le déclenche : qui fait quoi, avec quelles données. « Si la valeur était nulle » n'en est pas une tant que rien ne montre qu'elle peut l'être.
2. **Qu'est-ce que ça provoque ?** Une donnée perdue n'a pas le poids d'un affichage imparfait.
3. **Que coûte la correction ?** Compare la complexité qu'elle ajoute au code au problème qu'elle évite.

| Niveau | Quand |
| --- | --- |
| **Important** | confirmé, et arrive en usage normal, ou rare mais grave (données perdues ou fausses, sécurité) |
| **À discuter** | réel, mais peu fréquent ou coûteux à corriger ; ou grave mais pas confirmé |
| **Écarté** | rare et sans gravité, sans situation réelle connue, ou correction pire que le problème |

- Un constat non confirmé n'est jamais important : dis ce qui permettrait de le confirmer.
- Entre deux niveaux, prends le plus bas : un faux « important » fait perdre confiance dans les vrais.
- Une liste sans aucun point important est un résultat normal.
