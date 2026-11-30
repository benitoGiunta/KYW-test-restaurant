# REVISION-1 — bayti portfolio (30/11/2026)

Revue traitée : REVUE-1.md (0 F0, 2 F1, 7 F2). Révision ciblée, sans QA complète. La source contenait déjà plusieurs correctifs absents du `dist/` examiné par la revue (rebuild de contrôle avant toute modification).

## F1
- F1-1 insécables : corrigé. Intégration Astro `nbsp.mjs` (hook astro:build:done) : U+00A0 avant `: ; ? !` et `»`, après `«`, entre nombre et `€`/`h`, hors script/style. Mesure : 0 -> 82 U+00A0 sur 6 pages, 37 montants de la carte. Non couvert : méta-descriptions, JSON-LD.
- F1-2 aria-prohibited-attr : corrigé. `aria: 'none'` (SplitText) était en source mais pas dans le dist : rebuild. Mesure Playwright : 0 aria-label sur p/h/div (hors « Heure locale »).

## F2
- F2-1 CLS mobile : largeur du badge et disque en CSS déjà en source ; mesuré 0 à 0,031 sur l'accueil 390 px (seuil 0,05), 0 sur la carte.
- F2-2 cartes 01/02/03 : déjà remplacées par une liste sans chiffres ni dégradé (rebuild).
- F2-3 textes creux : Chez vous en 3 lignes, 404 reformulée, déjà en source.
- F2-4 photos : 11 WebP > 300 Ko recompressés (1280 px max, 1600 hero, q70), dimensions de site.ts mises à jour. 0 fichier > 300 Ko ; dist 9 -> 7 Mo. Pas de srcset.
- F2-5 pied KYW : NON traité (packages/kyw-footer non modifiable ici), à signaler au gabarit.
- F2-6 « à confirmer » : 0 occurrence dans le dist.
- F2-7 chips mobiles : grille 3 colonnes déjà en CSS ; non revérifié par capture.
- Bonus : débordement carte à 390 px (scrollWidth 400) : `.section { overflow-x: clip }` -> 390.

## Hors périmètre
Axe complet, captures, publication (session mère). Serveur de test arrêté par kill du PID.
