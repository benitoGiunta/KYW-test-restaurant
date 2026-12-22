# Jury passe 3 : entreprise-generale-d02-questions-franches

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, le critique
aveugle n'a pas pu être lancé en sous-agent ; notation faite sur les seules preuves (captures et mesures), sans lire le
code source, `DESIGN.md` ni les jurys précédents. 6 pages vues le 22/12/2026, seuil 8.

Preuves : `.shots-entreprise-generale-d02-questions-franches-jury3/` (QA-jury3 : accueil, questions, 404 racine) et
captures complémentaires `.shots-d02-jury3-extra/` (réalisations, services, devis, 404 du gabarit ; bureau 1440 et
téléphone 390, vues de fenêtre successives ; planches `p-*.png`). Serveur `serve.mjs dist --port 4503`, arrêté.

**L'idée, lue sur l'écran :** une entreprise générale qui se présente par les questions franches qu'on se pose avant de
signer ; une colonne fixe à gauche pose la question (« Combien coûte le devis ? », « Combien vont coûter les travaux ? »,
« Combien de temps dure un chantier ? »), la réponse défile à droite, et le fond change de lumière (gris bleuté, ivoire,
vert, nuit) jusqu'à « On en parle ? ». L'idée correspond au pitch de la direction.

**Note pondérée du critique : 7,45** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7,0)
**Estimation jury : environ 8,6** (critique + 1,1)
**Bande (estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | home/d-01 à d-07 : système typo net (serif display léger 86 px, fin de question en italique, grotesque 14-18 px pour le texte), aplats de couleur pleins, filets fins, numérotation ; d-07 « On en parle ? » sur nuit est une affiche. h-01 (soulignement tiré) et h-04 (bouton qui se remplit) : survols dessinés ; g404own-d : 404 du gabarit composée (« Bonne question. Cette page n'existe pas. »). Retenu sous 8 : realisations-d-00..08, le même titre épinglé « Vous avez déjà fait ça ? » et la même liste pendant 10 écrans, photos toutes désaturées en grille 1 + 2 identique, aucun changement de lumière sur cette page ; home/d-01 la colonne droite (intro, liste de six questions, deux CTA) dispute la question au lieu de la laisser seule. |
| Usabilité (30 %) | 7,5 | report.json : LCP mobile 1216 ms (accueil) et 1064 ms (questions), CLS 0, pas de chargeur, FPS mobile 51 à 61 ; « Devis » en bouton plein en haut à droite sur toutes les pages (m-01..m-06 compris), barre de question collante au téléphone (home m-02, m-04) ; lien d'évitement en premier, focus visible (k-02, k-04), `reduced.hiddenText` 0, `noHoverChange` vide sur l'accueil et les questions. Retenu sous 8 : FPS mobile 51 sur l'accueil, en-tête mobile avec la navigation au-dessus de la marque (m-01, inhabituel), formulaire devis-d-00/01 en champs libres pour budget et échéance, sans délai de réponse. |
| Créativité (20 %) | 7,5 | Le refrain de questions porte tout le site : « Que faites-vous, exactement ? » (services), « Qui vient sur le chantier ? », « Vous avez déjà fait ça ? » (réalisations), « Et votre question à vous ? » (devis), « Bonne question » (404) ; d-01→d-07 : lumière de journée de chantier. Retenu sous 8 : le motif « seule la fin change » ne vit que sur l'accueil ; la colonne épinglée en écran partagé est un schéma connu ; la lumière ne bouge plus sur les pages intérieures. |
| Contenu (10 %) | 7,0 | Données réelles et précises (rue du Broctia 48, BCE 0886.342.250, capacités enregistrées depuis 2010, Eric Depasse bachelier en construction, deux ouvriers et un apprenti, zones) ; marquage honnête (« Réponse d'exemple, à valider par l'entreprise », « Étape illustrative, à confirmer », « Titre et description à confirmer »). Retenu : fiches de réalisation sans commune, année, surface, durée ni budget ; audit : « Ce qui dépend de la visite » 7×, « Un projet du même genre ? » 7×. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | 6 pages : un `<h1>`, `<main>`, `lang="fr"`, titre et description uniques, canonical ; 404 propre au gabarit ; audit 0 FAIL. |
| Animations/Transitions | 7 | ClientRouter (transitions de page), survols dessinés (h-01 soulignement, h-04 remplissage) ; `idleMotion` false ; le ressenti du mouvement n'est pas jugeable sur images. |
| Accessibilité | 8 | 0 violation grave sur les pages du gabarit ; lien d'évitement, focus visible, mouvement réduit calme. (La violation de contraste du QA porte sur la 404 racine `dist/404.html`, pas sur le gabarit.) |
| WPO | 7 | LCP mobile ≤ 1,3 s, CLS ≤ 0,004, JS ~220 Ko bruts ; `/realisations/` ~2,9 Mo (2,8 Mo d'images), à la limite des 3 Mo. |
| Responsive | 8 | Aucun débordement, aucune cible trop petite sur les pages du gabarit ; téléphone recomposé (question en barre collante, formulaire pleine largeur). |
| Markup/Meta | 8 | OG image sur chaque page, favicon, viewport, alt descriptifs (30 images, 24 srcset). F3 : description de `/realisations/` « Photos de chantiers de Entreprise Depasse » (élision). |

## Lecture étalon (dwell.au, `captures/dwell/molette-2.png`)

Planche `.shots-d02-jury3-extra/p-etalon.png` (home d-01, home d-07, molette-2, 404 du gabarit, paires h-01 et h-04).
Verdict : **`proche`**. Le cadre « On en parle ? » (d-07) égale la tension de l'étalon : une phrase très grande seule
sur un aplat nuit. Le héros d-01 pose bien la question en serif léger de 86 px dans sa colonne 5/12 sur aplat uni, mais
à droite l'intro, la liste numérotée des six questions et deux boutons la concurrencent, et sous la question le
téléphone, un bouton et le sommaire « 1 Devis … 7 Ensuite » s'ajoutent : la phrase n'est pas seule comme chez dwell.
Soin du détail au niveau de l'étalon (filets, numérotation, italique de fin de phrase, survols).

## Lecture métier

- **Parcours principal V2 (devis)** : bouton plein « Devis » en haut à droite sur chaque page, bureau et téléphone,
  plus « Demander un devis » dans chaque réponse et le pied de page : trouvable en moins de 3 s, à 1 clic partout. ✓
- **V5** : « Réalisations » dans la navigation de chaque page, « Un projet du même genre ? Demander un devis » sous
  chaque fiche. ✓
- **Contenus obligatoires** : services (6 familles avec le détail inclus) ✓ ; réalisations (7 fiches, photos réelles) ✓
  mais sans commune, année, surface, durée, budget ni filtre type/commune ; méthode (étapes 1 à 5, marquées
  illustratives) ✓ sans durées typiques ; demande de devis en 3 étapes avec pièces jointes et téléphone ✓ mais
  **aucun délai de réponse annoncé** ; zone d'intervention ✓ ; garanties et conformité (BCE, TVA, accès à la
  profession) ✓.
- **Données d'exemple marquées là où elles s'affichent** : oui (réponses, étapes, titres de fiches, mention du
  formulaire sans serveur, mention KYW en pied). Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 · design** — `realisations-d-00..08` : dix écrans identiques (même titre épinglé, même grille 1 + 2 de photos
   grises, même fond). Faire vivre l'idée ici : la question de gauche change avec la fiche visible (« Vous avez déjà
   fait une annexe ? », « … une salle de bain sous toiture ? ») et la lumière suit les fiches ; varier le cadrage des
   grilles (une photo pleine largeur, un avant/après).
2. **F2 · design** — `home/d-01` : alléger la colonne droite du héros (garder une phrase et un seul CTA, renvoyer la
   liste des six questions plus bas ou dans le sommaire) pour que la question reste seule, comme l'étalon.
3. **F2 · contenu** — fiches de réalisation : ajouter commune, année, type, surface ou durée (marqués « à confirmer »
   si non prouvés) et un filtre par type ; c'est la forme obligatoire de la fiche métier.
4. **F2 · usabilite** — `/devis/` : annoncer le délai de réponse (marqué illustratif) et la visite technique ; budget
   et échéance en choix (fourchettes, trimestres) plutôt qu'en champs libres.
5. **F3 · creativite** — porter le refrain « seule la fin change » et le glissement de lumière sur les pages
   intérieures (services, questions), aujourd'hui figées sur un fond.
6. **F3 · contenu** — répétitions relevées par l'audit (« Ce qui dépend de la visite » 7×, « Un projet du même genre ? »
   7×) : varier les intitulés ; méthode : ajouter les durées typiques par étape.
7. **F3 · usabilite** — `m-01` : la ligne de navigation passe au-dessus de la marque ; mettre la marque et « Devis »
   en premier.
8. **F3 · technique** — `/realisations/` à 2,9 Mo : servir des tailles d'image plus petites au téléphone ; corriger
   la description « de Entreprise Depasse » → « d'Entreprise Depasse ».

## Mesuré

LCP mobile 1216 / 1064 ms, CLS 0, pas de chargeur, FPS mobile 51 à 61 (GPU logiciel), 0 violation grave d'axe
sur les pages du gabarit, aucun débordement, `noHoverChange` vide (accueil, questions), mouvement réduit : 0 texte
caché ; audit 0 FAIL, 8 WARN (répétitions ; robots/sitemap absents à la racine du serveur de test, présents dans le
`dist/` du gabarit). Non noté : le ressenti du mouvement.

## Verdict

**A_REVISER** — note pondérée 7,45 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1.
