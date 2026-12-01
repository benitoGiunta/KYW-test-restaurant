# Révision 2 · Pizzeria Napoli Jambes · portfolio
Revue traitée : REVUE-2.md (aucun F0). Rebuild via scripts/q.sh : OK (5 pages, dist/napoli-jambes/portfolio/).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-4 étapes coupées | corrigé | `index.astro`, `commander.astro` : classe `etapes__trois` (plus de style en ligne) ; `base.css` : 1 colonne sous 1200 px, 3 colonnes `minmax(0,1fr)` dès 1200 px, `min-width:0` et `overflow-wrap:anywhere` sur les cartes | mesure Playwright : 0 `.etapes li` hors fenêtre à 360, 390, 768, 1024, 1280, 1440 (accueil et /commander/) |
| F1-5 contraste horaires | corrigé | `base.css` `.horaires__jour dd` : `max(1.2rem, min(var(--t-xl), 8.4cqi))` (plancher 19,2 px gras) | dd = 19,2 px à 1024 (21,8 à 360, 20 à 1280) ; 0 `dd` débordant ; axe color-contrast : 0 nœud sur accueil, /carte/, /commander/ à 360, 390, 768, 1024, 1280, 1440 |
| F1-6 h3 bento | corrigé | `base.css` : h3 `max(1.2rem, min(var(--t-l), 6.4cqi))`, `overflow-wrap:anywhere`, marge basse 0,35em | h3 19,2 px minimum (p = 20 px) ; axe 0 violation sur /carte/ et accueil à 390 et 1024 |
| F2-7 bis texte rogné | corrigé | `carte.json` : espaces après les virgules (pesto x2, scampis) ; `overflow-wrap:anywhere` sur `.bento__carte p` | 0 carte ou paragraphe hors fenêtre aux 6 largeurs |
| F2-8 bis marge gauche 64 px | corrigé | cause : `padding-left` par défaut de l'`ul.bento` ; `list-style:none; padding:0; margin:0` | `bentoLeft` = 24 px à toutes les largeurs |
| F3 | non traités (hors liste ciblée) | | |

Non vérifié visuellement par capture (mesures DOM et axe seulement). DESIGN.md inchangé.
