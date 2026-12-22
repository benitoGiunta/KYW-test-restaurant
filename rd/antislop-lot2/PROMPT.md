# R&D anti-slop · restaurant `__SLUG__` (lot 2)

Tu es une session imbriquée lancée par la session mère « KYWG - nouvelles skills ». Langue : français.
C'est de la **R&D** : on mesure l'effet de skills anti-« AI slop » sur des sites existants, **sans toucher à notre méthode de production**.

## Règles de cette R&D (prioritaires sur agents/production)
- Ne suis PAS `agents/production/` (pas de développement, correction ni mesure de campagne). Respecte en revanche CLAUDE.md pour : pied de page KYW, `noindex`, mention « Maquette KYW, certaines données sont illustratives », hooks du dépôt (`scripts/q.sh <nom> <commande>` pour curl/npx, lectures sobres).
- N'écris RIEN dans `data/` (ni usage, ni restaurants, ni campagne, ni base de données), rien dans `agents/`, `scripts/`, `gabarits/`, `packages/`, `.claude/`. Pas de `pnpm index`. **Pas de publication** (`scripts/publier.sh` interdit : la session mère publie une seule fois à la fin).
- Ne modifie jamais les sites d'origine `sites/__SLUG__-{portfolio,awwwards,legacy}` ni `dist/__SLUG__/`.
- N'invente aucun fait (prix, horaires, plats, adresses, avis, chiffres). Garde l'identité de chaque variante : portfolio, awwwards et legacy doivent rester reconnaissables et différentes. Aucune nouvelle dépendance npm.
- Branche : `claude/rd-antislop-lot2` (déjà extraite). Commits en français à l'impératif ; ne commite que `sites/__SLUG__-as-*/` et `dist/__SLUG__-as/` (jamais `pnpm-lock.yaml`). Push : `git pull --rebase origin claude/rd-antislop-lot2` puis `git push origin claude/rd-antislop-lot2`, réessaie jusqu'à 4 fois.

## 0. Préparer
- `pnpm install` si `node_modules` manque.
- Installe les skills **au niveau utilisateur** (`~/.claude/skills/`), jamais dans le dépôt :
  1. **Anti-Slop** (miqdadbadjuber/anti-slop) : `curl -sL https://codeload.github.com/miqdadbadjuber/anti-slop/tar.gz/main` (via q.sh, dans un dossier temporaire neuf), lis `README.md` et `GUIDE.md`, puis copie ce que le guide demande pour une installation Claude Code (skills `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile` et les règles qu'elles référencent).
  2. **frontend-design** (Anthropic) : `https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md` (+ fichiers voisins s'il y en a).
  3. **Avoid AI Writing, adaptation française** : `https://raw.githubusercontent.com/jurigis/avoid-ai-writing-multilingual/main/SKILL-FR.md` (vérifie le chemin dans le README du dépôt si 404).
- Les skills installées en cours de session ne se chargent peut-être pas dans l'outil Skill : dans ce cas **lis leurs SKILL.md et applique-les à la lettre**. Note la version (commit ou date) de chacune.

## 1. Mesurer avant (Impeccable, version figée)
Pour chaque variante V de portfolio, awwwards, legacy :
`DO_NOT_TRACK=1 scripts/q.sh imp-__SLUG__-V-avant npx -y impeccable@4.13.20 detect --json --no-config dist/__SLUG__/V/`
(la sortie JSON complète est dans `.logs/imp-__SLUG__-V-avant.log` ; code de sortie 2 = des signalements, c'est normal). Compte : nombre de pages HTML scannées, total des signalements, par `category` (slop, quality…), par `severity`, et les 5 `antipattern` les plus fréquents.

## 2. Copier
`rsync -a --exclude node_modules --exclude dist --exclude .astro sites/__SLUG__-V/ sites/__SLUG__-as-V/`
puis `pnpm build:site sites/__SLUG__-as-V` (sortie : `dist/__SLUG__-as/V/`). Vérifie que la copie construite est identique à l'original avant toute retouche (même nombre de pages, liens internes qui pointent bien sous `/__SLUG__-as/V/`).

## 3. Appliquer TOUTES les skills anti-slop sur chaque copie
- **Anti-Slop** : il exige un `DESIGN.md` pour la direction. Écris `sites/__SLUG__-as-V/DESIGN.md` à partir de la direction **existante** du site (tokens, typo, couleurs, ton) : on garde la direction, on retire le slop. Applique le cœur `antislop` + `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, puis produis son rapport réussi/échoué (Delivery Gate) dans `sites/__SLUG__-as-V/ANTISLOP.md`.
- **frontend-design** : passe sa liste de clichés (dont « crème + serif + accent terracotta », eyebrows en capitales, cartes identiques, 01/02/03 décoratifs…) et corrige ce qui s'applique.
- **Avoid AI Writing (FR)** : mode réécriture sur tout le texte visible en français (accroches, descriptions, « à propos », boutons, méta-descriptions), sans changer les faits.
- Traite aussi les signalements Impeccable de l'étape 1 qui relèvent du slop ou de la qualité (sans utiliser `--fix` automatique).
- Reconstruis : `pnpm build:site sites/__SLUG__-as-V`. Contrôle visuel rapide : une capture desktop et une mobile de l'accueil (Chromium préinstallé, `/opt/pw-browsers/chromium`, jamais `playwright install`) pour vérifier que rien n'est cassé.

## 4. Mesurer après
Même commande sur `dist/__SLUG__-as/V/` (journal `imp-__SLUG__-V-apres`). Mêmes comptes.

## 5. Commiter, pousser, rendre compte
Commit + push (voir règles). Puis envoie **un seul message** à la session mère avec l'outil `send_message` (session_id `@parent`), contenant d'abord ce bloc JSON (valide, sur une ligne ou indenté) :
```json
{"slug":"__SLUG__","commit":"<hash>","skills":{"antislop":"<version>","frontend_design":"<version>","avoid_ai_writing_fr":"<version>"},
 "variantes":{"portfolio":{"pages":0,"avant":{"total":0,"slop":0,"quality":0,"autres":0,"top":["antipattern:n"]},"apres":{"total":0,"slop":0,"quality":0,"autres":0,"top":[]},"gate":"PASS|FAIL","changements":["…max 5 puces courtes…"],"textes_reecrits":0,"alertes":["…"]},
  "awwwards":{…},"legacy":{…}},
 "duree_min":0,"bloquants":["…"]}
```
puis 3 lignes maximum de commentaire libre (ce qui a le plus changé, ce qui a coûté, ce qui t'a paru discutable dans les skills).
Si tu es bloqué, envoie quand même le message avec ce que tu as et la cause dans `bloquants`.
