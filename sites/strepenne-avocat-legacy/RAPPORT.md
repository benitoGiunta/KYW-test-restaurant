# Laurent Strepenne · variante legacy · 25/12/2026

## Approche conservée contre le site d'origine
| | Origine | Legacy |
|---|---|---|
| Forme | une page d'attente | une page, mentions légales, 404 |
| Hero | titre et citation | couloir centré sous la colonne grise du logo |
| Nav | aucune | pilule (dans le flux au téléphone) |
| Matières | secteurs en capitales | matières de l'annuaire, puis secteurs du site |
| Avocat | nom | signature : barreau de l'annuaire, langue |
| Carte | Google intégré | lien d'itinéraire |
| Animation | aucune | un déroulé CSS de la colonne |

## Axes traités (AUDIT.md)
Liens d'appel, adresse en clair, contraste, mentions légales, fin du texte en capitales, zoom rendu. Non traités : portrait et textes de matières (rien de publié).

## QA (phase 3)
- Build passé : 3 pages. Planches de l'agent captures lues : rien de cassé, 0 erreur console, 0 violation axe.
- Correction : 4 graisses ramenées à 2 (400 et 650).
- 320, 390, 1440 sur 3 routes : aucun débordement, corps 17 px au moins, polices chargées. Premier écran (30 cas) et clavier (Tab, Maj+Tab à 390, 900, 1440) : 0 écart.
- Contrôle métier : lien du code de déontologie en 200, 0 police tierce, aucun montant ni valeur fictive. Seule ALERTE « préférentiel » : non avérée, terme de la fiche annuaire de Laurent Strepenne.
- Grep déontologie : les seules occurrences (« 102% », « 110% », « 96% », « 3% ») sont des valeurs de style.
- Audit : 4 WARN (canonical, robots, sitemap), sans objet pour une maquette noindex sous base.
- « Réalisé par » (pied KYW partagé) sous 44 px de haut : paquet non modifié.

## Sloplint
Avant : 16 FAIL, 12 REFLEX. Après, / et /mentions-legales/ : 0 FAIL, 0 REFLEX, 4 WARN écartés (41, F3, F20), 2 waivers (59, 77), rendu exécuté.
Kept, reworded, dropped : en tête de `src/styles/page.css`.

## Reviews
Hero : auto-revue, 3 constats résolus. Finale : auto-revue (pas d'outil Agent), 1 constat résolu. L'ancienne page montrait les secteurs dès le premier écran.

## Placeholders et faits manquants
Aucun placeholder. Absents du site : horaires, honoraires, aide juridique, biographie, portrait, assureur RC.
Reformulé : « expertise et mon réseau » en « réseau » ; la question d'accroche en « Pour une question ou un conseil, contactez-moi. ».
À vérifier par le cabinet : barreau (annuaire : Bruxelles francophone, cabinet à Namur) ; unité d'Ixelles radiée à la BCE ; assureur et politique de vie privée.

## Demande de matériel
Portrait de Laurent Strepenne (le plus utile), photo du bureau Rue Léanne, un texte court par matière, horaires.
