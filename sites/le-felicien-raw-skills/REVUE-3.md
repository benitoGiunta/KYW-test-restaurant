# Revue raw-skills · Le Félicien · passe 3

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 0, F3 : 7)

Lecture en une ligne de l'idée du site : la couverture dessinée de la carte d'automne devient le site (papier crème, vert, doubles filets, croquis de la salle), pour une brasserie de grands classiques.

Base : `QA-revue3.md` et ses planches (accueil, carte), postérieurs au dernier build. En plus : 5 pages à 12 largeurs (320 à 1920, rubriques ouvertes), carte capturée à 320, 390, 768, 1440, maison, infos et le vrai `404.html` à 390 et 1440. La violation `color-contrast` et la petite cible de la « 404 » du QA viennent de la réponse brute de `serve.mjs`, pas du `404.html` du site.

## Corrections annoncées dans REVISION-2.md
| id | état | preuve (passe 3) |
|---|---|---|
| F1-A | **tenue** | 68 prix, 4 longs, placés sous le nom et alignés à gauche (écart horizontal 0 px). 390, 768, 1440 : aucun prix sur plus d'une ligne. 320 : les 3 prix de croquettes sur 2 lignes, coupés après « / » (annoncé). Aucun prix hors de sa case, aucun débordement. « 2 pièces » et « en plat » restent groupés. |

Pas de régression : les 68 noms et prix de la carte construite sont identiques à `donnees.json` (0 écart) ; les prix courts restent alignés à droite ; à 1440, le prix long reste collé au nom quand la case voisine est plus haute. L'accueil n'a un prix sur 2 lignes qu'à 320.

## Contrôles de publication
Build OK (QA) ; 0 erreur console ou HTTP ; 22 liens internes, 0 mort ; 0 débordement ; 0 violation axe sérieuse sur accueil et carte (QA ; maison et infos non repassées à axe en passe 3) ; CLS 0 ; LCP mobile 0,8 s ; `lang="fr-BE"`, un `h1`, `noindex` et mention KYW sur les 5 pages ; logo KYW visible sur les captures.

## Scores /10
- Design : 8. Système cohérent sur les 5 pages ; les prix de la carte sont maintenant propres (capture carte à 4 largeurs).
- Usabilité : 8. Carte lisible de 320 à 1440, liens sans erreur ; reste la coupure des heures sur petit mobile (F3-8).
- Créativité : 7. La couverture de la carte reste un vrai point de départ, décliné jusqu'à la 404.
- Contenu : 8. Carte fidèle ligne à ligne ; frise « Novembre 2026 » sourcée (`donnees.json`, `histoire`).
- Technique : 8. 0 erreur, CLS 0, page la plus lourde environ 513 Ko ; deux repères `contentinfo` par page.

## Findings (F3 seulement, aucun ne bloque)

- **F3-1** Meta descriptions trop longues : accueil 161, maison 173 caractères. Viser 160 au plus.
- **F3-2** Deux `contentinfo` de premier niveau sur les 5 pages : passer `.pied` en `div` (`src/components/Pied.astro`).
- **F3-3** « et la même grande salle. La couverture de la carte dessine le lieu tel qu'il est » (`src/pages/index.astro:81`) : formule non étayée. La réduire à ce que montrent les photos.
- **F3-5** Carte mobile : la couverture en vignette est illisible (`m-01-hero` de la planche carte). La masquer ou l'agrandir.
- **F3-6** Accueil et maison montrent deux tables de Noël aux bougies rouges presque jumelles ; la légende « pour les fêtes » sera vite périmée. Changer l'une des deux photos ou la légende.
- **F3-7** Ouverture de l'accueil à 390 DPR 3 encore agrandie x1,71 (mesure de la passe 2, source limitée) : demander un original au client.
- **F3-8** (nouveau) Infos, tableau des horaires : à 320 et 360 les 14 créneaux sont coupés sur 2 lignes (« 12 h – / 14 h »), 12 sur 14 à 390 ; aucun à 430. Réduire le corps ou les marges des cellules sous 420 px et rendre chaque créneau insécable (`src/pages/infos.astro`).

F3-4 de la passe 2 (« Carte d'automne · 2026 » au pied de page) est retiré : c'est le titre de la carte en cours (PDF « édition du 7 décembre 2026 » dans `site-actuel/`).

## Ce qui est bien (à ne pas casser)
- Carte : prix long sur sa propre ligne, même logique que sur l'accueil.
- Identité tirée du matériau du client, tenue sur les 5 pages, 404 comprise.
- Infos : tableau des horaires clair (vendredi et samedi mis en évidence), téléphone en grand, contacts par usage.

## Non vérifié
Liens externes (réservation, réseaux, itinéraire, article) non rouverts ; survols et transitions non remesurés (non touchés par la révision).
