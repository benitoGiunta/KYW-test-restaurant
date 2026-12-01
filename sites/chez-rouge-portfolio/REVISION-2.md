# Révision 2 · Chez Rouge · portfolio
Revue : REVUE-2.md (aucun F0 ; F1-1 ; F2-1). F3 non traités (hors périmètre ciblé).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 loader | corrige (partiel mobile) | `src/engine/loader.ts` : amortissement 0,12 vers 0,3 et `shown.v = 100` dès `elapsed >= MIN` ; `src/motion/setup.ts` : sortie 0,1 + 0,15 + 0,02 + 0,5 s (avant 1,23 s) | `is-loaded` bureau 1 452 / 1 450 ms (avant 2 371) ; mobile CPU x4 + 4G 4 214 / 4 175 ms (avant 4 980) : le temps restant est réseau et exécution JS, hypothèse non creusée, cible 1,8 s tenue au bureau seulement |
| F2-1 débordement La maison mobile | corrige | `src/styles/engine.css` : `html { overflow-x: clip }` | `histoire/` à 390 px tactile : scrollWidth/innerWidth/visualViewport = 390/390/390 (avant 414) |

Build : `pnpm build:site` OK (via q.sh). Serveur port 4893 arrêté (kill du PID noté). DESIGN.md inchangé.
