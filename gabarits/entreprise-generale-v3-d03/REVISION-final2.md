# Révision final2 : entreprise-generale-v3-d03 (verdict A_REVISER, note stricte 6,55)

## Arbitrages
- **Envoi réel du formulaire (F1 technique de la revue de collection, F2 technique du critique)** : non fait, pour la troisième fois et pour la même raison. La maquette n'a pas de serveur d'envoi, `Formulaire.astro` est le composant du socle commun (identique à `_socle-entreprise-generale-v3`), et la charte de véracité interdit un accusé de réception simulé. La décision relève du socle (point d'envoi réel en production). La demande est ajoutée à `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md` (section « d03, jury final »).
- **Première ligne de la table ouverte au chargement (F2, consigne du cahier)** : non appliquée. La révision 2 a fermé la table pour corriger un F1 et R10 (chantiers de Construire, Rénover et Aménager au premier écran) : une ligne ouverte montre trois photos d'un seul service, et y ajouter les vignettes de famille dépasse 3 images au premier écran (R2). Ordre suivi : F1 et règles v3, puis cahier, puis F2. Pour répondre au fond du reproche (vignettes de quelques dizaines de pixels, signature invisible), les vignettes passent à un format fixe 2:1 (188 × 94 px à 1440, au lieu d'un format qui s'étirait), et le libellé « Détail » annonce que le nom déplie.
- **« Comment se passe le chantier » identique d'une page à l'autre, bouton dans la première étape (F2 contenu)** : non fait. `methode` est commune à tous les services dans les données ; écrire un ordre de travaux propre à chaque service inventerait des données. Le bouton sur l'étape Échange est une consigne du cahier (« Deroule avec appel sur Échange ») et de R5 (« CTA sur l'étape de premier échange »). Donnée demandée au client.
- **Fiches : situation de départ, contrainte et résultat (F2 contenu)** : la partie « ajouter » n'est pas faite (tout est `null` au dossier : commune, année, durée, contrainte, résultat) ; la partie « supprimer » est faite (bloc « Le service » et surtitre de famille retirés). Demande ajoutée au client.
- **Registre en grille et sans en-têtes de colonnes (F2 usabilité)** : en partie. R7 exige pour un registre complet des colonnes nommées et un filtre par service : la table et ses en-têtes restent. Le reste est fait (haut resserré, filtres sur une ligne, lignes compactes : 4 chantiers au premier écran au lieu de moins de 2).
- **Messages d'erreur du formulaire (F3)** : non faits, composant du socle.

## Corrections
| # | Niv. | Nature | Fait | Ce qui a été fait / pourquoi | Preuve (scratchpad `entreprise-generale-v3-revision-d03/verif.mjs`, `ecarts.mjs`) |
| --- | --- | --- | --- | --- | --- |
| 1 | F1 | technique | non fait | Voir arbitrage (socle, véracité). | — |
| 11 | F1 | design | fait | Têtes de fiche et de page service : la colonne photo prend la largeur de la photo (sa largeur_max, 400 px si floue, plafonnée à 58 %) et touche le bord droit de la grille ; le texte prend le reste. | bord droit photo = bord droit grille = 1328 px à 1440 sur combles (400 px), maison et salle de bain (640 px), rénovation (500), intérieur (700), toiture (705) |
| 25 | F1 | design (R8) | fait (partiel) | Relief par la structure : fiches en alternance clair / teinté / clair / teinté / sombre (la rangée « D'autres chantiers » passe sur fond teinté après le retrait de « Le service ») ; têtes qui remplissent la grille ; vignettes isolées remplacées par de grandes images ; colonnes vides de l'équipe supprimées ; menu mobile structuré. Aucun effet ajouté. | captures `fiche-combles-1440-pleine`, `service-*-1440-pleine` |
| 2 | F2 | design | non fait (arbitrage) + vignettes agrandies et fixes | Voir arbitrage. | vignettes 94 px de haut à 1440, 1366, 1280 (80 à 126 variables avant) |
| 12 | F2 | design | fait | Équipe : seuls les membres qui ont un vrai rôle ont une colonne ; les autres sont dits en une phrase (« Sur chantier, l'équipe compte aussi deux ouvriers qualifiés et un apprenti. »). | capture `equipe-1440` |
| 13 | F2 | design | fait | « Pour quels projets » : une seule photo → à côté des lignes, sur 5/12 ; plusieurs → rangée pleine largeur en 2 ou 3 colonnes, chaque vue sous sa largeur_max. Doublon de la douche retiré (« Carreler », sanitaire-04 = même douche que sanitaire-08). | captures `service-interieur-1440-pleine` (une photo, 5/12), `service-renovation-1440-pleine` |
| 14 | F2 | contenu | fait (partiel) | Bloc « Le service » et surtitre de famille retirés des 9 fiches ; récit de chantier non écrit (voir arbitrage). | grep dist : « Ce chantier relève de » absent |
| 15 | F2 | usabilité | fait | Accueil 390 : écart nom → résumé identique quelle que soit la longueur du nom (plus de hauteur minimale vide, flèche centrée sur la ligne) ; vignettes retirées sous 900 px. | écart nom→résumé 4 px sur les 6 lignes à 390 et 360 ; 0 débordement |
| 16 | F2 | usabilité | fait | Actions dites : « + Détail » (« − Replier » une fois ouverte) après le nom ; « Voir le service → » sur la flèche (texte seul masqué sous 600 px, aria-label gardé). Lien « Voir le service » de la bande retiré (redite). | capture `ligne3-ouverte-1440` ; 6/6 services entiers à 1440×900, 1366×768, 1280×720 |
| 17 | F2 | technique | non fait | Voir arbitrage. | — |
| 18 | F2 | contenu | non fait | Voir arbitrage. | — |
| 19 | F2 | design | fait | 404 : titre sur une ligne (`nowrap`), phrase, bouton et services alignés dessous, plus de grille étroite. | h1 48 px de haut (une ligne) à 1440 |
| 20 | F2 | usabilité | fait (partiel) | Registre : haut resserré, h1 réduit, filtres sur une ligne (libellé court du service, nom complet en aria-label), lignes à photo 8,5rem. Table gardée (R7). | 4 lignes au premier écran à 1440×900 (2 avant), filtres sur une seule ligne (top 282) |
| 21 | F2 | usabilité | fait | Menu 390 : les six services par famille sous les rubriques, puis un bouton plein « Appeler le 0479 25 26 16 ». Slot facultatif `panneau` ajouté à `EnTete.astro` (vide par défaut, garanties inchangées). | capture `menu-390` ; 6 liens de service |
| 26 | F2 | design (R2) | fait | Fiches : surtitre et bloc « Le service » retirés (un h1, le service en lien, puis les sections) ; accueil inchangé (conforme). | — |
| 3 | F3 | design | non fait | Vignette « Aménager » : pas d'autre vue nette d'Aménager hors des bandes de l'accueil (photo jamais répétée). | — |
| 4 | F3 | design | fait | Voir n° 15. | — |
| 5 | F3 | design | non fait | Galerie Combles : la largeur des vues est bornée par leur largeur_max. | — |
| 6, 22 | F3 | design / usabilité | fait | Filtres du registre sur une ligne, détachés du chapô ; à 390, fondu à droite qui signale le défilement. | capture `registre-390` |
| 7 | F3 | design | non fait | Messages du socle `Formulaire`. | — |
| 8 | F3 | usabilité | fait | Voir n° 21. | — |
| 9 | F3 | contenu | fait | Chapô du registre : « Nos chantiers, du gros œuvre aux aménagements extérieurs, à trier par service. » (plus de commune affirmée). | `realisations/index.astro` |
| 10 | F3 | contenu | non fait | Matière demandée au client. | WARN page-pauvre |
| 23 | F3 | design | fait | Vignette de famille à format fixe 2:1 : elle ne s'allonge plus à l'ouverture d'une ligne. | 94 px avant et après ouverture de la ligne 3 |
| 24 | F3 | design | fait | Pied : jours et heures accolés (`justify-content: flex-start`) ; filtres du registre à coins droits (`--rayon`). | capture `p404-1440` |

## Contrôle
- Rebuild `scripts/build-site.mjs gabarits/entreprise-generale-v3-d03`, `elaguer-dist.sh`, `controle-gabarit` (port 6364) → `qa/controle-revision.json` : **0 FAIL**, 19 WARN (cliche-metier 7 inchangés ; page-pauvre 12 : 9 fiches à 159–198 mots après le retrait de « Le service », extensions, rénovation et toiture-façade à 231–236 mots). Aucune page sous 100 mots.
- Débordement horizontal : 0 à 1440, 1366, 1280, 390 et 360 sur les pages mesurées.
- `apercu.png` recopié (haut de l'accueil à 1440×900 : vignettes 2:1, « Détail », « Voir le service »).
