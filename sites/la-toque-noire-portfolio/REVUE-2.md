# Revue portfolio · La Toque Noire Ristorante · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une salle noire de four et de braise où « LA TOQUE / NOIRE » en lettres condensées géantes s'impose, puis une grappe de raisins noirs plein cadre, une carte qui se déroule en rideau, un bandeau rouge d'horaires et un compte à rebours « Prochain service » calculé à l'heure de Namur.

## Méthode et réserves
- `QA-revue2.md` n'existe pas : `.shots-la-toque-noire-portfolio-revue2/summary.json` est en `shootFailed` sur les 3 entrées (« browser … has been closed »), aucun `report.json`. Je n'ai donc pas réutilisé ces captures et j'ai tout mesuré moi-même sur le `dist/` de 21:29 (postérieur à `REVISION-1.md` 21:28 ; `find src -newer dist` vide), serveur propre port 4763 (PID 3505, arrêté).
- Mesures (scripts maison via `scripts/q.sh`, préfixe `ltn-p2-` dans le scratchpad) : 7 pages (dont `404.html` réel) x 390 et 1440 px : console, requêtes, débordement, axe-core complet après 6 s de repos, cibles < 24 px, h1, noindex, mention, logo, JSON-LD, tailles de police ; menu mobile à 390 et 360 ; 14 horloges (`page.clock`) sous fuseaux Los Angeles et Bruxelles ; Tab (accueil 1440, carte 390) ; mouvement réduit sur 6 pages ; LCP/CLS mobile CPU x4 + réseau lent, 2 passes ; extraction du texte rendu des 7 pages confrontée à `donnees.json` et `dossier.md` ; 12 liens internes en `curl` ; 28 captures lues par 4 planches (accueil, histoire, carte, emporter, 404, desktop et mobile).
- Faux positifs ignorés (leçons communes) : `skipLinkFirst`, WARN sitemap/robots. Les 2 nœuds à opacité 0 de l'accueil (`.loader__name`, légende du rideau) sont des états d'animation, pas du texte perdu : sous `reducedMotion`, seul le loader (terminé) est à 0.

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 `aria-hidden-focus` | confirmé | axe : 0 violation sur les 7 pages x 2 largeurs ; Tab accueil 1440 : 20 arrêts, aucun `[aria-hidden]` ni focus nul |
| F1-2 `aria-prohibited-attr` | confirmé | idem ; paragraphe du manifeste en `data-reveal="up"` |
| F2-1 doublon `contentinfo` | confirmé | `footer` = 1 et `contentinfo` = 1 sur 14 cas ; 0 `landmark-no-duplicate-contentinfo` |
| F2-2 photos | partiel, acceptable (limite des données : la banque ne contient que le logo et un hero Takeaway) | hero = raisins noirs (`ltn-p2c-1440-home-0`, `ltn-p2-390-home-top`), section « Autour de la table » = légumes et café ; mais voir F3-1 |
| F2-3 `srcset` hero | confirmé | `currentSrc` à 1440 = `raisins.webp` (naturalWidth 1440), à 390 = `raisins-960.webp` ; préchargement avec `imagesrcset` |
| F2-4 tailles de texte | confirmé | `.fiche__desc` 16,5 px (390) / 17 px (1440), `.prose` 17 px sur 558 px (≈ 65 signes), libellé du badge 11 px (seul texte < 12 px sur mobile) |
| F2-5 en-tête mobile | confirmé | hauteur 64 px à 390 (112 avant) ; bouton « Menu » : `aria-expanded` false/true, Échap et clic sur un lien referment, 5 liens de 358 x 48 px (328 x 48 à 360), `scrollWidth` = fenêtre ; Tab mobile : logo, Menu, badge, sans arrêt dans la nav fermée |
| F2-6 slop résiduel | confirmé | `.page-hero .eyebrow` = 0 sur 7 pages, `.cat__num` = 0 ; restent 4 libellés informatifs sur l'accueil (adresse + cuisine, Midi, Soir, réputation) |
| F2-7 fuseau Namur | confirmé | `timezoneId` Los Angeles = Bruxelles sur 7 horloges : mar. 22:20 Namur « Prochain service mer. 12:00, dans 13 heures 39 minutes », mar. 19:30 « Service en cours jusqu'à 22:00 », dim. 19:00 « lun. 12:00 », sam. 22:30 « lun. 12:00, dans 1 jour 13 heures 29 minutes » |
| F2-8 « vins italiens » | corrigé mais a introduit une faute | voir F2-1 ci-dessous |
| F3-1 `nPates - 1` | corrigé de travers | voir F2-2 ci-dessous |
| F3-2/3/4 | non traités (annoncé) | toujours présents, voir F3-2 |

Aucun F0 : build OK (7 pages), 0 erreur console, 0 requête en échec, 12 liens internes en 200 (ancres vérifiées), 0 fait faux (adresse, téléphone, 7 horaires, 66 prix, 3 avis, notes 4,3/297 et 5/54 conformes au dossier), 0 invention non marquée, 0 débordement (scrollWidth = clientWidth sur 14 cas), 0 violation axe, 0 cible < 24 px, mention + un seul logo KYW + `noindex, nofollow` (conforme au prompt § 3.3) sur les 7 pages, `lang="fr"`, un h1 par page, JSON-LD présent.

## Scores /10
- Design 8 : le hero « LA TOQUE NOIRE » sur fond noir puis les raisins plein cadre tiennent mieux la promesse « noire » que les jonquilles (`ltn-p2-1440-home-top.png`) ; en-tête mobile à une ligne, menu sobre ; la section « Autour de la table » reste un collage de légumes et de café (`ltn-p2c-1440-home-3.png`) avec de grands vides crème.
- Usabilité 8 : menu repliable testé à 360 et 390 px, cibles de 48 px, focus visible, formulaire honnête (« Formulaire de démonstration sans envoi »), mais la phrase « Six plats de la carte, dont 10 pâtes fraîches » induit en erreur.
- Créativité 8 : nom géant qui s'écrase sur la photo, rideau-carte, compte à rebours exact quel que soit le fuseau (14 horloges).
- Contenu 7 : tout est exact et sourcé, mais deux phrases fautives sur l'accueil (F2-1, F2-2) et des reprises typographiques de la carte non corrigées.
- Technique 9 : 0 violation axe, 0 erreur, LCP mobile 1052 et 1100 ms, CLS 0,0005 (CPU x4 + réseau lent, 2 passes), `srcset` correct, mouvement réduit sans texte perdu.

## Findings (par gravité)
**F2-1 · Accueil : « et une bouteilles toutes italiennes » (accord, introduit par la révision F2-8).** `src/data/site.ts` `manifeste.milieu: ', de la truffe, des plats créés à la minute, et une '` suivi de `lien2.mot: 'bouteilles toutes italiennes'` ; rendu : « Des pâtes fraîches, de la truffe, des plats créés à la minute, et une bouteilles toutes italiennes. » (`ltn-p2-txt-home.txt`, premier paragraphe sous le hero). Faute visible à l'endroit le plus lu du site. Correction : `milieu: ', de la truffe, des plats créés à la minute, et des '`, laisser `lien2.mot: 'bouteilles toutes italiennes'`. Contrôle : grep « une bouteilles » = 0 dans `dist/`.

**F2-2 · Accueil : « Six plats de la carte, dont 10 pâtes fraîches. »** `src/pages/index.astro:71` : six plats affichés ne peuvent pas contenir dix pâtes ; le nombre (`nPates - 1`) décrit la carte entière, pas la sélection. Même phrase avant la révision avec 11. Correction : « Six plats choisis parmi les onze pâtes et les viandes de la carte. » ou simplement « Six plats de la carte. Les plats sont créés à la minute. » (le décompte « 10 pâtes fraîches » n'est de toute façon prouvé que par exclusion des pâtes enfant).

**F3-1 · REVISION annonce « fraises/framboises supprimées » : elles ne le sont que de l'accueil.** `/histoire/` montre toujours les framboises dans une tasse (`dist/la-toque-noire/portfolio/histoire/index.html`, `framboises.webp`; `ltn-p2c-1440-histoire-0.png`) ; l'oignon rouge reste en héros du rideau, du pied et de la 404. Acceptable en maquette (alts « Photo d'illustration », « à remplacer »), mais le RAPPORT doit le dire. Les fichiers `photos/fraises*` et `photos/hero-ombre*` (572 Ko) ne sont référencés par aucune page du `dist/` : à retirer de `public/photos/`.

**F3-2 · Reprises typographiques de la carte, non traitées (annoncé).** « 5 scampis , crème de courgette » (espace avant la virgule, carte et pâtes), « gambas entiers » (accord), « … cacao. vin corpulent et velouté » (minuscule après un point, accueil et carte), avis en anglais non traduit « Really nice restaurant… » (accueil). Correction dans `src/data/carte.json` et `site.ts` (le dossier garde la forme d'origine).

**F3-3 · Page « Emporter » à 390 px : les horaires passent sur deux lignes avec « 22:00 » orphelin** (`ltn-p2c-390-emporter-0.png`, « 12:00 à 14:30, 18:30 à / 22:00 » pour 5 jours sur 7). Correction : réduire la taille des horaires sous 480 px ou passer à la ligne entre les deux créneaux (`<br>` ou deux `<span>` en `display: block`).

## Ce qui est bien (à ne pas casser)
1. L'ouverture « LA TOQUE / NOIRE » sur fond noir, puis les raisins plein cadre (`srcset` 960/1600), 60 FPS, LCP mobile 1052 à 1100 ms, CLS 0,0005.
2. Le badge « Prochain service » juste à l'heure de Namur quel que soit le fuseau du visiteur, avec le midi marqué « à confirmer » partout où il apparaît.
3. L'en-tête mobile à 64 px avec menu « Menu » accessible (`aria-expanded`, Échap, liens de 48 px) et l'absence totale de violation axe sur 14 cas.
