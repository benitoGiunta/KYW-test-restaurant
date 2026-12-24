# Rapport · d10-deux-etats

Concept : le passage d'un état du chantier au suivant prouve le travail ; deux tirages qu'on fait basculer.

## Données d'exemple
- Paires, titres et textes des réalisations : à confirmer par le client (marqués à l'écran) ; aucune légende « Livré ».

## Ce qui manque
- Confirmation que chaque paire montre bien le même chantier.
- Originaux de meilleure définition (les portraits portaient cadre blanc et filigrane, recadrés).
- Envoi réel du formulaire.

## QA (22/12)
- Audit : 0 FAIL, 6 WARN (phrases répétées des actes ; robots et sitemap, faux positifs sous `base`).
- axe : 0 violation sérieuse ; 0 erreur console ; CLS 0 ; LCP mobile 1,3 s (accueil), 1,8 s (réalisations).
- 1440, 1280, 1024, 950, 820 et 390 px : aucun débordement, notes dans l'acte ; filtre : les pins des actes masqués
  retombent à 0 et reviennent ; focus clavier visible dans l'écran pendant l'épinglage.
- Corrigé : second `<footer>` (contentinfo en double) remplacé par un `div` ; `theme-color` du socle remplacé par la chaux.
- Les défauts « 404 » de QA-build.md visent la 404 racine de `dist/` servie par `serve.mjs`, pas celle du gabarit.

## Leçons structurelles
- Le socle garde `theme-color` `#101010` et un `<footer>` propre au site à côté de KywFooter : à corriger dans
  `gabarits/_socle-entreprise-generale`.
