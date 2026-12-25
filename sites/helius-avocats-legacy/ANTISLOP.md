# Anti-slop · Helius Avocats · legacy (24/12/2026, avocat-v3)

## Mesure Impeccable 4.13.20 (`dist/helius-avocats/legacy/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 0 | 0 | 0 | 0 |
| après | 0 | 0 | 0 | 0 |

## Textes réécrits (retraits seulement)
| fichier | avant (mot pour mot) | après |
|---|---|---|
| `src/data/site.ts` (Consultance ; accueil et Nos compétences) | nos compétences, notre expérience et nos relations afin de | nos compétences et notre expérience afin de |
| `src/data/site.ts` (Droit immobilier) | Il compte parmi les branches les plus anciennes du droit mais fait preuve d’une étonnante modernité en s’adaptant inlassablement aux exigences de son temps. | Il compte parmi les branches les plus anciennes du droit. |
| `src/data/site.ts` (Droit communal) | C’est un domaine pluridisciplinaire en évolution constante. | C’est un domaine pluridisciplinaire. |
| `src/pages/notre-cabinet.astro` | Hautement concernés par la mise en œuvre des politiques publiques | Concernés par la mise en œuvre des politiques publiques |

« et nos relations » : élément non vérifiable (déontologie § 2), déjà noté dans `donnees.json` et retiré de la variante awwwards ; les variantes sont alignées.

Fichiers de `src/` touchés : `data/site.ts`, `pages/notre-cabinet.astro`. UI, faux contenu, styles : aucun changement.

## Contrôles
- Boucles de repos (`gsap.ticker`, `repeat: -1`, `wrap`, `setInterval`, `infinite`) : aucune ; seule entrée, la porte (une fois, 1,35 s avec le délai).
- Capitales espacées, flèches, dégradés de texte, ombres : aucun trouvé par grep.
- Contrôle métier après build : 7 ALERTE « titre en question », sur des titres non modifiés ici (jugées ci-dessous) ; liens avocats.be en 200.
- Accueil et Nos compétences à 1440 et 390 : site reconnaissable, débordement 0, erreur de page 0.

## Gardé
- Titres en question de la FAQ et de la vie privée : questions du cabinet sur des sujets généraux ; aucune ne s’adresse à une personne en difficulté (« Existe-t-il une aide pour les personnes aux faibles ressources ? » est à la troisième personne).
- « Engagement, innovation, intégrité. » : devise du cabinet (`donnees.json`, `baseline`).
- « Dès le premier entretien, nous examinons avec vous toutes les voies possibles… » (accueil et FAQ), « déontologie exigeante » : voix du cabinet.
- Porte du hero, bleu ardoise, Questrial et Figtree : DA déclarée dans `DESIGN.md`.
