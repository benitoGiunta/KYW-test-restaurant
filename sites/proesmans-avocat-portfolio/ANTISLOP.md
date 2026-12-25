# Anti-slop · Proesmans Avocats, portfolio (24/12/2026)

## Mesure Impeccable 4.13.20 (`dist/proesmans-avocat/portfolio/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 32 | 18 | 14 | 6 |
| après | 30 | 18 | 12 | 5 |

## Changements
- Texte : « Pour les deux publics » devient « Solutions » (le site du cabinet ne range ces solutions d'aucun côté et la page Particuliers ne liste que la médiation ; REVUE-2 F2-1) ; « Une première question : particulier ou entreprise ? » remplacée par une consigne ; note du formulaire raccourcie (elle répétait la mise en garde) ; « Numéro d'entreprise (BCE) » au singulier.
- UI : pastilles-surtitres « Famille », « Entreprise » et « Erreur 404 » retirées (elles redisaient le titre) ; le point médian des aperçus reste collé au mot précédent ; interligne des listes de missions 1,15 → 1,3.
- Faux contenu : aucun trouvé.
- Boucles : `gsap.ticker` sert au défilement Lenis et à un préchargeur absent du HTML (aucun mouvement au repos) ; pas de `repeat: -1`, `setInterval` ni animation CSS infinie.

## Signalements gardés
- `cream-palette` (9) : craie de la palette protégée.
- `repeating-stripes-gradient` (9) : la couture en pointillé, signature du concept.
- `cramped-padding` (12) : faux positif, le retrait est porté par le `.wrap` intérieur (vérifié à 390 px sur l'accueil, les deux parcours et la 404 ; les autres pages partagent le même composant).
- Pastille « Solutions » sur la ligne de partage : titre du bloc posé sur la couture, pas un surtitre.

## Laissé hors périmètre
- REVUE-2 F2-2 (marche dans l'aplat au survol d'une porte) : défaut de mise en page, à traiter par la correction.

Textes repris du cabinet inchangés. Contrôle métier sans ALERTE après build ; captures 1440 et 390 sans débordement ni erreur.
