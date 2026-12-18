# DESIGN Lunch Garden, variante awwwards : « La journée continue »

## Brief
- Sujet : le restaurant Lunch Garden de Jambes (Namur), avenue Prince de Liège 57, brasserie familiale belge en self-service, ouverte chaque jour de 8 h 30 à 21 h 30 (site de la marque, 18/12/2026).
- Publics : familles (menu enfant 6,99 €, aire de jeux), étudiants (Student Deal), groupes dès 15 personnes, habitués du midi, petits-déjeuners du dimanche.
- Métier : venir sans réserver, lire la carte, appeler. Groupes : formulaire du site de la marque.
- Ressources : 39 photos de la marque (aucune de Jambes), pas de logo en fichier, peu de prix confirmés, pas d'équipe nommée.
- Contraintes : statique, `base` `/lunch-garden/awwwards/`, noindex, pied KYW.
- Hypothèses : établissement de Jambes (le siège BCE est à Zaventem) ; téléphone du site ; aucun prix inventé (« prix en restaurant »).

## Trois concepts
| | A. La journée continue | B. Le plateau | C. La table ronde |
|---|---|---|---|
| Territoire | rythme horaire | matière du métier : le self | lieu et culture : le rendez-vous |
| Phrase | Treize heures d'ouverture : le site est une règle graduée de 8 h 30 à 21 h 30 | La carte se parcourt comme on pousse un plateau le long du comptoir | Un site vu du dessus, comme les tables rondes des photos |
| Règle de mise en page | une règle horaire sur chaque page, sections classées par heure | stations successives | cercles et rayons |
| Verbe | pointer | glisser | rassembler |
| Voix typo | condensée de signalétique | idem | ronde |
| Palette | vert plateau, frite, tomate | idem | bois |
| Ancre | 8 h 30 à 21 h 30, 7 j sur 7 ; pannenkoeken 14 h 30 à 17 h ; deals dès 17 h | salad bar et buffet de desserts | table ronde des photos 10 et 15 |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 2 | 3 / 5 / 4 / 3 | 4 / 3 / 3 / 3 |

Test de l'échange : A ne tient qu'avec un restaurant ouvert 13 h d'affilée avec une offre datée à chaque tranche ; B tient pour toute cafétéria ; C pour toute table de groupe. Choix : A. Détails gardés : de B, le buffet de desserts en photo ; de C, la table ronde en photo d'histoire.

## Concept Card
- Idée : un restaurant ouvert treize heures sans interruption, tous les jours : le site est la journée, du premier café à 8 h 30 au dernier plateau à 21 h 30.
- Métaphore : la règle graduée de la journée (pointeuse de salle, règle de chantier).
- Signature (et recette) : la règle horaire, une graduation par heure, bandes de l'offre (Ontbijt, pannenkoeken 14 h 30 à 17 h, soirs de deal dès 17 h), curseur. Phase 2 : curseur piloté par le défilement (scrub ScrollTrigger, motion.md) et allumage de la bande atteinte ; au repos, le curseur avance à l'heure réelle.
- Émotion (3 premières secondes) : « c'est ouvert, venez comme vous êtes ».
- Verbe : pointer.
- Capture : la règle pleine largeur sous « LUNCH GARDEN » avec 8 h 30 et 21 h 30 en grand.
- Ancre : ouvert de 8 h 30 à 21 h 30, tous les jours (site de la marque).
- Théâtre : loader non (le restaurant est ouvert, l'information est la première image) ; GL non (photographie documentaire de table, l'enjeu est l'usage : horaires, prix, venir).

## Système
- Palette : ground `#0A3A32` (vert du site de la marque, murs et liseré des assiettes), ink `#F4EFE0`, muted `#A9C2B7`, line ink à 26 %, accent `#FF7650` (sauce tomate des boulettes), frite `#F2B632` (frites, bandes), curtain `#082A25`. Papier (sections alternées) : bg `#EFE8D6` (bois blanchi des tables), ink `#0A3A32`, muted `#46594F`, accent `#B92D16`. Contrastes mesurés : encre sur vert 10,98 ; muted sur vert 6,66 ; accent sur vert 4,45 (texte large et fonds seulement) ; accent papier 4,81.
- Défauts écartés : pas de crème + serif + terracotta (sans-serif condensée, vert profond), pas d'acide sur noir, pas d'eyebrow systématique, pas de 01/02/03.
- Typo : Big Shoulders 800 (display, majuscules, interligne 0,82 à 0,92, interlettrage négatif de 0,005 à 0,015 em) ; Figtree 400 et 600 (corps 16 à 18 px, interligne 1,5). Échelle `--t-mega` à `--t-xs` fluide. Prix en display, `tabular-nums` sur les montants entiers. Insécables « 8 h 30 », « 6,99 € ».
- Grille : 12 colonnes (une seule colonne au téléphone), lignes fortes à gauche (gouttière) et à la colonne 8. Humeurs d'espacement : s-lg, s-md, s-sm. Rayon 0.
- Mouvement (à faire en phase 2) : easing `ease.out`/`inOut` de l'engine ; hover CTA : remplissage de bas en haut (déjà en CSS) ; nav : soulignement qui s'étend ; liens texte : épaisseur du soulignement ; images : aucun. Repos : le curseur de la règle avance à l'heure réelle, sur l'horloge unique.
- Plan : accueil = poster (titre une ligne, texte + photo) / règle ; index (journée en 4 lignes) ; paire asymétrique (classiques) ; données (prix) ; mur (devise) ; pied (téléphone en très grand). Carte : tête collante à gauche et liste à droite par tranche. Mobile 390 : colonne unique, un graduation sur deux, titre sur deux lignes.
- Test de généricité : un modèle générique mettrait une photo plein cadre et un titre centré ; remplacé par la règle horaire, un titre sur une ligne et des prix en display.

## Sur-utilisation de la skill (phase 1)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md : aucun (pas de braise, pavage, gril, cadre, solde, phrase unique).
3. Concept Card exacte, verbe « pointer » : ci-dessus.
4. Concept au pied, carte, réservation, 404 : `Regle.astro` utilisée dans `Footer.astro`, `carte.astro`, `reservation.astro`, `404.astro` (variante `ferme`).
5. Moment signature : la règle ; recette scrub en phase 2.
6. Palette 4 à 6 rôles et références : `src/styles/tokens.css:1-3`.
7. Defaults to avoid : aucun (vert profond, sans-serif condensée, pas de gradient violet, pas de verre).
8. Test de généricité : ci-dessus.
9. Détails 7 vs 8 : favicon de l'identité (`public/favicon.svg`, règle et LG) fait ; sélection engine.css ; focus accent engine.css ; pied en composition finale fait ; 404 dans le concept fait ; OG composée : à faire en phase 2 ou 3 (`public/og.png` manquant).
10. Polices : `public/fonts/` 3 fichiers, 2 préchargés (`Base.astro`).
11. Échelle fluide unique : `tokens.css`, `--t-mega` 15 rem pour `--t-body` 1 rem.
12. Display réglé : `.display` dans `site.css`.
13. Corps et UI : 16 à 18 px, UI 12 à 14 px.
14. Typographie française : insécables, apostrophes courbes, guillemets, grep tirets : 0 (contrôlé sur les 5 pages rendues).
15. Grille 12 colonnes, lignes fortes : `.grid`, séparateurs `border-top: 2px`. Pas de cadre quatre coins (justifié : la règle joue ce rôle de repère).
16. Famille de section au plus une fois par page : respecté sur l'accueil.
17. Hero en 3 s : nom, horaires, appel visibles à 1440×900 (cta à y 605) et 1280×720 (y 566).
18. Mobile 390 recomposé : colonne unique, titre sur deux lignes, graduation allégée, pas de débordement (scrollWidth 390).
