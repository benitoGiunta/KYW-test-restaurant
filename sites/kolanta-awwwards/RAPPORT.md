# RAPPORT : Ko Lanta, variante awwwards (phases 1 à 3)

## Données douteuses ou hypothèses (non corrigées)
- Adresse : celle du site (Chaussée de Dinant 717, 5100 Wépion) ; `data/restaurants.json` donne le siège BCE (Chemin du Vieux Port 20), non retenu.
- Rubrique finale de la carte : les plats 45 à 53a n'ont pas de titre sur la carte ; intitulé « Mer, nouilles, riz et légumes » choisi par nous.
- Menus : le « Mixte » du Menu B est repris tel quel de la transcription, non précisé.
- Prix du homard (30,00 €) : « par personne » d'après la note de la carte.
- « Un ou deux piments selon la force des currys » : d'après le dossier, non vérifié plat par plat.
- Parking : seul le panneau de la photo 06 (réservé aux membres du club nautique) est utilisé ; aucune information sur un parking du restaurant.

## Placeholders
Aucun. E-mail, GPS, équipe, chef, année d'ouverture, avis, boissons et desserts sont inconnus et absents (aucune invention).

## Photos
16 photos du client, crédit « Photos : Ko Lanta ». Alt tirés de `photos/index.json`. Aucune photo externe.

## QA (phase 3, test)
Captures complètes des 4 pages (desktop, téléphone bridé, réduit, clavier, survols) et audit : lus dans `.shots/` (gitignoré). Critique jury indépendant : non lancé (pas d'outil Agent), aucun score jury ; auto-notation non faite. Self-score, non indépendant : aucun.
- Audit final : 0 FAIL, 1 WARN (« no sitemap » : racine de QA, justifié par `sitemap-index.xml` du build et le meta noindex). Poids : page la plus lourde 581 Ko, JS 62 Ko gz, polices 137 Ko, aucune image > 500 Ko.
- Toutes pages : 0 erreur console, 0 requête échouée, 0 débordement horizontal, réduit 0 texte caché et rien ne bouge, 0 violation axe, clavier sans focus invisible, `idleMotion` vrai, CLS 0, scroll 59 à 60 fps.
- Corrigé : meta description de l'accueil 175 car. ramenée à 155 ; LCP mobile accueil 2868 ms (hero caché par `data-reveal` jusqu'au JS) : hero visible dès le HTML, LCP 1956 ms ; cibles tactiles mobile trop petites (liens `.lien` et sommaire de la carte à 20 px de haut) : zone de 44 px, `smallTargets` vide sur les 3 pages recontrôlées ; fond d'en-tête plus opaque (texte qui passait sous le logo).
- Perte assumée : l'intro en échelle de la photo du hero (le reveal des autres photos reste).
- `colorOnly` signalé sur le lien du logo (h-02/h-05) et un rang de carte : lien de marque et ligne de carte, vus à l'œil, acceptables.
- Non fait : passe jury à deux critiques, shoot complet après correction (accueil, carte, réservation recapturés ; histoire et 404 non recapturées, seulement le CSS `.lien` y change).
- Réserve : `contrastNeedsReview` accueil (22) non relu un par un.

## Placeholders (final)
Aucun `placeholder: true` ; aucun lorem/TODO/example.com.
