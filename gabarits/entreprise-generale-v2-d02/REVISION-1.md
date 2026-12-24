# REVISION-1 · entreprise-generale-v2-d02 (après JURY-1, A_REVISER, note stricte 5,75)

Preuves : script `verif.mjs` (Playwright, `launch` du skill) dans le scratchpad du réviseur, journaux
`.logs/entreprise-generale-v2-d02-rev1-verif*.log` ; contrôle final `qa/controle-revision.json`.
Les corrections du socle propagées avant cette passe (Formulaire : champs facultatifs repliés et note photos ;
charger : forme juridique lisible ; metier : légende sans statut contradictoire ; entreprise : « Identité de
l'entreprise ») sont conservées.

## F0 / F1

| # | Statut | Ce qui a été fait | Preuve |
|---|---|---|---|
| C8 (F0) | fait | Plus aucune photo suivante posée au repos : `.gigogne__suivante` fermée (`inset(50%)`) partout, ouverte en entier au survol/focus (registre et services), absente sans mouvement (`html:not(.motion)` et `prefers-reduced-motion`). Accueil (scène) : la suivante est invisible au repos, naît au centre pendant le premier quart de l'ouverture puis grandit ; l'aperçu de l'étape est hors de l'image, dans le bouton « Suivante · étape 3/5 ». Fiche : les photos non actives sont fermées, aucune n'attend en rectangle. | clip-path mesurés : registre et services `inset(50%)` à 1440 et 390, `none` en réduit ; scène 1440 au repos 1 (52 vh) `none / 0% / 50% / 50% / 50%`, au repos 2 (92 vh) `0% / 0% / 50% …` ; fiche : toutes les non-actives `inset(50%)`. |
| C9 (F0) + C1 (F1) | fait | `h1, h2 { overflow-wrap: normal; hyphens: manual }` ; corps des titres de service et de fiche calé sur le mot le plus long (`--mot`, `motLong()` dans `data/chantier.ts`) ; titre de service sorti de la colonne étroite, sur toute la largeur. | débordement h1 = 0 px sur services extérieur, intérieur, rénovation et les fiches à 1440, 1024, 390 et 360 (« Aménagements » 25,8 px à 360, « transformations » 20,6 px à 360). |
| C10 (F1) | fait en partie | La case de la fiche prend la largeur de la photo active (`--case` = sa `largeur_max`) : légende et flèches collées à l'image ; réserve verticale réduite (19rem → 12rem), plafond 66rem. Photo à 1011 × 632 px (70 % de 900) pour les photos de 1200 px. **Non appliqué au-delà de `largeur_max`** : batiment-en-pierre (500 px), combles (600/200 px) et salle de bain (640, plafond intérieur du cahier) restent à leur largeur maximale, la charte interdit d'agrandir une photo au-delà (photos en meilleure résolution demandées au client, point 12). `sizes` calé sur `largeur_max` (C7). | fiche 1440 : maison-brique 1011 px, batiment 500 px, combles 600 px ; écart image → boutons 62 à 84 px (légende seule entre les deux). |
| C11 (F1) + C3 (F2) | fait | `statut()` ne dit « en cours de chantier » que pour les photos du chantier raconté (consigne 13) et jamais quand le sujet dit l'état (« avant travaux », « rénové », « posé ») ; ailleurs la `phase` d'actifs.json marque « en cours » des ouvrages posés : mention retirée. État réel par photo ajouté à `a-demander-au-client.md` (point 17). | statuts affichés sur les 5 fiches vérifiées : aucun ; /services/renovation/ : plus de « en cours » derrière « Avant travaux ». |
| C12 (F1) | fait | « Travaux réalisés sur ce chantier » : seuls les postes dont un mot porteur figure dans le texte ou les sujets des photos (abords : pavage, murets ; salle de bain : carrelage, salle de bain ; plus de Carport, Abords de piscine ni Escalier en béton). Récit « Au départ / Les travaux / Le résultat » sous le chapeau, chaque ligne seulement si les photos la disent (départ si la 1re photo montre l'avant ou le chantier, résultat si la dernière montre l'ouvrage fini). Liste « Ce que montrent les photos » en bas (texte réel des sujets). | postes mesurés par fiche (journal verif) ; récit batiment-en-pierre : 3 lignes. |
| C13 (F1) | fait | Index en pastilles remplacé par une bande de miniatures numérotées (72 × 48, l'active cerclée d'encre, `aria-label` complet) ; une seule légende sous l'image (celle de la photo active) ; balayage au doigt sur la photo (pointer, seuil 40 px). | 390 : bande sur une ligne (48 px) au lieu de 160 à 328 px. |
| C14 (F1) | fait | Arrivée composée autour d'une grande photo (piscine finie, prioritaire) : 5/12 titre, 7/12 photo à partir de 900 px ; pleine largeur en 4/3 sous le titre en dessous. Écart au cahier (consigne 18 : vignette de 320 px), voulu par le jury. | photo d'ouverture : 724 × 493 à 1440, 721 × 541 à 768, 357 × 268 à 390 ; `apercu.png` recopiée. |
| C15 (F1) | fait | /entreprise/ : fondateur, présentation et équipe d'abord, à côté d'une grande photo de chantier de l'entreprise avec un ouvrier (première photo du dossier dont le sujet cite des ouvriers, sans visage) ; engagements numérotés hors des boîtes ; identité légale en petit tableau sur aplat béton en bas. Aucun portrait : aucune photo avec visage dans le dossier (point 16 déjà demandé). | capture pleine page 1440 (scratchpad). |

## F2

| # | Statut | Ce qui a été fait / pourquoi |
|---|---|---|
| C2 | fait | Voir C8. |
| C4 | fait (socle) | Note photos réécrite par la correction du socle : adresse e-mail de l'entreprise en lien, plus de « en réponse à notre premier e-mail ». |
| C16 | fait en partie | Titre pleine largeur, photos du service d'abord (déjà), légendes sans statut contradictoire. Le texte propre à chaque métier (matériaux, ordre des travaux, permis) n'existe pas dans le dossier : rien inventé, pages laissées courtes (consigne 7). |
| C17 | fait | La phrase de l'accueil liste les champs obligatoires réels du formulaire (nom compris) ; les champs facultatifs sont repliés sous « Ajouter des précisions (facultatif) » (socle). |
| C18 | fait | Registre : trois mises en page tournantes (grande photo pleine largeur, photo à gauche, photo à droite), photos agrandies (jusqu'à 1200 px), filtre par type de travaux (boutons `aria-pressed`, comptes réels), légende = sujet de la 1re photo. |
| C19 | fait en partie | /zone/ : communes en grille d'aplats numérotés sur fond sable, actions dessous, FAQ et services dans leurs propres sections (plus d'espace). Pas de chantiers par commune : aucune réalisation n'a de lieu (consigne 4) ; demandé au client (point 18). |
| C20 | fait | Course 245 → 200 vh (20 + 4 × 40 + 20) ; photo de tablette plus grande (ouverture 721 px à 768). Course mesurée 2700 px à 1440 × 900 (100 vh + 200 vh). |

## F3

| # | Statut | |
|---|---|---|
| C5 | fait en partie | Vide de 768 supprimé (photo pleine largeur). h1 : 4 lignes à 390, 5 à 360, inchangé (3 lignes exigeraient ~18 px). |
| C6 | fait (socle) | « Identité de l'entreprise », « Entreprise en personne physique (Eric Depasse) ». |
| C7 | fait | `sizes` des fiches = `min(1056, largeur_max)` px. |
| C21 | fait | Nom en 15 px, interlettrage 0 sous 560 px. |
| C22 | fait | Boutons désactivés grisés (opacité 0,4), sans pointillés ; libellés courts « Précédente / Suivante » (nom accessible complet). |
| C23 | fait | Devis : bloc contact collant à droite à partir de 900 px. |

## Contrôle

Build OK ; `controle-gabarit` (21 pages, `qa/controle-revision.json`) : **0 FAIL**, 29 WARN (page-pauvre 17,
cliche-metier 8, phrases-copiees-accueil 2, epinglage-trop-long 1 = 200 vh avec une photo tous les 40 vh,
formulaire-envoi-rempli 1 sur /devis/ : un champ reste invalide après le remplissage type, apparu avec le repli des
champs facultatifs du socle, à vérifier par la revue suivante). Premier essai : 4 FAIL page-pauvre (fiches de 83 à
97 mots après retrait des pastilles) ; corrigés par le résumé réel des services liés et la liste « Ce que montrent
les photos » (aucun texte inventé).
