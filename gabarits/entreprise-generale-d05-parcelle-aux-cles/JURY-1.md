# Jury 1 : entreprise-generale-d05-parcelle-aux-cles (« De la parcelle aux clés »)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : cette session d'agent n'a pas d'outil Agent, donc pas
de critique neuf (leçon commune). La note vient des seules captures et mesures, sans lecture du code source, de DESIGN.md
ni des jurys précédents. 7 pages, 22/12/2026, passe 1, seuil 8.

Preuves : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/` (home, gabarits-item = les-etapes, 404 : agent
captures ; **realisations, services, devis, rendez-vous, 404-vrai : capturés par ce jury**, serveur port 4509 arrêté),
planches `*/planche.png`, audit de `QA-jury1.md` (0 FAIL, 2 WARN robots/sitemap = faux positifs connus sous `base`).
Planche étalon : `gabarits/entreprise-generale-d05-parcelle-aux-cles/etalon-jury1.png`.

**L'idée, telle que le critique la lit :** un chantier raconté étape par étape (01 Terrassement à 06 Façade), chaque
étape sur un aplat de couleur différente, séparée par un trait rouge, avec les vraies photos de gros œuvre de l'entreprise.

**Note pondérée du critique : 6,6** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu, échelle stricte)
**Estimation jury : environ 7,7** (critique + 1,1, `calibration.md`)
**Bande, sur l'estimation :** zone Site of the Day (7,2 et plus), mais note stricte sous le seuil 8 de la collection.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 6,5 | Système net : slab grasse en titrage (d-01-hero, « Les étapes de nos chantiers » ~150 px), grotesque en texte, numéros d'étape en chasse fixe (d-03 « 03 Dalle »), aplats gris, sable, rose, vert sauge (planche home). Mais le cordeau n'est qu'un filet rouge de 2 px dentelé (d-01 y=455, d-03 y=222) : il se lit comme un séparateur, pas comme un trait qui claque. Composition identique à chaque étape (grande photo 2/3 à gauche, petite à droite, colonne droite vide sous la petite : d-02, d-03, d-05). Devis bureau : formulaire sur la moitié gauche, moitié droite vide (devis d-01 à d-04). Photos smartphone floues agrandies (d-06 « La maison à la baie cintrée ») et filigrane vert « DE » de l'ancien logo dans l'angle de deux photos (d-02, d-03). |
| Usabilité (30 %) | 6,8 | LCP bureau 112 à 236 ms ; CLS 0 partout ; FPS mobile 51 à 60 ; 0 violation axe sur les 6 pages de contenu ; nav à 5 entrées + bouton Rendez-vous sur chaque page, mobile compris (m-01-hero) ; skip link en premier arrêt clavier. Contre : CTA primaires qui ne changent que de couleur (h-03 Rendez-vous, Préparer l'e-mail sur devis et rendez-vous), « Visite » sans aucun retour (home h-01) ; Réalisations mobile : photos à moitié peintes sous 4G lente, grands aplats vides avec légendes seules (realisations m-03, m-04, m-05 ; 2,8 Mo d'images, 1600 px sans `srcset`) ; LCP mobile 2 592 ms (réalisations) et 3 088 ms (services) ; champ fichier natif en anglais « Choose Files / No file chosen » (devis m-05). |
| Créativité (20 %) | 6,5 | Une idée propre au sujet, tenue en partie : la page d'accueil est la méthode, l'aplat change par étape, la transition de page est un rideau d'aplat (d-90-transition-b), le formulaire de rendez-vous demande « Où en est votre projet ? » avec les étapes en options (rendez-vous). Mais le geste signature (cordeau claqué) reste un filet ; d'une étape à l'autre rien ne varie sauf la couleur. Accueil et « Les étapes » sont presque la même page (planches home et gabarits-item). |
| Contenu (10 %) | 6,8 | Photos réelles de chantier, données sourcées (BCE, accès à la profession « source : KBO Public Search », TVA 6 % avec lien SPF Finances : services d-07), équipe réelle (fondateur, deux ouvriers, un apprenti). Contre : textes d'étape et titres de réalisations tous marqués « texte d'exemple » ; fiches de réalisation sans commune, année, surface ni durée ; « Votre terrain en est là ? Rendez-vous » répété six fois à l'identique. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 7 | h1 unique par page, labels de formulaire, sitemap généré ; WARN robots/sitemap = faux positifs sous `base`. |
| Animations/Transitions | 6,5 | Rideau d'aplat entre pages (d-90-a/b/c), pas de mouvement résiduel en mouvement réduit (r-01, r-02) ; cordeau peu perceptible sur les images fixes. |
| Accessibilité | 7,5 | 0 violation axe sur 6 pages, focus visible, skip link ; 404 brute du serveur : contraste 4,36:1 (faux positif, la vraie 404 `404-vrai` : 0 violation). |
| WPO | 6,5 | Bureau très rapide ; mobile 2,6 à 3,1 s de LCP sur les pages photo, images 1600 px servies au téléphone, réalisations 2,8 Mo. |
| Responsive | 7 | Pas de débordement, nav lisible à 390 px, formulaires pleine largeur ; réalisations mobile vides pendant le chargement. |
| Markup/Méta-données | 7 | noindex, og.jpg, favicon, mention KYW et pied de page sur chaque page (d-07, 404-vrai). |

## Lecture étalon (schaerholzbau.ch, `captures/schaerholzbau/desktop-frame-2.png`)

Planche : `etalon-jury1.png` (hero d-01, frame la plus forte d-05 « 06 Façade », étalon).

- **Hiérarchie numéro, titre, image** : tenue. « 06 Façade » en slab grasse, numéro en chasse fixe, texte à droite,
  photos dessous : aussi lisible que « Entwickeln, planen, konstruieren » chez Schär.
- **Le trait** : en dessous. Chez Schär, une seule ligne blanche continue court d'une étape à l'autre, tourne en
  arrondis et relie les vignettes : elle structure la page. Ici, un filet rouge horizontal de 2 px coupe chaque
  étape au même endroit ; il sépare, il ne relie pas, et à 1440 px il se perd au bord de la photo.
- **Aplat** : tenu (sable, rose, vert pleins).
- **Soin du détail** : en dessous (photos floues et filigrane DE contre les illustrations nettes de Schär ; colonnes
  vides sous les petites photos).

**Verdict étalon : `proche`** (typographie et hiérarchie au niveau, trait et détail en dessous).

## Lecture métier

- **Parcours principal V1 (rendez-vous)** : trouvable en moins de 3 s et à 1 clic depuis chaque page (bouton sombre
  « Rendez-vous » en haut à droite, bureau et mobile, 404 comprise ; relances après chaque étape). Le formulaire n'offre
  ni créneau ni disponibilité (la fiche demande « avec créneaux ») : il prépare un e-mail.
- **Contenus obligatoires** : services (6 familles, d'après le site client) oui ; réalisations oui mais sans filtres par
  type ni commune, sans lieu, année, surface ni durée ; méthode oui pour le gros œuvre (6 étapes) plus « Le chantier et la
  réception » sur Les étapes, mais visite, devis, permis et aides, planning n'y sont pas ; demande de devis oui (type,
  commune, surface, budget, échéance, pièces jointes, téléphone) sans délai de réponse ; zone d'intervention oui (services,
  FAQ du devis) ; garanties oui, limitées à ce qui est prouvé (BCE, accès à la profession ; décennale non affirmée,
  conforme au dossier).
- **Données d'exemple marquées** : oui, badge « texte d'exemple » sur chaque texte d'étape et chaque réalisation, phrase
  d'avertissement en tête de Réalisations, « exemple » sur la TVA 6 %, « Formulaire de démonstration » sous chaque
  formulaire. Aucune invention non marquée relevée (25 ans, 2010, équipe, Hainaut, horaires, adresse : présents dans
  `client/donnees.json` ou `site-actuel/`).

## Corrections, les plus rentables d'abord

1. **F1 · design** : faire du cordeau le trait structurant qu'annonce la direction et qu'égale l'étalon : trait plus
   épais (4 à 6 px), pleine largeur avec un claquement visible (vibration ou poussière de craie figée sur la frame
   d'arrivée), qui porte le numéro de l'étape ou relie le titre à la photo, au lieu d'un filet posé au même endroit
   à chaque étape (home d-01, d-02, d-03, d-05).
2. **F1 · design** : varier la composition des six étapes (une photo pleine largeur, un duo serré, un triptyque, un
   détail recadré) et remplir les colonnes vides sous les petites photos (d-02, d-03, d-05) ; mettre le formulaire du
   devis en regard d'un contenu (photo, étapes « ce qui se passe après ») au lieu d'une moitié droite vide (devis d-01 à d-04).
3. **F1 · usabilite** : CTA primaires qui ne répondent que par la couleur (Rendez-vous, Préparer l'e-mail) et « Visite »
   sans retour (home h-01, h-03 ; devis et rendez-vous h-01) : leur donner le geste du site (le cordeau qui se tend
   sous le bouton, ou un décalage d'aplat).
4. **F2 · technique** : servir des images adaptées au téléphone (`srcset`/`sizes`, 600 à 800 px) et un fond ou une
   teinte moyenne pendant le chargement : realisations m-03 à m-05 montrent des aplats vides et des bandes d'image à
   moitié peintes ; LCP mobile 2,6 s (réalisations), 3,1 s (services).
5. **F2 · creativite** : différencier l'accueil et « Les étapes » (aujourd'hui quasi identiques) : accueil = parcours
   court (une photo par étape, puis réalisations et rendez-vous), Les étapes = la méthode complète.
6. **F2 · contenu** : compléter la méthode avec les étapes administratives (visite, devis, permis et aides, planning,
   réception provisoire et définitive) en texte d'exemple marqué, et ajouter un filtre par type sur Réalisations
   (Extension, Construction neuve, Rénovation existent déjà comme étiquettes).
7. **F2 · usabilite** : rendez-vous V1 : proposer des disponibilités (matin, après-midi, samedi) ou des créneaux
   indicatifs marqués, et annoncer le délai de réponse sous les deux formulaires (marqué exemple s'il n'est pas prouvé).
8. **F2 · design** : remplacer le champ fichier natif « Choose Files / No file chosen » par un bouton stylé en français
   (devis m-05).
9. **F3 · design** : recadrer les photos qui portent le filigrane vert « DE » (terrassement, dalle : home d-02, d-03) et
   écarter les photos trop floues en grand format (d-06 baie cintrée) ou les réduire.
10. **F3 · contenu** : varier la relance « Votre terrain en est là ? » selon l'étape (six fois identique).
11. **F3 · design** : apostrophes typographiques partout (« n'est », « d'Entreprise », « l'e-mail » droites ; « d’armature »
    courbe ailleurs).

## Mesures

LCP mobile : home 1 648 ms, les-etapes 1 168, réalisations 2 592, services 3 088, devis 1 000, rendez-vous 1 124 ; CLS 0
partout ; FPS mobile 51 à 60 ; axe : 0 violation sur les 6 pages de contenu et la vraie 404 ; débordement : aucun ;
hover sans changement : « Visite » (home), logo ; couleur seule : Rendez-vous, téléphone, Préparer l'e-mail, Demander un
devis ; mouvement résiduel en mouvement réduit : aucun ; audit : 0 FAIL, 2 WARN (faux positifs). Non noté : le ressenti
du claquement du cordeau et du rideau de transition (images fixes seulement).

## Verdict

Note pondérée stricte 6,6 < seuil 8 ; étalon `proche` ; 0 F0 ; 3 F1. **A_REVISER.**
