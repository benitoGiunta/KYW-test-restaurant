# JURY 1 : installation-electrique-d03 « Journée allumée »

Estimation, sans lien avec Awwwards. **Note de l'auteur du jury, pas d'un critique indépendant** : aucun outil de
sous-agent n'était disponible dans cette session. Le jury n'a pas construit le site et n'a lu ni son code source, ni
DESIGN.md, ni les jurys précédents. Il a appliqué la consigne du critique « sans sous-agent » : tout part de 6, et
chaque point au-dessus repose sur une capture. Date : 23/12/2026.
Preuves : `QA-jury1.md` (accueil, services, 404) et captures ciblées dans
`.shots-installation-electrique-d03-jury1/cible/` (devis, réalisations, fiche `realisations/tableau-electrique`, planches
`p1.png`, `p2.png`), mesure des débordements à 360, 390 et 1440 px (`.logs/jury-d03-ovf.log`).

**L'idée telle que le jury la lit** : une journée chez soi de 7h à 23h. À chaque heure, une pièce éclairée par
l'électricien, sur un fond qui prend la couleur de l'heure, guidée par une règle horaire présente sur toutes les pages.
**Note pondérée stricte : 6,6** (0,4 × 6,5 Design + 0,3 × 6,5 Usabilité + 0,2 × 7,0 Créativité + 0,1 × 6,5 Contenu)
**Estimation jury : environ 7,7** (note stricte + 1,1)
**Bande (d'après l'estimation)** : zone Site of the Day (7,2 et plus), mais sous le seuil de 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | home/d-01 : titre serif avec heure en italique, légendes mono, à-plat pêche. La mise en page est soignée. home/d-03, d-04 : les fonds aubergine puis nuit portent bien la progression. En contre : cible/realisations/d-03, la grille des réalisations est collée au bord gauche (0 à 1280 px contre 80 à 1360 pour le conteneur) avec une marge vide à droite. cible/devis/d-04 : champs fichier et date natifs (« Choose File », « mm/dd/yyyy »). Photos de téléphone de qualité inégale (home/d-04 : 23h, mur flou recadré). |
| Usabilité (30 %) | 6,5 | « Devis » est dans l'en-tête de chaque page (d-01, m-01). Le lien d'évitement « Aller au contenu » est le premier arrêt clavier, le focus est visible, CLS 0. En contre : sur mobile, aucun numéro d'appel visible au premier écran de l'accueil, des services et des réalisations (`telVisible` 0 à 360 et 390). Sur mobile, le titre de l'accueil passe sous la ligne de flottaison (home/m-01 : la règle et la photo prennent l'écran). Le formulaire de devis tient en un seul bloc. |
| Créativité (20 %) | 7,0 | L'idée se lit sans explication : la règle horaire suit sur toutes les pages (gabarits-item/d-01 « 10h00, bureau », cible/devis/d-01 « 18h00, façade »). La couleur change avec l'heure, la frise défile à l'horizontale (home/d-03 : deux heures en transition). Une note honnête à l'écran explique la convention (home/d-04). L'exécution reste en retrait de la référence (voir l'étalon). |
| Contenu (10 %) | 6,5 | Vraies données du client : adresse, TVA, horaires, 13 communes, prix de départ en HTVA, FAQ RGIE, étapes de conformité (home/d-05, m-05). Avis avec sa source. Marquages « non communiquée* » et « Illustratif ». En contre : les fiches de réalisation sont presque vides (cible/realisations-tableau-electrique/d-01 : la description « Tableau électrique. » répète le titre, « 7h00, cuisine » est accolé à un tableau électrique, pas de commune, d'année ni de contrainte). Aucun délai de réponse annoncé (« délai » ne figure sur aucune page). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | `<title>` propres, JSON-LD Electrician, robots.txt et sitemap présents dans le dist du gabarit (les WARN de l'audit viennent du service sous le chemin `/gabarits/…`) |
| Animations/Transitions | 6,5 | Frise horizontale animée au défilement, volet sombre entre pages (d-90 a/b/c), soulignés qui s'animent au survol (`backgroundSize`). Logo sans retour au survol (`noHoverChange` h-03). |
| Accessibilité | 7,5 | Axe : 0 violation sur les pages du gabarit, focus visible, lien d'évitement en premier, mouvement réduit sans texte caché |
| WPO | 7 | LCP mobile 1,25 s, CLS 0. FPS de défilement mobile de l'accueil : 29. `/realisations/` pèse environ 2 Mo. |
| Responsive | 6,5 | Pas de débordement horizontal, mais grille des réalisations décalée à 360 et 390 px (0 à 328 contre 16 à 344). Titre de l'accueil sous la ligne de flottaison sur mobile. |
| Balisage/Métadonnées | 7 | noindex, mention de maquette, pied de page KYW, og.jpg |

## Lecture étalon (ditiswatt, desktop-frame-3) : `en_dessous`
- Côte à côte : home/d-01 et home/d-03, contre `data/portfolio-installation-electrique/captures/ditiswatt/desktop-frame-3.png`.
- **Couleur et récit** : le principe est tenu. Fond pêche à 7h, sable à 14h, aubergine à 21h, nuit à 23h. La règle
  avance et les photos gardent leurs couleurs. Sur ce point, le gabarit est proche.
- **Composition** : ditiswatt montre un seul sujet centré, sans interface. Ici, chaque heure partage l'écran à 50/50
  avec une colonne chargée : 3 liens de services, un bouton, une fiche technique en trois lignes. C'est l'« interface
  parasite » que la direction devait éviter.
- **Soin du détail** : les photos de téléphone (23h floue, cuisine à 7h sombre et de travers) ne tiennent pas face au
  rendu cohérent de ditiswatt. La transition entre heures est un défilement latéral de panneaux (d-03 coupé en deux) :
  la lumière ne passe pas progressivement du jour à la nuit.
- **Typographie** : égale, voire meilleure. Le serif avec l'heure en italique et les légendes mono sont plus raffinés.

## Lecture métier
- **Parcours principal V2 (devis)** : le bouton « Devis » noir est dans l'en-tête de toutes les pages du gabarit,
  bureau et mobile. Il se trouve en moins de 3 s, à 1 clic. Le 404 propre au gabarit a aussi son en-tête. Le 404
  capturé par la QA est celui du dépôt, servi à la racine : ce n'est pas un défaut du gabarit.
- **Contenus obligatoires** :
  - Services par besoin : présents (« Une panne électrique ? », « Vous construisez », « Vente, raccordement ou contrôle négatif »).
  - Parcours RGIE : présent (étapes numérotées, délai de 18 mois).
  - Zone : présente (13 communes, point de départ).
  - Certifications : présentes, marquées « Illustratif, à confirmer ».
  - Devis qualifiant : les champs sont là (type de travaux, bâtiment, année, commune, PV, photos, échéance). Il manque
    les étapes, le délai de réponse et la visite technique.
  - Réalisations : présentes mais pauvres (fiches sans commune, année, contrainte ni avant/après).
  - **Urgence et contact direct : absent sur mobile.** Pas de bouton d'appel persistant ; le numéro n'apparaît qu'en
    pied de page et sur Devis.
- **Données d'exemple marquées** : oui, là où elles s'affichent (« non communiquée* » avec renvoi, étiquette
  « Illustratif », note sur les heures, « Formulaire de démonstration : rien n'est envoyé »).

## Corrections, les plus rentables d'abord
1. **F1 · design** : réalisations, grille décalée. Mesure : 0 à 1280 px à 1440 de large, 0 à 328 à 360, alors que le
   conteneur va de 80 à 1360 (16 à 344 sur mobile). Les vignettes touchent le bord gauche et laissent 160 px vides à
   droite (cible/realisations/d-02, d-03). Aligner la grille sur le conteneur.
2. **F1 · contenu** : fiches de réalisation presque vides (cible/realisations-tableau-electrique/d-01 à d-03).
   - La description répète le titre (« Tableau électrique. »).
   - L'heure et le lieu sont incohérents (« 7h00, cuisine » sur un tableau électrique).
   - Il manque commune, année, type, contrainte, texte court et, si possible, avant/après.
   Remplir les champs du modèle de données (marqués « illustratif » quand ils ne sont pas prouvés) et associer à chaque
   fiche une heure et un lieu cohérents avec la photo.
3. **F1 · usabilité** : aucun numéro d'appel visible au premier écran mobile (`telVisible` 0 sur accueil, services et
   réalisations à 360 et 390). Le contenu obligatoire « bouton d'appel persistant sur mobile » manque. Ajouter
   « Appeler » à côté de « Devis » dans l'en-tête mobile, ou une barre basse persistante, et le numéro dans l'en-tête
   bureau.
4. **F2 · design** : alléger la colonne de chaque heure de la frise (home/d-01, d-03) : un seul service lié et
   « Je veux ça chez moi », fiche technique repliée. La photo redevient le sujet unique, comme le demande l'étalon.
5. **F2 · usabilité** : accueil mobile (home/m-01), le titre « 7h00, la cuisine s'allume » et l'offre sont sous la
   ligne de flottaison. Placer le titre au-dessus de la photo sur mobile, ou réduire la photo à environ 45 vh.
6. **F2 · design** : formulaire de devis (cible/devis/d-04). Styliser les champs fichier et date (bouton maison, nom du
   fichier, libellés en français) et découper en 2 à 4 étapes (travaux, bâtiment, pièces jointes, coordonnées).
7. **F2 · contenu** : annoncer sous le titre Devis le délai de réponse et la visite technique, gratuite ou facturée
   (« délai » ne figure sur aucune page). Marquer « illustratif » si ce n'est pas prouvé.
8. **F2 · design** : photo de 23h (home/d-04, m-03 : mur flou recadré). C'est la plus faible et elle clôt le récit.
   La remplacer par une vue de nuit lisible (la lanterne de façade de la page Devis, par exemple).
9. **F3 · design** : la même photo de bureau sert en tête de Services et pour « Électricité tertiaire »
   (gabarits-item/m-01, m-04). En utiliser une autre.
10. **F3 · design** : le logo « Dyvelec » n'a aucun retour au survol (`noHoverChange` h-03, h-04). Ajouter un
    souligné ou un changement d'opacité.
11. **F3 · contenu** : « à partir de 55 € HTVA » apparaît deux fois sur Services (WARN de l'audit). Vérifier que ce
    n'est pas une copie par erreur.

## Mesuré
- LCP mobile 1248 ms (accueil) et 1304 ms (services), CLS 0 partout.
- FPS de défilement : bureau 55 à 60, mobile 29 (accueil, navigateur logiciel, valeur plancher).
- Axe : 0 violation sérieuse sur les pages du gabarit. Les 2 `color-contrast` relevés viennent du 404 global du dépôt.
- Débordement horizontal : aucun (`scrollWidth` = 0 ; aucun élément de `main` hors écran à 360 et 390). Grille des
  réalisations décalée (voir correction 1).
- Survol sans réaction : le logo seulement. `desktop.idleMotion` false (rien ne bouge au repos, ce qui convient au
  concept).
- Audit : 0 FAIL, 3 WARN (robots et sitemap : faux positifs, présents dans le dist ; une phrase répétée).
- Non noté : le ressenti du mouvement de la frise (images fixes).

## Verdict : **A_REVISER**
L'estimation jury (environ 7,7) est sous le seuil de 8, l'étalon est `en_dessous`, et il reste 3 F1 (grille des
réalisations, fiches de réalisation, appel mobile). Les corrections 1 à 5 sont les plus rentables pour la passe 2.
