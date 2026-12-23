# avocats-d15 « Nom en mémos » : jury, passe 1

Estimation, sans lien avec Awwwards. **Auto-évaluation** (pas d'outil Agent dans cette session : pas de sous-agent neuf
possible). Notée sur preuves seulement, sans lire le code source ni les jurys précédents. 18 pages, 23/12/2026.
Preuves : `.shots-avocats-d15-jury1/` (accueil, questions, 404 racine), `.shots-avocats-d15-jury1-cible/` (matières,
fiche famille, avocats, honoraires), sondes Playwright du jury (scratchpad `avocats-d15-j1/` : 18 pages × 1440/1024/390,
cadres de défilement, filtre, question ouverte, 404 du gabarit, contact, rendez-vous), `gabarits/avocats-d15/etalon-jury1.png`,
`gabarits/avocats-d15/jury1-filtre-vide.png`.

**L'idée, telle que lue :** le nom HEGER posé en pavés noirs, chaque pavé est une vraie question du cabinet ; au
défilement les pavés tombent et se rangent dans une mosaïque de questions qui s'ouvrent sur place.

**Note stricte du critique : 6,95** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,05** (stricte + 1,1)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Palette tenue (encre, citron, vert d'eau, gris) et grille stricte de la mosaïque (`home/d-02`, `d-04`) ; pages intérieures à initiale en pavés cohérentes (H, R, A, C, « ? »). Mais le hero bureau (`home/d-01`) ne tient que 186 à 1250 px (74 %) sur deux lignes décalées HEG / ER, lettres remplies de texte blanc 13 px : le mot ne se lit pas d'un coup ; « ? » orphelins dans les pavés et les tuiles ; Honoraires et Contact à moitié vides à droite. |
| Usabilité (30 %) | 6,5 | « Rendez-vous » dans l'en-tête des 18 pages et barre basse mobile Rendez-vous / Appeler (sonde : 18/18) ; questions qui s'ouvrent sur place (`q-ouverte-1440`). Mais le filtre par matière de /questions/ rend une page vide (`jury1-filtre-vide.png`) ; en-tête mobile sur deux lignes avec « Contact » coupé (`home/m-01`) ; sur mobile l'initiale en pavés occupe tout le premier écran avant le H1 (`v-contact-390`). |
| Créativité (20 %) | 7,5 | Le nom construit de titres réels, la chute des pavés vers la mosaïque (`home-300.png`), la 404 « il manque des titres à une lettre » avec un HEGER aux pavés vides (`404.png`), l'initiale « ? » de la page Questions : un système propre à ce cabinet, pas un thème. |
| Contenu (10 %) | 7,0 | 110 titres réels, 9 matières, 5 avocats avec année d'inscription et publications, barème proportionnel et frais réels (vérifiés dans `client/donnees.json`). Mais réponses creuses (« peut varier en fonction de plusieurs facteurs »), chapeaux coupés sur « : », parcours des avocats collés sans séparateur, titres en double dans le nom. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | Un H1 par page, titres propres (`sonde.txt`), `details/summary` pour les réponses, robots.txt et sitemap présents. |
| Animations/Transitions | 7,0 | Détachement au défilement visible en cadres (`home-0` → `home-600`), transition de page (`d-90-*`) ; mi-course chargé (pavés noirs sur les titres, `home-300`). Mouvement réduit respecté (`reduced.moving: false`). |
| Accessibilité | 7,5 | Axe 0 violation sur toutes les pages du gabarit captées ; focus visible, 12 arrêts, « Aller au contenu » en premier. La violation de la « 404 » de QA-jury1 vient de la 404 racine du dépôt, pas du gabarit. |
| WPO | 8,0 | Accueil ~179 Ko, LCP mobile ralenti 2,1 s, CLS 0,018, 0 erreur console (QA-jury1). |
| Responsive | 7,0 | Aucun débordement à 1440, 1024 et 390 sur les 18 pages, aucun titre rogné (sonde) ; chrome mobile lourd, nav tronquée. |
| Markup/Méta | 7,5 | `noindex, nofollow`, pied KYW et mention « Maquette KYW… » sur les 18 pages (sonde), titres de page distincts. |

## Mesures
LCP mobile accueil 2116 ms, CLS 0,018 ; questions LCP mobile 1052 ms ; 0 erreur console ; débordement : aucun (18 pages
× 3 largeurs) ; axe serious : 0 sur le gabarit ; survol : 6 cibles, 2 réactions nettes, 1 faible (teinte des tuiles
externes, `h-04`), portrait-lien sans réaction (`h-03`) ; audit 0 FAIL, 41 WARN (39 phrases répétées, 2 robots/sitemap
faux positifs sous base). LCP des captures ciblées non retenus (sondes lancées en parallèle).
Non noté : la sensation du mouvement en continu.

## Lecture étalon (dnco, `desktop-haut`) : **en_dessous**
Planche `gabarits/avocats-d15/etalon-jury1.png` (hero d-01 et frame forte d-04 face à dnco).
- Composition : dnco pose quatre lettres monolithiques de bord à bord qui commandent la page ; ici le nom occupe 74 %
  de la largeur, coupé en HEG / ER avec une seconde ligne décalée vers la droite, et l'accroche en bas à gauche entre en
  concurrence avec lui. Le nom ne « tient pas toute la largeur ».
- Typographie, netteté : chez dnco la lettre est une masse pleine ; ici chaque lettre est une grille de pavés noirs
  remplis de texte blanc 13 px avec retours forcés (« ? » seul sur une ligne, « de / l'architecte ») : de près le
  texte se lit, de loin la forme se brouille. Sur mobile, où les modules sont pleins, HEGER se lit au premier coup d'œil :
  la preuve que c'est réglable.
- Soin du détail : la mosaïque (d-04) est tenue, au niveau visé ; c'est le hero, l'écran que l'étalon juge, qui reste
  en dessous.

## Lecture métier
- **Parcours principal (V1 rendez-vous) :** trouvable en moins de 3 s et à 1 clic depuis chaque page : bouton citron
  « Rendez-vous » dans l'en-tête des 18 pages, barre basse Rendez-vous / Appeler en mobile. Formulaire qualifiant
  (particulier/entreprise, matière, urgence, date d'audience, partie adverse pour le conflit d'intérêts, protection
  juridique) : conforme à V1/V2.
- **Contenus obligatoires :** matières (9 fiches, situations, questions) oui ; avocats (statut, année d'inscription,
  matières, publications, portrait réel ou initiale) oui ; honoraires (convention, taux horaire, barème, frais, TVA
  21 %, protection juridique) oui ; premier rendez-vous : déroulé en 3 étapes et documents à apporter, **sans durée ni
  coût ni visioconférence** ; contact et accès : adresse, téléphone, fax, courriel, heures, juridictions, **sans plan,
  parking, PMR ni transports** (seul un lien « Voir sur une carte ») ; mentions (barreau, TVA, AVOCATS.BE) oui.
- **Données d'exemple marquées :** oui là où elles s'affichent (pastilles « exemple » sur le déroulé et « À apporter »
  du rendez-vous, avertissement « formulaire de démonstration », « les montants et les règles sont à vérifier » sur
  Questions) ; mention de pied sur les 18 pages.

## Corrections, les plus rentables d'abord
1. **F1 · usabilite** — /questions/, filtre par matière : un clic sur « Droit pénal », « Droit de la famille » ou
   « Droit de la circulation routière » laisse la zone des tuiles vide, même après défilement et 4 s d'attente
   (`jury1-filtre-vide.png` ; sonde : 14 tuiles « penal » et 20 « famille » dans le HTML, 0 visible après filtre, page
   ramenée à 1794 px). Les tuiles filtrées gardent leur place mais restent invisibles (révélation au défilement non
   relancée après le filtre) : rendre visibles les tuiles retenues au changement de filtre et afficher leur nombre.
2. **F1 · design** — Hero bureau (`home/d-01`, étalon en dessous) : faire tenir HEGER sur toute la largeur utile (de
   ~24 px à ~1416 px), deux lignes de même justification, et rendre la forme des lettres lisible à distance (pavés plus
   denses ou texte moins clair dans la lettre, gouttières plus fines) ; déplacer l'accroche « Un conseil ? » sous le nom
   pour qu'elle ne lui dispute pas l'écran.
3. **F2 · design** — Espace sécable avant « ? » : « ? » orphelin dans les pavés du nom (« civile familiale / ? »,
   « après divorce / ? », « correctionnel / ? ») et dans les tuiles (`home/d-02` : 3 tuiles sur 12, « Comment évaluer
   les préjudices / ? » sur /questions/). Espace fine insécable U+202F avant ? ! : ; dans les titres.
4. **F2 · contenu** — Titres en double dans le nom, côte à côte : « Qu'est-ce qu'un contrat de bail ? » ×2,
   « Quelles sont les compétences de la Chambre du Conseil ? » ×2 (`home/d-01`) ; 3 titres répétés sur l'accueil
   (sonde) et doublon dans l'initiale mobile de Matières. Le pitch promet des titres réels et entiers : un titre ne
   doit paraître qu'une fois par page.
5. **F2 · usabilite** — Mobile : en-tête sur deux lignes (wordmark ~32 px + nav dont « Contact » est coupé, `home/m-01`)
   plus barre basse ≈ 28 % de l'écran ; sur les pages intérieures l'initiale en pavés remplit le premier écran et le H1
   n'apparaît qu'à ~800 px (`v-contact-390`, `matieres/m-01`). Compacter l'en-tête (nav repliée), réduire l'initiale
   sous 900 px.
6. **F2 · contenu** — Réponses et chapeaux : réponse ouverte « Le calcul… peut varier en fonction de plusieurs
   facteurs » (`q-ouverte-1440`) ne répond à rien (choisir pour « Lire la réponse » des mémos à réponse substantielle,
   sinon renvoyer au mémo) ; chapeaux coupés sur deux-points : Famille « …qui est compétent pour : », carte
   Circulation « …devant le Tribunal de Police : » (`matieres/d-01`, `matieres-famille/d-01`).
7. **F2 · contenu** — Avocats : parcours collés sans séparateur (« …de l'ULB en 2011 Prestation de serment au Barreau
   de Namur en 2013 Collaborateur… », `fp_avocats_`) : un item par ligne ou des points.
8. **F2 · contenu** — Métier : Contact et accès sans plan ni accès (parking, PMR, transports, distance au Palais) et
   premier rendez-vous sans durée ni coût ni visio. Ajouter ce que le dossier prouve, sinon un bloc marqué
   « exemple » ou « à convenir avec le cabinet ».
9. **F3 · design** — Pages Honoraires et Contact en bureau : moitié droite vide, page courte, texte de 3 colonnes
   serré à gauche (`fp_honoraires_`, `v-contact-1440`) ; étendre la grille sur la largeur comme la mosaïque.
10. **F3 · design** — Césures dans des tuiles assez larges pour s'en passer (« dom-mages », « ci-vile », « Po-lice »,
    `home/d-02`, `d-04`) : limiter `hyphens` aux colonnes étroites.
11. **F3 · usabilite** — Survol : portrait-lien sans réaction (`h-03`), tuiles vers avocatsheger.be à peine teintées
    (`h-04`) ; donner le même retour que les pavés (passage au citron).

## Verdict : **A_REVISER**
Estimation jury 8,05 ≥ seuil 8, mais 2 F1 (filtre vide, hero) et étalon `en_dessous`.
