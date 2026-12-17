# Le Zorba · variante legacy · 2026-12-17

Passe QA (phase 3, mode test). Sloplint complet, finish review et log Hallmark non refaits dans cette passe (budget QA) ; voir ETAT.md.

## QA
- Captures lues : planche accueil (desktop + mobile). Rien de cassé visuellement.
- Corrigé : `label-content-name-mismatch` (bouton d'appel, `Nav.astro` : aria-label retiré, espace conservé, texte masqué par clip sous 40 rem), `landmark-no-duplicate-contentinfo` (`Footer.astro` : le bandeau `.mast` est une section « Coordonnées », le pied KYW reste le seul contentinfo), région `.mast__cols` couverte.
- Vérifié par axe-core sur accueil 1440 et 375, 404 et contact : 0 violation. Capture 375 de l'en-tête correcte, pas de débordement (scrollWidth 375).
- Faux positifs du rapport captures : « 404 » = page brute du shoot ; contraste 404 non reproduit sur la vraie page ; lien d'évitement 1x1 voulu ; WARN `ttf` (polices) non corrigés.
- Build passe, kyw-footer et noindex présents.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Horaires | accueil, contact | 11 h 30 à 14 h 00 / 18 h 00 à 22 h 00 | à confirmer (flyer 2023 : 15 h et 23 h) |
| Formulaire contact | contact | non relié | service d'envoi |

## Demande de matériel
Photo de la salle récente et de la terrasse de jour.
