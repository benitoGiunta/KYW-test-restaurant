# Anti-slop : bouvier-avocats, portfolio (25/12/2026, avocat v3)

## Mesure Impeccable 4.13.20
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 25 | 10 | 15 | 6 |
| Après | 20 | 10 | 10 | 5 |

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/rendez-vous.astro | Le premier échange se fait de préférence par téléphone : la consultation est fixée pendant l’appel. | Le premier échange se fait de préférence par téléphone. La consultation est fixée pendant l’appel. |

## Fichiers de src touchés
- `src/pages/rendez-vous.astro` : chute à deux-points retirée du chapô.
- `src/styles/base.css` : crans de la roue à interligne 1,3 en petit corps (signalement `tight-leading`) ; les grands crans de la roue tournante restent à 1,2.

## Signalements gardés
- `repeating-stripes-gradient` (9) : arc à crans, rappel de la roue déclaré dans DESIGN.md (signature).
- `cramped-padding` sections `entete`, `scene`, `section` (10) : faux positif, fonds pleine largeur ; texte mesuré à 16 px (390) et 96 px (1440) du bord.
- `border-accent-on-rounded` (1) : soulignement de l'onglet actif, rayon de 3 px invisible ; DA.

## Autres contrôles
- Mouvement de repos : aucun (`gsap.ticker` = Lenis et chargeur qui se retire ; `wrap` = bouclage de la roue au geste ; ni `repeat: -1`, ni `setInterval`, ni animation CSS infinie).
- Ni question à une personne en difficulté, ni note de travail, ni flèche décorative, ni capitales espacées ; voix du cabinet et FAQ reprises telles quelles.
- Aucun fait modifié. Palette, polices, mise en page et concept inchangés.
- Contrôle métier après le build final : 3 alertes « préférentiel », comme relevé dans DESIGN.md (terme des fiches d'annuaire de Thibault, Geoffroy et Henri) ; liens avocats.be en 200.
- Captures accueil, rendez-vous et cabinet à 1440 et 390 : pas de débordement, rien de cassé.
