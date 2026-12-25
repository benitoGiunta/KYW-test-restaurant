# Laurent Strepenne : variante awwwards
**Concept** : « À l'équerre », une fiscalité posée d'aplomb, lue dans le L du monogramme LS. **Stack** : Astro 5 + GSAP + Lenis (pas d'OGL : deux filets suffisent). Base `/strepenne-avocat/awwwards/`.
**Lancer** : `scripts/q.sh strepenne-avocat-awwwards-build pnpm build:site sites/strepenne-avocat-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4896`.

## Scores (Self-score, non indépendant)
Pas d'outil Agent ni de passe complète de la skill jury : une seule auto-notation sur les planches et les reports, à ne pas lire comme un avis de jury.

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | une grotesque, palette du logo, angle comme seule structure ; pas d'image |
| Usability (30 %) | 8,5 | téléphone et adresse au premier écran, axe 0, pas de débordement |
| Creativity (20 %) | 7 | équerre qui se trace et se redresse, rideau en équerre ; effet discret |
| Content (10 %) | 7 | contenu réel mais court (ni biographie ni photo publiées) |

Critique pondéré 7,7. Les scores Design, Creativity et Content restent sous 8 : un portrait et un texte de présentation fournis par le cabinet les feraient le plus monter, puis une signature plus présente sur les pages intérieures.

## QA et mesures
- Captures de l'agent « captures » (accueil, matières, 404) ; cabinet, mentions et rendez-vous capturés à 390 et 1440.
- Corrigé : sur la page Cabinet, à 1440, le nom se coupait au milieu du mot (« Strepen / ne »). Vérifié de 320 à 1920 ; seule coupure restante : la césure de « concurrence » dans un titre de matière à 320 et 1024.
- LCP mobile 776 à 1876 ms, CLS 0,01 au plus, pas de loader, settledMs 2227 à 2359, 60 FPS, axe 0, overflow 0, noHoverChange vide.
- colorOnly : liens de texte (couleur, filet et soulignement changent). idleMotion true à l'accueil et aux matières (seuls mouvements prévus : tracé d'entrée et retour du slogan à l'aplomb, mesuré à 0 après 3,5 s en phase 2).
- Audit : 0 FAIL, 4 WARN (noms de matières répétés entre sommaire et titres ; robots.txt et sitemap non vus sous `base`).
- Contrôle métier : code de déontologie 200, polices tierces 0, Mentions complètes, pied à 17 px. ALERTE « préférentiel » jugées fondées : terme de la fiche annuaire de Me Strepenne.
- Formulaire sans JavaScript : bouton désactivé, noscript avec e-mail et téléphone.

## Points non résolus
- Bouton « Prendre rendez-vous » de l'accueil sous le pli à 320x568 et 844x390 (le téléphone de l'en-tête reste visible).
- Une seule passe de notation, non indépendante.

## Placeholders et hypothèses (à confirmer avec le client)
- Aucun placeholder ni contenu inventé (hors mention du pied KYW).
- Barreau : libellé de l'annuaire (Bruxelles, francophone), cabinet à Namur.
- Repères par matière : information générale de droit belge, à relire.

## Décisions de théâtre
Pas de loader, de GL ni de curseur suiveur ; repos immobile. Aucun accessoire retiré.
