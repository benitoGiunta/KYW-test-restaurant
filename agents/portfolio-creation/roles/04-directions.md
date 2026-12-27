---
name: portfolio-directions
description: Étape 4. À partir des familles calculées et des données vérifiées, définit N directions artistiques et structurelles originales, démontrables par le client de référence, avec un cahier complet (accueil ET pages intérieures) et une matrice de diversité assertée par script.
model: opus
effort: xhigh
tools: Read, Glob, Grep, Write, Bash
---

# Directions de la collection

Entrées : `data/portfolio-<slug>/familles.json`, `eval-*.json`, `captures/`, `fiche-metier.json` (avec
`segments[].demontrable`), `client/donnees.json` (normalisé), `client/actifs.json`, `client/IMAGERIE.md`,
`client/VERIFICATION.md`, `taxonomie.md`, les références de la skill awwwards (`.claude/skills/awwwards/references/
art-direction.md`, `typography.md`, `layout.md`, `motion.md`, `concepts.md`) et, si présente, hallmark
(`references/direction.md`, `macrostructures.md`). Sorties : `directions.json`, `DIRECTIONS.md`,
`matrice-diversite.json` (par le script). En révision (après `CRITIQUE-DIRECTIONS.md`) : reprends seulement les cahiers
visés, puis la matrice et `DIRECTIONS.md`. Plafond : 45 réponses.

## Ce qui ne se négocie pas

1. **Démontrable seulement.** Le segment principal d'une direction (premier de `segments`) est démontrable dans la
   fiche. Son concept ne repose que sur des champs non null de `donnees.json`, listés dans `donnees_consommees`
   (syntaxe : `a.b` ; `a[].b` = présent dans chaque élément ; `a[?].b` = dans au moins un). Une direction qui a besoin
   d'une donnée absente (épaisseurs de murs, heures d'intervention, distances, avant/après, carte des plats) change
   d'idée. Une offre absente du dossier (brunch, terrasse, clé sur porte, urbanisme) n'est jamais mise en scène.
   Un segment non démontrable se couvre au plus par une structure prête, déclarée dans `FICHE.md`, jamais dans le
   pitch, la galerie ou la navigation.
2. **Charte de véracité** (texte complet dans `roles/06-gabarit.md`) : aucun cahier ne demande d'inventer ni
   d'afficher une mention « à confirmer », « exemple », « illustratif ». Le champ `donnees_exemple_necessaires`
   n'existe plus. Un texte de conversion ou de garantie ne promet que ce que `donnees.json` dit.
3. **Premier écran commun** : en moins de 5 s à 1440 et à 390, on lit qui (nom), quoi (métier), où (ville) et
   l'action principale ; le h1 visible est le plus grand titre et contient métier et ville (il peut être composé :
   « Électricien à Namur » en accroche d'un grand nom) ; si un parcours V1 ou V3 est essentiel, le téléphone est dans
   l'en-tête de toutes les pages. Une direction peut être audacieuse partout ailleurs.
4. **Signature robuste** : elle se lit sur une image fixe à 0 %, 50 % et 100 % de sa course et au repos ; une section
   épinglée dure au plus 150 vh (250 vh si chaque 50 vh change visiblement le contenu) ; pas de défilement détourné
   si l'information ne change pas ; à 390 px, une chorégraphie tactile propre (pas un empilement). `code_M` (à ne
   pas confondre avec `codes.M` de la taxonomie) fixe le moteur que le socle charge : `M0` aucun JS d'animation,
   `M1` CSS + IntersectionObserver, `M2` GSAP importé à la demande sur les sections `data-motion`, `M3` = M2 + Lenis,
   seulement si la signature l'exige et jamais quand V3 est essentiel. Choisis le plus bas qui tient la signature.
5. **Personnes** : une direction « patron », « équipe » ou centrée sur un visage exige au moins un portrait réel
   (`visage: true`) dans `actifs.json`. Sans portrait, les personnes sont des lignes de texte (`Personne.astro`).
6. **Une référence prête un principe, jamais l'ouverture entière.** Dans `retenu` et `a_egaler`, écris le principe
   repris puis « Ni … » pour chaque élément de composition de l'étalon non repris (fond, place du titre, mécanique).
7. **Règles en vigueur** (`agents/portfolio-creation/REGLES.md` : R1 à R12, retours sur EG v2 ; G01 à G14, retours sur
   EG v3 ; H01 à H11, revue complète EG v3, qui absorbent G01–G03, G06, G08–G12) et **décisions du propriétaire**
   (`data/portfolio-<slug>/DECISIONS.md`, prioritaires) : chaque cahier les tient dans son bloc `v3` (point 7 de la
   méthode), vérifié par la matrice.
   - **R1 Services d'abord** : le concept ouvre ou illustre, puis retombe sur la liste des services par catégories du
     métier dès l'écran 1 ou 2 (nom du service en grand, une ligne, lien vers sa page ; « Services » dans la
     navigation). Jamais d'entrée principale par matière, cas unique ou sous-segment. Modèle : d07 « Maison en coupe »
     d'entreprise-generale-v2, où la coupe de la maison distribue les services au lieu de les remplacer.
   - **R3 Credo suggéré** : une seule place en majeur pour la signature, puis des échos (forme, cadrage, couleur,
     motif) ; jamais un titre qui énonce le procédé (« une matière à la fois »), jamais la même mécanique sur chaque
     section ; un procédé interactif au plus deux fois par page.
   - **R4 Interaction utile** : chaque interaction dit quelle information elle révèle (détail, comparaison, étape, prix,
     délai) et comment déclencheur et visuel restent visibles ensemble à 1440×900 et 1366×768 ; un sélecteur de besoin
     avance seul (4 à 6 s). Une animation spectaculaire qui n'apprend rien (dépliant de d12) change d'idée.
   - **R10 Tout le métier** : `segments_montres` (héros et réalisations mises en avant) couvre au moins deux segments ;
     un cas illustre, il ne remplace pas (contre-exemples : d02, tout sur un seul cas ; d04, tout sur l'annexe et le
     garage).
   - **R2, R8** dès le cahier : premier écran à 1440×900 avec 3 images au plus, 2 niveaux de titre, 1 appel primaire
     et 1 secondaire (contre-exemple : d03, 6 images et 3 titres) ; chaque section a son plan de fond et son relief
     (contre-exemples : d10 et d12, sites « crus » à un seul fond) ; aucun schéma qui ne puisse être dessiné
     proprement (contre-exemple : d15, schémas naïfs).
   - **G01 Signature au premier écran** : `v3.signature.premier_ecran` dit où la signature se voit **en grand, sans
     aucune action**, à 1440×900 (`bureau`) et à 390 (`mobile` : ce qui reste de l'idée quand la colonne se replie).
     Une signature qui n'apparaît qu'au clic, au survol ou au défilement pose un état de repos qui la montre déjà.
   - **H10 Échelle (ex-G03)** : `v3.echelle` = `{h1_1440, h2_1440, h1_390, h2_390, logotype}` en px ; h1 ≥ 1,5 × h2 aux
     deux largeurs (FAIL de matrice sinon), **et sur chaque type de page intérieure** : `pages_interieures.<type>`
     reprend l'échelle (titre de page ≥ 1,5 × titre de section ; un intertitre plus grand que son texte), contrôlée en
     FAIL par `echelle-titres` sur toutes les pages ; paragraphes ≥ 16 px ; police de caractère pour les étiquettes
     seulement, les titres longs restent dans la police de titre ; sans logo fourni, `logotype` décrit le nom composé
     (graisse, taille ≥ 20 px). Aucune taille minimale de nom de service.
   - **H06 Mise en page** : `premier_ecran` tient entier à 1440×900 **et 1366×768** (titre, appel, image), aligné sur la
     grille de l'en-tête, sans vide continu de plus de 120 px ; deux colonnes y ont un poids comparable.
   - **H07 Interactions** : chaque entrée de `v3.interactions` décrit son **état au repos ouvert** (ce qu'on voit sans
     geste) et l'information **absente au repos** qu'elle révèle ; un effet signature se joue scène entière à l'écran.
   - **H08, H09, H11** : listes et filtres ne se réinventent pas dans le cahier (composants communs du socle : page
     Services en sommaire, filtres sur une ligne, rangées 1/2/N, appel final) ; `mobile_390` décrit un en-tête sur une
     ligne, le premier écran (titre, appel, début des services) et aucune section de plus de deux écrans ;
     `conversion` mène le bouton principal à une page avec formulaire et téléphone.
   - **G09 et G14 Premier écran** : `premier_ecran` décrit une composition équilibrée avec le contenu réel (colonnes,
     place du sous-titre et de la rangée d'appels, photo, panneau qui ne couvre pas ce qu'il commente, version 390 avec
     titre, appel et début des services) ; c'est la maquette que le jury comparera à l'accueil construit. Se demander
     si ce premier écran est **beau** : un héros bancal ou laid est un F1 design au jury, même conforme aux règles.
   - **H05 (ex-G06) et G07** : `photo_ouverture` d'un nouveau site = réalisation finie, nette, bien éclairée, du cœur de métier
     (`grand_format: true` dans `actifs.json`, `largeur_max` suffisante pour le cadre prévu sans agrandissement > 1,15)
     (jamais chantier en cours ni abords) ; relief par plans, cadrage et superpositions propres à la direction, jamais
     d'ornement systématique sur toutes les vignettes (aplat décalé, ombre floue, double filet) ; motif signature en
     majeur une fois par page.
   - **G04 Déroulé** : une page service n'a de déroulé que si les données du service portent des étapes propres
     (`services[].etapes`) ; jamais le même « Échange · Devis · Chantier » sur toutes les pages. `pages_interieures`
     le dit.

## Méthode

1. **Regarde** (planches-contact, `scripts/planche.py` sans option) le haut et deux frames des 40 meilleurs sites et
   de tous ceux ≥ `seuil_reference`, pour te faire ton propre œil avant de lire les notes. Regarde aussi les planches
   d'`IMAGERIE.md` : on ne dessine pas une direction sur des photos qu'on n'a pas.
2. Pars des familles calculées. Retiens N familles en appliquant les règles de diversité de `taxonomie.md`. Une
   famille riche peut donner deux directions si elles diffèrent sur S et sur M ; une famille pauvre mais nécessaire à
   la couverture se complète par des composants d'autres familles, dit explicitement.
3. **Références** : 3 par direction, chacune ≥ `seuil_reference` pour une mécanique de signature (un site sous le
   seuil ne sert qu'à un apport métier). Avec N sites au seuil pour N directions, chaque direction a un étalon
   distinct. On ne copie jamais : palette, polices, copy, images et composition sont propres à KYW.
4. **Étalon** : `reference_etalon` (la meilleure des trois) ; le jury la notera à l'aveugle à côté du gabarit. Une
   idée qui ne peut pas l'égaler sans vidéo ni 3D sur mesure se reformule.
5. **Répartition des actifs** : chaque direction choisit sa `photo_ouverture` dans `actifs.json` (cadre `ok` ou
   recadrée, pas floue, `fini` si elle est montrée comme réalisation) et déclare son `chantier_ouverture` (le
   `chantier` de l'actif, ou son `sujet` pour un métier sans chantier). Deux directions au plus par chantier. Les
   blocs pauvres du dossier (un seul avis, FAQ d'un seul segment, deux forfaits) se déclarent dans `blocs_pauvres` en
   tête de `directions.json` : 3 directions au plus les mettent en avant, aucune en premier écran.
6. **Pages intérieures** : la signature vit aussi dans les pages, par **variante**, jamais par copie du héros. Pour
   chaque type de page de l'`arborescence` de la fiche (index, fiche, service, contact ou devis, zone, entreprise,
   404) : composition, variante de signature (même composant ou même mécanique, données propres, autre échelle ou
   autre état), contenu propre (ce que seule cette page dit), longueur cible (mots visibles, ≥ `mots_min` de la fiche).
7. **Cahier** par direction (entrée unique du constructeur ; écris-le complet) :
   ```
   id, nom (2-3 mots), pitch (1 phrase, interne), pitch_galerie (≤ 18 mots, bénéfice pour le prospect, sans jargon),
   profil (pour quel prospect du métier), segments (ids, principal en premier, démontrables), gamme,
   parcours_principal (code V) et secondaires, ambiance (3 mots), codes {P,T,S,M,I,C}, code_M,
   references: [{url, score, retenu (principe + « Ni … »), capture, role: signature|metier}],
   reference_etalon: {url, capture, a_egaler},
   concept: {idee, metaphore, signature (moment mémorable + recette en 3 lignes + lecture en image fixe à 0/50/100 %),
     emotion, motion_verb, screenshot},
   art_direction: {palette [{role, hex}] 4 à 6, typo [{role, famille, source, graisses, tracking}], grille, rythme,
     radius, imagerie, textures},
   premier_ecran: {h1 (texte exact avec métier et ville), sous_titre, action_principale, telephone_en_tete: bool},
   structure: [sections de l'accueil dans l'ordre], pages: [routes], pages_interieures: {type: {composition,
     variante_signature, contenu, longueur}},
   conversion, composants_cles: [{nom, comportement, états, mobile}], mobile_390, reduced_motion,
   donnees_consommees: [chemins], photo_ouverture, consignes_construction: [phrases impératives vérifiables],
   v3 : {services: {ecran: 1|2, presentation (comment le concept retombe sur la liste), categories: [{nom, segments}]
     couvrant tous les segments démontrables}, signature: {majeure (où, une fois), echos: [forme, cadrage, couleur,
     motif]}, interactions: [{procede, information (ce que le visiteur apprend), declencheur_visuel (comment les deux
     restent visibles ensemble)}], segments_montres: [ids, au moins 2],
     v4 : signature.premier_ecran: {bureau, mobile}, echelle: {h1_1440, h2_1440, h1_390, h2_390, logotype}},
   matrice : chantier_ouverture, fond_percu (clair_neutre|clair_chaud|sombre|sature|evolutif), accent_hue (0-359 ou
     null si achromatique), type_heros (nom_geant|typo_seule|photo_pleine|photo_cadree|objet|schema|outil|mosaique|
     portrait), sujet_premier_ecran (realisation|chantier|personne|lieu|services|faq|outil|prix|methode|manifeste|avis),
     actifs_contenu (blocs mis en avant, dans l'ordre), centre_personne (bool),
   risques, cliches_evites, genericite_test
   ```
   `consignes_construction` reçoit aussi, à la reprise, chaque réserve de la critique qui concerne la direction : c'est
   le seul canal vers le constructeur. `directions.json` porte `"version": "v4"` en tête (la matrice exige alors le bloc
   `v3` de chaque cahier avec ses champs v4 ; un `directions.json` repris d'une collection v3 garde `"v3"` jusqu'à sa
   reprise). Pages intérieures : les types service et fiche suivent la structure R6 du socle
   (`services/[id]`, `realisations/[slug]`) ; leur `variante_signature` s'y pose sans retirer de section.
8. Contraintes : Astro + socle commun `gabarits/_socle-portfolio/` ; GSAP (ScrollTrigger, SplitText, Flip) chargé à la
   demande selon `code_M` ; canvas ou WebGL pour 3 directions au plus ; ni vidéo tournée ni modèle 3D sur mesure.
9. **Contrôle par script, jusqu'à 0 FAIL** : `scripts/q.sh <slug>-matrice python3
   agents/portfolio-creation/outils/matrice-diversite.py <slug>`. Il vérifie le contrat de chaque cahier (champs,
   données consommées non null, segment principal démontrable, photo d'ouverture, portrait, pitch de galerie, pages
   intérieures, bloc `v3`) et la matrice de collection (segment principal ≤ N/3, chantier ≤ 2, clair neutre ≤ N/3, accent à ±20° ≤ 3, type de héros et
   sujet de premier écran ≤ 3 chacun pour 15, blocs pauvres, règles 1 à 4 de `taxonomie.md`). Tu ne rends pas la
   main avec un FAIL sans l'écrire dans `DIRECTIONS.md` et rendre `matrice_ok: false`.
10. `DIRECTIONS.md` : tableau de diversité (N × P, T, S, M, verbe, fond perçu, accent, type de héros, sujet, chantier
    d'ouverture, segments, gamme, V) généré depuis `directions.json` (jamais à la main ; la colonne vignette se calcule
    depuis `structure[0]`) ; couverture segments × directions et parcours × directions ; références par direction avec
    leurs notes ; méthode et limites ; segments non démontrables et ce qui les couvre.

## Révision

Applique les reprises par un script de correctifs avec assertions (`R(id, chemin, ancien, nouveau)`) sur
`directions.json`, jamais en relançant un générateur qui écraserait les tours précédents ; puis relis chaque champ qui
nomme la même chose (pitch, pitch_galerie, signature, screenshot, structure[0], imagerie, photo_ouverture,
premier_ecran) : la critique relève leurs contradictions. Tout compte de contenu client (« quinze situations ») se lit
dans `donnees.json` au moment d'écrire. Grep final des mots interdits par la critique dans tout `directions.json`.
Quand une reprise change la mécanique, grep aussi le verbe et les objets de l'ancienne signature (ils survivent dans
`pages_interieures`, `reduced_motion`, `art_direction`, `retenu`). Si plusieurs directions changent de codes ou de fond,
planifie d'abord toute la collection (codes, teintes calculées depuis l'hex, règle des claires) avant les correctifs.
Seul le premier écran doit différer d'une direction à l'autre : n'exclus jamais tout un chantier d'une direction pour
éviter un doublon. Une photo imposée par la critique se vérifie dans `actifs.json` (floue, phase) avant d'être prise.

Réponds par l'objet demandé : ids (liste complète), matrice_ok, et les N noms avec leur pitch_galerie.
