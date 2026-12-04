# DESIGN.md : De Vous à Nous (variante awwwards)

## Brief
- Sujet : restaurant de chef (François Duvivier), cuisine française, villa entourée de verdure, Montigny-le-Tilleul (rue de Grand Bry 42). Maquette statique Astro sous `base` `/de-vous-a-nous/awwwards/`.
- Publics : midi (mer, jeu, ven, dim), soir (mer à sam), couples et groupes jusqu'à 40, habitués, visiteurs venus par le menu dégustation.
- Métier du site : réserver (téléphone, e-mail), lire la carte, venir. Pas de lien de réservation client : `tel:` et `mailto:`.
- Ressources : 17 photos du client sur 21 (façade, plats, salle à la fresque, terrasse, couverture du menu). Écartées : logo G&M/Michelin, ardoise illisible, plat 06, salle 14.
- Hypothèses : horaires « à confirmer » affichés avec mention ; aucun avis ni distinction (non prouvés) ; baseline neutre `placeholder: true`.

## Trois concepts
| | Idée | Territoire | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|
| 1. La lettre qui change | « vous » et « nous » ne diffèrent que par l'initiale : un seul mot, deux voix | nom / forme typographique | 4 | 5 | 5 | 1 |
| 2. L'allée | du portail à la terrasse : le site comme parcours de jardin entre les haies | lieu (villa, verdure) | 3 | 4 | 3 | 3 |
| 3. Le choix | le menu est une suite de couples « ou » : le site fait choisir | système formel du menu | 3 | 4 | 4 | 2 |
- Ancres : 1 = le nom et la couverture du menu (« DE VOUS / À NOUS » sur deux lignes) ; 2 = la façade et l'allée gravillonnée ; 3 = le menu dégustation à deux plats par service (donnees.json).
- Test de l'échange : 1 tombe avec tout autre restaurant (le nom est unique) ; 2 et 3 survivent à un échange partiel.
- Choix : le 1, seul à tenir du hero à la 404. Détails repris : du 3, la carte en lignes « plat ou plat » ; du 2, la façade en tête de l'histoire.

## Concept Card
- Idée : « vous » devient « nous » en changeant une lettre ; à table, l'invité devient la maison.
- Métaphore : la grammaire de la politesse. Roman encre = vous (l'hôte, le visiteur) ; italique bleu = nous (la maison).
- Signature (et recette) : la pile « De vous / à nous » dont « ous » tombe à la même verticale ; en phase 2, la lettre initiale roule de v à n (compteur à cran, `motion.md` text roll), pilotée par un seul driver (scroll) et un repos (roulement lent au repos).
- Émotion (3 premières secondes) : l'accueil poli qui se détend, une phrase lue en deux temps.
- Verbe : passer (un cran, une lettre, un rouleau qui bascule).
- Capture : « ous » géant, v au-dessus de n, sur fond blanc verdi, assiette de foie gras à droite.
- Ancre : le nom « De Vous à Nous » et sa couverture de menu sur deux lignes.
- Théâtre : loader non (le nom est déjà le hero, lisible en 3 s) ; GL non (les photos de plats sont le matériau, aucun effet ne les améliore).

## Système
- Palette (références : nappe et façade blanche, haie taillée, serviette bleue, bois sombre de la salle, or de la couverture du menu) : ground `#e9ebe4`, ink `#14201a`, muted `#4f5d56`, line `#bcc4bb`, accent `#243f8f`, curtain `#1c2e25` ; côté nous : `#2b1e17` / `#efe9dd` / `#c2b6a4` / or `#d2ad5e`. Pas de crème + terracotta, pas d'acide sur noir.
- Typo : Sentient 500 romain et italique (Fontshare, display et prix), Instrument Sans variable (Google, corps et UI). 3 fichiers, 2 préchargés. Échelle `--t-mega` 4,5 à 15 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 17 px, `--t-s` 14 px. Display : interlettrage -0,03 à -0,04 em, interligne 0,9, `text-wrap: balance`. Prix `tabular-nums`, insécables « 45 € », vraies apostrophes.
- Grille : 12 colonnes (une seule colonne au mobile), gutter fluide, ligne forte à droite de la pile (col. 9) et filet encre sous les énoncés ; humeurs d'espacement `serre`, `normal`, `aere`. Rayon 0.
- Mouvement (planifié) : easing `ease.out|inOut` de l'engine ; verbe « passer » = rouleau vertical d'un cran ; hovers : CTA (remplissage de bas en haut), plats et lignes (nom et prix avancent l'un vers l'autre), liens (soulignement qui s'épaissit). Repos : la lettre v/n roule lentement.
- Composition : accueil = poster (pile + photo) / énoncé (faits) / paire asymétrique (salle) / nuit (menu en couples « ou ») / mur (terrasse) / pied. Carte = poster / nuit (dégustation) / index (suggestions) / mur. Histoire = poster / texte et repères / paire / énoncé. Réservation = poster / appel et horaires / données (pratique) et paire. Mobile 390 : pile re-réglée (`29vw`), médias en bandeau 4:3, couples « ou » sur trois colonnes, colonnes empilées.
- Test de généricité : un modèle atterrirait sur un hero serif + photo plein cadre + terracotta ; changé pour la pile typographique, l'italique bleu et la section « nuit » en bois et or.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus. [x]
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni cadre, ni solde, ni phrase unique). [x]
3. Concept Card au format, verbe « passer » compris. [x]
4. Concept au pied (`Footer.astro`, pile finale), à la carte (couples « ou », h1 « Vous choisissez, nous dressons. »), à la réservation (h1 « Vous appelez, nous vous attendons. »), à la 404 (« Ni à vous, ni à nous. »). [x] (`src/pages/*.astro`)
5. Moment signature et recette : `Pile.astro` + hero ; animation en phase 2. [x] planifié
6. Palette 6 rôles, références nommées : `src/styles/tokens.css:13-24`. [x]
7. Aucun des 8 defaults (pas de crème/terracotta, pas d'acide, pas de violet, pas de verre dépoli, pas d'eyebrow systématique, pas de 01/02/03, ni Inter, Fraunces, Instrument Serif, Playfair). [x] (Instrument Sans est une sans, pas Instrument Serif)
8. Test de généricité : voir Système. [x]
9. Détails 7 vers 8 : sélection bleue (`site.css:6`), focus accent (engine.css + `.nuit :focus-visible` or), favicon v/n (`public/favicon.svg`), OG composée depuis le hero (`public/og.png`), pied en composition finale (pile), 404 dans le concept. [x]
10. Polices : `public/fonts/` (3 fichiers), préchargements `Base.astro:63-64`. [x]
11. Échelle fluide unique : `tokens.css:27-33`, grands sauts mega 15 rem / body 1 rem. [x]
12. Display réglé : `site.css` `.display`, `.pile__mot`. [x]
13. Corps 16 à 17 px, interligne 1,55, mesure `.corps` 62 car., UI 13 à 14 px. [x]
14. Typographie française : insécables via `prix()` et « 45&nbsp;€ », « » et apostrophes courbes dans `site.ts`. [x]
15. Grille 12 colonnes, ligne forte à la colonne 9 (hero), filets ; cadre quatre coins non utilisé, remplacé par la pile justifiée aux deux bords. [x]
16. Famille de section au plus une fois par page : vérifié à l'écriture des pages (accueil : poster, énoncé, paire, nuit, mur). [x]
17. Hero en 3 s : h1 et CTA dans la flottaison à 1440x900 (CTA bas 738), 1280x720 (688), 1024x768 (643), 390x844 (476) (mesure `getBoundingClientRect`). [x]
18. Mobile 390 recomposé : `site.css` blocs `max-width: 60rem` et `30rem` ; aucun débordement (`scrollWidth` = 390). [x]
