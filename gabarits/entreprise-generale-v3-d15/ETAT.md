# d15 « Ce qui ne se voit plus » : état

## Phase 1 (structure et contenu) : faite
- Build : `scripts/q.sh entreprise-generale-v3-d15-build node scripts/build-site.mjs gabarits/entreprise-generale-v3-d15`
  puis `bash scripts/elaguer-dist.sh dist/gabarits/entreprise-generale-v3-d15`. 20 pages.
- Contrôle : 0 FAIL, 7 WARN. 6 fiches réalisation à 232-249 mots (seuil d'alerte 250 ; cahier 220-350) ;
  phrases-copiees-accueil sur /contact/ (notes du formulaire du socle, formulaire sur l'accueil demandé par le cahier).
- Vérifié au navigateur (1366×768) : panneau entier à l'écran, ligne active juste sur Construction neuve, Toiture,
  Aménagements extérieurs ; pré-remplissage `?travaux=<id>` ; filtre du registre ; aucun débord à 1440 et 390.

## Phase 2 (signature, art direction, mouvement) : faite (26/12)
- Panneau : filet tracé de haut en bas et dépli du détail (grille 0fr → 1fr), noms inactifs en secondaire, rubriques
  à trait fin ; écho à 390 (filet du nom de groupe tracé à l'arrivée). Photos du panneau découvertes de haut en bas
  (`decouvre`, ajouté à `motion/gsap.ts`), déroulé et devis en `monte`. Survols par rôle et fondu de page dans
  `theme.css` (bloc « Phase 2 »). Détail dans DESIGN.md, section Mouvement.
- Sonde (Playwright, 1440×900, 1366×768, 1280×720, 390, réduit) : une ligne active et un détail ouvert à 0/50/100 %,
  panneau entier à l'écran (bas à 684 / 552 / 550 px), aucune photo restée masquée, 0 erreur de console ; réduit :
  six détails ouverts. Séquence de annexe-brique-foncee vérifiée en mouvement normal (cadre collant, étape active).
- Contrôle ciblé (/, /services/, /realisations/annexe-brique-foncee/) : 0 FAIL, 1 WARN page-pauvre sur /services/
  (184 mots, seuil 250) : pour la phase 2b.

## Phase 2b (pages intérieures) : faite (26/12)
- Écho de la signature (forme du panneau, pas seulement sa couleur) : `.titre-trace` (filet bleu tracé de haut en bas à
  l'arrivée) sur le h1 de chaque page intérieure (en-tête titre + service sur la fiche) ; `.rubrique` (trait fin, nom de
  catégorie en petit) au-dessus du h1 des pages service et dans la 404 ; `Carnet.astro` + `.carnet__bloc` : les sections
  de texte des pages service et des fiches sont des lignes du panneau (≥ 900 px : filet bleu sur le bloc à 45 % de
  l'écran, intertitres des autres en secondaire ; < 900 px : filet tracé aux deux tiers ; réduit/sans JS : trait fin,
  rien de masqué) ; registre : filtre choisi = ligne active (filet tracé, autres libellés en secondaire).
- Fiche : Le projet / Les travaux réalisés / Les détails qui comptent en lignes de carnet (intertitre 4 col., texte 8
  col.) ; lien vers la page du service dans le bloc d'appel ; un conseil général ajouté aux DETAILS de
  salle-de-bain-sous-toiture et combles-amenages. Service : rubrique de catégorie, « Une question souvent posée » (FAQ
  « Qui suit le chantier ? », `dl` visible ; les autres questions portent sur devis, zone ou contact). Contact :
  `photosEnReponse` retiré, phrase « Photos ou plans » réécrite dans les coordonnées. 404 : lien vers /services/,
  services par catégorie en petit.
- Premier bloc (1440 / 390) : accueil 824 / 678 ; /services/ 388 / 330 ; service 3160 / 2896 (colonne collante) ;
  registre 2244 / 4103 ; fiche 1099 / 706 (garage-et-piscine 1071 / 447) ; contact 1120 / 1482 ; 404 523 / 630. Aucun
  débord, 0 erreur de console. Le héros de l'accueil n'apparaît sur aucune autre page.
- Contrôle complet (20 pages) : 0 FAIL, 0 WARN. Mots visibles : registre 152 ; contact 163 ; /services/ 184 ; services
  283-313 ; fiches 251-269 ; 404 44 (accueil 269).
- Structure R6. Service : ce que c'est (résumé + photo), pour quels projets, travaux compris, conseils, question, déroulé,
  réalisations liées, appel pré-rempli : présents ; « pour qui » fondu dans « Pour quels projets » (pas de donnée de
  clientèle). Fiche : en-tête titre + service lié, contexte, travaux, galerie (Sequence pour garage-et-piscine et
  annexe-brique-foncee, grille ailleurs), liées, appel : présents ; liées à 1 seule carte quand le service n'a qu'un
  autre chantier (salle-de-bain-sous-toiture, combles-amenages).

## Fichiers propres au gabarit
- `src/data/chantiers.ts` : photos (panneau, services, couvertures), textes des pages service et des fiches, séquences.
- `src/components/PanneauServices.astro` (signature), `Carnet.astro` (écho 2b), `Prefill.astro` ; `src/styles/theme.css` ; `src/fonts-d15/`.
- Socle retouché : `charger.ts` et `types.ts` (champ `floue`), `categories.ts`, `navigation.ts` (sans « Accueil »),
  `tokens.css`, `Base.astro` (fond sombre, polices, « Appeler »).

## Reste (phase 2 et suivantes)
- Recadrages des photos du panneau (dalle, arche) à affiner à 390 (lisibles en l'état).
- À 50 % de la course, le panneau est sur Rénovation, pas sur Toiture comme l'image fixe du cahier (six groupes, le
  milieu tombe entre le 3e et le 4e) : sans effet sur R4 (la ligne dit le groupe à 45 % de l'écran).
- Accueil : la section services est longue (une seule colonne de photos) ; resserrer si la revue le demande.
- Fiche garage-et-piscine : « Aussi sur ce chantier » montre une seule photo (ouvriers), à retirer ou agrandir.
- Page service : premier bloc long (~3 100 px, une colonne de sections et deux photos) ; à resserrer si la revue le
  demande (photos côte à côte, conseils regroupés).
- Séquence des fiches : libellé « Étape 1 sur 3 » du socle (compteur ?) à revoir en QA au regard de R2/R11.
- Phase 3 : apercu.png, FICHE.md, RAPPORT.md, qa/.

## Pièges
- Carnet : seuls les enfants directs `.carnet__bloc` du conteneur `[data-carnet]` sont suivis ; un bloc mis dans une
  grille à deux colonnes côte à côte ferait deux blocs dans la bande à la fois (garder une ligne par bloc).
- La media query `.panneau__vue--demi` est en 4:3 sous 900 px, 4:5 au-delà.
- Le filtre du registre repose sur `a[href$="/<slug>/"]` des cartes de `RangeeRealisations`.
- Jamais « gratuit » (cliché interdit), même si methode[1] le dit.
- `base.css` du socle masque `[data-motion]` sous la seule classe `html.motion` : neutralisé dans `theme.css`
  (`html.motion:not(.mv-pret) …`), `mv-pret` posé par `motion/gsap.ts`. Garder ce couple si on ajoute des entrées.
- Les boutons tiennent leur survol par `background-image` (aplat) : un `background:` en raccourci posé plus tard
  dans une feuille l'efface ; écrire `background-color`.

## Phase 3 (QA), essai 1, étape build : faite (26/12)
- 0 FAIL, 0 WARN (`qa/controle-build.json`) ; captures dans `qa/captures/` (20 pages, 0 erreur) ; FICHE.md,
  RAPPORT.md, apercu.png écrits.
- Retouches : deux phrases parlant des photos (registre, fiche annexe-brique-foncee).

## Révision 1 (jury p1, A_REVISER 6,25) : faite (26/12)
- Détail dans REVISION-1.md. Panneau : ligne active = groupe dont les photos occupent le plus la fenêtre (défilement,
  plus d'IntersectionObserver), liste collante aussi en mouvement réduit, légende « nom + Voir le service » par groupe,
  plus de devis répété au mobile. Héros annexe-05 (boîte ≤ 1 400 px), sous-titre qui nomme les six services.
  Pages service : sans Carnet ni FAQ générale, « Les travaux compris » sur plan crème, « À voir aussi » (service voisin).
  Fiches : titre et photo de tête côte à côte, galerie d'une photo en deux colonnes. `--c-discret` #C4BAAD.
- Piège : le suivi du panneau mesure `.panneau__vues` (photos seules) ; mesurer le groupe entier (légende comprise)
  laisse 2-3 écarts aux transitions.
- Contrôle final (après rebuild) : 0 FAIL, 1 WARN page-pauvre (/services/interieur/, 248 mots pour 250) ; qa/controle-revision.json.

## Révision 2 (jury p2, A_REVISER 6,2) : faite (26/12)
- Détail dans REVISION-2.md. Héros en deux moitiés pleine largeur (garage-piscine-07 | garage-piscine-08) ; six de
  l'accueil sans garage-et-piscine (abords-pierre-bleue). Panneau : deux photos carrées par service, sans intertitre
  à droite ni devis ; sous 900 px un bloc par service (nom, résumé, lien, une photo), liste masquée ; focus clavier
  gardé dans la liste. Pages service en quatre plans alternés, sans déroulé. Séquences ajoutées (annexe bois, maison
  brique), étapes 36 svh. « Copier le message » après l'envoi (Prefill.astro). Services dans le menu mobile.
- Contrôle : 0 FAIL, 3 WARN page-pauvre (/realisations/ 122, /services/renovation/ 245, /services/toiture-facade/ 248).
- Reste : compenser ces 3 WARN par des données réelles ; nom de l'entreprise sur deux lignes à 390 ; rangée « Des
  chantiers de ce service » à deux cartes (un tiers vide).

## Révision finale (revue de collection) : faite (26/12)
- Détail dans REVISION-collection.md. « Dans le même service » filtré par serviceDe() (masqué sur Rénovation) ;
  carte seule verticale (intertitre 4fr | carte 8fr ≥ 900 px, 36rem max, texte de la fiche sœur) ; photo de tête
  pour maison-brique (neuf-01), annexe-bois (annexe-05, sortie de la séquence avec sa légende), annexe-brique (annexe-02).
- Contrôle : 0 FAIL, 4 WARN page-pauvre (/realisations/ 122, terrasses-et-allees 243, services/renovation 245,
  services/toiture-facade 248).

## Révision finale 2 (jury final, A_REVISER 6,6) : faite (26/12)
- Détail dans REVISION-final2.md. Panneau : cadre collant, une paire par service en fondu, nom sous la paire, course
  6 × 40 svh (WARN epinglage 240 vh, contenu changeant tous les 40 vh) ; « Demander un devis » pré-rempli dans la ligne
  active ; sous 900 px liste compacte (vignette 7 rem, nom lié, résumé). Menu mobile : services sous « Services ».
  Pages service : déroulé propre à chaque service (ETAPES_SERVICE, appel sur Échange), légendes type + étape
  (LEGENDES_SERVICE), `sizes` corrigé pour le cover. Photo.astro : boîte plafonnée à largeur_max (480 px si floue).
  annexe-02 sans « gros œuvre terminé » ; séquence annexe bois retirée (floues) ; neuf-05 → neuf-02 ; garage-piscine-04 retirée.
- Contrôle : 0 FAIL, 4 WARN (epinglage-trop-long 240 vh, page-pauvre /realisations/ 122, annexe-bois 244, terrasses 243).
- Reste : héros des fiches (F2 15), photos des combles sombres (F2 16), faits par chantier et bloc fondateur (données
  absentes, a-demander-au-client.md), séquence à l'accueil (R3), envoi réel (maquette).
- Piège : une ligne `liens.map` en double dans EnTete.astro (bureau + menu) ; vérifier l'unicité avant un remplacement.

## Révision finale 3 (jury final 2, A_REVISER 6,7) : faite (26/12)
Voir `REVISION-final3.md`. Panneau : liste et photos collées au même haut et à la même hauteur (libération commune),
photos à la hauteur du cadre, course 180 vh ; héros garage-piscine-07 + annexe-05 ; `sizes` par ratio de fichier
(`src/lib/ratio.ts`) ; relief R8 ; logotype ; cartes et galeries selon le nombre ; textes sans source retirés.
Contrôle : 0 FAIL, 2 WARN (epinglage-trop-long 180 vh). Restent : F2 15 (R3/R5), F2 16 (données null), F2 19 (envoi).
