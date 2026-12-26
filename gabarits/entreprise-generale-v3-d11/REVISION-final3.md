# Révision finale 3 · entreprise-generale-v3-d11 (verdict : `JURY-final3.md`, A_REVISER, note stricte 6,4)

## Arbitrages
- **Héros (F1 contenu + F2 design R10) contre cahier (annexe-07) et révision finale 2 (piscine + marches)** : R10 et le F1
  passent d'abord. Le héros revient au **chantier du cahier** (`annexe-brique-foncee`), sur sa vue la plus avancée
  (`annexe-03`, volume d'angle en brique foncée), et garde la piscine finie (`garage-piscine-08`, construction neuve) en seconde
  vue. Un bâtiment au premier écran, deux segments (extension, neuf), plus aucun dallage seul. La maison à baie cintrée
  proposée par le critique ouvre déjà d04 et d10 (règle des deux accueils par chantier). La grille d'accueil remplace
  l'annexe en brique (désormais au héros) par les abords en pierre bleue : aucun chantier répété. `directions.json`
  (`photo_ouverture`, imagerie, alerte) mis à jour, `matrice-diversite.py` : 0 FAIL, 0 WARN.
- **Formulaire (F1 usabilité et F2 technique)** : non fait. `Formulaire.astro` est un composant du socle (charte : pas de
  version maison) et un envoi réel demande un service d'envoi absent du dossier : décision de la session mère.
- **Avant/après manipulable (F2 créativité)** : non fait sous cette forme. Le cahier interdit l'avant/après sans série
  vérifiée et la grange n'a aucune photo `fini` du même point de vue. Ce qui est gardé : la paire côte à côte « Avant travaux |
  Pendant les travaux ». La hiérarchie des cadres est faite (voir la ligne 17).
- **Données null (F2 contenu, commune, durée, contrainte ; F3 longueurs)** : rien d'inventé, données déjà dans
  `client/a-demander-au-client.md`.
- **Registre en tableau et BCE dans la case nuit (F3)** : arbitrages du jury 1, gardés.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | FAQ « mur porteur » rattachée au bâtiment en pierre | **fait** : la réponse cite l'ouverture déjà faite par l'entreprise (poutres sur étais, `transformation-04`, chantier ouverture-mur-porteur) et l'« ouverture de baies » de ses travaux ; plus aucun lien avec la grange | `grep "étapes du bâtiment" dist` : 0 |
| 2, 9 | F0/F1 | H1 « Transformatio / n » à 1024, 4 lignes à 900 | **fait** : `h1 { overflow-wrap: normal; hyphens: manual }` sur tout le site ; h1 de la fiche calé sur sa colonne (`container-type`, `min(--t-xxl, 9.6cqi)`) | script sur les 19 routes à 390/900/1024/1199/1440 : 0 mot coupé, 0 h1 qui déborde, aucun texte plus grand que le h1, scrollWidth = largeur ; captures 1024 et 900 lues (3 lignes) |
| 10 | F1 | Bande marine sous l'image des cartes horizontales | **fait** : en carte horizontale, la photo remplit la hauteur de la carte (cover, image en `inset: 0`) | 1024/1100/1440 sur 5 pages : bas de la photo = bas de la carte − 1 px (ex. toiture 1440 : carte 1600-1879, photo 1601-1878) ; capture lue |
| 11, 4, 24 | F1/F2 | Héros 100 % extérieur, R10 | **fait** (arbitrage) | héros mesuré : `annexe-03`, `garage-piscine-08` ; capture 1366×768 lue ; `apercu.png` recopié |
| 3 | F1 | Envoi réel du formulaire | non fait (socle, arbitrage) | — |
| 12, 5 | F2/F3 | « Rénover 1 » | **fait** : une carte relève aussi du verbe de son type déclaré dans donnees.json (abords et terrasses sont déclarés « renovation ») ; libellé « Aménager et Rénover » sur la carte | filtres à 1366 : Tous 9, Construire 4, Rénover 3, Aménager 4 ; rangée pleine (capture lue) |
| 13 | F2 | Aucun chantier de toiture sur la page toiture | **fait en partie** : la photo de tête porte sa légende (longère : toiture neuve en tuiles noires, fenêtres de toit) et « Sur nos chantiers » range d'abord les chantiers qui montrent le plus le service (la grange isolée en tête). La longère n'a pas de fiche dans le dossier : pas de carte inventée | capture 1440 lue |
| 14 | F2 | Photos sombres, vues non finies | **fait en partie** : relevé d'exposition étendu à la galerie et à la vue seule, `renovation-03` et `annexe-04` ajoutées (luminance 76 et 111). Aucune photo `fini` nette des combles ni de la grange : ouverture inchangée | luminance PIL ; build |
| 15 | F2 | Suite par étapes du garage longue, photo coupée | **fait** : étapes à 30 svh au lieu de 38, cadre collant centré dans la place sous l'en-tête | 1366×768 : cadre 226-632 (marges 150/136) ; 1440×900 : 292-698 |
| 16 | F2 | Envoi direct | non fait (socle) | — |
| 17 | F2 | Double cadre ombré partout | **fait** : double filet et ombre réservés au panneau de tête de chaque page et aux cartes ; les panneaux des sections suivantes passent à un filet simple sans ombre | captures lues |
| 18 | F2 | Fiches maigres ; « Les étapes » presque identiques | **fait en partie** : étape « Chantier » propre à chaque service, avec les postes de ses « Comprend » ; commune, durée, contrainte : données null | grep |
| 19 | F2 | /services/ : pavés gris, titres sur 3 lignes à 768 | **fait** : trois prestations en phrase, à l'encre ; colonne photo à 9rem de 768 à 1099 px | 768 : noms sur 2,1,2,2,2,2 lignes |
| 8 | F3 | Phrases d'étape extrapolées (« valide chaque couche », « niveaux contrôlés ») | **fait** : seul le fait du dossier reste (« contrôlé et validé étape après étape », Eric Depasse présent chaque jour) ; la FAQ toiture perd « sans échafaudage à remonter » | grep dist : 0 |
| 20 | F3 | Titre actif surligné | **fait** : filet de l'étape et couleur seuls (titres inactifs à 70 %) | CSS |
| 22 | F3 | « Touchez » ; blanc dans « Appeler le   0479 » | **fait** : « Choisissez » ; `gap: 0` sur le bouton du menu | 390 : 4 px entre « le » et le numéro |
| 21 | F3 | /contact/ à 1440 | non fait (F3, ne coûte pas une ligne) | — |
| 6, 7 | F3 | Tableau du registre, BCE | non fait (arbitrages du jury 1) | — |
| 23 | F1 | R8 site cru | **fait en partie** par la structure : hiérarchie des cadres (17), cartes pleines (10), héros sur un bâtiment (11) ; plans alternés gardés | captures |

## Mots visibles
/services/ : 134 mots après les trois prestations, donc une phrase du dossier ajoutée (présence quotidienne d'Eric Depasse,
zone). Fiches réalisation et service : page-pauvre en WARN, faute de données.

## Contrôle final
`controle-gabarit` sur le build final (`node scripts/build-site.mjs`, `elaguer-dist.sh`) : **0 FAIL, 15 WARN**
(`qa/controle-revision.json` ; page-pauvre 14 faute de données, phrases-copiees-accueil 1 du socle). Le WARN
image-surdimensionnee apparu après la carte pleine hauteur (renovation-01, ×2,1) est levé par le `sizes` borné.
`/services/` repasse au-dessus de 150 mots.
