# ETAT · terrasses-du-prince-legacy · phase 1 (construction-1)

## Fait
- Audit (AUDIT.md), deal Solstice 1/3, draw 6d3482, scaffold, stamp, comp (2 comps, c1 choisie), DESIGN.md (Picks, Approche, Thème, Composants, Sur-utilisation points 1 à 6).
- 6 pages statiques : `/`, `/la-carte/`, `/menu-fete-a-emporter/`, `/job/`, `/contact/`, `/404`. Données réelles dans `src/data/site.ts` et `src/data/carte.json` (issu de donnees.json, typographie corrigée). Photos du client en WebP dans `public/photos/`, PDF de la carte dans `public/carte-26-novembre.pdf`.
- Build OK (`pnpm build:site sites/terrasses-du-prince-legacy`), pied KYW, noindex et mention présents sur les 6 pages (grep).
- Entrée du journal `.hallmark/log.json`.

## Reste (phases 2 et 3)
- Rendu navigateur et `sloplint --render` (non fait : hors phase 1), planche de captures desktop/375, contrôle des 5 points : hero 1280x800, hauteur du hero sous la nav, Switcher, Schedule, pied.
- Phase 2 : nav mobile (aujourd'hui une rangée défilante), états des boutons (:disabled), formulaire de contact, un reveal éventuel, jour courant déjà scripté.
- Comp : recapturer c1 dans son propre dossier (`--out` distinct) si on veut la preuve image.
- RAPPORT.md, Sweep, revue.

## Décisions et hypothèses
- Restaurant exploité à Gembloux (avenue des Combattants 95), pas le siège BCE de Namur (dossier.md).
- Hero : Poster conservé (le tirage disait Index) ; nav slab, pied mast, Switcher après le hero repris du tirage.
- Logo du client non repris : nom en Yeseva One en direct (le logo clair est illisible, point faible du dossier).
- Popup des menus de fête supprimé (`dropped`), remplacé par la bande brune `#fetes`.
- Horaires : lundi à dimanche midi et soir, samedi midi fermé ; seule la mention du site d'origine est prouvée. Les autres jours de fermeture sont à confirmer (hypothèse : ouvert tous les jours sauf samedi midi).
- Menus de fête : année du retrait non indiquée (millésime à confirmer) ; bouton « Commander » renvoie vers la page du site d'origine (commande en trois étapes non reproduite).
- Page Job : contenu du site d'origine non extrait, slot `.fill` (« Offres en cours : à compléter par le restaurant ») ; formulaire de contact : champs supposés (nom, e-mail, message), `data-endpoint=""`.
- Fêtes patronales : lien externe vers le flipbook d'origine (contenu non extrait).
- Avis resto.be (9,1/10, extraits), presse, histoire des propriétaires : non utilisés dans cette phase (rien d'inventé, rien de repris).
- Aucun lissage : `hallmarkSlots` non ajouté (pas de remplacement de photo prévu).
- Fonts via Google Fonts (lien Build hint), pas d'auto-hébergement.
- `sites/_test-legacy` absent : `astro.config.mjs` copié de `sites/bayti-legacy`.
- Slots `.fill` : 1 (page Job). Données illustratives marquées : aucune.
