# RAPPORT : Heger Association, variante portfolio (avocat v1, 24/12/2026)

Gabarit avocats-d03 adapté (voir DESIGN.md). Build : 19 pages vers dist/avocats-heger/portfolio/, OK.

## QA
- Audit : 0 FAIL, 2 WARN (robots.txt et sitemap, faux positifs sous base ; sitemap-index.xml est produit).
- Captures de l'agent « captures » (accueil, honoraires, 404 brute) : 0 erreur console, 0 violation axe sérieuse sur
  accueil et honoraires, CLS 0, LCP mobile bridé 0,96 à 0,98 s. La 404 capturée signale un contraste 4,36:1 dans le
  pied KYW (paquet commun, non modifié).
- Captures complémentaires 1440 et 390 de 12 pages : pas de débordement. L'en-tête et le lien d'évitement au milieu
  des planches sont un artefact de capture pleine page (défilement Lenis).

## Corrections de cette passe
- Retrait d'une note de chantier affichée sous la pesée (« Taille des disques : racine de la largeur... »).
- Sélecteur de matière : libellés longs entiers à 320 et 390 px.
- Phrase sur la convention d'honoraires répétée sur la page honoraires : retirée du chapeau.
- Deux méta-descriptions trop courtes allongées (avocats, matières).

## Déontologie
- Grep § 9 sur dist : seules « expertise(s) » (expertise judiciaire ou médicale, terme juridique). noindex et mention
  maquette présents sur toutes les pages.

## Placeholders
- Aucun contenu illustratif ; seule la mention du pied KYW.

## Faits non trouvés (donc absents)
- Horaires, aide juridique, déroulement du premier rendez-vous.
- Barreau de Me van Helleputte (serment à Bruxelles en 2007).
- Portraits de Me Colot, Me Pierard et des deux assistantes : initiales.

## Hypothèses
- Nom affiché « Heger Association » ; TVA affichée = numéro BCE de la société.
