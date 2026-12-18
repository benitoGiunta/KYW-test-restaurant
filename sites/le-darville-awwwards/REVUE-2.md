# Revue awwwards · Le D'Arville · passe 2
Verdict : A_CORRIGER
(0 F0, 1 F1, 1 F2, 4 F3 reportés. Les 3 F1 de la passe 1 sont corrigés ; un débordement horizontal propre aux largeurs tablette, absent des mesures de la passe 1 (1440 et 390 px), bloque la publication.)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : inchangée, un sentier vertical écarlate avec marcheur et compteur de mètres de la porte à la Villa Barabas, vert forêt et chaux, sobre et éditorial.

Scores /10
- Design 8 : inchangé ; les cadres photo sont maintenant pleins (0 écart sur 19 `.fig` mesurés), la bande vert sombre a disparu.
- Usabilité 7,5 : prix « 90 € » du menu Balade rogné par le bord droit à 768 px (`darville-r2-carte768.png`), scrollWidth 785 pour 768 ; 0 cible < 24 px, menu et CTA intacts.
- Créativité 7,5 : inchangé (sentier, bornes, rideau avec nom de station).
- Contenu 8 : procédure de réservation et jargon « source secondaire » retirés, 0 « Julien » et 0 « source secondaire » dans `dist`, vouvoiement et ponctuation intacts.
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 violation axe (5 pages x 1440/390 px, après défilement, 404.html comprise), 0 lien interne mort ; mais LCP mobile 3,0 s (hors seuil) et débordement à 768-820 px sur la carte.

## Vérification de chaque correction annoncée (REVISION-1)
| id | annonce | résultat mesuré |
|---|---|---|
| F1-1 | équipe sur une colonne sous 900 px | CONFIRMÉ. `.equipe li` : spans 335/335 à 768, 332/332 à 390, 302/302 à 360 px (1440 : 605/29 et 485/149, lisible) ; capture `darville-r2-equipe390.png` : nom puis rôle, aucune superposition. Julien Bouillé retiré, il reste Olivier Bourguignon et Estelle. |
| F1-2 | cadres photo remplis | CONFIRMÉ. `.fig` contre `img` (écart > 1,5 px) sur accueil, carte, histoire, réservation, à 1440, 768, 390 et 360 px : 0 écart sur 8, 4, 6 et 1 cadres. La carte, non remesurée par le réviseur, l'est ici : OK. |
| F1-3 | « Par téléphone : » | CONFIRMÉ sur `/reservation/` (« Par téléphone : », plus de plage horaire). Précision : `grep` « du jeudi au dimanche » donne encore 1 occurrence dans `dist/.../index.html` (accroche du hero « ouverte du jeudi au dimanche »), qui est un jour d'ouverture du dossier, pas une procédure ; l'annonce « 0 occurrence » était donc inexacte mais la page visée est propre. |
| F2-1 | images plus légères | PARTIEL. Poids images accueil après défilement, mobile DPR 1 : 315 Ko au total (contre ≈ 2018 Ko) ; plus aucune image > 200 Ko servie sur les 5 pages. Mais le LCP n'a pas été remesuré par le réviseur et il est mauvais (F2-A ci-dessous). Les gros fichiers (jpg de repli de 380 à 516 Ko) restent dans `dist/_astro/` mais ne sont pas chargés par un navigateur moderne. |
| F2-2 | jargon retiré | CONFIRMÉ (grep `dist` : 0 « source secondaire », 0 « Julien »). |
| F2-3 | refusé (dates du dossier) | ACCEPTÉ : le chapô porte « carte relevée en décembre 2026 » ; « Menu d'actualité jusqu'au 20 décembre 2026 » reste affiché (carte 768 px). À rafraîchir après le 20/12 comme noté. |

## Findings

### F1 (majeur)
- **F1-A · Débordement horizontal de la carte entre 768 et 820 px** (`src/styles/site.css:137-138`, `src/pages/carte.astro:22`). `.menu__prix` (police `--t-xl`, « 90 € » : 155 px de large à 768 px) est un enfant flex de `.menu__tete` dans une grille de deux colonnes `minmax(0,1fr)` ; le titre « Menu « Balade » » ne rétrécit pas assez et le prix dépasse : `scrollWidth` 785 pour 768 px, 826 pour 820 px (disparaît à 900 px), élément fautif `SPAN.menu__prix` à droite de 785 px. Visible sur `darville-r2-carte768.png` : « 90 € » coupé par le bord droit, défilement horizontal de la page. Absent à 1440, 390 et 360 px (mesures des deux passes), donc hors des largeurs de la passe 1. Correction : `.menu__tete { flex-wrap: wrap }` avec `.menu__prix { white-space: nowrap }`, ou `min-width: 0` sur le `h3` et taille du prix plafonnée entre 600 et 900 px, ou passage à une colonne sous 900 px comme l'équipe ; remesurer `scrollWidth` à 768, 820 et 900 px.

### F2 (mineur)
- **F2-A · LCP mobile de l'accueil à 3,0 s** (`src/components/Photo.astro:17-18`, `src/pages/index.astro` hero). Mesuré deux fois en série, CPU x4 + 4G lente : 3008 ms et 3000 ms (élément `IMG` `01-facade`, fin de téléchargement à 2963 ms) ; le QA donne 3012 ms. La passe 1 donnait 2364 ms : le hero a empiré, il n'a pas été corrigé. Cause : `sizes="(min-width: 761px) 58vw, 100vw"` en DPR 2 fait choisir le 1000w AVIF de 195 Ko (qualité 70 du hero), qui arrive après 2,7 s sous 4G lente. CLS 0, LCP desktop 52 à 108 ms. Correction : cadrer le hero mobile en `sizes="100vw"` avec une largeur 640 w en tête de `widths` et qualité 60, ou précharger l'AVIF du hero (`<link rel="preload" as="image" imagesrcset=… fetchpriority="high">`) ; cible < 2,5 s, remesurer en deux passes.

### F3 (finitions, reportés de la passe 1, non traités par la révision, hors périmètre)
- F3-1 JSON-LD sans `openingHoursSpecification` ; F3-2 horaires répétés et titre de pied « Ouvert » ; F3-3 chapô « Quatre menus, un seul parcours : la Balade. » ; F3-4 crédit « © Morgane Bail… » toujours coupé sur la photo du chef (`darville-r2-equipe390.png`, bas gauche de l'image).

## Éléments QA-revue2 écartés ou nuancés
- « 404 : contraste 4,36:1 et cible 128x20 » : réponse brute de `serve.mjs`, pas la page du site ; axe complet sur `/404.html` à 1440 et 390 px : 0 violation, h1, lang, noindex et mention présents. Non retenu (leçon commune). WARN robots/sitemap : faux positifs sous `base`.
- `colorOnly` carte (1) et survols sans changement sur la 404 brute : non retenus.

## Ce qui est bien (à ne pas casser)
1. Cadres photo désormais pleins et poids d'images divisé par six (315 Ko d'images à l'accueil en mobile DPR 1).
2. Équipe sur une colonne propre à 768, 390 et 360 px, texte public sans jargon, procédure de réservation honnête.
3. Hygiène technique : 0 erreur console, 0 axe, 0 lien mort, mention KYW, un logo, `noindex, nofollow`, un `h1`, `lang="fr"` sur 5 pages ; CLS 0.

## Couverture
Rebuild non refait (dist de 09:03 postérieur à REVISION-1 de 08:59, captures QA de 09:05 postérieures au build) ; planche `home` du QA lue (19 images) ; mesures propres sur serveur à part (port 4611) : débordement, cadres, équipe, erreurs console, échecs réseau et cibles à 1440, 768, 390, 360 px sur 4 pages ; axe + balises sur 5 pages x 2 largeurs ; liens internes (0 mort, 0 hors base) ; poids d'images servies ; LCP et CLS x2 sous CPU x4 + 4G ; captures ciblées carte 768 px et équipe 390 px. Non refait : clavier et reduced-motion (repris du QA : 0 anomalie), texte intégral (inchangé hors les lignes corrigées).
