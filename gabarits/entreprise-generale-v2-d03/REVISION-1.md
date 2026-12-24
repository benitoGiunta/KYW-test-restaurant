# REVISION-1 · entreprise-generale-v2-d03 (verdict JURY-1 : A_REVISER, 6,45)

Mesures : script Playwright `mesure.mjs` (scratchpad `entreprise-generale-v2-d03-rev1/`), port 6324, après rebuild.
Le système reste celui de DESIGN.md (pierre, olive, lichen, Hanken Grotesk, index numéroté, FLIP M1) ; l'étalon étant
« en dessous », c'est la signature elle-même qui est recomposée (vignette lisible, ligne ouverte en mosaïque).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F1 | Défilement de « Ouvrir une réalisation » | fait | Cible calculée par `offsetTop` (ignore les translations du FLIP) moins l'en-tête, puis recalage (réduit : 60, 250, 600 ms ; normal : 900 ms). Haut de la ligne 02 après clic : 85 px à 1440 (en-tête 77), normal et réduit ; 73 px à 390 (en-tête 65), normal et réduit. Avant : -265 / -221 / 56. |
| 2 | F1 | Intérieurs sous 640 px | fait | `cote()` borne à 640 px toute photo du service `interieur`. Fiche salle de bain à 1440 : 571, 333, 333, 333 px (avant 987). |
| 3 | F2 | Lignes 03 et 04 au premier écran 1440x900 | fait | Hauts des lignes 01 à 04 : 251, 719, 795, 868 (fenêtre 900) ; la 03 est entière, la 04 commence en bas d'écran. |
| 4 | F3 | Tranches de 11 px | fait (remplacées) | Une seule vignette par ligne fermée : 72x54 à 390, 108x72 à 1440 (mesuré). |
| 5 | F3 | « en cours » sur annexe-01, neuf-05 | fait | Nouvelles légendes de métier : « Bardage bois et panneaux gris, en cours », « Gros œuvre : pignons en blocs ». |
| 6 | F3 | Phrases de l'accueil recopiées | voir contrôle | La ligne ouverte de l'accueil n'est plus l'annexe en brique ; /devis/ garde la méthode demandée par le cahier. |
| 7 | F3 | Filtre sans ligne ouverte | fait | Après un filtre, la première ligne restante s'ouvre : « Rénovation » donne 3 lignes, 1 ouverte. |
| 8 | F3 | Images trop grandes /services/renovation/, 404 | fait | Planche en grille, `sizes` = min(largeur max, 360 px) ; 404 passée en `type="404"` (plus de canonical), description de 118 caractères. |
| 9 | F1 | Fiches : une photo visible sur 3 à 6 | fait | Ligne par photo remplacée par une galerie composée (`.galerie`) : vue finie en grand (ratio réel, bornée par `--max` et 72vh), autres photos en grille 4:3, légende courte sous chacune ; plus de numéros de photo. |
| 10 | F1 | Ouvrir sur un ouvrage fini | fait | Ligne ouverte = « Terrasses et allées en pierre bleue » (photos `fini`), terrasse-03 en tête (terrasse-01, floue, refusée par la matrice), escalier en cours (terrasse-07) en fin de bande ; elle passe en tête de l'index (01) pour toutes les pages. Vue finie en tête de chaque réalisation (`ORDRE` dans voix.ts). Statut « terminé » / « en cours » dans les mentions de chaque ligne (terminé si une photo est `fini` dans actifs.json). Matrice : d03 → `terrasses-et-allees` / `photos/terrasse-03.webp` (d09 ouvre sur terrasse-02), matrice relancée : 0 FAIL, 1 WARN. |
| 11 | F1 | Vignettes illisibles | fait | Voir 4 : la vignette est la vue finie (hors photos réservées sur l'accueil) ; elle devient la grande vue à l'ouverture (FLIP conservé, les autres photos entrent en fondu). |
| 12 | F1 | Premier écran sans image forte | fait | Titre agrandi (clamp jusqu'à 3,5 rem, 2 lignes, colonnes 1 à 8), sous-titre et lien à droite ; ligne ouverte en mosaïque : grande vue 407x272 et petites 168x112 par paires (1440), 323x216 et 126x84 (390) ; 5 vues entières au premier écran à 1440. Rythme des sections services et méthode : non changé (faute de réponses). |
| 13 | F1 | Légendes = descriptions d'image | fait (partiel) | `LEGENDES` (voix.ts) : légende de métier courte (étape, matériau) tirée du sujet, la description complète reste dans `alt`. « Demande et résultat » : la demande n'existe pas dans les données (`contrainte` null) ; non inventée, ajoutée à `a-demander-au-client.md` ; le résultat reste le texte de la réalisation. |
| 14 | F1 | Entreprise maigre | fait | Page recomposée sans lignes repliées : photo de chantier avec l'équipe (garage-piscine-04, visages non reconnaissables) + fondateur dit une seule fois (nom et rôle, 25 ans, début 2010) ; équipe (sans répéter le fondateur), engagements et inscriptions ouverts ; forme et TVA en mentions de pied. |
| 15 | F2 | Devis : message en tête, champs encadrés | fait | Message trié en premier dans la liste passée au `Formulaire` du socle (le socle replie déjà les facultatifs) ; champs encadrés en permanence (zone de texte 8 rem). |
| 16 | F2 | Une seule grille à 1440 | fait | Sans numéro, le titre de l'en-tête part de la colonne 1 comme le fil d'Ariane ; formulaire sur ses 8 colonnes (plus de 40 rem max), coordonnées en colonne droite. |
| 17 | F2 | Postes sans photo trop proches des lignes | fait | Seuls les postes illustrés sont des lignes ouvrantes ; les autres forment une liste simple « Également compris » (tiret, sans numéro ni affordance). |
| 18 | F2 | Photos disparates, lien répété | fait | Planche en grille 4:3 ; un seul lien « Voir le chantier : … » par chantier sous la planche ; légende courte sous chaque photo. |
| 19 | F2 | Jargon interne | fait | « N postes compris · N réalisations au registre » → « N chantiers en photos » ; « Capacité enregistrée… BCE » → « Un métier reconnu : l'entreprise est officiellement enregistrée pour ces travaux » ; « Ligne suivante » → bloc « Chantier suivant » avec sa photo (72x54 / 120x80). |
| 20 | F2 | « Ouvrir une réalisation » trop lourd | fait | Devenu un lien texte (↓) ; le seul bouton plein reste « Décrire mon projet ». |
| 21 | F2 | Zone sans carte | non fait | Les données ne donnent que « Malonne et environs » et trois provinces (aucune commune desservie, siège null, rayon null ; consigne « ni commune ») : une carte de communes serait inventée. Ajouté à `a-demander-au-client.md`. |
| 22 | F3 | Numérotations mélangées | fait | La galerie de fiche n'a plus de numéros de photo ; seul le numéro de chantier reste. |
| 23 | F3 | Logotype | fait | Carré olive + nom, une ligne, 0,875 rem sous 480 px. |
| 24 | F3 | Technique (doublon de 8) | fait | Voir 8. |

## Contrôle (après la dernière modification)
`controle-gabarit.mjs entreprise-generale-v2-d03 --port 6326 --data data/portfolio-entreprise-generale-v2/ --json qa/controle-revision.json`
→ 21 pages, **0 FAIL**, 31 WARN, 268 s : page-pauvre 17, image-surdimensionnee 7, phrases-copiees-accueil 4, cliche-metier 3.
Plus de canonical-404 ni meta-description-longueur. 0 erreur JS, 0 débordement horizontal (1440 et 390).

- image-surdimensionnee : les vignettes fermées (108x72 / 72x54) chargent la source de la grande vue (440 / 300 px)
  pour que le FLIP arrive net sur la grande vue (choix) ; les photos « Chantier suivant » à 390 sont servies à 160 px
  pour 72 (x2,2) : passer `largeurs` à [120, 240] (une ligne, non fait faute de réponses).
- phrases-copiees-accueil : textes des données (méthode, résumés de services, texte de la réalisation ouverte, qui
  revient sur /realisations/ ouverte par le filtre) ; aucune phrase écrite par le gabarit.

## Reste (prochaine passe)
- Rythme des sections services et méthode de l'accueil (critique 4, partie « varier le rythme ») non retravaillé.
- `largeurs` de la photo « Chantier suivant » ; vignettes en source propre si le WARN gêne.
- Zone : carte dès que le client donne les communes desservies.
