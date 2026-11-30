# RAPPORT QA · napoli-jambes legacy · phase 3 · 2026-11-30

## QA
- Source : QA-build.md (captures et audit de l'agent captures). Console 0, requêtes en échec 0, axe 0 sur accueil et avis, débordement horizontal aucun, focus clavier visible, audit 0 FAIL.
- Corrigé : petites cibles (numéro de téléphone en ligne et lien de crédit photo « Øyvind Holmstad », 17 px de haut) : zone de 24 px minimum (page.css, fin de fichier). Vérifié par mesure Playwright : 24 px (28 px sur la ligne contact), crédit 86×24.
- Faux positif : l'violation axe color-contrast « 404 » vient de la 404 racine du dépôt servie par le shoot (texte « Page introuvable… »), pas de la 404 du site. 404 du site capturée à 1280 : lisible, contraste correct.
- Non corrigé, volontaire : og:image, twitter:card, robots.txt (maquette noindex) ; sitemap créé par le build mais dans `sites/…/dist`, hors périmètre publié ; répétitions de texte (horaires, adresse) inhérentes à la structure accueil + contact ; survol « couleur seule » sur liens (états focus et actif présents).
- Non couvert par les captures : /contact/ et /colofon/ (audit crawl : 0 FAIL).
- Build final : OK, `dist/napoli-jambes/legacy/`.

## Placeholders et points à confirmer avec le client
- Image hero : image générique Takeaway (data-placeholder), à remplacer par une photo du restaurant.
- Bande avis : photo de bibliothèque (Øyvind Holmstad, CC BY-SA 4.0), stand-in.
- Téléphone 081 30 45 51 : annuaires tiers, absent du site client.
- Horaires : ceux du site client ; Namur CentreVille en donne d'autres (12:00-14:00 / 18:00-22:00, fermé sam-dim).
- Avis (7, note 4,5 sur 952) : repris de l'original, à vérifier. Libellé « Fermé, rouvre demain à 11:00 » dérivé des horaires affichés.
- Pas d'e-mail, réseaux, histoire ni réservation (absents de l'original).
