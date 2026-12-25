# Wallaw : variante awwwards

**Concept** : le signe du cabinet (carré, sourire, deux couleurs) devient la règle du site, et le sourire se remet d'équilibre. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : la forme est plate, rien à simuler). Base `/wallaw/awwwards/`.
**Lancer** : `scripts/q.sh wallaw-awwwards-build pnpm build:site sites/wallaw-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5796`.

## Scores (Self-score, non indépendant, une seule passe)
Notation faite par l'agent de construction sur les captures, sans critique neuf ni skill jury complète (pas d'outil Agent, budget de réponses). Le regard indépendant reste celui du relecteur.

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7 | grille nette, palette du logo ; pages intérieures très typographiques |
| Usability (30 %) | 8 | téléphone au premier écran de 320 à 1366, ancres, menu au clavier |
| Creativity (20 %) | 6,5 | le sourire en équilibre porte l'idée, discrète hors de l'accueil |
| Content (10 %) | 7 | textes du cabinet uniquement |
| Sémantique/SEO, Anim, A11y, WPO, Responsive, Markup | 8, 7, 8, 9, 8, 8 | mesures ci-dessous |

Critique pondéré 7,2 ; estimation jury « environ 8,3 » (critique + 1,1, peu fiable en auto-notation). Sous 8 : Design et Creativity ; ce qui les ferait monter : une présence du sourire sur les pages intérieures et des portraits homogènes en haute définition.

## Mesures
- LCP mobile : accueil 1024 ms, Matières 1848 ms ; CLS 0,007 et 0 ; loader : aucun.
- FPS 60 desktop, 59 et 57 mobile bridé ; settledMs 2563 et 2244.
- axe sérieux 0 ; débordement horizontal 0 (toutes pages, et 8 largeurs de 320 à 1366 sur l'accueil) ; mouvement réduit : 0 texte caché.
- Audit : 0 FAIL, 7 WARN. Phrases répétées sur `/cabinet/` : chaque fiche d'avocat porte ses propres faits (assumé). Sitemap : `sitemap-index.xml` présent sous la base ; robots.txt : meta noindex sur chaque page.
- Contrôle métier : 0 ALERTE ; lien du code de déontologie en 200 ; 0 police tierce. Grep § 9 : une seule occurrence, l'intitulé publié « Diplôme d'études spécialisées ».
- Formulaire sans JavaScript : bouton désactivé, URL inchangée, noscript présent.
- Lighthouse : non lancé.

## Corrections de la phase 3
- Mentions au bureau : « Règles professionnelles » débordait de sa colonne (colonne de titre portée à 4/12).
- 320x568 : l'adresse passait sous le premier écran (elle précède les boutons sur les petits téléphones courts).
- Formulaire : « ? » seul à la ligne et légende décalée.
- 404 : titre collé au texte.
- En-tête : la marque n'avait pas d'état de survol.

## Points non résolus
- [captures] Les liens « Aller au contenu » visibles au milieu de certaines captures pleine page après défilement sont un artefact : hors écran à l'affichage normal.
- [preuve] Contraste, clavier et survols des pages Cabinet, Honoraires, Rendez-vous et Mentions : pas de passe `shoot.mjs` propre, seulement captures, débordement, texte caché, corps de texte et console.
- [déontologie] Grep et contrôle métier ne remplacent pas la relecture des couples avocat et matière.

## Placeholders et hypothèses (à confirmer par le cabinet)
Aucun placeholder ni contenu inventé. Hypothèses : barreau de Namur-Dinant (annuaire) ; mention « stagiaire » non reprise ; honoraire de résultat présenté seulement en complément d'un honoraire de base (le site actuel le présente comme autonome) ; numéro d'article du Code judiciaire cité par le cabinet non repris ; lien actuel de Me Bothy et Me Embrechts avec Wallaw à vérifier avant tout envoi.

## Décisions de théâtre
Pas de loader (on vient pour appeler), pas de GL, pas de suiveur de curseur. Repos : une oscillation amortie finie en moins de 5 s. Accessoire retiré : le suiveur et le loader, jamais construits ; aucun effet supplémentaire coupé en phase 3.

## Leçons structurelles
Voir `data/usage/avocats-2/lecons-proposees/wallaw.md`.
