# Rapport : d07

Concept : en panne, le site commence par le symptôme et répond par ce qu'on vérifie, ce qu'on évite et le numéro.

## QA (phase 3)
- Corrigé : CLS mobile 0,244 (police condensée) ramené à 0,013 (accueil) et 0,006 (dépannage) par des replis métriques et le préchargement de la graisse 700.
- Corrigé : accent de « DÉPANNAGE » (mot géant) coupé.
- Corrigé : onglet vertical sans marge interne (« 18h00 » collé à « DEVIS »).
- Corrigé : cédille du titre orange restée grise (clip-path trop serré).
- Audit : 0 FAIL ; avertissements de phrases répétées (fiches de symptômes), robots.txt et sitemap propres au site complet.
- Faux positifs : « focus invisible » sur la radio (le contour est porté par le libellé) ; la page 404 contrôlée par l'agent captures est celle de la racine `dist/`, pas celle du gabarit.
- Après correction, seuls l'accueil et dépannage ont été remesurés (CLS) ; pas de nouveau passage axe complet.

## Placeholders
- Consignes par symptôme (marquées à l'écran) ; certifications « à confirmer ».
- Champs de `nonProuves` dans `src/data/site.ts` (slogan, rayon, urgence, entre autres) : non affichés ou marqués.

## Ce qui manque
- Validation des consignes et des droits photos par le client ; plages d'urgence ; envoi réel du formulaire.

## Leçons structurelles
- En vertical-rl, `padding-block` agit horizontalement : utiliser `padding-inline`.
- Une police condensée sans repli métrique fait passer la navigation mobile sur deux lignes (CLS).
- Un clip-path de révélation sur du texte doit déborder en haut et en bas (cédille, accents).
