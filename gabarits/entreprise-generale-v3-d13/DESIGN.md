# d13 « Une question à la fois » (entreprise générale v3)

## Concept Card
- Idée : la demande de devis est l'accueil ; une question, sept réponses en blocs pleins, puis les services en dessous.
- Métaphore : le premier rendez-vous. Émotion : être guidé. Verbe de mouvement : avancer. Ton C3, direct et calme.
- Signature (majeure, un seul endroit) : le questionnaire du premier écran. Échos : blocs pleins (filtres, inclus,
  déroulé), ambre (progression, boutons), photos 3:2, une question en intertitre des pages intérieures.

## Système
- Couleurs : nuit #12141A, nuit claire #1E2230 (blocs, plan services), ambre #E6BC4E, crème #ECE7DD (texte, plan clair),
  discret #A9ADB6 (sur nuit) / #474A55 (sur crème).
- Typo : DM Serif Display 400 (titres), Manrope variable 400-600 (texte), `src/styles/fonts/`.
- Grille : 12 colonnes, réponses en 4 + 3 (≥ 900), 2 (≥ 640), 1 ; services en 3 colonnes de catégories.
- Radius 0, aucun filet entre blocs (gouttière 8 px). Plans : nuit, nuit claire, crème, nuit, nuit claire.
- Mouvement M1 : voir « Mouvement » ci-dessous.

## Mouvement (phase 2, M1, aucun moteur) · verbe « avancer »
- Question suivante : View Transition de 300 ms (`aller()` de `Demande.astro`) ; seules la scène de la question et la
  ligne d'appel sont capturées (`html.d13-vt { view-transition-name: none }`). L'ancienne part en 120 ms, la suivante
  arrive de 100 à 300 ms : jamais deux questions lisibles ensemble ; le groupe coupe l'ancienne (`overflow: clip`).
  Vers le haut en bureau, de côté sous 640 px (chorégraphie tactile), sens inversé au retour. Repli WAAPI sans l'API.
- Réponse touchée : passe à l'ambre et se tasse (scale 0,97, 220 ms) avant la transition. Arrivée : les sept réponses
  montent en cascade (45 ms) ; le h1 (LCP) ne bouge pas. Segments : remplissage ambre en `scaleX` (420 ms).
- Rappel « Travaux : … » (questions 2 à 5, aussi après `?travaux=`) : bouton qui ramène à « Quels travaux ? ».
- Écran bas (1366×768, 1280×720) : après chaque réponse, la page descend juste assez pour que le bouton de la question
  (ou l'envoi au récapitulatif) soit dans la vue, sans faire passer la question sous l'en-tête. Récapitulatif en bureau :
  lignes sur deux colonnes, coordonnées sur une rangée (envoi à 838 / 752 / 704 px pour 900 / 768 / 720).
- États : réponse survolée = nuit plus claire + marge ambre de 4 px + flèche qui avance (pointeurs fins ≥ 900) ;
  active = 0,98 ; « Autre chose » = cadre ambre ; ligne du récapitulatif = marge ambre à gauche ; services = photo à
  1,04 + nom souligné d'ambre ; réalisations = photo qui monte de 4 px ; liens = soulignement qui s'écarte ; bouton
  principal = ambre plus clair (pas de transparence).
- Sous la demande : `data-motion="cascade"` (`mouvement/Cascade.astro`, IntersectionObserver sans le filet de 2,5 s).
- Au repos : rien ne bouge (décision : la demande attend, ambiance calme). Mouvement réduit : pas de `html.motion`,
  questions changées sans transition, rien de masqué.
- 390 : téléphone de la ligne d'appel masqué (« Appeler » est dans l'en-tête), h1 à 30-34 px : « Voir les services »
  dans l'écran (bas à 760 px sur 844).

## Wireframes
```
Accueil                                 Service                          Fiche
[en-tête : nom · liens · téléphone]     [fil · nom | photo 3:2]          [fil · nom · service | photo]
[━━ ── ── ── ── ──  progression]        [question · bouton]              [Les travaux : blocs]
      [h1 sur 8 colonnes]               [Pour quels travaux : blocs]     [progression (Sequence) ou grille]
        [Quels travaux ?]               [déroulé, appel sur Échange]     [même service : inclus]
  [■][■][■][■] / [■][■][□ autre]        [réalisations liées]             [3 réalisations] [question · devis]
  [téléphone · Voir les services]       [question · devis pré-rempli]
[Construire | Rénover | Aménager]       Services : titre + question, liste par catégories, déroulé, « autre chose »
[rangée de 6 réalisations, crème]       Réalisations : question + blocs-filtres, grille 3, appel, postes par service
[déroulé 3 blocs] [questions]           Contact : demande pleine page, coordonnées + horaires ; 404 : blocs services
```

## Test de généricité
Les réponses sont les six services du client, les questions sont les champs de son formulaire, les chantiers sont les siens.

## Consignes du cahier
| Consigne | Tenue |
| --- | --- |
| h1 exact, sept réponses, aucun « Commencer » | `index.astro`, `data/d13.ts` (CHOIX) |
| Questions de devis.champs, surface et budget facultatifs | ETAPES : travaux, commune, surface + budget, échéance, message, récapitulatif + coordonnées |
| Aucune promesse de délai ni de visite ; retour possible, réponses gardées | brouillon d'e-mail du socle ; champs jamais vidés |
| Aucun « Demander un devis » au premier écran | `action={null}` (accueil, contact) |
| « Autre chose » secondaire ; h1 et réponses à 1366×768 | `.champ__option--autre` ; bas du bloc à 708 px |
| Photos nettes, chacune une fois | PHOTOS_SERVICE (ni neuf-05, ni sanitaire-06, ni annexe-01) |

## R1 à R11
| Règle | Où |
| --- | --- |
| R1 | `Services.astro` (variante : photo 3:2) au 2e écran, `categories.ts`, « Services » en navigation, `/services/` |
| R2 | premier écran : 0 image, h1 + question, réponses et lien secondaire |
| R3 | questionnaire seul en majeur (accueil, contact) ; ailleurs échos |
| R4 | une réponse fait avancer la demande ; question et réponses dans la même vue |
| R5 | `Sequence.astro` (fiches à stades), `Deroule.astro` avec appel sur Échange |
| R6 | `services/[id]`, `realisations/[slug]` |
| R7 | `RangeeRealisations` (6), registre filtré |
| R8 | alternance `plan-bloc` / `plan-creme` / `plan-nuit` |
| R9 | `a[href^=tel]` insécable (socle) |
| R10 | ACCUEIL : neuf, extension, rénovation, aménagements |
| R11 | titres d'étapes courts, aucune légende descriptive |
