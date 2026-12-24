# JURY 1 : gabarits/avocats-d10 (direction d10 « Panneaux empilés »)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, donc pas de critique
neuf ; notation faite sur les seules captures et mesures, sans lire le code, DESIGN.md ni les rapports du constructeur.
10 pages notées le 23/12/2026 : home, /matieres/ (captures de l'agent captures, `.shots-avocats-d10-jury1/`), plus
/matieres/construction/, /memos/, /memos/famille/, /avocats/, /honoraires/, /rendez-vous/, /contact/ capturées ici
(`.shots-avocats-d10-jury1b/<page>/`, serveur port 4519, arrêté), et la 404 du crawler.

**L'idée, telle que lue sur les captures :** les neuf matières du cabinet sont une pile de dossiers arrondis qui
s'empilent au défilement sur fond de tourbe, chacun avec une situation de client en citation et une scène au trait
céladon (fissure, sanglier, collision), le rendez-vous toujours à portée.

**Note stricte : 7,05** (0,4 x 7,0 Design + 0,3 x 7,0 Usabilité + 0,2 x 7,0 Créativité + 0,1 x 7,5 Contenu)
**Estimation jury : environ 8,2** (stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 7,0 | home/d-01-hero : panneau céladon à grand rayon, tranches de la pile visibles sous la carte, grotesque nette, accent ocre réservé aux CTA, une vraie affiche. d-02 à d-07 : alternance céladon / tourbe, scènes au trait cohérentes (sanglier ocre, tribunal, collision). Retenu sous 8 : la colonne gauche du héros est serrée (titre ~70 px, liens mémos ~13 px, vide avant les CTA) ; pages intérieures toutes sur le même gabarit carte + sections ; la même façade sert /matieres/, /avocats/, /contact/ et la même table /memos/, /honoraires/, /memos/famille/ ; portraits de tailles incohérentes (avocats/d-02, d-03 : grand rectangle, petit rond, initiales « PC ») ; selects et date natifs (rendez-vous/d-03, « mm/dd/yyyy ») ; marqueurs ▶ natifs des `details` (matieres-construction/d-05). |
| Usabilité (30 %) | 7,0 | Nav claire sur toutes les pages, « Rendez-vous / Appeler » permanents (d-01 de chaque page), barre d'action basse sur mobile (home/m-01 à m-06) ; LCP mobile throttlé 0,94 à 1,27 s, CLS 0 partout ; lien d'évitement (home/k-01), focus visible (k-02, k-03). Retenu : `desktop.scrollFps.fps` 34 sur la home (la pile), 60 ailleurs ; survols minimaux (h-01 soulignement, h-04 filet, h-05 remplissage du CTA), logo et téléphone dans `noHoverChange` sur toutes les pages. |
| Créativité (20 %) | 7,0 | Une idée propre au sujet, bien tenue sur l'accueil : la pile des neuf matières avec une scène dessinée par matière (d-02 sanglier dans le champ, d-05 collision). Transition de page où la carte remonte et le trait se dessine (home/d-90-a/b/c). Hors accueil, la pile se réduit à une carte d'en-tête et le trait se répète d'une page à l'autre. |
| Contenu (10 %) | 7,5 | Textes réels du cabinet : situations en citation, 111 mémos par matière, barème proportionnel et frais (honoraires/d-02, d-03), parcours des avocats avec année de barreau (avocats/d-02), FAQ par matière ; étapes et documents marqués « Exemple, à confirmer par le cabinet ». Retenu : majuscules du texte source (« Victime d'un Accident… Réparation des Dommages », home/m-02 ; « Droit de la Construction », matieres-construction/d-04), sous-titre « 20 mémos. » maigre (memos-famille/d-01), phrases répétées et méta courtes (audit). |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | un h1 par page (`desktop.h1`), 0 FAIL ; méta-descriptions de 36 à 47 car. sur 3 pages, titres de 73 et 74 car., pas de robots.txt ni sitemap (noindex voulu). |
| Animations/Transitions | 6,5 | transition continue carte + tracé (d-90) ; pile animée ; survols sobres mais logo et téléphone sans retour ; scrollFps desktop 34 sur la home ; `idleMotion` false. |
| Accessibilité | 7,5 | 0 violation sérieuse sur les 9 pages réelles, lien d'évitement, focus visible, `reduced.hiddenText` 0, `moving` false ; 404 : note du pied à 4,36:1 (#6b787d sur #fbfaf8). |
| WPO | 8,5 | LCP mobile throttlé ≤ 1,27 s, CLS 0, pas de loader, page la plus lourde ~153 Ko ; seul écart : 34 fps desktop sur la pile. |
| Responsive | 8 | `overflowX` false partout, pile recomposée au téléphone (scène au-dessus du titre, home/m-01), barre d'action basse ; une petite cible sur la 404 (128 x 20). |
| Markup/Méta | 7 | 0 FAIL dans la zone (audit) ; OG non détaillé dans le résumé QA, pas de point au-delà. |

## Lecture étalon : `proche`

Planche : `.shots-avocats-d10-jury1b/etalon.png` (gauche : home/d-01-hero et d-02 ; droite : avvr desktop-haut et
frame-4). Composition : d10 tient et dépasse avvr sur la tenue des panneaux (pile visible, rayons réguliers, scène
encadrée) ; trait d'illustration aussi fin et plus narratif. Typographie : avvr pose un titre plus grand dans plus d'air,
d10 tasse titre, citation, avocats, deux liens et deux CTA dans la même colonne, en petits corps. Détail : le mot-symbole
« Heger Association » en texte simple face au logo dessiné d'avvr, contrôles de formulaire natifs. Pas d'emprunt du vert,
du rouge, du mot italique ni de la bande photo (a_egaler respecté, sauf l'italique serif au survol des listes, voir F3).

## Lecture métier

- **Parcours principal (V1, rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton
  « Rendez-vous » de l'en-tête sur les 10 pages, barre basse mobile, CTA « Rendez-vous pour cette matière » sur chaque
  panneau). Formulaire qualifiant présent (particulier ou entreprise, matière, urgence, date d'audience, partie adverse
  pour le conflit d'intérêts, protection juridique), avertissement « pas de pièces confidentielles ».
- **Contenus obligatoires** : matières (9, situations, avocats référents, FAQ) oui ; avocats (statut, année de barreau,
  parcours, matières) oui, langues absentes ; honoraires (barème, taux horaire 125 € HTVA, frais, TVA 21 %, forfait,
  abonnement, protection juridique) oui ; premier rendez-vous : étapes et documents oui (marqués exemple), mais ni durée,
  ni cabinet ou visio, ni délai de réponse, ni secret professionnel ; coût : « se demande à la prise de rendez-vous »
  (honnête) ; contact et accès oui ; mentions déontologiques (BCE, Ordre, AVOCATS.BE) oui.
- **Données d'exemple marquées** là où elles s'affichent : oui (« Exemple, à confirmer par le cabinet » sur les étapes et
  les documents, formulaire « de démonstration sans serveur », mention KYW du pied). Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 design** : une scène par rubrique ; la façade sert trois pages (/matieres/, /avocats/, /contact/) et la table
   trois autres (/memos/, /honoraires/, /memos/famille/). Dessiner au même trait une scène propre à avocats (l'équipe à
   la table), honoraires (convention signée), contact (la route de Louvain-la-Neuve), mémos (fardes).
2. **F2 usabilite** : home `desktop.scrollFps.fps` 34 sur la pile (60 sur les autres pages). N'animer que `transform`
   et `opacity` des panneaux, pas d'ombre ni de filtre animés, viser 60 fps.
3. **F2 design** : colonne gauche du héros (home/d-01-hero, d-02) : titre à ~5,5vw, liens mémos à 15 px au moins,
   CTA remontés sous les liens (le vide de ~100 px avant eux disparaît) ; même règle sur chaque panneau.
4. **F2 design** : /avocats/ (d-02, d-03) : un seul cadre de portrait pour tous (même taille, même forme), le rond
   d'initiales « PC » au même gabarit.
5. **F2 design** : contrôles natifs : selects et champ date de rendez-vous/d-03 (« mm/dd/yyyy » en anglais) et marqueurs
   ▶ des `details` (matieres-construction/d-05, « Parcours » des avocats) à habiller dans le système (chevron céladon,
   filet, date en français).
6. **F2 contenu** : rendez-vous : annoncer durée, au cabinet ou en visio, délai de réponse et secret professionnel, depuis
   les données du cabinet ou marqués « Exemple, à confirmer par le cabinet » comme les étapes.
7. **F3 creativite** : sur une page matière, laisser dépasser sous la carte les tranches des matières voisines
   (précédente, suivante) pour que la pile reste le moyen de passer d'une matière à l'autre.
8. **F3 design** : scènes vues vides en cours de tracé (home/d-02 panneau 03, d-04 panneau 05, d-90-b) : lancer le tracé
   dès que le panneau entre à mi-écran pour ne jamais montrer un grand cadre noir vide.
9. **F3 usabilite** : logo et téléphone dans `noHoverChange` sur toutes les pages, liens mémos en soulignement seul
   (`colorOnly` h-01) : leur donner le geste du site (flèche qui glisse, ligne qui monte).
10. **F3 design** : survol des listes de matières en italique serif (gabarits-item/d-03, memos/d-03) : étranger à la
    grotesque et au a_egaler (« sans mot italique ») ; garder la grotesque, marquer par décalage ou flèche.
11. **F3 contenu** : normaliser les majuscules du texte source (« Victime d'un Accident », « Droit de la Construction »),
    étoffer « 20 mémos. » (une phrase sur la matière).
12. **F3 technique** : audit : tirets cadratins sur 6 pages, méta-descriptions courtes (3), titres > 70 car. (2), phrases
    répétées (3) ; 404 : note du pied à 4,36:1 (foncer #6b787d), lien « la page d'accueil » 20 px de haut.

## Mesuré

LCP mobile throttlé 0,94 à 1,27 s, CLS 0 sur 10 pages, pas de loader ; scrollFps mobile 48 (home) et 60 (autres),
desktop 34 (home) et 60 (autres) ; 0 violation axe sérieuse hors 404 (1, contraste) ; aucun débordement ;
`noHoverChange` : logo et téléphone partout ; `colorOnly` : liens mémos, nav ; `idleMotion` false ; audit 0 FAIL,
48 WARN. Non noté : le ressenti du mouvement de la pile.

## Verdict : ACCEPTE

Estimation jury environ 8,2 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 (1 à 6) restent à traiter en finition.
