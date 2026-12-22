# Jury final : entreprise-generale-d11-carnet-de-chantier (passe finale, seuil 8)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette
session, la critique n'est donc pas aveugle au sens strict (le code source n'a pas été lu ; les jurys précédents n'ont
servi qu'à repérer les points à vérifier, aucune note n'en est reprise). Faite sur 7 pages (accueil, Albums,
Transformations, Construction neuve, Le patron, Devis, 404) le 22/12/2026, en 1440, 390 (DPR 2) et 360.

Preuves : `QA-final.md` (shoot et audit, `.shots-entreprise-generale-d11-carnet-de-chantier-final/{home,gabarits-item,404}/`) ;
captures complémentaires du jury dans `.shots-entreprise-generale-d11-carnet-de-chantier-final/jury/` : pleines pages
`1440-*-full.png`, `390-*-full.png`, planches `sheet-*.jpg`, vérifications `v-*.png`, mesures `mesures.txt`, planche
étalon `etalon-planche.jpg`. Serveur local port 4521 (arrêté).

**L'idée, telle que lue :** chaque photo réelle de chantier devient une planche numérotée « Pl. 01 » qu'un repère
rouge à poignées commente, comme un relevé de conducteur de travaux.
**Note pondérée du critique : 7,6** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 8 + 0,1 × 7,5)
**Estimation jury : environ 8,7** (critique + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `v-1440-hero.png` : titre de couverture en mono capitales encadré d'un repère, affiche forte ; `sheet-1440-home-0/1` : planches numérotées, maîtresse + vignettes, légendes mono alignées, cartouche de pied à 3 colonnes. Pas 8 : `sheet-1440-devis-0` (formulaire sur la moitié gauche de la colonne, moitié droite vide, aucune planche ni repère en tête) et `sheet-1440-patron-0` (trois listes titre/filet du socle avant la seule planche) retombent en pages génériques ; palette ivoire unique sur 11 pages. |
| Usabilité (30 %) | 7,5 | LCP mobile 1,77 s, CLS 0, 59 à 60 fps (QA-final) ; nav « Albums / Patron / Services / Devis » à 1 clic partout, index « Planches » dans la marge ; au téléphone le titre passe en premier (`sheet-390-patron-0`, `sheet-390-devis-0`). Pas 8 : le bouton téléphone de la couverture ne change que de couleur au survol (h-03 ; mesure réelle : texte et bordure passent au rouge, rien d'autre), lien de marque sans survol (h-04), un contraste « serious » sur la 404. |
| Créativité (20 %) | 8 | Le concept commande la mise en page (Pl. 00 à 50, repères à poignées sur chaque photo, étiquette rouge posée sur le cadre, ligne « Repère : Fenêtre ronde »), la transition (repère de la planche → cadre de la fenêtre) et le bloc d'appel (`sheet-1440-transfo-0` : CTA « À vous : décrivez votre chantier » dans un repère vide). Idée propre au métier, tenue de bout en bout. |
| Contenu (10 %) | 7,5 | 50 photos réelles du client, légendes factuelles sans date inventée ; engagements exacts du site client avec leur phrase (`sheet-1440-patron-0`) ; BCE et accès à la profession sourcés « KBO Public Search » ; méthode et TVA 6 % marquées « illustratives » / « (exemple) ». Pas 8 : aucune fiche de chantier (lieu, année, problème, résultat), les albums sont classés par type seulement. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | audit 0 FAIL ; un h1 par page, titres uniques (`mesures.txt`) ; WARN robots/sitemap = faux positif sous `base` (`robots.txt`, `sitemap-index.xml` présents dans `dist/`) ; 404 réelle titrée « Planche manquante ». |
| Animations/Transitions | 7 | transition continue repère → fenêtre (`d-90`), tracé des repères au défilement ; survol du téléphone en couleur seule (h-03). |
| Accessibilité | 7 | axe : 0 serious sur accueil et albums, 1 sur la 404 (`.kyw-footer__note`, 4,36:1) ; lien d'évitement bien en premier arrêt (`keyboard.stops[0]` = « Aller au contenu », le `skipLinkFirst: false` est un faux positif) ; focus visibles ; mouvement réduit calme. |
| WPO | 8 | LCP mobile 1,77 s, CLS 0 ; page la plus lourde mesurée défilement complet : 1 324 Ko à 390 DPR 2 (accueil), 1 617 Ko à 1440 ; variantes 640/960 servies (`firstImg` `neuf-05-960.webp`, `-640.webp`). Le « 2 510 Ko » de l'audit additionne les candidats du srcset, pas ce qui est chargé. |
| Responsive | 8 | 0 débordement et 0 titre hors de sa boîte sur 7 pages × 1440, 390, 360 (`mesures.txt` ; seul écart, « L'entreprise », est un h2 `sr-only`) ; mise en page téléphone composée (planches en paire, légendes sous le numéro). |
| Markup/Méta | 8 | `noindex` et mention « Maquette KYW, certaines données sont illustratives » sur les 7 pages, og.jpg refait, favicon, alt présents, 0 image cassée. |

## Lecture étalon (builtenvirons, `captures/builtenvirons/desktop-frame-3.png`)

Planche à trois : `etalon-planche.jpg` (couverture d11 1440 · planche « Grande arche » de l'accueil · frame étalon).
Le repère de d11 a la même netteté de logiciel de dessin que l'étalon : trait fin, poignées carrées aux coins et aux
milieux, étiquette pleine posée sur le cadre ; la couverture en affiche typographique est plus forte que le titre de
l'étalon. En dessous sur un point : l'étalon aligne trois photos bord à bord sous une grille serrée et un titrage
dense, d11 alterne maîtresse et vignettes avec beaucoup d'air beige et une colonne de marge qui affaiblit la
densité. **`proche`.**

## Lecture métier

- **Parcours principal V5 (réalisations puis contact)** : « Albums » est le premier lien de la nav sur chaque page,
  au bureau comme au téléphone ; l'index « Planches » (6 albums, numéros de planches) est dans la marge de chaque page
  (sous le contenu au téléphone, replié). Trouvable en moins de 3 s, à 1 clic. Chaque album finit sur un repère
  « À vous : décrivez votre chantier » + Devis + téléphone (V2, V3 secondaires à 1 clic).
- **Contenus obligatoires** : services par type (« Poste 01 » à « 06 », accueil) oui ; réalisations oui (6 albums
  par type, 50 planches ; pas de commune, année ni surface : absentes des données client, donc rien d'inventé) ;
  méthode oui (5 étapes, marquée illustrative) ; demande de devis oui (formulaire, téléphone, e-mail ; pas de délai de
  réponse, non prouvé) ; zone de travail oui (Le patron et Devis) ; garanties et conformité en partie (BCE et accès à
  la profession sourcés ; assurance décennale absente faute de preuve, ce qui est correct).
- **Données d'exemple marquées là où elles s'affichent** : TVA 6 % « (exemple) », méthode « les autres sont
  illustratives », formulaire « de démonstration », mention KYW en pied : oui.

## Vérification des corrections de la revue de collection (§ 7, d11)

| # | Correction demandée | État | Preuve |
|---|---|---|---|
| 1 | F1 · « Transformations » déborde (h1 album, h2 accueil à 360) | **corrigé** | `mesures.txt` : 0 titre hors boîte, `scrollWidth` = largeur sur 7 pages à 1440, 390 et 360 ; `sheet-390-transfo-0` : h1 entier |
| 2 | F2 · ouverture sur `neuf-04` (partagée avec d10) | **corrigé** | première image de l'accueil `neuf-05` (maison en construction avec échafaudage, étiquette « Échafaudage ») ; `neuf-04` devenue planche « Grande arche » plus bas |
| 3 | F2 · au téléphone, téléphone + horaires + « Planches » avant le titre | **corrigé** | ordre `h1 > marge` sur les 7 pages à 390 et 360 (`mesures.txt`) ; `sheet-390-patron-0`, `sheet-390-devis-0` : le titre ouvre la page, la marge passe sous le contenu |
| 4 | F2 · page de 2,5 Mo, planche à moitié peinte en 4G lente | **corrigé** | défilement complet à 390 DPR 2 : accueil 1 324 Ko, Transformations 980 Ko ; variantes `-640`/`-960` chargées ; aucune image cassée |
| C2 | Engagement faux « Transparence du devis à la fin de chantier » | **corrigé** | texte absent des 7 pages ; « La transparence — Des échanges clairs, du devis à la fin de chantier. » affiché |

## Corrections, les plus rentables d'abord

1. **F2 · design** — Devis (1440) : le formulaire n'occupe que la moitié gauche de la colonne, la droite reste vide, et
   la page n'a ni planche ni repère en tête (`sheet-1440-devis-0`). Poser le formulaire comme une planche à remplir
   (repère à poignées autour du bloc, « Pl. — votre chantier ») et occuper la colonne droite par une planche réelle ou
   par la méthode.
2. **F2 · design** — Le patron : trois listes titre/filet du socle avant la seule planche (`sheet-1440-patron-0`) ;
   ouvrir la page par la planche « Isolation de façade » (deux ouvriers) et passer les listes dessous, pour que la
   signature descende dans chaque page intérieure (défaut commun n° 3).
3. **F3 · usabilite** — survol du bouton téléphone de la couverture en couleur seule (h-03 : texte et bordure au
   rouge) et lien de marque sans survol (h-04) : leur donner les poignées du repère comme les autres CTA.
4. **F3 · technique** — 404 : `.kyw-footer__note` à 4,36:1 sur `#fbfaf8` (axe serious) ; garder le fond du paquet
   mais vérifier que la 404 n'applique pas un fond plus clair que les autres pages.
5. **F3 · contenu** — au téléphone, la marque de l'en-tête est réduite à « Depasse » ; « Entreprise Depasse » ou le
   monogramme serait plus lisible comme nom.

## Mesuré

LCP mobile 1 772 ms, CLS 0 ; aucun chargeur ; FPS 59 à 60 ; axe serious 0 (accueil, albums), 1 (404) ; débordement 0
(7 pages × 3 largeurs) ; `noHoverChange` : h-03 (accueil), h-04 (albums) ; audit 0 FAIL, 2 WARN (faux positifs).
Non noté : la sensation du mouvement (seules des images fixes et des mesures).

## Verdict

**A_REVISER** : note pondérée du critique 7,6 < seuil 8. Étalon `proche` ; 0 F0 ; 0 F1. Les quatre corrections de la
revue de collection et le défaut commun n° 2 sont vérifiés et tenus.
