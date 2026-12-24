# Rapport · d12-maison-thermique

**Concept** : cochez ce que vous voulez isoler, la coupe de la maison le cerne et la demande de devis se compose.

## QA (phase 3)
- Audit : 0 FAIL, 3 WARN (phrase « Postes visibles : murs et bardage. » sur deux réalisations qui montrent les mêmes postes ; robots.txt et sitemap non vus car l'audit les cherche à la racine du serveur, ils existent dans le `dist` du gabarit).
- Six pages dont la 404 du gabarit, à 1440 et 390 px : 0 violation axe sérieuse, CLS 0, aucun débordement, 0 erreur console. LCP mobile de l'accueil 1052 ms (audit de build).
- Clavier : tout est atteignable ; le focus des cases se voit (contour et trait sur la carte ; la case native transparente est signalée à tort par l'audit).
- Corrigé : le nom de l'entreprise dans l'en-tête ne réagissait ni au survol ni au focus.
- La « 404 » de `QA-build.md` (contraste du pied KYW, lien de 20 px de haut) est la page `dist/404.html` de la racine du dépôt, pas celle du gabarit : non traitée ici.

## Placeholders
- Information TVA à taux réduit et textes marqués `illustratif` (méthode, aides, légendes de réalisations) : étiquette « exemple » visible.

## Ce qui manque
- Communes, années et descriptions des chantiers ; photos propres à chaque poste (sols et combles n'ont que la vignette de coupe) ; avis clients ; agrégations ou certifications.

## Leçons structurelles
- Un choix d'ouverture partagé entre les pages (cases, état, bouton) tient lieu de parcours de conversion sans dépendre du défilement.
- En mobile, des cases en 2 x 2 gardent dessin, choix et bouton dans un écran de 390 x 844.
