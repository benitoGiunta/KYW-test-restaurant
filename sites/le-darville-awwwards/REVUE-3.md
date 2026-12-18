# Revue awwwards · Le D'Arville · passe 3
Verdict : PUBLIABLE
(0 F0, 0 F1, 0 F2, 4 F3 reportés depuis la passe 1, 1 F3 nouveau à confirmer visuellement. Les deux corrections de REVISION-2 sont confirmées par mesure.)

Lecture en une ligne de l'idée du site : inchangée, un sentier vertical écarlate avec marcheur et compteur de mètres de la porte à la Villa Barabas, vert forêt et chaux, sobre et éditorial (planche `home` : hero « Le D'Arville », bornes 0 m / 63 m / 111 m / 200 m en mobile, rideau « La carte » en transition).

Scores /10
- Design 8 : inchangé ; planche `home` lue (19 images), hero, bande chaux des horaires, mur de photos et piscine propres, aucun cadre vide.
- Usabilité 8,5 : plus de défilement horizontal entre 360 et 1440 px (7 largeurs x 5 pages), prix de la carte entièrement visibles, menu et CTA intacts.
- Créativité 7,5 : inchangé (sentier, bornes, rideau avec nom de station) ; l'aperçu photo à l'index reste non fait, sans incidence.
- Contenu 8 : 0 « Julien », 0 « source secondaire », 0 tiret cadratin dans les 5 pages ; « plus de six personnes » = `donnees.json` (« téléphone ou e-mail pour dernière minute et plus de 6 personnes »), donc pas une invention ; vouvoiement et ponctuation intacts.
- Technique 8,5 : build OK (dist 09:19, postérieur à `src` 09:18 et à REVISION-2), 0 erreur console, 0 requête échouée, 0 violation axe (5 pages x 1440/390 px après défilement), 110 liens internes dont 0 mort et 0 hors base, CLS < 0,0002, LCP mobile 2,22 s.

## Vérification de chaque correction annoncée (REVISION-2)
| id | annonce | résultat mesuré |
|---|---|---|
| F1-A | débordement carte 768-820 px | CONFIRMÉ. `site.css:137-138` : `flex-wrap: wrap` sur `.menu__tete`, `white-space: nowrap` sur `.menu__prix`. `scrollWidth` = largeur de fenêtre sur la carte à 1440, 1024, 900, 820, 768, 390, 360 px ; bord droit du prix le plus à droite : 1407 / 733 / 652 / 599 / 565 / 374 / 344 px, tous dans la fenêtre. Mesuré aussi sur accueil, histoire, réservation, 404.html : `scrollWidth` = largeur à toutes les largeurs, 0 élément hors fenêtre hors éléments fixes ou `aria-hidden`. |
| F2-A | LCP mobile < 2,5 s | CONFIRMÉ. Quatre passes en série (390 px, DPR 2, CPU x4, 4G lente 1,6 Mbit/s, 150 ms) : 2220, 2224, 2220, 2216 ms, élément `IMG` du hero (`01-facade`), CLS 0,0001. Le QA donne 2224 ms. Avant : 3008 et 3000 ms. `index.astro:22` `widths=[640, 800, 1400, 1800]`, `Photo.astro:18` qualité 58. |

Hypothèse de la révision (variantes AVIF/WebP obsolètes dans `dist/_astro/`, non chargées) : non contredite ; aucune requête image échouée.

## Findings

### F0 / F1 / F2
Aucun.

### F3 (finitions)
- **F3-A (nouveau, à confirmer) · Titre « Du jeudi au dimanche. » à 768 px** : `.split-line-mask` (`overflow: clip`) de ce h2 a `scrollWidth` 337 pour `clientWidth` 335 à 768 px (texte 2 px plus large que sa boîte, partie rognée probablement le blanc après le point final) ; 0 débordement à 700, 820, 900, 1024, 1100 px (un passage de la mesure complète l'avait aussi signalé à 900 px, non reproduit ensuite). Non confirmé visuellement (la capture ciblée a été prise à une position de défilement Lenis invalide). Correction : `padding-inline-end: 0.05em` sur le masque ou `overflow: visible` sur la ligne finale.
- F3-1 (reporté) JSON-LD `Restaurant` sans `openingHoursSpecification` : les jours sont connus, les heures non ; `site.ts:2` l'assume comme hypothèse. Ajouter jours seuls ou laisser.
- F3-2 (reporté) horaires répétés (bande chaux et pied) et titre de pied « Ouvert ».
- F3-3 (reporté) chapô de la carte « Quatre menus, un seul parcours : la Balade. ».
- F3-4 (reporté) crédit photo du chef coupé sur la photo de l'équipe (vu en passe 2, non remesuré ici).
- Rappel (pas un défaut) : « Menu d'actualité jusqu'au 20 décembre 2026 » à rafraîchir après le 20/12 (date du dossier).

## Éléments QA-revue3 écartés ou nuancés
- `skipLinkFirst: false` : faux positif connu (premier arrêt clavier = « Aller au contenu »).
- 404 « 1 violation color-contrast, 1 cible petite » : réponse brute de `serve.mjs` (dossier `404/` = URL brute), pas la page du site ; `/404.html` mesurée directement ici : 0 violation axe à 1440 et 390 px, h1, lang fr, noindex, mention présents. Non retenu (leçon commune).
- WARN « no robots.txt / no sitemap » : faux positifs sous `base` (sitemap présent dans `dist/…/sitemap-index.xml`).
- Dossier `le-darville-item/` du QA = en réalité la page `/carte/` (URL du report.json) : nom trompeur, sans incidence.
- `logo: 0` de mon script : sélecteur `.kyw-signature` absent du DOM sous cette forme (leçon) ; `grep` du dist : 1 occurrence de `kyw-signature` sur accueil, carte, histoire, 404 ; logo « Réalisé par Know Your Website » visible sur la planche (d-07, m-06).

## Ce qui est bien (à ne pas casser)
1. Carte sans débordement à toutes les largeurs de tablette, prix lisibles (`flex-wrap` + `nowrap`).
2. Hero mobile à 2,2 s de LCP avec une image AVIF légère, sans perte visible sur la planche (m-01).
3. Hygiène : 0 console, 0 axe, 0 lien mort, mention KYW, `noindex, nofollow`, un `h1`, `lang="fr"`, titres de pages uniques sur 5 pages.

## Couverture
Rebuild non refait (dist 09:19 postérieur à src 09:18 et à REVISION-2 ; captures QA 09:25 postérieures) ; planche `home` du QA lue (19 images) ; mesures propres sur serveur à part (port 4837, arrêté par `kill`) : débordement, cadres `.fig`, masques de titres, console, échecs réseau, `wide` à 7 largeurs x 5 pages ; axe + balises 5 pages x 2 largeurs ; liens internes ; LCP x4 ; texte du dist (grep tirets, Julien, jargon, réservation). Non refait : clavier et reduced-motion (repris du QA : 0 anomalie, `reduced.hiddenText` 0, `moving` false), planches carte et 404 du QA (non lues individuellement), texte intégral.
