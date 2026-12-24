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
   matrice : chantier_ouverture, fond_percu (clair_neutre|clair_chaud|sombre|sature|evolutif), accent_hue (0-359 ou
     null si achromatique), type_heros (nom_geant|typo_seule|photo_pleine|photo_cadree|objet|schema|outil|mosaique|
     portrait), sujet_premier_ecran (realisation|chantier|personne|lieu|services|faq|outil|prix|methode|manifeste|avis),
     actifs_contenu (blocs mis en avant, dans l'ordre), centre_personne (bool),
   risques, cliches_evites, genericite_test
   ```
   `consignes_construction` reçoit aussi, à la reprise, chaque réserve de la critique qui concerne la direction : c'est
   le seul canal vers le constructeur.
8. Contraintes : Astro + socle commun `gabarits/_socle-portfolio/` ; GSAP (ScrollTrigger, SplitText, Flip) chargé à la
   demande selon `code_M` ; canvas ou WebGL pour 3 directions au plus ; ni vidéo tournée ni modèle 3D sur mesure.
9. **Contrôle par script, jusqu'à 0 FAIL** : `scripts/q.sh <slug>-matrice python3
   agents/portfolio-creation/outils/matrice-diversite.py <slug>`. Il vérifie le contrat de chaque cahier (champs,
   données consommées non null, segment principal démontrable, photo d'ouverture, portrait, pitch de galerie, pages
   intérieures) et la matrice de collection (chantier ≤ 2, clair neutre ≤ N/3, accent à ±20° ≤ 3, type de héros et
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

Réponds par l'objet demandé : ids (liste complète), matrice_ok, et les N noms avec leur pitch_galerie.
