# The Royal Snail · variante legacy · 30/11/2026

Rapport de la phase 3 (QA). Détail de conception : DESIGN.md, AUDIT.md, comp.md.

## 1. QA (captures de l'agent « captures », corrections de cette phase)
| Constat QA-build | Correction | Preuve |
|---|---|---|
| Contraste `.doors__n` 4,32:1 (accueil) | `--color-pencil` 52 % vers 47 % (tokens.css) | axe color-contrast : 0 violation sur accueil, nos-chambres, 404 |
| Contraste note du pied KYW sur 404 (4,36:1) | Aucune (composant partagé `packages/kyw-footer`, intact) ; mesure faite en cours de reveal | axe après défilement : 0 violation |
| `og:image` et `twitter:card` absents (12 WARN) | `public/og.jpg` 1200x630 (photo 01 du client) et deux balises dans Base.astro | `og:image` présent, `dist/.../og.jpg` écrit |
| Masthead sur 2 lignes à 320 px (REFLEX 49b) | `white-space: nowrap`, `--text-xl` sous 22,5rem | capture 320 px : une ligne, scrollWidth 320 |
| Phrase répétée 3x (horaires) | Non traitée : horaires volontairement redits (accueil, barre, pied) | WARN restant |
| Pas de robots.txt ni sitemap | Non traité : maquette noindex | WARN restant |
Noindex, KywFooter et mention présents sur les 7 pages de `dist/royal-snail/legacy/` ; build et `pnpm index` passent.

## 2. sloplint (src, genre editorial, rendu 3 URLs)
1 FAIL (34, `Base.astro` : faux positif, la règle est dans base.css, scrollWidth vérifié à 320 et 1440), 3 REFLEX 59 restants (écart de 62 px avant le pied, un par page) ; 49b corrigé. Kept : `before.json` non comparé aux pages (WARN, un seul rendu de 3 routes). Gates jugées, finish review par agent frais, journal Hallmark `theme.mjs log` : non faits (budget de réponses, aucun sous-agent disponible).

## 3. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Horaires wellness | wellness, `.fill` | « à renseigner par l'hôtel » | horaires et conditions d'accès |
| Dimanche | Horaires (`data-placeholder`) | « Fermé (à confirmer) » | jour réel |
| Adresse | site.ts | n° 23 (dossier) | à confirmer |
| Emploi | nav | renvoi vers le site d'origine | page à créer |
| Avis, chiffres, histoire | absents | rien d'inventé | contenu client |
| og.jpg | public | photo 01 recadrée | visuel de partage dédié |

## 4. Demande de matériel
Photo qui manque le plus : une vue du restaurant (salle et assiette) pour la table ; slot wellness horaires/soins ; portrait de l'équipe.

## 5. Leçon
Chromium 1243 préinstallé vs 1248 attendu : `executablePath` ; scripts de contrôle dans le dépôt (data/usage/test-3/lecons-proposees/royal-snail.md).
