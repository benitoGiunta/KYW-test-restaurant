# Revue awwwards · Heger Association · passe 1

Verdict : **BLOQUANT** (2 F0, 4 F1, 5 F2, 3 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le constat amiable, soit deux colonnes bleue (A, vous demandez) et jaune (B, on vous met en cause) avec des cases numérotées écrites à la première personne.

## Scores /10

- **Design : 7.** Système net (encre, bleu et jaune, filets, grande grotesque), sans cliché du métier (`1440-home`, `390-home`). Les portraits et blocs d'initiales sont inégaux sur Cabinet.
- **Usabilité : 6.** Téléphone et adresse au premier écran, 0 débordement à 320, 390 et 1440. Mais cocher une case ne montre rien à l'écran (relevé à 3 938 px en mobile) et les 23 cases de Matières sont mortes.
- **Créativité : 7.** La métaphore est juste pour ce cabinet (roulage, responsabilité, assurances). La signature s'arrête au cochage et ne mène nulle part.
- **Contenu : 4.** Deux situations fausses, deux vraies manquantes et une consigne d'urgence inventée, sous la phrase « Les phrases sont celles du cabinet ».
- **Technique : 9.** 0 erreur console, 0 lien ou ancre interne mort, axe 0 violation (6 pages à 1440 et 390, plus la 404 réelle), LCP mobile 1 008 ms, CLS 0, 146 Ko pour la page la plus lourde.

Contrôles passés : build exit 0 (QA), grep déontologie § 9 (10 occurrences, toutes légitimes : « expertises » au sens judiciaire et barème des honoraires publié), mention, logo KYW, `noindex`, `lang="fr"` et un seul `h1` sur les 7 pages, formulaire avec mise en garde et sans envoi, page Mentions avec BCE et barreau.

## Findings

### F0 (bloquant)

**F0-1 · `T-faux` · deux cases présentent des accroches de bas de page comme des situations Famille et Obligations professionnelles.**
- Fichiers : `src/data/site.ts:51` (« J'ai besoin d'un avis circonstancié. ») et `:56` (« J'ai besoin d'un calcul d'indemnisation. »). Visibles sur l'accueil (cases 11 et 13) et sur `matieres/` (sections 4 et 5).
- Preuve : dans `site-actuel/textes/`, ces phrases sont des encarts répétés d'une page à l'autre. La première suit « Etude des responsabilités / Déterminer la dynamique de l'accident et les fautes de conduite » (`professionnel.txt:37-39`, `memos-juridiques.txt:51-53`). La seconde suit « Evaluation des dommages / Déterminer et évaluer les dommages matériels et/ou corporels » (`divorce-separation.txt:43-45`, `recuperation-de-creances.txt:52-54`, `cour-dassises.txt:22-24`). Aucune ne concerne la famille ni les obligations professionnelles.
- Origine : `data/avocats/avocats-heger/donnees.json:278` et `:297` contiennent la même erreur. Ne pas s'y fier.
- Correction : supprimer les deux cases, et les remplacer par les deux vraies phrases de F1-1.

**F0-2 · `T-invente` · consigne d'urgence absente du site du cabinet.**
- Fichier : `src/pages/rendez-vous.astro:15`, « Si une date d'audience est fixée ou si un proche est détenu, téléphonez plutôt que d'écrire. »
- Preuve : aucune occurrence dans `site-actuel/textes/` ni dans `donnees.json`. Le dossier dit que rien n'est publié sur le premier rendez-vous.
- Correction : supprimer la phrase. Le bloc « Par téléphone » garde le numéro seul.

### F1 (majeur)

**F1-1 · deux situations du cabinet manquent au constat.**
- « Un héritage me revient mais je suis en conflit avec mes proches. » (`divorce-separation.txt:15`, matière Famille, colonne A).
- « Certains clients ne paient pas mes factures et mettent mon entreprise en difficulté. » (`professionnel.txt`, matière Obligations professionnelles, colonne A).
- Effet : un visiteur venu pour une succession ou un impayé ne trouve aucune case, alors que « Successions » et « Récupération de créances » figurent dans les puces de `matieres/`.
- Correction : ajouter les deux cases dans `src/data/site.ts`.

**F1-2 · la signature ne donne aucun retour visible et ne mène nulle part.**
- Preuve : Playwright, case 1 cochée. Le relevé est en `position: static`, à 3 938 px en 390 × 844 et 2 027 px en 1440 × 900, donc hors écran (`m-coche` et `d-coche` : seule la croix change). « Prendre rendez-vous » ouvre ensuite un formulaire à l'objet vide (`inputValue === ""`).
- Fichiers : `src/styles/site.css:68`, `src/pages/index.astro:58`, `src/motion/constat.ts` (`maj()`).
- Correction : rendre le relevé collant en bas d'écran dès la première case (`.a-coche .releve`), sans masquer le focus. Reporter les matières cochées dans « L'objet de votre demande » (sessionStorage ou paramètre d'URL, sans envoi), en gardant la mise en garde de confidentialité.

**F1-3 · `matieres/` dessine 23 cases à cocher qui ne se cochent pas.**
- Preuve : `matieres/` contient 0 `input` et 23 `.case`. Un clic ne fait rien (`1440-matieres`, `390-matieres`). Le dessin est identique aux cases actives de l'accueil.
- Fichiers : `src/pages/matieres.astro` (`.situations li`), `src/components/Case.astro`.
- Correction : au choix, de vraies cases avec le même relevé, ou une puce ou un filet sans forme de case. La seconde est la plus simple.

**F1-4 · une situation pénale est coupée en deux cases.**
- Fichier : `src/data/site.ts:60`, « J'aimerais être libéré au plus vite. » (case 21).
- Preuve : `penal-2.txt:15-16` (détention préventive) : c'est la seconde phrase de « Je suis en détention préventive et comparais régulièrement devant la Chambre du Conseil. » Isolée, elle ressemble à une sollicitation.
- Correction : fusionner les deux phrases dans la case 20. Avec F0-1 et F1-1, le total devient 22 (le libellé « Voir les N cases » est calculé).

### F2 (mineur)

**F2-1 · classement A/B incohérent entre deux refus d'assureur.** « Mon assureur RC incendie / immeuble refuse… » est en A (`site.ts:45`), « Mon assurance RC professionnelle refuse d'intervenir… » est en B (`site.ts:50`). Les deux sont une demande contre l'assureur. Correction : mettre les deux dans la même colonne (A de préférence).

**F2-2 · taux de 125 € affiché comme un prix d'accroche.** Il est en très grand dans un bandeau plein cadre (`honoraires.astro:15`, `1440-honoraires`). Le barème complet suit sur la page, ce n'est donc pas un tarif isolé, mais la discrétion (déontologie § 2) demande moins d'emphase. Correction : le ramener au niveau d'un intertitre.

**F2-3 · boucle d'animation sans fin sur les contours des cases.** `constat.ts` `startIdle()` relance le tracé toutes les quelques secondes, sans commande d'arrêt (WCAG 2.2.2), pour un public souvent stressé. Correction : limiter à un ou deux passages, puis repos.

**F2-4 · l'index du héros ressemble à une liste à cocher.** Six carrés vides (`.index a::after`, `site.css:46`), mais ce sont des liens. Correction : les remplacer par une flèche ou les retirer.

**F2-5 · le texte d'une case cochée est souligné comme un lien.** Il se confond avec le lien de matière juste en dessous (`m-coche`, `d-coche`). Correction : marquer l'état coché autrement (graisse ou fond), sans soulignement.

### F3 (finition)

- **F3-1 · Cabinet.** Le portrait de van Helleputte est nettement plus petit que les deux autres. En mobile, les blocs « PC » et « IP » occupent environ un tiers d'écran chacun pour deux lettres (`390-cabinet`). Correction : cadres de même format, initiales réduites en mobile.
- **F3-2 · Matières.** « Appeler : droit pénal » laisse croire à une ligne par matière et ne montre pas le numéro. Écrire « Appeler le cabinet au 081 23 08 13 » (`matieres.astro`).
- **F3-3 · Honoraires.** Le barème commence plus haut que son titre et les vides entre sections sont grands (`1440-honoraires`).

## Ce qui est bien (à ne pas casser)

1. La métaphore du constat (A bleu, B jaune, cases numérotées, croix à la main), reprise sur la 404, le pied et la prise de rendez-vous.
2. Les parcours d'appel : numéro dans l'en-tête, bouton au premier écran mobile, grand bloc « Appeler / Écrire » en pied de chaque page, message d'urgence de ton sobre (hors F0-2).
3. La fidélité du reste : honoraires repris avec leurs conditions sans la promesse « rien à débourser », aucune photo de banque d'images, initiales pour les deux avocates sans portrait, BCE et adresse actuelle.

## Notes

- Mesures QA écartées comme faux positifs : `color-contrast` de la 404 (réponse brute de `serve.mjs`, axe propre sur `404.html`) et « skip link en premier : non ».
- Captures ciblées : scratchpad `heger-shots/`. Scripts : `heger-rv-check.mjs`, `heger-rv-inter.mjs`. Journaux : `.logs/heger-revue1-check.log`, `.logs/heger-revue1-inter.log`.
