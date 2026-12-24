# Jury 1 : entreprise-generale-d15-maison-par-maison (Maison par maison)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette session,
la critique n'a donc pas été confiée à un sous-agent neuf. Elle reste aveugle au code (aucun fichier `src/`, `DESIGN.md`,
`RAPPORT.md` ou jury précédent lu) et faite sur preuves seulement, mais le juge connaissait le pitch de la direction.
8 pages capturées le 22/12/2026 : accueil, sommaire `numeros/`, article `numeros/maison-brique-baie-cintree/`,
`services/`, `entreprise/`, `contact/`, vraie 404 (`404.html`), 404 brute du serveur.

Preuves : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/` (`home/`, `gabarits-item/`
= sommaire, `404/` = réponse brute de serve.mjs ; pages ajoutées par ce jury : `j-numeros-maison-brique-baie-cintree/`,
`j-services/`, `j-entreprise/`, `j-contact/`, `j-404-html/`). Planche étalon : `.../jury1/etalon.png`. Audit :
`.logs/entreprise-generale-d15-maison-par-maison-jury1-audit.log`. Serveur du jury : port 4529, arrêté par le script de
captures (ligne DONE).

**L'idée, telle que le critique la lit :** une revue de maisons, une réalisation par « numéro » (N° 01 à 07, « À la une »,
« Tourner la page », « Numéro épuisé »), en papier sable et serif de titrage, sur les photos de chantier du client.

**Note pondérée du critique : 7,2** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu, échelle stricte)
**Estimation jury : environ 8,3** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus), à prendre avec la réserve de l'auto-notation.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : serif de titrage à fort contraste sur trois lignes, colonne de texte face à une photo en hauteur, sable et crème, accent bleu marine unique ; `home/d-03-scroll` et `j-numeros…/d-02-scroll` : vraie double page de magazine (colonne courte, grande photo, deux vignettes légendées). Mais les pages secondaires redeviennent gabarit : `j-services/d-02…d-06` six rangées identiques photo à gauche / liste à droite ; `j-contact/d-03`, `d-04` formulaire de 270 px dans le tiers gauche, deux tiers vides ; `j-entreprise/d-01` hero sans image. Bande de couleur de 24 px sous chaque photo (`home/d-01` 774–1392 × 848–872, cartes de `gabarits-item/d-03`) qui se lit comme une image qui ne remplit pas son cadre. |
| Usabilité (30 %) | 7,5 | Rapide et stable : LCP mobile 872 à 2 248 ms, CLS 0 partout, 58 à 60 i/s ; navigation à quatre entrées, « Contact » en accent et appel « Parler de votre maison » en bas de chaque page ; mobile composé (`j-numeros…/m-01…m-06`, `j-contact/m-01`), cibles tactiles 0 petites ; lien d'évitement en `keyboard.stops[0]`, focus visible (`k-*`). Ce qui manque pour 8 : survols. `noHoverChange` sur « Numéros » et/ou « Contact » dans 6 pages sur 6, sur la carte « N° 08 · Votre maison » (`gabarits-item/h-02`) ; `colorOnly` sur le logo, « Lire le numéro » (`home/h-01` : bleu → noir, rien d'autre), « Préparer l'e-mail », « Un projet comparable ». Le mot « Numéros » pour les réalisations demande un temps de lecture. |
| Créativité (20 %) | 7,0 | Une idée propre au sujet, tenue dans le vocabulaire : numérotation, « À la une · N° 03 », « Dans ce numéro », « Tourner la page » vers le N° 04 (`j-numeros…/d-05`), carte « N° 08 · à écrire / Votre maison » (`gabarits-item/h-02`), 404 « N° 404 · Numéro épuisé » (`j-404-html/d-01`). Mais l'idée ne pilote ni le mouvement ni un moment signature : `d-90-transition-a/b/c` identiques à `d-91-after-nav` sur l'accueil, le sommaire et l'article, `idleMotion` faux, JS 5 Ko gz ; et elle s'arrête aux portes de Services, L'entreprise et Contact. |
| Contenu (10 %) | 7,0 | Texte précis et vérifiable (adresse, horaires, TVA, BCE, capacités, équipe « deux ouvriers qualifiés, un apprenti », zone), légendes de photo exactes (« Chantier : coffrage et armature d'une grande arche »), récit d'article avec une voix (« Tout tient dans l'arche. Avant la brique, il y a le coffrage… »), illustratif marqué. La fiche projet tient en trois lignes (`j-numeros…/d-04`) et les photos sont des clichés de téléphone en cours de chantier : honnête, mais peu de matière pour un magazine. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | Audit 0 FAIL ; un h1 par page (« Une baie cintrée en brique », « Le patron est sur le chantier »…) ; vraie 404 titrée « Numéro épuisé \| Entreprise Depasse ». WARN robots/sitemap = faux positif sous `base`. |
| Animations/Transitions | 5 | Aucune transition de page visible (`d-90*` = `d-91`) ; survols en couleur seule ou nuls ; rien ne bouge au repos. |
| Accessibilité | 8 | axe 0 violation sérieuse sur les 7 vraies pages (la violation de contraste du QA vient de la 404 brute du serveur) ; lien d'évitement premier ; 0 focus invisible ; formulaire étiqueté (`j-contact/d-02`). |
| WPO | 8 | LCP mobile max 2 248 ms (`j-entreprise`), CLS 0, pas de préchargeur, JS 5 Ko gz, page la plus lourde 1 440 Ko. |
| Responsive | 8 | `overflowX` faux partout, 0 cible petite, mises en page mobile recomposées (photo puis titre, grille 2 colonnes du sommaire, formulaire pleine largeur). |
| Balisage/Méta | 7 | Audit 0 FAIL (OG, favicon, viewport, alt) ; `noindex` voulu par la règle maquette. |

## Lecture étalon (koto.design, `captures/koto/desktop-frame-1.png`)

Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/jury1/etalon.png`
(gauche : `home/d-01-hero` et `j-numeros…/d-02-scroll` ; droite : koto frames 1 et 2).

**Verdict : `proche`.** La composition à égaler est bien là : colonne de texte courte face à une grande photo en hauteur et
deux vignettes, grands vides, fond uni doux (`j-numeros…/d-02` est presque le calque de koto frame 1). La typographie est
même plus affirmée que koto (serif de titrage contre sans-serif léger). L'écart tient au soin du détail : (1) la bande de
couleur sous chaque photo casse la netteté des bords que koto garde partout ; (2) la grille est plus lâche, un vide de
300 px entre la colonne de texte et la photo du hero (`home/d-01`, x 474 → 774) là où koto aligne colonne et images sur
une marge commune ; (3) les photos de chantier au téléphone, cadrées serré, n'ont pas la lumière des photos de koto
(donnée client, non imputable au gabarit, mais le recadrage 4:5 pourrait mieux choisir). Les pages Services et Contact
n'ont pas d'équivalent à la hauteur de l'étalon.

## Lecture métier

- **Parcours V2 (demande de devis)** : trouvable en 3 s et à 1 clic depuis chaque page : « Contact » en accent bleu dans
  l'en-tête de toutes les pages (y compris mobile, `j-contact/m-01`), bloc « Parler de votre maison » avec « Demander un
  rendez-vous », « Demander un devis » et téléphone cliquable en bas de chaque page. Formulaire qualifiant : type de
  travaux, commune, surface, budget, échéance, projet de référence. Pas de champ de pièce jointe (renvoyé à l'e-mail
  préparé, dit explicitement) ; délai de réponse non annoncé (non prouvé, donc correct de le taire).
- **Parcours V5 (réalisations)** : à 1 clic (« Numéros »), mais le libellé n'est pas le mot que cherche un visiteur
  (« Réalisations ») ; 7 fiches, type de travaux affiché, pas de filtre (acceptable à 7 éléments).
- **Contenus obligatoires** : services par type ✓ (6 familles, chacune reliée à ses numéros) ; réalisations ✓ ;
  méthode ✓ (5 étapes, 3 marquées « exemple ») ; demande de devis ✓ ; zone d'intervention ✓ (« Où nous travaillons ») ;
  garanties et conformité ✓ dans la limite du prouvé (BCE, TVA, accès à la profession avec source KBO).
- **Données d'exemple marquées là où elles s'affichent** : oui. « Texte d'exemple rédigé d'après les photos, à confirmer
  par l'entreprise » sous chaque récit, pastilles « exemple » sur les étapes de méthode et sur l'aide TVA 6 %, mention
  « Maquette KYW, certaines données sont illustratives » dans chaque pied de page. Faits contrôlés contre
  `client/dossier.md` et `donnees.json` : adresse, horaires 08:00-19:00, devis gratuit, présence du patron sur chantier,
  depuis 2010, 25 ans d'expérience du fondateur, équipe, communes. Un seul glissement de sens (voir F3 n° 8).

## Corrections, les plus rentables d'abord

1. **F1 · creativite** — La signature du pitch (« une transition de page d'un numéro à l'autre ») est invisible :
   `d-90-transition-a/b/c` = `d-91-after-nav` sur l'accueil, le sommaire et l'article. Faire de « Tourner la page »
   et des cartes du sommaire une vraie transition continue (la photo de couverture du numéro suivant s'agrandit jusqu'au
   hero de l'article, le titre suit), avec repli sobre en mouvement réduit. C'est ce qui sort Animations de 5 et
   Créativité de 7.
2. **F1 · design** — Les pages Services, Contact et L'entreprise quittent le magazine : six rangées identiques
   (`j-services/d-02…d-06`), formulaire étroit dans le tiers gauche avec deux tiers vides (`j-contact/d-03`, `d-04`),
   hero sans image (`j-entreprise/d-01`). Les traiter comme des rubriques de la revue : sommaire de rubrique, rythme
   varié (une grande photo par famille de services en alternance, pas la même rangée six fois), formulaire en double
   page avec la carte « N° 08 · Votre maison » ou une photo en regard.
3. **F2 · usabilite** — Survols : « Numéros » et « Contact » sans changement dans les 6 pages (`hover.noHoverChange`),
   carte « N° 08 » sans réponse (`gabarits-item/h-02`), boutons en simple changement de couleur (`home/h-01`). Donner
   une réponse dans la voix du site : filet qui se trace sous les liens de navigation, léger zoom ou décalage de la photo
   des cartes, flèche ou filet sur les boutons.
4. **F2 · design** — La bande de couleur de 24 px sous chaque photo (`home/d-01` y 848–872, cartes du sommaire et de
   « Tous les numéros ») se lit comme une image qui ne remplit pas son cadre. La supprimer, ou en faire un élément
   lisible (pastille « couleur du numéro » légendée, à côté de la légende, pas collée sous l'image).
5. **F2 · usabilite** — Le libellé « Numéros » ne dit pas « réalisations » en 3 s. Garder le mot de la direction mais
   ajouter le sens : « Numéros · réalisations » dans l'en-tête, ou « Réalisations » avec « N° 01 à 07 » en surtitre de
   page.
6. **F3 · design** — Hero d'accueil : vide de 300 px entre colonne et photo (`home/d-01`, x 474 → 774) ; caler colonne
   et images sur une grille commune comme l'étalon, ou élargir la photo en 4:5.
7. **F3 · design** — La photo « coffrage et armature d'une grande arche » sert trois fois (accueil `d-03`, article
   `d-02`, entreprise `d-02` et `m-03`) : choisir une autre photo du client pour la page entreprise.
8. **F3 · contenu** — Engagements : « Transparence du devis à la fin de chantier » déforme la source (« transparence –
   Des échanges clairs, du devis à la fin de chantier ») ; écrire « Transparence : des échanges clairs, du devis à la
   fin du chantier ».
9. **F3 · usabilite** — Le bouton « Un projet comparable » (`j-numeros…/d-04`) ne dit pas ce qu'il fait ; « Parler
   d'un projet comparable ».

## Mesures

LCP mobile : accueil 1 460 ms, sommaire 1 064 ms, article 1 488 ms, services 1 360 ms, entreprise 2 248 ms, contact
872 ms ; CLS 0 partout ; pas de préchargeur ; défilement 58 à 60 i/s ; axe sérieux 0 sur les 7 vraies pages (1 sur la
404 brute du serveur, hors site) ; débordement horizontal aucun ; `noHoverChange` 1 à 3 par page ; `colorOnly` 1 à 4 par
page ; mouvement au repos aucun ; audit 0 FAIL, 2 WARN (faux positifs robots/sitemap sous `base`) ; page la plus lourde
1 440 Ko, JS 5 Ko gz.

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement, durée réelle d'une éventuelle View
Transition plus rapide qu'une image de capture).

## Verdict

**A_REVISER** — note pondérée du critique 7,2 < seuil 8 ; étalon `proche` ; 0 F0, 2 F1 (transition signature absente,
pages secondaires hors magazine).
