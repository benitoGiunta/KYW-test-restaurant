# Jury 2 : entreprise-generale-d09-agrandir-a-la-main

Estimation, sans lien avec Awwwards. **Auto-notation** (aucun outil de sous-agent disponible dans cette session) faite
sur preuves seules : ni code source, ni DESIGN.md, ni jury précédent lus ; captures relues avant le cahier de direction.
6 pages vues le 22/12/2026 (accueil, agrandissements, réalisations, entreprise, devis, 404).

Preuves : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury2/` (abrégé `S/`). Captures de la passe « captures »
(accueil, agrandissements, 404) complétées ici par `S/realisations/`, `S/entreprise/`, `S/devis/` (shoot.mjs, page par
page) et `S/geste/g-01..04` (clics « Poser garage / terrasse / carport » sur le plateau). Planche étalon :
`S/etalon-planche.png`. Serveur port 4517 arrêté.

**L'idée, lue à l'écran :** on pose soi-même des volumes colorés (annexe, garage, carport, terrasse) contre une maison
dessinée en axonométrie, et le site répond par la réalisation et le devis du volume posé.
**Note critique : 7,55** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu, échelle stricte)
**Estimation jury : environ 8,7** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : composition nette, titre display, plateau en aplats, quatre couleurs codant les volumes reprises en boutons, filets et sections (`home/d-03` garage rouge, `d-04` carport bleu). Mais `home/d-05` : liste terrasse étirée sur toute la hauteur (4 puces espacées de ~90 px, vides), bandeaux photo flous en bas de `d-04` et haut de `d-05` ; `realisations/d-04` et `d-07` : grilles orphelines (une photo seule, deux vignettes sur une demi-largeur) ; `entreprise/d-01..d-03` et `devis/m-04`, `entreprise/m-01..m-02` : la maison seule, sans volume, recadrée ou en plein écran mobile, devient du remplissage ; cartes équipe (`entreprise/d-04`, `m-02..m-03`) = aplats gris presque vides. |
| Usabilité (30 %) | 7,5 | Devis à un clic partout (bouton noir d'en-tête, barre fixe « Appeler / Devis » sur toutes les captures m-), téléphone cliquable dès le hero, filtres réalisations (`realisations/d-01`, `m-01`), axe 0 violation sérieuse sur les 5 pages du site, focus visible et lien d'évitement (`home/k-01`). Contre : loader de marque à chaque page (`desktop.loaderMs` 1604 à 1679 ms, `realisations/d-00-firstpaint`), formulaire devis long d'un seul tenant (`devis/m-01..m-03`), pas en étapes ; LCP mobile 3,8 s sur réalisations (`realisations/report.json`). |
| Créativité (20 %) | 8 | Le geste fonctionne et se comprend sans légende : `S/geste/g-01..g-03` (volumes posés, boutons basculant « Retirer », filet de couleur du dernier volume), `g-04` la fiche du volume posé ; transition de page en quatre bandes de couleur (`home/d-90-transition-b`). Limite : le geste ne vit que sur l'accueil ; la maison des pages devis et entreprise reste inerte. |
| Contenu (10 %) | 7 | Vraies photos de chantier, prestations réelles par volume, BCE et accès à la profession (`entreprise/d-05`), zone (« Malonne, provinces de Namur, Hainaut, Brabant wallon »), données d'exemple marquées (`exemple`, astérisques des titres, `realisations/d-07`). Contre : méthode sans durées, carport sans photo (honnête mais vide), équipe sans contenu, 7 répétitions de phrases (audit WARN). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; pas de robots.txt, sitemap non déclaré (WARN 8-9) |
| Animations/Transitions | 8 | transition 4 couleurs `d-90`, plateau animé (`idleMotion` true), mouvement réduit respecté (`reduced.moving` false) ; « Retirer annexe » ne réagit au survol que par une ombre (`h-01`) |
| Accessibilité | 8 | axe 0 sérieuse (site), focus visibles `k-01..04`, 404 globale : contraste 4,36:1 |
| WPO | 7 | LCP mobile 0,9 à 1,1 s, 3,8 s sur réalisations (3,4 Mo, 3,4 Mo d'images) ; CLS 0 partout |
| Responsive | 8 | aucun débordement, barre d'action fixe mobile, filtres en grille `realisations/m-01` |
| Markup/Méta | 8 | noindex et mention maquette sur chaque page, pied KYW présent |

## Lecture étalon (palaraiffeisen, `S/etalon-planche.png`)

**proche.** Le hero tient la comparaison sur ce que l'étalon demande : maquette nette et calme, lisible sans légende,
qu'on a envie de toucher, en aplats au lieu du trait (`home/d-01`, `geste/g-03`). L'étalon garde l'avantage sur le soin
du détail au-delà du premier écran : sa page reste calme partout, alors qu'ici la suite se relâche (liste terrasse
étirée, bandeaux flous, grilles orphelines, maison inerte répétée). Dans `g-03`, le carport posé chevauche la terrasse et
le garage : le dessin cesse d'être « propre » quand on pose tout.

## Lecture métier

- **Parcours V2 (devis)** : trouvable en moins de 3 s et à 1 clic de chaque page (bouton « Devis » d'en-tête bureau,
  barre fixe mobile, CTA par volume « Devis pour ce garage »). V3 : téléphone dans l'en-tête et le hero. V5 : réalisations
  filtrables par volume.
- **Contenus obligatoires** : services par volume + « Aussi chez nous » (ok) ; réalisations avec photos et filtres (ok,
  sans commune ni année, et c'est dit) ; méthode en 5 étapes (sans durées typiques, ni réception provisoire / définitive
  distinctes) ; demande de devis avec travaux, commune, surface, budget, échéance (ok, mais pas en étapes) ; zone (ok,
  sans rayon) ; garanties : BCE, TVA, accès à la profession (ok ; aucune assurance affirmée, conforme à « seulement ce
  qui est prouvé »).
- **Données d'exemple marquées** là où elles s'affichent : délai de réponse, étapes 1 et 3, TVA 6 %, titres de
  réalisations (astérisque + note). Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 design** `home/d-05` : la liste terrasse est distribuée sur toute la hauteur de la section (puces à ~90 px
   d'écart). Regrouper la liste sous le sous-titre comme dans garage et carport.
2. **F2 design** `home/d-04` bas, `d-05` haut : bandeaux photo pleine largeur flous (image agrandie). Remplacer par une
   image assez définie à 1440 px ou supprimer le bandeau.
3. **F2 design** `realisations/d-04`, `d-07` (et `m-04`) : grilles qui laissent une photo seule sur une ligne. Adapter
   la grille au nombre de photos (3 = une grande + deux, 2 = deux moitiés) pour ne jamais laisser de trou.
4. **F2 creativite/design** `devis/d-01..d-04`, `entreprise/d-01..d-03`, `m-01..m-02` : la maison seule, sans volume,
   occupe un écran mobile entier. Sur devis, poser le volume choisi dans « Votre projet porte sur » (la légende le
   promet déjà) ; sur entreprise, réduire la maison ou la remplacer par la maison complète aux quatre volumes ; en mobile,
   la limiter à ~40 vh.
5. **F2 usabilite** loader de marque sur chaque page (`loaderMs` ~1,6 s, `*/d-00-firstpaint`) : le garder à la première
   visite seulement, pas à chaque navigation interne.
6. **F2 design/contenu** `entreprise/d-04`, `m-02..m-03` : cartes équipe vides (« Ouvriers », « Apprenti »). Les
   réduire à une ligne de texte ou y mettre une phrase de rôle.
7. **F2 usabilite** `devis/m-01..m-03` : formulaire long d'un seul tenant ; le couper en 2 ou 3 étapes (travaux, lieu et
   budget, coordonnées) comme le demande la fiche métier.
8. **F3 design** `geste/g-03` : avec les 4 volumes posés, le carport chevauche terrasse et garage ; lui donner un
   emplacement propre (autre pignon) ou rendre carport et garage exclusifs.
9. **F3 contenu** méthode : ajouter des durées typiques (marquées `exemple`) et distinguer réception provisoire et
   définitive.
10. **F3 technique** `/realisations/` 3,4 Mo (LCP mobile 3,8 s) : compresser ou charger en différé les photos sous le pli ;
    ajouter robots.txt et déclarer le sitemap.
11. **F3 contenu** audit : 7 phrases répétées (sous-titres de volume repris dans le plateau et la section) ; varier l'une
    des deux occurrences.
12. **F3 usabilite** `h-01` : « Retirer annexe » ne change que d'ombre au survol ; même traitement plein que les autres
    boutons. 404 vue par le crawl = 404 globale du dépôt (« maquettes de sites de restaurants namurois », contraste
    4,36:1) : hors gabarit, à signaler au dépôt.

## Verdict

**A_REVISER.** Note pondérée 7,55 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les corrections 1 à 6 portent sur le Design
(40 %) et suffisent à viser 8.
