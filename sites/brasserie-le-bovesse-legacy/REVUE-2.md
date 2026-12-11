# Revue legacy · Brasserie Le Bovesse · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une brasserie namuroise en vert sapin, héros escalope-sauce avec carte « Réserver une table », menu de Noël à 55 € en grand chiffre, carte en listes à prix, puis une section crème pour les horaires qui casse enfin le monochrome ; sobre, lisible, exact, mais une photo de terrasse en pleine largeur montre encore des clients reconnaissables.

Fraîcheur des preuves : `src/` et `public/` plus anciens que `dist/` (`find -newer` vide, dist 10:29) ; captures de QA-revue2 (10:30 à 10:37) postérieures au dist, donc réutilisées (planches accueil et carte lues). Contact et `404.html`, absents du QA (3 pages dont une 404 brute), mesurés ici : serveur propre port 4812, PID 16615, arrêté par `kill`. Script maison `.shots/bov2-mesure.mjs` (axe-core de `node_modules` après défilement, console, requêtes, débordement, cibles < 24 px, balises, JSON-LD ; 4 pages × 1440 et 390 px) et `.shots/bov2-cap.mjs` (captures d'éléments, planches PIL).

## Vérification des corrections annoncées (REVISION-1)

| id | annoncé | constat | verdict |
|---|---|---|---|
| F1-1 portrait accueil | recadré sur le plateau, sans visage, alt réécrit | `1440-serveur.png` et `390-serveur.png` : chemise, stylo, plateau de bières, aucun visage ; `serveur-1600` absent du dist ; **mais l'alt cite « tasses de café en bas à gauche »**, introuvables dans le cadrage (voiture en bas) : voir F2-1 | corrigé, alt à reprendre |
| F1-1 contact | crop de la véranda, intérieur flouté | `1440-contact.png` : plus aucun visage, `facade-*` absent du dist ; mais la moitié basse est un flou gaussien en dégradé : voir F2-2 | corrigé, rendu à améliorer |
| F2-1 JSON-LD | bloc `Restaurant` | 1 bloc, JSON valide, `Restaurant` avec 3 `openingHoursSpecification`, sur index, menu, contact et 404 ; adresse, `+3281307665`, e-mail et horaires identiques à `donnees.json` (lun-jeu 09-23, ven-sam 09-00, dim 09-23) ; aucune note ni avis | corrigé |
| F2-2 og:image | `og:image`, `og:url` | présents sur les 4 pages, URL absolues sous `https://kyw-test-restaurant.vercel.app/brasserie-le-bovesse/legacy/` (valeur par défaut d'`astro.config.mjs`, identique aux autres sites du dépôt) ; `escalope-1600.webp` répond 200 | corrigé |
| F2-3 coquille | « environ 250 gr » | dist : « environ 250 » ×1 (index) et ×2 (carte), 0 « environ250 » | corrigé |
| F2-4 monochrome | section crème des horaires | `bov2-1440-creme` (planche `pl-a`) : fond `oklch(0.97 0.012 85)`, titre vert très foncé, tableau d'horaires, bouton orange ; axe 0 violation sur la page ; mobile identique (`pl-b`) | corrigé (une seule rupture sur toute la page, suffisant pour une brasserie sobre) |
| F3-4 tel | `tel:+3281307665` | 2 liens sur index, 1 sur carte, 2 sur contact, tous sans espaces | corrigé |
| F3-5 suggestions | « Les suggestions du mois » | titre visible sur `d-03-scroll.png` ; 0 occurrence de « le gibier » | corrigé |

Régression : aucune. Axe : 0 violation sur 4 pages × 1440 et 390 px (la 404 du QA à 4,36 : 1 était la réponse brute du serveur, la vraie `404.html` est à 0). Console 0, requêtes en échec 0, 0 réponse ≥ 400, scrollWidth = largeur de fenêtre (1440 et 390) partout, 0 cible < 24 px, un `h1` et `lang="fr"` par page, `noindex` sur les 4, mention « Maquette KYW, certaines données sont illustratives » et un seul logo `.kyw-footer__logo` sur les 4, un seul `contentinfo`. Liens : pages internes, `menu-noel.jpg`, `carte-boissons.pdf`, `logo.png` en 200 ; Zenchef, Facebook, Instagram identiques à `donnees.json`.

## Scores /10
- Design : 7. La section crème donne un vrai rythme (`bov2-1440-creme`), typographie nette, carte du héros bien posée ; reste une page verte d'un bout à l'autre et un flou grossier sur la photo de contact.
- Usabilité : 8. Réservation, téléphone et horaires dans le premier écran, 0 cible < 24 px, menu mobile, badge « Aujourd'hui » juste (vendredi), 0 débordement.
- Créativité : 5. Parti pris inchangé : vert sapin et escalope, rien de propre à Le Bovesse (la terrasse, vrai atout du lieu, n'est pas mise en scène sans exposer des clients).
- Contenu : 8. 0 écart avec `donnees.json`, 0 invention, JSON-LD exact ; un alt faux (F2-1).
- Technique : 8. Build OK, console 0, axe 0 sur 8 cas, LCP mobile 696 ms (accueil) et 736 ms (carte), CLS 0 (QA, dist inchangé depuis), JSON-LD et OG complets ; polices TTF encore livrées (F3-2).

## Findings

### F1
- **F1-2 · Clients reconnaissables en pleine largeur sur l'accueil (non traité par la révision).** Section `.terrasse` (`index.astro:49`, `terrasse-1600.webp`, ratio 21/9) : bandeau pleine largeur de clients attablés vus de face ou de profil, dont un homme barbu à lunettes et un enfant en polo bleu, nets à 1440 px (`home/d-03-scroll.png`) et à 390 px (`bov2-390-terrasse.png`). `dossier.md` § Photos : « clients reconnaissables : recadrer ou flouter, usage d'ambiance » ; même règle que F1-1 de la passe 1, qui n'avait cité que le portrait et la façade de contact. Correction : remplacer le bandeau par le crop sans personne déjà produit pour la façade (`veranda-ext`), ou recadrer `terrasse-1600` sur le haut (toit et baies de la véranda, `pos` vers 50 % 15 %, hauteur utile ~ 35 % de l'image) sans table au premier plan ; garder la légende « La grande terrasse et la véranda couverte accueillent 100 couverts au total. ».

### F2
- **F2-1 · Alt de la photo du plateau faux.** `src/data/site.ts:41` : « …tasses de café en bas à gauche » ; le cadrage (`1440-serveur.png`) montre la manche, le stylo, le plateau de verres (Jupiler) et une voiture, aucune tasse. Correction : « Un serveur en chemise blanche porte un plateau de bières et d'une boisson citronnée, vu sans visage » (ou plus court), sans élément absent du cadre.
- **F2-2 · Flou de la photo de contact peu soigné.** `bov2-1440-contact.png` : le bas de l'image (50 % environ) est un flou gaussien en dégradé qui ressemble à une image abîmée, sous un parasol noir au centre. Correction : couper l'image à la hauteur du flou (ratio 16/9 ou 21/9 sur le haut, toit, arbres et baies) plutôt que de flouter ; ou utiliser la même photo recadrée que celle proposée pour F1-2.

### F3
- **F3-1 · Formulaire de contact non relié** (`contact.astro:39`, statut honnête « Rien n'a été envoyé… ») : inchangé, pas de faux merci, acceptable en maquette.
- **F3-2 · Polices.** Gabarito et Manrope viennent encore de `fonts.googleapis.com` (sans `preload`), 3 fichiers TTF/OTF (286 Ko) par page (audit QA, 9 WARN).
- **F3-3 · « Menu de Noël 55 € » encore 3 fois sur l'accueil** (texte visible : 3 occurrences de « 55 € ») ; le lien « Voir le menu des fêtes » ouvre `menu-noel.jpg` (517 Ko) hors gabarit.
- **F3-6 · Pas de `robots.txt` ni de lien `canonical`** (3 WARN du QA) ; sans effet tant que `noindex` est posé.

## Ce qui est bien (à ne pas casser)
1. La section crème des horaires (`.band--cream`) : contraste lisible, bouton orange, tableau net, badge « Aujourd'hui » ; à garder telle quelle.
2. Le JSON-LD `Restaurant` et les méta OG : exacts vis-à-vis de `donnees.json`, sans avis ni note.
3. Le recadrage du plateau (accueil) : sans visage, rendu net, ratio 3/2 tenu à 1440 et 390 px.

## Pièges et hypothèses
- Hypothèse : le crop du bandeau terrasse (21/9, `pos` 50 % 60 %) montre des visages exploitables ; jugé sur `d-03-scroll.png` (1440) et `bov2-390-terrasse.png`.
- `bov2-cap.mjs` : le survol mesuré sur le premier `.btn` du DOM tombait sur un autre bouton ; preuve de survol non refaite (le CSS existe, voir REVUE-1). Captures `h-*` du QA non ouvertes (vignettes de 3 à 5 Ko).
- Les captures d'élément mobile de la section crème sont recouvertes par l'en-tête fixe : artefact de capture, pas un défaut.
- Auto-notation `self`, pas de jury indépendant ; sloplint non relancé.
