# Revue raw-skills · La Dolce Vita (Wépion) · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 2 F2, 6 F3)

Idée du site : l'enseigne en drapeau bleu nuit devient le système graphique (potences, plaques suspendues, assiettes rondes).

## Scores /10
- Design : 7. Système d'enseigne cohérent ; le titre du héros passe sur l'assiette de 901 à 1536 px de large.
- Usabilité : 8. Index, tuiles, ancres et filtres ouvrent les bonnes familles ; restent des liens d'index inertes sous filtre.
- Créativité : 7,5. Potences, plaques et horaires en plaques propres au lieu.
- Contenu : 8. Descriptions fausses retirées, livraison et allergènes présents ; une note étendue aux scaloppines sans preuve.
- Technique : 8,5. 0 erreur console, 0 requête en échec, 19 liens internes testés sans mort, aucun débordement, CLS 0.

## Vérifications faites
QA-revue2 (build exit 0, dist postérieur à src) et ses 3 planches ; script Playwright sur 5 pages à 1440, 1280, 390 et 360 (`isMobile`, défilement complet, axe complet à 1440 et 390), héros à 11 largeurs, carte à 390, 360 et 1440 (index, tuiles, ancres, filtres), sans JavaScript et mouvement réduit. Textes confrontés à donnees.json, dossier.md et site-actuel. Liens externes non suivis. La « 404 » des captures QA est la réponse brute du serveur : la vraie `404.html` passe (1 h1, noindex, mention, logo).

## Corrections annoncées par REVISION-1

| Point | État | Preuve |
|---|---|---|
| F1-a intertitres en description | réglé | aucune des deux chaînes dans le texte de la carte |
| F1-b suppléments, accompagnement, allergènes | réglé, avec excès | notes présentes ; voir F2-1 |
| F1-c livraison, fidélité | réglé | accueil, carte, infos ; les deux mentions sont dans site-actuel |
| F1-d index vers famille fermée | réglé | 390 et 360 : famille ouverte, titre à 220 px sous l'index (bas 216) ; 3 tuiles et 3 arrivées par ancre idem |
| F1-e filtre sans plat | réglé | Végétarien 14, Épicé 3, Signature 6 plats visibles, compteurs exacts, « Tout » restaure l'état |
| F1-f débordement mobile | réglé | scrollWidth = 390 et 360 sur les 5 pages après défilement |
| F2-a heures de réservation | réglé | accueil et infos |
| F2-b titres | réglé | « Les plats de la maison », « Les notes en ligne » |
| F2-c desserts maison | réglé | « Quatre douceurs maison » et légende des images |
| F2-d collants mobile | réglé | 216 px : 26 % à 844, 29 % à 740 |
| F2-e titre sur l'assiette | **non réglé** | voir F1-1 |

## Findings

### F1 · majeur
1. **F1-1 · « Wépion » passe sur le liseré clair et la pizza.** Seule la virgule de « Vita, » a été dégagée ; la troisième partie du titre (« l'Italie à Wépion ») recouvre toujours l'assiette : 14 px à 901, 49 à 1024, 54 à 1100, 70 à 1280, 72 à 1366, 85 à 1440, 66 à 1536 (aucun à 768, 390, 1920, 2560). À 1440, « on » crème se lit mal sur le liseré blanc et la croûte (capture du héros ; aussi `home/d-01-hero` de la planche QA). `src/pages/index.astro`, corps du h1 `clamp(3.25rem, 7.2vw, 7rem)`. Correction : `clamp(3.25rem, 6.1vw, 7rem)` (à 5,6vw la marge est déjà de 73 à 124 px entre 901 et 1536), ou garder le corps et réduire ou décaler l'assiette ; remesurer chaque mot des deux lignes à 901, 1024, 1280, 1440, 1536.

### F2 · mineur
1. **F2-1 · La note d'accompagnement est attribuée aux Scaloppine sans preuve.** Sur le site client, « Accompagnement au choix (suppl. 3 €) · sauce au choix … 3,5 € » figure une seule fois, à la fin de « La viande et le poisson » (Secondi) ; la section Scaloppine n'a aucune note (capture `site-actuel/pages/carte/desktop-pleine-page.png`). dossier.md ne dit pas à quelles familles elle s'applique. Le site annonce donc des conditions de prix sur 7 plats (`src/data.js`, `notesFamille.scaloppine`). Correction : retirer `scaloppine: accompagnement` (ou le faire confirmer par le client). La demande venait de REVUE-1, F1-b, qui se trompait sur ce point.
2. **F2-2 · Sous filtre, l'index garde des liens vers des familles masquées.** Avec « Épicé », 7 liens sur 10 ne font rien au clic (défilement 0, à 390 comme à 1440) ; avec « Végétarien » 6 familles masquées, « Signature » 5. Correction : dans `filtrer()` (`src/pages/carte/index.astro`), masquer ou griser les liens des familles sans plat, et les rétablir sur « Tout ».

### F3 · finition
1. Deux repères `contentinfo` (axe `landmark-no-duplicate-contentinfo`, modéré, 5 pages) : passer `.pied` en `div`.
2. Liens du pied (téléphone, e-mail, réseaux, pages) hauts de 22 px ; viser 24 px.
3. La photo « Pasta » de la carte montre des pâtes aux coquillages, plat absent des 13 pâtes (reporté de la passe 1).
4. Redites : « familial… accueil de famille » sur la maison, devise annoncée deux fois au lecteur d'écran (reporté).
5. Héros à 768 × 1024 : vide sous le contenu et potence rognée (reporté de la passe 1, non remesuré).
6. Sans JavaScript sur mobile, l'index n'ouvre pas la famille visée et un filtre n'affiche aucun plat (limite notée par REVISION-1). Correction possible : familles `open` dans le HTML, refermées par le script sur mobile.

## Ce qui est bien
- La carte sur téléphone : index, tuiles, ancres et filtres fonctionnent, compteurs justes, collants réduits.
- La page infos : numéro géant, heures d'appel, livraison, horaires en sept plaques, plan avec la Meuse.
- Aucun débordement après défilement à 390 et 360, mouvement réduit sans texte caché.

## Hypothèses
- F1-1 est classé F1 : c'est le titre principal aux largeurs de bureau les plus courantes.
- Les mentions du site actuel (livraison, fidélité, suppléments, allergènes) sont supposées toujours valables.
- Pas d'artefact de suivi publié : l'étape se limite à la revue.
- Les scores sont une appréciation du relecteur.
