# Anti-slop : brasserie-entre-nous / portfolio (23/12/2026)

Impeccable 4.13.20 (total / slop / défauts distincts) : avant 83 / 52 / 28 ; après 40 / 19 / 18.

## Changements
- Texte : « lisible et généreuse », « sans détour », « sans chichi », la chute « On vient pour le plat… » et la triade du manifeste retirés ; CTA précisés ; titre « La maison et l'équipe » corrigé (aucune équipe sur le site) ; méta terrasse et 404.
- UI : surtitres retirés (6), capitales espacées passées en casse de phrase (libellés, bandeau, noms de plats), pastilles de services en liste.
- Mouvement : rebonds remplacés (CSS et GSAP) ; bandeau fixe (état et jours seuls à 390 px) ; flottement et pastille « attrapez-moi » joués une fois (texte circulaire qui se chevauchait corrigé).
- Qualité : texte 13 px minimum, interlignage des légendes 1,3, mention « 301 avis » en encre sur paille.

## Signalements gardés
- italic-serif-display : italique d'accent, signature du gabarit. cream-palette : palette protégée.
- cramped-padding : mot « À table ! » rogné volontairement ; table de tirages à bord perdu.
- low-contrast au survol : remplissage en `::before` (vérifié au navigateur, lisible) ; #efe8da sur #ef5e47 : même remplissage des boutons clairs ; #edcac2 : mot géant « Avis » décoratif (aria-hidden).
- Boutons en capitales : typographie du gabarit.

## Faits
Aucune correction : horaires, prix et services conformes à `data/restaurants/brasserie-entre-nous/donnees.json`.
