# Cabinet d’avocats Bouvier : variante awwwards

**Concept** : le cabinet raconté par ses trois adresses (plaques de rue jusqu’au 40). **Stack** : Astro 5, GSAP, Lenis, sans OGL (rien dans le concept ne l’exige). Base `/bouvier-avocats/awwwards/`.
**Lancer** : `scripts/q.sh bouvier-avocats-awwwards-build pnpm build:site sites/bouvier-avocats-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4656`.

## Scores (Self-score, non indépendant)
Une seule passe, à partir des captures ; la skill `jury` n’a pas été déroulée et aucun critique neuf n’a noté le site.
| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | planches accueil et intérieures : système cohérent, pages intérieures sobres |
| Usability (30 %) | 8 | téléphone au premier écran, 0 focus caché à 390, 900, 1440 |
| Creativity (20 %) | 7 | la plaque et le trajet ; peu présents hors accueil et pied |
| Content (10 %) | 8 | faits sourcés, aucun texte illustratif |
| Sémantique/SEO, Animation, Accessibilité, Performance, Responsive, Balisage | 8, 7,5, 8,5, 8, 8, 8 | axe 0, LCP 2168 ms, CLS 0, audit 0 FAIL |

Pondéré : 7,6. Design et Creativity sous 8 : il faudrait un traitement propre aux plaques sur les pages intérieures et une composition plus tendue des listes (matières, honoraires).

## Mesures (passe finale, accueil)
LCP mobile 2168 ms, CLS 0, loader aucun, settledMs 2434, 60 fps bureau, 59 fps mobile, axe 0 violation, pas de débordement, `noHoverChange` vide, `colorOnly` 2 (faux positifs), `idleMotion` false (voulu), audit 0 FAIL et 4 WARN.

## QA de la phase 3
- Corrigé : cible du lien « Lire l’histoire du cabinet » (44 px) et son survol ; survol et focus de la marque ; « BOUVIER » réduit en paysage (844x390), les boutons restaient très loin sous le pli.
- Vérifié : cabinet, honoraires, rendez-vous, mentions à 390 et 1440 ; Maj+Tab depuis le pied sur 6 pages à 390, 900, 1440 (0 focus caché) ; nom, adresse, téléphone au premier écran à 320, 360, 844x390, 1024x700 ; sans JavaScript le bouton du formulaire reste désactivé.
- Contrôle métier (avant les retouches de style, qui ne touchent aucun texte) : aucune ALERTE.

## Points non résolus
- [jury] pas de critique indépendant ni de seconde passe : `/jury` à relancer par le relecteur.
- [paysage] à 844x390, les boutons de l’accueil restent sous le premier écran (l’en-tête prend 112 px).
- [audit] 2 « phrase répétée » sur `/matieres/` (sommaire puis titre) ; « no robots.txt » et « no sitemap » viennent de la racine servie (noindex par meta, `sitemap-index.xml` présent).
- [shoot] `skipLinkFirst` false : faux négatif sur « Aller au contenu ».

## Placeholders et hypothèses (à confirmer par le cabinet)
Aucun placeholder sur le site.
- Statut de Henri Lesne ; Lise Roiseux absente de l’annuaire (écrite « avocate », sans barreau).
- La page de présentation du site actuel dit « 2 collaborateurs » ; les fiches en présentent 3.
- Photo 14 du site actuel avec des dossiers visibles (non reprise) ; TVA et article 459 sur le site actuel (non repris).

## Décisions de théâtre
Pas de loader (le public vient appeler), pas de GL, un reflet unique au repos puis immobilité. Accessoire retiré : aucun en phase 3.

## Leçons structurelles
Aucune nouvelle.
