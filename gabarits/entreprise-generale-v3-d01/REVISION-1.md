# Révision 1 · entreprise-generale-v3-d01 (jury p1, A_REVISER, note stricte 6.75)

## Arbitrages
- **#18 « Demander un devis » dans l'étape 1 du déroulé** : non retiré. R5 (v3, opposable) exige le CTA sur l'étape de
  premier échange (`Deroule.astro`). Pour tenir R2 (1 CTA primaire par écran) et répondre à la répétition, c'est le bouton
  du héros de service, doublon du bouton d'en-tête sur le même écran, qui est retiré.
- **#14 « De l'appel au chantier » en vraie séquence** : le déroulé reste le composant du socle (`Deroule.astro`, R5) ; le
  relief vient d'une seconde photo dans « Ce que nous faisons » et du héros élargi.
- **#24 bloc en trois étapes répété** : c'est la méthode du client (donnees.json), ligne commune permise ; seule la
  question répétée est retirée.
- **#27 rattacher le bâtiment en pierre à la toiture** : son type est « rénovation » dans les données ; non changé
  (aucun filtre toiture inventé). La page toiture montre ce chantier sous « Chantiers où l'on voit ce travail ».
- **#21 éclaircir les photos** : pas de version redressée ; on change de photos (vues d'ensemble nettes, combles flous
  sortis de la rangée).

## Corrections
| # | Niv. | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F0 | fait (avant révision) | « Et le permis ? » et son engagement absents : la question devient « Faut-il un permis ? » (renvoi au service urbanisme, matière d'exemples.json). | grep dist : 0 « Et le permis » |
| 2, 10, 11 | F1/F0 | fait | Légendes du cadre = ligne « inclus » que la photo montre (`legendesCadre`) : neuf-01 « Maçonnerie… », annexe « Annexes », mur porteur « Ouverture de baies », façade « Isolation », salle de bain « Salle de bain, douche italienne… », marches « Pavage et dallage ». | grep index.html : 0 des 3 légendes fausses ; ap-_-1440.jpg |
| 3 | F1 | fait | Fiches : légende réduite à l'état (« Ouvrage fini » / « En cours de chantier ») ; textes de la séquence écrits à partir des récits, plus de description d'image. | ap-_realisations_*-1440.jpg |
| 4 | F1 | fait (avant révision) + révision | Aucune information TVA ; la question restante « Que noter avant de rénover ? » ne figure plus que sur la page et les fiches rénovation. | grep dist : 0 « TVA peut » |
| 5 | F2 | fait | « Chantiers de ce type » filtré par le service du chantier (`serviceDe`), sinon chantiers dont ≥ 50 % des photos relèvent du service, titre « Chantiers où l'on voit ce travail ». | rénovation : pierre ; toiture : pierre ; extérieurs : abords, terrasses ; intérieur : combles, salle de bain ; neuf : garage-piscine, maison ; extensions : 2 annexes |
| 6, 17 | F2 | fait (avant révision) | Paragraphe de comptage absent ; code mort `bilan` retiré. | /realisations/ 390 : filtres sous la phrase |
| 7 | F3 | fait | Zone de chantiers remontée sous le bouton ; « D'autres vues » en `auto-fit` (plus de carte orpheline) ; fiche pierre avec photo en tête. | r-_-1366.jpg, ap-annexe |
| 8 | F3 | fait | Annexe en brique foncée en `Sequence` (structure, portique et baie courbe, brique). | ap-_realisations_annexe-brique-foncee_-1440.jpg |
| 9, 16 | F2/F3 | fait (avant révision) | Boutons masqués (`hidden`) quand la piste ne défile pas. | services : aucun bouton sous 2 cartes |
| 12 | F1 | fait | Tête de fiche = couverture finie même sur les fiches à séquence (pierre : pignon vitré ; maison : angle à baie cintrée neuf-07). | ap-…batiment-en-pierre, m-…maison-…-390.jpg |
| 13 | F2 | fait | Héros de service : `.cadre-large` (5:4, ~45 % au-dessus de 900 px, pleine colonne en dessous, 640 px max). | ap-_services_renovation_-1440.jpg, t-_services_interieur_-768.jpg |
| 14 | F2 | partiel | Seconde photo de chantier dans « Ce que nous faisons » (`photosCorps`) ; déroulé : voir arbitrages. | idem |
| 15 | F2 | fait | Accueil ouvert sur la construction neuve (première ligne, neuf-01) ; rangée commencée par le bâtiment en pierre. | ap-_-1440.jpg |
| 18 | F2 | non fait | Voir arbitrages (R5). Bouton du héros retiré à la place. | — |
| 19 | F2 | fait | Équipe : photo de deux ouvriers sur les fondations (visages non reconnaissables) sous le titre. | ap-_-1440.jpg |
| 20 | F2 | fait | Séquence : étapes à 42 svh (55 avant), cadre 1,4fr / 1fr. Hauteur fiche pierre 4566 → 4407 px. | mesures shot.mjs |
| 21 | F2 | fait | Rangée : pierre, terrasses (pergola), annexe brique, salle de bain (baignoire, sanitaire-05), garage-piscine, maison à baie cintrée ; douche sombre et combles flous retirés ; cadre intérieur = salle de bain claire (direct-2592). | ap-_-1440.jpg |
| 22 | F3 | fait | Champs : bordure #B8B0A5, fond #1A1816. | ap-_-1440.jpg (formulaire) |
| 23 | F3 | fait (avant révision) | Aucun compteur « n/N » ni « Étape 1 sur 3 ». | captures |
| 24 | F3 | fait | Questions sans doublon de la question rénovation (toiture, intérieur → « Que joindre à la demande ? »). | direction.ts |
| 25 | F3 | fait | Repos sur la 1re ligne ; noms non actifs à 72 % du texte au lieu du gris secondaire. | r-_-1366.jpg |
| 26 | F3 | fait | Voir #7. | r-_-1366.jpg |
| 27 | F3 | partiel | Filtres dans l'ordre des services ; pas de filtre toiture (aucun chantier de ce type). | m-_realisations_-390.jpg |
| 28 | F1 R8 | partiel | Relief ajouté : héros de service photographique, photo dans le corps, photo d'équipe, séquence sur 3 fiches, aucune fiche sans photo en tête. | planches |
| 29 | F2 R2 | fait | Bouton du héros de service retiré (1 CTA primaire par écran) ; légendes de fiches réduites à l'état. | — |
| 30 | F2 R10 | fait | Héros = construction neuve ; rangée : rénovation, extérieurs, extensions, intérieur, neuf. | ap-_-1440.jpg |

Note : une partie des corrections (#1, #4, #6/17, #9/16, #23) était déjà dans les sources à l'ouverture de la révision
(fichiers datés 02:23, après les captures du jury) ; vérifiées dans dist/ avant d'être comptées.

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` : **20 pages, 0 FAIL, 21 WARN**
(qa/controle-revision.json). WARN : page-pauvre 12 (fiches 202-229 mots, services 203-230, /realisations/ 131 : retrait
des légendes descriptives, de la question répétée et du paragraphe de comptage demandés par le jury), cliche-metier 7
(« devis gratuit », donnée), phrases-copiees-accueil 2 (/contact/, /services/construction-neuve/ : légende du cadre =
ligne « inclus »). Aucun débordement (scrollWidth = largeur à 1440, 1366, 768, 390).

## Reste (pour la passe suivante)
- page-pauvre : compenser par des données réelles (inclus du service lié sur les fiches, travaux des chantiers liés sur
  les pages service), jamais en remettant les légendes.
- apercu.png non recopié (haut de l'accueil changé : photo du cadre) : à refaire par l'agent captures.
