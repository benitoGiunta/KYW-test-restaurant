# ANTISLOP stubla-awwwards (avocat-v3, 25/12/2026)

## Mesures (Impeccable 4.13.20, dist/stubla/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 1 | 0 | 1 | 1 |
| après | 0 | 0 | 0 | 0 |

## Changements
- Qualité : bouton désactivé du formulaire (sans JS) au survol, texte #0f3440 sur #3f5861 (1,8:1) ; il reste en #f6f6f2.
- Mouvement (WCAG 2.2.2) : balayage d'entrée + dérive de repos duraient 6,0 s (1440) et 5,9 s (390) ; dérive après balayage écourtée, dernier changement mesuré à 4,7 s et 4,9 s. Signature inchangée.
- Faux contenu : aucun trouvé.

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/index.astro | Choisissez la matière qui correspond à votre question. | (retiré) |
| src/pages/404.astro (meta description) | à Namur : retrouvez les matières | à Namur. Retrouvez les matières |

## Fichiers de src touchés
src/styles/site.css, src/motion/lumiere.ts, src/pages/index.astro, src/pages/404.astro

## Gardés
- Ombres des moulures, reflet de la frise : concept « lumière rasante ».
- « offrir des solutions juridiques personnalisées », « Un accompagnement personnalisé », « avec diligence et confidentialité » : mots du cabinet.
- Alerte métier « préférentiel » (fiche de Fatmir Stubla) : terme de l'annuaire selon src/data/site.ts, inchangé.

## Contrôles
Build OK ; 1440 et 390 (accueil, rendez-vous) : aucun débordement ni erreur de script ; contrôle métier : aucune ALERTE nouvelle.
