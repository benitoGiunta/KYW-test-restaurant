# Anti-slop : huet-duvivier, portfolio (25/12/2026)

## Mesure Impeccable 4.13.20 (dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 29 | 14 | 15 | 6 |
| après | 29 | 14 | 15 | 6 |

Les signalements restants sont gardés (voir plus bas) : les deux changements ne sont pas vus par le détecteur.

## Changements
- UI : rebond `back.out(3)` du repère de la roue remplacé par l'easing de sortie du site (`ease.out`), même amplitude.
- Texte : surtitre de la 404 retiré. Aucun autre texte réécrit.

| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/404.astro | « Erreur 404 » | (supprimé ; le titre « Page introuvable » reste) |

Fichiers de src touchés : `src/components/Roue.astro`, `src/pages/404.astro`.

## Gardé
- Phrases du cabinet, mot pour mot sur son site (R-37) : « Une structure familiale, à taille humaine, portée par la transmission. », « Transparence dès le premier échange. », « Un accompagnement ciblé, du premier conseil à la procédure. »
- `repeating-stripes-gradient` (13) : arc à crans, motif de la roue (DA).
- `cramped-padding` (14) : faux positif, le retrait est porté par `.wrap` à l'intérieur des sections.
- `undersized-ui-text` 8,8 px : faux positif, mesuré à 17,6 px (390) et 26 px (1440).
- `border-accent-on-rounded` : soulignement de la page courante dans la navigation, rayon de 3 px.
- Boucles : `gsap.ticker` sert au défilement Lenis et au chargeur (retiré à 100 %) ; aucun mouvement de repos sans fin.

## Contrôles
- Build : passe. Captures 1440 et 390 (accueil, cabinet, 404) : pas de débordement ni d'erreur console, roue fonctionnelle (2 / 17).
- Contrôle métier : une seule ALERTE « préférentiel », déjà justifiée (fiche annuaire de Me Duvivier) ; aucune nouvelle.
