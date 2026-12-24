# Jury final · entreprise-generale-d10-deux-etats (Deux états) · passe finale

Date : 22/12/2026. Seuil : 8. Le jury a lu les preuves suivantes : captures et mesures de `QA-final.md`
(`.shots-entreprise-generale-d10-deux-etats-final/`, planches home et gabarits-item, page 404), pitch et
`reference_etalon` de `directions.json`, section d10 de `REVUE-COLLECTION.md`. Il a aussi fait des captures ciblées
(serveur `dist` sur le port 4519, arrêté) : `/tmp/claude-0/s/467410499116/scratchpad/jf/` (`verif.mjs`,
`planche-d.png`, `planche-m.png`), journal `.logs/d10-juryf-verif.log`. Le code source n'a pas été lu.

**Score non indépendant.** Cette session n'a pas d'outil Agent, donc aucun sous-agent neuf n'a pu jouer le critique.
Le jury a noté lui-même, sur les seules preuves, en partant de 6 pour chaque critère, selon la méthode « Without
subagents » de la skill. Il a lu `REVISION-collection.md` pour vérifier les corrections : sa note n'est donc pas
aveugle à l'intention.

## Idée lue sur les captures (une phrase)
Chaque chantier tient dans un diptyque de deux photos réelles du même lieu, l'une étroite, l'autre large, et le
défilement fait basculer les largeurs entre les deux, sous un titre fixe en grotesque légère. Cette lecture
correspond au pitch.

## Score card (auto-notation, barème strict)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` tient seul comme affiche : titre Albert Sans léger sur 4 lignes, grille 1/3 – 2/3, cadres nets, légendes en capitales espacées. Bascule mesurée sans défaut : bas des images à 820 / 820 et haut des légendes à 835 / 835 pour y = 0, 450 et 900 (largeurs 210/629 → 342/496 → 629/210). Le diptyque descend dans les pages intérieures (`planche-d` : Entreprise, Services, fiches ; `planche-m`). Ce qui manque pour 8 : le corps de la page Services reste une liste à puces à droite d'un titre (`planche-d`, case 4), et le survol des liens de service ne change que la couleur (`home` h-04 `colorOnly`). La 404 servie est la page générique de la collection (`404/d-01-hero`). |
| Usabilité (30 %) | 7,5 | Navigation et bouton « Devis » noir sur toutes les pages (13 pages contrôlées). `scrollWidth` à 1440, 390 et 360 px : 0 débordement sur 12 pages + 404, 0 image cassée. LCP mobile 1336 / 1504 ms, CLS 0, 60 FPS, 0 focus invisible, rien ne bouge sous reduced motion. Ce qui manque pour 8 : pas de lien d'évitement (`keyboard.skipLinkFirst: false`), le filtre « Tout » ne réagit pas au survol (`noHoverChange`), et la 404 n'a ni menu ni lien vers le devis. |
| Créativité (20 %) | 7,5 | Le concept est propre au sujet (rénovation : avant / après) et il commande la mise en page de chaque page. La page devis s'ouvre sur « Votre état actuel » et un dépôt de photos (`planche-d` case 2, `planche-m` case 2). En revanche, le mouvement se limite à l'échange de deux largeurs, toujours le même, et rien ne bouge au repos (`idleMotion: false`). |
| Contenu (10 %) | 7 | Photos réelles des albums du client. Coordonnées réelles (téléphone, adresse, horaires, TVA). Les données d'exemple sont marquées là où elles s'affichent : « commune, année : données d'exemple » et « texte d'exemple » sur les fiches, « exemple » sur l'accueil (6 marques), « Paires à confirmer par le client ». Ce qui manque pour 8 : les fiches ne racontent ni le problème ni le résultat (texte d'exemple), et la phrase « Un état comparable chez vous ? » revient 2 à 3 fois par page (audit WARN). |
| **Pondérée stricte** | **7,45** | 0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7 |
| Estimation jury Awwwards | ~7,2 | Mention honorable probable. Site of the Day improbable : la photographie est amateur et le mouvement unique. |

Développeur : Sémantique/SEO 7 (un h1 par page, vraie 404, mais pas de robots.txt et sitemap non vu par l'audit) ·
Animations 7 (transition de page par volet uni `d-90-transition-b`, survols service et filtre faibles) · Accessibilité
7 (0 violation sérieuse sur les pages du gabarit, pas de lien d'évitement ; contraste 4,36:1 du pied KYW sur la 404
commune) · WPO 8,5 (LCP mobile ≤ 1,5 s, page la plus lourde 1,1 Mo) · Responsive 8 (0 débordement à 390 et 360 px,
mise en page mobile composée, `planche-m`) · Markup 7,5 (audit : 0 FAIL).

## Lecture étalon (zzdp.nl, `captures/zzdp/desktop-frame-5.png`) : **proche**
Points communs : deux temps d'un même lieu mis en relation par la seule composition, des cadres nets, un écart de
taille franc (1:3 au repos dans `d-01-hero`, inversé dans `d-02-scroll`) et un titre fixe qui tient la page. Ce qui
sépare encore le gabarit de l'étalon :
- les photos sont prises au téléphone, en lumière plate, alors que l'étalon a une photographie d'archive à fort
  contraste ;
- le titre est sage et reste à côté des images, quand celui de l'étalon s'imprime sur l'image ;
- la composition n'a jamais de superposition : les cadres sont seulement juxtaposés.

Le soin du détail (alignement des bas, légendes, marges) atteint le niveau de l'étalon. La force graphique ne
l'atteint pas.

## Lecture métier
- **Parcours V5 (réalisations puis contacter)** : on le trouve en moins de 3 s. « Réalisations » est en tête du menu.
  Chaque diptyque de l'accueil mène à sa fiche et à « Un état comparable chez vous ? ». « Devis » est à 1 clic depuis
  chacune des 12 pages du gabarit. Seule exception : la 404 commune, qui ne renvoie qu'à l'accueil de la collection.
- **Contenus obligatoires** : services (6 métiers), réalisations filtrables (Tout, Extension, Construction neuve,
  Rénovation, Intérieur), entreprise (2010, Malonne, 25 ans d'expérience), devis avec type de travaux, commune,
  surface, budget, échéance et photos, coordonnées, horaires, TVA, FAQ. Tous sont présents.
- **Marquage** : sur les fiches, dans l'en-tête et sous le texte ; sur l'accueil (« exemple ») ; sur le formulaire
  (« Formulaire de démonstration »). La mention « Maquette KYW, certaines données sont illustratives » et la
  signature KYW figurent en pied de page. Aucune donnée inventée sans marque n'a été vue.

## Vérification des corrections de REVUE-COLLECTION (d10)

| # | Correction demandée | Résultat | Preuve |
|---|---|---|---|
| 1 | F1 technique : `transformation-02-cadre-m.webp` absent | **Corrigé** | Le cadre « Isolation de façade » s'affiche à 390 px (`planche-m` case 1). 0 image cassée sur 13 pages × 3 largeurs (`verif.mjs`). |
| 2 | F1 usabilité : `services/` déborde de 58 px à 390 | **Corrigé** | `scrollWidth` = largeur de la fenêtre sur les 13 pages, à 1440, 390 et 360 px. |
| 3 | F2 design : cadre étroit 10 px plus haut, légende sur deux lignes | **Corrigé** | Bas des images 820 / 820 et haut des légendes 835 / 835 à chaque étape de la bascule. La légende du cadre étroit passe encore sur deux lignes (`home/d-02-scroll`), mais elle part de la même ligne que l'autre. |
| 4a | F2 design : Entreprise en liste titre / filets | **Corrigé** | Le diptyque « Deux ouvriers aux fondations / Dalle coulée » est placé sous le h1 (`planche-d` case 1, `planche-m` case 3). |
| 4b | F2 design : colonne gauche du devis vide | **Corrigé** | Téléphone, e-mail, adresse et horaires sont dans la colonne gauche et restent collés pendant que le formulaire défile (`planche-d` cases 2 et 3). |
| 5 | F2 contenu : fiches sans ligne de faits | **Corrigé** | « Rénovation · commune, année : données d'exemple » et « Construction neuve · … » sont marqués (`planche-d` cases 5 et 6, `planche-m` case 4). |

Les 2 F1 et les 3 F2 de la revue sont tous corrigés.

## Corrections restantes (les plus rentables d'abord)

1. **F2 · design** : Services (`planche-d` case 4). Chaque métier est un titre à gauche et une liste à puces à droite,
   et le diptyque n'arrive qu'en dessous. Mettre le diptyque de chaque métier au niveau du titre (même grille que
   l'accueil, 1/3 texte, 2/3 images) et passer la liste à puces en légende.
2. **F2 · usabilite** : aucune page n'a de lien d'évitement (`keyboard.skipLinkFirst: false`). Ajouter « Aller au
   contenu » en premier arrêt clavier.
3. **F2 · design** : survols. Le lien de service de l'accueil ne change que la couleur (`home` h-04 `colorOnly`) et le
   filtre actif « Tout » ne réagit pas (`gabarits-item` h-01). Leur donner le soulignement qui se trace
   (`backgroundSize`) des autres liens.
4. **F2 · creativite** : rien ne bouge au repos (`idleMotion: false`). Une seule bascule, lente et unique, au
   chargement de l'accueil (sauf sous reduced motion) montrerait le concept sans attendre le défilement.
5. **F3 · contenu** : la phrase « Un état comparable chez vous ? » revient 2 à 3 fois par page (audit WARN). La
   garder sur la dernière paire seulement, ou la varier selon le type de travaux.
6. **F3 · contenu** : sur les fiches, le badge « texte d'exemple » est collé au point final (« vitré.[texte
   d'exemple] », `planche-d` case 5). Ajouter une espace insécable avant le badge.
7. **F3 · technique** (collection, hors gabarit) : la 404 servie est la page commune « maquettes de sites de
   restaurants namurois », sans menu, avec un pied à 4,36:1 de contraste (`kyw-footer__note`). Il manque aussi
   robots.txt et sitemap à la racine. À traiter à la clôture, au niveau du socle et du pied de page.

## Verdict : **A_REVISER**
La note pondérée est de 7,45, sous le seuil de 8. L'étalon est « proche ». Il n'y a ni F0 ni F1. Les 5 corrections
de la revue de collection sont faites et vérifiées. C'était la passe finale : le gabarit peut être publié tel quel
(aucun point bloquant ni majeur). Pour atteindre 8, il faudrait surtout le n° 1 (Design), les n° 2 et 3 (Usabilité
et survols) et le n° 4 (Créativité).
