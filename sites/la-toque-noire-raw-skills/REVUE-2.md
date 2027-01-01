# Revue raw-skills · La Toque Noire Ristorante · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 8 F3)

Lecture en une ligne de l'idée du site : la toque du logo et le liséré tricolore portent une carte imprimée noir et crème, filtrable en « posant la toque » sur un ingrédient.

Preuves : QA-revue2.md et ses planches (accueil, carte), postérieures au build ; un script ciblé (5 pages à 320, 390, 768, 900, 1024, 1100 et 1440 px, axe à 320 et 1440, liens, filtre à 390 et 1440) ; textes de dist/ ; diff des sources. Le build (QA, exit 0) et dist/ contiennent bien la révision ; dist/ et src/ ne sont pas encore commités.

## Vérification de REVISION-1

| id | état | preuve |
|---|---|---|
| R1 | confirmé | 0 « eatbu », 0 « Réserver en ligne » dans les 5 pages ; seule la commande à emporter reste « en ligne » (page Takeaway, conforme au dossier) |
| R2 | confirmé | aucun débordement sur les 5 pages aux 7 largeurs ; pied en 2 colonnes à 1024 |
| R3 | confirmé | à 320, bord droit du numéro à 300 px, scrollWidth = clientWidth |
| R4 | confirmé | Truffe 3, 2, 2, 1 (index identique) ; les 5 filtres concordent avec les plats visibles ; retour à 11, 11, 5, 3, 2, 7, 6, 8, 8, 5 |
| R5 | confirmé | « Spécialités de la carte » (accueil et carte) |
| R6 | confirmé | plus de « via … » sur les avis |
| R7 | confirmé | « À la minute, fait maison, du sud », « Par téléphone pour la table, en ligne pour l'emporter » |
| R8 | confirmé | « plats », « vins », « boissons » ; 0 « lignes » |
| R9 | confirmé | h1 « Du sud de l'Italie à Temploux », distinct de la citation |
| R10 | confirmé pour la liste citée, incomplet pour la carte | Greco di Tufo, Sambuca, caffè, poêlées, entières corrigés ; voir R19 |
| R11 | partiel, comme annoncé | « N° » et 01 à 07 retirés, pied sans liséré ; un liséré reste sur chaque sur-titre de section |

0 erreur console, 0 requête en échec, 0 lien interne mort, un h1 par page, mention, logo KYW et `noindex` présents, CLS 0, LCP mobile 0,9 s. Axe : modéré seulement (le contraste relevé par la QA vient de la 404 brute de serve.mjs, pas de `404.html`).

## Scores /10

- design : 7. Hero net et identité tenue (planche accueil d-01, m-01) ; lisérés répétés, « ristorante » pâle.
- usabilité : 7,5. Filtre et compteurs justes, plus de débordement ; en-tête sur deux lignes à 320.
- créativité : 6,5. La toque posée sur le filtre reste la vraie idée ; le reste est une éditoriale connue.
- contenu : 7. Fausse réservation et notes de recherche disparues ; la carte garde des noms propres fautifs.
- technique : 8. Mesures propres ; il reste deux remarques axe modérées.

## Findings

### F2 mineur

- **R19 (nouveau, présent avant la révision) · Noms propres fautifs dans la carte.** `src/data.js:7` (liste `fautes`). Dans dist/carte/ : « Mozzarella coulante des pouilles », « 3 noix de saint-jacques » (sous un titre qui écrit « Saint-Jacques »), « crusco igp » (7 descriptions), « Nero d'avola colpasso », « Primitivo di manduria », « Vino nobile de montepulciano », « Nero di troia », « Barbera d'alba ». Correction : Pouilles, Saint-Jacques, IGP, Nero d'Avola Colpasso, Primitivo di Manduria, Vino Nobile di Montepulciano, Nero di Troia, Barbera d'Alba.
- **R12 (relevé de F3 à F2) · Rue inventée sur le plan.** `src/pages/infos.astro:56` trace une rue transversale absente du dossier, et le repère « n° 338 » reste détaché du point rouge (capture infos 1440). Relevé parce qu'un visiteur peut s'y fier pour venir ; « Plan stylisé » n'est écrit que dans l'aria-label. Correction : retirer le tracé `plan__route--fine`, coller le repère au point.

### F3 finition

- **R11 (reste)** · Liséré sur presque chaque sur-titre. Choix assumé dans DESIGN.md, à alléger si l'occasion se présente.
- **R13** · « ristorante » en contour fin, pâle (planche accueil d-01 et m-01), `global.css`.
- **R14** · Accueil : « ristorante » et « Temploux » répétés entre liséré et h1.
- **R15** · Espace simple devant « : » (chapeau d'accueil, La maison) : mettre une U+00A0.
- **R16** · À 320, « La carte » et « La maison » passent sur deux lignes (liens de 63 px de haut).
- **R17** · En-tête translucide : le texte défilé transparaît sous le logo et le menu (planches m-02 à m-04).
- **R18** · axe modéré : `landmark-no-duplicate-contentinfo` (`.pied`, 5 pages) et `region` (`.barre`, carte, maison, infos à 320).
- **R20 (nouveau)** · Virgules manquantes dans des descriptions : « pain grillées ail stracciatella … crème de truffe roquette », « crème de truffe ail persil vin blanc » (scampis et gambas).

Rappel sans finding : la fermeture à 22 h 30 reste « à confirmer » au dossier (22 h chez les agrégateurs).

## Ce qui est bien

1. La toque et le paraphe tirés du logo donnent une identité propre sans photo inventée.
2. La carte : index collant, filtre par ingrédient avec compteurs justes et annonce du résultat.
3. Horaires en grille midi et soir, numéro en très grand, lisible de 320 à 1440.
