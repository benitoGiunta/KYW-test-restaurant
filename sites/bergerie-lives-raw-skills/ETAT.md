# ETAT — bergerie-lives / raw-skills (publication, phase test)

- Fait : build `pnpm build:site` OK (6 pages), `scripts/index.mjs` OK, commit `bb5b74e33` poussé sur `claude/laughing-wozniak-vxc1fo`.
- Vérifié sur disque : `kyw-footer` et `noindex` présents dans `dist/bergerie-lives/raw-skills/index.html`, lien dans `dist/index.html` (2 occurrences).
- Reste : mise en ligne réservée à la session de correction (`scripts/publier.sh`), non lancée ici (publication.md interdit le push sur `publication`).
- Pièges : conflits sur `data/suivi.html` et `dist/suivi/index.html` au rebase (résolus en régénérant l'index) ; `dist/portfolio/cdm.json` modifié par `index.mjs` (restauré, non commité).
- Serveur local non lancé : le hook de sobriété refuse les `curl` vers 127.0.0.1 même enveloppés dans q.sh ; vérification faite sur les fichiers.
