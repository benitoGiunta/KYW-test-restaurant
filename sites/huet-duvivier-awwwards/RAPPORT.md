# Avocats Huet-Duvivier : variante awwwards

**Concept** : « Le fil », la transmission d'un cabinet familial, maillon après maillon. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (le trait est en CSS et SVG). Base `/huet-duvivier/awwwards/`.
**Lancer** : `scripts/q.sh huet-duvivier-awwwards-build pnpm build:site sites/huet-duvivier-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5356`.

## Jury
Non exécuté à cette passe : aucun score, aucune estimation. La skill `jury` (deux passes) reste à faire ; la relecture indépendante du workflow en tient lieu.

## Mesures
- Captures et audit (agent captures, avant corrections ; accueil, Matières, 404) : LCP mobile 1872 / 1876 / 872 ms, CLS 0, 60 images par seconde, aucun débordement, 0 erreur console, 0 requête échouée.
- Accueil (`report.json`) : `noHoverChange` vide, `reduced.hiddenText` 0, `reduced.moving` false, `settledMs` 2771, `loaderMs` null, `idleMotion` false (le repos s'arrête avant 5 s, choix écrit).
- Phase 3, après corrections : axe 0 violation, 0 erreur, 0 débordement, aucun texte sous 17 px, Tab et Maj+Tab sans focus masqué (320 : accueil, Cabinet, Mentions ; 390 : les 7 pages ; 900 : accueil, Cabinet, Matières ; 1440 : les 7 pages).
- `audit.mjs` : 0 FAIL, 2 WARN (robots.txt et sitemap cherchés à la racine de `dist/` ; le meta noindex est sur chaque page et `sitemap-index.xml` est dans le dossier du site). Page la plus lourde : Rendez-vous, environ 267 Ko.
- Contrôle métier : liens avocats.be en 200, 0 police tierce, protection des données présente, pied KYW à 17 px. ALERTE « préférentiel » jugée conforme : terme de l'annuaire, fiche de Me Duvivier seulement.
- Grep déontologie : « préférenti » (cas ci-dessus) et « expert » (mot « expertises » du cabinet, matière préjudice corporel).

## Corrigé à la phase 3
1. Matières : la phrase répétée cinq fois sous chaque matière est dite une fois sous le chapô.
2. Honoraires : le bloc « Aide juridique » était centré, hors de l'alignement de la page (`.wrap.prose`).
3. Nom du cabinet dans l'en-tête : le survol et le focus ajoutent un soulignement lilas (il ne changeait que de couleur).

## Points non résolus
- [jury] aucune note jury à cette passe.
- [survol] le survol du lien « Les avocates et l'histoire du cabinet » change la couleur et épaissit le soulignement ; l'outil le classe `colorOnly`.
- [OG] `og.jpg` montre un trait lilas court, pas le fil du hero ; texte et portrait sont à jour.
- [index] `pnpm index` non lancé : `dist/index.html` est partagé, à faire à la publication.

## Placeholders et hypothèses
Aucun placeholder sur le site. À confirmer avec le cabinet, sans rien afficher de ces réserves :
- Barreau : « Barreau de Namur-Dinant » (annuaire), « barreau de Namur » pour le fait daté de 1998.
- Responsabilité médicale attribuée aussi à Me Huet d'après la méta description du site.
- Statut « collaboratrice » repris du site, alors que l'annuaire donne un cabinet à son nom.
- Portrait de Me Huet recadré d'une photo avec des tiers : accord et portrait seul à demander.
- Non publiés par le cabinet : accès et PMR, assureur RC, tarifs, premier rendez-vous.

## Décisions de théâtre
Pas de loader (personne pressée), pas de GL, pas d'épinglage, pas de curseur suiveur. Repos : un nœud parcourt le fil puis s'arrête avant 5 s. Aucun accessoire retiré à cette passe.

## Leçons structurelles
Aucune.
