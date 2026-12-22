# Jury 1 · entreprise-generale-d06-projet-en-quatre-questions (passe 1, seuil 8)

Estimation, sans lien avec Awwwards. **Note du critique : auto-notation (`self`)** : cette session d'agent n'a pas d'outil Agent, donc pas de sous-agent neuf. Le juge n'a ni construit ce gabarit ni lu son code source, n'a ouvert ni DESIGN.md ni les jurys précédents ni `calibration.md` avant de noter, et a noté uniquement sur les captures et les mesures. 7 pages + la 404 du gabarit, le 22/12/2026.

Preuves : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury1/` (home, gabarits-item = services, 404 brute de serve.mjs ; ajoutées pendant ce jury : realisations, contact, tva-et-permis, a-propos ; `parcours/` = parcours scripté du bon, bureau et mobile, 404 du gabarit, persistance d'une page à l'autre), `etalon-planche.png`, audit dans `QA-jury1.md`.

**L'idée, telle que le critique la lit :** une entreprise générale qui remplace la page d'accueil par un bon de demande de devis à quatre cases : chaque réponse s'imprime à la machine dans un ticket sombre qui vous suit ensuite sur tout le site.
**Note du critique : 6,9** (0,4 × 6,5 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,0 Créativité + 0,1 × 6,0 Contenu = 6,85, échelle stricte)
**Estimation jury : environ 8,0** (note du critique + 1,1, décalage mesuré sur deux sites seulement)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus). Le verdict se prend sur la note stricte du critique.

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 6,5 | `home/d-01-hero.png` : écran partagé net, questions à gauche et ticket sombre à droite avec perforation et encoches ; trois voix typographiques tenues (grotesque étendue, mono, sans-serif). Mais sous le hero, la grille se répète (`home/d-03`, `tva-et-permis/d-01`, `a-propos/d-03` : titre, puis liste à filets pointillés) ; photos de largeurs inégales et tampon vert du client qui déborde du cadre (`home/d-04-scroll.png` colonne du milieu, `realisations/d-04-scroll.png` les deux photos, `gabarits-item/d-03-scroll.png` photo rénovation en retrait). |
| Usabilité (30 %) | 7,5 | `parcours/d-1-apres-q1.png` → `d-3-complet.png` → `d-4-envoi.png` : quatre réponses, chaque case se remplit, « Modifier » sur chaque ligne, puis envoi ; 0 erreur JS. La fiche persiste d'une page à l'autre (`d-contact-apres-reponse.png`, 1/4) ; « Remplir le bon avec ce type » ouvre `?type=extensions` avec la case 1 remplie. Mobile : barre fixe « n/4 remplies » + « Reprendre le bon » (`home/m-03`). Moins : sur mobile, le tiroir ouvert se superpose au ticket de la page (`parcours/m-5-barre.png`) ; la navigation mobile prend deux lignes et 280 px (`home/m-01-hero.png`). |
| Créativité (20 %) | 7,0 | Le ticket rempli à la machine (curseur bloc, `home/k-02-focus.png`, `parcours/d-1-apres-q1.png` « Permis : à v▌ ») est une vraie idée de métier ; la 404 reprend le principe des cases (`parcours/d-404-gabarit.png`). Hors du hero, plus rien ne porte la signature : services, réalisations et entreprise sont des pages de liste ordinaires. Pas de mouvement au repos (`idleMotion: false`), cohérent avec le concept. |
| Contenu (10 %) | 6,0 | Vraies photos de chantier, avant/après, données d'exemple marquées (« Étape d'exemple » `home/d-05`, « Titre et texte d'exemple » `realisations/d-01`, « Texte d'exemple » `tva-et-permis/d-01`), page TVA honnête avec renvois SPF et SPW. Moins : légendes « En cours ou avant » qui hésitent (`realisations/d-02`) ; libellés en double « Deux ouvriers qualifiés / Ouvriers », « Un apprenti / Apprenti » (`a-propos/d-03`) ; phrase TVA répétée deux fois (`tva-et-permis/d-01`) ; « Lundi Au Vendredi » (`home/d-07`). |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 7 | audit 0 FAIL ; les WARN robots et sitemap sont des faux positifs connus sous `base` ; h1 présent sur chaque page capturée |
| Animations/Transitions | 6 | machine à écrire du ticket, survols francs qui remplissent les boutons (`home/h-04`, `h-05`, `gabarits-item/h-02`) ; aucune transition de page (`d-90`) ; téléphone de l'en-tête sans retour au survol (`home/h-03`, `contact/h-04` dans `noHoverChange`) |
| Accessibilité | 7,5 | 0 violation axe sérieuse sur les 6 pages du site ; clavier : 12 arrêts, pas de piège ; anneau de focus visible mais serré sur le logo (`home/k-02`) ; la violation de contraste de `QA-jury1.md` porte sur la 404 brute du serveur, pas sur le gabarit |
| WPO | 7,5 | LCP mobile bridé 1,0 à 1,3 s (2,3 s sur services, une image) ; CLS ≤ 0,002 ; défilement 55 à 60 i/s ; réalisations pèse ~2,1 Mo dont 1,95 Mo d'images |
| Responsive | 7 | aucun débordement horizontal (bureau et mobile, 7 pages) ; ticket et barre fixe repensés pour le mobile ; navigation mobile sur deux lignes |
| Markup/Méta | 7 | `noindex` et mention « Maquette KYW, certaines données sont illustratives » présents ; pied KYW présent ; logo KYW absent de la capture de la 404 du gabarit à 1,2 s (`parcours/d-404-gabarit.png`, « Réalisé par » sans logo) |

## Lecture étalon : `proche`

Planche : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury1/etalon-planche.png` (gabarit `home/d-01-hero.png` et `parcours/d-3-complet.png` contre Cover `captures/cover/desktop-frame-4.png`).

- **Composition** : même grammaire que Cover (une carte sombre, un champ clair, une seule action par carte, beaucoup d'air). Le hero tient la comparaison.
- **Typographie** : la grotesque étendue et la mono du ticket ont autant de caractère que le serif de Cover ; il manque la hiérarchie par l'opacité que Cover obtient avec ses étapes estompées. Ici, les quatre lignes vides du ticket au départ (`home/d-01`) sont plates.
- **Détail** : Cover soigne rayons, ombres douces et alignement des photos. Le gabarit a de bons détails sur le ticket (encoches, perforation, cases vertes), mais pas plus bas : photos de proportions inégales, tampons qui débordent, pages intérieures en simples listes.
- Verdict : le hero et la fiche remplie sont au niveau de l'étalon (`proche`) ; le reste du site est en dessous.

## Lecture métier

- **Parcours principal (V2, devis)** : trouvable en 3 s (« Le bon » en tête de la navigation, ticket au premier écran) et à 1 clic de chaque page (onglet « Le bon », bouton « Remplir le bon » sur services, réalisations, TVA et entreprise, barre fixe sur mobile, « Demander un devis » dans le pied). Conforme.
- **V5 (réalisations puis contact)** : à 1 clic par la navigation ; fiches avec avant/après et bouton vers le bon. Pas de filtre par type ni par commune, alors que la fiche métier le demande.
- **Contenus obligatoires** : services par type (6 types avec leur contenu) : oui. Réalisations : oui, mais ni commune, ni année, ni surface, même marquées « exemple ». Méthode : 5 étapes, mais pas « permis et aides », pas de réception provisoire ni définitive, aucune durée. Demande de devis : étapes, téléphone, échéance, photos jointes à l'e-mail ; aucun délai de réponse. Zone d'intervention : oui (`a-propos`, liste de provinces, sans rayon). Garanties et conformité : BCE, TVA et accès à la profession, avec la source ; décennale absente (correct si elle n'est pas prouvée).
- **Données d'exemple** : marquées là où elles s'affichent (étapes, titres de réalisations, texte TVA). Aucune donnée inventée non marquée n'a été relevée sur les captures.

## Corrections, les plus rentables d'abord

1. **F1 · design** : `realisations/d-04-scroll.png`, `home/d-04-scroll.png` (colonne du milieu) et `gabarits-item/d-03-scroll.png`. Les photos portrait sont centrées dans une colonne paysage, ce qui laisse des marges blanches, et le tampon vert du client sort du cadre de la photo. Donner à chaque grille un même ratio recadré (`object-fit: cover` sur un cadre fixe) et retirer ou recadrer le tampon pour qu'aucun élément ne dépasse la photo.
2. **F2 · creativite** : services, réalisations, TVA et entreprise ne reprennent rien du ticket. Garder le concept et l'étendre aux pages intérieures avec ses propres pièces : numéros de case en carré mono, perforation entre sections, bouton « Remplir le bon avec ce type » qui coche visiblement la case 1. Le visiteur doit sentir partout qu'il remplit la même fiche.
3. **F2 · usabilite** : `parcours/m-5-barre.png`. Sur mobile, le tiroir « Votre fiche » s'ouvre par-dessus le ticket de la page, et deux tickets se chevauchent. Ajouter un fond qui masque la page et un bouton de fermeture visible, ou ne pas ouvrir le tiroir quand le ticket de la page est à l'écran.
4. **F2 · contenu** : `realisations/d-02-scroll.png`. Remplacer la légende « En cours ou avant » par « Avant », « Pendant » ou « Après » selon la photo, sinon par une légende neutre. Ajouter commune, année et surface, marquées « exemple » si elles ne sont pas prouvées. Ajouter un filtre par type, qui peut réutiliser les six types du bon.
5. **F2 · contenu** : `home/d-05-scroll.png`, « Ce qui se passe ensuite ». Compléter la méthode avec « Permis et aides » et la réception provisoire puis définitive, et indiquer une durée par étape (marquée « exemple »).
6. **F2 · design** : `parcours/d-3-complet.png` et `d-1-apres-q1.png`. Une fois la fiche remplie, la colonne gauche ne garde qu'un titre et un bouton au-dessus de 350 px vides. La ligne « Travaux » remplie est plus haute que les autres. Remplir la colonne avec le récapitulatif « À vérifier à la visite » ou des projets comparables, et égaliser la hauteur des lignes du ticket.
7. **F3 · contenu** : `a-propos/d-03-scroll.png`, remplacer les libellés en double (« Ouvriers », « Apprenti ») par un rôle ou les supprimer ; `tva-et-permis/d-01-hero.png`, fusionner les deux phrases sur le taux réduit ; pied de page, écrire « Du lundi au vendredi ».
8. **F3 · usabilite** : `home/m-01-hero.png`. Sur mobile, la navigation sur deux lignes repousse la question 1 de 280 px : la passer sur une ligne défilante ou dans un menu.
9. **F3 · design** : `home/h-03`, `contact/h-04`, le téléphone de l'en-tête ne réagit pas au survol : lui donner le même soulignement que les liens de navigation. `home/k-02-focus.png` : ajouter 4 px de décalage au contour de focus du logo.
10. **F3 · technique** : `parcours/d-404-gabarit.png`. Le logo KYW du pied n'apparaît pas sur la 404 du gabarit après 1,2 s : vérifier son chemin ou son chargement différé sur cette page.
11. **F3 · contenu** : contact. N'afficher aucun délai de réponse sans preuve ; s'il en existe un dans les données du client, l'ajouter sous le bouton « Préparer l'e-mail ».

## Mesures

LCP mobile 1,0 à 1,3 s (services 2,3 s), CLS ≤ 0,002, aucun préchargeur, défilement 55 à 60 i/s, 0 violation axe sérieuse sur le site (1 sur la 404 brute du serveur, hors gabarit), aucun débordement horizontal, `noHoverChange` = téléphone de l'en-tête (home, contact), `colorOnly` = liens texte (pistes, pas des fautes), mouvement au repos : non, audit 0 FAIL et 2 WARN (faux positifs sous `base`). Non noté : la sensation du mouvement (machine à écrire), que des images fixes ne montrent pas.

## Verdict : **A_REVISER**

Note pondérée du critique 6,85 < seuil 8 ; étalon `proche` ; 0 F0 ; 1 F1 (photos et tampons qui débordent). Corriger d'abord les points 1 à 3.
