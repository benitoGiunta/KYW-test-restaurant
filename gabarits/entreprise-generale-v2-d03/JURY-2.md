# JURY-2 · entreprise-generale-v2-d03

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 5.9 < 7.2","5 F0/F1","4 F2 design/usabilité > 2"],"note_stricte":5.9,"notes":{"design":5.5,"usabilite":6,"creativite":6.5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"partielle"}
```

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | technique | Les 9 fiches affichent du code source sous « Chantier suivant », à toutes les largeurs (titre=… meta="Ligne suivante" href=… niveau="p" /> )}). Supprimer le reliquat après le bloc .suivant dans src/pages/realisations/[slug].astro (ligne 65 et la </ul> / )} qui suivent). |
| 2 | F0 | contenu | Statut « terminé » faux : statut() (src/data/voix.ts) le donne dès qu'une photo est fini. Garage et piscine (4 photos sur 5 en cours), Salle de bain (3 sur 4) et Combles aménagés (3 sur 4) sont dits terminés, et donnees.json ne donne aucun statut de chantier. N'écrire « terminé » que si toutes les photos sont finies. |
| 3 | F2 | design | Ligne ouverte à 1440 : la mosaïque n'occupe que la moitié gauche et la moitié droite reste vide. La signature demande une bande sur toute la largeur (signature partielle). |
| 4 | F3 | contenu | Écarts au cahier demandés par JURY-1 : ligne ouverte au chargement (Terrasses au lieu de l'annexe en brique), vignette unique au lieu des tranches de 24 px, galerie au lieu d'une ligne par photo, listes ouvertes sur Entreprise, « Ouvrir une réalisation » en lien et non en bouton. Mettre le cahier à jour. |
| 5 | F3 | contenu | Vocabulaire interne « registre » : « La prochaine ligne du registre », « N réalisations au registre » (zone), 404. |
| 6 | F3 | contenu | Page Entreprise : photo légendée « L'équipe sur les fondations » alors que actifs.json dit « deux ouvriers ». |
| 7 | F3 | technique | Vignettes de l'index et « Chantier suivant » servies au-delà de deux fois leur taille affichée (WARN image-surdimensionnee). |
| 8 | F0 | technique | planche-realisations-*-normal-pleine.png (les 9 fiches, toutes largeurs) : sous « Chantier suivant » s'affiche le texte brut « titre=... meta="Ligne suivante" href=/gabarits/... niveau="p" /> }} ». Corriger l'appel du composant dans le gabarit de fiche et vérifier qu'aucune page ne montre « }} » ni « href= » en texte visible. |
| 9 | F1 | design | planche-realisations-combles-amenages, -batiment-en-pierre et -salle-de-bain-sous-toiture-normal-pleine.png : en 1440, la photo principale n'occupe qu'environ 30 à 45 % de la largeur et le reste est vide. Les vignettes des combles ont trois tailles différentes avec un trou, et terrasses en 1024 laisse une vignette orpheline. Composer des rangées à hauteur égale qui remplissent la grille, et placer texte et services à côté des photos verticales. |
| 10 | F1 | contenu | planche-realisations-*-normal-pleine.png et controle.json page-pauvre (112 à 151 mots) : une fiche tient en une phrase et des photos. Ajouter par chantier, avec les seuls faits connus : situation de départ, travaux faits, ce qui reste, commune. |
| 11 | F2 | design | planche-accueil-normal.png en 1440 : la ligne 01 ouverte n'utilise qu'environ 55 % de la largeur, « Ouvrir la réalisation » flotte seul à droite et aucune image ne domine le premier écran. Étendre la mosaïque sur la grille, agrandir nettement la grande photo et ranger le lien sous la description. |
| 12 | F2 | creativite | planche-accueil-normal-pleine.png et planche-zone-normal-pleine.png : passé la première ligne, le site est une suite de listes grises identiques. Donner au registre un moment à lui : colonne d'état lisible (en cours, terminé) et ligne 10 traitée comme une ligne à remplir qui mène au devis. |
| 13 | F2 | design | planche-accueil-normal-pleine.png et planche-realisations-normal-pleine.png : les vignettes de 72 à 108 px sont illisibles (salle de bain réduite à une bande noire, combles et bâtiment en pierre très sombres). Recadrer chacune sur son sujet, éclaircir, agrandir, et servir la bonne taille (jusqu'à 3,8 fois trop grande, image-surdimensionnee). |
| 14 | F2 | usabilite | planche-realisations-normal.png en 390 et 360 : les filtres sont coupés (« Constructi », « Aménagement intérieur » invisible) sans indice de défilement. Les passer à la ligne ou montrer un fondu et un reste d'onglet franc. |
| 15 | F2 | contenu | planche-entreprise-normal-pleine.png : pas de portrait d'Eric Depasse, une seule petite photo de chantier, puis des listes administratives (BCE, ONSS, capacités a à j) qui prennent environ la moitié de la page. Ajouter un portrait s'il existe et condenser l'administratif. |
| 16 | F3 | design | planche-services-toiture-facade, -construction-neuve et -extensions-normal-pleine.png : petite photo isolée dans la ligne ouverte, grand titre « Également compris » pour un seul élément. Agrandir la photo unique et fondre l'élément isolé dans l'introduction. |
| 17 | F3 | usabilite | planche-devis-normal-pleine.png : le premier champ, le plus grand, est le message facultatif, placé avant les champs obligatoires. Commencer par le type de travaux et mettre le message après. |
| 18 | F3 | contenu | controle.json phrases-copiees-accueil : des phrases de l'accueil sont reprises sur /devis/, /realisations/ et des pages services, et le bloc « Et chez vous » revient à l'identique. Réécrire par page. |
| 19 | F3 | design | Planches en 390 et 360 (planche-accueil-normal-pleine.png) : « Entreprise Depasse » passe sur deux lignes dans l'en-tête. Resserrer les boutons ou le nom. |
