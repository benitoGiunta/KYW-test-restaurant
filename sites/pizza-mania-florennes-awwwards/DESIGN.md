# DESIGN.md : Pizza Mania Florennes, variante awwwards « Quarante »

## Brief
- Sujet : pizzeria de quartier, Place Baurain 3, 5620 Florennes. Livraison et vente à emporter, pas de réservation de table. Carte relevée le 11/12/2026 : 40 pizzas (10 à 15 €), Mini Mania 8,90 €, pâtes, desserts, boissons. Tous les jours 17 h 30 à 22 h (dimanche à confirmer). Takeaway.com : 4,5/5 sur 92 avis. Tél. 071 71 28 92.
- Publics : familles du soir qui commandent, jeunes du quartier, habitués de Takeaway. Métier : appeler ou commander en 3 secondes, lire la carte, venir chercher.
- Ressources : un logo seulement, aucune photo. Décision : site composé en typographie, sans photo de stock, sans fausse photo.
- Contraintes : statique Astro, `base`, noindex, pied KYW. Hypothèses : numérotation 1 à 40 = repère KYW ; aucune histoire, équipe, e-mail, zone de livraison inventés (voir RAPPORT.md).

## Trois concepts
| | A. Quarante | B. Le soir de 17 h 30 à 22 h | C. La Place |
|---|---|---|---|
| Territoire | la matière : une carte, 40 pizzas | le rythme horaire du service | le lieu : Place Baurain, Florennes |
| Phrase | La maison tient en un nombre : 40 pizzas, de 10 à 15 €. | Le site est un cadran de soirée qui s'allume de 17 h 30 à 22 h. | Tout part de la Place Baurain, la commande tourne autour. |
| Règle de mise en page | le numéro de pizza est la structure de la carte et de chaque page | une barre de temps traverse chaque page | un plan de la place sert de grille |
| Verbe | choisir | veiller | rayonner |
| Palette | carton de boîte, encre, tomate | nuit bleue, lampe | pierre, enseigne |
| Ancre | 40 pizzas, Margherita 10 €, Mania 15 € (donnees.json) | 17:30-22:00 (site client) | adresse (colofon), GPS approximatif |
| Notes (orig./adéq./faisab./portab. bas=mieux) | 4 / 5 / 5 / 2 | 3 / 3 / 4 / 4 | 3 / 2 / 2 / 3 |
Test de l'échange : A ne tient avec aucun autre restaurant (le nombre 40 est propre à cette carte) ; B et C tiennent avec n'importe quelle pizzeria. Choix : A. De B on garde seulement le pied (horaires), de C rien (plan en lien externe).

## Concept Card
- **Idée** : une pizzeria qui compte ses pizzas : 40, numérotées, c'est toute la maison.
- **Métaphore** : la boîte de livraison et son carton, ce qu'on rapporte chez soi ; le tampon d'encre noire.
- **Signature (et recette)** : l'index des 40 (numéros en display, lignes à filet) ; phase 2 : aperçu des ingrédients qui suit le curseur (interactions.md), vignettes typographiques au toucher.
- **Émotion (3 premières secondes)** : un « 40 » rouge tomate énorme sur du carton : on sait combien, où, combien ça coûte.
- **Verbe** : choisir.
- **Capture** : hero « 40 pizzas à Florennes » ; deuxième cadre : « Dix euros la Margherita. Quinze la Mania. »
- **Ancre** : 40 pizzas (8+10+9+4+9), de la Margherita 10 € à l'américaine, la Mania et la cannibale 15 € (donnees.json).
- **Théâtre** : loader non (livraison du soir : on veut commander vite, un loader ralentit la tâche) ; GL non (aucune photo à déformer, le concept est typographique).

## Système
- **Palette** (références : carton ondulé de boîte à pizza, encre de tampon, tomate San Marzano du logo) : ground `#e3c99b`, ink `#1c130d`, muted `#5c4630`, line `#b8975f`, accent `#c62e1b` (petit texte `#a82414`), curtain `#1c130d`. Variante nuit : `#1c130d` / `#e3c99b` / accent `#f0553b`. Section `.tomate` : fond accent, texte kraft, grand corps seulement.
- **Typo** : Big Shoulders Display 700 à 900 (display, condensée, affiches et prix, voix des tickets de comptoir) ; Schibsted Grotesk 400/500/700 (corps et UI). 4 fichiers, 2 préchargés. Échelle fluide `--t-mega` 38 rem max, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s`, `--t-xs` : un seul grand saut (le 40). Display : capitales, interlettrage -0,012 em, interligne 0,92, `text-wrap: balance`. Prix `tabular-nums`, insécables « 11 € », « 17 h 30 », « 33 cl ».
- **Grille** : 12 colonnes (4 au téléphone), lignes fortes col. 1 et col. 8/9, humeurs d'espacement serre / normal / aéré / entracte. Règle de forme : angles vifs partout (carton plié), rayon 0.
- **Mouvement (planifié, phase 2)** : easing `ease.out` / `ease.inOut` ; durées : survol 250 à 300 ms, entrées 600 à 900 ms ; verbe « choisir » : la ligne choisie se remplit de tomate, les autres reculent. Hovers : CTA = remplissage tomate (un traitement), nav = filet qui se tend, plats = teinte de ligne, liens texte = soulignés au repos, utilitaires = couleur. Repos : immobilité décidée (service du soir, page stable) ; le 40 du hero respire à peine (phase 2, échelle ≤ 1 %).
- **Plan de composition** : accueil = poster (40 + texte à droite) / statement tomate / données (5 familles, nuit) / paire asymétrique (La Mania, ingrédients en pile typographique) / mur de textes (avis Takeaway) / pied. Carte = index à filets (sticky titre de famille à gauche, lignes à droite) pour les pizzas, paires en 2 colonnes pour le reste, rail d'ancres. Mobile 390 : hero recomposé (40 + mot réduits, texte dessous), familles en lignes `auto`, rail en `overflow-x` + scroll-snap, tout en une colonne.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur : (1) hero photo plein cadre de pizza (aucune photo : remplacé par le 40) ; (2) grille de cartes de plats avec photos (remplacé par l'index numéroté) ; (3) fond crème + terracotta (écarté : kraft + tomate + noir du four, justifié par la boîte). Changés.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, pavage, gril, cadre, solde, phrase unique).
3. [x] Concept Card au format exact, verbe « choisir » compris.
4. [x] Concept au pied (numéro de téléphone en display, « Un coup de fil, et ça part. »), à la carte (numéros), à la réservation (page « Commander », même voix) et à la 404 (`src/pages/404.astro`, « Pas à la carte », 404 en display).
5. [x] Moment signature : l'index des 40 ; recette phase 2 notée dans la Concept Card.
6. [x] Palette de 6 rôles, références réelles nommées.
7. [x] Aucun des 8 défauts : pas de crème + serif + terracotta (kraft + condensée + tomate, justifié), pas d'acide sur noir, pas de dégradé violet ni de verre, pas d'eyebrow systématique (un seul `.label`, sur La Mania), pas de 01/02/03 décoratif (les numéros sont ceux des pizzas), pas d'Inter/Fraunces/Instrument/Playfair.
8. [x] Test de généricité fait, trois oui changés.
9. [~] 7 à 8 : sélection (`::selection` du moteur), focus dans l'accent (`:focus-visible`), favicon « 40 » (`public/favicon.svg`), OG composée à partir du hero (`public/og.png`), pied composition finale, 404 dans le concept ; à vérifier et finir en phase 3.
10. [x] Polices : `public/fonts/` (4 woff2), `tokens.css` ligne 1 à 14, préchargements dans `Base.astro`.
11. [x] Échelle fluide unique `tokens.css` (`--t-mega` à `--t-xs`).
12. [x] Display réglé (`.display` : interlettrage négatif, interligne 0,92, balance).
13. [x] Corps 16 à 18 px, interligne 1,5, UI 13 à 14 px, AA calculé dans `tokens.css` en commentaire.
14. [x] Typographie française : insécables dans `site.ts` (`nb`, `prix()`), guillemets « » avec insécable, apostrophes courbes.
15. [x] Grille 12 colonnes, lignes fortes col. 1 et 8 ; cadre quatre coins : non, justifié (affiche typographique alignée à gauche, filet haut et bas de hero).
16. [x] Une famille de section au plus une fois par page (accueil : poster, statement, données, paire, mur, pied).
17. [x] Hero en 3 s : nombre, lieu, fourchette de prix et CTA « Appeler » dans la flottaison (mesures 1440, 1280, 1024, 390 : CTA bas < 720 hors 1280x720 y = 479 à 531, ok).
18. [x] Mobile 390 recomposé (hero, familles, rail `overflow-x` + snap) ; `scrollWidth` = 390 sur accueil, carte, réservation.
