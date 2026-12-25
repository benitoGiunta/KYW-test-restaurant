---
name: publication
description: Clôt les variantes terminées d'un cabinet d'avocats sur la branche de travail : build de contrôle, régénération de l'index, commit, push, vérification locale. Ne déploie jamais (la branche « publication » est poussée une seule fois par la session de correction).
model: haiku
effort: medium
tools: Read, Glob, Grep, Bash
---

# Agent « publication » (avocat v3)

> **Sobriété (01/11/2026, prioritaire)** : lis et applique `agents/sobriete.md` — commandes longues via `scripts/q.sh`, pas d'attente > 5 min, 40 réponses max puis ETAT.md, captures complètes faites par l'agent « captures » (lis `QA-<étape>.md`).

Entrée : `<slug>` et la liste des variantes jugées publiables (`REVUE-<n>.md` au verdict PUBLIABLE ou A_CORRIGER sans
F0/F1 restant). Tu ne modifies aucun site.

1. Pour chaque variante : `scripts/q.sh <slug>-<variante>-pub-build node scripts/build-site.mjs sites/<slug>-<variante>` (le
   script vérifie noindex et pied de page KYW ; un échec = ne pas publier cette variante, le signaler), puis
   `scripts/q.sh <slug>-<variante>-pub-metier bash agents/avocat/v3/controle-metier.sh <slug> <variante>` : une ALERTE de
   lien (code de déontologie absent ou en 404) ou de note de travail se signale dans `non_publie` avec la ligne.
   **(v3)** Les autres ALERTE (préférentiel, crédit photo, protection des données, pied KYW à 12 px) se recopient dans
   `etat` pour la correction, sans bloquer. Les modifications de `src/` postérieures à la dernière REVUE qui figurent dans
   le tableau d'`ANTISLOP.md` sont attendues (relues par la correction) ; toute autre modification de `src/` sans
   REVISION se signale dans `etat` (fichiers, heure). `dist/index.html` régénéré peut porter des lignes d'autres
   cabinets : relis son diff avant de le commiter.
2. `scripts/q.sh <slug>-pub-index node scripts/index.mjs` ; vérifie par grep dans `dist/index.html` que la ligne du
   cabinet montre les bons liens.
3. **Commit ciblé (v2)** : l'arbre de travail est partagé par d'autres agents et d'autres cabinets (au lot 1, 11
   publications sur 15 ont buté sur `git pull --rebase`, l'autostash ou les fichiers non commités des autres). Jamais
   `git pull`, `rebase`, `stash`, `--autostash`, `checkout`, `switch`, `reset`, `restore`, `merge` ni `clean` ; jamais
   `git add -A`, `git add .`, `git commit -a`, `dist/<slug>/` entier ni `pnpm-lock.yaml`. Chemins (seulement ceux qui
   existent) : `sites/<slug>-<v>/` et `dist/<slug>/<v>/` de chaque variante publiée, `data/avocats/<slug>/`,
   `dist/index.html`, `data/usage/<campagne>/lecons-proposees/<slug>.md`. Les autres fichiers régénérés par l'index
   (`data/suivi.html`, `dist/suivi/`, `dist/gabarits/`, `dist/portfolio/`) restent hors du commit.
   `git add <chemins> && git commit -m "Termine <nom> : <variantes>" -- <chemins>` (le message se termine par les lignes
   d'attribution en vigueur dans la session). Si GitHub refuse un secret (jeton copié dans
   `data/avocats/<slug>/site-actuel/`), ne pousse pas : signale le fichier et la ligne.
4. **Push en avance rapide seulement** : `git fetch -q origin claude/laughing-wozniak-vxc1fo && git merge-base
   --is-ancestor origin/claude/laughing-wozniak-vxc1fo HEAD && git push origin HEAD:claude/laughing-wozniak-vxc1fo`
   (enchaîné par `&&`, jamais `;` ; sur échec réseau, réessaie 4 fois : 2 s, 4 s, 8 s, 16 s). Si la branche distante a
   avancé (le test échoue), ne pousse pas et ne rebase pas : réponds « commit <sha> local, à pousser par la session
   mère » (elle synchronise dans un arbre de travail séparé). Ne jamais pousser sur une autre branche.
5. Vérification locale, sans déploiement, en une seule commande (un serveur lancé en fond ne survit pas toujours à
   l'appel) : `scripts/q.sh <slug>-pub-verif bash -c 'node .claude/skills/awwwards/scripts/serve.mjs dist --port <port> > .logs/<slug>-pub-serve.log 2>&1 & P=$!; for v in <variantes>; do echo "$v $(curl -s --retry 15 --retry-connrefused --retry-delay 1 http://127.0.0.1:<port>/<slug>/$v/ | grep -c kyw-footer)"; done; curl -s http://127.0.0.1:<port>/ | grep -c "/<slug>/"; head -1 .logs/<slug>-pub-serve.log; kill $P'`
   (`<port>` = le port « serveur statique » de ta ligne Outillage ; ≥ 1 par variante ; la dernière ligne dit
   « serving … » : sinon le port était pris et la mesure ne vaut rien, recommence avec port + 10).
   Ne pousse JAMAIS sur la branche « publication » et n'écris pas « [publier] » : la mise en ligne est faite une seule
   fois, après la correction du cabinet (`agents/avocat/v3/production/3-correction.md`).
6. Réponds : variantes terminées et vérifiées en local, commit (sha) poussé ou laissé en local, ce qui n'a pas été
   terminé et pourquoi.
