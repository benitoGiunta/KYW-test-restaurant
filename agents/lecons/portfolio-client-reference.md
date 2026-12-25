# Leçons · portfolio-client-reference (étapes 1 et 1a)

Intégré à la v3 le 25/12 : rien (techniques de collecte propres à un type de site).

- 2026-12-23 : sur un site Wix, le texte et les images sont dans le HTML servi (curl + pages-sitemap.xml) ; l'original pleine résolution est https://static.wixstatic.com/media/<id> ; les légendes (alt) et l'EXIF (appareil) distinguent les photos de chantier des visuels de fabricants.
- 2026-12-24 : sur un site WordPress (closing.be), l'API wp-json peut répondre 401 : page-sitemap.xml et post-sitemap.xml puis lecture page par page (urllib, pause 0,6 s, ~240 pages en 10 min, en deux appels). La pleine résolution d'un média est l'URL sans suffixe -LxH ; les gros portraits peuvent arriver tronqués (IncompleteRead) : retélécharger.
