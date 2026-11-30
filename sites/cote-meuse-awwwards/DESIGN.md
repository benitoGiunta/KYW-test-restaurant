# DESIGN, Côté Meuse (variante awwwards)

## Brief
- Sujet : restaurant sur le bateau BelRive (Namur, Quai des Chasseurs Ardennais 3, au pied de l'Enjambée), depuis 2023. Chef Alexandre Reyns. Menu 3 services 48 €, terrasse, salles privatisables, traiteur (Sclayn).
- Publics : couples et groupes du soir (jeudi au samedi), déjeuner dominical, touristes sur le quai, entreprises (privatisation 24 à 150 personnes). Métier : réserver, venir (parking), voir la carte.
- Ressources : 14 photos du client (logo ou URL parfois incrustés, ses propres), logo, carte transcrite, réveillon 68 €. Contraintes : statique, `base`, aucun prix à l'unité, heures d'ouverture inconnues (placeholder).
- Hypothèses : voir en-tête de `src/data/site.ts`.

## Trois concepts
| # | Territoire | Idée | Règle de mise en page | Verbe | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|---|---|
| A | Lieu et métier d'hôte : le bateau | **Trois ponts** : la page est une coupe du BelRive, du pont supérieur (jour, terrasse) au pont intermédiaire (teck, restaurant) à la cale (acajou, salle privée et pied) | une section = un pont = une humeur de couleur ; on descend | embarquer | trois ponts réels : terrasse, restaurant 44+ couverts, salle de 24 | 4 | 5 | 5 | 1 |
| B | Culture : la Meuse | **Le fil de l'eau** : bandes horizontales qui dérivent comme le courant, horaires en marées | défilement horizontal | dériver | Meuse, Enjambée | 3 | 4 | 3 | 3 |
| C | Matière : la carte | **Le billet** : le menu 3 services comme titre de transport à trois coupons | tickets perforés | composter | menu 3 services 48 € | 3 | 3 | 4 | 3 |

Test de l'échange : la phrase de A (« la page est la coupe de trois ponts de bateau ») ne tient avec aucun autre restaurant de la base. B et C tiendraient avec n'importe quel restaurant au bord de l'eau ou à menu fixe. Choix : **A**. Détails repris : C fournit le « ticket » du menu (cartouche à bordure fine) et du réveillon ; B reste écarté (aucun détail retenu).

## Concept Card
- **Idée** : le site est la coupe du bateau, on descend de pont en pont.
- **Métaphore** : monter à bord, descendre dans la cale ; chaque pont change la lumière.
- **Signature (et recette)** : la jauge des ponts, trait vertical fixe au bord gauche qui se remplit et nomme le pont courant (motion.md : scroll-linked progress, phase 2). Transition de page : le rideau monte du bas comme la coque.
- **Émotion (3 premières secondes)** : grand jour sur l'eau, une adresse précise, un menu à 48 €.
- **Verbe** : embarquer.
- **Capture** : la page du pont inférieur (fond acajou) sous « Une salle pour vos tablées » avec les chiffres 24, 44+, 670.
- **Ancre** : bateau BelRive à trois ponts (salle de réunion 24 pers., restaurant 44+ couverts, terrasse).
- **Théâtre** : loader non (le site est court, le rideau de transition suffit) ; GL non (aucune matière à déformer, les photos sont déjà le décor).

## Système
- **Palette** (rôles ground, ink, muted, line, accent, curtain) : jour `#e6edef / #0d2230 / #455d6b / accent #b0361f / curtain #0d2230` (eau grise de la photo 05, brique du quai de la photo 18) ; teck `#3a2718 / #f3e9da / #cdb8a0 / #f08a62` (plancher de la photo 11) ; cale `#120a0a / #f1e6e0 / #b3a099 / #f08a62` (acajou de la photo 01). Défaut n° 1 (crème + serif + terracotta) évité : fond froid, sans serif contrasté.
- **Typo** : Cabinet Grotesk 800 (display, interlettrage -0,045 à -0,06 em, interligne 0,82 à 1) et 500 (citations) ; Switzer 400/600 (corps 16 à 18 px, UI 12 à 14 px). Échelle fluide `--t-mega` à `--t-xs` ; prix en chiffres tabulaires ; insécables « 48 € », « 18 h ».
- **Grille** : 12 colonnes (une colonne en mobile), lignes fortes à la colonne 4 et 7, humeurs d'espacement 3 (`--u` × 3, 5, 9). Rayon 0.
- **Mouvement (planifié, phase 2)** : easing `ease.out`/`inOut` du moteur ; hovers : CTA plein vire à l'accent, nav soulignée, liens soulignés ; repos : immobile décidé (le bateau est à quai), seule la jauge bouge au défilement.
- **Plan de composition** : accueil = affiche (titre pleine largeur + photo) / paire asymétrique / ticket + paire (index) / données (3 chiffres) ; carte = liste index à catégories sticky ; histoire = narration en paires ; réservation = billet à deux colonnes. Mobile 390 : une colonne, titre 22vw sur deux lignes.
- **Test de généricité** : un modèle générique mettrait un hero photo plein cadre et un texte centré : remplacé par titre-affiche et photo décalée ; trois sections de couleurs liées au lieu d'une alternance clair/sombre arbitraire.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts. 2. Aucun exemple travaillé de concepts.md. 3. Concept Card exacte : § Concept Card (verbe « embarquer »). 4. Concept au pied (« À quai, au pied de l'Enjambée », cale), à la carte (pont intermédiaire, réveillon dans la cale), à la réservation (« Embarquement »), à la 404 (« Cette page n'est pas à bord », cale) : `Footer.astro`, `pages/*.astro`. 5. Moment signature : jauge des ponts (recette ci-dessus), à construire en phase 2. 6. Palette 4 à 6 rôles, références nommées : `tokens.css:1-3`. 7. Défauts évités : pas de crème/terracotta, pas d'acide sur noir, pas de violet, pas de verre, pas d'eyebrow sur chaque titre (étiquettes seulement en tête de pont), pas de 01/02/03, polices hors liste réflexe. 8. Test de généricité : § Système. 9. Détails 7 vers 8 : sélection aux couleurs du pont, focus dans l'accent (`engine.css:33`), favicon (C et vague, `public/favicon.svg`), OG composée (`public/og.png`, à affiner en phase 3), pied comme composition finale, 404 dans le concept.
10. Polices : Cabinet Grotesk et Switzer, 4 fichiers, 2 préchargés (`Base.astro`). 11. Échelle fluide unique : `tokens.css`. 12. Display réglé : `.display` dans `site.css`. 13. Corps et UI : `engine.css`/`site.css`. 14. Typographie française : « », apostrophes, insécables dans `site.ts`.
15. Grille 12 colonnes, lignes fortes : `site.css` (cadre quatre coins non retenu, les ponts sont séparés par des filets, justifié par la coupe). 16. Familles de section : affiche, paire, ticket+média, données, index, narration, pied : au plus une fois par page. 17. Hero en 3 s : nom, lieu, menu 48 €, deux CTA dans la flottaison aux 4 viewports (mesuré : CTA bas 857/697/677/676 px). 18. Mobile 390 recomposé : titre 22vw, une colonne ; strips horizontaux sans objet en phase 1.
