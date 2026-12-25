# Anti-slop · Lydie Potelle (legacy) · 25/12/2026

Impeccable 4.13.20 sur `dist/lydie-potelle/legacy/` : avant 22 signalements (22 slop, 0 quality, 2 distincts) ; après 22 (22 slop, 2 distincts).

## Textes réécrits (mots de la source ; `donnees.json` inchangé)

| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/a-propos.astro | La confiance mutuelle est au cœur de la relation avec mes clients. | La relation avec mes clients repose sur la confiance mutuelle. |
| src/pages/a-propos.astro | Je m’efforce de fournir une assistance complète et dévouée pour aider mes clients à surmonter leurs défis juridiques. | Je m’efforce de fournir à mes clients une assistance complète et dévouée. |
| src/pages/index.astro | Je prends le temps d’entendre les préoccupations de mes clients, de comprendre leurs besoins et de leur fournir des solutions adaptées. | Je prends le temps d’entendre les préoccupations de mes clients et de comprendre leurs besoins. |
| src/data/site.ts | Je suis là pour enquêter, analyser les preuves et établir qui est responsable | Mon rôle consiste à enquêter, analyser les preuves et établir qui est responsable |
| src/data/site.ts | Que vous soyez propriétaire, entrepreneur, concepteur ou sous-traitant, je suis là pour vous guider. | Je guide propriétaires, entrepreneurs, concepteurs et sous-traitants. |

Fichiers de `src/` touchés : `pages/a-propos.astro`, `pages/index.astro`, `data/site.ts`.

## Signalements gardés
- `overused-font` Montserrat (11 pages) : police du cabinet, DA protégée.
- `cream-palette` (11 pages) : fond crème du cabinet, DA protégée.
- Filets doubles (signature, DESIGN.md) : tracé joué une fois, aucune boucle (grep ticker, repeat, wrap, setInterval : rien).
- « L’écoute attentive est fondamentale dans ma pratique », récit « Depuis mon plus jeune âge », réponses de la FAQ : voix du cabinet, gardées.
- UI : aucun changement (ni capitales espacées, ni flèche, ni surtitre, ni dégradé).

## Contrôles
Build 11 pages ; accueil, À propos et Responsabilité capturés à 1440 et 390 : 0 débordement, 0 erreur JS, rendu inchangé.
Contrôle métier après build : 0 ALERTE ; les 3 lignes §9 (« expertises », « finalité spécialisée ») sont déjà jugées (ETAT.md).
