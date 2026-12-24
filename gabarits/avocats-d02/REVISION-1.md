# Révision 1 : gabarits/avocats-d02 (« Phrase et réponse »), d'après JURY-1.md

23/12/2026. Corrections faites dans le système du gabarit (arche, capitales condensées, palette lin / blé / bouteille),
sans changer de direction. Rebuild : `scripts/q.sh d02-rev1-build node scripts/build-site.mjs gabarits/avocats-d02`
(22 pages, OK). Preuves : `scripts/q.sh d02-rev1-verif node <scratchpad>/d02/verif.mjs` (journal
`.logs/d02-rev1-verif.log`), serveur `serve.mjs dist --port 4512` (arrêté), `grep` sur `dist/gabarits/avocats-d02/`.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 design : arche « HA » vide sur 5 pages | **fait** | Nouveau `d02.portraits` (site.ts) + prop `portrait` de `Phrase.astro`, `alt` dans `Arche.astro`. Honoraires : Cécile Vranckx (assistante administrative et comptable) ; Rendez-vous : Isabelle Laloux ; Contact : photo réelle du secrétariat (`cabinet-secretariat.webp`, recadrage 3:4 de `bureau-secretariat.jpg`) ; Mentions : photo de l'équipe (`cabinet-equipe.webp`, personne nommée) ; 404 : Me de Fauconval, légende « Dites-la-nous : nous l'écouterons ». Aussi la Matière Pénal (aucun avocat désigné) : photo d'équipe. Mesure : img présente dans l'arche des 6 pages (naturalWidth 390 / 307) ; `grep 'aria-label="Le cabinet">HA'` = 0 page. Restent en initiales : fiches Colot et Pierard (aucune photo au dossier). |
| 2 | F1 contenu : phrases tronquées / orphelines | **fait** | Circulation (2×) : « … devant le Tribunal de Police. » ; même défaut trouvé et corrigé sur Voisinage, Famille (2×), Pénal (2×). Protection juridique : phrase d'antécédent ajoutée (« Votre contrat d'assurance comprend peut-être une protection juridique… Si tel est le cas… »), accueil et Honoraires. `grep -rl "compétent pour :\|cause un dommage :\|Tribunal de Police :" dist/…` = 0. |
| 3 | F2 design : moitié droite vide à 1440 | **fait** | Colonne `.cle` (9/13, collante) : Honoraires (chiffre-clé « 125 € » en condensé 800 vert, TVA, bouton), accueil « Les honoraires, en clair » (chiffre-clé), FAQ Matière (arche de l'avocat référent + téléphone). Liste des phrases en deux colonnes dès 1024 (matière alignée à droite). Mesure Honoraires 1440 : `.cle` left 955, largeur 405 (`hon-cle.png`). ≤ 900 px : empilé. |
| 4 | F2 design : portrait petit, gris, pixelisé en 390 | **partiel** | Portraits recadrés depuis la source (meilleure qualité, recalage du recadrage d'origine), bichrome chaud encre → craie (cohérent avec le lin), accentuation légère ; `filter: grayscale(1)` retiré. Non fait : taille et netteté en 390 : la source n'a que 520 px de haut (390 px utiles), l'agrandir serait plus flou ; l'arche élargie réduirait aussi la taille de la phrase (écart de colonne calculé sur l'arche). À demander au cabinet : portraits en haute définition. |
| 5 | F2 usabilité : logo et nav disparaissent | **fait** | `.entete` fixe ; se cache à la descente, revient sur fond lin à la remontée (script dans `Header.astro`, `top` animé pour ne pas capturer le bouton fixe ; visible au focus ; sans transition en reduced motion). Mesure Matière circulation : après 2 500 px `entete--cache top=-88`, après remontée de 300 px `top=0` (`ent-bas.png`, `ent-remonte.png`). |
| 6 | F2 usabilité : Matière répète ~20 situations | **fait** | `ListePhrases voisines={4}` : une situation des 4 matières suivantes + lien « Toutes les situations, matière par matière ». Hauteur Matière circulation 1440 : 11 366 → 6 565 px ; 4 phrases ; débordement 0 à 360, 390, 1440. |
| 7 | F2 contenu : Honoraires incomplet | **fait** | Section « Ce qu'il faut savoir aussi » : provision (exemple), indemnité de procédure, aide juridique / BAJ Namur (exemple), contestation auprès du bâtonnier. Hauteur Honoraires 390 : 4 014 px (contenu neuf). |
| 8 | F2 contenu : « collaborateur », fiche sans lien | **fait** | `role` « collaboratrice » (4 avocates) ; surtitre de fiche « Marie-Luce Bayet, collaboratrice · Me Bayet répond à : » (grep dans `avocats/bayet/`). |
| 9 | F3 survol des situations en couleur seule | **fait** | Soulignement au survol en plus de la couleur et de la flèche qui avance (`.liste-phrases a:hover .liste-phrases__texte`). |
| 10 | F3 puces des mémos décalées | **fait** | `.memos li { break-inside: avoid }`, `.memos .link { display: inline }`. |
| 11 | F3 lien FAQ en double, phrases répétées | non fait | Hors budget ; la liste réduite (6) supprime déjà la répétition de la situation circulation sur sa propre page. |
| 12 | F3 « Mercredi \| à bureau fermé » | **fait** | Donnée « bureau fermé » (grep contact : `Mercredi</dt><dd>bureau fermé`). |

Divers : alt élidé (« Portrait d'Isabelle Laloux »). `apercu.png` non régénéré (le hero d'accueil est inchangé hormis le
bichrome chaud du portrait).
