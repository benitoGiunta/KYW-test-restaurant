# Boplaw Avocats : variante awwwards

**Concept** : le trait du B, chaque titre est à cheval sur une ligne de partage, blanc au-dessus, bleu au-dessous.
**Stack** : Astro 5, GSAP, Lenis, sans OGL ni loader. Base `/boplaw/awwwards/`.
**Lancer** : `scripts/q.sh boplaw-awwwards-build pnpm build:site sites/boplaw-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 6051`.

## QA (phase 3, 24/12/2026)

- 7 pages (404 comprise) capturées en pleine page à 1440 et 390 : aucun débordement, un h1 par page, aucune erreur console ni réponse 400 ou plus.
- Audit : 0 FAIL, 3 WARN justifiés. « Avocat associé au barreau de Namur-Dinant. » répété 4 fois : mention factuelle de chaque fiche. « no robots.txt » et « no sitemap » : audit lancé sous le préfixe du site ; chaque page porte le meta noindex et `sitemap-index.xml` est présent et lié.
- Contrôle métier : 0 ALERTE, liens déontologie et aide juridique en 200, aucune police tierce. Le script ne repère que le signe « € » : les montants du site, écrits « euros », ont été comparés à la main à la page source des honoraires (65, 90, 110 à 150, première consultation 50) et sont conformes, sur la seule page Honoraires.
- Formulaire : bouton inactif sans JavaScript ; avec JavaScript, « Zoé & fils » passe encodé dans le `mailto:`, rien n'est envoyé au serveur.
- Corrigé : le grand numéro de téléphone avait un survol presque invisible (filet de 2 px à 3 px) ; il passe à 7 px (`src/styles/site.css`, mesuré au navigateur).
- Grep déontologie (§ 9) sur le dist : aucune occurrence. Meta robots et mention KYW sur toutes les pages.
- Captures « captures » : LCP mobile 0,9 à 1,0 s, CLS 0, 60 images par seconde (rendu logiciel), mouvement réduit sans texte caché, aucune violation axe sérieuse. JS 61 Ko compressés, accueil environ 784 Ko.

## Score jury

**Auto-notation, non indépendante**, faite sur les captures, sans passer par la skill jury ni critique neuf. Les deux passes prévues par la phase 3 n'ont pas été faites : le regard indépendant reste celui du relecteur.

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7 | Titres coupés et portraits en demi-disque cohérents ; pages intérieures en listes longues et régulières |
| Usability (30 %) | 8 | Téléphone au premier écran, menu au clavier, aucun débordement |
| Creativity (20 %) | 7 | Le trait est une idée lisible, peu renouvelée d'une page à l'autre |
| Content (10 %) | 8 | Textes du cabinet, tarifs avec leurs conditions |

Pondéré : 7,4. Aucun accessoire retiré pendant cette phase.

## Points non résolus

- [design] Matières et fiches avocats : rythme répétitif. Une composition propre à quelques matières le romprait.
- [design] 404 au téléphone : titre petit, la coupe le rend moins net que les autres titres.
- [données] Le droit pénal est rattaché à Me Dassonville par l'annuaire, mais la liste de sa fiche (reprise du site du cabinet) ne le mentionne pas : à confirmer par le cabinet.

## Placeholders et hypothèses (à remplacer ou confirmer par le client)

Aucun contenu fictif ni placeholder sur le site. À confirmer :
- tarifs : HTVA ou TVAC, frais et date du barème non publiés ; l'unité horaire est déduite de « coût horaire » ;
- mandat de médiateur de dettes non daté ;
- assureur de responsabilité professionnelle non publié ;
- droits sur les photos, reprises du site du cabinet.

## Décisions de théâtre

Ni loader ni GL. Au repos, une seule respiration du trait après 3 s, puis immobilité (WCAG 2.2.2).

## Leçons structurelles

Recopiée dans `data/usage/avocats-2/lecons-proposees/boplaw.md`.
