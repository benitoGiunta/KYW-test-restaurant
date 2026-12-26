# REVISION-final3 · entreprise-generale-v3-d01 (verdict JURY-final3 : A_REVISER, note stricte 6,8)

## Arbitrages
- **Photos floues (combles, annexe-01/08, garage-piscine-01…) contre « vignettes perdues dans le vide »** : le plafond
  maison de 300 px par photo floue (largeurPermise) est levé ; chaque photo reste sous sa `largeur_max` d'actifs.json
  (jamais agrandie au-delà de sa source), et elle est éclaircie (`img[data-floue]`, posé par Photo.astro). La consigne
  « photos nettes seulement » du cahier ne peut pas être tenue pour le chantier des combles (4 photos, toutes floues) :
  elles restent sous leur largeur permise et une meilleure définition est demandée au client.
- **Agrandissement** (correction 9) : fait par un dialogue qui montre la photo à sa `largeur_max` (bornée à 92 vw), donc
  une information de plus que la vignette (R4) ; jamais au-delà de la source.
- **Faits de chantier** (correction 12 : commune, durée, demande, résultat) : données `null` au dossier ; la charte de
  véracité interdit de les inventer, même marquées illustratives. Ajoutées à `client/a-demander-au-client.md`. Aucune
  vue finie de la maison en brique (neuf-07 en tête) ni du bâtiment en pierre au dossier.
- **Cadre d'accueil 3:4** (écho du cahier) contre F2 « bande verticale étroite » : la consigne de construction (« cadre à
  droite de la liste ») est tenue ; l'écho 3:4 passe en 5:4 pour que la photo occupe la largeur libérée.
- **Séquence à 768 px** (« images pleine largeur ») : non fait, transformation-01 et -03 ont `largeur_max` 500.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Combles : « une chambre ou un bureau » | **fait** : « une pièce sous la pente s'éclaire par une fenêtre de toit » (sujet de renovation-03) | direction.ts `recits` |
| 3 | F2 | Garage : « sans reprendre le travail de l'autre » | **fait** : récit réécrit sur les travaux et la photo finie (plage, muret) | direction.ts |
| 21 | F1 R8 | Site cru | **fait par la structure et le relief** : galeries sur plan crème (plus de bandes sombres vides), carte crème en relief au contact, planche pleine à l'index, photos floues éclaircies, photo d'accueil élargie | captures pl1.png |
| 8 / 4 | F1 / F3 | Index : carte combles en passe-partout noir | **fait** : planche de 4 vues du chantier (2 paysages, 2 portraits en damier) qui remplit le cadre 3:4, cases ≤ largeur_max (199 px pour les portraits à 200) | index-1440 : `.planche` 411×548 |
| 9 / 5 / 6 | F1 / F3 | Fiches : vignettes sombres dans le vide, « D'autres vues » petites | **fait** : tête à sa largeur permise (combles 600×362 au lieu de 300), puis galerie crème pleine largeur à hauteur égale, cases au format de chaque photo, clic = agrandissement (dialogue) ; planche/paire/vue-suite supprimées | combles-1440 : galerie 600×356, 200×356, 200×356 ; garage-1440 : 4 cases ≤ lmax ; 390 : sw 390 |
| 2 / 10 | F2 | Bâtiment en pierre : bande noire dans le cadre de la séquence | **fait** : `object-fit: cover` sur la séquence étroite (largeur effective 480 ≤ 500 pour les portraits, 1128 ≤ 1300 pour la façade) ; 768 non fait (arbitrage) | pierre-1440, étape 2 : cadre plein |
| 11 | F2 | Accueil : photo en bande étroite, zone de chantiers en liste | **fait** : colonne du numéro sur la 1re rangée, cadre sur 6 colonnes en 5:4 (628×502 à 1440, 628×368 à 1366×768, bas 746 < 768) ; zone sur une ou deux lignes séparées par « · » | accueil-1440 / -1366 : liste 357 px et cadre côte à côte, sw = largeur |
| 13 / 7 | F2 / F3 | Contact plat | **fait** : coordonnées dans une carte crème en relief, photo de l'équipe en tête (garage-piscine-04) | contact-1440 |
| 14 | F2 | Étapes Devis / Chantier et bloc d'appel identiques | **fait** : `etapesService` (Devis et Chantier propres au service, tirés de la méthode et des inclus) ; bloc final titré « <Service> : un appel pour commencer », phrase de zone commune retirée | services/[id].astro |
| 15 | F2 | /services/ : un mot par famille à gauche | **fait** : nom de famille au-dessus, métiers sur deux colonnes pleine largeur (photos ~620 px) | services-1440 |
| 16 | F3 | Numéro doublé (en-tête + géant) | **fait** : `colonne` sur /realisations/, /contact/ (numéro du h1 en `data-colonne-numero`) et 404 : en-tête muet tant que le numéro est visible | contact-1440 / index-1440 : `.entete__appel` hidden |
| 17 | F3 | Précédent / Suivant sans suite visible | **fait** : rangée de l'accueil à 3,3 cartes ≥ 1024 px (la 4e dépasse) | base.css |
| 18 | F3 | « province de… » en minuscule ; légende « Annexes » | **fait** : majuscule en tête (colonne, contact) ; légende « Annexes et garages » (ligne inclus du service ; la commune est inconnue) | accueil-1440 |
| 19 | F3 | Vignettes 64 px à 390 | **fait** : 96 px | base.css |
| 20 | F3 | image-surdimensionnee à 390 | **fait** : largeurs 320 et 640 ajoutées au srcset de Photo.astro, sizes de l'index en 92 vw | contrôle |
| 12 | F2 | Commune, durée, demande, résultat ; vue finie | **non fait** (données null, voir arbitrages) | a-demander-au-client.md |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` : **20 pages, 0 FAIL, 22 WARN** (page-pauvre 12,
cliche-metier 7, phrases-copiees-accueil 2, image-surdimensionnee 1) → `qa/controle-revision.json`.
Captures ciblées : scratchpad `entreprise-generale-v3-rev3/` (accueil 1440 / 1366×768 / 390, index, combles 1440 / 390,
pierre, garage, contact, services). apercu.png recapturé.
