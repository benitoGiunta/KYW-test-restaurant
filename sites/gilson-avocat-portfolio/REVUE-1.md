# Revue portfolio · Van de Laer, Gilson & Associés · passe 1

Verdict : **BLOQUANT** (F0 1, F1 2, F2 4, F3 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une suite d'affiches numérotées bordeaux et rose, une par matière, avec le portrait et le nom des avocats, qui basculent en lamelles au défilement.

## Scores /10
- Design : 7. Affiches d'accueil fortes (portraits réels, deux tons) ; pages intérieures vides et réduites à un grand glyphe (planche 1440 : `5000`, `€`, `§`, `RDV`).
- Usabilité : 6. Téléphone et adresse au premier écran à 320, 360, 390, 1024, 1280 et 1366 ; contenu coupé en 844x390, en-tête recouvert à 320x640.
- Créativité : 7. La bascule par matière avec sommaire collant est identifiable.
- Contenu : 7. Faits tirés du cabinet, aucune note de travail ; un couple avocat-matière non prouvé.
- Technique : 8. 0 erreur console, 0 violation axe (15 pages x 1440 et 390), 0 débordement, LCP mobile 1,0 s, CLS 0,03 (QA).

## Contrôle métier et contrôles croisés (§ 9)
- Aucune ligne ALERTE. Les deux lignes §9 sont des faux positifs : « Diplôme d'études spécialisées en droit social (ULg) » est l'intitulé d'un diplôme, « revenu garanti aux personnes âgées » est un terme légal.
- Couples avocat-matière (7 matières contre les fiches sources) : un écart (F0-1). Social, fiscal, pénal, roulage et amiable conformes ; « Droit des biens » sans avocat et Rita D'Ortona sans matière, conformes.
- Tarifs : aucun montant publié. « Base horaire » et mandat conformes à l'accueil du cabinet.
- Mentions : 7 avocats avec barreau, 4 BCE, TVA, 4 adresses, `tel:` et `mailto:`, Ordre, code (`https://avocats.be/deontologie`, 200), vie privée. Assureur non repris (documents anciens) : conforme. Aucun stockage navigateur dans `src/`.
- Formulaires : aucun. Liens externes : avocats.be 200, les trois listes de gilson-avocat.be 200.

## Findings

### F0-1 · deontologie · Guillaume Van de Laer rattaché au « droit commercial »
- Où : `src/data/site.ts:116` (et `data/avocats/gilson-avocat/donnees.json`, `matieres[2].avocats`) ; affiché sur l'accueil (affiche 03, avec son portrait), sur `/matieres/contrats-droit-commercial/` et sur sa fiche `/avocats/` (« Droit des contrats et droit commercial »).
- Preuve : sa fiche source dit « pratique principalement le droit pénal, le droit des contrats, et le droit du bail » (`site-actuel/textes/avocat_guillaume_vandelaer.txt:25`), comme `avocats[].matieres`. Aucune source ne le nomme pour le droit commercial, les sociétés, les faillites ni le droit pénal des affaires que couvre cette page (§ 3, libellé composé).
- Attendu : sur sa fiche, « Droit des contrats » et « Droit du bail » (le bail y manque aujourd'hui). Sur la page matière, s'il y reste, préciser à côté de son nom « droit des contrats et du bail ». Sur l'affiche 03, même précision ou retrait, et portrait d'Olivier Van de Laer (`src/lib/cabinet.ts:9-15`). Même correction dans `donnees.json` à signaler (les autres variantes le lisent).

### F1-1 · Accueil coupé en écran bas (téléphone couché)
- Où : `src/styles/signature.css:6-9` (vue collante `100svh`, `overflow: hidden`, affiches en `position: absolute`).
- Preuve : à 844x390, sur les affiches 01, 02, 03 et 07, les boutons « Prendre rendez-vous » et « Lire » (et sur la 01 le titre « Droit social » et les noms) passent sous le sommaire. Le défilement change d'affiche, ils ne sont donc jamais atteignables. La pastille « Rendez-vous » recouvre le numéro `0471/22.42.65` du premier écran.
- Attendu : sous environ 600 px de haut, affiches empilées en flux normal (comme en mouvement réduit), sans vue collante.

### F1-2 · À 320x640, le chiffre « 01 » et le portrait recouvrent l'en-tête
- Preuve : capture ciblée 320x640 après 3 s : « 01 » imprimé sur « Van de Laer, Gilson & Associés » (nom illisible), portrait sous « Menu ». Correct à 320x568 et 360x740.
- Attendu : réserver la hauteur de l'en-tête (68 px) en haut de l'affiche, ou réduire puis masquer chiffre et portrait quand la place manque (règles `max-height` de `signature.css:116-164`). Revérifier 320x640, 640x400 et 720x450 (chiffre également sous l'en-tête).

### F2-1 · La matière « fonction publique » de France Lambinet manque
- `avocats[].matieres` et sa fiche source (« Elle traite également des dossiers relevant du droit de la fonction publique ») ; `/avocats/` n'affiche que « Droit social ». Attendu : l'ajouter à sa liste de matières (sans créer de page).

### F2-2 · Mission déformée dans la biographie de France Lambinet
- Site : « commission d'étude d'une codification du droit du travail ». Source : « Commission chargée de l'étude de faisabilité d'une codification du droit du travail ». Attendu : « commission chargée d'étudier la faisabilité d'une codification » (`src/data/site.ts:60`).

### F2-3 · Focus clavier caché sous la barre d'appel au téléphone (WCAG 2.4.11)
- 390x844, Tab : `081/73.10.93` et `o.vandelaer@me.com` sur `/avocats/`, puis deux e-mails et un bouton sur `/rendez-vous/`, s'arrêtent à y = 777 à 800, sous la barre fixe. `body` a `padding-bottom` mais aucun `scroll-padding-bottom`.
- Attendu : `html { scroll-padding-bottom: calc(var(--h-barre) + 1rem) }` sous la requête mobile.

### F2-4 · Libellés « Lire : social / biens / amiable »
- `src/pages/index.astro:16`. Français télégraphique, peu clair pour un public en difficulté (« Lire : biens »). Attendu : « En savoir plus » avec le nom complet de la matière (au moins en `aria-label` contenant le texte visible), par exemple « Voir le droit des biens ».

### F3
1. Apostrophes droites et courbes mêlées (« d’avocats » dans le h1, « Place d'Hastedon » juste dessous).
2. Boutons `.btn` à 16 px (seuil 17 px).
3. 404 à 1440x900 : la pastille « Rendez-vous » recouvre « Ordre des avocats du barreau de Namur-Dinant ».
4. Accueil au téléphone : grand vide en haut des affiches (jusqu'à la moitié de l'écran, `home/planche.png` m-02 et m-03).
5. Pages intérieures : glyphes géants `€`, `§` (deux pages), `5000` sans information, colonne de droite vide sous « Dans cette matière ».
6. « Prépension » reprise de la page ancienne du cabinet (terme remplacé) : garder « pension » et signaler `a_verifier`. Les listes de publications pointent vers l'actuel gilson-avocat.be, qui disparaîtrait avec la refonte (à noter pour le cabinet).

## Non vérifié
- Transitions en lamelles jugées sur les captures QA seulement ; pas de mesure de performance bridée de mon côté (chiffres de `QA-revue1.md`).

## Ce qui est bien
1. Aucun contenu inventé, aucun montant, aucun avis, aucune note de travail ; aide juridique exacte et limitée aux quatre avocats que l'annuaire désigne.
2. Numéro « Nouveaux clients » et adresse visibles d'emblée en portrait et au bureau, avec l'explication du cabinet sur la ligne directe ; barre d'appel au téléphone.
3. Affiches avec portraits réels et noms par matière ; sans JavaScript et en mouvement réduit, elles s'empilent et restent lisibles.
