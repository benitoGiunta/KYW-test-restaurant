# RAPPORT : sushi-world-namur-portfolio (phase 3, QA)

## Corrections (vérifiées par axe 1440 sur 6 pages + capture du bas de /maison/)
- Contraste du pied (`.footer .muted`, 2,21:1 sur fond noir) : couleur dérivée du fond clair, axe OK.
- Deux `contentinfo` (footer maison + footer KYW) : le pied maison devient `<section aria-label>`.
- `aria-label` interdit sur les `span` du SplitText : `aria: 'none'` dans `src/engine/reveal.ts`.
- Note du pied KYW : couleur renforcée (`.kyw-footer .kyw-footer__note`), 4,36:1 corrigé.

## Résultat final
- Axe : 0 violation sur carte, livraison, maison, réservation ; accueil : 1 faux positif (étiquette « rolls », texte #fff3f9 sur #0b0b0b mesuré en vrai, axe lit un masque SplitText en cours d'animation).
- 404 : le serveur de test sert 404.html sous /nope/ avec chemins relatifs, CSS non chargé : le 4,36:1 résiduel vient de là, pas du build.
- Aucun débordement horizontal, 0 erreur de page. Build OK.

## Non traité
- Cibles tactiles 404 (1), survol par la couleur seule sur quelques liens (WARN), pas de robots.txt (maquette noindex), phrases répétées (données de la carte).

## Placeholders
Histoire locale, statut franchise, prix Namur, zone de livraison, lien Zenchef, dimanche (« fermé, à confirmer »), mention e-mail « adresse générale de l'enseigne ».

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/sushi-world-namur.md.
