# Jury 2 — installation-electrique-d03 « Journée allumée » (Dyvelec)

Estimation, sans lien avec Awwwards. **Auto-notation sous le critic brief** (aucun outil de sous-agent disponible dans
cette session) : notée sur captures et mesures seules, sans lecture du code, de `DESIGN.md` ni du jury 1, avant lecture
du pitch. 23/12/2026, passe 2, seuil 8.

Preuves : `.shots-installation-electrique-d03-jury2/` (home, services, 404 racine), audit
`.logs/installation-electrique-d03-jury2-audit.log`, captures ciblées ajoutées (serveur `serve.mjs dist --port 4505`,
arrêté) dans `.jury/d03-p2/` : `d-realisations.png`, `d-tarifs.png`, `d-devis.png`, `d-contact.png`, `d-404html.png`
(404 propre au gabarit), `d-real-item.png` (réalisation château d'Annevoie), `m-devis.png`, planches `etalon.png`,
`hover.png`, `pages.png`, `crops.png` ; mesures de débordement `.logs/jury2-chk.log`.

## Score card

**L'idée, lue sur l'écran :** une journée de chantier racontée heure par heure, de 7h à 23h, où chaque heure montre un
lieu fini éclairé par l'électricien et où seul le fond (et la règle horaire) prend la couleur de l'heure.

**Note pondérée stricte : 7,52** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,6** (stricte + 1,1)
**Bande (sur l'estimation) :** Site of the Day range (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,4 | `home/d-01-hero`, `d-03-scroll` : système serif + mono tenu, grand titre italique « 7h00, » / « 21h00, », règle horaire en pied de cadre, fond pêche puis bleu nuit sans toucher aux photos ; cartes forfaits à fonds d'heure (`d-04`) ; témoignage en grande italique (`d-05`). Retenu : photos client d'amateur (cuisine sombre et bruitée en hero), page services en 14 rangées identiques dont la moitié sans photo (`gabarits-item/d-02`), légende mono collée au texte courant sur mobile (`home/m-01`). |
| Usabilité (30 %) | 7,8 | Téléphone et « Devis » dans l'en-tête de chaque page, « Appeler » + « Devis » visibles sans défiler sur mobile (`m-01`) ; lien d'évitement « Aller au contenu » en premier arrêt (`keyboard.stops[0]`), focus visible (`k-01..04`) ; formulaire de devis en 3 étapes avec type de travaux, bâtiment, commune, échéance, PV et photos du tableau en pièce jointe ; FAQ en accordéon (`d-06`). Retenu : dépannage sans consignes d'attente ni plages d'urgence. |
| Créativité (20 %) | 7,4 | L'heure est le fil de tout le site : chaque page a son heure et sa teinte (`pages.png` : Réalisations 14h00, Tarifs 10h00, Devis 18h00 orange, Contact 7h00), 404 « Il est quelle heure ? Cette page n'existe à aucune. » sur fond nuit avec « Revenir à 7h00 » (`d-404html`). Retenu : la règle reste un indicateur, peu d'invention au-delà du changement de fond ; certaines photos ne disent pas l'heure (cour d'Annevoie en plein jour gris pour 18h00). |
| Contenu (10 %) | 7,4 | Données réelles du client (adresse Boninne, TVA, horaires, prix de départ HTVA, 14 services, RGIE expliqué en étapes), témoignage sourcé (« site de l'entreprise »), fiche de réalisation avec commune, année, matériel, contrainte (`d-real-item`), marquages « Illustratif », « exemple », « † à confirmer » là où la donnée manque (`d-05`, `d-devis`, `home/d-04` mention sous la règle). Retenu : étiquettes d'heure inversées sur Tarifs et Contact (`crops.png`), consignes de dépannage absentes. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,0 | Audit : 0 FAIL ; 6 meta descriptions de réalisations entre 174 et 200 caractères ; robots.txt et sitemap présents dans le dist du gabarit (les WARN racine sont un faux positif sous `base`). |
| Animations/Transitions | 6,5 | Transition de page en volet nuit (`d-90-transition-a..c`), survol en aplat ambre sur les CTA (`hover.png` h-01, h-04, h-05) ; graduations de la règle sans état de survol (h-02, `changed: []`) ; `idleMotion: false`. Mouvement non jugé sur captures. |
| Accessibilité | 7,5 | Axe : 0 violation sérieuse sur home et services (27 et 24 contrastes à vérifier) ; la violation du rapport 404 porte sur la 404 racine du dépôt, pas sur celle du gabarit ; cibles tactiles OK. |
| WPO | 7,5 | LCP mobile 1 336 ms (home), 1 324 ms (services) ; CLS 0 ; FPS mobile home 40 (pire frame 50 ms), services 58. |
| Responsive | 7,5 | Aucun élément de `main` ni de l'en-tête hors écran à 360 et 390 px sur 11 pages (`.logs/jury2-chk.log`) ; règle horaire repliée en tête sur mobile (`m-01`). |
| Markup/Meta-data | 7,0 | `noindex` et mention « Maquette KYW » présents ; meta trop longues (voir SEO). |

## Lecture étalon (ditiswatt, `desktop-frame-3`) : `proche`

Planche `.jury/d03-p2/etalon.png` (hero 7h00 / ditiswatt / 21h00 / 404 racine). Le gabarit tient l'exigence d'« à
égaler » : récit continu, un seul sujet net par étape, photos réelles intactes, passage jour → nuit porté par le fond
et la règle seulement (pêche à 7h, orange à 18h, bleu nuit à 21h-23h). Il reste en dessous sur le soin de l'image et
l'effet : ditiswatt compose une scène illustrée centrée (maison 3D, vignettes en orbite, dégradé continu) alors que le
gabarit aligne une photo d'amateur et une colonne de texte dans une grille éditoriale classique. Composition et
typographie à la hauteur, détail visuel un cran dessous : `proche`.

## Lecture métier

- **Parcours en 3 s, à 1 clic :** oui. « Devis » (bouton plein) et le numéro cliquable sont dans l'en-tête de toutes
  les pages captées, en desktop et en mobile (`Appeler` / `Devis`, `m-01`).
- **V2 devis qualifiant :** formulaire en 3 étapes avec type de travaux, type de bâtiment, année, commune, échéance,
  PV de contrôle et photos du tableau en pièces jointes, délai « 2 jours ouvrables » et visite gratuite marqués
  « exemple, à confirmer ». Complet.
- **V3 dépannage :** numéro visible sans défiler sur mobile, prix de départ 55 € HTVA, zone d'intervention en page
  dédiée ; manquent les consignes en attendant (couper au général, ne pas réarmer un différentiel qui retombe), les
  plages réelles d'urgence (seuls les horaires de bureau, week-end « fermé ») et les frais de déplacement d'urgence.
- **V5 réalisations :** fiches datées et localisées (commune, année « † », type, matériel, contrainte). Conforme.
- **Données d'exemple marquées là où elles s'affichent :** oui (« Illustratif », « exemple », « † »), y compris la
  note sous la règle : « Les heures sont un fil de lecture (exemple), pas l'heure à laquelle les photos ont été prises ».

## Corrections, les plus rentables d'abord

1. **F2 · contenu** — `crops.png` : étiquettes d'heure inversées. Tarifs affiche « 10h00, bureau » sur une photo de
   cuisine, Contact « 7h00, cuisine » sur une photo de bureau. Permuter les photos (ou les étiquettes) pour que le lieu
   nommé soit celui montré.
2. **F2 · contenu/usabilité** — `d-contact` bloc « Une panne ? » et service Dépannage : ajouter les consignes d'attente
   (couper le disjoncteur général, ne pas réarmer un différentiel qui retombe, ne pas toucher un tableau qui chauffe),
   les plages de disponibilité en urgence et les frais de déplacement, marqués « exemple » si non communiqués.
3. **F2 · design** — `gabarits-item/d-02..07` : 14 rangées identiques à trois colonnes, la moitié sans photo, même CTA
   fantôme répété 14 fois. Donner une photo (ou un fond d'heure) à chaque service, ou ouvrir la page par un index
   cliquable des 14 services, et varier le rythme (une rangée sur deux image à droite).
4. **F3 · design** — `home/m-01` : la légende mono « Ruban LED allumé… » touche le texte courant ; 16 à 24 px
   d'espace et une couleur atténuée pour la légende.
5. **F3 · design** — `d-404html` : « ? Cette page » commence une ligne ; espace fine insécable avant « ? ».
6. **F3 · technique** — audit : ramener à 160 caractères au plus les meta descriptions des 6 réalisations
   (chateau-annevoie, bornes-parking, photovoltaique-toit-plat, tableau-electrique, tableau-domotique, rack-informatique).
7. **F3 · usabilité** — `hover.png` h-02 : les graduations-liens de la règle ne réagissent pas au survol ; ajouter un
   état (tick qui s'allonge, libellé en gras).
8. **F3 · technique** — `home` FPS mobile 40, pire frame 50 ms au défilement : alléger la transition de fond (une seule
   propriété `background-color` animée, pas de repeint de la règle entière).
9. **F3 · contenu** — `d-devis` reprend la photo de la cour d'Annevoie déjà utilisée en 18h00 sur la home et en
   réalisation ; prendre une autre photo du lot pour l'en-tête Devis.

## Mesures

LCP mobile 1 336 / 1 324 ms, CLS 0, FPS desktop 60 (rendu logiciel), mobile 40 (home) / 58 (services), 0 violation
axe sérieuse sur les pages du gabarit, débordement nul à 360 et 390 px (11 pages), `noHoverChange` 0, `colorOnly` 0,
`idleMotion` false, audit 0 FAIL / 8 WARN (6 meta longues, robots/sitemap faux positifs sous `base`). Non noté : la
sensation du mouvement.

## Verdict : **ACCEPTE**

Estimation jury 8,6 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les corrections F2 (étiquettes inversées, consignes de
dépannage, rythme de la page services) restent recommandées avant présentation au client.
