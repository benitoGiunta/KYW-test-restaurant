# La Dolce Vita (Pizzeria de Boninne) : variante awwwards
**Concept** : « la bouche du four », une arche de brique qui grandit au défilement et une porte de four pour les transitions. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : le concept se joue en CSS et GSAP). Base `/pizzeria-de-boninne/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/pizzeria-de-boninne-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés en phase de test : aucun critique neuf ni passe jury lancés (outil Agent absent, budget de réponses). Aucun score ne peut être affirmé. Preuves mesurées seulement, ci-dessous.
## Mesures (passe finale, accueil)
LCP mobile 1048 ms, CLS 0, loaderMs null, settledMs 2480, FPS 60 desktop (GPU logiciel) et 60 mobile bridé, axe 0 violation (16 contrastNeedsReview non relus à l'œil), overflow aucun, idleMotion true, 0 erreur console, 0 requête échouée, texte caché en mode réduit 0, mouvement réduit false. Audit : 0 FAIL, 2 WARN. Poids : page la plus lourde 233 Ko, JS 60 Ko gz, aucune police ttf/otf.
## Points non résolus
- [audit] WARN adresse répétée sur /reservation/ : adresse du pied de page et du bloc réservation, donnée réelle utile aux deux endroits, laissée.
- [audit] WARN sitemap : l'audit sous `base` ne le trouve pas à la racine ; `sitemap-index.xml` est bien produit dans dist (faux positif connu). robots.txt : justifié par meta noindex.
- [a11y] 16 `contrastNeedsReview` sur l'accueil et 4 sur la carte non relus à l'œil.
- [jury] Pas de score critique, deux passes jury non faites. Hovers (`--hovers 0`), clavier et pages histoire/réservation non recapturés en phase 3 (seule l'accueil l'a été).
- [og] og.png est un recadrage du hero : nom, plat et lieu lisibles, mais le bouton principal est coupé en bas.
## Corrections de la phase 3
- og.png créé (278 Ko), lié par les balises OG : FAIL audit supprimé.
- Phrase d'accroche répétée entre le hero et le pied de page : retirée du pied (SiteFooter.astro).
- Contraste « 404 » signalé par l'agent captures : réponse brute de serve.mjs, pas 404.html (voir leçons communes), non corrigé.
## Placeholders et hypothèses (à remplacer par le client)
À faire confirmer : horaires (mardi à samedi 12 h à 14 h et 18 h à 22 h, fermé lundi et dimanche), jours fériés « fermé le midi » (non relu contre le dossier dans cette passe), formulaire de réservation du restaurant. Le nom « La Dolce Vita » vient des données. Liste exhaustive des `placeholder: true` de `src/data/site.ts` non relue dans cette passe.
## Décisions de théâtre
Pas de loader (loaderMs null), pas de GL ; repos réglé par amplitude de dérive 0,25 %. Passe « retirer un accessoire » non faite.
## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/pizzeria-de-boninne.md.
