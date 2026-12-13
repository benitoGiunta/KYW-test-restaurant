# Revue awwwards · Bos Taurus · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un « herd-book » : chaque pièce de bœuf porte sa boucle d'oreille (pays, race, prix), typographie condensée crème et orange sur brun-noir, transition en coup de poinçon sang de bœuf (inchangé depuis la passe 1).

Méthode : dist (17:45) postérieur à tout `src/` (`find -newer` vide), captures de `QA-revue2.md` (17:50) postérieures au dist : réutilisées (planches accueil, carte, 404 lues ; la « 404 » de la planche est la réponse brute de `serve.mjs`, la vraie `404.html` est mesurée à part). Mesures propres sur `dist/` servi (port 4797, PID 2877, arrêté par `kill`) : axe-core complet (sans filtre d'impact) + console + requêtes ≥ 400 + débordement de chaque élément + footers/h1/noindex/mention/logo, 5 pages (dont `404.html` réelle) x 1440/768/390/320 px, après défilement par 300 px et 2,2 s de repos (20 cas) ; géométrie eyebrow/h1 sur 3 pages x 4 largeurs + capture de la réservation ; reduced-motion x 4 pages ; Tab x 30 ; menu mobile ; 72 liens internes contre les fichiers du dist ; texte extrait du dist confronté à `donnees.json`, `dossier.md`, `photos/index.json`. Build non relancé (aucune source plus récente que le dist).

## Vérification des corrections de REVISION-1

| id | annoncé | constaté | verdict |
|---|---|---|---|
| F1-1 | phrase « se découvre sur place » remplacée | `histoire/` : « La carte des boissons ne figure pas dans nos sources. » ; 0 occurrence de « sur place » dans les 5 pages | OK |
| F2-1 | accent du É libre sur la réservation | h1 `padding-top: 0.22em`, eyebrow bas = haut de la boîte du h1 (écart 0) sur reservation, histoire et carte à 1440/768/390/320 ; capture `reservation` : « DU MARDI AU SAMEDI, 18 H À 22 H » entier, accent libre au-dessus du R (1440, 768, 390, 320) | OK |
| F2-2 | bandeau limité à l'Himmerland | « 4 à 6 semaines de maturation, côte Himmerland » ; texte : « Himmerland, maturée 4 à 6 semaines » et « Rubia Gallega, maturée » (sans durée) ; durée présente dans `donnees.json` l.197 et l.214 pour l'Himmerland seul | OK |
| F2-3 | « pièces d'exception » | hero : « les pièces d'exception arrivent avec leur provenance » ; registre et chapeau de la carte : « les pièces d'exception indiquent leur race et leur pays » ; 0 « Chaque viande » / « chaque pièce de bœuf » | OK |
| F2-4 | bloc « à compléter » neutre | label « À compléter avec le restaurant », texte « restent à renseigner… (contenu illustratif en attendant) » ; 0 « ne savons pas » | OK (reste F3-7) |
| F2-5 | un seul `<footer>`, landmarks uniques | `footers=1` sur 20 cas ; axe complet : 0 violation, tous impacts (donc plus de `landmark-no-duplicate-contentinfo`, `landmark-contentinfo-is-top-level`, `landmark-unique`) ; 0 `region` | OK |
| F2-6 | refusé | aucun nœud illisible ; cohérent avec la DA, non repris | accepté |

## Scores /10
- Design 8,5 : cohérence maintenue sur 5 pages (planches `home`, `bos-taurus-item`), accent de la réservation enfin propre ; le vide de fin d'accueil (F3-4) reste.
- Usabilité 8,5 : Réserver partout, menu mobile focalisé sur « Fermer » et fermé par Escape, Tab : 14 arrêts distincts sur la carte, anneau de focus sur chacun (le seul « sans anneau » est le retour au document au 18e Tab, normal).
- Créativité 8,5 : système « boucle d'oreille » intact (badge, registre, menu, 404), transition poinçon `d-90-transition-a/b/c` inchangée.
- Contenu 8 : plus aucune affirmation fausse ni procédure inventée ; prix, adresse, horaires, Zenchef, réseaux conformes ; reste du ton agence minime (F3-7) et deux détails non prouvés (F3-1, F3-2).
- Technique 9 : axe 0 violation (20 cas, tous impacts), 0 erreur console, 0 requête ≥ 400, 0 débordement (scrollWidth et rect de chaque élément, 4 largeurs), 72 liens internes 0 mort, reduced-motion 0 texte masqué, QA : CLS 0, LCP mobile 976 à 1328 ms (throttlé).

## Findings

### F0 (bloquant) : aucun
Build OK (QA-revue2 exit 0), console propre, 0 lien mort, 0 fait faux, 0 invention non marquée bloquante, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives » + un seul logo KYW (`.kyw-footer__logo` = 1) + `noindex` sur les 5 pages.

### F1 (majeur) : aucun

### F2 (mineur) : aucun

### F3 (finition, non bloquants, repris de la passe 1 ou nouveaux)
- **F3-1** « Bos taurus, Linné, 1758 » (hero) et « tel que Linné l'a fixé en 1758 » (`histoire/`) : exact mais absent du dossier, non marqué illustratif. Marquer ou sourcer.
- **F3-2** « cave à vin vitrée » (`histoire/`) : `vitrée` absent de `photos/index.json` (« cave à vin »). Retirer « vitrée ».
- **F3-3** alt de `filet-truffe` toujours « Truffe versée sur un filet de bœuf tranché servi avec des frites » : la photo montre de la truffe râpée au-dessus d'un verre, filet déjà tranché au premier plan. Reformuler.
- **F3-4** fin d'accueil : bandeau CTA à moitié vide à 1440 (`d-07-scroll`). Poser la boucle ou le téléphone à droite.
- **F3-5** QA-revue2 : `keyboard.stuck` sur la carte, « no robots.txt / no sitemap » et le « color-contrast 4,36:1 » de la 404 sont des faux positifs : Tab x 30 = 14 arrêts distincts ; `robots.txt` et `sitemap-*.xml` présents dans `dist/` ; le 4,36:1 concerne la réponse brute de `serve.mjs`, `404.html` réelle : `.kyw-footer__note` à 5,49:1 (canvas), axe sans violation.
- **F3-6** l'image `cote-crue` du bandeau « 4 à 6 » n'a pas d'attribut `alt` mais son parent porte `aria-hidden="true"` (décor) : acceptable ; ajouter `alt=""` par propreté.
- **F3-7** `histoire/` : « ne figure pas dans nos sources » et « (contenu illustratif en attendant) » (aucun contenu illustratif n'est affiché) : voix de l'agence dans un bloc client, mais marqué « À compléter » ; « Pour en parler, rendez-vous à table. » clôt une section qui ne dit rien : à retirer en production.

## Contrôles passés (pour mémoire)
Faits relus sur le texte extrait du dist : adresse Rue du Lombard 50, 5000 Namur, tél. 081 23 13 15 (`tel:+3281231315`), e-mail, horaires mardi-samedi 18 h-22 h, paiements « carte, sans contact, Bancontact » (dossier l.23), Zenchef `rid=376775`, Instagram, Facebook conformes ; réservation : formulaire en `mailto` honnête (« Ouvrir mon e-mail »), pas de faux merci ; JSON-LD présent ; `lang="fr"`, 1 `h1` par page, vouvoiement, 0 tiret cadratin dans le texte extrait ; liens externes = URL du dossier.

## Ce qui est bien (à ne pas casser)
1. Le système « boucle d'oreille » et la transition en poinçon, sobres et liés au sujet.
2. La rigueur technique : 0 violation axe tous impacts, un seul `<footer>`, aucun débordement de 320 à 1440 px, LCP mobile ~1 à 1,3 s, CLS 0.
3. L'honnêteté du contenu : ce qui manque est dit « à compléter » plutôt qu'inventé ; les affirmations de provenance sont maintenant limitées aux pièces d'exception.
