# Anti-slop : stubla portfolio (25/12/2026)

## Mesure Impeccable 4.13.20 (dist/stubla/portfolio)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 85 | 38 | 47 | 11 |
| après | 83 | 38 | 45 | 10 |

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/data/site.ts (mission, accueil) | Notre mission : offrir des solutions juridiques personnalisées dans les domaines du droit fiscal et du droit patrimonial, pour les entreprises, actionnaires, dirigeants d’entreprise, investisseurs, héritiers et légataires. | Pour les entreprises, actionnaires, dirigeants d’entreprise, investisseurs, héritiers et légataires. |
| src/data/site.ts (planification) | Notre cabinet vous accompagne dans le cadre de toute planification patrimoniale et successorale, pour la protection, la structuration et la transmission de votre patrimoine tant privé que professionnel. | Toute planification patrimoniale et successorale, pour la protection, la structuration et la transmission de votre patrimoine tant privé que professionnel. |
| src/data/site.ts (transmission) | Un accompagnement personnalisé pour toute cession, reprise et transmission d’entreprises, pour les entreprises, les actionnaires et les dirigeants. | Cession, reprise et transmission d’entreprises, pour les entreprises, les actionnaires et les dirigeants. |

## UI
- `src/styles/base.css` : `p.t-m { line-height: 1.3 }` (situations des pages matière, 1,15 sur plusieurs lignes).
- Boucles : aucun `repeat: -1`, `setInterval` ni animation CSS infinie ; `gsap.ticker` ne sert qu'au défilement Lenis (et à un préchargeur absent de la mise en page). Aucun mouvement de repos.

Fichiers de src touchés : `src/data/site.ts`, `src/styles/base.css`.

## Signalements gardés
- `cream-palette` : craie, palette protégée. `repeating-stripes-gradient` : la couture, signature du concept.
- `cramped-padding` : sections dont le retrait est porté par `.wrap` ; étiquettes de la couture (boutons bord à bord voulus).
- `gray-on-color` : brume sur pétrole, même famille, environ 7:1. `low-contrast` sur `.portes` : le détecteur lit le dégradé à deux moitiés ; chaque texte est sur sa moitié.
- Points médians de l'aperçu des portes, étiquette ocre posée sur la couture, flèches des boutons de côté (elles indiquent le sens) : DA et fonction.
- Phrases du cabinet « nous vous conseillons, vous assistons et vous défendons » et honoraires : voix du cabinet et conditions, inchangées.

## Contrôles
Build vert (19 pages). Contrôle métier : seule ALERTE « préférentiel », antérieure et justifiée (terme de l'annuaire, ETAT.md). Captures 1440 et 390 (accueil, transmission) : aucun débordement, mise en page inchangée ; les images différées absentes en pleine page sont un artefact de capture. Aucun fait ajouté. Non commité.
