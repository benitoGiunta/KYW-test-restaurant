# ETAT d13 « Une question à la fois » (phase 3 build faite, 24/12/2026)

## Fait
- `DESIGN.md`, copie du socle, polices `src/styles/fonts/` (DM Serif Display 400, Manrope variable), palette nuit.
- 21 pages (accueil, réalisations + 9 fiches, 6 services, devis, entreprise, zone, 404). Build OK.
- `controle-gabarit` : 0 FAIL, 19 WARN (`controle.json`) : 16 page-pauvre (fiches et services peu documentés, voulu),
  3 cliche-metier (« devis gratuit », « 25 ans d'expérience » : faits du dossier).
- Parcours vérifié à 1440 et 390 : 6 questions, récapitulatif, erreurs en français, succès, aucune erreur console.

## Où sont les choses
- `src/components/Demande.astro` : pas à pas au-dessus de `Formulaire.astro` (validation et succès du socle) ; segments,
  encart, localStorage `eg2-d13-demande`, repli `mailto:`. Prop `reponse` (ouvre à la question 2), `plein`.
- `src/data/demande.ts` : questions, choix, photo d'encart par type, capacité BCE par service, textes de la page devis.
- `src/styles/d13.css`, `tokens.css` ; `Base.astro` : fond sombre, `appeler` en en-tête ; `action={null}` sur accueil et devis.

## Fait en phase 2 (signature et mouvement, détail dans DESIGN.md › Mouvement)
- `Demande.astro` : `ecrireQuestion`, `glisser`, `choregraphie(avant)`, `enVue()` (ramène la question en vue après
  une réponse), entrée de l'encart dans `encart()` ; tout passe par `anime()` = `html.motion`.
- CSS : segments `::after` en scaleX, lettres `.ecriture .lettre`, survol des blocs, encart au-dessus à 390, chapô
  masqué au récapitulatif, récapitulatif en grille (bureau), questions 2 à 6 centrées dans la hauteur.
- `src/components/Cascade.astro` (inclus par `Base.astro` en M1) + `data-motion="cascade"` sur 4 sections de l'accueil.
- Images fixes vérifiées à 1440 et 390, mouvement et reduced motion : repos (Q1, 7 blocs, 1 segment), 50 % (Q3,
  3 segments, encart), 100 % (récapitulatif, 6 segments, bouton dans l'écran à 1440×900 ; à 390 il se défile, voulu).
  Aucune erreur de console. Planche avec l'étalon loamhouse : compteur passé en ambre.

## Fait en phase 2b (pages intérieures, cahier › pages_interieures)
- Réalisations : filtre en HTML d'abord (radios masqués dans 7 blocs 4 + 3, une règle `:has(#type-x:checked)` par
  service posée par `<style is:inline set:html>` dans le slot ; script = compte annoncé seulement) ; chaque bloc porte
  son nombre de réalisations ; cartes et filtre sous un même `[data-filtrable]`. Vérifié : « Intérieurs » → 2 cartes.
- Service : rangée « Quels travaux ? » des six services en petits blocs (`nav.rang`, service courant en ambre,
  `aria-current`) au-dessus du duo résumé / compris / capacité BCE | photo ; demande ouverte à la question 2.
- Fiche : type en pastille ambre, texte en chapô, nombre de photos ; section « Les travaux concernés » (blocs `.lies` :
  nom lié, résumé, inclus de chaque service lié) avant la demande pré-remplie.
- Devis : prop `etapes` de `Demande` = nom de chaque question sous les six segments (≥ 640 px ; passé en clair, courant
  en ambre, synchronisé dans `montrer()`).
- Zone : note sous les 4 blocs (la commune exacte se donne à la question 2). 404, entreprise : inchangés (conformes).
- Hauteur du premier bloc (1440 / 390) : accueil 828 / 767 ; réalisations (section) ≠ ; fiche 708 / 822 ; service
  736-827 / 970-1176 ; devis 828 / 603 (même hauteur que l'accueil à 1440 : les deux demandes pleine page remplissent
  l'écran, exigé par le cahier ; tête, étapes nommées et absence de chapô les distinguent) ; entreprise 353 / 338 ;
  zone 625 / 530 ; 404 674 / 502.
- Mots visibles (controle) : fiches 156-220, services 178-238, zone 145 ; réalisations, devis, entreprise, 404 au-dessus
  du seuil ou hors règle. Cibles du cahier sans seuil : rien n'a été gonflé.
- `controle-gabarit` : 0 FAIL, 19 WARN (16 page-pauvre, 3 cliche-metier) ; `controle.json` à jour. Aucune erreur console.

## Fait en phase 3 (QA, build)
- capture-gabarit (`qa/captures/`), controle-gabarit : 0 FAIL, 19 WARN (`qa/controle-build.json`).
- Marges du filtre des réalisations et des cartes corrigées (`d13.css`) ; les captures de `qa/captures` datent d'avant.
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Fait en révision 1 (jury p1, voir REVISION-1.md)
- Demande : photo de la question 1 (accueil, devis) qui suit survol et choix, ligne « Travaux : …, modifier », bande photo
  160 px sous la question à 390, en-tête réduit dès Q2, segments ramenés en vue au doigt, « Copier la demande » au succès,
  prop `photo` (rappel de la fiche ou du service). Fiches : grande photo, galerie en mosaïque, `<dialog>` d'agrandissement,
  avant / pendant / après (`etapesDe`), couvertures choisies (`COUVERTURES` dans metier.ts). Puces défilantes < 768.
- controle-gabarit : 0 FAIL, 17 WARN (`qa/controle-revision.json`).

## Fait en révision 2 (jury p2, voir REVISION-2.md)
- Horaires sans week-end ; accueil/devis au repos en une colonne (photo d'appoint 240 px ≥ 1280, aucune dessous) ; plafond
  des photos à leur largeur utile (`data-lmax` dans Photo.astro + `.cadre:has()` dans d13.css) ; filtres et sélecteur en grille
  2 colonnes < 768 ; fiches sans « Ce que montrent les photos » ; cartes titre + résumé ; succès « Dernière étape : envoyez
  l'e-mail » ; réalisations filtrées selon la réponse en mémoire ; garanties BCE reformulées, numéros repliés.
- controle-gabarit : 0 FAIL, 25 WARN (`qa/controle-revision.json`).

## Fait en révision finale (revue de collection, voir REVISION-collection.md)
- Question 1 : photo du type en tête de chaque bloc (template `data-vignettes` posé dans les blocs du socle) ; timbre de
  240 px supprimé. Budget et échéance en tuiles du socle (clic = question suivante). Succès du socle, plus de mailto.
- Encart q2 à q6 : série d'un chantier réel par type (`SERIE_PAR_SERVICE`), une vue par étape ; fiches et services passent
  une série (`photo` accepte un tableau). « Photos : N, chacune légendée » retiré. Glissement latéral ≤ 12 px, `main` clip.

## Fait en révision finale 2 (jury final, voir REVISION-final2.md)
- Accueil : h1 « Votre projet, une question à la fois » (Malonne dans l'accroche) ; « Des ouvrages terminés » (`VITRINE`) ;
  « Avant, après » de la grange (`AVANT_APRES`) ; fin = grande photo + téléphone (`PHOTO_FIN`). Vignettes q1 en 3:2 (16:9 < 640).
- `legende()` : légende courte sans scène d'inachevé, suffixe « en cours » seulement si aucun état n'est dit.
- Fiches : paire Avant / Après en tête quand la tête est l'après ; petites photos (≤ 300 px) en rangée de vignettes 200 px.
- Entreprise en deux colonnes avec photo d'équipe ; zone en liste ; récapitulatif en une colonne ; corps 17-18 px.
- controle-gabarit : 0 FAIL, 19 WARN (`qa/controle-revision.json`).

## Fait en révision finale 3 (jury final 3, voir REVISION-final3.md)
- Vitrine sans neuf-01 (sanitaire-04 fini) ; « État actuel » sur la grange ; encart à 360 px ; question 1 en 4 + 3 dès 640 px,
  photos à hauteur bornée par l'écran, « Autre » étroit, h1 sur une ligne, accroche « Entreprise générale à Malonne » agrandie.
- Fiches : tête la plus aboutie (neuf-01, renovation-01), colonnes à la largeur utile de la photo, paire avant/état actuel pleine mesure.
- En-tête 390/360 sans césure ; récapitulatif « modifier » en colonne ; jauge 16 px ; « Quels travaux ? » réservé au formulaire.
- controle-gabarit : 0 FAIL, 19 WARN (`qa/controle-revision.json`).

## Reste
- Révision finale 3 non faits : récits (null), portrait (null), carte de zone (rayon null), photos répétées q1, confirmation longue, avant/après de l'accueil (largeur_max 500).
- Révision finale 2 non faits : récits des fiches et déroulé des services (null), même photo q2/q3, ordre des boutons, en-tête 390.
- Révision 2 non faits : portrait et citation (null), carte de zone (communes absentes), en-tête 390, WARN image-surdimensionnee.
- Non faits (voir REVISION-1.md) : portrait, faits des fiches (null, demandés au client), BCE répété, formulaire du socle,
  bloc final de l'accueil, grille commune h1 / question du devis.

## Pièges
- Les chemins de photos passent par ALIAS (recadrages) : comparer par nom de fichier (`endsWith`), pas par chemin.
- Puces défilantes contenant un radio en `position: absolute` : poser `position: relative` sur la puce, sinon débordement du document.
- La légende de la question 1 est flottée (sinon le navigateur la pose hors de la mise en page du fieldset).
- Le socle écoute `submit` sur le formulaire ; `Demande` écoute sur le conteneur (passe après) pour rouvrir l'étape fautive.
- Page sans Demande pleine : `.demande--plein` n'est posé que sur accueil et devis.
- Mouvement : la question en cours est découpée en `span.lettre` le temps de l'écriture (≤ 1 s) puis rendue en texte ;
  un appel à `montrer()` pendant l'écriture la termine (`finirEcriture`). Ne pas styler `legend` par `:first-child`.
- `Demande` : `segments` (barres) et `nomsEtapes` (libellés) sont deux listes distinctes ; ne pas les fusionner dans
  un même `querySelectorAll` (les index se décalent).
- Un texte avec « ? » dans un composant (rang des services) doit passer par `fr()` (FAIL typo-espace-ponctuation).
- `[data-motion='cascade']` : le masquage M1 du socle est neutralisé par `:not(.est-visible)` (spécificité 0,3,1).
