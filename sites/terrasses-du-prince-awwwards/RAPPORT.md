# Les Terrasses du Prince : variante awwwards
**Concept** : « Deux services », une journée lue en défilant : midi ambre, soir nuit, frise de l'heure, relais d'un service à l'autre. **Stack** : Astro 5 + GSAP + Lenis (OGL non : aucun besoin de GL, photos du client). Base `/terrasses-du-prince/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/terrasses-du-prince-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs sites/terrasses-du-prince-awwwards/.qa-root --port 4400` (racine QA : copie de `dist/terrasses-du-prince/awwwards` sous `terrasses-du-prince/`, plus `404.html` et `robots.txt`).

## Scores du critique jury (critique : auto-notation, Self-score, non indépendant)
Pas d'outil Agent dans cette session, pas de critique neuf : une seule passe de QA sur preuves, pas de score chiffré par un critique. Estimation à la main, à confirmer par une vraie passe jury :
| Critère | Estimation | Preuve |
|---|---|---|
| Usability, A11y, Responsive, Markup | 8 | axe 0 sérieux, 0 débordement, clavier sans écart, cibles 44 px (reports v2) |
| WPO | 8 | LCP mobile 1072 ms, CLS 0, JS 61 Ko gz, page ~639 Ko, aucune image > 500 Ko |
| Design, Creativity | 7 à 8, non prouvé | concept lisible en captures accueil et réservation ; pas de critique neuf |
Note : « Self-score, non indépendant ». Les critères de sortie « chaque score du critique ≥ 8 » et « deux passes jury » ne sont pas remplis (voir points non résolus).

## Mesures (passe finale, v2/v3 après corrections)
- Accueil : LCP mobile 1072 ms (1072 contre 2616 avant), CLS 0, loaderMs null (pas de loader), settledMs 2532, FPS 60 desktop et mobile, axe sérieux 0, overflow aucun, noHoverChange vide, colorOnly vide, smallTargets vide.
- Carte, réservation : mêmes champs propres (0 requête échouée, 0 erreur console, reduced.hiddenText 0, moving false). Histoire : mesurée avant correction des cibles (smallTargets liés à `.lien`, corrigés globalement, non re-shootée).
- idleMotion : false. La dérive de repos ne déplace que le libellé d'heure et le marqueur des frises (petite surface sous le seuil du détecteur). Immobilité écrite, assumée : le site ne bouge pas seul sur de grandes surfaces.
- Audit final : 0 FAIL, 5 WARN (voir ci-dessous).

## Corrections de cette passe
1. LCP mobile 2616 ms : l'accroche du hero (élément LCP) était masquée jusqu'à l'intro GSAP ; animation retirée (`index.astro`), texte visible au premier rendu.
2. Cibles tactiles 24 px (liens téléphone, e-mail, « Voir le plan », liens de l'histoire) : `.lien` en inline-block avec marge négative compensée (`site.css`).
3. Carte mobile : prix long « 1 pièce 13 € | 2 pièces 22 € » écrasait le nom du plat en une colonne de mots ; prix autorisé à passer à la ligne, plafonné à 42 vw (`site.css`, media mobile).
4. Réservation : bouton « Réserver en ligne » du bloc midi sans changement au survol (styles en ligne qui écrasaient le survol) : passé en classe `resa__service--midi`.
5. Meta description de la réservation 171 caractères ramenée à 149.
6. `og.png` 612 Ko recompressé à 218 Ko (composition identique) : plus aucune image > 500 Ko.

## Points non résolus
- [Jury] aucune passe de critique indépendant (outil Agent absent) : à lancer avec le Critic brief sur `.shots/` ; le score ≥ 8 n'est pas prouvé.
- [Audit WARN] « sentence repeated 2x » (Midi 12 h à 14 h 30, Soir 18 h 30 à 22 h, crédit photos) : répétition voulue (frise du hero puis section, crédit en légende et colophon), justifiée.
- [Audit WARN] « no sitemap » : artefact de la racine QA ; `sitemap-index.xml` présent dans dist.
- [Layout] vide entre « 18 h 30 à 22 h » et la liste du soir (ETAT phase 2) non retouché faute de preuve visuelle d'un défaut grave.
- [Capture] 404 dessinée et histoire en v2 non recapturées ; shoot final carte mobile `--hovers 0` lancé dans `.shots/v3-carte` (non lu si absent).
- Pas de mi-course du relais lu en capture ; mini-frise d'en-tête lue sur capture accueil (se lit comme une frise, pas comme un soulignement).

## Placeholders et hypothèses (à remplacer par le client)
- Aucun contenu fictif ajouté en phase 3. Note 9,1/10 (1 410 avis resto.be) et citations resto.be : issues de `donnees.json`, réelles. Jours de fermeture éventuels « à confirmer auprès du restaurant ». Voir `site.ts` (`placeholder: true`) pour les compléments des phases précédentes.

## Décisions de théâtre
Pas de loader (pas de budget à justifier), pas de GL (photos du client), repos = dérive de l'heure. Accessoire retiré : l'entrée animée de l'accroche du hero (le plus faible effet, et il coûtait le LCP).

## Leçons structurelles
Proposées dans `data/usage/test-3/lecons-proposees/terrasses-du-prince.md` (mode figé).
