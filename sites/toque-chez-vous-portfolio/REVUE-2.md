# Revue portfolio · Toque & Chez Vous · passe 2
Verdict : A_CORRIGER (0 F0, 1 F1, 0 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un mur de flyers collés (aplats fuchsia, lilas, jaune, étiquettes de titre noires en serif italique, texte en mono « photocopie ») ; l'identité du client est tenue, rien n'a été cassé par la révision.

Base de la revue : `dist/` (13:15) postérieur à `src/` (`find -newer` vide), QA-revue2 (captures 13:17 à 13:20, accueil, menus, 404) réutilisé et ses deux planches ouvertes (`.shots-toque-chez-vous-portfolio-revue2/home/planche.png`, `.../toque-chez-vous-item/planche.png`). Compléments sur mon propre serveur (port 4793, PID 12829, arrêté par `kill`) : script maison unique (axe-core complet de `node_modules`, console, requêtes, `scrollWidth`, `right` des éléments, h1 / lang / noindex / mention / logo / nombre de `<footer>`) sur 8 pages × 1440 et 390 px plus accueil, menus, agenda à 1024 et 768 (22 cas, après défilement par 300 px et repos de 2,5 s) ; LCP/CLS mobile sous CPU x4 + 4G (3 passes par page) ; contraste réel des nœuds « incomplete » ; mesure du bas de `main` contre ses descendants (8 pages × 1440, 1024, 390) ; captures de la page devis (1440, 390). Texte extrait de `dist/` et confronté à `dossier.md` / `donnees.json`.

## Vérification des 7 corrections de REVISION-1

| id | verdict | preuve |
|---|---|---|
| A11Y-1 aria-prohibited-attr | confirmé | axe complet : 0 violation sur 22 cas (dont 390 et 1440 sur 8 pages) ; `reveal.ts:27` `aria: 'none'` |
| T-invente-1 province de Namur | confirmé | grep `dist/` : 0 « province de Namur » ; meta description, og et JSON-LD ne la contiennent plus (« chef privé à domicile et traiteur premium… ») ; « École Hôtelière Provinciale de Namur » restant est dans `dossier.md:21` |
| A11Y-2 contentinfo dupliqué | confirmé | 1 seul `<footer>` sur les 8 pages (404 incluse), 0 `landmark-no-duplicate-contentinfo` ; pas de `region` apparu |
| PERF-1 LCP /menus/ | confirmé | 2356, 2356, 2336 ms (avant 2528/2560 ; QA 2352) ; élément LCP `assiette-sauce.webp`, CLS 0 ; marge de 150 ms seulement. Accueil 1008/992/1044 ms, chef 1012/992/988 ms |
| T-faux-1 dix jours | confirmé | /agenda/ : « du 7 au 17 décembre, avant Noël » ; 0 « dix jours » |
| T-invente-2 récit du chef | confirmé | /chef/ : « Quentin Dupont, chef », « En juillet 2025, La Salle sur Demande ouvre à Spontin, jusqu'à 40 personnes. » ; 0 « fondateur », 0 « propre nom » ; reste « avant de cuisiner chez vous » (F3) |
| T-ref-1 suite dans le PDF | confirmé | 0 occurrence ; la ligne BBQ devient « 3 choix de protéine : volaille fermière sur peau, tataki de bœuf miel/soja, menu complet sur devis » (lisible comme une 3e protéine, F3) |

Note de REVISION sur `color-contrast` : confirmée comme faux positif. 0 violation axe après repos ; les nœuds « incomplete » (accueil 2, devis 4, salle 1) ont un contraste réel mesuré de 7,7 à 17:1 (hero 17,0 et 13,2 ; muted 7,7). Sauf ceux de /devis/ : voir F1.

Scores /10
- Design 8 : concept collage intact (planches `home` et `menus`), composition mobile repensée ; point faible : le bloc « Où » de /devis/ est rogné sous le pied.
- Usabilité 7 : parcours devis clair, 0 débordement horizontal sur 22 cas ; mais l'adresse et le « Le chef vient chez vous » du bloc « Où » de /devis/ sont inaccessibles (recouverts par le pied).
- Créativité 7 : inchangée (idle léger, page chef/salle classique).
- Contenu 8 : 0 invention restante détectée, 0 fait faux ; toutes les corrections de contenu tiennent ; phrases d'aide (« En ligne, par téléphone ou par e-mail ») correspondent aux trois canaux du dossier.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe, CLS 0, LCP mobile ≤ 2,36 s partout, mention + logo + noindex + `lang="fr"` + 1 h1 sur 8 pages ; défaut de cadre sur /devis/.

## Findings

### F1 majeur
- **DEVIS-1 · bloc « Où » de /devis/ dépasse son cadre et passe sous le pied de page (1440, 1024 et 390 px).** Dans `src/pages/devis.astro:30-37`, le `<div style="padding…">` (titre « Où », « Le chef vient chez vous. », « La Salle sur Demande + adresse », « Pas d'horaires d'ouverture… ») est posé après l'`<img>` à l'intérieur de `.damier__photo`, dont la hauteur est fixée par la rangée de grille (colonne gauche) ; l'`img` (`height: 100%`, `src/styles/base.css:110`) prend toute la hauteur et le texte déborde vers le bas. Preuves : mesure du bas de `main` (1365 px) contre les descendants : `span.etiquette « Où »` +6 px, `p « Le chef vient chez vous. »` +44 px, bloc d'adresse +105 px, 7 éléments au total, 1440 / 1024 / 390 ; `elementFromPoint` sur « La Salle sur Demande » renvoie `SECTION.footer` ; captures `rev2-tcv-devis3-1440.png` (étiquette « Où » coupée en deux par le pied noir) et `rev2-tcv-devis3-390.png` (texte absent) dans le scratchpad ; indice axe : 4 nœuds « incomplete » à 1:1 sur ce bloc. Absent de REVUE-1 (manqué à la passe 1, non introduit par la révision). Correction attendue : sortir le bloc « Où » de `.damier__photo` (second `.damier` ou section dédiée sous le damier, avec padding-bottom), ou rendre le cadre `display: flex; flex-direction: column` avec `img { height: auto; flex: 1 1 0; min-height: 0 }` ; critère de sortie : bas de chaque descendant de `main` ≤ bas de `main` sur /devis/ à 1440, 1024 et 390, « Où » entièrement visible.

### F3 finitions (aucun n'est bloquant ; les 6 premiers viennent de la passe 1 et n'étaient pas dans la liste de la révision)
1. Agenda « 24, 25, 31 déc » affiche « à confirmer » en heure (`Agenda.astro:17`) alors que les dates sont certaines.
2. Ponctuation : « Le chef cuisine à la demande : Tarif sur devis : … » (deux deux-points, majuscule), `src/pages/agenda.astro:19`.
3. Répétition « Fusion : 3 services, Prestige : 4 services » ×5 sur /menus/ (WARN `audit.mjs` du QA) : l'indiquer une fois en chapeau de rubrique.
4. Texte mono 13 px sur la carte et les méta (passer à 14 px au moins) ; dates en dur (« mardi 8 décembre à 18 h », « 7 au 17 déc ») fausses après le 8 déc, déjà dans ETAT.md.
5. Photos d'événements illustratives (asperges pour le menu des fêtes), à marquer ou remplacer.
6. Formulation : ligne BBQ « 3 choix de protéine : …, menu complet sur devis » (lue comme une troisième protéine) ; « avant de cuisiner chez vous » (chef) est une transition non prouvée mais anodine.

## Vérifications sans écart
- Build OK (QA), 8 pages ; 0 erreur console et 0 requête en échec sur 22 cas ; titres `<title>` uniques par page ; robots.txt et sitemap présents dans `dist/` (le WARN du QA est un faux positif habituel) ; 404.html réel : title, h1, footer KYW, noindex, 0 violation axe.
- `H2 Manifeste sw53>cw1` et `H2 Les prochains rendez-vous` : `sr-only` 1 x 1 px, faux positifs du test de troncature.
- `/salle/` : `picture`/`img` du `.surphoto` dépassent `main` (+827 px à 1440) mais dans une section `overflow: clip` (parallaxe) : voulu.
- Non remesurés cette passe (inchangés depuis la passe 1) : cibles < 24 px, Tab/focus, reduced-motion, loader 2,4 s.

## Ce qui est bien (ne pas casser à la correction)
1. Le concept collage et la composition mobile (cartes empilées, CTA pleine largeur, étiquettes noires).
2. L'honnêteté du contenu après révision : plus aucune zone de service, aucun récit ni durée inventés ; « Tarif sur devis », « Pas d'horaires », « à confirmer » à bon escient.
3. La base technique : 1 `<footer>` unique, `aria: 'none'` sans régression de lecture, LCP mobile ≤ 2,36 s, CLS 0, 0 violation axe sur 22 cas.
