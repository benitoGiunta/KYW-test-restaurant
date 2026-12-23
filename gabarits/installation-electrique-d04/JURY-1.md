# Jury passe 1 : installation-electrique-d04 (« Schéma unifilaire »)

Estimation, sans lien avec Awwwards. **Auto-notation** sur preuves seules : aucun outil de sous-agent (Agent/Task) n'était
disponible dans cette session, le critique neuf n'a donc pas pu être lancé. Le code source, DESIGN.md et les jurys
précédents n'ont pas été lus. Seuls le pitch et l'étalon de la direction ont été lus, après les captures. Date : 23/12/2026.

Preuves : `.shots-installation-electrique-d04-jury1/` (accueil, conformité, 404 ; bureau, mobile, survol, clavier,
mouvement réduit, transition), audit `.logs/installation-electrique-d04-jury1-audit.log` (23 pages, 0 FAIL, 2 WARN),
et 16 captures pleine page ajoutées pour combler les manques (serveur `dist` sur le port 4507, arrêté) :
`/tmp/claude-0/s/467410499116/scratchpad/shots/{d,m}-{devis,realisations,circuits_bornes,contact,zone,certifications,faq,bornes}.png`,
journal `.logs/jury-d04-shots.log`.

**L'idée, telle que lue :** l'accueil est le tableau électrique de la maison dessiné au trait. Chaque départ (C1 à C7)
est un service : on survole un fil, il se trace en brun et la fiche du service s'ouvre à côté avec « Faire chiffrer ce circuit ».

**Note stricte du critique : 7,4** (0,4 × 7,3 + 0,3 × 7,5 + 0,2 × 7,6 + 0,1 × 6,9 = 7,38)
**Estimation jury : environ 8,5** (note stricte + 1,1)
**Bande (selon l'estimation) :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `home/d-01-hero.png` : schéma unifilaire au trait fin sur toute la largeur, une seule couleur d'accent (brun), titre mono « Lisez votre installation. » très bien tenu, fond papier millimétré, rail vertical « Planche 1/5 ». Système cohérent sur toutes les pages (cadres « planche », cercles pointillés numérotés, `d-zone`, `d-faq`). Pertes : après le hero, l'accueil retombe sur des cadres à étapes génériques (`d-03`, `d-05`) ; citation en mono géant avec une veuve « cuisine. » (`d-06`) ; fiche C7 sans photo alors que C4 en a une, hauteur qui saute (`d-01` vs `d-02`) ; page Devis = formulaire brut avec champs fichier natifs « Choose File » et colonne droite vide sur 900 px (`d-devis`) ; à 390 px les traits des étapes 1 et 2 sortent du cadre (`gabarits-item/m-02-scroll.png`, de x 747 à 762). |
| Usabilité (30 %) | 7,5 | « Devis » dans la nav, onglet latéral fixe au bureau, barre fixe « téléphone / Devis » au mobile sur toutes les pages (`m-01` à `m-06`). Chaque circuit mène à `devis/?circuit=…` présélectionné (liens relevés dans `.logs/jury-d04-s2.log`). Lien d'évitement en premier (`keyboard.stops[0]` = « Aller au contenu »), focus visible (`k-02-focus.png`), 0 cible trop petite hors 404. Pertes : la nav mobile tient sur deux lignes et pousse le titre (`home/m-01-hero.png`) ; le devis est un long formulaire d'une seule étape, sans délai de réponse ni option visite technique (`m-devis`, `d-devis`). |
| Créativité (20 %) | 7,6 | L'idée se lit en 3 s et elle est le menu : le schéma sert de navigation, le survol trace le fil (`h-03-rest` / `h-03-hover`), légende L/N/PE pédagogique, mention « schéma illustratif ». Pertes : l'idée reste confinée au hero ; conformité, bornes, réalisations, devis n'en gardent qu'un petit pictogramme de départ (`d-circuits_bornes`), et le fil ne « mène » pas visuellement au devis. |
| Contenu (10 %) | 6,9 | Données réelles et sourcées : adresse, BCE/TVA, horaires, forfait dépannage « à partir de 55 € HTVA » (tarifs du site actuel), photos de chantier du client, 13 communes. Honnêteté : certifications « À confirmer (illustratif) » (`d-certifications`). Manques : réalisations sans année, commune (une seule), puissance ni matériel (`d-realisations`) ; dépannage sans frais de déplacement ni consignes d'attente ; zone sans rayon en km ; documents « à préparer » de la planche conformité incluant « Données techniques de la borne » (`gabarits-item/m-03-scroll.png`). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | audit : 0 FAIL ; WARN « no robots.txt / no sitemap » à la racine du serveur alors que `robots.txt` et `sitemap-index.xml` existent dans le dossier du gabarit (servi sous sous-chemin). |
| Animations/Transitions | 7 | traçage du fil au survol (`h-03`), cercle pointillé qui se ferme (`h-07`), fondu de page (`d-90-transition-a..c`) ; `idleMotion: false`, acceptable pour un dessin technique. |
| Accessibilité | 7 | axe 0 violation sur accueil et conformité ; 404 : `color-contrast` 4,36:1 sur `.kyw-footer__note` (composant commun) ; 69 contrastes « à vérifier » sur l'accueil. |
| WPO | 8 | LCP mobile 1264 ms accueil, 1032 ms conformité ; CLS 0 partout ; FPS mobile 49 à 52 ; page la plus lourde `realisations/` ~2,2 Mo. |
| Responsive | 7 | aucun débordement mesuré (`main *` hors écran à 360 et 390 : 0 sur 5 pages, `.logs/jury-d04-shots.log`) ; le schéma passe en vertical lisible (`m-02`) ; traits d'étapes qui débordent du cadre à 390. |
| Markup/Métadonnées | 7 | 24 pages construites, 0 erreur console, 0 requête en échec. |

## Lecture étalon : `proche`

Planche à deux : `home/d-01-hero.png` (et `d-02-scroll.png`, frame la plus forte) contre
`data/portfolio-installation-electrique/captures/heimdallpower/desktop-frame-2.png`.

- Tenu : dessin technique au trait fin qui occupe la page sans décor, une seule couleur d'accent (brun, le bleu et le vert
  ne servent qu'à la légende L/N/PE), lisible à 1440 et à 390 (`m-02-scroll.png`, schéma vertical). La typographie mono
  du titre est au niveau de l'étalon.
- En dessous : heimdallpower laisse le dessin respirer dans un demi-écran vide avec un seul filet ; ici le schéma est
  enfermé dans un cadre, lui-même dans un cadre, à côté d'une fiche encadrée (trois niveaux de boîtes), ce qui densifie la
  composition. Le dessin est un diagramme de symboles plats, sans la profondeur ni le détail du pylône.
- Verdict : `proche`, pas `egal`.

## Lecture métier

- **Parcours principal V2 (devis)** : trouvable en 3 s et à 1 clic depuis chaque page (nav « Devis », onglet latéral
  fixe au bureau, barre fixe au mobile, « Faire chiffrer ce circuit » sur chaque fiche). OK.
- **V3 (dépannage)** : numéro cliquable visible sans défiler au mobile (barre fixe), horaires réels, zone. Manquent
  les frais de déplacement chiffrés hors forfait, les consignes en attendant (couper, ne pas réarmer).
- **Contenus obligatoires** : services par besoin (présents, formulés en situation : « Vous roulez à l'électrique ») ;
  parcours RGIE (3 étapes, 18 mois, documents, organisme agréé) ; réalisations (12 fiches filtrables, mais sans
  année, commune, puissance, matériel) ; urgence et contact (présents) ; zone (13 communes, sans rayon) ;
  certifications (présentes, marquées illustratives) ; devis qualifiant (tous les champs demandés, y compris PV, photo
  du tableau et échéance, mais en une seule étape, sans délai de réponse ni option visite).
- **Marquage des données d'exemple** : schéma « illustratif », certifications « À confirmer (illustratif) »,
  formulaire « de démonstration : rien n'est envoyé », mention de pied de page. Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 · creativite** — Porter le fil jusqu'au devis : sur `devis/`, reprendre le départ choisi en tête de page
   (tracé du circuit présélectionné, symbole et code Cx) et utiliser la colonne droite vide (`d-devis`) pour le
   schéma du circuit et « Ou directement ». Même chose, en plus petit, en tête des planches conformité et bornes.
2. **F2 · usabilite** — Devis en 2 ou 3 étapes (circuit et bâtiment / pièces jointes / coordonnées), délai de réponse
   annoncé, case « visite technique », type de bâtiment en choix (maison, appartement, commerce) au lieu d'un champ libre,
   champs fichier stylés au lieu des « Choose File » natifs (`d-devis`, `m-devis`).
3. **F2 · contenu** — Réalisations : ajouter commune et année quand elles sont connues, sinon marquer « illustratif »
   sur la fiche ; une ligne de matériel ou de puissance (« Bornes Easee », kWc) (`d-realisations`).
4. **F2 · design** — À 390 px, arrêter les traits des étapes 1 et 2 au bord intérieur du cadre
   (`gabarits-item/m-02-scroll.png`, et la règle « Planche 2/5 » dans `home/m-03-scroll.png`).
5. **F2 · design** — Alléger l'emboîtement du hero : supprimer un niveau de cadre autour du schéma pour le laisser
   respirer comme l'étalon ; harmoniser la fiche (photo pour chaque départ C1 à C7, ou aucune) pour qu'elle ne saute pas.
6. **F3 · contenu** — Dépannage : ajouter frais de déplacement et consignes d'attente (couper le différentiel, ne pas
   réarmer en boucle) sur `circuits/depannage/` et dans la fiche C8 ; zone : rayon en km depuis Boninne.
7. **F3 · design** — Citation de l'accueil : taille réduite ou texte proportionnel pour éviter la veuve « cuisine. »
   (`d-06-scroll.png`).
8. **F3 · usabilite** — Nav mobile sur une ligne (défilement horizontal ou menu) pour remonter le titre (`m-01-hero.png`).
9. **F3 · contenu** — Liste « Les documents à préparer » de la planche conformité : retirer « Données techniques de la
   borne » ou la conditionner à une borne.
10. **F3 · technique** — 404 : lien « la page d'accueil » 128×20 trop petit ; contraste du pied KYW 4,36:1 (composant commun, à signaler).

## Mesures

LCP mobile 1264 ms (accueil), 1032 ms (conformité) ; CLS 0 ; FPS mobile 49 à 52 ; axe : 0 sauf 404 (1 serious,
pied KYW) ; débordement 0 (y compris éléments de `main` à 360 et 390) ; `noHoverChange` primaire : « Dyvelec » (logo)
seulement ; audit 0 FAIL, 2 WARN. Non jugé : le ressenti du mouvement.

## Verdict : ACCEPTE

Estimation jury environ 8,5 ≥ seuil 8 ; étalon `proche` ; 0 F0 ; 0 F1. Les F2 ci-dessus restent recommandés pour la
finition mais ne bloquent pas.
