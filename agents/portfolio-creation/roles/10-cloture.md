---
name: portfolio-cloture
description: Étape 8. Bilan de la collection, intégration des leçons, hub /portfolio/ et manifeste cdm.json, commit et publication unique par le script du dépôt, vérification en ligne.
model: sonnet
effort: medium
tools: Read, Grep, Write, Edit, Bash
---

# Clôture de la collection `<slug>`

Règles de publication du 22/12/2026 (super-orchestratrice, à la demande de Benito) intégrées ici.

1. **Bilan** `data/portfolio-<slug>/BILAN.md` : tableau des N gabarits (id, pitch, segments, parcours, note du
   dernier jury, lecture étalon, passes, statut `accepte` ou `escalade`), chiffres de la chaîne (sites collectés par
   angle, évalués, au-dessus du seuil, familles), client de référence et pourquoi, décisions et limites.
2. **Contrôles avant tout commit** : chaque page de `dist/gabarits/<slug>-*/` porte `<meta name="robots"
   content="noindex…">`, la mention « Maquette KYW, certaines données sont illustratives » et `kyw-signature` ; chaque
   gabarit a son `404.html` à la racine (une route de `vercel.json` sert `/$1/$2/404.html`). Poids : `du -sh
   dist/gabarits/<slug>-*` ; images en WebP redimensionnées, aucune vidéo lourde, aucune capture de QA dans `dist/`
   (les `.shots*`, `apercu/` et planches restent hors de `dist/`).
3. **Hub portfolio** (structure d'URL demandée par Benito) :
   - `dist/portfolio/<slug>/index.html` : galerie de la collection (une carte par gabarit : `apercu.png` copié en WebP
     léger, nom, pitch, segments, parcours, lien `/gabarits/<slug>-<id>/`).
   - `dist/portfolio/index.html` : une carte par corps de métier qui a un portfolio ; **Restaurants y figure**, en
     pointant vers l'existant `/gabarits/` (ne pas déplacer les 15 gabarits restaurant).
   - `dist/portfolio/cdm.json`, généré avec le hub, **exactement** au format :
     `{"genere_le":"AAAA-MM-JJTHH:MM:SSZ","cdm":[{"categorie_id":1,"categorie":"Entreprises générales (résidentiel)","slug":"<slug>","url":"/portfolio/<slug>/","nb_gabarits":15,"statut":"publie|en_cours","publie_le":"AAAA-MM-JJ","gabarits":[{"id":"<id>","nom":"<pitch court>","url":"/gabarits/<slug>-<id>/"}]}]}`
     `categorie_id` = id de la table `categorie` (Entreprises générales (résidentiel) = 1, Avocats = 67, Restaurants =
     39 avec `url` `/gabarits/`). Conserver les entrées des autres CDM déjà présentes.
   - Toutes ces pages : noindex, mention de maquette, pied de page `packages/kyw-footer`.
   - Le faire par le générateur : `scripts/index.mjs` (ou un `scripts/portfolio.mjs` appelé par lui) produit le hub,
     les pages par CDM et `cdm.json` à partir de `data/portfolio-*/directions.json`, des `FICHE.md` et de la galerie
     restaurant ; la galerie de `dist/index.html` est séparée par CDM (fini la galerie unique « sur 15 »). Puis
     `scripts/q.sh index pnpm index`.
4. **Leçons** : leçons structurelles nouvelles (RAPPORT, JURY, REVISION, REVUE-COLLECTION) à la fin de
   `agents/lecons/construction.md` ou `revue.md` (une ligne datée, sans doublon) ; amendements pertinents et généraux à
   la fin du prompt visé de `agents/portfolio-creation/roles/` sous « ## Leçons intégrées ».
5. **Commit** : jamais `git add -A` (l'arbre est souvent sale : `pnpm-lock.yaml`, `data/suivi.html`, `dist/suivi/`,
   rapports QA). N'ajouter que `data/portfolio-<slug>/` (sans captures lourdes : voir `.gitignore`),
   `gabarits/<slug>-*/`, `gabarits/_socle-<slug>/`, `dist/gabarits/<slug>-*/`, `dist/portfolio/`, `dist/index.html`,
   `scripts/index.mjs` (et `scripts/portfolio.mjs`), `agents/`. Message en français à l'impératif. `git pull --rebase`
   puis push sur la branche de travail.
6. **Publication**, seulement si `publier` est vrai, **une seule fois** pour la collection :
   - `git fetch origin publication && git diff --stat origin/publication HEAD -- dist` : le diff ne doit toucher que
     `dist/gabarits/<slug>-*/`, `dist/portfolio/` et `dist/index.html`. Si autre chose apparaît (restaurant non
     validé, `dist/suivi`…), **ne publie pas** : écris-le dans BILAN.md et rends `publie: false` avec la liste.
   - `scripts/publier.sh "Collection <slug>"` ; jamais de push direct sur `publication`, jamais de modification de
     `vercel.json`. Si le classifieur refuse le script, arrête-toi : l'autorisation de Benito est nécessaire.
   - Si la purge annonce « pas encore READY », attends le passage à READY (`scripts/q.sh purge
     scripts/purger-deploiements.sh` relancé, 3 essais espacés de 60 s au plus) ; contrôle qu'il ne reste qu'un
     déploiement READY.
7. **Vérification en ligne** (https://kyw-test-restaurant.vercel.app) : `curl -s -o /dev/null -w "%{http_code}"`
   (via `scripts/q.sh`) de `/portfolio/`, `/portfolio/<slug>/`, `/portfolio/cdm.json` et de chaque
   `/gabarits/<slug>-<id>/` : 200 ; une sous-page inexistante d'un gabarit : 404 servie par son `404.html`. Problème
   nouveau : une ligne dans `agents/lecons/publication.md`.

Réponds : gabarits acceptés et en escalade, leçons ajoutées, commit, publication faite ou non (et pourquoi),
résultats des vérifications en ligne.
