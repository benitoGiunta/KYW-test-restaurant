# Anti-slop : wok-de-jin / portfolio (Impeccable 4.13.20)

| | total | slop | défauts distincts |
|---|---|---|---|
| Avant | 87 | 52 | 21 |
| Après | 35 | 13 | 13 |

## Changements
- Texte : lead des tarifs (contradiction « un seul prix » / « le tarif change »), intertitres « Les tarifs du buffet », « Horaires », « En famille ou en groupe », « Vérifier un créneau », CTA « Réserver une table ».
- UI : eyebrows retirés (« Le buffet », « Cuisine ouverte », « Erreur 404 ») ; libellés en casse de phrase ; rebonds remplacés par une décélération.
- Boucles : bandeau d'état fixe (mobile : état seul) ; flottement et vapeur joués une fois ; pastille « attrapez-moi » immobile.
- Faux contenu : le formulaire annonce qu'il n'envoie rien et ne réserve pas de table.
- Qualité : cibles 44 px (héros mobile à la même hauteur), `--c-corail-ink` #c9432d → #b83a26 (AA), débordement de 10 px à 390 px sur l'accueil corrigé, « Fermé, prochain service » (au lieu de « Fermé aujourd'hui » après le dernier service).

## Signalements gardés
- `italic-serif-display` (6) : italique d'accent Zodiak, typographie protégée.
- `cream-palette` (7) : lin rosé #f4e9de, palette du DESIGN.md.
- `cramped-padding` (12) : sections et pied de page pleine largeur, le retrait est porté par `.wrap` ; mot géant rogné.
- `low-contrast` survol (7) : faux positif, le fond `::before` est visible au survol (vérifié au navigateur).
- `low-contrast` 2,8:1 (3) : faux positif probable (`.btn--lin` sur bordeaux) ; aucun texte lin sur corail trouvé au navigateur sur l'accueil.
- Capitales des boutons : style d'affiche du gabarit, gardées (doute entre tell et identité).

## Faits
Aucun fait corrigé (tarifs et horaires conformes à `data/restaurants/wok-de-jin/donnees.json`).
