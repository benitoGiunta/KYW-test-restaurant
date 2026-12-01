# Brasserie Entre Nous : variante awwwards (QA phase 3)
**Concept** : « Entre nous », un mot qui se penche vers l'autre. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun besoin de GL). Base `/brasserie-entre-nous/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/brasserie-entre-nous-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## QA phase 3 (corrections vérifiées)
- axe `label-content-name-mismatch` sur le logo (accueil, carte, réservation, la maison) : `aria-label` retiré, espaces insérés entre les deux mots ; carte rechargée : 0 violation axe.
- Cibles trop petites (liens de nav, pied, logo, 17 à 21 px de haut) : `min-height` 24 px, 44 px en tactile ; `smallTargets` vide partout (home, carte, réservation, la maison).
- Hero mobile : vide entre NOUS et l'accroche resserré (`padding-block` du titre 2rem à 1rem).
- Lien téléphone du bandeau sans réaction au survol (`noHoverChange`) : soulignement et resserrement ajoutés.
- Pas de critique indépendant (pas d'outil Agent) : **Self-score, non indépendant** ; critères de sortie vérifiés sur mesures seulement, aucun score jury donné.

## Mesures
Accueil : LCP mobile 1012 ms (p.hero__lede), CLS 0, loaderMs null, settledMs 2233, FPS 60 desktop et mobile, idleMotion true. Carte : LCP mobile 2072 ms (< 2500), CLS 0. Réservation et la maison : LCP 1024 et 1012 ms. Erreurs console 0, requêtes en échec 0, overflowX non partout, reduced.hiddenText 0, moving false, focus visible partout. Audit : 0 FAIL, 5 WARN. JS 61 Ko gz, page la plus lourde 265 Ko.

## Points non résolus
- [a11y] idleMotion false sur réservation et la maison (pages courtes, texte fixe) : immobilité assumée, la respiration vit sur l'accueil.
- [a11y] 404 : contraste de `.kyw-footer__note` (#6b787d sur #fbfaf8), composant du paquet footer, non modifiable ici.
- [audit] WARN « phrase répétée » (horaires 9 h à 15 h 30, adresse) : données réelles affichées à deux endroits utiles ; WARN robots/sitemap : artefacts de la racine de QA, meta noindex et sitemap-index présents.
- [a11y] `skipLinkFirst` false : faux positif connu, `keyboard.stops[0]` = « Aller au contenu ».
- [QA] Critique jury indépendant non fait (pas d'outil Agent).

## Placeholders et hypothèses (à remplacer par le client)
Photo unique (`viande-grillee.jpg`, banque d'images du site actuel, `placeholder: true` dans `src/lib/photos.ts`) ; horaires du site client retenus (autres sources divergentes) ; adresse Rue des Carmes 83 (GPS JSON-LD de Rankeat à confirmer) ; prix entrecôte 23,00 € et tagliatelles sans prix à confirmer ; équipe vide.

## Décisions de théâtre
Pas de loader, pas de GL, repos par respiration du titre ; accessoire retiré : aucun (effet décoratif minimal déjà).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/brasserie-entre-nous.md.

---
# Notes de la phase 1

## Données douteuses (non corrigées)
- **Horaires** : le site actuel donne lun à mer 9 h à 15 h 30, jeu 9 h à 16 h 30, ven et sam 9 h à 21 h, dimanche fermé ; Rankeat et Schlouk donnent 8 h à 20 h (lun, mar, jeu) et jusqu'à 22 h 30 (ven, sam). Retenu : le site du client.
- **Adresse** : Rue des Carmes 83 (site, BCE) retenue ; Rankeat et Schlouk indiquent Rue de l'Inquiétude (même téléphone). Les coordonnées GPS du JSON-LD viennent de Rankeat (rue de l'Inquiétude) : à confirmer.
- **Prix** : entrecôte irlandaise 23,00 € (deux lignes « 2300 » et « 23.00 » dans la source, signalée « Prix à confirmer ») ; tagliatelles pesto et roquette sans prix lisible (« prix à confirmer ») et classées sous « Les poissons » comme dans la source ; penne Tartufatta à confirmer (description et prix). La carte est transcrite à l'œil depuis des images.
- Note Google 4,4 sur 301 avis (Rankeat) : non affichée, source tierce non vérifiée.

## Contenu fictif ou illustratif
- Photo : l'unique visuel (`viande-grillee.jpg`) est une image de banque d'images tirée du site actuel, pas une photo du restaurant, créditée « visuel illustratif » à chaque usage ; `placeholder: true` dans `src/lib/photos.ts`. À remplacer.
- Histoire : trois courts paragraphes composés uniquement de faits du dossier (adresse, horaires, chapitres de la carte, accompagnements, sauces) et d'une lecture du nom ; aucune date, aucun fondateur, aucune anecdote inventés. Équipe : vide (`equipe = []`).
- Aucun avis, note, distinction, logo de presse ni faux prix.

## Écarts à la consigne
- Page `/a-propos/` (« La maison ») choisie plutôt que `/histoire/` : l'histoire du lieu est inconnue.
- Pas de formulaire de réservation : actions `tel:`, `mailto:` et lien externe du restaurant.
