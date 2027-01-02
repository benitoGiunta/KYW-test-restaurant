# Versions des étapes

Les agents ont été mis au point sur les 20 premiers restaurants (phase « développement des agents », oct.-nov. 2026).
Chaque changement de méthode a reçu un numéro d'**approche**, mesuré par la session de reporting. La phase « test »
utilise les versions en vigueur ci-dessous **sans les modifier**, pour comparer leur coût et leur qualité réels.

## En vigueur

| Étape | Version | Ce qu'elle contient | Fichiers |
| --- | --- | --- | --- |
| Développement | **Approche 9** | Approche 8 + **4e variante raw-skills** (27/12/2026) : harnais « D5 » de la R&D design du lot 2 (jury 6,99 contre 6,63 à 6,86 pour les autres approches ; préféré par le porteur à D3 et D4). Le site part d'un objet réel du lieu, devenu système de composants ; il respecte un socle R1 à R20 (`agents/variante-raw-skills/regles.md`), une boîte à outils O1 à O12 (`outils.md`) et des skills figées (`skills/` : website-art-direction, section-layout-systems, design-imagery-photography) ; construction en 3 phases (Opus, Opus, Sonnet) puis revue, révision et anti-slop comme les autres variantes ; `args.variantes: ["raw-skills"]` ajoute la variante à un restaurant déjà fait. Base (approche 8) : approche 7 + passe **anti-slop** après la dernière revue de chaque variante publiable (agent Sonnet, `agents/anti-slop.md`, skills figées dans `agents/anti-slop/skills/` : Anti-Slop 4.1.4, frontend-design, Avoid AI Writing FR ; DA protégée ; mesure Impeccable 4.13.20 avant/après (`npx -y -p impeccable@4.13.20 impeccable detect`) ; `ANTISLOP.md` par site). Base (approche 7) : approche 6 + seuils de lecture à 80 lignes (`cat`, `sed -n`, `head`, `tail`), orchestrateur cantonné à son rôle (aucune modification de contenu), reprise après coupure par tâche planifiée récurrente. Base (approche 6) : workflow sobre : recherche (Sonnet), construction en 3 agents par variante (portfolio et legacy Sonnet ; awwwards Sonnet / Opus pour l'animation / Sonnet), captures et publication Haiku, revues et révisions Sonnet, 40 réponses max par agent, garde-fou de lecture (hook) | `agents/workflow-restaurant.js`, `agents/*.md` (rôles), `agents/variante-raw-skills/`, `agents/anti-slop.md`, `agents/anti-slop/skills/`, `agents/variante-*/`, `scripts/hooks/garde-lecture.py` |
| Correction | **Approche 8** | Approche 7 + **organisation sobre et contrôles étendus** (02/01/2027, demande du porteur après le test de l'approche 7) : l'orchestrateur prépare, sans jeton, un **dossier unique par site** (`scripts/dossier-correction.py` : couverture et planches à lire, scan brouillon, anti-slop avant, défauts du parcours avec une planche des défauts importants, bords à 390, 834, 1194 et 1440 px numérotés Bnn, dates et saisons périmées, horaires affichés contre donnees.json, texte visible, sources, leçons) ; l'agent suit un **déroulé en 8 à 10 réponses** (lectures groupées dans un message, une commande par étape) et vérifie en **une commande** (`scripts/verifier-correction.sh` : build, scan, anti-slop, parcours et bords après, captures après) ; parcours étendu (texte tronqué, menu et libellés de l'en-tête sur plusieurs lignes, formulaire envoyé vide, formulaire mailto, clavier et focus visible, « réduire les animations », 4G lente, liens externes clés vérifiés, contenu invisible revérifié, libellé compté dans la zone à toucher des cases, erreurs JavaScript rejouées, captures légères encadrées) ; **décision obligatoire sur chaque défaut de bords** ; revue qui porte décisions, `a_verifier` et cible de capture ; `CORRECTION-n.md` généré (`scripts/correction-md.py`) ; **liste commune « à vérifier »** (`scripts/a-verifier.py` → data/review/A-VERIFIER.md) ; planches avant/après gardées et **page de relecture** générée (`scripts/page-relecture.mjs`) ; marqueur vérifié dans les transcriptions quand les hooks ne sont pas chargés ; coût de la session relevé (`get_session`). Testée sur 3 sites (voir `data/usage/chantiers/correction-approche-8-test.md`). Adoptée après la campagne raw-skills-3 (mode figé). | `3-correction.md`, `.claude/agents/identifier-rectifier-site.md`, `scripts/dossier-correction.py`, `scripts/verifier-correction.sh`, `scripts/correction-md.py`, `scripts/a-verifier.py`, `scripts/page-relecture.mjs`, `scripts/parcours-visiteur.mjs`, `scripts/marqueur.sh` + fichiers de l'approche 7 |
| Correction | **Approche 7** | Approche 6 + **parcours visiteur simulé** (01/01/2027, demande du porteur : « l'agent de vérification ne navigue pas réellement sur le site ») : avant les agents, `scripts/parcours-visiteur.mjs` (Playwright, aucun jeton, ≈ 1 min par site) parcourt le dist local comme un visiteur sur 5 appareils en parallèle — iPhone 393×659 tactile, iPad portrait et paysage, PC 1440 et 1280 — : menu ouvert, Échap, fermé ; chaque lien interne cliqué puis retour arrière ; défilement lent par demi-écrans (contenu resté invisible) ; ancres sous l'en-tête fixe ; liens tel:/mailto: ; recherche de la carte ; formulaires remplis et envoyés (requêtes externes bloquées, rien ne part) ; zones à toucher < 32 px ; images cassées, erreurs JavaScript, ressources 404, débordement horizontal ; une capture par défaut, rapport `data/review/<slug>/parcours-<v>.json` (défauts regroupés : un défaut répété = un problème). L'agent `identifier-rectifier-site` ouvre la capture de chaque défaut important ou bloquant, le confirme ou l'écarte, le corrige, puis relance le parcours sur le dist reconstruit. Limite : Chromium déguisé (taille, densité, tactile, identité d'iPhone/iPad), pas le moteur de Safari (non installable ici). Adoptée après la campagne raw-skills-3 (mode figé). | `3-correction.md`, `.claude/agents/identifier-rectifier-site.md`, `scripts/parcours-visiteur.mjs` + fichiers de l'approche 6 |
| Correction | **Approche 6** | Approche 5.1 + **garde-fou anti-slop** (23/12/2026) dans `identifier-rectifier-site` : mesure Impeccable 4.13.20 avant/après par site (total et distincts, ligne en tête de CORRECTION-1.md), catégorie `slop`, liste des tics interdits dans tout texte ou élément ajouté, `ANTISLOP.md` du développement respecté (rien de retiré n'est remis), distincts après ≤ avant sinon correction ou faux positif justifié ; anti-slop dans corr-resume.json et le compte rendu. Base (approche 5.1) : approche 5 + publication sobre en stockage (30/11/2026) : `scripts/publier.sh` complète un clone superficiel puis, après la publication, supprime les anciens déploiements Vercel (`scripts/purger-deploiements.sh`, seul le déploiement en ligne est gardé) ; jamais `pnpm-lock.yaml` dans un commit. Identification et correction inchangées (ligne « Approche : 5 » conservée pour la mesure). Base (approche 5) : Approche 4 + couverture constatée : chaque planche lue est journalisée (`scripts/hooks/journal-lecture.py`) et `scripts/marqueur.sh` refuse la correction tant qu'une planche capturée n'a pas été lue ; seuils de lecture à 80 lignes ; orchestrateur cantonné à son rôle. Base (approche 4) : orchestrateur Haiku ; captures par page avant les agents (`scripts/captures-pages.sh`, contrôle des bords) ; un agent Sonnet par site qui identifie, lance le marqueur, puis corrige ; `q.sh` et marqueur imposés par hooks ; couverture prouvée et relance « Passe 2 » ; aucun fait retiré ou inventé sans source | `3-correction.md`, `.claude/agents/identifier-rectifier-site.md`, `agents/anti-slop.md` (référence), `scripts/captures-pages.sh`, `scripts/capture-page.mjs`, `scripts/controle-bords.mjs`, `scripts/marqueur.sh`, `scripts/hooks/`, `scripts/publier.sh`, `scripts/purger-deploiements.sh` |

Approches 8, 7 et 5 : pas encore mesurées en campagne (premier usage à la prochaine campagne). Coût de référence mesuré (approches 6 et 4, phase de développement, tarif API) : **développement 18,39 $ par restaurant**
(moyenne des restaurants 15 à 20), **correction 0,43 $ par restaurant** (moyenne des restaurants 14 à 20),
soit ≈ 18,8 $ par restaurant et ≈ 6,3 $ par site, ≈ 2,4 % d'une limite hebdomadaire (estimation 790 $ par limite,
`data/usage/limite-hebdo.json`).

## Mode figé (phase de test)

Avec `"lecons": false` (paramètre de campagne), le workflow saute l'étape Leçons et aucun agent ne modifie `agents/` :
les leçons sont seulement proposées dans `data/usage/<campagne>/lecons-proposees/<slug>.md`. La version reste donc
identique du premier au dernier restaurant de la campagne ; les leçons proposées sont revues ensuite, et intégrées
(nouvelle approche) si le porteur le décide.

## Faiblesses connues de ces versions (non corrigées, à observer pendant le test)

- ~~Un agent de correction peut déclarer une couverture complète sans ouvrir toutes les planches~~ : corrigé en approche 5 (marqueur conditionné aux lectures).
- Une écriture par `python3` ou redirection shell échappe au garde-fou du marqueur.
- La capture après correction est souvent omise (toujours observé au run 2 / test-1).
- Le hook « non commité » des sessions cloud provoque des commits intermédiaires ; sans effet sur Vercel depuis que seule `publication` déploie.
- Le contrôle des bords ne voit pas `overflow: clip` ni les photos tournées : la lecture des planches reste nécessaire.

## Historique

| Approche | Développement (restaurants) | Correction (restaurants) |
| --- | --- | --- |
| 1 | point de départ, agents longs Fable/Opus (1-2) | revue séparée Sonnet puis correcteur, contexte complet (1-4) |
| 2 | méthode sobre : modèle par rôle, agents courts, captures Haiku (3-4) | agents projet légers, brouillons intégrés, configurations F et H (5-8) |
| 3 | tests A, B, C (5) | F + q.sh obligatoire, sorties sobres, capture ciblée (9-13) |
| 4 | tests D, H (6) | hooks q.sh et marqueur, captures par page, couverture, relance (14-20) ; testée au run 2 (campagne test-1) |
| 5 | test I, lectures groupées (7-14) | couverture constatée (lectures journalisées, marqueur conditionné), seuils 80 lignes, orchestrateur cantonné (décidée après test-1, non mesurée) |
| 6 | hook de lecture (15-20) ; testée au run 2 (campagne test-1) | — |
| 7 | seuils de lecture 80 lignes, orchestrateur cantonné, reprise par tâche récurrente (décidée après test-1, non mesurée) | — |
| 9 | 4e variante raw-skills (harnais D5 de la R&D design du lot 2, décidée par le porteur le 27/12/2026 ; 12 sites déjà publiés pour le lot 2 ; coût mesuré en R&D ≈ 12,6 $ par site, Opus, mesures comprises ; non mesurée en production) | — |
| 9.1 | approche 9 + règles R21 (aucune icône en caractère Unicode : SVG inline, flèches de CTA autorisées) et R22 (images recadrées et mise en page robustes à la largeur, contrôle 390/768/1280 et 390 → 800 → 390 px) dans `agents/variante-raw-skills/regles.md`, reprises dans `agents/anti-slop.md` ; décidée par le porteur le 30/12/2026 après sa relecture iPhone du lot 2 (flèches ↗ en emoji, images du Panorama) ; dérogation au mode figé : appliquée pendant raw-skills-2 aux agents lancés après le commit (les 4 premiers restaurants du lot 6 l'ont en partie) | — |
| 8 | passe anti-slop après la dernière revue (décidée par le porteur le 23/12/2026 après la R&D anti-slop du lot 2 : −93 % de signalements Impeccable sur 36 sites ; non mesurée) | — |
| 6 | — | approche 5.1 + garde-fou anti-slop dans l'agent de correction (décidé par le porteur le 23/12/2026, avec l'approche 8 du développement ; non mesurée) |
| 7 | — | approche 6 + parcours visiteur simulé sur iPhone, iPad et PC (`scripts/parcours-visiteur.mjs`), décidé par le porteur le 01/01/2027 ; testé sur 3 sites avant adoption (voir `data/usage/chantiers/parcours-visiteur-test.md`) |
| 8 | — | approche 7 + dossier unique préparé par script, déroulé en 8 à 10 réponses, vérification en une commande, parcours étendu, décision sur chaque défaut de bords, liste commune « à vérifier », page de relecture, marqueur sans hooks (02/01/2027, demande du porteur ; testé sur 3 sites, voir `data/usage/chantiers/correction-approche-8-test.md`) |
| 5.1 | — | approche 5 + purge des anciens déploiements Vercel après chaque publication et clone complété avant publication ; décidée par le porteur le 30/11/2026 pendant test-3 (dérogation à la règle 1 « ne jamais modifier une version pendant une campagne ») et appliquée aux corrections lancées ensuite |

Détail et mesures : `data/usage/chantiers/configurations.json`, `data/usage/*PROTOCOLE*.md`, artefact de reporting.

## Faire évoluer une étape

1. Ne jamais modifier une version pendant qu'une campagne l'utilise : terminer ou arrêter la campagne d'abord.
2. Écrire le changement dans les fichiers de l'étape, puis ajouter une ligne à l'historique avec le **nouveau numéro
   d'approche** et mettre à jour le tableau « En vigueur ».
3. Mettre à jour le message de lancement concerné (`2-developpement.md` ou `3-correction.md`) et la ligne
   d'identification (« Approche : n ») pour que la mesure distingue l'ancienne et la nouvelle version.
4. Tester sur un seul restaurant avant une campagne.
5. Commit en français à l'impératif.

Cette procédure vaut pour les **agents** (ce qu'ils font, leurs modèles, leurs consignes de travail) : seul un tel
changement reçoit un nouveau numéro d'approche. Un changement de **process** autour des agents (publication, stockage,
mesure, conduite de campagne) se note dans « Changements de process » ci-dessous, sans nouvelle approche ; s'il touche les
messages de lancement, la ligne d'identification reste inchangée.

## Changements de process (sans nouvelle approche des agents)

| Date | Changement | Fichiers |
| --- | --- | --- |
| 20/11/2026 | **Publication** : seule la branche `publication` déploie (`vercel.json`) ; le développement ne publie plus (vérification locale) ; la correction publie une fois par restaurant (`scripts/publier.sh`, jamais de publication vide ni double) ; la session mère publie le lot en fin de campagne si quelque chose a changé. **Stockage** : budget `<budget-stockage>` et seuil, contrôlé au début et à la fin de campagne (`scripts/stockage.sh`). Cause : stockage Vercel (10 Go) saturé dans la nuit du 19 au 20/11 par ~350 pushes et des publications en double. | `vercel.json`, `CLAUDE.md`, `scripts/publier.sh`, `scripts/stockage.sh`, `agents/publication.md`, `2-developpement.md`, `3-correction.md`, `5-verification.md`, `parametres.md`, `campagnes/` |
| 30/11/2026 | **Stockage** (version correction A5.1) : Vercel conserve tous les déploiements (une copie complète de `dist/` chacun, aucune purge automatique) ; la règle du 20/11 limitait leur nombre (une publication par restaurant) mais pas leur cumul : 14 déploiements = 75 % des 10 Go pendant test-3, alors que `dist/` ne pèse que ~0,8 Go. Désormais `scripts/publier.sh` purge les anciens déploiements après chaque publication (`scripts/purger-deploiements.sh`, jeton API Vercel de l'environnement) ; la session mère purge aussi en fin de campagne. Le 30/11, purge : 13 déploiements supprimés, seul le déploiement en ligne gardé. Le même soir, le mode auto a refusé `publier.sh` (devenu destructeur) dans une session de correction : la session mère publie et purge à sa place ; autorisation permanente accordée par le porteur le 30/11 (`.claude/settings.json`, `permissions.allow` pour `publier.sh` et `purger-deploiements.sh`), valable pour les sessions lancées ensuite ; en cas de nouveau refus, la session mère publie et purge. | `scripts/publier.sh`, `scripts/purger-deploiements.sh`, `3-correction.md`, `5-verification.md`, `campagnes/README.md`, `CLAUDE.md` |
