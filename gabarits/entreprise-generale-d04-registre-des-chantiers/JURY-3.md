# Jury 3 : entreprise-generale-d04-registre-des-chantiers (Registre des chantiers)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : la session n'a pas d'outil Agent, il n'y a donc pas de
sous-agent neuf. La note a été donnée sous le brief critique de `quality-bar.md`, à partir des captures et des mesures
seulement, sans lire le code, DESIGN.md ni REVISION-*. JURY-2 n'a été consulté qu'après la notation, pour situer la
progression. Base : 7 pages (accueil, services, entreprise, devis, 2 fiches, 404 du gabarit), le 22/12/2026, build du
22/12 22:29 (captures postérieures au build).

Preuves : `.shots-entreprise-generale-d04-registre-des-chantiers-jury3/` (agent captures : `home/`, `gabarits-item/` =
services, `404/` = 404 brute du serveur) et `extra/`, capturé par le jury sur le port 4507 : pleines pages 1440 et 390 de
`entreprise`, `devis`, `real-baie`, `real-garage` et `404`, survol réel `home-registre-survol4/6.png`, zoom
`survol4-zoom.png`, clic vers une fiche `clic-120/300/600/1200.png` et `clic-planche.png`.

**L'idée, telle que la lit le critique :** l'accueil est un registre de chantiers : sept lignes en grand caractère,
chacune avec son type, ses métiers, ses phases et son nombre de photos ; la ligne survolée fait apparaître sa photo et,
au clic, l'image et le titre glissent pour devenir la fiche.

**Note pondérée du critique : 7,2** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,3 + 0,1 × 7,0 = 7,21, barème strict)
**Estimation jury : environ 8,3** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus). Le seuil du pipeline porte sur la note du critique,
soit 7,2 pour un seuil de 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : grotesque display d'environ 64 px resserrée, grille en 5 colonnes (N°, type, métiers, phases, photos), filets pleine largeur, photo franche qui chevauche la liste ; l'affiche tient seule. Mais `extra/survol4-zoom.png` : là où les titres passent sur la photo, ils virent en gris délavé par fusion, et le titre **actif** (« en pierre* ») devient gris clair sur pierre grise, à peine lisible. Le site est monochrome, avec un bleu nuit presque invisible pour l'état actif. La moitié basse de l'accueil (`home/d-04-scroll.png` : « Zone d'intervention », « L'entreprise en 4 lignes ») et les pages `extra/entreprise-1440.png` et `extra/devis-1440.png` sont des fiches techniques à deux colonnes, propres mais génériques. Les fiches (`extra/real-baie-1440.png`) ont une mise en page décalée réussie, avec des légendes « Vue 01 · En chantier ». La 404 est dessinée (`extra/404-1440.png` : « Ligne vide », « N° · · Réalisation introuvable »). |
| Usabilité (30 %) | 7,5 | Bouton « Devis » noir dans l'en-tête de toutes les pages ; tri Numéro / Type / Phase, collé en bas d'écran au téléphone (`home/m-01-hero.png`). LCP mobile ralenti 1,12 s (accueil) et 1,93 s (services), CLS 0, aucun chargeur, 60 fps au défilement mobile. Lien d'évitement en premier arrêt, focus visible partout, 0 violation axe sérieuse, rien ne bouge en mouvement réduit, 0 petite cible, aucun débordement. En moins : `hover.colorOnly` sur les boutons primaires (h-02 « Préparer l'e-mail », h-07 « Devis », h-02 de services « Devis : construction… ») ; le formulaire de devis est un long bloc unique, pas un parcours par étapes. |
| Créativité (20 %) | 7,3 | Le registre comme page d'accueil colle au métier : colonnes métiers, phases et photos, astérisque de provenance. La « ligne qui devient fiche » se voit enfin (`extra/clic-planche.png` : à 300 ms, l'image et le titre glissent de la ligne 03 vers l'en-tête de la fiche). Pourtant le geste de base, la liste qui commande une image au survol, est le motif courant de l'étalon ; aucune respiration au repos (`desktop.idleMotion` false) ; les autres changements de page sont de simples fondus (`gabarits-item/d-90-transition-a.png`). |
| Contenu (10 %) | 7,0 | Photos réelles du client, légendées vue par vue avec la phase (`extra/real-baie-390.png`). Faits sourcés : fondateur bachelier en construction, 25 ans d'expérience, 2 ouvriers et 1 apprenti, BCE 0886.342.250 (vérifiés dans `client/site-actuel` et `dossier.md`). Méthode et TVA 6 % marquées « exemple ». Mince : une phrase par fiche, sans problème, idée ni résultat ; FAQ de 3 questions. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Audit : 0 FAIL ; un h1 par page (relevé Playwright) ; titres uniques (« Maison en brique… \| Entreprise Depasse ») ; description et canonical présents ; vraie 404 du gabarit. WARN robots/sitemap = faux positif sous `base` (les deux fichiers existent dans `dist/gabarits/…`). |
| Animations/Transitions | 7 | Glissement ligne → fiche (`extra/clic-*`) ; survol qui grise les autres lignes et change l'image (`extra/home-registre-survol4/6.png`) ; ailleurs, fondus simples (`d-90-*`), `colorOnly` sur 3 boutons, pas de mouvement au repos. |
| Accessibilité | 8 | 0 violation sérieuse sur les pages du gabarit, lien d'évitement en premier, 12 arrêts tous visibles, `hiddenText` 0, `moving` false. Seul écart : titres actifs peu contrastés là où ils passent sur la photo (`extra/survol4-zoom.png`). |
| WPO | 8 | LCP mobile ralenti de 1,1 à 1,9 s, CLS 0, aucun chargeur, JS de 5 Ko gz, page la plus lourde à ~939 Ko. |
| Responsive | 8 | Mobile composé (cartes photo + ligne, tri collé au pouce : `home/m-01-hero.png`, `extra/real-baie-390.png`), aucun débordement, aucune petite cible. |
| Balisage/Métadonnées | 8 | og:image, og:description et twitter présents, favicon, viewport, `noindex, nofollow` conforme ; 0 FAIL. |

## Lecture étalon

Planche : `etalon-jury3.png`, avec à gauche `home/d-01-hero.png` et à droite `builtenvirons/desktop-frame-4.png`, plus
`extra/survol4-zoom.png`. **Verdict : `proche`.**

Le gabarit a maintenant ce qui faisait l'étalon : une liste en grands caractères qui pilote une photo franche qu'elle
chevauche, une seule entrée active (les autres passent en gris), un alignement net en cinq colonnes, et il le tient
avec sept lignes. Deux points le laissent en dessous d'`egal`. Chez builtenvirons, le texte reste net et vibrant
au-dessus de l'image (vert saturé, capitales serrées) ; ici, la partie des titres qui croise la photo devient un gris
délavé, et l'entrée active perd sa lisibilité justement là où elle devrait gagner. Le contraste de l'étalon (photo
couleur et texte d'accent) devient aussi un noir et gris sans accent : la frame est soignée mais moins forte.

## Lecture métier

- **Parcours principal (V2, demande de devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page, par le
  bouton noir « Devis » de l'en-tête (accueil, services, entreprise, fiches, 404). S'y ajoutent sur chaque fiche le
  bouton « Demander un devis pour un projet comparable », sur chaque service « Devis : <service> » et sur la 404
  « Demander un devis ». La page devis offre l'appel direct (« Appeler le 0479 25 26 16 »), l'e-mail et un formulaire
  qualifiant : type, commune, surface, budget, échéance, projet, pièces jointes, nom, téléphone.
- **V5, réalisations** : 7 fiches avec type, métiers, phases et photos légendées (en chantier ou terminé), tri par
  type et par phase. Commune, année et surface manquent, mais rien ne les prouve dans les données, et c'est l'absence
  qu'il faut ici, pas une invention.
- **Contenus obligatoires** : Services (6 prestations avec leurs postes) ✓ ; Réalisations ✓ ; Méthode en 5 étapes ✓,
  dont 3 marquées « exemple » ; Demande de devis ✓, mais en un seul bloc et sans délai de réponse annoncé ; Zone
  d'intervention ✓ (Malonne, provinces de Namur et de Hainaut, Brabant wallon) ; Garanties et conformité en partie
  (BCE, TVA et accès à la profession sourcés KBO, décennale absente faute de preuve) ; Aides ✓ (TVA 6 % marquée
  « exemple »).
- **Marquage des données d'exemple** : astérisque sur chaque titre de réalisation, note « Titre, texte, métiers et
  phase sont lus sur les photos : exemple à confirmer » sous le registre et sur chaque fiche, étiquettes « exemple »
  dans la méthode et les aides. Mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur toutes
  les pages vues. Aucun élément inventé non marqué n'a été trouvé.

## Corrections, les plus rentables d'abord

1. **F2 · design** : titres délavés sur la photo (`extra/survol4-zoom.png`, `home/d-01-hero.png`). La partie des
   titres qui croise l'image passe en gris par fusion, et le titre actif devient illisible sur la pierre. Le titre actif
   doit rester net au-dessus de l'image : encre pleine posée au-dessus de la photo, ou blanc pur, ou une couleur
   d'accent unique comme dans l'étalon. Les titres inactifs restent derrière ou s'arrêtent au bord de la photo.
2. **F2 · design** : site monochrome sans accent, avec une moitié basse générique. Choisir une couleur d'accent tirée
   du métier (brique, pierre bleue) pour l'état actif, les numéros et les CTA : aujourd'hui, l'état actif est un bleu
   nuit qui ne se voit pas (`home/d-01-hero.png`, « 01 »). Remettre la grammaire du registre (numéros, grandes lignes
   à filets) dans « Zone d'intervention », « L'entreprise en 4 lignes » et la page Entreprise, au lieu des tableaux à
   deux colonnes (`home/d-04-scroll.png`, `extra/entreprise-1440.png`).
3. **F2 · creativite** : le geste « ligne → fiche » existe (`extra/clic-planche.png`), mais tous les autres
   changements de page sont des fondus (`gabarits-item/d-90-transition-a.png`). L'étendre : la fiche suivante
   (« Réalisation suivante, n° 04 ») et les liens « Au registre » de Services devraient faire le même glissement, et
   le retour au registre devrait replier la fiche dans sa ligne.
4. **F2 · usabilite** : la demande de devis est un long bloc unique (`extra/devis-1440.png`) alors que la fiche
   métier attend un formulaire en étapes (travaux, lieu, budget et échéance, pièces jointes, coordonnées) avec un délai
   de réponse. Découper en 3 ou 4 étapes numérotées, comme des lignes du registre, et afficher un délai marqué
   « exemple » tant qu'il n'est pas confirmé.
5. **F3 · usabilite** : les boutons primaires ne font que changer de couleur au survol (`home/h-02`, `h-07`,
   `gabarits-item/h-02`). Leur donner le mouvement du site (filet qui se trace, flèche qui avance).
6. **F3 · contenu** : chaque fiche tient en une phrase (`extra/real-baie-1440.png`). Ajouter 2 ou 3 lignes
   « contrainte / réponse », marquées « exemple », lues sur les photos (arche coffrée sur place, par exemple).
7. **F3 · design** : pendant le glissement ligne → fiche (`extra/clic-300.png`), le titre en mouvement traverse le
   bord de la photo et se superpose aux métadonnées ; le décaler ou masquer le texte de destination jusqu'à la fin.

## Mesures

LCP mobile 1 120 ms (accueil) et 1 928 ms (services) ; CLS 0 ; chargeur nul ; FPS mobile 60, bureau 44 (rendu
logiciel) à 60 ; 0 violation axe sérieuse sur le gabarit (la violation de la 404 brute vient de la page racine
`/404.html`, hors gabarit) ; débordement : aucun ; `noHoverChange` [] ; `colorOnly` 3 sur l'accueil, dont h-03, la
ligne de registre active dès le chargement (faux positif, survol réel `extra/home-registre-survol4.png`), et 2 sur
services ; mouvement au repos : non ; audit 0 FAIL, 4 WARN (robots et sitemap = faux positifs sous `base`, 2 phrases
répétées sur Services, des liens « Au registre » voulus).

Non noté : ce que des images fixes ne montrent pas (sensation du mouvement).

## Verdict

**A_REVISER.** Note pondérée du critique de 7,2 pour un seuil de 8 (estimation jury d'environ 8,3), étalon `proche`,
0 F0, 0 F1. Par rapport à JURY-2 (6,9) : la ligne devient fiche, la photo chevauche la liste et la page Entreprise a
une photo. L'écart qui reste est surtout de design : lisibilité du chevauchement, accent, sections basses génériques.
