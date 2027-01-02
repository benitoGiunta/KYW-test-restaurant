# Test de la correction approche 8 (02/01/2027)

Demande du porteur : intégrer les 21 améliorations proposées après le test de l'approche 7, réduire la consommation par
l'organisation, tester sur 3 autres sites. Sites hors campagne raw-skills-3 : gecko-thai/portfolio,
la-cittadella/awwwards, pizzeria-treviglio/legacy. Artefact : https://claude.ai/artifact/NuGug7WYV9tUvwq9LHBmwD

## Mesure (jetons lus dans les transcriptions, coût au tarif public Sonnet)

| Agent | Réponses | Contexte relu | Coût estimé |
| --- | --- | --- | --- |
| v7 brasserie-du-quai/portfolio | 20 | 3,24 M | 2,67 $ |
| v7 partage/raw-skills | 17 | 2,33 M | 1,94 $ |
| v7 chez-guillaume/awwwards | 17 | 2,53 M | 1,63 $ |
| v8 gecko-thai/portfolio | 10 | 0,90 M | 1,38 $ |
| v8 la-cittadella/awwwards | 8 | 0,68 M | 0,72 $ |
| v8 pizzeria-treviglio/legacy | 11 | 1,05 M | 0,91 $ |

Moyenne : 18 → 10 réponses, 2,08 $ → 1,00 $ par site (sites différents : ordre de grandeur). Contexte de départ 111 k → 55 k.
Préparation côté machine (captures, parcours, dossier) : ≈ 3 min par site, 0 jeton.

## Qualité

3 revues complete, marqueur accordé ×3, 11 problèmes corrigés (1 bloquant, 4 importants, 6 mineurs), 0 brouillon restant,
anti-slop sans hausse. gecko-thai : 2 importants visibles seulement sur iPad portrait (bords à 834 px, menu sur deux lignes).

## Incidents

- Premier essai lancé avec la définition d'agent chargée au démarrage de la session (approche 7) : travail annulé
  (sites remis à l'état commité), relancé avec les consignes de l'approche 8 dans le message.
- Parcours : blocage des requêtes externes gardé après les formulaires, polices comptées comme erreurs JS (corrigé).
- pizzeria-treviglio : formulaire passé en mailto généré en JavaScript, non vu par le contrôle (amélioration 2 de l'artefact).

Non publié : en attente de l'accord du porteur.
