# Revue raw-skills · Parfums d'Asie · passe 2

Verdict : **A_CORRIGER** (0 F0, 2 F1, 1 F2, 5 F3)

Lecture en une ligne de l'idée du site : une carte qu'on commande au numéro, sous les lanternes rouges de la salle, chaque bloc pendu à un cordon.

## Scores /10

- Design : 7. Titre dégagé du cadre et objet lanterne cohérent ; le premier écran bureau montre surtout la rue et une tache floue.
- Usabilité : 8. Les 10 liens de familles ouvrent le bon volet à 1440, 768, 390 et 360 ; « boeuf », « oeuf » et « 62a » trouvent.
- Créativité : 7. Médaillon numéroté, cordon et 404 « Ce numéro n'est pas à la carte » restent propres à ce restaurant.
- Contenu : 7. Faits conformes au dossier ; un paragraphe d'accueil est rédigé comme une note de recherche.
- Technique : 8. 0 erreur console, 0 lien interne mort, 0 débordement, axe 0 violation sur 5 pages x 4 largeurs ; CLS 0,052 sur la carte.

Base des preuves : `QA-revue2.md` et ses deux planches, puis mesures Playwright sur les 5 pages à 1440, 768, 390 et 360 (axe, débordement, console, liens, familles, recherche, mouvement réduit, CLS).

## Vérification des corrections de REVISION-1

| id | état | preuve |
|----|------|--------|
| F0-1 | confirmé | « Prix pour plats à emporter » : accueil, tête de carte, vedette, familles |
| F1-1 | confirmé | « Midi et soir, sauf le mardi midi » |
| F1-2 | confirmé | h1 « Sous les lanternes, côté vitrine » |
| F1-3 | confirmé | « 116 plats numérotés et 6 boissons » ; volet « 6 boissons » |
| F1-4 | confirmé | volet ouvert, 8 px sous la barre, aux 4 largeurs |
| F1-5 | confirmé | « boeuf », « bœuf », « oeuf » : 16 plats |
| F1-6 | confirmé | axe : 0 violation (accueil, carte, salle, infos, 404.html) |
| F1-7 | confirmé | titre sous le cadre à 1440 et 390 |
| F1-8 | **partiel** | voir R1 |
| F1-9 | confirmé | plus de notes d'avis |
| F1-10 | confirmé | « Quelques numéros de la carte », plats 26 et 15 nommés |
| F2-1 | confirmé, avec régression | barre sur deux lignes ; voir R3 |
| F2-2, F2-3, F2-4 | confirmés | faux plan retiré ; note allergènes présente ; numéro dans le bouton bureau |
| F2-5 | fait, texte à reprendre | voir R2 |

Non retenus depuis le QA : la violation de contraste « 404 » vient de la 404 racine servie par `serve.mjs` (`404.html` du site : 0 violation) ; les WARN de tirets sont les demi-cadratins des plages horaires.

## Findings

### F1 majeurs

**R1 · Premier écran bureau : ni tables ni vases, l'enseigne voisine remplacée par une tache.**
`src/pages/index.astro` (photo `salle-lanternes.jpg`), `src/styles/global.css:226` (cadrage défini pour le mobile seulement). Preuve : `.shots-parfums-d-asie-raw-skills-revue2/home/d-01-hero.png` : le bandeau large coupe la moitié basse de la photo ; restent la rue vue à travers la vitre, le commerce d'en face, le lettrage à l'envers et un rectangle flou gris d'environ 340 x 55 px bien visible. L'`alt` annonce « banquettes brunes, vases bleus et blancs », absents à l'écran. La photo source et la vue 390 les montrent bien.
Correction : sur bureau, donner à la photo un cadre proche de 3:2 ou 1:1 (titre à côté) pour garder lanternes, vases et tables, ou ouvrir sur `tables-vitrine.jpg` / `table-dressee.jpg` sans enseigne ; dans les deux cas la tache ne doit plus se voir au centre.

**R2 · L'accueil parle du restaurant comme d'une source.**
`src/pages/index.astro:53` : « La maison propose une cuisine traditionnelle chinoise et thaïlandaise **et cite** le canard laqué pékinois et le bœuf à la sauce teppan. » C'est la formulation du dossier (« citées par le site »), pas un texte destiné au client du restaurant.
Correction : « Une cuisine traditionnelle chinoise et thaïlandaise, avec le canard laqué pékinois et le bœuf à la sauce teppan. La salle accueille un anniversaire, un dîner d'affaires ou un repas pour se faire plaisir. »

### F2 mineur

**R3 · CLS 0,052 sur la carte à 1440 px (seuil 0,05).**
Mesuré deux fois (QA et revue) : à l'arrivée de la police web, la barre des familles se recompose (« Légumes » passe de la première à la seconde ligne) et la navigation d'en-tête glisse de 22 px. Polices bloquées : aucun décalage.
Correction : précharger les polices de la barre et de l'en-tête, ou déclarer une police de repli ajustée (`size-adjust`), ou fixer le retour à la ligne de la barre.

### F3 finitions

- **R4** Pied de page : « le mardi le soir seulement », sans « sauf jour férié » (`Pied.astro`, toutes les pages).
- **R5** Carte à 390 px : la photo de tête n'occupe que deux tiers de la largeur ; « 5 plats » se casse sur deux lignes dans le volet « Spécialités à la vapeur ».
- **R6** « Deux autres vues, côté comptoir et côté mur. » (`salle.astro:52`) est du remplissage ; « Trouver la lanterne » (`infos.astro:41`) n'aide pas à trouver l'adresse.
- **R7** « Lunch à emporter 8,00 € par personne » : « par personne » à retirer.
- **R8** Accueil bureau : le bouton « Réserver » masqué garde sa place, la navigation flotte à environ 330 px du bord droit sur le premier écran.

## Ce qui est bien (à ne pas casser)

1. La carte : numéro, nom et prix lisibles, liens de familles et recherche fiables aux 4 largeurs, mention « à emporter » au bon endroit.
2. L'objet lanterne (cadre, cordon, médaillon) tenu sur les 5 pages ; mouvement réduit : contenu entièrement visible, 0 animation en cours.
3. Base technique : 0 erreur console, 0 débordement, 0 violation axe, `noindex`, mention et logo KYW, JSON-LD avec adresse et horaires.
