# Jury 1 — gabarit avocats-d11 « Panneau de roulage »

Estimation, sans lien avec Awwwards. **Auto-évaluation** (pas d'outil Agent dans cette session, donc pas de critique
neuf et aveugle). Faite uniquement sur les captures et les mesures, sans lire le code source, le DESIGN.md ni les jurys
précédents ; démarrage de chaque critère à 6. Couverture : 3 types de page de QA-jury1 (accueil, Matières, 404 racine)
plus des captures ciblées le 23/12/2026 (serveur `dist/` racine, port 4521, arrêté ensuite) : Rendez-vous, Avocats,
Honoraires, Contact, Victimes, un message (tribunal de police), Mentions, 404 du gabarit, en 1440 et 390 ; `scrollWidth`
et titres rognés mesurés sur les 18 pages en 1440, 1024, 390 et 360.

**L'idée, telle que lue :** un panneau autoroutier à messages variables (lettres de points jaunes sur fond noir) qui fait
défiler les situations pénales et de roulage, et que l'on arrête pour lire la question et la réponse du cabinet.
Correspond au pitch de la direction.

**Note pondérée stricte : 7,55** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,65** (stricte + 1,1) — au-dessus du seuil 8.
**Bande (depuis l'estimation) :** zone Site of the Day (7,2 et plus).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero.png` : panneau LED pleine largeur, condensée géante en points, un seul accent jaune, appel visible ; se décline en en-tête de chaque page (`pages-d.png` : « Sens interdit », « Nous trouver », « Honoraires »). Pertes : titres de section rognés à 1440 (`d05-honoraires-crop.png` : « HONORAIRE » sans S ; mesure : « Assurances » 480>426 px, « Honoraires » 457>426) ; au-delà du héros, mises en page à deux colonnes assez standard ; page Avocats en mur de texte gris 13 px (`avocats-d.png`). |
| Usabilité (30 %) | 7,5 | Téléphone dans l'en-tête de chaque page et barre fixe mobile « Appeler / Rendez-vous » (`home/m-0*`) ; panneau pilotable (points, flèches, Pause, `d-01`) ; formulaire avec partie adverse et urgence (`rdv-m-390.png`) ; LCP mobile 1,1 s, CLS 0, aucun focus invisible. Pertes : débordement horizontal de 26 px sur Rendez-vous en 390 (56 px en 360), les champs sortent de l'écran (`rdv-m-390.png`, `scrollWidth` 416) ; survols des liens de liste et des noms en couleur seule (`hover.colorOnly` h-06, h-08 accueil ; h-01, h-02, h-05 Matières). |
| Créativité (20 %) | 8,0 | Objet unique et pertinent pour le roulage : le panneau à messages ; transition de page panneau éteint puis rallumé (`d-90-transition-a/b/c`) ; 404 « Sens interdit ». Le reste des pages ne prolonge pas la métaphore (listes, filets). |
| Contenu (10 %) | 7,0 | Données réelles du cabinet (avocats, adresses, honoraires 125 € HTVA, barème en pourcentage, publications), étapes marquées EXEMPLE (`rdv`). Pertes : paragraphe « Fort d'une expérience acquise depuis plus de 30 ans… » répété deux fois côte à côte (`d05-honoraires-crop.png`, `avocats-d.png`) ; « collaborateur » pour Me Bayet, Me Van Helleputte, Me Colot, Me Pierard ; mot orphelin « cabinet » sous « Comment cela se passe » (`rdv-m-390.png`) ; publications « fauconval », « bayet » en minuscules ; coût et durée du premier rendez-vous absents. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | titres de page uniques, audit 0 FAIL ; 3 titres > 70 car. (`/message/…`) |
| Animations/Transitions | 7,5 | panneau qui défile, transition de page ; mouvement coupé en mode réduit (`reduced.moving` non) |
| Accessibilité | 7,5 | axe 0 sérieuse sur les pages du gabarit, focus visible partout ; pas de lien d'évitement en premier |
| WPO | 8,5 | LCP mobile 1140 / 1064 ms, CLS 0, page la plus lourde 258 Ko |
| Responsive | 6,5 | débordement Rendez-vous 390/360 ; titres rognés 1440 et 1024 (accueil), « Obligations professionnelles » rogné à 1024 (Matières) |
| Markup/Méta | 8 | noindex, mention « Maquette KYW… » et pied KYW sur les 16 captures ciblées ; robots.txt et sitemap dans le dossier du gabarit |

Pas noté : ce que des images fixes ne montrent pas (ressenti du défilement du panneau, cadence).

## Lecture étalon (jaszczuk, `desktop-haut`, `frame-2`)

Planche : `.shots-avocats-d11-jury1/etalon-d11.png` (d-01-hero et d-02 / desktop-haut et desktop-frame-2).
**Verdict : `proche`.** Le héros tient la comparaison : condensée géante sur fond sombre, un seul accent, appel
toujours visible, et un objet unique (le panneau) à la place des gommettes, comme demandé. Il reste en dessous sur deux
points : (1) la deuxième frame — jaszczuk empile ses domaines en condensée géante avec un bouton par ligne, d11 liste
ses situations en sans-serif 17 px entre filets (`d-02-scroll`) : moins de tension typographique ; (2) le soin du
détail — jaszczuk a grain, anneaux, rotations ; d11 a la trame LED du panneau mais des titres rognés et des paragraphes
répétés.

## Lecture métier (fiche-metier.json)

- **Parcours principal V1 (prise de rendez-vous) :** trouvable en moins de 3 s et à 1 clic depuis chaque page
  (bouton jaune « Appeler » dans l'en-tête, « Rendez-vous » dans la nav et dans la barre fixe mobile). V3 (téléphone en
  haut de chaque page) : oui. Formulaire V2 : matière, type de client, urgence, date d'audience, partie adverse, assurance
  protection juridique : oui ; il déborde en mobile (voir F1).
- **Contenus obligatoires :** Matières avec situations : oui. Avocats (statut, année d'inscription, matières,
  publications) : oui, sans portrait (accepté par la fiche). Honoraires (taux horaire, forfait, frais, débours, TVA 21 %,
  barème au pourcentage de l'enjeu, protection juridique) : oui ; manquent le coût et la durée du premier rendez-vous,
  l'indemnité de procédure et l'aide juridique. Premier rendez-vous (3 étapes, documents à apporter) : oui. Contact
  (téléphone, fax, courriel, adresse, horaires, lien carte) : oui ; parking et PMR absents. Mentions (barreau, BCE,
  déontologie AVOCATS.BE, vie privée) : oui ; assurance RC professionnelle et médiation des honoraires absentes.
- **Données d'exemple marquées :** les étapes « Comment cela se passe » et « À apporter » portent EXEMPLE ; le
  formulaire se déclare « de démonstration sans serveur ». Rien d'inventé non marqué relevé (numéros, noms, adresse,
  barème et juridictions vérifiés dans `data/portfolio-avocats/client/`).

## Corrections, les plus rentables d'abord

1. **F1 · technique (responsive)** — `rdv-m-390.png` : sur `/rendez-vous/`, le bloc `div.stack` du formulaire mesure
   400 px fixes (le formulaire, les `select` et le champ date débordent jusqu'à 416 px) : 26 px de défilement horizontal en
   390, 56 px en 360, champs coupés à droite sur la page du parcours principal. Laisser la colonne rétrécir (largeur
   minimale à 0, champs à 100 %), viser `scrollWidth` = largeur d'écran en 390 et 360.
2. **F1 · design** — `d05-honoraires-crop.png` : les titres de section de l'accueil sont rognés dans leur colonne :
   « Honoraires » (457>426 px à 1440, 346>299 à 1024), « Assurances » (480>426, 363>299) ; « Obligations
   professionnelles » rogné à 1024 sur Matières (304>299). Réduire le corps du titre en `clamp` selon la colonne ou
   élargir la colonne de titre ; vérifier en 1440, 1280 et 1024.
3. **F2 · contenu** — Paragraphe « Fort d'une expérience acquise depuis plus de 30 ans… » affiché deux fois côte à côte
   (accueil « Un conseil ? », Avocats) : garder le chapeau, remplacer le doublon « Excellence » par un autre fait réel ou le
   retirer. L'audit compte 11 phrases répétées : traiter les mêmes doublons sur `/`, `/matieres/`, `/avocats/`.
4. **F2 · design / usabilité** — Survols en couleur seule sur les liens principaux de liste (situations, noms d'avocats,
   matières : `hover.colorOnly`) : leur donner le traitement du panneau (filet jaune qui court, décalage, ou flèche) comme
   sur les boutons, qui s'inversent déjà.
5. **F2 · creativite** — Au-delà du héros, les listes de situations (`d-02-scroll`, Victimes) sont en sans-serif 17 px :
   les passer en condensée d'affichage (taille de ligne de panneau) pour tenir la deuxième frame de l'étalon.
6. **F2 · contenu** — Accord : « collaboratrice » pour Me Marie-Luce Bayet, Me Emmanuelle Van Helleputte, Me Perrine
   Colot, Me Inès Pierard ; mot orphelin « cabinet » sous « Comment cela se passe » (phrase tronquée à compléter ou retirer).
7. **F2 · contenu** — Honoraires : annoncer le coût et la durée du premier rendez-vous (ou « sur demande » si non
   publié), l'indemnité de procédure et l'aide juridique ; Contact : parking et accès PMR ; Mentions : assurance RC
   professionnelle et médiation des litiges d'honoraires (contenus obligatoires de la fiche).
8. **F3 · design** — Page Avocats : mur de texte gris 13 px ; hiérarchiser (matières en étiquettes, années en chiffres
   d'affichage) et remonter le contraste des colonnes secondaires.
9. **F3 · contenu** — Publications : noms en minuscules (« fauconval », « bayet ») à capitaliser.
10. **F3 · technique** — Titres > 70 caractères sur 3 pages `/message/…` ; lien d'évitement absent en premier tabulateur.

Hors gabarit : la violation axe `color-contrast` de la « 404 » de QA-jury1 vient de la 404 racine `dist/404.html` ;
la 404 du gabarit (`/gabarits/avocats-d11/404.html`, « Sens interdit ») est conforme.

## Mesures

LCP mobile 1140 ms (accueil), 1064 ms (Matières) ; CLS 0 ; pas de loader ; axe 0 violation sérieuse sur les pages du
gabarit ; débordement : Rendez-vous 390/360 (416 px) ; `noHoverChange` 0 sur les pages du gabarit ; `colorOnly` 3
(accueil) et 4 (Matières) ; mouvement au repos : oui (panneau) ; audit 0 FAIL, 22 WARN.

## Verdict

Estimation jury 8,65 ≥ 8 et étalon `proche`, mais **2 F1** (débordement mobile de Rendez-vous, titres rognés) :
**A_REVISER**. Les deux F1 sont des corrections localisées ; une fois levées avec les F2 de contenu, le gabarit devrait
passer.
