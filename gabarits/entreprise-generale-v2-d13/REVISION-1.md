# REVISION-1 · entreprise-generale-v2-d13 (jury p1, A_REVISER, note stricte 6,25)

Mesure finale : build OK ; `controle-gabarit` **0 FAIL**, 17 WARN (13 page-pauvre, 3 cliche-metier, 1 phrases-copiees-accueil :
la légende de la photo de la question 1 est commune à l'accueil et au devis) → `qa/controle-revision.json`.
Vérification Playwright (1440 et 390, mouvement normal et réduit) : 0 erreur de console ; mesures ci-dessous.
`apercu.png` recopié (le haut de l'accueil a changé).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 24 | F1/F3 | Segments hors écran à 390 dès Q2 | fait | `enVue()` ramène les segments (pas le compteur) au doigt ; en-tête réduit dès Q2 (chapô masqué, h1 en `--t-l`). Service à 390, Q3 : segments y 114-120, question y 326, vh 844. |
| 2 | F1 | « N photos de ce chantier » | fait | Texte retiré ; la fiche dit « Photos : N, chacune légendée » (dl). |
| 3 | F2 | Encart 112 px au-dessus à 390 | fait | Bande pleine largeur de 160 px sous la question (y 643 sous une question en y 326) ; au-dessus des blocs seulement sur Q1 de l'accueil. |
| 4, 22 | F2 | « Les travaux menés là-bas » | fait | Retitré « Les travaux proposés ». Carte ou chantiers situés : aucune commune au dossier (non fait, voir a-demander). |
| 5 | F2 | Phrase « conversation » non sourcée | fait | « … et reste présent sur chantier » (rôle du dossier). |
| 6, 15 | F3/F2 | Photo répétée / rappel d'un autre chantier | fait | Prop `photo` de `Demande` : fiche = dernière photo de la fiche courante ; service = photo du service qui n'est ni la tête ni une couverture de carte (Q3 intérieur : sanitaire-06, plus la douche). |
| 7, 23 | F3 | Orphelins 4 + 1, 5 + 1 | fait | `.faits` à 5 et 6 éléments en grille de 6 pistes (3 + 2 / 3 + 3) ; `.cartes` à 2 ou 4 en 2 colonnes à ≥ 1024. Dernière carte seule à 768 : non traitée. |
| 8, 20 | F3/F2 | BCE répété, pas de portrait | partiel | Aucune photo d'équipe au dossier (`photo: null`) : non fait, demandé au client. Le numéro BCE paraît encore 5 fois dans le HTML de /entreprise/ (dl, capacités, pied, JSON-LD) : fusion non faite (pied et données structurées du socle). |
| 9 | F1 | Accueil sans photo | fait | Q1 de l'accueil et du devis : grande photo (552 × 414 à 1440, bande 160 px à 390) d'un chantier livré (grange rénovée), qui change au survol (`pointerenter`) et au choix du type. Survol de « Aménagements intérieurs » → encart intérieur (mesuré). |
| 10 | F1 | Type retenu non écrit | fait | « Travaux : Aménagements intérieurs, modifier » au-dessus de la question dès Q2 (bouton qui ramène à Q1) ; mesuré sur /services/interieur/ à 1440 et 390. |
| 11 | F1 | Fiches maigres | partiel | Ajout de faits réels : dl (types de travaux, nombre de photos) et « Ce que montrent les photos » (sujets de chaque photo). Commune, année, durée, demande, résultat : `null` au dossier, rien inventé (rôle 08 § 2), ajoutés à `client/a-demander-au-client.md`. |
| 12 | F1 | Photo principale petite, galerie maigre | fait | `.fiche` en 1,7 fr / 1 fr à ≥ 1024 (photo 3:2 ≈ 60 % de la largeur) ; galerie pleine largeur en grille de 6 pistes selon le nombre (2 → 3 + 3, 3 → 2 × 3, 5 → 3 + 3 / 2 + 2 + 2) ; agrandissement au clic dans un `<dialog>` (plus grande source du srcset), vérifié ouvert. |
| 13 | F1 | Succès dépendant d'une messagerie | fait | Au succès : « Copier la demande » (presse-papiers, repli `execCommand`) avec message d'état, et l'adresse e-mail en lien visible à côté de « Ouvrir à nouveau l'e-mail ». Envoi depuis la page : impossible sans service d'envoi (socle statique). |
| 14 | F2 | Couverture « bâtiment en pierre » avant travaux | fait | Couverture = transformation-03 (rénové) ; section « Avant, pendant, après » (3 photos, légendes du dossier qui disent « même type de bâtiment »). |
| 16 | F2 | Couverture salle de bain illisible | fait | Couverture = sanitaire-08 (meuble vasque en bois et douche). |
| 17 | F2 | Aplat marine partout | fait | Engagements, étapes, données légales et faits de fiche : texte sous une piste de 6 px (celle des segments), sans aplat ; l'aplat reste aux blocs cliquables, boutons, FAQ. |
| 18 | F2 | Devis : en-tête grand à chaque étape, photo désaxée | partiel | En-tête réduit dès Q2 (chapô masqué, h1 réduit) ; colonnes 1 fr / 0,8 fr au lieu d'une piste fixe de 360 px. Grille commune h1 / question non refaite. |
| 19 | F2 | Tuiles avant le contenu à 390 | fait | Filtres des réalisations et rang des services en puces défilantes (< 768) ; H1 du service avant le sélecteur. Réalisations à 390 : première carte y 339 ; scrollWidth 390 (radios en `position: relative` dans la puce). |
| 21 | F2 | Services : H1 à gauche | fait | H1 centré au-dessus du rang (un seul axe) ; rangées de 2 cartes en 2 colonnes. |
| 25 | F3 | Formulaire (flèches, messages) | non fait | Messages et champs du socle `Formulaire.astro` (garantie du socle). |
| 26 | F3 | Petits gris sur nuit | fait | Légendes, intitulés d'étapes, `dt` : ton clair #c9ced8 et taille ≥ 0,9 rem. Audit d'accessibilité non relancé (revue suivante). |
| 27 | F3 | Bloc « Ce que nous bâtissons » redondant | non fait | Hors budget. |

Signature : renforcée sans changer de direction (la photo devient motrice de la question 1, la progression reste visible au doigt, la
piste des segments sert de filet aux contenus non cliquables).
