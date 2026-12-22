# ANTISLOP : Les Terrasses de Crupet, variante legacy (copie R&D)

antislop actif : during (consigne de session de la R&D lot 2). Skills : antislop 4.1.4 (@39f240b) avec antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (anthropics/skills @c82f95b) ; avoid-ai-writing-fr 1.0.0 (@1dac06d).

Design Read : refonte fidèle du one-page du restaurant pour ses habitués, langage café sombre grainé et photo plein cadre (thème Spore), dial ENERGY 1 / RHYTHM 2 / MOTION 1.

## Ce qui a changé
- Police de texte : Instrument Sans (signalée « overused-font » par Impeccable, et choix par défaut fréquent selon frontend-design) remplacée par Hanken Grotesk, grotesque ouverte et lisible en petit sur fond sombre. Young Serif garde les titres.
- Interligne des noms de plats porté de 1,25 à 1,3 (19 signalements `tight-leading`).
- Texte réécrit (avoid-ai-writing-fr) : 5 textes. « conviviale et familiale » ramené à « familiale » ; « Les cafés et thés sont signés Delahaut » devient « Cafés et thés viennent de chez Delahaut » ; « Des bons cadeaux sont proposés » (passif sans acteur) devient « Le restaurant vend aussi des bons cadeaux » ; méta-description concrète (plats nommés) ; 404 qui dit où trouver la carte et la réservation.
- Gardés (voix du propriétaire, R-37) : baseline « Un moment hors du temps au cœur du village » et accroches de la carte du restaurant (« Pour ouvrir l'appétit », « Les petits diables à table »…).

## Delivery Gate (rapport complet, preuves)

### Bloc 1 : Hard Gate
- R-02 PASS : 0 tiret cadratin dans le HTML construit.
- R-03 PASS : 1440 x 900 et 390 x 844, débordement 0 ; menu mobile en popover.
- R-17, R-18, R-23, R-36, R-38 PASS : contenu tracé dans `donnees.json` et le site d'origine ; aucun avis ; photos du client.
- R-24 PASS : 5 liens internes et toutes les ancres du one-page résolues.
- R-25 PASS : Impeccable après = 0 ; palette inchangée (contrastes du thème Spore déjà vérifiés).
- R-26 PASS : Zenchef, `tel:`, `mailto:`, PDF de la carte et des menus, ancres.
- R-27 N/A ; R-28 PASS ; R-33 PASS ; R-34 N/A (un thème).
- R-32 PASS : 20/20 éléments tabulés avec focus visible ; menu mobile ouvert puis fermé à Échap.
- R-35 PASS : build OK (2 pages), 0 erreur console à 1440 et 390, liens et ancres vérifiés par script.
- R-37 PASS : DESIGN.md existant + section anti-slop.
- R-39 PASS : inchangé (contrôles natifs, onglets `role="tab"` aux flèches, pas de boucle).
- R-40 PASS : hero `fetchpriority="high"` ; la feuille Google Fonts reste en `<head>` (feuille de style, pas un script). Lighthouse : non mesuré.

### Bloc 2 : Purpose-Gate
- R-01 PASS (voile du hero = lisibilité du titre) ; R-04 PASS ; R-06 PASS (police choisie et justifiée) ; R-07 PASS (grain Spore = matière du thème, écrite dans DESIGN.md) ; R-08 à R-14 PASS ; R-19 PASS (états seulement) ; R-22 PASS.

### Bloc 3 : Liveliness
- Dials déclarés et tenus (rangées régulières avec ruptures : photo plein cadre, bande de trois photos, horaires) ; point focal = photo des fauteuils orange ; accent cuivre rare ; motif = rangées à filets ; Design Read déclaré.

### Bloc 4 : Craftsmanship et Quality Locks
- C-1 à C-5 PASS ; R-05 PASS (ordre du site d'origine) ; R-11 PASS ; R-15 PASS ; R-16 PASS ; R-20 PASS ; R-21 PASS (sombre = thème Spore, choisi et écrit) ; R-29 PASS ; R-30 PASS ; R-31 PASS.

**Résultat : PASS.**
