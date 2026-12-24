# Rive Avocats, variante portfolio : RAPPORT (avocat-v1, 2026-12-24)

Gabarit : avocats-d02. 14 pages, sortie `dist/rive-avocats/portfolio/`.

## QA

- Build : exit 0.
- Audit (`audit.mjs`, passe « captures ») : 0 FAIL, 2 WARN robots.txt et sitemap, faux positifs sous base
  (les deux fichiers sont dans `dist/rive-avocats/portfolio/`).
- Captures : accueil, matières (passe « captures »), puis les 12 autres pages HTML en 390 et 1440 (phase 3).
  Aucun débordement, aucune image cassée, aucune erreur console.
- Clics réels sur les liens de l'en-tête (1440, 7 pages) : aucun en échec. Pied KYW visible en bas de page.
- Formulaire : champs requis signalés, mise en garde de confidentialité et mention « aucun envoi » présentes.
- La violation de contraste du pied relevée dans `QA-build.md` venait de la réponse 404 brute du serveur de QA ;
  `404.html` ouvert directement : 0 violation axe.
- Aucune correction de code nécessaire en phase 3.

## Contrôle déontologique

Grep §9 sur `dist/` : deux occurrences, les `%20` de l'URL d'itinéraire (page Contact). Aucun avis, tarif chiffré,
promesse, comparaison ni « spécialiste ».

## Placeholders

Aucun contenu illustratif. Seule mention : celle du pied KYW.

## Sections retirées faute de matière

FAQ, mémos, publications, barème et forfaits, juridictions, secrétariat, urgence, date d'audience, créneaux.

## Points ouverts (à confirmer par le cabinet)

- Barreau d'inscription non prouvé : « avocate » seul, aucun Ordre nommé.
- Composition de l'équipe (Lisa Signore listée sans fiche).
- Gribomont en initiales (deux photos différentes sur le site actuel).
- BCE 1013654255 attribué à Rosalie Dognies seulement.
- Phrases « je » : formulations d'interface des situations listées par le cabinet, à valider.
- Auteur de la vue de Namur non indiqué sur le site actuel.

## Limite connue du gabarit

Au défilement vers le bas, l'en-tête s'efface et le bouton « Rendez-vous » reste flottant : il passe
momentanément au-dessus du contenu de droite.
