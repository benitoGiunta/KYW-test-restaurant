# ETAT · grains-de-folie-legacy · construction-1 (phase 1 sur 3), 2026-12-18

## Fait
- Audit (`AUDIT.md`), approche, deal 3/3 (Broadside), draw `ded605` (forme remplacée, voir DESIGN.md), scaffold, stamp et critique en tête de `page.css`, `comp.md`, `DESIGN.md` (Picks, Approche, Thème, Composants, Sur-utilisation).
- Contenu : `src/data/site.ts` (faits de dossier.md et donnees.json seulement).
- Huit pages statiques : `/`, `/a-propos/`, `/formules/`, `/salles/`, `/concepts/`, `/contact/`, `/devis/`, `404`. Nav, clôture et KywFooter sur chaque page ; `noindex` partout.
- Build OK (`scripts/q.sh legacy-build pnpm build:site sites/grains-de-folie-legacy`) → `dist/grains-de-folie/legacy/`.

## Reste (phases 2 et 3)
- QA navigateur : captures desktop et 375, `sloplint --render`, ajustement `.fit` (script inline, à mesurer une fois les polices Google chargées ; hors ligne la police de secours Impact fausse l'ajustement), vérifier le hero à 1280 x 800.
- Nav : barre qui se rétracte (draw), états complets des contrôles, états du formulaire (succès, erreur), un reveal au plus.
- Photos : 7 sur 33 utilisées (hero, 5 formules, 2 concepts, concepts dupliqués sur l'accueil) ; décider si une galerie ou des légendes plus riches sont voulues. Les portraits d'équipe sont écartés (identité à confirmer).
- Sweep gates § 5, revue, RAPPORT.md, entrée finale de `$LOG`, `pnpm index`, commit de `dist/`.

## Décisions et hypothèses
- Traiteur sans carte ni horaires : pas de Carte ni de Schedule ; l'Index des cinq formules en tient lieu, prix « sur devis » en placeholder. Horaires non affichés (aucune donnée).
- Adresse principale : siège BCE Namur ; adresse du site actuel (Ciney) et second téléphone (+32 497 02 13 46) listés à confirmer. Téléphone principal : celui du site (+32 490 11 25 52).
- Aucune année d'ancienneté affichée (2022, 2023, « 20 ans », « 30 ans » se contredisent).
- Références clients : noms en texte, étiquetés « cités sur le site actuel » (pas de mur de logos) ; à vérifier.
- Blog et Job (menu d'origine) : `dropped`, sans contenu dans le dossier ; à signaler au rapport.
- Formulaire de devis : `data-endpoint=""`, n'envoie rien, lien vers le devis du site actuel.
- Polices : lien Google Fonts (Build hint de Broadside), pas d'auto-hébergement en phase 1.
- Photos : les photos du client gagnent ; `webp` repris de la variante portfolio (`public/photos/`), duotone encre par CSS (base.css du thème).
- Comp : `capture.mjs` n'a rendu qu'un écran ; choix c1 par raisonnement.
- sloplint sur `dist/` statique signale FAIL 26a/34 (CSS externe non lu) : faux positifs prouvés par grep dans `_astro/*.css`. Waive 8 et 23 écrits au stamp.
- `sites/_test-legacy/` (référencé par commun.md pour `astro.config.mjs`) n'existe pas : config copiée de `sites/bayti-legacy/`.
