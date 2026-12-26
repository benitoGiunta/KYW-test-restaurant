# ETAT d05 (révision de collection faite, 26/12/2026)

## Fait
- Phase 1 : copie du socle, 20 pages, données `src/data/d05.ts`, DESIGN.md (voir l'historique git).
- Phase 2 (détail dans DESIGN.md § Phase 2) : `ChampTeinte` réécrit (pile en bureau, fondu croisé des photos,
  étiquette crème fixe, teinte 500 ms ; mélange de teintes au doigt à 390 ; bascule sèche en mouvement réduit) ;
  états survol/focus (boutons, nav, photos, noms) dans base.css § « d05 phase 2 » ; entrées `data-motion` sur
  l'accueil (cascade des services, engagement, tête du devis) ; M1 pose `html.mouvement-pret` ; engagement recomposé
  (Newsreader italique ajoutée).
- Preuves (capture ciblée, port 6368) : 0 % champ pierre ; ~50 % champ rgb(128,78,67), nouvelle photo à 0,54
  d'opacité sur l'ancienne, étiquette lisible ; 100 % champ brique, boîte d'étiquette identique pour les 6 cartes ;
  déclencheur et photo ensemble à 1440×900, 1366×768, 1280×720 et 1024×768 ; 390 : mi-glisser en teinte mêlée.
  0 erreur de page. Contrôle `/`, `/services/exterieur/`, `/realisations/` : 0 FAIL, WARN page-pauvre 2 et
  cliche-metier 1 (pages intérieures, déjà connus en phase 1).

- Phase 2b (pages intérieures, 26/12) :
  - Fiche : en-tête teinté + ligne « matière » (filet de la teinte) ; travaux en `dl` (poste + ce que montrent les
    photos, `FICHES[].travaux` dans d05.ts) ; « Dans nos services » (postes inclus liés à leur service) ; séquence
    avec texte d'étape ; galerie photos finies d'abord, 3 colonnes au plus ; voisines (même service, puis même
    teinte, trois) avec travaux en petit ; appel par question propre + phrase « quoi envoyer ».
  - Service : FAQ = « Qui suit le chantier » + deux questions d'exemples.json par service (`QUESTIONS_SERVICE`,
    jamais celle du repère) ; `ChampTeinte compact` porte un **nuancier** visible (nom + travaux de chaque
    réalisation, filet de teinte, `aria-pressed`, pilote la pile en bureau, fait défiler la piste en mobile).
  - `/services/` : `Services inclus` (ligne secondaire = inclus, plus de résumé copié de l'accueil). Registre :
    service en clair (plus `r.type` brut) + travaux en petit. Contact : zone en liste, phrase pièces jointes propre
    (plus `photosEnReponse`, qui recopiait l'accueil). 404 : lien accueil ajouté, devis en premier.
  - Mesures : premier bloc 1440/390 = accueil 824/705 ; services 741/1185 ; service 736/725 ; registre 2114/6071 ;
    fiche 736/863 ; contact 1362/1589 ; 404 740/621. Débord 0, 0 erreur de page.
  - Mots visibles : registre 211, /services/ 180, contact 167, 404 41 ; services 254 à 280 ; fiches 231 à 286
    (annexe-bois 237, combles 231, salle de bain 236 : sous 250 mais dans la plage du cahier 220-350, matière
    épuisée sans remplissage).
  - Contrôle complet : 0 FAIL, 10 WARN (cliche-metier 7 « devis gratuit » = méthode du client dans le Déroulé,
    fait présent ; page-pauvre 3 ci-dessus). Phrases copiées : 0.
  - Structure R6 : fiche = en-tête (nom + service lié), contexte, travaux, galerie/séquence, voisines, appel : toutes
    présentes. Service = ce que c'est, pour quels projets (inclus + repère), déroulé, réalisations teintées +
    nuancier, questions, appel : toutes présentes.

## Phase 3 (build, 26/12)
- Contrôle : 0 FAIL, 3 WARN page-pauvre (`qa/controle-build.json`) ; « gratuit » retiré du déroulé (`Deroule.astro`).
- FICHE.md, RAPPORT.md, apercu.png écrits.

## Révision 1 (26/12, jury p1)
- Voir REVISION-1.md : boutons de la pile visibles 10/10, vignettes, étiquette pleine hauteur, héros annexe-05,
  rangée sans abords en tête, fiche pierre sans « rénové », services en grille de cartes. Contrôle 0 FAIL, 7 WARN.

## Révision 2 (26/12, jury p2)
- Voir REVISION-2.md : tête photo sur la fiche pierre, plan « enduit » en alternance (R8), ligne matière retirée (R11),
  combles sur renovation-03, galeries courtes sous le projet, grandes cartes (`GrandesCartes.astro`) sur les services et
  les voisines (même service), déroulé en bande sans bouton, `PROJETS` (extensions, rénovation, toiture), vignettes de
  service (`Services.astro` prop `photos`), h1 accueil 3 lignes (60/40), « Copier ma demande », registre 3 colonnes.

## Révision de collection (26/12)
- Voir REVISION-collection.md : héros sur direct-2593 (colonne min(60 %, 700 px), annexe-01/08 floues), grandes cartes
  en deux colonnes dès 700 px (photo 100 % cover, hauteur ≤ largeur_max ÷ format), flèche des services collée par
  insécable et vignette au-dessus du nom de 900 à 1199 px, séquence en cadre commun cover (--seq-r, --seq-wmax), étapes
  à 30 svh, côte à côte de 640 à 899 px, vignettes de la rangée pleine opacité (72 px). Contrôle 0 FAIL, 4 WARN.

## Reste
- Revue p3. Page entreprise : absente du cahier.

## Pièges
- Révision 2 : tout titre de l'accueil reste sous le h1 (44,8 px à 1440, 43,3 à 1366) ; la grille 60/40 remplace 66/34.
- `RangeeRealisations` ne touche plus aux boutons quand la rangée est dans `.est-pile` ; ChampTeinte les gère.
- Les styles scoped de RangeeRealisations passent après le CSS global : préfixer .teinte-champ .rangee.rangee.
- Preuve de mi-course : `getAnimations()` + `pause()`/`currentTime` donne des captures fausses (opacité composée non
  repeinte) ; capturer en temps réel ~170 ms après le clic et journaliser l'opacité calculée.
- Mobile : scroll-snap `mandatory` ramène un `scrollTo` à mi-carte ; pour figer la mi-course, `scrollSnapType = 'none'`.
- batiment-en-pierre : transformation-01 et 03 font 500 px au plus ; renovation-02 et 05 (200 px) ne sont pas montrées.

## Révision final 2 (26/12, jury final)
- Voir REVISION-final2.md : ouverture exterieur-01 (directions.json à jour, matrice 0 FAIL), nuancier au premier écran et
  dans la marque, h1 56 px, `Photo.astro` prop `cadre` (sizes × format photo/cadre), R11 étapes réécrites, séquence
  active par seuil 40 %, /services/ empilé, filtres 6 + « Toutes », contact en une surface, tête de fiche à fond perdu.
  Contrôle 0 FAIL, 20 WARN. Reste : F3 de contenu, séquences clairsemées, menu 390.

## Révision final 3 (26/12, jury final 2 recalculé)
- Voir REVISION-final3.md : h1 sans coupure (overflow-wrap normal sur les titres, h1 de fiche 4,2vw), « Suivant » rempli
  net sans transition, séquence active à 50 % + réserve 22 svh, ouverture exterieur-08 (cahier à jour), sizes des têtes
  de fiche en cover, chapô/filtres, étiquette secondaire du registre. Contrôle 0 FAIL, 20 WARN.
- Reste : menu 390 (socle), couleur par famille refusée (cahier), déroulé unique (donnée du client).
