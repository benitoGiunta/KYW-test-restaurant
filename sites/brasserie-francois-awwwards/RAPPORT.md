# Brasserie François : variante awwwards
**Concept** : « La coupe » : le niveau (étage, salle, terrasse) pilote le repère fixe, l'en-tête et les couleurs. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : la photo et la typographie portent le concept). Base `/brasserie-francois/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/brasserie-francois-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : l'outil Agent n'était pas disponible dans cette passe (phase de test, 40 réponses). Aucun score indépendant. Auto-notation, non indépendante, estimée d'après les captures : Design 7,5, Usability 8, Creativity 7,5, Content 8. À re-noter par `/jury` avec un critique neuf.

## Mesures (passe finale, serveur de QA `.qa-root`)
- Audit : 0 FAIL, 1 WARN (sitemap : faux positif sous `base`, `sitemap-index.xml` présent et `robots.txt` du dépôt ; robots de QA ajouté).
- Accueil : LCP mobile 2232 ms (img), CLS 0, settledMs 2513, FPS 60/60, axe sérieux 0, 0 erreur console, 0 requête échouée, pas de débordement, `noHoverChange` vide, `smallTargets` vide, reduced : 0 texte caché, immobile.
- Réservation et 404 : axe 0, LCP 1000, CLS 0, pas de débordement, `smallTargets` vide.
- Poids : page la plus lourde ~537 Ko, JS 61 Ko gz, aucune police ttf/otf, aucune image > 500 Ko (à confirmer sur la photo hero, 394 Ko cumulés).
- Meta robots présent sur toutes les pages (`grep -L` vide).

## Corrigé dans cette passe
- axe `label-content-name-mismatch` (marque de l'en-tête) : `aria-label` retiré, le nom visible suffit.
- Méta-description de l'accueil ramenée à 148 caractères.
- Phrase répétée sur la réservation reformulée (« La restauration fait une pause de 15 h à 18 h »).
- Liens de texte inline : zone de clic >= 24 px (`inline-block`, padding compensé).
- Lien de marque : survol ajouté (soulignement, rotation du sigle).
- Repos : câble 16 px/s, symbole oscillant de 6 px (visible, mesuré en direct : `--fil` 48,9 puis 72,9 px).

## Points non résolus
- [a11y/clavier] `skipLinkFirst` false : faux positif connu (regex anglaise ; `keyboard.stops[0]` = « Aller au contenu »).
- [theatre] `desktop.idleMotion` false : le seuil de pixels de `shoot.mjs` ne voit pas un repère de 1 rem ; mouvement confirmé par mesure directe et capture différente. Un mouvement plus large du décor le ferait passer.
- [hover] `colorOnly` « Réserver une table » : le remplissage monte de l'or au crème (traitement réel, lu sur h-01-rest/hover), classé couleur par le script.
- [capture] la 404 de la passe build était la page de repli de l'outil, non celle du site ; la 404 du site a été re-captée (axe 0).
- [jury] Pas de critique neuf (voir plus haut). Pas de passe 2.
- [contraste] `contrastNeedsReview` 8 à 36 sur l'accueil : non relus un par un ; or #d4ab52 sur bordeaux à vérifier.

## Placeholders et hypothèses (à remplacer par le client)
- Aucun `lorem`, `example.com` ni TODO. `site.ts` signale ses compléments `placeholder: true` (à lister avec le client). Photos : celles du restaurant. Horaires et prix issus du dossier de recherche.
- Hypothèse : niveau « terrasse » affiché sur la carte et le calendrier.

## Décisions de théâtre
Pas de loader, pas de GL, pas de suiveur de curseur. Accessoire retiré : non fait dans cette passe (aucun effet décoratif superflu identifié ; l'aperçu au curseur de l'index de la carte avait déjà été écarté).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/brasserie-francois.md.
