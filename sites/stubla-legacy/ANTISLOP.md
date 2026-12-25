# Anti-slop · STUBLA legacy (avocat v3, 25/12/2026)

## Mesures Impeccable 4.13.20 (dist/stubla/legacy/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 12 | 12 | 0 | 2 (même défaut, deux formulations) |
| Après | 12 | 12 | 0 | 2 |

Gardé : `overused-font` Open Sans (police de la DA). Recherche manuelle : aucune boucle (`ticker`, `repeat -1`, `setInterval` : 0), aucune capitale espacée, aucune flèche CSS ; la moulure s'anime une fois (900 ms).

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/data/site.ts (présentation) | Notre cabinet sis à Namur est composé uniquement d’avocats fiscalistes. Notre mission : offrir des solutions juridiques personnalisées dans les domaines du droit fiscal et du droit patrimonial. | Notre cabinet sis à Namur, composé uniquement d’avocats fiscalistes, intervient dans les domaines du droit fiscal et du droit patrimonial. |
| src/data/site.ts (planification) | Notre cabinet vous accompagne dans le cadre de toute planification patrimoniale et successorale, … | Notre cabinet vous accompagne dans toute planification patrimoniale et successorale, … |
| src/data/site.ts (TVA) | La TVA au service de vos activités, projets et opérations … | La TVA de vos activités, projets et opérations … |
| src/data/site.ts (contentieux, F3-1) | Durant toute la durée de la procédure administrative et, à défaut d’accord, judiciaire, nous vous conseillons, assistons, négocions et défendons durant tout litige ou contrôle … | Durant la procédure administrative et, à défaut d’accord, judiciaire, nous vous conseillons, vous assistons, négocions et vous défendons dans tout litige ou contrôle … |
| src/data/site.ts (transmission) | Un accompagnement personnalisé pour toute cession, reprise et transmission d’entreprises, … | Toute cession, reprise et transmission d’entreprises, … |

## UI (F3-8)
Politique de vie privée : les paragraphes à « ➢ » deviennent des listes `ul.puces`. Texte identique à l'ancien rendu, « ➢ » et espaces exceptés (contrôlé par script).

## Fichiers de src touchés
`src/data/site.ts`, `src/pages/vie-privee.astro`.

## Gardé
« Nous traiterons votre demande avec diligence et confidentialité », « Rejoignez l’équipe STUBLA », offre d'emploi et textes légaux : mots du cabinet.

## Contrôles
Accueil, vie privée et matières à 1440 et 390 : 0 débordement, 0 erreur console. Contrôle métier : alertes déjà jugées en revue 2 (titres juridiques en question, « préférentielles » à l'annuaire), aucune nouvelle.
`dist/` reprend aussi la modification non commitée de `packages/kyw-footer/kyw-footer.css` (hors site, non touchée). Rien commité.
