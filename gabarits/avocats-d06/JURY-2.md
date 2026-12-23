# Jury 2 : gabarits/avocats-d06 (« Le dossier annoté »)

Estimation, sans lien avec Awwwards. **Auto-évaluation** : l'outil Agent n'est pas disponible dans cette session, le
critique n'a donc pas pu être un sous-agent neuf. La note est donnée sous le brief critique de la skill `jury`, à partir
des seules preuves (captures et mesures), sans lire le code source ni `DESIGN.md`, et avant de lire JURY-1. Date :
23/12/2026. Serveur : `serve.mjs dist --port 4511` (dist racine).

Preuves : `.shots-avocats-d06-jury2/` (home, `/matieres/`, 404 racine), plus des captures ciblées faites pour ce jury dans
`/tmp/claude-0/s/467410499116/scratchpad/jury-d06-2/cap/` : 10 pages en pleine page à 1440 et 390 (matières, matière
circulation, avocats, fiche Pierard, honoraires, mémos, contact, ouvrir-un-dossier, mentions, 404 du gabarit),
`mesures.json`, cadres de fenêtre `vp-*.png`, planche étalon `etalon.png`.

**L'idée, telle que le critique la lit :** un dossier de cabinet sur papier ministre, ouvert au paragraphe des
honoraires, annoté au stylo bleu (taux entouré, mots soulignés, notes de marge), qui se lit par § jusqu'à la fiche
d'ouverture. Correspond au pitch de la direction.

**Note pondérée stricte : 7,2** (0,4 × 7,4 + 0,3 × 7,3 + 0,2 × 7,0 + 0,1 × 6,9 = 7,24)
**Estimation jury : environ 8,3** (stricte + 1,1) : zone Site of the Day (7,2 et plus).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero` : didone italique légère en display, lignes de papier ministre, « 125 € HTVA » entouré au stylo, note de marge italique bleue, sommaire § à filets ; même tenue sur toutes les pages capturées (`cap/1440-*.png`). Survols réels : bouton qui s'inverse (`home/h-01`), soulignés bleus qui se tracent (`h-02`, `h-06`). Pertes : moitié droite du hero vide hormis une note de trois lignes (`d-01`) ; mini-index « § 1 … § 7 » répété sous chaque titre de section (`d-02` à `d-07`, audit WARN « répété 7 fois ») ; puces décalées sur la dernière ligne dans « Autres mémos du cabinet » (`vp-bullets.png`, `cap/1440-matieres_circulation_.png`). |
| Usabilité (30 %) | 7,3 | En-tête fixe sur chaque page : 5 entrées, téléphone, CTA « Ouvrir un dossier » plein bleu, § courant affiché (`home/d-02` à `d-07`) ; mobile : « Sommaire » + CTA (`home/m-01`). Lien « Aller au contenu » au premier Tab (`home/k-01`). Fiche d'ouverture qualifiante et courte (`cap/1440-ouvrir-un-dossier_.png`). Pertes : cibles « § 1 » à « § 7 » de 17 × 22 px (report.json), violation axe sérieuse `definition-list` sur `.conditions` (home), l'étiquette § de la première section passe sous son contenu en 390 sur les pages intérieures (`cap/390-avocats_.png`, `390-ouvrir-un-dossier_.png`, `390-matieres_circulation_.png`, vu en pleine page). |
| Créativité (20 %) | 7,0 | La métaphore tient partout : numérotation §, cercles et soulignés (`memos` « 111 » entouré, 404 « Pièce manquante au dossier »), photos agrafées (`cap/1440-avocats_.png`). Mais `/honoraires/` reprend mot pour mot le hero de l'accueil (« Trois façons de compter vos honoraires », même cercle : `etalon.png`, panneaux 1 et 2), et rien ne bouge au-delà des tracés (`desktop.idleMotion` false, M1). |
| Contenu (10 %) | 6,9 | Données réelles et utiles : taux horaire, barème proportionnel, frais, TVA 21 %, provision, indemnité de procédure, équipe datée, 23 situations, registre de 111 mémos ; données d'exemple marquées par des pastilles « exemple » (`home/d-05`, `d-06`, fiche Pierard « Langues »). Pertes : résumés de matières coupés sur un deux-points (« … devant le Tribunal de Police : », « … compétent pour juger : », `cap/1440-matieres_.png` et intro de la page circulation) ; paragraphe « Forte de son expérience, l'association HEGER… » affiché deux fois de suite (`cap/1440-avocats_.png`, § 1.1) ; contenus obligatoires absents (voir lecture métier). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | un seul h1 par page sur les 10 pages mesurées (`mesures.json`), titres § hiérarchisés ; `robots.txt` et sitemap présents dans le dist du gabarit (le WARN de l'audit vise la racine servie). |
| Animations/Transitions | 6,5 | tracés au stylo et survols réels (`h-01`, `h-06`) ; transition de page non distinctive (`d-90`) ; le reste ne se juge pas sur images fixes. |
| Accessibilité | 7,0 | focus visible, lien d'évitement (`k-01`) ; 1 violation sérieuse (`definition-list`), 8 petites cibles desktop. La violation `color-contrast` de la 404 vient de la 404 racine du dépôt, pas du gabarit. |
| WPO | 8,5 | LCP mobile 1,23 s (home), 0,97 s (matières) ; CLS ≤ 0,026 ; 0 erreur console, 0 requête en échec ; page la plus lourde ~219 Ko. |
| Responsive | 7,0 | aucun débordement à 1440 ni 390 sur 10 pages (`mesures.json`), aucun titre rogné ; étiquette § sous le contenu et puces décalées en 390. |
| Markup/Méta | 7,5 | `noindex, nofollow` et mention « Maquette KYW… » sur toutes les pages mesurées ; pied KYW présent. |

## Mesuré

LCP mobile 1 232 ms (home), CLS mobile 0,026, FPS 59 à 61 (plancher headless), 1 violation axe sérieuse sur le gabarit
(`definition-list`), 0 débordement, `noHoverChange` 1 (lien « Matières » de la page courante, déjà souligné : normal),
`colorOnly` 1 (`home/h-05`, nom d'avocat : passe en bleu souligné, acceptable pour un lien de liste), mouvement au repos
non, audit 0 FAIL / 7 WARN. Non noté : le ressenti du mouvement.

Évolution depuis le jury 1 (8,4 estimé, A_REVISER pour 1 F1) : Design 7,5 → 7,4, Usabilité 7,5 → 7,3, Créativité 7 → 7,0,
Contenu 6,5 → 6,9. Le F1 du jury 1 (texte d'introduction dupliqué sur les pages matière) n'est plus visible sur la page
circulation ; le lien d'évitement manquant est réglé (`k-01`).

## Lecture étalon (cahnwilson, frame 2)

Planche : `/tmp/claude-0/s/467410499116/scratchpad/jury-d06-2/etalon.png` (accueil d-01 / `/honoraires/` / cahnwilson
`desktop-frame-2.png`).

- Typographie : à égalité. Didone italique à fort contraste, corps de texte grotesque fin, petits titres serif : même
  famille de tenue que l'italique grasse de cahnwilson, plus délicate.
- Composition : un cran en dessous. Cahnwilson équilibre son titre par une grande photo N&B à droite ; le hero d06 laisse
  la moitié droite presque vide (une note de marge de trois lignes), et la colonne gauche du sommaire s'arrête au premier
  écran.
- Soin du détail : au-dessus. Lignes de papier ministre, taux entouré, soulignés et notes de marge au stylo, sections §,
  photos agrafées : la marge annotée demandée par `a_egaler` est là et tenue sur toutes les pages.

Verdict étalon : **proche**.

## Lecture métier

- Parcours principal V2 (« exposer sa situation ») : CTA « Ouvrir un dossier » plein bleu dans l'en-tête de chaque page,
  desktop et mobile, plus « → § 6 Fiche d'ouverture » en fin de chaque section : trouvable en 3 s, à 1 clic partout.
  Fiche : particulier/entreprise, matière, partie adverse (conflit d'intérêts), échéance ou audience, protection
  juridique, au cabinet ou en visio, disponibilités, nom, téléphone, situation, avertissement de secret professionnel.
  Le bouton prépare un courriel (pas d'envoi direct), annoncé sous le formulaire.
- Contenus obligatoires : matières (9, avec situations, mémos, avocat référent, coût), avocats (fiches, statut, année,
  matières ; portrait réel ou « Portrait à fournir »), honoraires (taux, forfait, proportionnel, abonnement, frais,
  TVA 21 %, provision, indemnité de procédure, protection juridique), premier rendez-vous (durée, coût, lieu, réponse,
  pièces à apporter, suite), contact (téléphone, courriel, adresse, plan, horaires), mentions (barreau, BCE, RC marquée
  « exemple », lien AVOCATS.BE, vie privée). **Manquent** : aide juridique acceptée ou non et contestation des honoraires
  (Ordre) sur Honoraires ; médiation des litiges d'honoraires sur Mentions ; parking, accès PMR, distance au Palais sur
  Contact (0 occurrence dans le dist).
- Données d'exemple : marquées là où elles s'affichent (pastilles « exemple » sur le premier rendez-vous, la provision,
  les pièces à apporter, la RC, les langues). Le statut « collaborateur » des avocates vient du site du cabinet
  (« AVOCAT COLLABORATEUR ») ; « Collaboratrice depuis 2026 » (Pierard) vient aussi de `donnees.json`.

## Corrections, les plus rentables d'abord

1. **F2 · contenu** · `/matieres/` et intro des pages matière (`cap/1440-matieres_.png`, `1440-matieres_circulation_.png`) :
   les résumés sont des débuts de paragraphe coupés sur « : » (« … devant le Tribunal de Police : », « … compétent pour
   juger : », « … qui est compétent pour : ») ou une phrase hors sujet (Assurances : « Il est très facile de provoquer
   volontairement un incendie… »). Écrire une phrase complète par matière (situation + ce que fait le cabinet).
2. **F2 · contenu** · `/honoraires/`, `/mentions/`, `/contact/` : ajouter les contenus obligatoires absents : aide
   juridique (acceptée ou non) et contestation des honoraires auprès de l'Ordre ; médiation des litiges d'honoraires ;
   parking, accès PMR, distance au Palais de justice (marqués « exemple » s'ils ne sont pas sourcés).
3. **F2 · contenu** · `/avocats/` § 1.1 : le paragraphe « Forte de son expérience, l'association HEGER a développé… »
   s'affiche deux fois (intro puis « Excellence »). Garder une seule occurrence.
4. **F2 · design** · pages matière, liste « Autres mémos du cabinet » (`vp-bullets.png`, 390 et 1440) : la puce tombe sur
   la dernière ligne de chaque item (lien en `inline-block` dans un `li` à puce). Retirer la puce ou passer le lien en
   `inline`, ou aligner la puce en haut.
5. **F2 · creativite** · `/honoraires/` : le hero répète mot pour mot celui de l'accueil (titre, cercle sur le taux). Donner
   à la page sa propre annotation (par exemple le barème proportionnel annoté en marge, une tranche entourée).
6. **F2 · usabilite** · accueil : cibles « § 1 » à « § 7 » de 17 × 22 px, répétées sous chaque section (audit WARN). Les
   agrandir à 24 px au moins ou ne garder que le sommaire du hero et l'indicateur d'en-tête.
7. **F3 · technique** · accueil : violation axe `definition-list` sur `dl.conditions` ; vérifier la structure `dl > div >
   dt + dd` (aucun autre enfant) ou passer en liste simple.
8. **F3 · design** · `home/d-01` : moitié droite du hero presque vide ; remonter une pièce du dossier (photo agrafée du
   cabinet, extrait de convention) dans la marge, comme l'étalon équilibre son titre.
9. **F3 · usabilite** · 390, pages intérieures (`cap/390-avocats_.png`, `390-ouvrir-un-dossier_.png`) : l'étiquette § de la
   première section paraît sous son contenu (vu en pleine page ; à confirmer en cadre de fenêtre). La placer avant le
   titre en mobile.
10. **F3 · contenu** · note de marge « jusqu'à +50 % » coupée entre « +50 » et « % » (accueil, honoraires, matières :
    espace insécable) ; fiche Pierard « Avocat · collaborateur » puis « Collaboratrice » dans le parcours (harmoniser) ;
    soulignement du numéro sur `/contact/` qui s'arrête avant « 13 » ; photo de `/contact/` illisible (gros plan abstrait) ;
    questions doublées dans le registre des mémos (audit WARN × 4).

## Verdict

Estimation jury environ 8,3 ≥ 8, étalon `proche`, 0 F0, 0 F1 : **ACCEPTE**. Les corrections F2 restent utiles avant une
présentation au client (contenu surtout).
