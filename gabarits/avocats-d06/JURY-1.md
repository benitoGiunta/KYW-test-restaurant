# Jury 1 — gabarits/avocats-d06 (d06 « Le dossier annoté »)

Estimation, sans lien avec Awwwards. Date : 23/12/2026. Seuil jury : 8.

**Mode de notation : auto-notation aveugle au code.** L'outil Agent (sous-agent neuf) n'est pas disponible dans
cette session : la notation suit le critic brief de la skill `jury` (`references/quality-bar.md`) sur les seules
preuves (captures, report.json, audit), sans lecture du code source, de DESIGN.md, de FICHE.md ni des jurys
précédents ; `calibration.md` non lu. La note n'est donc pas celle d'un critique indépendant.

Preuves : `QA-jury1.md` et `.shots-avocats-d06-jury1/` (home, matieres, 404), plus trois tournages ciblés faits par
le jury pour des types de page manquants : `ouvrir/` (`/ouvrir-un-dossier/`), `avocat/` (`/avocats/fauconval/`),
`matiere/` (`/matieres/famille/`). 6 pages sur 22 avec captures ; audit sur 22 pages.

## Score card

**L'idée, telle que lue :** un cabinet d'avocats présenté comme un dossier papier paginé en §, sur papier réglé,
annoté au stylo bleu dans la marge, qui commence par ce que coûte l'avocat.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : didone italique très contrastée en display, papier ministre à lignes, taux « 125 € HTVA » entouré au stylo, note de marge italique bleue, sommaire § à filets : composition éditoriale nette. `avocat/d-01-hero` : photo N&B en polaroïd agrafé, tenue identique. Pertes : la colonne gauche (sommaire) est vide sur tout le reste de la page (`home/d-02` à `d-05`, `matiere/d-01`), et §4 aligne 20 lignes identiques (`home/d-04`, `d-05`) sans respiration ni variation de rythme ; le serif display en corps 20 px des situations (`d-04`) devient grêle. |
| Usabilité (30 %) | 7,5 | En-tête fixe : 5 entrées, téléphone, CTA « Ouvrir un dossier » plein bleu, indicateur de § courant (`home/d-02` « § 1 Qui tient le dossier ») ; mobile : « Sommaire » + CTA (`ouvrir/m-01`). Fiche d'ouverture courte et qualifiante (`ouvrir/d-01`, `d-02`). report.json : 0 erreur console, 0 overflow, `stuck` false, focus visible partout ; mais `skipLinkFirst` false sur toutes les pages, et la même liste de matières se lit trois fois sur l'accueil (§2, §4, puis lien vers la page). |
| Créativité (20 %) | 7 | La métaphore tient sur chaque page : numérotation §, cercles et soulignés au stylo (`d-01`, `ouvrir/d-01` « dossier »), notes de marge, photo agrafée. Mais elle reste un habillage typographique : `desktop.idleMotion` false, transition de page en fondu blanc (`d-90-transition-b` vierge), aucun moment qui surprenne après le hero. |
| Contenu (10 %) | 6,5 | Données réelles et utiles : barème horaire, table proportionnelle, frais, équipe datée, registre de 111 mémos. Mais texte dupliqué à l'écran (`matiere/d-01` : le paragraphe d'introduction « Une situation familiale difficile… » réapparaît mot pour mot sous « Divorces et Séparations », précédé de la phrase de situation déjà affichée au-dessus ; audit : 55 WARN « sentence repeated 2x » sur 11 pages) ; majuscules fautives reprises telles quelles (« J'ai été Victime d'un Accident… Réparation des Dommages », `home/d-02`, `d-04`). |

**Note pondérée stricte : 7,3** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 7 + 0,1 × 6,5)
**Estimation jury : environ 8,4** (stricte + 1,1) — zone Site of the Day (7,2 et plus).

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit : 0 FAIL ; robots.txt et sitemap présents sous le préfixe (les 2 WARN viennent de la racine du serveur local) ; noindex sur 22/22 pages (voulu). |
| Animations/Transitions | 6 | Survols traités : CTA inversé plein → contour (`home/h-04`), lignes d'avocat couleur + trait tiré (`h-05`) ; seul « Dossier HEGER » sans changement (`h-07`). Pas de mouvement au repos, transition fondue. |
| Accessibilité | 7 | axe : 0 violation sur les 5 pages du gabarit ; focus visible ; pas de lien d'évitement ; 404 racine : contraste 4,36:1 (hors gabarit). |
| WPO | 8 | LCP mobile 1048 à 1692 ms, CLS 0 à 0,001, aucune requête en échec ; FPS défilement mobile 36 à 60. |
| Responsive | 7,5 | Aucun débordement ; mobile lisible (`ouvrir/m-01`, `home/m-02`), mais flèche « → » isolée sur sa propre ligne sous chaque matière (`home/m-02`, `gabarits-item/m-01`). |
| Markup/Méta | 7 | Mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` sur 22/22 pages ; lien tel: partout. |

## Lecture étalon

Planche : `.shots-avocats-d06-jury1/etalon-planche.png` (gauche `home/d-01-hero`, droite
`data/portfolio-avocats/captures/cahnwilson/desktop-frame-2.png`).

- Composition : même grammaire (titre serif italique en bloc, fond grège, filets fins, petite navigation de section).
  cahnwilson tient sa page par un vide plus franc et une seule masse ; le gabarit charge davantage le premier écran
  (sommaire, fil d'Ariane, titre, sous-titre, montant, paragraphe, deux CTA, note de marge) mais reste ordonné.
- Typographie : didone italique de même niveau que le Playfair gras de cahnwilson, plus fine et plus élégante ;
  bon contraste avec la grotesque de texte.
- Détail : la marge annotée et le cercle au stylo ajoutent ce que l'étalon demande « en plus » ; le cercle chevauche
  un peu le « 1 » de 125 et le trait au-dessus déborde (`d-01`).
- Verdict : **proche**. Le hero tient la comparaison ; les sections suivantes (listes longues, colonne gauche vide)
  n'ont pas la tenue de l'étalon.

## Lecture métier

- Parcours principal (ouvrir un dossier / contacter) : CTA « Ouvrir un dossier » dans l'en-tête sur 22/22 pages,
  visible desktop et mobile, plus téléphone dans l'en-tête desktop : trouvable en 3 s, 1 clic depuis chaque page. OK.
- V1 (essentiel) : formulaire court avec type de client, matière, partie adverse (conflit d'intérêts), échéance,
  protection juridique ; pièces à apporter listées (`home/d-06`). Manquent : disponibilités et choix cabinet ou
  visioconférence, durée et coût du premier rendez-vous, délai de réponse, mention du secret professionnel
  (grep `ouvrir-un-dossier/index.html` : 0 occurrence de « visio », « disponib », « délai », « secret »).
- V2 (essentiel) : honoraires expliqués avec taux, barème proportionnel, frais, TVA 21 %, protection juridique.
  Manquent : provision et indemnité de procédure (0 occurrence sur accueil et `/honoraires/`).
- Données d'exemple : blocs « Promesse », « Méthode », « Suivi », « Pièces à apporter » marqués « exemple » à
  l'endroit où ils s'affichent (`home/d-06`, `home/m-05`) ; mémos repris du site du cabinet (renvoi annoncé).

## Corrections, les plus rentables d'abord

1. **F1 · contenu** — `matiere/d-01` (et les 9 pages matière, audit 3 à 6 répétitions chacune) : sous chaque
   sous-titre de situation, la phrase de situation et le paragraphe d'introduction de la matière sont réaffichés mot
   pour mot. Quand une situation n'a pas de texte propre, n'afficher que la question (ou un texte propre), jamais
   l'introduction recopiée.
2. **F2 · contenu** — V1 : ajouter sur la fiche d'ouverture la durée et le coût du premier rendez-vous, le délai de
   réponse, le choix cabinet ou visioconférence avec disponibilités, et une ligne sur le secret professionnel.
3. **F2 · design** — `home/d-02` à `d-05` : la colonne gauche est vide après le hero ; y faire vivre la marge (sommaire
   collant, § courant, annotations) ou resserrer la grille, et rompre la liste de 20 situations de §4 (regroupement
   par matière, dépliant, ou renvoi aux pages matière plutôt que redite de §2).
4. **F2 · contenu** — `home/d-02`, `d-04` : corriger les majuscules reprises du site source (« Victime d'un
   Accident », « Réparation des Dommages », « Tribunal Correctionnel ») et dédoublonner les phrases §2 / §4 (11 WARN
   sur l'accueil).
5. **F2 · contenu** — V2 : ajouter provision et indemnité de procédure dans §3 et `/honoraires/`.
6. **F2 · creativite** — donner un moment de mouvement au dossier (tracé du cercle au stylo, notes de marge qui
   s'écrivent au défilement, transition de page « feuille tournée ») au lieu du fondu blanc (`d-90-transition-b`).
7. **F3 · usabilite** — ajouter un lien d'évitement en premier focus (`skipLinkFirst` false sur toutes les pages).
8. **F3 · design** — `home/m-02`, `gabarits-item/m-01` : remonter la flèche « → » au bout du titre de matière au
   lieu d'une ligne seule.
9. **F3 · design** — `home/h-07` : donner un état de survol au logo « Dossier HEGER ».
10. **F3 · technique** — le 404 tourné est celui de la racine (texte « restaurants namurois », contraste 4,36:1) ;
    `dist/gabarits/avocats-d06/404.html` existe : vérifier qu'il est servi sous le préfixe en ligne.

## Mesuré

LCP mobile 1048 à 1692 ms ; CLS ≤ 0,001 ; pas de loader ; FPS défilement mobile 36 (matières), 43 (accueil), 59 à 60
(fiche, avocat, matière) ; axe : 0 violation sérieuse sur le gabarit ; débordement : aucun ; `noHoverChange` :
« Dossier HEGER » ; `colorOnly` : ligne d'avocat (en fait couleur + trait tiré, `h-05`) ; mouvement au repos : non ;
audit : 0 FAIL, 57 WARN. Non noté : ce que des images fixes ne montrent pas (ressenti du mouvement).

## Verdict

Estimation jury 8,4 ≥ 8, étalon `proche`, 0 F0, **1 F1** (texte dupliqué sur les pages matière) : **A_REVISER**.
