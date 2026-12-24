# Jury 1 : entreprise-generale-d07-pierre-du-pays (direction d07 « Pierre du pays »)

Estimation, sans lien avec Awwwards. **Auto-notation** (pas d'outil Agent dans ce run : aucun sous-agent neuf
possible), faite sur preuves seulement, sans lire le code ni DESIGN.md, RAPPORT.md ou ETAT.md. Le juge n'a pas construit
le site. 7 pages au 22/12/2026 : home, réalisations, fiche `batiment-en-pierre`, savoir-faire, entreprise, rendez-vous,
404 racine.

Preuves :
- QA-jury1 : `.shots-entreprise-generale-d07-pierre-du-pays-jury1/` (home, gabarits-item = réalisations, 404 racine).
- Captures ciblées ajoutées (le crawl ne voit que 3 pages) : `.shots-entreprise-generale-d07-pierre-du-pays-jury1b/`
  (savoir-faire, entreprise, rendez-vous, realisations-batiment-en-pierre), avec une planche par dossier.
- Test de la signature (clic « Pierre bleue » sur la home, 1440) : `/tmp/claude-0/s/467410499116/scratchpad/clic-a.png`
  (250 ms, fondu en cours) et `clic-b.png` (1,75 s).

**L'idée lue sur les captures :** une entreprise de Malonne montre ses maisons de brique, de pierre bleue et de bois.
La façade occupe l'écran et une bande de trois matières en pied l'accompagne. Choisir une matière fait passer la photo
en fondu sur le détail posé.

**Note pondérée (stricte) : 6.5** (0,4 × 6,4 + 0,3 × 7,0 + 0,2 × 6,0 + 0,1 × 6,8 = 6,54)
**Estimation jury : environ 7.6** (note stricte + 1,1, décalage de `calibration.md`)
**Bande :** fourchette Site of the Day (7,2 et plus) pour l'estimation, mais **sous le seuil_jury de 8** (note stricte 6,5).

| Critère | Note | Preuves |
|---|---|---|
| Design (40 %) | 6.4 | + `home/d-01-hero` : façade plein cadre, titre serif clair sur fond assombri, bande de trois colonnes calcaire (#e2ded4) aux filets fins et soulignés sobres. La palette tient : anthracite, pierre, un filet terre cuite sur la matière active. Le couple serif de titre et grotesque de texte est cohérent sur toutes les pages. − `gabarits-item/d-04`, `d-05` et `jury1b/realisations-batiment-en-pierre/d-01…d-05` : photos portrait encadrées de **bandes blanches incrustées** et **tampon vert « DEPASSE ERIC 0479 25 26 16 »** en coin, sur fond anthracite : l'effet est sale. − `clic-b.png`, `d-01-hero` : à 1440 px, les photos de téléphone agrandies au hero restent molles. − `jury1b/entreprise/d-01…d-06` et `rendez-vous/d-03…d-06` : listes en petit corps dans de larges champs sombres, aucune image, la page entreprise est un tableau de lignes. − `gabarits-item/d-04` : 500 px de vide anthracite à droite de la photo portrait. |
| Usabilité (30 %) | 7.0 | + « Rendez-vous » est en bouton plein en haut à droite sur toutes les pages capturées (d-01 de chaque dossier) et sur mobile (m-01, visible sans menu caché). Téléphone et « Prendre rendez-vous » sont dans le pied. + 0 erreur console, 0 requête en échec, 0 débordement, CLS 0, focus visible (k-01…k-04). Formulaire étiqueté, deux colonnes au bureau et une sur mobile (`rendez-vous/d-03`, `m-03`), qui annonce honnêtement « rien n'est envoyé par ce site ». − Pas de lien d'évitement (`skipLinkFirst: false` partout). − `hover.noHoverChange` : bouton « Brique » (h-01) et marque du pied (h-06). Les liens n'ont qu'un soulignement épaissi (h-02, h-05). |
| Créativité (20 %) | 6.0 | + La bande de matières pilote le hero : `clic-a` puis `clic-b` montrent un fondu vers une porte cernée de pierre bleue, et le filet terre cuite glisse sous la colonne choisie. C'est une vraie signature, fidèle au métier. − Elle s'arrête là : savoir-faire (`jury1b/savoir-faire/d-01…d-06`) empile les trois matières en blocs image et liste sans la reprendre. La liste des réalisations n'est qu'une alternance image/titre. La home ne compte que 5 écrans (hero, une grande photo, une fiche, l'encart du fondateur, le pied). |
| Contenu (10 %) | 6.8 | + Coordonnées réelles, BCE 0886.342.250, accès à la profession, zone (Namur, Hainaut, Brabant wallon), TVA à 6 % avec lien SPF, 5 étapes, FAQ, 7 réalisations avec type et matières. Les données d'exemple sont marquées partout (« titre d'exemple », « exemple » sur les étapes et la visite, intro des réalisations « exemples à confirmer »). − Les fiches n'ont ni commune, ni année, ni surface, ni durée. Les réalisations n'ont pas de filtre. Aucun délai de réponse sur rendez-vous. Aucune garantie ni assurance (décennale, RC). Les étapes n'ont pas de durée. |

| Développeur | Note | Preuves |
|---|---|---|
| Sémantique/SEO | 6.5 | H1 unique et juste par page (QA-jury1). Audit : pas de robots.txt (niveau dépôt) ; phrase répétée ×3 « Voir ce détail chez vous Voir la réalisation » (savoir-faire). |
| Animations/Transitions | 6.5 | Fondu du hero au choix d'une matière (`clic-a/b`). Fondu de page (`d-90-transition-a…c`). Survols minces (h-01 sans changement, soulignés épaissis). |
| Accessibilité | 7.0 | 0 violation axe sur les pages du gabarit. Focus visible. Pas de lien d'évitement. La 404 capturée est la 404 racine du dépôt (contraste du pied 4,36:1), hors gabarit. |
| WPO | 8.0 | LCP mobile 1,8 s (4x CPU, 4G lente), CLS 0, 60 i/s sur bureau et mobile. |
| Responsive | 7.5 | Mobile sans débordement, onglets de matières en barre (`home/m-02`), formulaire en une colonne (`rendez-vous/m-03`), réalisations empilées. |
| Markup/Méta | 6.5 | noindex et mention de maquette présents (pied, `home/d-07`). Pas de sitemap servi à la racine (audit WARN). |

## Lecture étalon : `proche`

Comparaison entre `home/d-01-hero.png` et `clic-b.png` d'un côté, `data/portfolio-entreprise-generale/captures/belgradearbor/desktop-frame-5.png` de l'autre.
- **Composition : proche.** La photo tient l'écran et change par fondu lent au choix d'une entrée, sans interface criarde. La bande est en pied, sans panneau latéral, comme le cahier le demande.
- **Typographie : un cran en dessous.** La retenue est là : un seul serif de titre, des noms de matières en serif, l'italique sur l'entrée active. Il manque le contraste d'échelle de l'étalon (liste « Wing B / Wing V / Retail » en grand serif condensé face à un texte courant fin). Ici le titre du hero et les noms de matières vivent sur deux tailles moyennes.
- **Soin du détail : en dessous.** L'étalon a une image nette et éclairée et un en-tête-pilule au contour fin. Le gabarit a des photos de téléphone molles au hero et, dans les réalisations, des bandes blanches et des tampons visibles.
- Le hero tient la comparaison. Les pages intérieures (réalisations, entreprise) ne la tiennent pas encore.

## Lecture métier

- **Parcours principal V2 (demande de devis ou visite) :** trouvable en moins de 3 s et à 1 clic depuis chaque page.
  Le bouton plein « Rendez-vous » est en en-tête sur les 6 pages capturées et sur mobile ; il y a aussi « Prendre
  rendez-vous » et le téléphone dans le pied, et l'encart « Eric Depasse suit le chantier » en bas de chaque page. Le
  formulaire est qualifiant (détail, type de travaux, commune, surface, budget, échéance, projet, nom, téléphone) et
  passe par un e-mail préparé. **Manquent le délai de réponse annoncé et l'invitation explicite à joindre les plans**,
  hormis la phrase d'intro.
- **Parcours V5 (réalisations) :** à 1 clic (« Réalisations » en tête de navigation, fiche reliée depuis la home et
  savoir-faire, « Suivante » dans la fiche). Il n'y a pas de filtre par type ni par commune, et pas de fiche chiffrée.
- **Contenus obligatoires :**
  - Services : présents (« Les travaux », 6 entrées sur entreprise, et savoir-faire).
  - Réalisations : présentes mais incomplètes (pas de commune, d'année ni de surface).
  - Méthode : présente (5 étapes sur rendez-vous, sans durées).
  - Demande de devis : présente (formulaire et téléphone, sans délai).
  - Zone : présente (entreprise).
  - Garanties et conformité : **partielles** (BCE, accès à la profession et TVA présents ; assurance et garanties absentes).
- **Données d'exemple :** marquées là où elles s'affichent : titres de réalisations, étapes, visite sur place, TVA à
  6 %, intro des réalisations. « 25 ans d'expérience » est attribué au fondateur. Je n'ai rien trouvé d'inventé sans
  marque.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F1 | design | Photos sales dans les réalisations : les bandes blanches incrustées de part et d'autre et le tampon vert « DEPASSE ERIC 0479… » en coin (`gabarits-item/d-04`, `d-05`, fiche `batiment-en-pierre` d-01…d-05, toutes ses photos ; vérifier aussi le bord droit de la photo salle de bain en `gabarits-item/d-06`). Recadrer chaque fichier au vif (hors bandes et hors tampon) ou remplacer la photo. Ne jamais poser une photo à fond blanc sur l'anthracite. |
| 2 | F2 | creativite | Étendre la signature au-delà du hero de la home. Sur savoir-faire, la bande des trois matières en pied doit piloter une grande photo en fondu, comme sur la home, plutôt que trois blocs empilés. Dans la liste des réalisations, un repère de matière (filet terre cuite, nom en serif) sur chaque projet relie la liste à la bande. |
| 3 | F2 | design | Pages entreprise et rendez-vous sans image et en petit corps dans de larges champs sombres (`jury1b/entreprise/d-01…d-06`, `rendez-vous/d-04…d-06`). Ajouter une photo de chantier ou du fondateur en tête d'entreprise, monter le corps des listes (au moins 17-18 px au bureau) et resserrer la colonne. |
| 4 | F2 | design | Hero mou à 1440 (`d-01-hero`, `clic-b`) : choisir pour chaque matière la photo la plus nette, limiter son agrandissement (hauteur du hero ou recadrage plus serré) et, au besoin, un léger grain ou voile qui assume la photo de chantier. |
| 5 | F2 | contenu | Fiches de réalisation : ajouter commune, année, surface et durée (marquées « exemple » si illustratives), plus un filtre par type sur la liste. Rendez-vous : annoncer un délai de réponse et des durées par étape. Entreprise : un bloc « Garanties et assurances » (décennale, RC), marqué « à confirmer » si inconnu. |
| 6 | F2 | usabilite | Survols : les boutons de matière « Brique / Pierre bleue / Bois » ne réagissent pas (h-01) ; prévisualiser le filet terre cuite ou assombrir la vignette au survol. Donner aux liens « Voir ce détail chez vous » un traitement plus franc qu'un soulignement épaissi (h-02). |
| 7 | F3 | design | `gabarits-item/d-04` : vide anthracite de 500 px à droite de la photo portrait ; caler le titre du projet dans cet espace ou passer la photo en paysage. |
| 8 | F3 | technique | Ajouter un lien d'évitement en premier focus. Donner des libellés distincts aux liens répétés de savoir-faire (audit : phrase ×3). robots.txt et sitemap racine relèvent du dépôt, pas du gabarit. |

## Verdict : **A_REVISER**

La note pondérée stricte (6,5) est sous le seuil_jury de 8 et il reste un F1 (photos à bandes blanches et tampon). L'étalon est
`proche`, et il n'y a aucun F0.
