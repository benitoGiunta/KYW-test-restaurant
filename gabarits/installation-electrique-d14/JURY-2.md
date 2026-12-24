# Jury 2 — installation-electrique-d14 « Tableau ouvert » (passe 2)

Estimation, sans lien avec Awwwards. **Auto-évaluation à l'aveugle** : l'outil Agent (sous-agent neuf) n'était pas
disponible dans cette session. Le juge n'a pas construit le site, n'a lu ni le code, ni DESIGN.md, ni JURY-1 ni
REVISION-1 : il a noté sur preuves seulement (captures, report.json, audit), sous le critic brief de
`references/quality-bar.md`, sans `calibration.md`. Date : 23/12/2026. Serveur `serve.mjs dist --port 4527`.

Preuves : `.shots-installation-electrique-d14-jury2/` (home, gabarits-item = remplacement-tableau, 404), plus des captures
ciblées faites pour cette passe dans `.shots-installation-electrique-d14-jury2/extra/` (devis, depannage, realisations),
QA-jury2.md (audit 0 FAIL, 7 WARN), mesure des éléments de `main` hors écran à 360 et 390 px sur les 12 pages.

## Score card

**L'idée, lue sur l'écran :** la photo d'un vrai tableau électrique posé par l'entreprise, sur fond charbon, sert
d'interface : chaque ligne d'accordéon (différentiel, contacteurs, disjoncteurs, borniers, place libre) cadre et zoome
l'organe correspondant, et chaque page reprend ce principe (dépannage par symptôme → disjoncteur, devis « trois
photos » → ce qu'il faut photographier).

**Note stricte du critique : 7,58** (0,4 × 7,3 + 0,3 × 7,8 + 0,2 × 7,8 + 0,1 × 7,6)
**Estimation jury : environ 8,7** (strict + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,3 | `home/d-01-hero` : système net (charbon, or, titrage mono, cadre « Repère Q1 » sur la photo), cohérent sur toutes les pages (`extra/*/d-01-hero`). Retenu : après le hero, l'accueil devient une suite de panneaux de texte sans image (`home/d-02` à `d-06`) ; le zoom sur Q1 est mou, la photo source manque de définition (`home/d-01-hero`, flou visible sur le différentiel). |
| Usabilité (30 %) | 7,8 | Téléphone et « Devis » persistants (`d-01-hero`, `m-01-hero`), bouton d'appel visible sans défiler sur mobile sur les 12 pages (mesure 360/390), formulaire en 3 blocs numérotés avec pièces jointes (`home/d-06`, `m-05`), skip link « Aller au contenu » en premier arrêt, 0 focus invisible. Retenu : 8 entrées de nav serrées en mono, Zone et Certifications seulement en pied de page. |
| Créativité (20 %) | 7,8 | Le tableau comme interface est propre au métier et tenu de page en page (`extra/depannage/m-01-hero` : cadre « Disjoncteurs » sur la rangée F). Retenu : la même photo plein tableau revient en hero sur accueil, devis et dépannage (`d-00-firstpaint`, `extra/devis/d-01-hero`, `extra/depannage/d-01-hero`). |
| Contenu (10 %) | 7,6 | Copy experte et précise (consignes « en attendant l'électricien », 18 mois après vente, devis par circuit), données non publiées marquées sur place (« Délai de réponse : non publié, à confirmer », « Année non publiée sur le site de l'entreprise », `extra/realisations/m-02-scroll`). Retenu : la mention de non-publication répétée 11 fois sur /realisations/ (audit WARN). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7,5 | h1 unique et propre par page, titres « … \| Dyvelec », noindex partout ; robots.txt et sitemap présents dans le build (le WARN de l'audit vient du chemin servi). |
| Animations/Transitions | 7 | Transitions de page `d-90-a/b/c` ; mouvement réduit respecté (`hiddenText` 0) ; `noHoverChange` sur h-01 (accordéon ouvert) et h-07 (nav courante), `colorOnly` sur h-04 (lien texte secondaire). |
| Accessibilité | 8 | 0 violation axe sur les pages du site ; 1 sérieuse sur la 404 (`.kyw-footer__note` #6b787d sur #fbfaf8, 4,36:1). |
| WPO | 7,5 | LCP mobile 1444 ms (accueil) et 1612 ms, CLS 0,002, FPS 60/52 ; image `tableau-domotique-1800` 649 Ko sur 3 pages, /realisations/ ~1,95 Mo. |
| Responsive | 8 | 0 élément de `main` hors écran à 360 et 390 sur les 12 pages, `scrollWidth` = largeur ; mise en page mobile propre (`m-01` à `m-06`). |
| Markup/Méta | 7,5 | og.jpg, favicon, robots noindex, mention « Maquette KYW » et pied KYW présents. |

## Lecture étalon (span, `captures/span/desktop-frame-3.png`)

Planche : `home/d-01-hero` + `home/d-00-firstpaint` / `span/desktop-frame-3`. Verdict : **`proche`**.
Composition : le gabarit tient la comparaison et va plus loin sur le point à égaler (« un accordéon qui pilote la vue ») :
le cadre or et l'étiquette « Repère Q1 » relient la ligne ouverte à l'organe, sur fond charbon. Typographie : titrage mono
gras bien réglé, hiérarchie claire, au niveau. Soin du détail : en dessous sur l'image elle-même ; span montre un
panneau photographié net en studio, ici la photo de chantier zoomée devient molle (`d-01-hero`) et la suite de
l'accueil perd l'objet. D'où `proche` et non `egal`.

## Lecture métier

- **Parcours principal V2 (devis)** : bouton « Devis » or en haut à droite sur chaque page et chaque largeur, CTA
  « Envoyer une photo de mon tableau » dans le hero : trouvable en moins de 3 s, à 1 clic depuis toutes les pages
  (3 à 17 liens vers /devis/ par page). V3 : numéro cliquable visible sans défiler sur mobile sur les 12 pages, page
  Dépannage avec symptômes, consignes de sécurité, coût de venue (55 € HTVA, sourcé). V5 : réalisations filtrables par
  type.
- **Contenus obligatoires** : services par besoin (/travaux/, dépannage par symptôme), parcours RGIE (/conformite-rgie/,
  3 étapes, 18 mois, schéma unifilaire), réalisations, urgence (appel persistant, consignes), zone (13 communes),
  certifications et garanties (garantie 5 ans/2 ans sourcée, certifications marquées « à confirmer »), devis qualifiant
  (type de travaux, bâtiment, année, échéance, photos et PV en pièce jointe, délai et visite marqués à confirmer) : tous
  présents.
- **Données d'exemple** : marquées là où elles s'affichent (délai, visite, consignes, certifications, années des
  réalisations). Témoignage, adresse, horaires, tarif de départ et garantie vérifiés dans `client/donnees.json`.

## Corrections, les plus rentables d'abord

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | Accueil `d-02` à `d-06` : après le hero, plus aucune image ; le tableau disparaît. Reprendre un recadrage de la même photo à côté de chaque bloc (place libre sur le rail à côté de « Remplacer son tableau », différentiel à côté de « Mise en conformité », borniers à côté du devis). |
| 2 | F2 | design | `d-01-hero` : le zoom sur Q1 est flou. Limiter le facteur de zoom à la définition de la source ou servir une version haute définition de la photo pour les cadres serrés. |
| 3 | F2 | technique | `photos/tableau-domotique-1800` (649 Ko) sur /domotique/, /travaux/, /realisations/ : servir AVIF/WebP en `srcset` ; /realisations/ passe ~1,95 Mo. |
| 4 | F3 | creativite | Même photo plein tableau en hero sur accueil, devis et dépannage : varier le cadrage initial par page (devis sur la porte ouverte entière, dépannage sur la rangée F). |
| 5 | F3 | contenu | /realisations/ : la mention de non-publication répétée 11 fois ; la dire une fois en tête de liste et ne garder sur la carte qu'un signe court. |
| 6 | F3 | design | Survol : h-07 (entrée de nav courante) et h-01 (ligne d'accordéon ouverte) sans retour ; h-04 lien texte en couleur seule. Ajouter un soulignement animé ou un fond. |
| 7 | F3 | usabilite | Page 404 : contraste `.kyw-footer__note` 4,36:1 et lien « la page d'accueil » 128×20 ; lui donner l'en-tête du site (Devis, téléphone). |

0 F0, 0 F1.

## Verdict

**ACCEPTE** : estimation jury 8,7 ≥ seuil 8, étalon `proche`, 0 F0, 0 F1. Les F2 et F3 ci-dessus restent à traiter
si une passe de finition est prévue.
