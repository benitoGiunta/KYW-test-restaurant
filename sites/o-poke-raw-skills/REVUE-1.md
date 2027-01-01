# Revue raw-skills · O'Poké · passe 1

Verdict : **A_CORRIGER** (0 F0, 4 F1, 11 F2, 5 F3)

Idée du site, lue sans DESIGN.md : le « O » rouge du logo devient le bol (anneau autour des photos, tailles petit et grand, roue des sauces), sur une typographie très grasse et une carte à filets.

## Scores /10

- Design : 6. Titre, encre et rouge tiennent une identité ; mais le hero casse à 1024 px, le 768 px est un grand aplat vide et le « plan » des infos ressemble à une image manquante.
- Usabilité : 6. Commande, carte et horaires se trouvent vite ; navigation cassée et horaires du soir coupés à 360 px, aucun horaire sur l'accueil hors pied.
- Créativité : 6. La roue des sauces et l'anneau sont propres au lieu ; les trois bols sont des recadrages d'une seule image générique.
- Contenu : 6. 41 lignes de carte conformes (noms et prix) ; textes de remplissage et jargon « le O », répétitions.
- Technique : 7. Build OK (QA), 0 erreur console, 0 lien ni fichier mort, noindex, mention et logo partout, JSON-LD complet ; débordement à 360 px sur Infos, CLS 0,06 sur la carte.

Contrôles faits : QA-revue1 et ses planches ; axe complet sur 5 pages (dont `404.html`) à 1440 et 390 px ; débordement à 1920, 1440, 1024, 768, 390 et 360 px ; captures ciblées ; carte comparée à `donnees.json`. Aucune violation axe sérieuse ni critique.

## Findings

Les noms de captures `c-*.png` et `infos-*.png` sont des captures de cette revue (dossier de travail temporaire) ; chaque mesure est reproductible à la largeur indiquée.

### F1 majeurs

1. **F1-1 · Navigation cassée à 360 px, toutes les pages.** `src/styles/global.css:159-163`. « La / carte » et « Les / sauces » passent sur deux lignes et « Infos » reste seul en haut (`c-home360.png`, `c-infos360.png`). Correction : `white-space: nowrap` sur les liens, logo et écarts réduits sous 400 px ; vérifier à 320 et 360 px.
2. **F1-2 · Infos : débordement horizontal à 360 px, horaires du soir coupés.** `src/styles/global.css:206-209` (`td { white-space: nowrap }`). `scrollWidth` 385 pour 360 ; « 17 h 30 – 21 h 1 » tronqué (`c-infos360-t.png`). Le numéro géant touche aussi le bord (droite à 384 px). RAPPORT annonce ce point corrigé. Correction : cellules qui tiennent (corps et padding réduits, ou heures sur deux lignes, coupure entre ouverture et fermeture), numéro en `clamp`.
3. **F1-3 · Hero de l'accueil cassé entre 861 et 1180 px.** `src/styles/global.css:62-71` (colonne `minmax(16rem, 26%)`). À 1024×768, « poké bowls / au marché / Saint- / Rémy, / Namur » sur cinq lignes, « Commander en / ligne » sur deux lignes et coupé sous le pli (`c-home1024.png`). Correction : sous-titre sur toute la largeur ou colonne élargie et corps réduit dans cette plage ; bouton sur une ligne, visible à 768 px de haut.
4. **F1-4 · Infos : le « plan » est un disque gris vide.** `src/pages/infos.astro:18-20`, `global.css:132-135`. Anneau, point et coordonnées « 50,4627° N, 4,8679° E » : lu comme une carte qui n'a pas chargé, sur 340 px de haut en mobile (`infos-390-full.png`, `infos-1440-full.png`). Correction : vrai plan statique du quartier (SVG dessiné d'après OpenStreetMap, avec attribution) cliquable vers l'itinéraire, ou suppression du bloc et des coordonnées.

### F2 mineurs

5. **F2-1 · « Photo d'illustration » absente sous 861 px.** `global.css:171` masque `.scene-bandeau`, légende comprise ; le bol du hero mobile et tablette (`c-home390.png`, `c-home768.png`) n'est signalé nulle part à l'écran, de même que les bols de l'accueil, de la carte et des sauces à toutes les largeurs. Correction : légende sous le bol du hero mobile, et une mention visible sur la carte et les sauces.
6. **F2-2 · Tablette 768 px non composée.** Mise en page mobile étirée : titre sur un tiers de la largeur, petit bol au milieu d'environ 600 px de gris (`c-home768.png`) ; l'introduction « Poké bowls, bentos et entrées… » disparaît aussi sous 861 px. Correction : grille intermédiaire avec bandeau et introduction.
7. **F2-3 · Remplissage et jargon de conception.** `index.astro:40` « le O change de taille, pas de fraîcheur » (fraîcheur non étayée, formule vide), `:41` « pour les grandes faims », `:85` « Le O rouge vous attend », `esprit.astro:18` « autour du O », `carte.astro:18` « tous les prix, ligne par ligne ». Correction : parler du restaurant, par exemple « Poké bowl : petit 15,90 €, grand 19,90 € », « Au 4, Marché Saint-Rémy ».
8. **F2-4 · Sauces : fausse promesse et doublon.** La meta description (`esprit.astro:14`) annonce « du plus doux au plus piquant » alors que la roue n'est pas ordonnée (le chilli « très très piquant » est septième sur onze). Le bloc « Autour du bol, la cuisine japonaise » (`esprit.astro:37`) répète mot pour mot l'introduction de l'accueil. Correction : retirer la promesse (ou ordonner) et supprimer le bloc.
9. **F2-5 · Deux prix pour le même Arizona.** Carte : « Arizona original thé vert et miel 50 cl » à 3,90 € (Boissons) et à 3,80 € (Boissons asiatiques). Fidèle à `donnees.json`, mais la maquette affiche la contradiction sans la signaler. Correction : ajouter le point à « Éléments à demander » du RAPPORT et marquer le prix à confirmer, ou ne garder qu'une ligne en le notant.
10. **F2-6 · « À emporter et en livraison » affirmé partout.** `index.astro:22`, `infos.astro:15`, `esprit.astro` ; le dossier classe « à emporter » en « à confirmer » (source tierce). Correction : le porter au RAPPORT et s'en tenir à « Commande en ligne sur Takeaway.com » tant que le restaurant n'a pas confirmé.
11. **F2-7 · Accueil sans jours ni heures.** Fermé lundi et mardi n'est dit nulle part sur l'accueil ; seul le pied donne « Du mercredi au dimanche ». Correction : une ligne « Mercredi à dimanche, 11 h 30 à 14 h 15 et 17 h 30 à 21 h 15 » près de l'adresse du hero.
12. **F2-8 · Sections « tailles » et avis faibles.** Deux cercles vides avec un prix, puis une carte noire Bento dont la moitié haute est vide et qui répète « Bento / Un bento » (`home-1440-full.png`) ; une section entière pour le seul mot « Incroyable », alors que le dossier donne « 5 étoiles sur 276 avis » Takeaway.com (o-poke.be/review). Correction : donner un contenu au bento (ou l'aligner comme troisième format) et ajouter la note sourcée et datée à côté de la citation.
13. **F2-9 · Cibles tactiles de 15 à 18 px de haut à 390 px.** Onglets de la carte (15 px), liens du pied et téléphone (16 px), liens des sauces et de la 404 (18 px). Correction : `padding-block` pour au moins 24 px, idéalement 44 px sur les onglets.
14. **F2-10 · CLS 0,06 sur la carte en bureau.** À 57 ms, `.vedette-texte`, `section.signatures` et `.anneau.plein` bougent (PerformanceObserver, 1440×900, même valeur qu'au QA). Correction : réserver la taille du bloc vedette, vérifier les polices préchargées.
15. **F2-11 · Horaires du pied coupés au milieu d'une plage.** À 390 px : « 11 h 30–14 h 15 et 17 h / 30–21 h 15 » (`home-390-full.png`, pied de toutes les pages). Correction : espaces insécables dans chaque heure et `nowrap` par plage.

### F3 finitions

16. **F3-1** · axe modéré : `landmark-no-duplicate-contentinfo` sur toutes les pages (pied du site et `kyw-footer` ; sur l'accueil aussi `blockquote > footer`, `index.astro:77`) ; `region` sur `.cta-mobile`. Correction : `div` ou `figcaption` pour l'attribution, barre dans un `nav` ou `aside`.
17. **F3-2** · Carte : à 1440 px la grille grise laisse de grands trous (Accompagnements court, puis Mangajo loin dessous) et « Bento » est plus petit et désaligné face à « Poké bowl » (`carte-1440-full.png`).
18. **F3-3** · Hero bureau : « marché Saint- / Rémy » coupé au trait d'union (U+2011 attendu), sous-titre sans majuscule, anneau qui déborde du bandeau et chevauche son bord bas (`c-home1920.png`) ; logo d'en-tête peu lisible et navigation décalée par la place réservée au bouton masqué.
19. **F3-4** · Images OG (`public/og/*.jpg`) composées avec des polices de repli au lieu de Dela Gothic One et Newsreader, anneau coupé en bas.
20. **F3-5** · La page « Les sauces » a pour adresse `/esprit/`. Correction : `/sauces/`.

## Ce qui est bien (à ne pas casser)

1. Carte complète, lisible, noms et prix conformes, filets qui guident l'œil, onglets collants avec ancres bien décalées en mobile.
2. Identité tirée du logo : « O » rouge, anneau, baguettes, grande graisse ; la roue des onze sauces avec leurs goûts, qui devient une grille claire en mobile.
3. Base saine : 0 erreur console, 0 lien mort, faits non inventés, JSON-LD avec horaires et géo, 404 désignée (« Ce bol est vide »), contenu visible sans JavaScript et en mouvement réduit.

Hypothèse : la photo manquante sur la capture pleine page du hero 1440 px n'est pas comptée (elle est présente après défilement et retour en haut, sans JavaScript et en mouvement réduit).
