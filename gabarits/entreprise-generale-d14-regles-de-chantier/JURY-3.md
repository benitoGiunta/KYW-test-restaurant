# Jury 3 : entreprise-generale-d14-regles-de-chantier (direction d14 « Règles de chantier »)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, donc pas de
critique neuf ; le jury n'a ni construit le site, ni lu son code source, ni ouvert JURY-1/JURY-2, et note sur les seules
captures et mesures (brief critique de `references/quality-bar.md`). 5 pages sur 5 : home, chantiers, 404 (captures de
l'agent captures, `.shots-entreprise-generale-d14-regles-de-chantier-jury3/`) + **services et devis capturées par le
jury** (shoot.mjs page par page, port 4527, mêmes dossiers `services/` et `devis/`), le 22/12/2026.

**L'idée, telle que lue :** un manifeste typographique d'entrepreneur, cinq règles numérotées en capitales condensées
noires et chiffres rouges, une par écran, qui se termine sur le numéro du patron en très grand.

**Note pondérée du critique : 7,3** (0,4 × 7,3 + 0,3 × 7,6 + 0,2 × 7,2 + 0,1 × 6,8 = 7,32, échelle stricte)
**Estimation jury : environ 8,4** (critique + 1,1, `calibration.md`)
**Bande (estimation) :** Site of the Day (7,2 et plus) ; mais **sous le seuil_jury 8** sur la note du critique.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | home/d-01-hero : « CINQ RÈGLES » pleine largeur, index 01-05 à gauche, numéro en condensé et CTA noir à droite, filets et grille verticale ; d-03/d-04 : règles composées à trois corps (« PRÉSENCE / SUR LE / TERRAIN »), filet rouge : système tenu sur toutes les pages. Retenu : héros intérieurs aux trois quarts vides (devis/d-01, chantiers/d-01, services/d-01) ; lignes de chantiers/d-02..05 avec une colonne « Type » presque vide ; bloc « APPELER 0479… » identique en pied des 4 pages (d-07 partout) ; zéros barrés du texte courant (« Ø8:ØØ-19:ØØ », « 5Ø2Ø ») qui se lisent comme des barrés au pied (d-07). |
| Usabilité (30 %) | 7,6 | Nav 4 entrées avec état actif souligné rouge (toutes les d-01) ; téléphone en en-tête ; barre mobile collante « Appeler / Devis » (m-01..06 de chaque page) ; formulaire numéroté 01-08 lisible (devis/d-02, m-02) ; focus visible et lien d'évitement (home/k-01..04, `noVisibleFocus` 0) ; axe 0 violation sur home, chantiers, services, devis. Retenu : chantiers sans filtre ni fiche détaillée (seul lien « Autres photos (n) ») ; le formulaire « prépare un e-mail » (mailto) sans pièce jointe ni délai de réponse annoncé ; FAQ repliée (devis/d-05). |
| Créativité (20 %) | 7,2 | L'idée « règles de chantier » se lit en 3 s (home/d-01) et va jusqu'à la 404 du gabarit (« Règle 0 : cette page n'existe pas. ») ; survol en inversion noire + filet rouge cohérent (h-01..07). Retenu : formule brutaliste condensé + rouge déjà vue ; les cinq règles alternent un seul gabarit de mise en page, la preuve photo n'apparaît que pour 01 et 03 (m-02, m-03). |
| Contenu (10 %) | 6,8 | Photos réelles des chantiers de l'entreprise (chantiers/d-02..06), 6 services détaillés (services/d-01..06), BCE, adresse, horaires, zone (home/m-06). Retenu : titres de chantiers d'exemple, fiches sans commune, année, surface ni durée ; une seule aide (« TVA à 6 % », services/d-06) ; méthode marquée exemple. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit : 0 FAIL ; WARN robots/sitemap au niveau du serveur racine (le gabarit a `robots.txt` et `sitemap-index.xml` dans son dossier) ; 404 du gabarit avec `lang="fr"`, `title`, h1. |
| Animations/Transitions | 6,5 | Site volontairement immobile (`idleMotion` false) ; survol par inversion pleine sur 7/7 cibles primaires (home report.json `hover`, `noHoverChange` 0 sur toutes les pages). |
| Accessibilité | 8 | axe 0 sur les 4 pages du gabarit ; focus visible, pas de piège ; seule violation : contraste 4,36:1 de `.kyw-footer__note` sur la 404 brute du serveur racine. |
| WPO | 8 | LCP bureau 196 ms / mobile 1 252 ms (home), 248 / 1 028 ms (chantiers) ; CLS 0 ; chantiers ~1,5 Mo dont 1,43 Mo d'images ; audit : « 52 polices » sur chantiers, à vérifier. |
| Responsive | 8 | Aucun débordement horizontal ; titres recomposés sur deux lignes en 390 (m-01) ; barre d'action collante. |
| Markup/Méta | 7,5 | `noindex` présent, mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur chaque page (d-07, m-06). |

## Lecture étalon (elicyon.com, `captures/elicyon/desktop-frame-1.png`)

Planche à deux : `home/d-01-hero.png` / `elicyon desktop-frame-1.png` (`scratchpad/etalon.png`), plus les frames de
règles `home/d-03-scroll.png` et `d-04-scroll.png`. L'étalon tient la page par un seul paragraphe composé sur huit lignes
à corps et graisses variés, sans image. Le gabarit fait la même chose en capitales condensées : « PRÉSENCE / SUR LE /
TERRAIN » et « TRANSPARENCE / DU DEVIS À LA FIN DE / CHANTIER » tiennent l'écran seuls, sans effet, avec un vrai
contraste de corps. Il reste en deçà sur la finesse : l'étalon joue aussi sur la graisse et la valeur (gris clair /
noir), décale ses lignes à l'œil ; le gabarit aligne tout au fer à gauche dans une seule graisse, et ses pages
intérieures retombent dans un titre court + vide. **Verdict étalon : `proche`.**

## Lecture métier

- **Parcours principal V2 (demande de devis)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (CTA
  « Demander un devis » du héros, entrée « Devis » de la nav, barre mobile collante « Devis » sur toutes les pages,
  téléphone en en-tête). **V5 (réalisations)** : entrée « Chantiers » à 1 clic. OK.
- **Contenus obligatoires** : services par type (6) ✓ ; méthode de chantier (5 étapes, home m-04) ✓ ; zone
  d'intervention (provinces, sans rayon en km) ✓ partiel ; garanties (BCE seule, rien d'inventé) ✓ ; demande de devis
  ✓ partiel (pas de pièce jointe ni de délai de réponse, pas de « visite technique gratuite » sur la page devis) ;
  **réalisations partielles** : ni commune, ni année, ni surface, ni durée, ni filtre par type ou commune, ni avant/après.
- **Données d'exemple marquées** : oui, là où elles s'affichent (étiquette « exemple » sur chaque titre de chantier,
  sur les étapes de méthode, sur « TVA à 6 % » ; note « Titres descriptifs d'exemple » en tête de Chantiers ; mention
  KYW au pied). Aucun F0.

## Corrections, les plus rentables d'abord

1. **F2 contenu** (chantiers/d-02..06, m-01) : fiches réduites à type + titre. Ajouter commune, année, durée, surface
   (marquées « exemple » si inconnues) dans la colonne « Type » aujourd'hui vide, et un filtre par type (Extension,
   Rénovation, Construction neuve, Intérieur) en tête de liste ; « Autres photos (n) » doit ouvrir une galerie.
2. **F2 design** (devis/d-01, chantiers/d-01, services/d-01) : héros intérieurs avec trois colonnes vides à droite. Monter
   le titre au corps du héros d'accueil ou composer le titre sur deux lignes à corps contrastés (comme les règles), ou
   loger dans ces colonnes l'information utile (délai de réponse, nombre de chantiers, aides).
3. **F2 usabilité/contenu** (devis/d-01..04) : annoncer le délai de réponse et la visite technique gratuite près du
   bouton « Préparer l'e-mail » ; rendre visibles les réponses des trois questions (devis/d-05, aujourd'hui repliées).
4. **F2 créativité** (home m-02, m-03, d-04) : seules les règles 01 et 03 ont une preuve ; donner à chaque règle une
   preuve typographique ou photo (02 Écoute : la visite ; 04 Transparence : un extrait de devis poste par poste marqué
   exemple ; 05 Passion : un chantier) et varier la composition d'une règle sur deux pour égaler la variété de l'étalon.
5. **F2 design** (d-07 de toutes les pages, chantiers/d-06) : le bloc « APPELER 0479 25 26 16 » noir pleine largeur
   revient à l'identique en fin de chaque page, y compris Devis qui a déjà les deux CTA en tête ; le garder plein sur
   l'accueil, le réduire ailleurs (une ligne au corps du titre de page).
6. **F3 design** (pied d-07, home m-06, devis m-04) : les zéros barrés de la police de texte (« Ø8:ØØ-19:ØØ »,
   « 5Ø2Ø », « BEØ886342250 ») se lisent comme du texte barré au petit corps ; désactiver le zéro barré.
7. **F3 contenu** (services/d-06) : « Aides » n'a qu'une entrée et la marque « exemple » sur un taux légal ; ajouter 2 à
   3 questions (Rénopack, PEB) avec liens officiels, sans montants.
8. **F3 technique** (audit chantiers) : 52 requêtes de polices signalées sur la page Chantiers ; vérifier le
   sous-ensemble et le nombre de fichiers chargés.
9. **F3 technique** (404 racine) : contraste `.kyw-footer__note` 4,36:1 (#6b787d sur #fbfaf8) sur la 404 brute du
   serveur ; hors gabarit, à corriger dans `packages/kyw-footer` si la couleur est partagée.

## Mesures

LCP mobile 1 252 ms (home), 1 028 ms (chantiers) ; CLS 0 partout ; pas de loader ; axe : 0 violation sérieuse sur
les pages du gabarit (2 sur la 404 racine) ; débordement : aucun ; `noHoverChange` 0 sur home, chantiers, services,
devis ; `idleMotion` false ; audit 0 FAIL, 2 WARN. Non noté : ce que des images fixes ne montrent pas.

## Verdict

Note pondérée du critique **7,3 < seuil_jury 8** ; étalon `proche` ; 0 F0 ; 0 F1. **A_REVISER** : le système et
l'idée tiennent, l'écart vient des pages intérieures (héros vides, fiches de chantier pauvres, bloc d'appel répété)
et d'un contenu de réalisations trop mince pour le parcours V5.
