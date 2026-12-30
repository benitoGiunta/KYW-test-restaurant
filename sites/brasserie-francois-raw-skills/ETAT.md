# ETAT — brasserie-francois / raw-skills (agent publication, phase test)

Fait :
- Build de contrôle `pnpm build:site sites/brasserie-francois-raw-skills` : OK (5 pages, noindex, pied KYW, mention « Maquette KYW » présents dans `dist/brasserie-francois/raw-skills/index.html`).
- `node scripts/index.mjs` : `dist/index.html` contient les liens brasserie-francois awwwards, legacy, portfolio, raw-skills.
- Revue 2 : A_CORRIGER (0 F0, 0 F1, 2 F2, 9 F3) : publiable selon le critère du prompt (aucun F0/F1).

Reste :
- Commit et push sur la branche de travail `claude/laughing-wozniak-vxc1fo` (fait par l'agent publication).
- Vérification locale du serveur `dist` (voir rapport de session).
- Aucune publication sur la branche « publication » : réservée à la session de correction (`scripts/publier.sh`).

Pièges :
- La règle de sobriété refuse `cat` sur `agents/lecons/commun.md` (94 lignes) : lire par plages.
- Le prompt demande `git add -A`, contraire à la règle de sobriété et au périmètre : ajout explicite des chemins.
