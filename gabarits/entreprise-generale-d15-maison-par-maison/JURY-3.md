# Jury 3 — entreprise-generale-d15-maison-par-maison (Maison par maison)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, le critique
n'est donc pas un sous-agent neuf ; notation faite sur preuves seules (captures et mesures), sans lire le code ni les
jurys précédents, sous le brief de `references/quality-bar.md`. 13 pages vérifiées le 22/12/2026, passe 3, seuil 8.

Preuves :
- Agent captures (`QA-jury3.md`, `.shots-entreprise-generale-d15-maison-par-maison-jury3/`, prises à 23:04, après le
  build de 23:01) : home, `/numeros/`, 404 racine ; `audit.mjs` 0 FAIL, 2 WARN.
- Jury (serveur 4529, PID tué) : pleines pages bureau 1440 et mobile 390 de `entreprise/`, `services/`, `contact/`,
  `404.html`, `numeros/maison-brique-baie-cintree/`, `numeros/garage-et-piscine/` ; `scrollWidth`, images cassées,
  robots, mention et h1 des 13 pages en 1440, 1024, 390 et 360 (journal `.logs/d15j3-pages.log`) ; page tournée
  capturée à 0, 80, 160, 260, 400 et 900 ms après clic sur « Tourner la page », mesure des vignettes de « Tous les
  numéros », survol réel des liens texte (journal `.logs/d15j3-turn.log`). Captures dans
  `/tmp/claude-0/s/467410499116/scratchpad/d15j3/` (`shots/`, `tiles/`, `turn/`, `turnplanche.png`, `etalon.png`,
  `hover.png`, `focus.png`, `index.png`).

## Score card

**L'idée, telle que lue sur les captures :** une revue d'entreprise où chaque réalisation est un numéro (couverture,
article bâti sur les photos, fiche limitée à ce qui est connu, page tournée vers le numéro suivant), sur papier kraft,
avec un serif de titrage à fort contraste et un bleu de Prusse pour l'action.

**Note pondérée du critique : 7,65** (0,4 × 7,5 + 0,3 × 8 + 0,2 × 7,5 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,8** (critique + 1,1, écart mesuré sur deux Sites of the Day seulement)
**Bande, d'après l'estimation :** plage Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : manchette « Maison par maison » en serif display sur toute la largeur, entre deux filets, avec « N° 03 · À la une » ; c'est une vraie affiche. `home/d-03-scroll` : triptyque texte, grande photo, deux vignettes légendées, grands vides : composition maîtrisée. Palette tenue (kraft, ivoire, encre, bleu de Prusse) sur toutes les pages ; 404 « Numéro épuisé » et carte « N° 08 · à écrire, Votre maison » dessinées. Ce qui retient à 7,5 : `home/d-06-scroll`, rangée de 7 couvertures de 151 px de large aux photos de trois hauteurs (122, 104, 107 px mesurés) et aux étiquettes sur 1 ou 2 lignes (« N° 03 · Construction / neuve ») : les titres ne sont pas alignés ; même défaut sur mobile (`index.png`, `/numeros/` à 390) ; `contact` : le téléphone en serif display empilé sous « Parler de votre maison » se lit comme une troisième ligne du titre ; `services` : le 01/06 ouvre sur une grande photo dont le texte part 700 px plus bas à droite (vide non composé). |
| Usabilité (30 %) | 8 | LCP mobile 1 392 ms (home), 1 236 ms (`/numeros/`), CLS 0, 60 fps mobile, 0 violation axe sérieuse sur les pages du gabarit, lien d'évitement en premier arrêt et focus visible (`focus.png`), aucun débordement sur 13 pages × 4 largeurs, aucune image cassée. Navigation à 4 entrées avec page active soulignée, Contact en bleu à droite ; sur mobile, Contact reste en haut à droite et le menu tient sur une ligne (`m-contact`). La page tournée dure ~400 ms et ne bloque pas. Boutons : inversion pleine (`hover.png`). Liens texte (« Parler de votre maison », téléphone) : seul le filet s'épaissit de 2 px au survol (différence d'image limitée aux lignes 30-32). |
| Créativité (20 %) | 7,5 | L'idée est propre au sujet et tenue partout : numérotation N° 01 à 07, « Numéro suivant · N° 04 » et « Tourner la page » au bout de chaque article, « N° 08 · à écrire, Votre maison » comme appel au devis, « Numéro épuisé » en 404, rubriques « entreprise » et « services » comme sections de la revue. La page tournée existe (`turnplanche.png` : l'ancienne page s'assombrit et recule, la nouvelle entre du bord droit avec une ombre). Le registre magazine reste un modèle connu ; la signature n'agit qu'au changement de numéro. |
| Contenu (10 %) | 7,5 | Texte précis et incarné, tiré des photos (« Tout tient dans l'arche. Avant la brique, il y a le coffrage en bois et les armatures en acier… »), marqué « Texte d'exemple rédigé d'après les photos, à confirmer » ; fiche honnête (type, services mobilisés, réalisé par) ; données entreprise vérifiables (BCE, accès à la profession depuis 2010, zone, horaires), toutes trouvées dans `client/donnees.json` ou `site-actuel/`. Limites : photos de chantier au téléphone (bâches bleues, gravats), fiche sans commune, année ni surface, ligne « Ce que montrent les photos » qui répète les légendes. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 8 | 1 h1 par page, titres uniques (« N° 05, La pierre bleue à l'entrée \| Entreprise Depasse »…), audit 0 FAIL ; 404 du gabarit réelle (« Numéro épuisé ») ; WARN robots/sitemap = faux positif sous `base` (sitemap et robots.txt présents dans le dossier du gabarit). |
| Animations/Transitions | 7 | Page tournée continue (`turn/t80` à `t900`) ; survols des boutons et des couvertures (léger soulèvement, filet) ; `idleMotion` false, ce qui convient à une revue calme. À 260 ms, le titre de l'ancienne page grossit et passe par-dessus le chapeau (`turn/t260`). Liens texte : survol à peine visible. |
| Accessibilité | 8 | 0 violation sérieuse (home, `/numeros/`), lien d'évitement premier, focus visible sur chaque arrêt, `reduced.hiddenText` 0, rien ne bouge en mouvement réduit. La violation de contraste du QA vient de la 404 racine du dépôt, pas du gabarit. |
| WPO | 8 | LCP mobile ≤ 1,4 s, CLS 0, pas de loader, page la plus lourde ~1,27 Mo (images 1,1 Mo). |
| Responsive | 7,5 | Aucun débordement à 360, mise en page mobile recomposée (couverture photo d'abord, fiche en liste, cartes 2 colonnes) ; vignettes de hauteurs inégales et étiquettes sur 2 lignes en 2 colonnes. |
| Markup/Méta | 8 | Audit 0 FAIL, `og.jpg`, favicon, viewport, `noindex, nofollow` et mention KYW sur les 13 pages. |

## Lecture étalon (koto.design, `desktop-frame-1`) : `proche`

Planche `etalon.png` (hero du gabarit, couverture de l'article N° 03, capture koto, triptyque « Dans ce numéro »).
Le triptyque reprend exactement la mécanique de koto : colonne de texte court face à une grande photo en hauteur et
deux vignettes légendées, grands vides, fond doux et uni. La typographie est plus affirmée que celle de koto (serif
display à fort contraste contre une grotesque légère) et la manchette du hero n'a pas d'équivalent chez la référence.
L'écart restant tient au soin du détail : photos de chantier au téléphone contre photographie d'architecte, et rangées
de couvertures inégales que koto n'aurait pas laissées. Composition et typographie à égalité, détail un cran en
dessous : `proche`.

## Lecture métier

- **Parcours principal V5 (parcourir des réalisations puis contacter)** : trouvable en moins de 3 s (le hero de
  l'accueil EST une réalisation, « Lire le numéro » ; « Réalisations » en tête de navigation sur toutes les pages) et à
  1 clic de chaque page ; chaque article finit par « Parler d'un projet comparable » (vers le formulaire, qui propose de choisir « un numéro qui ressemble à votre projet ») et
  « Tourner la page ». V1 et V2 : « Demander un rendez-vous », « Demander un devis » et téléphone dans le bandeau de fin
  de chaque page.
- **Contenus obligatoires** : services (6 rubriques, chacune reliée aux numéros qui la montrent) ✓ ; réalisations (7
  fiches, sans filtres, utiles au-delà de 7) ✓ ; méthode en 5 étapes, marquées « exemple » quand non prouvées ✓ ;
  demande de devis (type, numéro proche, commune, surface, budget, échéance, projet, nom, téléphone, mention
  « formulaire de démonstration sans serveur ») ✓, sans délai de réponse annoncé (non prouvé, omission correcte) ;
  zone d'intervention (Malonne, province de Namur, Hainaut, Brabant wallon) ✓ ; garanties et conformité réduites à ce
  qui est prouvé (BCE, accès à la profession, source KBO) ✓.
- **Données d'exemple marquées là où elles s'affichent** : oui (titres et chapeaux, textes d'article, étapes de
  méthode, TVA 6 %), plus la mention KYW sur chaque page. Aucune donnée inventée non marquée trouvée (25 ans, 2010,
  équipe, engagements, zone, horaires, EPDM, gabion : tous dans les données client).

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | `home/d-06-scroll` et `/numeros/` mobile : couvertures « Tous les numéros » aux photos de trois hauteurs (122, 104, 107 px) et étiquettes sur 1 ou 2 lignes. Fixer un `aspect-ratio` commun (4:5, celui de la couverture) à toutes les vignettes et réserver deux lignes à l'étiquette (ou la raccourcir : « Construction neuve » → « Neuf »), pour que photos, étiquettes et titres s'alignent. |
| 2 | F2 | design | `home/d-06-scroll` : sept couvertures de 151 px sur 1 440 px, la rangée la plus importante du parcours V5 est la plus petite de la page. Passer à 4 par rangée sur deux lignes (comme `/numeros/`) ou à une rangée de 4 + « Voir les 7 numéros ». |
| 3 | F2 | creativite | Les liens texte (« Parler de votre maison », téléphone, liens « N° 0x » des services) n'ont qu'un filet épaissi de 2 px au survol. Leur donner le geste de la revue (filet qui se trace de gauche à droite, ou flèche qui avance comme sur les boutons). |
| 4 | F2 | design | `contact` (bureau et mobile) : le téléphone en serif display directement sous « Parler de votre maison » se lit comme la 3e ligne du titre. Le séparer (filet, étiquette « Téléphone », corps plus petit ou ligne propre). |
| 5 | F3 | technique | `turn/t260` : pendant la page tournée, le titre de l'ancienne page grossit et chevauche le chapeau. Retirer le nom de transition partagé du titre (la recette ne prévoit que la page tournée sur `root`) ou masquer l'ancien titre dès le départ. |
| 6 | F3 | design | `services` 01/06 : grande photo à gauche, texte 700 px plus bas à droite ; aligner le haut du texte sur celui de la photo, comme les rubriques 02 à 06. |
| 7 | F3 | contenu | Fiche : la ligne « Ce que montrent les photos » répète les légendes ; la remplacer par les seuls éléments utiles (matériaux visibles) ou la supprimer. |
| 8 | F3 | usabilite | `/numeros/` : pas de filtre par type de travaux ; avec 7 numéros c'est acceptable, à prévoir pour le client réel (étiquettes « Extension », « Rénovation »… déjà là). |

0 F0, 0 F1.

## Verdict : **A_REVISER**

Note pondérée du critique 7,65 < seuil 8 (étalon `proche`, 0 F0, 0 F1). Les corrections 1 à 4 portent sur le Design
et la Créativité, les deux critères qui pèsent le plus sur l'écart au seuil.
