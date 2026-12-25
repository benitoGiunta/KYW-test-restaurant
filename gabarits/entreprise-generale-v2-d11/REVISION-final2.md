# REVISION-final2 · entreprise-generale-v2-d11 « Fiche à filets » (24/12/2026)

Verdict traité : `JURY-final2.md` (A_REVISER, note stricte 6,45 ; 7 F0/F1 ; 6 F2 design/usabilité). Ordre : F0, F1, F2, F3 bon marché.
Preuves : build `scripts/build-site.mjs`, script Playwright maison (`launch` de browser.mjs, port 6340) à 1440, 1024, 390 et 360
sur l'accueil, /devis/, /realisations/, /realisations/batiment-en-pierre/, /entreprise/, /services/exterieur/, /zone/ ; grep sur
`dist/gabarits/entreprise-generale-v2-d11/`. Captures et journaux hors dépôt : `<scratchpad>/entreprise-generale-v2-d11-r4/`,
`.logs/entreprise-generale-v2-d11-*.log`.

## Arbitrages avec le cahier
- **Tampons** : le cahier (consignes 18-19) imposait BCE, TVA et ONSS en tampon, BCE au premier écran. La F1 n° 13 du jury
  demande de retirer ces tampons, qui imitent un visa officiel, et de réserver le tampon à l'état des chantiers. La F1 l'emporte.
  Les numéros restent en rubriques (valeurs exactes des données). La F2 n° 4 (texte des tampons de /entreprise/) devient sans
  objet : il n'y a plus de tampon sur cette page. Le tampon sert maintenant : au moment de chaque photo (registre, comparaison),
  et au « Demande reçue » du devis.
- **Photo d'ouverture** (F1 n° 9 : « annexe bois ou pignon fini, en grand ») : l'annexe bois finie (annexe-05) doit rester
  à 320 px au plus sur l'accueil (F1 n° 2), et elle ouvre déjà d04. Le pignon fini (transformation-03) ouvre déjà d07, et sa
  largeur_max est de 500 px. L'annexe bois en construction (annexe-01) est floue, ce qui fait échouer la matrice.
  La façade de la maison à baie cintrée (neuf-03) faisait ouvrir 3 directions sur son chantier, d'où un FAIL de la matrice.
  Choix retenu : `recadrages/annexe-02.webp`, un bâtiment entier en plein jour (annexe en U en brique foncée, gros œuvre terminé), affiché à 720 px.
  `directions.json` est mis à jour (d11 : photo_ouverture, chantier_ouverture = annexe-brique-foncee, que seul d08 ouvrait déjà).
  `matrice-diversite.py` : 0 FAIL, 1 WARN (antérieur).

## F0
| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | Statut calculé « Fermé, ouvre lundi » | fait | `Horaires.astro` : `statut` vaut `false` par défaut. Seule la ligne d'horaires publiée reste. `data-statut` : 0 occurrence sur /, /devis/, /zone/. |

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 2 | annexe-05 et neuf-01 à 320 px au plus | fait | Registre de l'accueil en grille, `vignetteMax=320`, plus aucune ligne pleine largeur. Mesuré : 320x240 à 1440, 390 et 360 ; 304x228 à 1024 (avant : 599x449 et 1144x490). |
| 9 | Photo d'ouverture faible | fait | annexe-02, voir l'arbitrage. Elle n'est pas répétée dans le registre (`exclure`, comparaison par nom de fichier). |
| 10 | H1 faible ; largeurs d'image inégales au registre | fait | Le h1 de l'accueil passe en taille d'affiche (66 px à 1440, 51 px à 1024, 36 px à 390 ; les intertitres restent à 15-30 px). Registre en grille de 1, 2 ou 3 colonnes, avec une seule largeur d'image : 320 px sur l'accueil, et sur /realisations/ 387 px à 1440, 304 px à 1024 et 357 px à 390, identique pour les 9 fiches. |
| 11 | Chantier « FINI » contre pièces « EN COURS » | fait | L'état se dit de la photo, pas du chantier (`MOMENTS` dans metier.ts) : « Photo prise pendant les travaux », « Photo prise aux finitions », « Photo des travaux finis », « Photo avant travaux ». Cela s'applique à la photo de tête et à chaque pièce des fiches. Les tampons du registre sont « Photo prise / en chantier », « Photo / travaux finis », etc. |
| 12 | Notes de source dans la voix de l'agence | fait | Sont retirées : « Source : KBO… » (accueil, rubrique 04), « Capacité enregistrée à la BCE : … » et sa source (services), « Chaque case officielle renvoie à sa source » (chapeau de /entreprise/), « Toutes les rubriques… vérifiables sur », « Vérifiable sur » et la phrase d'explication de la liste. Il reste une seule mention, en pied de /entreprise/ : « Numéros, statut et capacités : KBO Public Search, consulté le 23/12/2026. ». Elle porte un lien réel vers la fiche publique de la BCE, construit depuis le numéro des données. |
| 13 | Tampons officiels | fait | Voir l'arbitrage. Tampons BCE, TVA et ONSS : 0 sur l'accueil et sur /entreprise/. |

## F2
| # | Correction | État | Preuve |
|---|---|---|---|
| 3 | h1 du cahier | fait | « Entreprise générale à Malonne, Eric Depasse sur le chantier chaque jour », composé à partir des données (commune, fondateur, méthode « chaque jour »). Le bouton reste au premier écran : bas à 708 px à 1440x900 et à 520 px à 390x844. |
| 4 | Tampons de /entreprise/ hors du texte des données | sans objet | Les tampons sont retirés (F1 n° 13). |
| 5 | transformation-03 « Fini » (phase en_cours) | fait | `cleEtat` : « rénovée » avec la phase en_cours donne « Finitions ». La comparaison lit Avant travaux, En cours, Finitions (consigne de statut tenue). Cela vaut aussi pour la longère (transformation-08). |
| 6 | Signature partielle sur image fixe | fait | Le registre est compacté (accueil : 4166 px à 1440, contre 7554 avant). Les rubriques 03-06 remontent juste après l'ouverture, avant la comparaison. À 50 % du défilement : 3 tampons à l'écran à 1440 et à 1024, 2 à 390 (tampons de la comparaison et du registre, avec la grille de chantiers numérotés). |
| 14 | Devis : formulaire ordinaire | fait | Le type de travaux devient des cases à cocher réelles : le champ `select` est passé en `cases` à l'appel du Formulaire du socle, que je n'ai pas modifié. Les lignes sont numérotées 01, 02… en violet (compteur CSS). Un tampon « Demande reçue » se pose à l'événement `formulaire:succes` (sans animation en mouvement réduit). |
| 15 | Cases cochées devant des liens et des listes | fait | `Rubrique` ne dessine plus de case. Les listes de faits (services, équipe, compris, secteurs) passent en `ol` numérotées a), b), c). La case reste seulement dans la saisie du devis. Il ne reste aucune `Coche` dans les pages, hors devis. |
| 16 | États : cadrages et hauteurs différents, état dit trois fois | fait | Colonnes égales dès 640 px : 3 photos de 392x294 à 1440 et de 309x232 à 1024 sur la même ligne, la même plage de 768 à 899 px, empilées à 390 en 357x268. L'état est dit une fois, par un tampon posé au-dessus de l'image (plus sur l'image). Le surtitre est retiré, et la légende ne reprend pas l'état. |
| 17 | Services : chantiers renumérotés 01 à 04 | fait | Les cartes des services reprennent le numéro du registre (`indexOf` dans `site.realisations`). |
| 18 | Questions répétées, listes « Ce service comprend » | en partie | « Ce service comprend : … » est retiré des fiches. Les trois questions des services sont gardées : c'est la seule matière réelle, et commune, problème et durée sont `null`, déjà demandés dans `client/a-demander-au-client.md`. Les retirer ferait tomber les pages vers la limite du FAIL page-pauvre. |
| 19 | Paragraphes en machine à écrire grise | fait | `.lignes li p`, `.lignes .detail`, les textes du registre et des cartes passent en Public Sans, couleur carbone. La chasse fixe reste aux titres, numéros et étiquettes. |
| 20 | Devis : pas d'envoi de photos, contact éparpillé | fait | Un champ fichier « Photos ou plans de la maison (facultatif) » en tête du bordereau, `input type=file` relié au formulaire par `form="formulaire"` : le socle reste intact. Le contact est groupé dans un cadre « Nous joindre » (téléphone, e-mail, adresse, horaires), sur 2 colonnes de 900 à 1199 px. scrollWidth = largeur à toutes les tailles. |
| 21 | Zone : 150 mots, aucune carte | non fait | Ni coordonnées ni communes de chantier dans les données (`null`) : un schéma serait inventé. La demande figure déjà dans `a-demander-au-client.md`. |
| 22 | Rôle du fondateur en puces | fait | Une phrase : « Fondateur, bachelier en construction, présent sur chantier. » |

## F3
| # | Correction | État | Preuve |
|---|---|---|---|
| 7 | Photo d'ouverture peu parlante | fait | Voir le n° 9. |
| 8 | Données manquantes ; « Qui suit nos chantiers » répété | non fait | Données `null`, déjà demandées. La rubrique est gardée pour le compte de mots. |
| 23 | Fil d'Ariane, barre oblique orpheline | fait | `.fil li` en flex : la barre reste collée au niveau qui suit. Hauteur de chaque niveau ≤ 24 px à 390 et à 360. |
| 24 | Garage et piscine : résultat avant les travaux | en partie | Chaque pièce dit maintenant le moment de la photo (n° 11). L'ordre (photo la plus aboutie en tête) est inchangé. |
| 25 | Case cochée orpheline (/entreprise/) | fait | Les cases des rubriques sont supprimées (n° 15). |
| 26 | « Une ligne par chantier photographié… » | fait | Le chapeau de /realisations/ dit les types de travaux de l'entreprise, lus dans les données. |

## Contrôle
- Build OK. `controle-gabarit` (`qa/controle-revision.json`, copié dans `controle.json`) : **0 FAIL**, 18 WARN (page-pauvre 16 :
  fiches de 205 à 244 mots après le retrait des listes « comprend », /entreprise/ 231, /zone/ 150 ; cliche-metier 2, inchangé).
  Deux passes intermédiaires ont donné : 4 chevauchement-texte (lignes de tampon « État 1 sur 3 » / « Avant travaux », dont les
  boîtes se recouvraient une fois tournées ; lignes espacées dans `Tampon.astro` et angles ramenés à 3° au plus) et 1
  typo-espace-ponctuation (insécable avant « : » dans la mention de source).
- `apercu.png` refait. Une limite reste sur l'accueil : la vignette de la grange (transformation-03) reprend la dernière photo
  de la comparaison. La fiche n'a pas d'autre photo.
