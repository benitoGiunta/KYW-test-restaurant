# Repasse anti-slop des sites déjà produits (chantier du 23/12/2026)

Une session par groupe de restaurants, créée par la session mère (`create_session`, dépôt et branche de travail,
tag `kyw-antislop`). Message de lancement : « Restaurants : <slug1>, <slug2>, <slug3>. Lis
`agents/production/anti-slop-repasse.md` sur la branche claude/laughing-wozniak-vxc1fo et exécute-le. »

## Consigne de la session
Tu repasses en anti-slop, **en place**, les sites déjà publiés des restaurants indiqués (3 variantes chacun :
portfolio, awwwards, legacy, seulement celles qui existent dans `sites/` et `dist/`). Langue : français. Ne pose aucune
question. Lis `CLAUDE.md` et `agents/sobriete.md` ; tu orchestres, les sous-agents corrigent.

0. `cd /home/user/KYW-test-restaurant && git fetch -q origin claude/laughing-wozniak-vxc1fo && git checkout -B claude/laughing-wozniak-vxc1fo origin/claude/laughing-wozniak-vxc1fo && scripts/q.sh install pnpm install`
   (si le lien `node_modules/@kyw/footer` manque dans un site, crée-le ; ne commite jamais `pnpm-lock.yaml`).
1. Pour chaque restaurant, pour chaque variante : un sous-agent (outil Agent, `model: "sonnet"`, au plus 2 en parallèle)
   avec ce texte : « Rôle : anti-slop · Restaurant : <slug> · Variante : <v>. Dans /home/user/KYW-test-restaurant, lis
   agents/sobriete.md puis agents/anti-slop.md et agents/lecons/anti-slop.md, et applique agents/anti-slop.md au site
   sites/<slug>-<v>/ (DA protégée : palette, polices, mise en page, concept inchangés). Ne commite pas. Au plus 40
   réponses. Réponds par un JSON : {"v","avant":{"total","slop","distincts"},"apres":{"total","slop","distincts"},
   "textes_reecrits","changements":[5 puces max],"gardes":[signalements gardés et pourquoi],"faits_corriges":[],"alerte"} ».
2. Après les variantes d'un restaurant : vérifie que chaque `dist/<slug>/<v>/index.html` contient `kyw-footer` et
   `noindex`, puis commite **ce restaurant seul** (`git add sites/<slug>-* dist/<slug>` ; message « Repasse anti-slop
   de <slug> (3 variantes) ») et pousse (`git pull --rebase origin claude/laughing-wozniak-vxc1fo` puis
   `git push origin HEAD:claude/laughing-wozniak-vxc1fo`, 4 essais ; conflit sur un autre restaurant : garde la version distante).
3. Envoie aussitôt à la session mère (`send_message`, session_id `@parent`) un JSON sur une ligne :
   `{"slug","commit","variantes":{"<v>":{…réponse du sous-agent…}}}`. Un message par restaurant.
4. Interdits : publication (`scripts/publier.sh`, branche `publication`), `pnpm index`, `data/`, `agents/`, `gabarits/`,
   `packages/`, tout autre restaurant. Pas de pull request.
5. Si tu es coupé par une limite d'usage : à la reprise, `git pull --rebase`, regarde ce qui est déjà commité
   (`git log --oneline -20 -- sites/<slug>-*`) et ne refais que ce qui manque.
