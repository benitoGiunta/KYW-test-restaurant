# Jury 3 : entreprise-generale-d03-nom-du-patron (direction d03, nom du patron)

Note estimée, sans lien avec Awwwards. **Auto-notation (self)** : l'outil Agent n'est pas disponible dans cette
session, donc pas de critique neuf. La note a été donnée à partir des seules preuves, selon le brief critique de
`.claude/skills/jury/references/quality-bar.md`, sans lire le code, DESIGN.md ni les jurys précédents.
Pages couvertes : 7 sur 7 types, le 22/12/2026.

Preuves :
- Agent captures (`QA-jury3.md`) : `.shots-entreprise-generale-d03-nom-du-patron-jury3/{home,gabarits-item,404}/`, captures prises après le build de 22:49.
- Ajouts du jury : `.shots-entreprise-generale-d03-nom-du-patron-jury3/pages/`, pleines pages bureau 1440 et mobile 390 de Chantiers, Services, Le patron, Devis, 404 du gabarit et Accueil (`{d,m}-<page>-full.png`, `-top.png`), `info.json` (titres, h1, scrollWidth, images cassées, erreurs console) et `etalon-planche.png`.
- Serveur : `serve.mjs dist --port 4505`, arrêté en fin de jury.

**L'idée, telle que le critique l'a comprise :** un cartouche de plan (nom, téléphone en très grand, BCE, accès à la profession, zone), dont les pages sont des « feuilles » numérotées 1/5 à 5/5 qui se déplient sous une barre fixe portant le téléphone et le devis.
L'idée vue correspond au pitch. Le cartouche et la numérotation des feuilles se lisent bien. Le « plan plié » se lit moins : rien ne le montre à part les filets et la transition.

**Note du critique : 7,6** (0,4 × 7,5 + 0,3 × 8 + 0,2 × 7,5 + 0,1 × 7, échelle stricte)
**Estimation jury : environ 8,7** (critique + 1,1, décalage de `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero.png` : vraie composition d'affiche. « Depasse » et le numéro en très grand dans des cases à filets fins, un seul aplat corail pour le devis, grille de cartouche (responsable, BCE, accès, zone). Système tenu sur toutes les feuilles : en-tête « FEUILLE n/5 » (`pages/d-*-top.png`), 404 composée (`pages/d-p404-top.png`, « Cette feuille n'existe pas » et feuilles existantes). Ce qui retient la note : la moitié basse des feuilles intérieures redevient une liste ordinaire (`pages/d-a-propos-full.png` Engagements, cinq mots vagues alignés en bas de cases hautes et vides). La ligne cartouche d'un chantier montre 4 cases sur 5 en « à confirmer » (`gabarits-item/d-01-hero.png`). Logo vert du photographe visible sur la photo de salle de bain (`pages/d-realisations-full.png`, carte « Salle de bain sous toiture » ; `pages/d-services-full.png`, Aménagements intérieurs). |
| Usabilité (30 %) | 8 | Barre fixe Feuilles / téléphone / Devis sur chaque page mobile (`home/m-0*.png`, `pages/m-*-full.png`). Onglets numérotés et onglet actif inversé en bureau. Filtres par type de travaux avec compteurs (`pages/d-realisations-full.png`). Formulaire de devis en 3 étapes avec pièces jointes (`pages/d-devis-full.png`). Mesures : LCP mobile 1204 / 1112 ms, CLS 0, 60 fps, aucun débordement (`info.json` : sw 390 sur les 6 pages mobiles), aucune petite cible, lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), focus visible (`home/k-02-focus.png`, cadre corail sur la case chantier). Survol : les lignes de services s'inversent en clair (`home/h-05-*`), mais la carte chantier n'a qu'un filet corail de 1 px (`home/h-06-*`, `colorOnly`). |
| Créativité (20 %) | 7,5 | Une idée propre au sujet, portée par la navigation : feuilles numérotées, 404 « feuille 0 », transition où le titre « 3 · Chantiers » glisse depuis le cartouche (`home/d-90-transition-a..c.png`). Le dépliage du plan reste implicite : aucun pli, aucune cote, aucun trait de plan. Hors accueil, le cartouche se réduit à la barre basse. |
| Contenu (10 %) | 7 | Données réelles et sourcées : BCE, TVA, accès à la profession avec « Source : KBO public search », zone, horaires, équipe (`pages/d-a-propos-full.png`). Six familles de travaux, réelles et détaillées (`pages/d-services-full.png`). Marquage honnête (« description d'exemple », « à confirmer », « exemple »). Mais les chantiers n'ont ni commune, ni année, ni surface, ni durée. Les engagements sont génériques (« Écoute », « Passion du métier »). Aides réduites à une ligne (TVA 6 %). FAQ de 3 questions. Méthode sans durées. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un h1 par page, titres uniques (`info.json`). 0 FAIL à l'audit. robots.txt et sitemap présents dans `dist/` (WARN = faux positif sous `base`). |
| Animations/Transitions | 7 | Transition continue entre pages (`d-90-transition-*`, `d-91-after-nav`). Survols réels sur les services et les boutons. Carte chantier traitée par un filet seul (`h-06`), onglet « 1 Accueil » en couleur seule (`gabarits-item` `colorOnly` h-04). `idleMotion` false, ce qui convient à un cartouche. |
| Accessibilité | 8 | Axe : 0 violation sur l'accueil et sur une réalisation. Lien d'évitement en premier, focus visible, pas de piège. La violation de contraste de la « 404 » de QA concerne la page de repli du serveur, pas le gabarit. |
| WPO | 8 | LCP mobile ralenti à 1,2 s, CLS 0, pas de préchargeur. Page la plus lourde ~1 Mo (images 871 Ko). JS 6 Ko gz. |
| Responsive | 8 | Mobile composé : le numéro passe en tête, barre au pouce (`home/m-01-hero.png`). Aucun débordement. Gros vides entre « 02 » et « Deux ouvriers qualifiés » sur `pages/m-a-propos-full.png`. |
| Markup/Méta-données | 8 | 0 FAIL à l'audit, og.jpg et favicon présents dans `dist/`, aucune image cassée (`info.json`). |

## Lecture étalon (unionconstruction.ca, `pages/etalon-planche.png`)

**proche.** Le cartouche d'accueil mobile (`home/m-01-hero.png`) tient la comparaison pour la netteté des filets
et l'autorité du numéro, qui occupe toute la largeur sans perdre sa lisibilité. Les petites colonnes BCE, zone et
accès à la profession sont rangées aussi proprement que les coordonnées d'Union. L'étalon garde deux avantages :
- un vide maîtrisé et une seule échelle de texte par bloc ;
- un sigle dessiné qui sert d'image.

Le gabarit enchaîne des listes denses (services en accueil) et des photos de chantier de qualité inégale.

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en 3 s, à 1 clic de chaque page. Il y a l'aplat corail « Demander un devis » en accueil, l'onglet « 5 Devis » en bureau et la case « Devis » de la barre basse en mobile. Il y a aussi « Demander un devis pour ces travaux » sous chaque service et « pour un projet proche » sur chaque chantier. Téléphone cliquable partout.
- **V5 (réalisations)** : 7 fiches, filtrées par type avec compteurs ; photos en cours puis après. Pas de filtre par commune : aucune commune n'est prouvée, c'est correct.
- **Contenus obligatoires** : services (6, avec ce qui est compris), réalisations, méthode (5 étapes), devis (formulaire en 3 étapes, pièces jointes, téléphone), zone, conformité (BCE, TVA, accès à la profession sourcés). L'assurance décennale est absente parce qu'elle n'est pas prouvée, ce qui est correct. Aucun délai de réponse : il n'est pas prouvé, l'absence est correcte.
- **Données d'exemple** : marquées là où elles s'affichent (« description d'exemple » sur les cartes, « titre et description d'exemple, à confirmer » et cinq « à confirmer » sur la fiche, « exemple » sur 3 étapes de méthode et sur la TVA). Le titre des cartes chantier vient du champ `sujet` des photos. La carte ne marque que la description, alors que la fiche marque aussi le titre : marquage à harmoniser (F3).

## Corrections, les plus rentables d'abord

1. **F2 · design** : `gabarits-item/d-01-hero.png` (et les 6 autres fiches). La ligne cartouche aligne cinq cases, dont quatre « à confirmer » en pointillé : le cartouche, signature du site, paraît vide. Ne rendre que les champs connus (type, nombre de photos, ouvrage) et masquer les champs `null`. Le marquage « à confirmer » ne reste que pour le titre et la description.
2. **F2 · design et contenu** : `pages/d-a-propos-full.png` et accueil (`pages/d-home-full.png`, bas de page). Le bloc « Engagements » montre cinq mots génériques collés au bas de cases hautes et vides de moitié. Le retirer de l'accueil, où il double « Le patron », et sur « Le patron » le passer en une ligne de filets compacte. Ne lui associer de preuve que si elle vient des données.
3. **F2 · design et usabilité** : `home/h-06-rest/hover.png`. Au survol, la carte chantier n'a qu'un filet corail de 1 px (`colorOnly`). Lui donner le traitement des lignes de services (`h-05`, inversion claire) ou une légère poussée de l'image, dans la même voix. Faire de même pour l'onglet de nav en couleur seule (`gabarits-item` h-04).
4. **F2 · design** : logo vert en bas à droite de la photo « Salle de bain sous toiture » (`pages/d-realisations-full.png` ; `pages/d-services-full.png`, Aménagements intérieurs). Recadrer la photo au-dessus du logo (sharp), puis régénérer ses dimensions.
5. **F2 · créativité** : sur les feuilles intérieures (`pages/d-*-top.png`), le dépliage ne se voit que dans la case « FEUILLE n/5 ». Cette case de 235 × 305 px est vide sur ses deux tiers hauts. Y porter le cartouche réduit (nom, numéro de feuille, BCE), à la manière d'un cartouche de plan, pour que chaque page se lise comme une feuille du même plan sans changer de concept.
6. **F3 · design** : `pages/m-a-propos-full.png`. Bloc équipe en mobile : environ 120 px de vide entre chaque numéro (« 02 », « 03 ») et son libellé. Coller le numéro au libellé.
7. **F3 · contenu** : Aides réduites à TVA 6 %, FAQ à 3 questions, méthode sans durée (`pages/d-services-full.png`, `pages/d-devis-full.png`). Compléter seulement avec ce que prouvent `client/` et `fiche-metier.json` (liens officiels Rénopack et PEB sans montant), sinon laisser en l'état.
8. **F3 · contenu** : cartes chantier (`pages/d-realisations-full.png`). Le libellé « description d'exemple » est à harmoniser avec la fiche, qui dit « titre et description d'exemple ».

Aucun F0 ni F1.

## Mesures

LCP mobile 1204 ms (accueil), 1112 ms (réalisation). CLS 0. Pas de préchargeur. 60 fps. 0 violation axe sérieuse
sur les pages du gabarit. Aucun débordement (bureau et mobile, 6 pages). `noHoverChange` vide. `colorOnly` : h-06
(accueil, carte chantier) et h-04 (réalisation, onglet). `idleMotion` false. Audit : 0 FAIL, 4 WARN (2 phrases
répétées, robots et sitemap faux positifs sous `base`). Console : 0 erreur sur les 12 vues.
Non noté : le ressenti du mouvement (vu sur images fixes seulement).

## Verdict

**A_REVISER**. Note pondérée du critique 7,6, sous le seuil de 8. L'étalon est `proche`, il n'y a ni F0 ni F1 :
seule la note bloque. Les corrections 1 à 5 visent la note Design (7,5 → 8) et la note Créativité.
