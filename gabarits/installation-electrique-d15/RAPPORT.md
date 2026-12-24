# Rapport · installation-electrique-d15

**Concept** : le site s'ouvre comme une double porte sur une pièce déjà éclairée par Dyvelec.

## Contrôles (phase 3)
- Build : 23 pages. Audit sur le serveur local : 0 FAIL, 3 WARN (prix « 55 € HTVA » publié pour deux forfaits ; robots.txt et sitemap non vus à la racine du gabarit).
- Captures (accueil, neuf et extension) : 0 erreur console, CLS 0, LCP mobile 1,8 s au plus, axe sans violation.
- 360, 390, 1024, 1100, 1440 : aucun débordement sur les pages et les 12 fiches ; titre de vantaux de 5 lignes au plus.
- Corrigé : noms de forfaits coupés en demi-colonne, deux-points orphelin, titre débordant à 1024 (autoconstruction), rideau joué au retour arrière, méta-descriptions trop courtes.
- La 404 signalée par axe (contraste du pied) est la 404 racine du dépôt, pas celle du gabarit.

## Placeholders
Certifications « à confirmer », répartition « Avec les architectes » (ligne « Appartement » non publiée par Dyvelec), texte de la section chapelle (pose non prouvée), à valider par Dyvelec.

## Ce qui manque
Certifications et agréments réels, envoi du formulaire, accord photos.

## Leçons structurelles
- Le moteur du socle jouait le rideau au retour arrière : ne pas lancer `leave` quand `navigationType === 'traverse'`.
- Un titre et une rangée placés en demi-colonne doivent suivre la largeur de la colonne (`cqi`), pas la fenêtre.
