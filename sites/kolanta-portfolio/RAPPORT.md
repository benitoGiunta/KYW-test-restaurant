# RAPPORT kolanta-portfolio (phase 3, QA)

## Placeholders
Aucun `placeholder: true` dans `src/data/site.ts` : boissons, desserts, e-mail, GPS, avis, équipe, année non affichés. Seul contenu illustratif : le schéma du plan (« schéma indicatif, sans échelle », mention affichée) et la mention KYW de chaque page.

## QA
- Build : `scripts/build-site.mjs sites/kolanta-portfolio` exit 0, 6 pages (+ sitemap-index.xml).
- Captures de l'agent captures : accueil seulement (planche d-01 à d-07 lue : hero, Rouleau, maison, à table, venir, pied : OK). Autres pages capturées par moi (1440 et 390, haut / milieu / bas) : carte, emporter, histoire, reservation, 404.html.
- Mesures sur les 5 autres pages, 2 largeurs : 0 erreur console, 0 requête échouée, 0 image cassée, scrollWidth = largeur de fenêtre, 1 h1, bande KYW + mention + logo visibles en bas.
- Audit (QA-build.md) : 0 FAIL, 7 WARN : phrase d'horaires répétée (pied + bloc contact, c'est voulu) ; robots.txt / sitemap sous `base` = faux positifs connus (commun.md).

## Corrigé
1. « Mercredi Au Dimanche » (text-transform: capitalize) : remplacé par première lettre en capitale seulement (base.css). Vérifié : « Mercredi au dimanche » à 1440 et 390.
2. Horaires du pied de page en colonne étroite, coupés en 4 lignes (« 12h00 à / 14h30, / 18h30 à / 22h30 ») : dt au-dessus de dd, une ligne par plage (base.css). Vérifié par capture du bas de /histoire/ en 1440, 0 débordement à 390.

## Points ouverts
- Histoire : une des photos de salle est une enseigne du centre paramédical voisin (fournie par le dossier) ; à remplacer si une meilleure photo existe.
- Horaires répétés dans l'accueil (bloc contact + pied) : WARN du lint, conservé.

## Leçons structurelles
- `text-transform: capitalize` sur un libellé composé (« mercredi au dimanche ») met une capitale aux articles : utiliser `::first-letter`.
