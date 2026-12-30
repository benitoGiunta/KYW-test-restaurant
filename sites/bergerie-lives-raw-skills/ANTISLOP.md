# Anti-slop · La Bergerie de Lives (raw-skills) · 30/12/2026

## Mesure Impeccable 4.13.20 (dist/bergerie-lives/raw-skills)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 32 | 21 | 11 | 17 |
| après | 20 | 12 | 8 | 7 |

## Changements
- UI : 11 surtitres retirés (capitales espacées) ; « Téléphone » et titres du pied en casse de phrase ; halo `text-shadow` du h1 retiré ; `overflow-x: clip` retiré de `html`.
- Texte (15) : titres-slogans remplacés par le contenu réel (« Trois portes… », « le oui se dit dehors », « Du bois aux murs… », « Travailler au vert », « du jardin à la table ») ; « aux portes de » remplacé ; triade de L'esprit et chute à deux-points « Autour : » réécrites. « Domaine de la Bergerie » (ex-surtitre) passe dans la ligne d'adresse, « Erreur 404 » dans le chapeau.
- Qualité : contour de focus en tuile claire sur fonds anthracite ; survol des liens sur pierre en #6f3a27 (même famille) ; nom et nav d'en-tête à 44 px.
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Contrôles
Build et `verifier-livraison.mjs` OK. 6 pages à 1440, 390 et 768 px, plus 390 → 800 → 390 : aucun débordement, aucun texte sous 13 px, aucune erreur console. Captures en mouvement réduit ; en-tête compact vérifié à 390.

## Signalements gardés
- `cream-palette` (6) : palette du lieu, protégée.
- `repeating-stripes-gradient` (6) : meneaux de la verrière, signature du DESIGN.md (et vitre de la 404).
- `cramped-padding` (8) : faux positifs, sections pleine largeur à retrait porté par `.wrap` et gouttière des carreaux (meneau).
- Gardés : titre 404 « Cette vitre ne donne sur rien » et « Une bergerie de pierre et de verre » (concept de la verrière) ; flèches de liens externes déjà en SVG ; vitre éclairée au survol (interaction signature).
- Non traité : `og.png` inchangé.
