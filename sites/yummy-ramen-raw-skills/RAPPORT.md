# Rapport · yummy-ramen · raw-skills

Site de 4 pages (accueil, carte, le bol, infos) et une 404, construit de zéro autour de la carte numérotée. Sortie : `dist/yummy-ramen/raw-skills/`.

## QA
- Build et `verifier-livraison.mjs` : OK. `audit.mjs` : 0 FAIL, 6 WARN (tirets des plages horaires et des textes ; robots.txt et sitemap cherchés à la racine du serveur).
- Aucun débordement horizontal (390, 768, 1280, 1440). Tableau R1 à R22 et relecture : `CONTROLE.md`.
- Le contraste 4,36:1 relevé sur la « 404 » des captures venait de la page d'erreur racine servie pour une adresse inconnue, pas de la 404 du site.

## Éléments illustratifs ou absents (formules client)
- Photos 02, 03, 04 : mention « Photo d'illustration ».
- Aucun statut ouvert/fermé ; horaires repris des données du restaurant.
- Réservation par téléphone ; commande en ligne sur le site du restaurant.
- Plan de la rue stylisé (pas une carte géographique), avec lien vers Google Maps.
- Refero non téléchargé.
