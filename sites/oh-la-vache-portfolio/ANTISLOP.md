# Anti-slop, Oh la Vache ! (portfolio), 23/12/2026

Impeccable 4.13.20 : avant 70 signalements (45 slop, 17 distincts) ; après 27 (8 slop, 11 distincts).

## Changements
- Texte : h2 « Dehors, tout simplement », CTA « Toute l'histoire », chute à deux-points de la carte, 404, mentions hésitantes sur l'ouverture, lignes « Terrasse : oui ».
- UI : eyebrow « La maison » retiré ; capitales espacées retirées (boutons, bandeau, pied de page, « fermé ») ; pastilles de la terrasse en liste.
- Mouvement : bandeau défilant fixé (adresse et réservation masquées sous 600 px), badge fixe, flottement des objets limité à un cycle, rebonds remplacés par une décélération.
- Qualité : `--c-corail-ink` #c9432d → #b53a26 (même famille, AA) ; interlignage des repères 1,35.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.

## Signalements gardés
- `cream-palette`, `italic-serif-display` : palette et italique d'accent de la direction artistique.
- `cramped-padding` : sections pleine largeur, contenu inséré par `.wrap` (faux positif).
- `low-contrast` au survol (#1f1a17 sur #1f1a17) : remplissage corail en `::before` masqué au repos (faux positif probable).
- `low-contrast` 2,7:1 lin sur corail : aucun texte visible avec ce couple au navigateur (6 captures).
- `low-contrast` 4,0:1 : mot géant « Grill » décoratif, `aria-hidden`, grand corps (seuil 3:1).
- `tight-leading` 1,05 : slogan du hero en titrage display.
- Taches qui « respirent » en boucle : signature déclarée dans DESIGN.md (absentes en mouvement réduit).
- Noms des plats en capitales : typographie de la carte du gabarit ; texte circulaire du badge idem.
