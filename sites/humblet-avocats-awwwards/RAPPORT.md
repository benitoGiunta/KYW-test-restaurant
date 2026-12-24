# Cabinet d'avocats Humblet : variante awwwards
**Concept** : « Prenez place », la quatrième chaise est celle du visiteur. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (décision de concept). Base `/humblet-avocats/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/humblet-avocats-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Score (passe unique, Self-score, non indépendant)
Aucun outil `Agent` : pas de critique neuf, les deux passes exigées ne sont pas faites.
| Critère | Score | Preuve |
|---|---|---|
| Design | 7,2 | photo réelle des trois chaises, typographie nette (capture accueil 1440) ; pages intérieures plus sages |
| Usability | 8 | numéro visible partout, registre des matières, cibles corrigées |
| Creativity | 7 | verbe « prendre place » tenu (voiles, rideau, chaise tracée), sobre |
| Content | 8 | contenu réel et complet (CV, barème, horaires) |

Critique pondéré environ 7,4 ; estimation jury « environ 8,5 » (critique + 1,1), à prendre avec prudence (auto-notation). Sem/SEO, Anim, A11y, WPO, Responsive, Markup : non notés, voir mesures.

## Mesures
LCP mobile 1280 ms, CLS 0, loader aucun, settledMs 2343, 60/60 FPS, axe 0 violation sur l'accueil, débordement 0 (7 pages à 390 px), 0 erreur console, 0 requête échouée, audit 0 FAIL / 1 WARN.

## Corrections de cette passe
- Noms sous la photo visibles au premier écran à 1440x900 et 1280x720 (pas à 1920x1080, bas à 1104 px) ; recalés sous les chaises.
- Survols et focus sur la marque et le numéro d'en-tête ; cibles tactiles des liens agrandies.
- Note du pied KYW assombrie (contraste 4,36 sur la 404).
- Libellés des boutons du rendez-vous différenciés par lieu (phrase répétée).
- Accessoire retiré : le grand « Prenez place. » du pied.

## Points non résolus
- [audit] « no sitemap » : la racine de QA n'a pas de `/sitemap.xml` ; `sitemap-index.xml` existe et est lié.
- [clavier] `skipLinkFirst` faux : le détecteur ne lit que le libellé ; « Aller au contenu » est bien le premier arrêt.
- [cibles] mentions à 390 px : une adresse e-mail en ligne dans une phrase (exception WCAG 2.5.8).
- [jury] pas de critique indépendant ; pour monter : une composition plus affirmée sur les pages intérieures, des noms alignés au premier écran en 1920.

## Placeholders et hypothèses
Aucun placeholder. Horaires : ceux de la page du cabinet (le JSON-LD du site d'origine dit autre chose). TVA, assureur RC : non publiés, non affichés. « Success fee » et barème repris du site du cabinet.

## Décisions de théâtre
Pas de loader (personne pressée, la photo est le LCP), pas de GL, immobilité au repos.

## Leçons structurelles
Voir `data/usage/avocats-1/lecons-proposees/humblet-avocats.md`.
