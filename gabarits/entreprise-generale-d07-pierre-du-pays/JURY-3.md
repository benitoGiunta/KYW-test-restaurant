# Jury 3 : entreprise-generale-d07-pierre-du-pays (Pierre du pays)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, le critique
aveugle n'a pas pu être lancé ; notes données sous le brief du critique, depuis les seules captures et mesures, sans lire
le code source ni les jurys 1 et 2. 13 pages construites, 9 regardées (accueil, Réalisations, 2 fiches, Savoir-faire,
Entreprise, Rendez-vous, Rendez-vous `?detail=pierre-bleue`, 404.html), le 22/12/2026.

Preuves : `.shots-entreprise-generale-d07-pierre-du-pays-jury3/` (agent captures, après le dernier build : `dist` 22:48,
reports 22:51) et captures ciblées du jury (serveur `serve.mjs dist --port 4513`, arrêté) dans
`/tmp/claude-0/s/467410499116/scratchpad/d07j3-*.png` : pleines pages bureau 1440 et mobile 390 des pages non crawlées,
états de la signature (`d07j3-d-home-pierre-bleue-mi.png`, `-bois.png`, `d07j3-m-home-bois.png`), survol réel d'une
carte (`d07j3-hov-rest.png` / `d07j3-hov-on.png`), recadrage du titre d'accueil (`d07j3-h1crop.png`).

**L'idée, telle que lue :** une entreprise de Malonne montre ses maisons par leurs trois matières (brique, pierre bleue,
bois) ; choisir une matière dans la bande calcaire change la façade plein écran et mène au détail posé, puis au
rendez-vous sur place.

**Note pondérée du critique : 7,2** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,0 + 0,1 × 7,5, échelle stricte)
**Estimation jury : environ 8,3** (critique + 1,1, calibration)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero.png` : façade plein cadre, display serif clair sur 2 lignes, bande calcaire à trois cases en pied, filet rouille sur la case active ; palette ardoise / calcaire / rouille tenue sur toutes les pages. `d07j3-d-savoir.png` : mots-matières géants, typographie employée comme image. `d07j3-d-fiche2.png` : fiche bien composée (photo 3/5, tableau, « Autres vues », « Pendant le chantier »). 404 dessinée (`d07j3-d-e404.png`). Retiennent la note : descendantes du « j » et du « g » de « juge » qui percutent la ligne « Construction, rénovation… » (`d07j3-h1crop.png`), « q » de « Brique » qui traverse sa légende et matières titrées deux fois sur Savoir-faire, lignes « Ce à quoi elle tient » sans colonne de droite (`d07j3-d-entreprise.png`), photos de façade molles en 1440 (images extraites de vidéo). |
| Usabilité (30 %) | 7,5 | « Rendez-vous » en bouton plein dans l'en-tête de chaque page, bureau et mobile (`m-01-hero.png`, toutes les pleines pages) ; LCP mobile 2 392 ms (accueil), 1 684 ms (Réalisations), CLS 0, défilement 59-60 fps ; lien d'évitement en premier arrêt (`keyboard.stops[0]` = « Aller au contenu »), 0 focus invisible ; bande en onglets au pouce sur mobile (`m-02-scroll.png`) ; `?detail=pierre-bleue` présélectionne le champ (`d07j3-d-rdvpierre.png`). Retient : « Type de travaux » prérempli sur « Construction neuve et gros œuvre », transitions de page en simple fondu sombre (`d-90-transition-b.png`). |
| Créativité (20 %) | 7,0 | Une idée propre au sujet et menée jusqu'au bout : la matière choisie fond la façade (`d07j3-d-home-pierre-bleue-mi.png`, double exposition à mi-course) ; le survol d'une réalisation remplace la vue d'ensemble par le gros plan de sa matière (`d07j3-hov-rest.png` → `d07j3-hov-on.png`) ; « Voir ce détail chez vous » mène au formulaire présélectionné ; 404 « sauf la brique ». Les formes restent connues (onglets à fondu, liste alternée photo / texte). |
| Contenu (10 %) | 7,5 | Photos réelles des chantiers, légendes précises (« L'appareil qui tourne autour de la baie cintrée »), équipe, valeurs, zone, BCE et accès à la profession issus du dossier client ; marquages « exemple » / « à confirmer » partout où un chiffre est illustratif (`d-05-scroll.png`, `d07j3-d-rdvpierre.png`). Fiches sans commune, année ni contrainte résolue. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | un `h1` et un `title` propres à chaque page (journal `.logs/d07j3-capt.log`), audit 0 FAIL ; WARN robots/sitemap = faux positif sous `base` (`robots.txt`, `sitemap-index.xml` présents dans `dist/`) ; vraie 404 dessinée. |
| Animations/Transitions | 7 | fondu de façade 0,9 s, survol des cartes par échange de photo, CTA à fond qui bascule ; transition de page en simple fondu ; pas de mouvement au repos (choix assumé). |
| Accessibilité | 8 | 0 violation axe sur l'accueil et Réalisations ; focus visibles (`k-01..04`) ; mouvement réduit complet (`r-01-hero.png`, 0 texte caché) ; seule violation : note du pied KYW à 4,36:1 (paquet commun). |
| WPO | 8 | LCP mobile 2,39 s (marge faible), CLS 0, pas de préchargeur, page la plus lourde 1,19 Mo (Réalisations). |
| Responsive | 8 | aucun débordement (scrollWidth 390 sur les 7 pages), bande en onglets, formulaire en une colonne, 0 cible trop petite hors 404 brute. |
| Markup/Métadonnées | 8 | audit 0 FAIL (OG, favicon, viewport, alt). |

## Lecture étalon (belgradearbor, `desktop-frame-5.png`, 7,55) : **proche**

Planche à deux : `home/d-01-hero.png` + `d07j3-d-home-bois.png` contre la capture étalon. Ce que l'étalon demandait
(« la photo tient l'écran et change par fondu lent au choix d'une entrée, sans interface criarde ; bande de matières
dans une composition propre, en pied ») est tenu : façade plein cadre, fondu au choix, bande en pied d'une retenue
typographique équivalente (serif droit, italique à l'état actif, filet rouille). Écart : l'étalon a une photographie
nette et éclairée, une typo d'affichage plus fine et des détails plus soignés (navigation en pilule, flèches) ; ici
les façades sont molles à 1440 et les descendantes du titre heurtent la sous-ligne. Composition égale, finition un
cran en dessous.

## Lecture métier

- **Parcours principal (rendez-vous sur place)** : trouvable en moins de 3 s, à 1 clic depuis chaque page (bouton plein
  dans l'en-tête bureau et mobile, rappel « Rendez-vous » + téléphone dans la bande calcaire de fin de page) ;
  présélection de la matière par `?detail=` vérifiée. Appel en secondaire : numéro en 72 px sur Rendez-vous.
- **Contenus obligatoires** : services par type de travaux (Entreprise, 6 dépliants ; Savoir-faire, 3 × 3 postes) ;
  réalisations filtrables par type (7 fiches, photos réelles, avant / pendant le chantier) ; méthode en 5 étapes avec
  durées (marquées) ; demande de devis (travaux, commune, surface, budget, échéance, téléphone, délai marqué, pièces
  jointes via l'e-mail) ; zone d'intervention ; BCE, accès à la profession, décennale et RC « à confirmer » ; TVA 6 %
  avec lien SPF Finances. Manquent sur les fiches : commune, année, contrainte résolue, et le filtre par commune (pas
  de donnée prouvée).
- **Données d'exemple** : marquées là où elles s'affichent (titres de réalisations, surfaces et durées, délai de
  réponse, étapes, « Une visite sur place pour commencer »). Textes vérifiés dans `client/donnees.json` et
  `site-actuel/infos.json` : 2010, 25 ans, deux ouvriers et un apprenti, bachelier, valeurs, zone, horaires.

## Corrections, les plus rentables d'abord

1. `F2` `design` : accueil `d07j3-h1crop.png` : le « j » et le « g » de « juge au détail. » percutent « Construction,
   rénovation… » (et l'accent de « rénovation ») en 1440 ; ajouter ~0,3 em sous le `h1` ou remonter la ligne de base,
   et vérifier en 390.
2. `F2` `design` : Savoir-faire `d07j3-d-savoir.png` : le « q » de « Brique » traverse sa légende, et les trois matières
   sont titrées deux fois (mots géants puis mêmes titres en 56 px) ; garder les mots géants et placer les postes et
   boutons directement dessous, légende décalée sous la descendante.
3. `F2` `contenu` : fiches (`d07j3-d-fiche2.png`, `d-05-scroll.png`) sans commune, année ni « contrainte résolue »
   exigées par la fiche métier ; ajouter les lignes avec valeur marquée « à confirmer » (ou rien si aucune donnée),
   sans inventer.
4. `F2` `design` : façades d'accueil molles en 1440 (`d-01-hero.png`, `d07j3-d-home-bois.png`) : servir la variante la
   plus nette, renforcer légèrement le voile au droit du titre pour masquer l'agrandissement, ou limiter la largeur
   affichée.
5. `F3` `usabilite` : Rendez-vous : « Type de travaux » prérempli sur « Construction neuve et gros œuvre » ; ouvrir sur
   un choix vide (« Choisir ») comme le champ matière (« Aucun en particulier »).
6. `F3` `design` : Entreprise `d07j3-d-entreprise.png` : la liste « Ce à quoi elle tient » laisse la colonne de droite
   vide alors que les autres blocs ont deux colonnes ; donner sa courte explication du site actuel à chaque valeur ou
   passer la liste en une ligne de mots.
7. `F3` `creativite` : transition de page en fondu sombre uniforme (`d-90-transition-b.png`) ; la faire porter par le
   fondu de façade de la signature (même durée, même courbe).
8. `F3` `contenu` : Rendez-vous répète « Bureau : lundi au vendredi, 08:00-19:00 » (bande contact et pied ; WARN audit) ;
   retirer l'une des deux.
9. `F3` `technique` : note du pied KYW à 4,36:1 (#6b787d sur #fbfaf8) : paquet `packages/kyw-footer`, hors gabarit.

## Mesuré

LCP mobile 2 392 ms (accueil), 1 684 ms (Réalisations) ; CLS 0 ; pas de préchargeur ; défilement 59-60 fps ; 0 violation
axe sérieuse sur les pages du site (1 sur la 404 brute, pied KYW) ; aucun débordement ; `noHoverChange` 3 sur
Réalisations : faux positifs (filtre « Toutes » actif, lien de navigation de la page courante, carte dont le survol
échange la photo hors du cadre de la paire h-02, vérifié par `d07j3-hov-on.png`) ; `colorOnly` « Rendez-vous » = fond
qui bascule (traitement réel) ; pas de mouvement au repos ; audit 0 FAIL, 3 WARN (dont 2 faux positifs sous `base`).
Non noté : le ressenti du fondu de 0,9 s (images fixes seulement).

## Verdict : **A_REVISER**

Note pondérée 7,2 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Les corrections 1 à 4 sont celles qui pèsent le plus sur le
Design (40 %).
