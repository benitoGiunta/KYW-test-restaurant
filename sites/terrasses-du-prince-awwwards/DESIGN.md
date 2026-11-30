# DESIGN.md · Les Terrasses du Prince (variante awwwards, phase 1)

## Brief
- **Sujet** : brasserie contemporaine à l'entrée de Gembloux (Avenue des Combattants 95, 5030), décor de papier peint floral sombre, banquettes en velours, cuisine semi-ouverte, grande terrasse. Cuisine de brasserie belge (tartare du Prince, boulets à la Bertinchamps, bouchée à la reine) et touches du monde (bao, shumai, tataki).
- **Publics** : midi (actifs, lunch 22 / 29 / 34 € en semaine), soir (couples, groupes, habitués), fêtes (menus à emporter, fêtes patronales), visiteurs de passage.
- **Métier** : réserver (Tablebooker, téléphone), venir (adresse, horaires), lire la carte.
- **Contraintes** : statique, `base` `/terrasses-du-prince/awwwards/`, pas de backend, photos du client (8 portraits 9:16 de la campagne de décembre 2025, 3 paysages).
- **Hypothèses** : adresse de Gembloux (pas le siège BCE de Namur) ; téléphone et e-mail du site client ; chef 2026 à confirmer ; aucune donnée fictive introduite, aucun `placeholder`.

## Trois concepts
| | Nom / idée | Matière et lieu | Règle de page, verbe | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|---|
| **A** | **Deux services** : la journée du restaurant est coupée en deux lumières, midi ambre, soir nuit fleurie | Rythme horaire, brigade du service | Deux bandes de couleur, la frise des heures revient partout ; verbe **relayer** | Cuisine 12 h à 14 h 30 puis 18 h 30 à 22 h, fermé le samedi midi | 4 | 5 | 5 | 2 |
| B | **Le papier peint** : la carte comme planches d'herbier d'un papier peint (fleurs, oiseaux) | Décor floral sombre des photos 05, 07, 09 | Une planche par catégorie ; verbe **éclore** | Papier peint floral | 3 | 4 | 3 | 3 |
| C | **Les noms d'ici** : la carte comme carte de provenance (Gembloux, Namur, Chimay, Biercée) | Produits cités sur la carte | Chaque plat sur sa commune ; verbe **situer** | Saumon fumé de Gembloux, petits gris de Namur, Bertinchamps | 4 | 4 | 3 | 3 |

**Test de l'échange** : « deux lumières, midi et soir » avec un autre restaurant ? Non : les heures, le samedi midi fermé, l'ambre du velours et la nuit du papier peint sont ceux-ci. **Choix : A** (meilleure adéquation et faisabilité, tient jusqu'au pied, à la carte et à la 404). Détails repris : B fournit les tons (nuit bleu-vert, jaune des chaises) et le sigle ; C fournit la section « Sur la carte, des noms d'ici ».

## Concept Card
- **Idée** : le restaurant tient en deux services par jour ; le site est coupé en deux lumières, MIDI (ambre du velours, lunch) et SOIR (nuit bleu-vert du papier peint, carte).
- **Métaphore** : passer le service. Une cloison nette sépare deux salles qui ne sont jamais éclairées de la même façon.
- **Signature (et recette)** : la frise de la journée (11 h à 23 h, segments proportionnels aux heures réelles). Phase 2 : changement de service par `clip-path` au scroll, la bande de midi se retire sur la nuit (`motion.md`, wipe par clip-path, une seule horloge GSAP).
- **Émotion (3 premières secondes)** : on sait le nom, la cuisine, la ville et les deux heures où l'on y mange ; la chaleur de la salle sur un fond de nuit.
- **Verbe** : relayer.
- **Capture** : la frise coupée en deux, midi ambre et soir jaune, sous le titre en grand corps.
- **Ancre** : horaires réels (12 h à 14 h 30, 18 h 30 à 22 h), samedi midi fermé.
- **Théâtre** : loader non (restaurant : l'action en 3 s prime, aucun chargement lourd) ; GL non (les photos du client portent la matière, la frise est du DOM).

## Système
- **Palette** : ground `#0e1a20` (nuit du papier peint, photos 05 et 09) ; ink `#f1e4cc` (ivoire de nappe sous lampe) ; muted `#b3a68d` ; line `#2f4048` ; accent `#e0a030` (jaune des chaises, photo 09) ; curtain `#08121a`. Midi : `#cf8b2f` (velours des banquettes, photos 02 et 03), encre `#1b1206`, muted `#3b2508`. Contrastes mesurés à la main : ink/ground 14:1, accent/ground 8:1, encre/midi 6,6:1, muted midi 5,4:1. Références : Wes Anderson (The Grand Budapest Hotel) pour la salle sombre et chaude, les papiers peints de la maison Cole & Son. Pas de crème + terracotta : l'ivoire n'est que l'encre, jamais un fond.
- **Typo** : **Gambarino** (Fontshare, serif de caractère, display, 400) et **Satoshi** (Fontshare, 400 et 700, corps et UI). 3 fichiers, 2 préchargés. Échelle fluide `--t-mega` 3,3 à 13,5 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s`, `--t-xs`. Display : interlettrage de -0,03 à -0,045 em selon la taille, interligne 0,88 à 1, `text-wrap: balance`. Corps 1,55 d'interligne, mesure 58 car. Prix en `tabular-nums`, espaces insécables avant « € », « cl », « pièces ».
- **Grille** : 12 colonnes (une colonne à plat sous 760 px), lignes fortes à la colonne 1 et à la colonne 9, trois humeurs d'espacement (`--serre`, `--normal`, `--aere`, `--entracte`). Une règle de forme : angles vifs (`--radius: 0`).
- **Mouvement (planifié, phase 2)** : easing `ease.inOut` pour le relais, `ease.out` pour les reveals ; durées 0,6 à 0,9 s pour le relais, 0,4 s pour les hovers. Hovers : CTA (inversion pleine/contour, puis décalage de la frise), nav (filet jaune qui se trace), plats (la ligne d'index s'indente de 0,5 rem), liens texte (épaisseur du soulignement). **Repos** : la frise respire (le marqueur d'heure glisse très lentement le long des deux services, sur l'horloge unique, pause hors écran, arrêtée en reduced motion).
- **Plan de composition** : Accueil : poster (titre + portrait + frise), service MIDI (index géant + photo décalée), service SOIR (index + photo), statement (provenance), mur de trois photos (filmstrip sur mobile), données (note resto.be + extraits), pied final. Carte : poster, bande lunch, patron « index » par catégorie (titre collant à gauche, liste à droite, photo de repère). Histoire : texte + portrait, équipe (index), presse. Réservation : deux grandes cases de service, contact + horaires, fêtes. 404 : « Entre deux services » avec le marqueur de la frise dans l'entre-deux.
- **Mobile 390** : titres re-réglés par `clamp`, colonnes à plat, frise conservée (légendes ancrées à l'heure de début), mur en `overflow-x` + `scroll-snap`, index en une colonne.
- **Test de généricité** : un modèle générique poserait un hero centré sur une photo plein cadre et trois cartes égales : changé en poster asymétrique, deux bandes de lumière et une frise de données. Un modèle mettrait aussi des 01/02/03 : aucun ici.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni mise en place sur le gril, ni cadre, ni solde, ni phrase unique) : relu contre la liste.
3. Concept Card au format exact, verbe « relayer » : § Concept Card.
4. Concept présent au pied (`Footer.astro` : frise), à la carte (bande MIDI du lunch puis soir), à la réservation (deux cases de service) et à la 404 (`404.astro` : marqueur dans l'entre-deux).
5. Moment signature : frise de la journée (`Journee.astro`), recette de changement de service en phase 2.
6. Palette de 6 rôles + midi, références réelles nommées : § Système, `tokens.css:8-20`.
7. Aucun des 8 « defaults to avoid » : pas de hero centré sur dégradé, pas de trois cartes égales, pas de violet, pas de crème + terracotta, pas d'acide sur noir, pas de verre dépoli, pas d'eyebrow sur chaque titre, pas de 01/02/03 décoratif.
8. Test de généricité : § Système.
9. Détails 7 vers 8 : sélection (`::selection` de l'engine, ivoire sur nuit), focus dans l'accent (`:focus-visible`, accent jaune ; sur la bande midi l'accent devient l'encre), favicon à l'identité (`public/favicon.svg` : les deux services T/P), OG composée (`public/og.png` : titre, frise, photo), pied composé (frise + adresse), 404 dans le concept.
10. Polices : Gambarino 400, Satoshi 400 et 700, `public/fonts/`, 2 préchargées (`Base.astro`).
11. Échelle fluide unique, grands sauts : `tokens.css` (`--t-mega` 3,3 à 13,5 rem contre `--t-body` 1 rem).
12. Display réglé : `.display--mega` (-0,045 em, 0,88), `.display--xl`, `.display--l` dans `site.css`.
13. Corps et UI : 16 à 18 px, UI 13 à 14 px, AA calculés plus haut.
14. Typographie française : « », apostrophes ’, insécables avant « € », « cl », « pièces », « h » (`carte.ts` généré avec ces espaces), aucun tiret long.
15. Grille et lignes fortes : colonnes 1 et 9 ; cadre quatre coins non retenu (justification : la frise et les deux bandes tiennent le rôle de structure).
16. Familles de section : poster, index, paire asymétrique, statement, mur, données, pied : chacune une fois par page (mesure en phase 3).
17. Hero en 3 s : nom, cuisine, ville, deux CTA et heures visibles à 1440×900 (h1 `[40,180,822,635]`, CTA en en-tête et dans le hero, mesures à 4 viewports : aucun débordement, `.display` à gauche ≥ 20 px).
18. Mobile 390 recomposé : `site.css` bloc `@media (max-width: 760px)`, mesure à 390×844 sans débordement horizontal hors la bande `overflow-x` voulue.
