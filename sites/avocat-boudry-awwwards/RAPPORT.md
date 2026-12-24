# Jean Boudry Avocats : variante awwwards

**Concept** : « borner », le plan parcellaire des quatre matières se trace à l’arrivée. **Stack** : Astro 5, GSAP, Lenis, sans OGL. Base `/avocat-boudry/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocat-boudry-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores (auto-notation, non indépendante : pas d’outil Agent, pas de critique neuf)
Self-score, non indépendant. Design 7,5 ; Usability 8,5 ; Creativity 7 ; Content 8 ; Sem/SEO 8,5 ; Animations 7 ; Accessibilité 8,5 ; WPO 9 ; Responsive 8,5 ; Markup 8. Pondéré environ 7,7.
Preuves : planches `.shots/qa/planche-{d,m}.png` (7 pages), `audit.mjs`, `report.json`. Design et Creativity restent sous 8 : le plan n’apparaît fort qu’à l’accueil, au pied, en vignettes et sur la 404 ; les pages de texte sont des registres sobres.

## Corrections de la phase 3
- Bloc d’appel : le tarif de la première session (150 € TVAC) était isolé ; il dit maintenant ce qu’il couvre et renvoie à la méthode de calcul (déontologie § 2.7).
- Pied du cabinet : plus de phrase répétée avec le corps des pages ; un seul repère `contentinfo`.
- Lien de navigation de la page courante : réaction au survol.

## Mesures
- LCP mobile bridé : 920 ms (accueil), 852 ms (matières) ; CLS 0 à 0,001 ; 60 i/s ; chargement posé en 2,2 s ; pas de loader.
- axe : 0 violation sur les 7 pages (bureau et mobile) ; aucun débordement à 320, 390 et 1440 ; 0 erreur console ou requête en échec ; mouvement réduit (accueil) : 0 texte caché, rien ne bouge.
- Audit : 0 FAIL, 1 WARN (« no sitemap » : faux positif sous `base`, `sitemap-index.xml` existe et est lié).
- La « 404 » des captures automatiques était celle du dépôt (racine du serveur) ; celle du site a été contrôlée sur `404.html`.

## Points non résolus
- [jury] Pas de critique indépendant : `/jury` à lancer depuis une session qui a l’outil Agent.
- [creativity] Prolonger le plan dans les pages intérieures (cabinet, honoraires) le ferait le plus monter ; ensuite une photo réelle du cabinet.
- [survol] `colorOnly` signalé sur le numéro du bloc d’appel et le lien des honoraires : ils ont un soulignement qui se déploie ou s’épaissit (lu dans le CSS).

## Placeholders et hypothèses
Aucun placeholder. Seule mention illustrative : celle du pied KYW.

## Décisions de théâtre
Pas de loader, pas de GL, pas de curseur suiveur : le contenu doit être lisible tout de suite pour une personne pressée. Repos immobile.

## Points à signaler au cabinet
- Barème de l'honoraire complémentaire (conditions générales art. 2) : le cumul maximum à 30.000 € (4.050 €) ne correspond pas à 600 € + 15 % de 27.000 €. Les colonnes de cumul ne sont pas reprises.
- Honoraire « en cas de succès » : repris comme complément à l'honoraire de base (conditions générales). À faire valider au regard de l'art. 446ter du Code judiciaire.
- Taux horaire : la fiche légale dit 150 € sauf autre accord, les conditions générales 150 à 250 € ; la fourchette des conditions est affichée.
- « Sans déléguer » (accueil) contredit l'art. 1 des conditions : non repris. « Expert » non repris.
- Non publiés, donc absents : horaires, langues, accès et PMR, photos, lien de consultation en ligne. Logo disponible en blanc basse définition : remplacé par le nom composé.
- Conditions générales art. 13 (affiché sur la page Honoraires) : le client informé de l’aide juridique renonce à son bénéfice. À faire relire par le cabinet avant publication.
