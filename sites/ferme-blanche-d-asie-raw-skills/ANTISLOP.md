# Anti-slop · ferme-blanche-d-asie-raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20 (dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 35 | 18 | 17 | 13 |
| après | 27 | 10 | 17 | 5 |

## Changements
- UI : 8 surtitres (eyebrows) retirés sur les 5 pages ; capitales espacées retirées des libellés (domaine : salles ; infos : tableau et « Bon à savoir »).
- Texte (7) : chapo accueil (reprend « Cuisine chinoise à Malonne, près de Namur », chute à deux-points retirée) ; « Le menu découverte en cinq plats » ; « Avis de nos clients » ; « Voir le domaine et ses salles » ; h1 domaine « Une ferme blanche et son kiosque » (triade) ; « Salles privées pour les fêtes et les grands repas » ; 404 sans la chute « Le plateau, lui, tourne toujours ».
- Qualité : libellés du plan d'accès passés de 15 à 17 unités SVG (environ 14 px à 390).
- Faux contenu : rien à retirer (avis sourcés, plan déjà étiqueté « schéma illustratif », aucun formulaire).
- Faits : aucun changé.

## Signalements gardés
- `cramped-padding` (15) : sections pleine largeur, contenu dans `.cadre` avec marges ; faux positif.
- `cream-palette` (5) : palette du lieu protégée (DESIGN.md).
- `repeating-stripes-gradient` (5) : cernes du plateau tournant sur le wengé, matière du concept (doute : gardé).
- `wide-tracking` (2) : l'Anneau de noms de plats (signature, texte décoratif `aria-hidden`).

## Gardé aussi (doute entre tell et identité)
- Pastilles numérotées (services, espaces, jours) : composant déclaré au DESIGN.md.
- Texte de l'Anneau sous 13 px sur mobile : décoratif, les noms figurent ailleurs.

## Contrôles
Build et `verifier-livraison.mjs` OK ; captures 1440 et 390 des 5 pages, sans débordement ni erreur console ; 390 → 800 → 390 OK sur l'accueil. Rien commité.
