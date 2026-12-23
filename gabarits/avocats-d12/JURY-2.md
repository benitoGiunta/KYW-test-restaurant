# avocats-d12 « Table du premier rendez-vous » : jury, passe 2

Estimation, sans lien avec Awwwards. **Note faite par le jury lui-même, à l'aveugle** : pas d'outil Agent dans cette
session, donc pas de critique neuf. J'ai noté à partir des seules captures et mesures, sans lire le code source ni les
jurys et révisions précédents. Base : 10 pages × 2 largeurs (1440 et 390), plus les captures de QA-jury2. Date : 23/12/2026.
Serveur : `serve.mjs dist --port 4523`.

Preuves : `.shots-avocats-d12-jury2/` (shoot.mjs : accueil, matières, 404 racine) ; scratchpad
`/tmp/claude-0/s/467410499116/scratchpad/jury2-d12/` : `shots/` (pleines pages et haut de page de chacune des
10 pages, en 1440 et en 390, plus `mesures.json`), `cols/` (pleines pages coupées en tranches), `farde/` (parcours
farde testé par Playwright), `etalon.png`.

**L'idée, telle que je la lis :** une table vue du dessus. On y range dans une farde verte les pièces à apporter au
premier rendez-vous, et le bouton « Demander un rendez-vous » emporte la liste.
**Note stricte : 7,2** (0,4 × 7,0 + 0,3 × 7,3 + 0,2 × 7,5 + 0,1 × 7,3, sur l'échelle sévère du critique)
**Estimation jury : environ 8,3** (note stricte + 1,1)
**Tranche, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | Le système est net : IBM Plex Mono pour les titres, Sans pour le texte, vert farde, gris table, ruban rose pour les mentions « à confirmer ». La composition d'accueil est forte (d-01-hero : six feuilles dessinées en grappe autour de la farde). Le barème d'honoraires posé en feuille de note (d-honoraires) est la meilleure page intérieure. En revanche, les pages intérieures retombent sur des grilles de cartes blanches (Équipe « La façon de travailler », Contact, « Ce que le cabinet traite »). Contact : « à bureau fermé » déborde de la carte Heures (mesuré en 1440 et en 1024). La 404 n'est qu'un aplat gris vide de 600 px. Le bouton de la carte de l'accueil se coupe en « rendez- / vous ». La navigation glisse de 29 px quand la pastille du compteur apparaît (farde/d2-1). |
| Usabilité (30 %) | 7,3 | Le rendez-vous est à 1 clic partout : bouton d'en-tête en bureau, barre basse avec portrait en 390 (mesures : CTA présent sur les 10 pages). Le compteur suit jusqu'au formulaire (« Documents dans votre farde : 2 pièces », farde/d2-7), et la situation choisie est préremplie (« Famille », farde/m-4). LCP mobile 1 164 ms, CLS 0, 59 i/s, aucun débordement de page. Défaut : survol des boutons principaux par changement de couleur seul (`colorOnly` : les 2 « Demander un rendez-vous », « Voir les horaires », « Parcours et matières »). |
| Créativité (20 %) | 7,5 | Le concept vient du sujet (préparer son dossier) et il est mené jusqu'au bout. On glisse une feuille dans la farde et elle s'y range (farde/d2-3 → d2-4). Changer de situation fait partir puis retomber les feuilles (farde/d-2 à 400 ms). Matières et Honoraires gardent chacun leur petite pile, et le compteur est porté par le bouton. Le badge de l'assistante se retourne pour montrer les horaires (farde/d2-6). Mais rien n'occupe les pages Équipe et Contact. |
| Contenu (10 %) | 7,3 | Contenu réel du cabinet : sept fiches avocats avec année d'inscription au barreau, matières et publications, barème au pourcentage, frais, FAQ par matière. Tout chiffre non prouvé est marqué sur place (« Exemple, à confirmer », « à préciser par le cabinet »). Points faibles : le texte « Excellence / Exigence / Expertise / Performance » reste générique (texte du client), le délai de réponse n'est pas annoncé, et sur Matières une ligne de sous-matières s'affiche sans libellé (« Infractions de la Route · Comment gérer… »). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | Un seul h1 par page, titres uniques (mesures.json), robots.txt et sitemap présents dans `dist/gabarits/avocats-d12/` (le WARN de l'audit vient de la base), 404 propre au gabarit |
| Animations/Transitions | 7 | Rideau entre les pages (d-90-b), chute des feuilles, glisser avec inertie. Survol des boutons principaux par couleur seule. |
| Accessibilité | 8 | 0 violation axe sérieuse sur les pages du gabarit (celle de la 404 vient de la 404 racine), lien d'évitement en premier, aucun focus invisible, `hiddenText` 0, rien ne bouge en mouvement réduit (r-01 : grappe posée droite) |
| WPO | 9 | LCP 280 ms en bureau, 1 164 ms en mobile ralenti, CLS 0, pas de préchargeur, JS 78 KB gz, page la plus lourde ~255 KB |
| Responsive | 7 | Barre basse composée pour la main. En 390, la rangée de feuilles du héros est rognée à droite, sans indice qu'elle défile (`wide` : LABEL.doc). Débordement de la carte Heures en bureau. |
| Balisage/Métadonnées | 8 | og.jpg, favicon, viewport, `noindex, nofollow` et mention KYW sur les 10 pages |

## Lecture étalon (eliott-markus, frame 5) : `proche`

Planche : `jury2-d12/etalon.png` (d-01-hero à gauche, eliott-markus desktop-frame-5 à droite). On retrouve la même
grammaire : des objets posés librement, légèrement tournés, en grappe tenue autour d'un centre, et une seule action
évidente. Le gabarit la transpose en clair, sur une vraie tâche, et la grappe se lit au premier coup d'œil. Il reste
en dessous sur deux points. La typographie n'a pas de contraste d'échelle : tout est en Mono moyen, alors que l'étalon
oppose une phrase centrale à des objets-images. Et le flanc droit est encombré (carte de l'assistante + bouton sur deux
lignes coincés contre le bord) au lieu de l'air qui entoure la grappe de l'étalon. Le soin du détail est égal (cases,
tampons « REÇU », légendes inclinées).

## Lecture métier

- **Parcours principal (V1, prise de rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis les 10 pages. En
  bureau, le bouton d'en-tête est toujours visible ; en 390, la barre basse est fixe. Le formulaire couvre matière,
  particulier ou entreprise, urgence ou date d'audience, partie adverse (conflit d'intérêts), au cabinet, en
  visioconférence ou sans préférence, et disponibilités. L'avertissement de confidentialité et le secret professionnel
  sont présents, et le déroulé de « La suite » tient en 3 étapes. **Manque : le délai de réponse.**
- **Contenus obligatoires** : tous présents. Matières (9, avec situations « Je suis… », avocats et FAQ), fiches
  avocats, honoraires (taux, pourcentage, forfait, frais, débours, TVA 21 %, provision, indemnité de procédure, aide
  juridique, contestation), premier rendez-vous (durée et coût marqués « à préciser »), contact (adresse, carte,
  téléphone, fax, e-mail, horaires ; accès et PMR marqués « à préciser »), mentions (BCE, barreau, AVOCATS.BE, RC
  professionnelle marquée).
- **Données d'exemple** : marquées là où elles s'affichent (rubans roses sur les listes de pièces, le calcul
  d'exemple, les montants, les étapes). Aucune donnée inventée non marquée n'a été relevée.
- Vérifications faites : le clic sur une case range la feuille et fait avancer le compteur (farde/d2-1) ; le glisser
  range la feuille (d2-4) ; le compteur suit jusqu'au formulaire (d2-7) ; en 390, deux cases cochées donnent « 2
  pièces » sur le bouton (m-1). 0 erreur console sur 20 chargements.

## Corrections, les plus rentables d'abord

1. `F2` `design`, Contact : « à bureau fermé » déborde de la carte Heures en 1440 et en 1024. Passer la paire
   jour / heure à la ligne, ou élargir la colonne des heures.
2. `F2` `usabilite`, toutes les pages : le survol des boutons principaux (« Demander un rendez-vous » en en-tête et
   sur la carte, « Voir les horaires », « Parcours et matières de chacun ») ne fait que changer la couleur. Donner un
   survol dans la voix du site : légère levée du bouton, ou pastille du compteur qui glisse.
3. `F2` `design`, 404 : la « table vide » est un aplat gris de 600 px sans aucun objet. Y poser une feuille
   froissée ou une farde vide légendée, ou réduire la table à la hauteur d'une rangée.
4. `F2` `design`, Équipe et Contact : grilles de cartes blanches sans rien du concept. Par exemple, les fiches avocats
   en badges posés sur la table, et Contact en carte de visite et plan posés comme des pièces. Sur Contact, la carte
   de l'assistante reste seule sur sa rangée.
5. `F2` `contenu`, rendez-vous et premier rendez-vous : annoncer un délai de réponse (marqué « à confirmer par le
   cabinet » s'il n'est pas prouvé).
6. `F3` `design`, accueil et situations : le bouton de la carte de droite se coupe en « Demander un rendez- / vous » ;
   empêcher la coupure (`white-space: nowrap`) ou élargir la colonne. Même coupure sur le h3 « Premier rendez- / vous
   au cabinet » de Rendez-vous.
7. `F3` `design`, en-tête : la navigation glisse de ~29 px quand la pastille du compteur apparaît. Réserver la place
   de la pastille.
8. `F3` `usabilite`, accueil en 390 : la troisième feuille est rognée par le bord de la table et rien n'indique que la
   rangée défile. Montrer l'amorce de la quatrième feuille ou ajouter un indice de défilement.
9. `F3` `contenu`, Matières : la ligne grise des sous-matières n'a pas de libellé. La préfixer (« Voir aussi : ») ou
   la retirer.

## Mesures

Mobile : LCP 1 164 ms, CLS 0, pas de préchargeur, 59 i/s au défilement. Bureau : LCP 280 ms, 59 i/s. Axe : 0
violation sérieuse sur les pages du gabarit. `noHoverChange` : « Accident » (pastille active, faux positif),
téléphone, logo. `colorOnly` : 4 boutons. Mouvement au repos : oui en bureau (oscillation d'un degré des feuilles),
rien en mouvement réduit. Audit : 0 FAIL, 10 WARN (phrases « à confirmer » répétées, voulues ; robots et sitemap :
faux positif sous base). `scrollWidth` égal à la largeur de la fenêtre sur les 20 vues ; aucun titre rogné.

Non noté : ce que des captures fixes ne montrent pas, c'est-à-dire le ressenti du glisser et de l'inertie.

## Verdict : **ACCEPTE**

Estimation jury 8,3 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1.
