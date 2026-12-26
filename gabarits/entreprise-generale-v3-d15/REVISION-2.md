# Révision 2 · entreprise-generale-v3-d15 (verdict JURY-2 : A_REVISER, note stricte 6,2)

## Arbitrages
- **Photo d'ouverture (F2 bandes + F2 « prise finie et nette » + F3 consigne garage-piscine-07 + R10)** : ordre R10,
  puis consigne du cahier, puis F2/F3. Aucune photo du dossier ne dépasse `largeur_max` 1 600 px : une seule photo en
  pleine largeur serait agrandie au-delà de sa consigne dès 1 536 px. L'ouverture devient deux moitiés pleine largeur
  du même chantier : garage-piscine-07 (mur en blocs, photo du cahier, « ce qui ne se voit plus ») et garage-piscine-08
  (piscine finie, nette). Deux segments (gros œuvre neuf, aménagement extérieur) : R10 tenu ; chaque moitié reste sous
  sa largeur_max jusqu'à 2 560 px. Les gravats de garage-piscine-07 sont le sujet même de la consigne : gardés, mais
  plus seuls à l'écran.
- **Répétition du héros sur la première carte** : garage-et-piscine (couverture garage-piscine-08) sort des six de
  l'accueil, remplacé par abords-pierre-bleue (aménagement extérieur) ; les six couvrent toujours cinq types.
- **Déroulé des pages service (F3) contre R5** : R5 pose l'appel sur l'étape Échange quand un déroulé est montré. Le
  déroulé répété sur les six pages est retiré (il reste sur l'accueil avec son appel) ; un seul appel final.
- **« Besoin / contrainte » de la fiche annexe bois (F2)** : `contrainte` est null au dossier et aucun besoin n'est
  écrit ; le bloc dit seulement ce qui a été fait et le résultat (texte et sujets des photos). Rien d'inventé.
- **Sous 1024 px (F1)** : la mise en page mobile s'applique sous 900 px ; de 900 à 1023 px la liste collante reste
  (synchronisation mesurée à 1024 en p1/p2, sans liste en double). R1 : les six noms restent lus au premier écran dans
  le sous-titre du héros et dans le menu.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 9 | F1 | Mobile : liste + mêmes titres + ~15 photos | fait | sous 900 px, liste masquée ; un bloc par service sur aplat terre : nom lié (→), résumé, « Voir le service → », une photo 16:10 ; section services 2 459 px à 390 ; `panneau-390.png` |
| 10 | F1 | 1440 : section services > moitié, doublons | fait | deux photos carrées par service (au lieu de 2-3, dont des pleines), intertitres de droite masqués ≥ 900 px, « Demander un devis » retiré du panneau ; section 3 557 → 2 959 px sur 6 789 (44 %) ; `panneau-1440.png` |
| 23 | F1 | R8 site cru | fait | pages service en quatre plans alternés (fouille, crème, fouille, terre) ; « Les travaux compris » en fiche claire avec ombre courte ; ombre des cartes sur crème, liseré sur brun ; `_services_renovation_1440.png` |
| 1, 11 | F2 | Bandes latérales du héros | fait | images 0→719 et 722→1440 à 1440, 0→767 / 770→1536 à 1536, 0→682 / 685→1366 ; boutons visibles (bas 861/900, 824/864, 730/768) |
| 12 | F2 | Pages service : tiers vide, aplat, portrait étroit | fait | colonne gauche : fil, rubrique, h1, résumé ; droite : deux photos côte à côte (403 px chacune à 1440, sous leur largeur_max) avec le sujet en légende ; puis plan crème (compris à gauche, projets + conseils en deux colonnes) |
| 13 | F2 | Carte seule dans une rangée vide | fait | une réalisation seule = carte large horizontale (photo 7 col., nom 5 col.) ≥ 640 px (theme.css) |
| 14 | F2 | Annexe bois : pas de photo, conseils généraux | fait | séquence « Avant les finitions » annexe-01 → annexe-08 → annexe-05 ; « Les détails qui comptent » réécrit (fait + résultat, données seules) ; besoin et contrainte non écrits (null) |
| 15 | F2 | Héros gravats, molle | fait en partie | voir Arbitrages : moitié droite finie et nette |
| 16 | F2 | Formulaire = brouillon mailto | fait | après « Envoyer », bouton « Copier le message » (destinataire, objet, résumé) dans Prefill.astro, formulaire du socle intact ; envoi réel impossible sans service (aucun au dossier) |
| 17 | F2 | Vides entre étapes de séquence | fait | étapes 55 → 36 svh (324 px à 900), cadre 70 → 60 svh |
| 18 | F2 | Séquence absente ailleurs | fait | ajoutée à annexe-bois-terrasse et maison-brique-baie-cintree (neuf-04 → neuf-05 → neuf-01) ; combles : photos de 200-600 px, sombres, pas de séquence |
| 24 | F2 | R2 hiérarchie | fait par 9, 10, 12, 21 | — |
| 2 | F3 | Consigne garage-piscine-07 | fait | moitié gauche du héros |
| 3 | F3 | Héros répété sur la 1re carte | fait | voir Arbitrages |
| 4 | F3 | Clavier : liens des lignes du bas sautés | fait | le suivi au défilement ne reprend pas la main quand le focus est dans la liste ; 16 Tab à 700 ms : « Voir le service » atteint pour les six lignes |
| 5 | F3 | 768 : photos plus étroites que leurs voisines | fait | une seule photo par service sous 900 px (toutes ≥ 700 px utiles) ; pages service : deux photos de même largeur |
| 6 | F3 | Combles : photos sombres et floues | fait en partie | couverture renovation-03 (finie, nette) au lieu de renovation-01 ; le dossier n'a pas d'autre vue plus grande |
| 7 | F3 | Phrases hors données | fait | retirées : « Les pièces voisines sont protégées… », « Nous regardons les murs… », « Chacun sait ce qui arrive… », « nous revenons vers vous pour en parler » |
| 8 | F3 | /services/interieur/ 248 mots | fait | 271 mots (texte des réalisations liées, données, et sujet des photos en légende) ; services 259-271 |
| 19 | F3 | Registre mobile : filtres coupés, intro longue | fait | filtres sur plusieurs lignes (flex-wrap), intro en un paragraphe |
| 20 | F3 | Cartes de services sans signe de lien | fait | flèche après le nom (/services/), nom lié avec flèche sur l'accueil mobile |
| 21 | F3 | Déroulé répété + second appel | fait | voir Arbitrages |
| 22 | F3 | Menu mobile sans services ; nom sur deux lignes | fait en partie | six services dans le menu (6 liens mesurés à 390) ; nom de l'entreprise laissé sur deux lignes (en-tête Appeler / Devis / Menu à 390) |

## Vérifications
- Débordement : scrollWidth = largeur sur l'accueil (1440, 1536, 1366, 390), services, fiches.
- Captures : `<scratchpad>/entreprise-generale-v3-d15-r2/` (accueil 4 tailles, panneau 1440/390, services, fiches, menu). `apercu.png` recopié (héros changé).
- Contrôle final : voir ci-dessous.
- Contrôle final (rebuild `scripts/build-site.mjs`, élagage, `qa/controle-revision.json`) : **0 FAIL, 3 WARN page-pauvre** :
  /realisations/ 122 mots (seuil 150, intro réduite à un paragraphe à la demande du jury), /services/renovation/ 245 et
  /services/toiture-facade/ 248 (seuil 250, après retrait des phrases hors données). Le point 8 est donc tenu pour
  intérieur (271) mais deux autres pages service passent juste sous le seuil d'alerte : à compenser par une donnée
  réelle à la prochaine passe (plafond de réponses atteint), jamais en remettant les phrases retirées.
