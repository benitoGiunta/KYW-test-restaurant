# Passe anti-slop · Derenne & Associés · awwwards

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 0 | 0 | 0 | 0 |
| après | 0 | 0 | 0 | 0 |

## Textes réécrits (retraits de formules, aucun fait ajouté)
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/data/site.ts | notre cabinet vous accompagne avec rigueur et engagement pour anticiper | notre cabinet vous accompagne pour anticiper |
| src/data/site.ts | Notre cabinet s’engage à évaluer précisément votre dossier et à vous accompagner à chaque étape | Notre cabinet évalue votre dossier et vous accompagne à chaque étape |
| src/data/site.ts | Chez Derenne & Associés, nous conseillons et représentons particuliers, entrepreneurs et entreprises pour la gestion de tous leurs contrats | Nous conseillons et représentons particuliers, entrepreneurs et entreprises pour la gestion de leurs contrats |

Fichier de `src/` touché : `src/data/site.ts` seul. Dist modifié : `matieres/index.html`.

## Passe manuelle
- Capitales espacées, flèches, sur-titres, ombres, halos, dégradés de texte, faux contenu : aucun trouvé.
- Boucles : `gsap.ticker` ne sert qu'à Lenis (défilement) et au loader non utilisé ; l'impulsion de repos (`lien.ts`) joue une fois, sans `repeat`, et ne se réarme qu'après une interaction.

## Gardés
- Le fil à noeuds, les trois mots en escalier, « La faute, Le lien, Le dommage » et « Lien rompu » (concept, DESIGN.md).
- « Éviter le procès est notre souci constant », les quatre temps de la mission, « à chaque étape » : mots du cabinet, concrets.

## Contrôles
Build OK ; accueil et Matières à 1440 et 390 : 0 débordement, 0 erreur ; contrôle métier : 0 ALERTE.
Faits corrigés : aucun.
