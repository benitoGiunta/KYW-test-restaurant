# Avocats Evrard : variante awwwards

**Concept** : « De quel côté de la ligne êtes-vous ? » : le marquage routier sépare la personne poursuivie de la victime. **Stack** : Astro 5, GSAP, Lenis, sans OGL (le concept est typographique). Base `/evrard-avocat/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/evrard-avocat-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4477`.

## Scores (Self-score, non indépendant : aucun critique neuf disponible dans cet agent)

| Critère | Score | Preuve |
|---|---|---|
| Design | 7,5 | Hero typographique, panneaux d'adresses, deux voies ; intérieures sobres |
| Usability | 8,5 | Appel et adresses au premier écran, 0 débordement de 320 à 1440 |
| Creativity | 7,5 | Ligne axiale et transition « changement de voie » |
| Content | 7,5 | Tout sourcé sur les sites du cabinet, peu de matière sur honoraires et cabinet |
| Sémantique/SEO | 8 | JSON-LD, sitemap, titres uniques, noindex voulu |
| Animation | 7,5 | Reveals, survols par rôle, écoulement au repos |
| Accessibilité | 8,5 | 0 violation axe sérieuse, réduit sans texte caché |
| Performance | 9 | LCP mobile 1980 ms, 204 Ko |
| Responsive | 8,5 | Contrôles 1440, 1024, 390, 320 |
| Markup | 8 | Landmarks, listes, formulaire étiqueté |

Pondéré environ 7,7 ; jury estimé environ 8,8 (critique + 1,1), estimation faible car auto-notée. Lecture de l'idée par un tiers : non mesurée.

## Mesures (passe finale, accueil)

LCP mobile 1980 ms (texte), bureau 464 ms ; CLS 0,002 / 0,004 ; pas de loader ; settledMs 2343 ; 60 fps ; axe : 0 violation, 14 contrastes « à revoir » (aucun défaut vu à l'œil) ; aucun débordement ; idleMotion true ; audit 0 FAIL, 1 WARN.

## Corrections de la phase 3

- Panneaux des deux adresses au premier écran (vide à droite du titre, adresses absentes du premier écran mobile).
- Survol des matières et des panneaux du pied rendu visible (décalage, couleur, fond).
- Cibles de 42 px (e-mail, téléphone, adresses) portées au-delà de 44 px.
- `og.png` recomposé depuis le nouveau hero.

## Points non résolus

- [audit] « no sitemap » : l'audit cherche `sitemap.xml` ; `sitemap-index.xml` existe et est lié.
- [clavier] `skipLinkFirst` false : faux négatif, le premier arrêt est « Aller au contenu » (le script attend « skip »).
- [capture] La 404 de QA-build.md était celle de la racine de `dist/`, pas celle du site ; la 404 du site (« Sortie de route ») a été vérifiée à part.
- [cibles] « Réalisé par » (composant KywFooter partagé) mesure 24 px de haut : non modifiable ici.
- [jury] Passes avec critique indépendant à faire ; pour monter : une photo réelle du cabinet et de Maître Evrard, et davantage de texte publié sur la méthode et le premier rendez-vous.
- [non refait] Capture complète, clavier et survols automatiques non relancés sur les pages intérieures après correction (contrôle ciblé et axe seulement).

## Placeholders et hypothèses

Aucun placeholder. Seule mention illustrative : celle du pied KYW. À confirmer avec le cabinet : titre de spécialiste (affirmé par ses sites, non recoupé à l'annuaire), barreau d'inscription et langues (non prouvés, donc absents), deux numéros BCE (personne physique et SRL), photos (banque d'images reprises de ses sites, jamais attribuées à une personne).

## Décisions de théâtre

Pas de loader, pas de GL, pas de suiveur de curseur, pas d'épinglage. Repos : écoulement lent du marquage sur l'accueil.

## Leçons structurelles

Voir `data/usage/avocats-1/lecons-proposees/evrard-avocat.md`.
