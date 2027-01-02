# Revue raw-skills · La Dolce Vita (Wépion) · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 8 F3)

Idée du site : l'enseigne en drapeau bleu nuit devient le système graphique (potences, plaques suspendues, assiettes rondes).

## Scores /10
- Design : 8. Le titre du héros ne touche plus l'assiette de 761 à 2560 px de large.
- Usabilité : 8,5. Sous chaque filtre, 0 lien d'index inerte à 1440, 390 et 360 ; restent les tuiles (F3-7).
- Créativité : 7,5. Potences, plaques et horaires en plaques propres au lieu.
- Contenu : 8,5. La note d'accompagnement ne figure plus que sur les Secondi.
- Technique : 9. 0 erreur, 0 image cassée, 0 débordement sur 5 pages à 1440, 390 et 360, CLS 0, 5 liens internes testés sans mort.

## Vérifications faites
QA-revue3 (build exit 0) et les planches accueil et carte ; script Playwright : héros à 19 tailles (6 regardées), 3 filtres et « Tout » à 3 largeurs avec clic sur chaque lien d'index visible, 5 pages à 3 largeurs (mouvement réduit, défilement complet, axe à 1440 et 390), focus clavier des filtres. Liens externes non suivis. Textes : seule la note retirée a changé d'après REVISION-2 ; faits non reconfrontés en entier (fait en passe 2).

## Corrections annoncées par REVISION-2

| Point | État | Preuve |
|---|---|---|
| F1-1 titre sur l'assiette | réglé | distance mot / anneau au minimum : 87 px à 901×900, 17 à 901×600, 42 à 1024×768, 46 à 1100, 32 à 1280×720, 37 à 1366, 56 à 1440×900, 53 à 1536, 125 à 768, 71 à 390 ; h1 88,6 px à 1440 (règle R4 tenue) |
| F2-1 note des Scaloppine | réglé | notes sur pizze, le-preferite, secondi seulement |
| F2-2 index sous filtre | réglé | liens visibles : Végétarien 4, Épicé 3, Signature 5, Tout 10 ; 0 inerte ; compteurs 14 / 3 / 6 / 86 exacts ; « Tout » restaure |

## Findings

### F3 · finition (aucun ne bloque la publication)
1. Deux repères `contentinfo` (axe `landmark-no-duplicate-contentinfo`, modéré, 5 pages) : passer `.pied` en `div` (`src/components/Pied.astro:9`).
2. Liens du pied « Accueil, La carte, La maison, Infos » hauts de 22 px à 390 ; viser 24 px.
3. La photo « Pasta » de la carte montre des pâtes aux coquillages, plat absent des 13 pâtes (reporté, non remesuré).
4. Redites : « familial… accueil de famille » sur la maison, devise annoncée deux fois au lecteur d'écran (reporté, non remesuré).
5. Héros à 768 × 1024 : grand vide sous le contenu (capture du héros ; reporté).
6. Sans JavaScript sur mobile, l'index n'ouvre pas la famille visée et un filtre ne montre pas les plats des familles fermées (reporté, non remesuré de façon fiable). Correction possible : familles `open` dans le HTML, refermées par le script sur mobile.
7. Sous filtre, des tuiles du haut de la carte visent une famille masquée et ne font rien : « Scaloppine » sous Végétarien, « Antipasti » et « Scaloppine » sous Épicé (clic sur Antipasti : famille de hauteur 0). Correction : dans `filtrer()`, appliquer aux `.selection__lien` le même traitement qu'à l'index, ou revenir à « Tout » au clic.
8. Accueil à 390 et 360 : le h1 passe sur trois lignes, « Wépion » seul (planche QA `home/m-01-hero`). Correction : insécable entre « à » et « Wépion » et corps réduit sous 400 px.

## Ce qui est bien
- La carte sur téléphone : index, filtres et compteurs justes, focus clavier visible sur les filtres (contour 3 px).
- Le héros : titre lisible et grand, assiette entière à toutes les largeurs mesurées.
- Aucun débordement ni erreur sur les 5 pages ; mention, logo et noindex partout.

## Hypothèses
- La « 404 » des captures QA (2 nœuds de contraste à 4,36:1) est la réponse du serveur à une adresse inconnue, pas `404.html` du site, qui ne montre que F3-1 à axe.
- Les mentions du site actuel (livraison, fidélité, suppléments, allergènes) sont supposées toujours valables.
- Pas d'artefact de suivi publié : l'étape se limite à la revue.
- Les scores sont une appréciation du relecteur.
