# Anti-slop : helius-avocats, portfolio (25/12/2026)

## Mesures (Impeccable 4.13.20)
Avant : 0 signalement (0 slop, 0 quality, 0 distinct). Après : 0.

## Texte réécrit (formules creuses du texte repris du cabinet ; aucun fait ajouté)
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/data/site.ts (droit communal, court) | C’est un domaine pluridisciplinaire en évolution constante. | C’est un domaine pluridisciplinaire. |
| src/data/site.ts (droit immobilier, texte 1) | Il compte parmi les branches les plus anciennes du droit mais fait preuve d’une étonnante modernité en s’adaptant inlassablement aux exigences de son temps. | Il compte parmi les branches les plus anciennes du droit et s’adapte aux exigences de son temps. |
| src/data/site.ts (droit immobilier, texte 2) | Le droit immobilier est la clé de compréhension de nombreuses disciplines juridiques qui reposent sur lui parmi lesquelles […] | De nombreuses disciplines juridiques reposent sur le droit immobilier, parmi lesquelles […] |
| src/data/site.ts (marchés publics, texte 3) | le droit de la commande publique est un droit en perpétuelle mutation sous l’influence | le droit de la commande publique évolue sous l’influence |

Fichiers de `src/` touchés : `src/data/site.ts` seulement. `dist/helius-avocats/portfolio/` reconstruit.

## UI et mouvement
Aucun changement. Boucles : `gsap.ticker` ne sert qu'à Lenis (défilement) et au loader du moteur (non monté, s'arrête à 100) ; aucun `repeat: -1`, `wrap`, `setInterval` ni animation CSS infinie. Aucune flèche, pastille ni surtitre.

## Gardés
- « Engagement - Innovation - Intégrité » : devise du cabinet (`donnees.json`, `baseline`), affichée sans étiquette.
- « Avocats » en capitales espacées dans l'en-tête : marque en deux mots d'après le logo (DESIGN.md).
- Numéros 1 à 6 du sommaire : repères des six chapitres (signature du gabarit).
- « La matière : … » : libellé de lien propre à chaque chapitre ; « En parler au cabinet » : lien vers le formulaire prérempli.

## Contrôles
Contrôle métier après build : 1 ALERTE, inchangée par cette passe (« Matières préférentielles » de Gilles Vandermeeren ; le dossier note que l'annuaire emploie ce terme pour lui). Captures 1440 et 390 (accueil, droit immobilier) : aucun débordement, aucune erreur JS, site identique hors texte.
