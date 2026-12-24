# Directions de la collection · Installation électrique

Client de référence : Dyvelec (Delecluyse, Yves), Boninne (Namur), BCE 0711.849.544. Date : 2026-12-23. Source machine : `directions.json` (cahiers complets, un par direction).
Entrées : `familles.json` (14 familles, 113 sites accessibles, 15 sites à 7,5 ou plus), `eval-1..8.json`, planches-contact des 40 meilleurs sites (haut + deux frames), `fiche-metier.json`, `client/` (donnees.json, dossier.md, 16 photos).

## Les 15 directions

| id | nom | pitch |
|---|---|---|
| d01 | Différentiel relevé | La page s’ouvre courant coupé, seul le numéro reste lisible comme un témoin ; on relève un grand levier de différentiel, le ruban LED posé par Dyvelec se rallume, et la consigne tombe : chez vous, si ça retombe, coupez et appelez. |
| d02 | Tas de chantiers | Sur un fond cuivre, une phrase en haut à gauche et seize photos de chantiers de Dyvelec en tas de tirages qui se chevauchent ; au défilement, le tas se range tirage par tirage dans une liste de quatorze situations où l’on trouve la sienne. |
| d03 | Journée allumée | Une frise horaire de 7h00 à la nuit : à chaque heure, un lieu fini éclairé par Dyvelec, photo à ses couleurs réelles ; seuls le fond et la règle prennent la couleur de l’heure. |
| d04 | Schéma unifilaire | L’accueil est le schéma unifilaire d’une maison : chaque circuit part du tableau vers un service, et suivre un fil mène au devis. |
| d05 | Ligne de lumière | La cour d’Annevoie en image cadrée, un titre serif en bas à gauche ; une ligne de lumière ambrée part de l’applique, relie les vrais points de lumière de la photo, puis mène de chantier en chantier. |
| d06 | Tarif affiché | Le prix d’abord : une feuille de tarifs pleine largeur, quatre lignes « à partir de … € HTVA » au prix géant, une colonne qui montre le numéro de dépannage puis, au survol, la photo du chantier légendée par son sujet, et les communes desservies écrites en clair. |
| d07 | Quel symptôme ? | Quand le courant saute, en capitales condensées : on choisit ce qu’on constate (tout a sauté, une prise morte, ça chauffe, le parlophone grésille), la page dit quoi faire avant d’appeler, et les horaires réels sont écrits à côté du bouton. |
| d08 | Rack de besoins | Pour bureaux, commerces et cabinets : un rack dessiné où quatre modules de couleur pleine s’insèrent un à un, un par besoin (éclairage, réseau, vidéosurveillance, maintenance) ; trois portent leur photo de chantier, la vidéosurveillance un dessin au trait et son texte. |
| d09 | Rénovation par lots | La rénovation électrique d’une maison découpée en quatre lots numérotés : les quatre objets réels des chantiers du client (tableau, applique, rack, borne) posés côte à côte sur un établi, le lot actif se soulève avec ses postes ; la conformité RGIE clôt le parcours. |
| d10 | Trajet du kilowatt | Une maison namuroise dessinée en axonométrie où l’on fait glisser le soleil : les flux du toit vers la batterie, la borne et le réseau se redessinent, et chaque appareil ouvre son service. |
| d11 | Caché, montré | L’écran partagé en deux : à gauche ce qu’on cache (un tableau domotique et ses câbles), à droite ce qu’on montre (des suspensions posées sur un autre chantier), chaque paire légendée comme telle, et un curseur qui fait glisser la frontière. |
| d12 | Dix-huit mois | Pour qui a reçu un PV de contrôle négatif après un achat : le premier écran montre 18 mois et 18 cases pleines ; on entre la date de l’acte, les mois écoulés se barrent, et les trois étapes jusqu’à la visite favorable suivent. |
| d13 | Câble à la borne | Une photo de parking plein écran ; au défilement, un câble dessiné se déroule du tableau électrique jusqu’à la borne Easee détourée et traverse la page en portant les trois étapes de pose. |
| d14 | Tableau ouvert | La photo d’un vrai tableau électrique posé par Dyvelec, sur fond charbon : on déplie chaque organe visible (interrupteur différentiel, contacteurs K1 et K2, disjoncteurs F1 à F15, borniers, place libre sur le rail) et la photo zoome dessus. |
| d15 | Vantaux ouverts | Deux vantaux, vert profond et blanc cassé, s’écartent une fois au chargement et découvrent la chapelle éclairée par Dyvelec dans un cadre portrait ; la suite parle aux architectes et à ceux qui construisent. |

## Tableau de diversité

| id | nom | P | T | S | M | I | verbe | segments | gamme | V principal | V secondaires | étalon | photo d'ouverture | vignette 320 px (structure[0]) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| d01 | Différentiel relevé | P4 | T4 | S1 | M4 | I1 | basculer | depannage, renovation-conformite | G3 | V3 | V2 | basepowercompany (8.0) | strip-led-cuisine.jpg | S1 plein écran épinglé : levier SVG de 30vh au moins, titre « Plus de courant ? », numéro cliquable en témoin rouge, invite « relevez le levier » |
| d02 | Tas de chantiers | P7 | T3 | S4 | M3 | I2 | rassembler | depannage, securite-reseaux, tertiaire-pme, renovation-conformite | G2 | V2 | V3 | breakthroughenergy (7.9) | (aucune) | aplat cuivre plein écran : phrase en haut à gauche sur toute la largeur, boutons « Demander un devis » et « Trouver ma situation » dessous, 16 tirages en tas qui se chevauchent dans la moitié basse droite |
| d03 | Journée allumée | P4 | T1 | S6 | M2 | I2 | dérouler | renovation-conformite, domotique-premium, energie | G2 | V2 | V1, V5 | ditiswatt (7.8) | strip-led-cuisine.jpg | S6 frise épinglée : règle horaire, photo strip-led-cuisine.jpg à ses couleurs réelles sur fond pêche, phrase « 7h00, la cuisine s’allume » |
| d04 | Schéma unifilaire | P2 | T6 | S7 | M1 | I4 | tracer | renovation-conformite, neuf-extension | G2 | V2 | V1 | heimdallpower (7.7) | (aucune) | S7 planche de dossier : schéma unifilaire, cartouche, légende des conducteurs |
| d05 | Ligne de lumière | P3 | T2 | S1 | M5 | I2 | éclairer | domotique-premium, tertiaire-pme | G1 | V5 | V2 | ifilighting (7.63) | cour-chateau-annevoie.jpg | S1 photo cadrée sur fond noir : cour-chateau-annevoie.jpg, ligne canvas reliant ses appliques, titre « Poser la lumière » en bas à gauche, en-tête « Réalisations » et « Devis éclairage » |
| d06 | Tarif affiché | P5 | T4 | S4 | M0 | I9 | afficher | depannage, renovation-conformite | G3 | V2 | V3 | ren-el (7.6) | (aucune) | S4 index : feuille de tarifs : titre « Le prix d’abord. », 4 lignes de forfait réelles (nom, compris, « à partir de », prix, « € HTVA »), colonne à gauche (bloc dépannage typographique au chargement, puis photo légendée par son sujet réel au survol des trois autres lignes), boutons « Demander ce forfait » sur chaque ligne |
| d07 | Quel symptôme ? | P3 | T5 | S12 | M1 | I7 | diagnostiquer | depannage, securite-reseaux | G3 | V3 | V2 | lupinelights (7.6) | (aucune) | S12 outil d’ouverture : titre bicolore (« QU’EST-CE QUI NE MARCHE PLUS ? » blanc, « ON REGARDE ÇA AVEC VOUS. » orange), 6 boutons de symptômes, bouton « Appeler » avec les horaires réels à côté (lun-ven 7h00 – 18h00, week-end fermé), onglet vertical Appeler |
| d08 | Rack de besoins | P6 | T4 | S2 | M2 | I9 | insérer | tertiaire-pme, securite-reseaux | G2 | V2 | V7 | kitchenenergysolutions (7.55) | spots-bureau.jpg | S2 éditorial : titre, rack dessiné, 4 modules insérés avec étiquette : photo en façade pour l’éclairage, le réseau et la maintenance ; dessin au trait et texte pour la vidéosurveillance ; bouton « Devis entreprise » dans l’en-tête |
| d09 | Rénovation par lots | P8 | T3 | S1 | M2 | I3 | numéroter | renovation-conformite, neuf-extension | G2 | V2 | V1 | acron (7.53) | tableau-electrique.jpg | S1 séquence épinglée, ouverture sur les quatre lots alignés : titre « Quatre lots, un seul électricien. », filet d’établi, quatre objets réels côte à côte (tableau, applique, coffret du rack recadré, borne) avec repères 01 à 04 en petit mono, slogan du lot actif (« Le tableau, d’abord. »), postes en accordéon (compris réels) |
| d10 | Trajet du kilowatt | P1 | T4 | S9 | M5 | I4 | orienter | energie | G2 | V2 | V1 | climanovaquebec (7.53) | panneaux-toit-plat.jpg | S9 objet manipulable : axonométrie SVG, arc du soleil glissable, canvas des flux, pastilles d’appareils |
| d11 | Caché, montré | P2 | T1 | S5 | M4 | I2 | dévoiler | domotique-premium, neuf-extension | G1 | V5 | V2 | fontini (7.5) | luminaires-suspensions.jpg | S5 écran partagé : tableau-domotique.jpg / luminaires-suspensions.jpg (deux tiers hauts), légende « deux chantiers différents », titre en bas de l’écran, poignée laiton, un lien par photo vers sa fiche |
| d12 | Dix-huit mois | P1 | T3 | S12 | M0 | I7 | décompter | renovation-conformite | G2 | V2 | V1 | heatgeek (7.5) | (aucune) | S12 outil d’ouverture : rangée de 18 cases pleines, « 18 mois », titre « PV négatif après un achat ? », ligne « hors vente, le délai est différent : voir votre rapport », champ date, états « délai dépassé : appelez » et date future refusée |
| d13 | Câble à la borne | P2 | T5 | S10 | M2 | I3 | traverser | energie, tertiaire-pme | G2 | V2 | V7 | caeli-energie (7.5) | bornes-easee-mur-parking.jpg | S10 plein écran photo : bornes-easee-mur-parking.jpg, titre « Du tableau à la borne. » en bas à gauche, « RECHARGER CHEZ SOI » en repère vertical, bouton « Devis borne » |
| d14 | Tableau ouvert | P3 | T6 | S2 | M4 | I2 | ouvrir | renovation-conformite, depannage | G2 | V2 | V3 | span (7.5) | tableau-electrique.jpg | S2 section épinglée : photo du tableau, accordéon des 5 organes visibles, étiquette |
| d15 | Vantaux ouverts | P5 | T3 | S2 | M1 | I2 | écarter | neuf-extension, domotique-premium | G1 | V5 | V2 | havenconstructions (7.5) | led-chapelle.jpg | S2 éditorial : double porte : vantail vert (titre « Câbler, puis éclairer. »), cadre portrait led-chapelle.jpg, vantail clair (ligne d’identité réelle, liens « Projet » et « Appeler ») |

## Contrôle des 5 règles de `taxonomie.md` (calculé par le générateur)

1. **Au plus un code commun parmi P, T, S, M et le verbe** : maximum observé sur les 105 paires = 1 (OK). 46 paires partagent exactement un code, aucune n'en partage deux. Les 15 verbes sont distincts.
2. **Structures et palettes** : 9 valeurs de S (S1, S2, S4, S5, S6, S7, S9, S10, S12) pour un minimum de 8 (OK) ; 5 directions claires P1/P2 (d04, d10, d11, d12, d13) et 5 sombres ou évolutives P3/P4 (d01, d03, d05, d07, d14), minimum 4 chacune (OK). Les cinq autres sont en P5 bicolore (d06, d15), P6 aplats (d08), P7 monochrome cuivre (d02), P8 minérale (d09).
3. **Parcours essentiels** (V2, V3, V5) : V2 principal de 10 directions (d02, d03, d04, d06, d08, d09, d10, d12, d13, d14) ; V3 principal de 2 directions (d01, d07) ; V5 principal de 3 directions (d05, d11, d15) (minimum 2 : OK).
4. **Segments et gammes** : depannage 5 ; renovation-conformite 8 ; neuf-extension 4 ; energie 3 ; domotique-premium 4 ; securite-reseaux 3 ; tertiaire-pme 4 (minimum 2 : OK) ; gammes G1 : d05, d11, d15, G2 : d02, d03, d04, d08, d09, d10, d12, d13, d14, G3 : d01, d06, d07 (OK).
5. **Test de la vignette 320 px** : les heros se lisent par leur premier plan (colonne « vignette » ci-dessus). Paires les plus proches et ce qui les sépare :
   - d01 / d07 / d14 / d05 (fonds sombres) : d01 = noir vide avec un grand levier (30vh), « Plus de courant ? » et un numéro rouge, puis bascule au clair (P4) ; d07 = « QU'EST-CE QUI NE MARCHE PLUS ? » en capitales condensées bicolores et six boutons, aucune photo (titres distincts depuis la révision 2) ; d14 = photo verticale d'un tableau et accordéon mono ; d05 = photo de nuit cadrée de la cour d'Annevoie, ligne ambrée entre ses appliques, titre serif en bas à gauche.
   - d06 / d15 (P5 bicolore clair) : d06 = feuille de tarifs à quatre lignes filetées, prix rouges géants à droite, colonne étroite à gauche occupée au chargement par le bloc dépannage en typographie (numéro, horaires) ; d15 = deux vantaux vert profond et blanc cassé autour d'une photo portrait centrale.
   - d08 / d12 (formes répétées sur clair) : d08 = rack dessiné à droite et quatre modules de couleurs pleines ; d12 = rangée de 18 cases encre pleine largeur, chiffre géant, champ date.
   - d04 / d10 (dessin au trait) : d04 = schéma unifilaire horizontal sur calque quadrillé avec cartouche ; d10 = maison axonométrique sur blanc avec arc du soleil et flux de couleur.
   - d03 / d01 (P4, même photo d'ouverture) : d03 = fond pêche, photo du ruban de cuisine à ses couleurs réelles sur 7 colonnes et règle horaire en bas ; d01 = noir puis clair, levier au centre, la photo n'arrive qu'après le geste, en plein cadre.
   - d12 / d07 (S12 outil) : d12 = blanc, rangée de 18 cases, champ date ; d07 = nuit, capitales condensées, six boutons, horaires à côté du bouton d'appel.
   - d09 / d13 (objet détouré) : d09 = pierre bleue, filet d'établi ocre portant quatre objets alignés (tableau, applique, coffret du rack, borne) avec de petits repères 01 à 04, ni numéro géant ni index latéral ; d13 = photo de parking plein écran, « Du tableau à la borne. » en bas à gauche, câble noir fin vers une borne détourée, aucun titre traversé.
   - d02 / d06 (S4 index d'abord) : d02 = aplat cuivre, phrase en haut à gauche sur toute la largeur, tas de seize tirages qui se chevauchent dans la moitié basse droite (ni phrase centrée ni orbite, différent de l'étalon breakthroughenergy) ; d06 = fond blanc, lignes de tarif filetées pleine largeur.
   - d13 / d11 / d05 (photo au premier plan) : d13 = parking clair plein écran ; d11 = deux moitiés de photos et bande titre lin en bas ; d05 = photo de nuit cadrée sur noir.
   - Motif « image ou objet dans un titre » relevé au tour 1 : retiré de d01 (phrase sans vignette), d08 (plus de phrase en escalier), d13 (plus de titre traversé) et d15 (plus d'image entre deux mots) ; seul d02 garde des titres de chapitre posés sur photo, hors premier écran. Vert profond : d15 seul (un vantail) ; d13 ne garde que l'accent vert de charge ; d08 a un module vert sapin parmi quatre couleurs.

Autres contraintes : canvas ou WebGL (M5) dans d05, d10 (2 ≤ 3) ; ni vidéo tournée ni modèle 3D sur mesure (détourages en couches PNG, SVG, canvas 2D) ; palettes contrôlées (chaque couleur a une encre à 4,5:1 ou plus dans sa palette ; aucun violet-bleu, aucun duo jaune-noir ni bleu-orange de chantier, le cuivre de d02 et le lin de d11 sont justifiés dans leurs cahiers).

## Couverture segments × directions

| segment | gamme fiche | d01 | d02 | d03 | d04 | d05 | d06 | d07 | d08 | d09 | d10 | d11 | d12 | d13 | d14 | d15 | total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| depannage | G3 | x | x |  |  |  | x | x |  |  |  |  |  |  | x |  | 5 |
| renovation-conformite | G2 | x | x | x | x |  | x |  |  | x |  |  | x |  | x |  | 8 |
| neuf-extension | G2 |  |  |  | x |  |  |  |  | x |  | x |  |  |  | x | 4 |
| energie | G2 |  |  | x |  |  |  |  |  |  | x |  |  | x |  |  | 3 |
| domotique-premium | G1 |  |  | x |  | x |  |  |  |  |  | x |  |  |  | x | 4 |
| securite-reseaux | G2 |  | x |  |  |  |  | x | x |  |  |  |  |  |  |  | 3 |
| tertiaire-pme | G2 |  | x |  |  | x |  |  | x |  |  |  |  | x |  |  | 4 |

## Couverture parcours × directions (P = principal, s = secondaire)

| parcours | essentiel | d01 | d02 | d03 | d04 | d05 | d06 | d07 | d08 | d09 | d10 | d11 | d12 | d13 | d14 | d15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| V1 | non |  |  | s | s |  |  |  |  | s | s |  | s |  |  |  |
| V2 | oui | s | P | P | P | s | P | s | P | P | P | s | P | P | P | s |
| V3 | oui | P | s |  |  |  | s | P |  |  |  |  |  |  | s |  |
| V4 | non |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| V5 | oui |  |  | s |  | P |  |  |  |  |  | P |  |  |  | P |
| V6 | non |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| V7 | non |  |  |  |  |  |  |  | s |  |  |  |  | s |  |  |

V4 (forfait commandable en ligne) et V6 (showroom) ne sont portés par aucune direction : le client n'a ni forfait commandable ni showroom (`showroom: null`) ; ils ne sont pas essentiels.

## Photos d'ouverture (2 directions au plus par photo)

- `bornes-easee-mur-parking.jpg` : d13
- `cour-chateau-annevoie.jpg` : d05
- `led-chapelle.jpg` : d15
- `luminaires-suspensions.jpg` : d11
- `panneaux-toit-plat.jpg` : d10
- `spots-bureau.jpg` : d08
- `strip-led-cuisine.jpg` : d01, d03
- `tableau-electrique.jpg` : d09, d14
- sans photo d'ouverture : d02, d04, d06, d07, d12 (schéma, tas de tirages, feuille de tarifs avec bloc dépannage, outil de date, typographie seule)

## Références par direction

Rôle `signature` : site à 7,5 ou plus qui donne une mécanique ; rôle `metier` : site sous le seuil retenu pour un apport de contenu ou de parcours. La première référence est l'étalon (meilleure note des trois). Chacun des 15 sites au seuil est l'étalon d'une direction et d'une seule.

### d01 · Différentiel relevé  (P4·T4·S1·M4·I1)
Étalon : basepowercompany (8.0), `data/portfolio-installation-electrique/captures/basepowercompany/desktop-frame-4.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : Une seule commande qui change l’état de toute la page sans rechargement, lisible au premier regard, et une phrase qui se révèle mot à mot au défilement, sans images dans la phrase ; même retenue que basepower : un fond, un titre, un objet, rien d’autre.
- basepowercompany · 8.0 · signature · `data/portfolio-installation-electrique/captures/basepowercompany/desktop-frame-4.png` : Bascule réseau allumé / coupé : un interrupteur unique change l’état de toute la scène et le texte qui l’accompagne (desktop-frame-4) ; puis la phrase révélée mot à mot (desktop-frame-1), reprise sans image insérée pour « Une panne, un tableau, une prise, un point lumineux ».
- ren-el · 7.6 · signature · `data/portfolio-installation-electrique/captures/ren-el/desktop-frame-2.png` : Grille de prix à cases : chaque case dit ce qui est compris et le prix de départ ; reprise pour les quatre forfaits réels (à partir de 55, 55, 75 et 150 € HTVA), la case dépannage en tête.
- gridserve · 7.15 · metier · `data/portfolio-installation-electrique/captures/gridserve/desktop-pleine-page.png` : Apport métier : le bloc « parlez à quelqu’un » qui ne propose qu’une action humaine (appeler) au lieu d’un formulaire ; repris comme bandeau téléphone sous la grille.

### d02 · Tas de chantiers  (P7·T3·S4·M3·I2)
Étalon : breakthroughenergy (7.9), `data/portfolio-installation-electrique/captures/breakthroughenergy/desktop-frame-1.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : Un aplat d’une seule couleur saturée et des photos de chantier nettes, sans grille visible ; ici la phrase en haut à gauche sur toute la largeur et le tas de tirages dans la moitié basse droite. Le rangement du tas dans la liste doit être aussi fluide que la sortie du nuage de breakthroughenergy.
- breakthroughenergy · 7.9 · signature · `data/portfolio-installation-electrique/captures/breakthroughenergy/desktop-frame-1.png` : Principe retenu : des photos de chantier nettes de tailles variées sur un aplat saturé, sans grille visible ; puis le titre de chapitre à cheval sur l’image (desktop-frame-4), repris pour chaque famille de situations. Ni la phrase centrée, ni l’orbite de vignettes autour d’elle.
- heimdallpower · 7.7 · signature · `data/portfolio-installation-electrique/captures/heimdallpower/desktop-frame-5.png` : Lignes filetées qui s’activent une à une : reprises pour la liste des quatorze situations, chaque ligne dépliable sur ce qui est compris.
- kensa · 7.05 · metier · `data/portfolio-installation-electrique/captures/kensa/desktop-frame-1.png` : Apport métier : le sélecteur d’audience en liste (« Homeowners, Social housing… ») qui oriente avant de montrer l’offre ; repris pour particulier / entreprise / copropriété.

### d03 · Journée allumée  (P4·T1·S6·M2·I2)
Étalon : ditiswatt (7.8), `data/portfolio-installation-electrique/captures/ditiswatt/desktop-frame-3.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : Un récit continu où la couleur de la page change avec l’heure et où chaque étape montre un seul sujet net, sans interface parasite ; un passage du jour à la nuit aussi progressif que chez ditiswatt, porté par le fond et la règle, photos réelles intactes.
- ditiswatt · 7.8 · signature · `data/portfolio-installation-electrique/captures/ditiswatt/desktop-frame-3.png` : Récit du matin à la nuit : section épinglée où la couleur de la page suit l’heure et la légende suit (desktop-frame-3) ; repris en frise horaire où la couleur porte sur le fond et la règle, les photos du client restant à leurs couleurs réelles ; packs à prix affiché (desktop-frame-5) repris pour les forfaits.
- acron · 7.53 · signature · `data/portfolio-installation-electrique/captures/acron/desktop-frame-4.png` : Index latéral de progression : une pastille verticale dont le numéro actif change au défilement ; reprise pour l’heure courante (7h, 8h, 12h, 18h, 21h…) collée à droite.
- halcyon · 7.4 · metier · `data/portfolio-installation-electrique/captures/halcyon/desktop-frame-2.png` : Apport métier : la liste technique d’éclairage (référence, teinte, angle, puissance) en mono ; reprise pour la fiche de chaque pièce, valeurs marquées illustratives tant que le client ne les fournit pas.

### d04 · Schéma unifilaire  (P2·T6·S7·M1·I4)
Étalon : heimdallpower (7.7), `data/portfolio-installation-electrique/captures/heimdallpower/desktop-frame-2.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : Un dessin technique au trait fin, propre comme celui de heimdallpower, qui occupe la page sans décor et reste lisible à 1440 et à 390 ; une seule couleur d’accent.
- heimdallpower · 7.7 · signature · `data/portfolio-installation-electrique/captures/heimdallpower/desktop-frame-2.png` : Dessin technique au trait (pylône filaire) à côté d’une liste à puces carrées ; puis la citation posée sur des portées comme sur des câbles (desktop-frame-6) ; repris pour le schéma unifilaire et pour l’avis client posé sur un circuit.
- acron · 7.53 · signature · `data/portfolio-installation-electrique/captures/acron/desktop-frame-2.png` : Liste de postes en accordéon, chaque ligne numérotée dans un cercle pointillé : reprise pour les circuits repérés (C1, C2…) comme sur un vrai schéma.
- elephantenergy · 6.98 · metier · `data/portfolio-installation-electrique/captures/elephantenergy/desktop-frame-2.png` : Apport métier : la coupe de maison annotée qui explique ce qui est posé où ; reprise comme légende des circuits.

### d05 · Ligne de lumière  (P3·T2·S1·M5·I2)
Étalon : ifilighting (7.63), `data/portfolio-installation-electrique/captures/ifilighting/desktop-haut.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : La finesse de la ligne d’ifilighting : un trait de lumière unique, maîtrisé, qui guide l’œil d’un chapitre à l’autre. Ici posé sur une vraie photo de nuit du client et relié à ses points de lumière ; composition propre (photo cadrée, titre en bas à gauche).
- ifilighting · 7.63 · signature · `data/portfolio-installation-electrique/captures/ifilighting/desktop-haut.png` : Principe retenu : une seule ligne de lumière fine et maîtrisée comme fil conducteur entre les chapitres, sans halo ni étincelle. Ni le fond noir plein écran, ni le titre centré, ni le trait qui traverse le titre.
- lupinelights · 7.6 · signature · `data/portfolio-installation-electrique/captures/lupinelights/desktop-frame-5.png` : Triptyque d’usages de nuit : trois hautes photos par besoin ; repris pour intérieur, commerce, patrimoine ; et le mot géant sombre en pied.
- occhio · 7.28 · metier · `data/portfolio-installation-electrique/captures/occhio/desktop-frame-4.png` : Apport métier : projet vedette au nom du lieu puis rangée de projets ; repris pour Annevoie puis les autres réalisations.

### d06 · Tarif affiché  (P5·T4·S4·M0·I9)
Étalon : ren-el (7.6), `data/portfolio-installation-electrique/captures/ren-el/desktop-haut.png`, famille 2 `P1·T4·S2·M1·I2`. À égaler : La lisibilité d’artisan de ren-el : au premier écran on sait combien coûte chaque intervention et ce qu’elle comprend, sans fioriture. Composition propre : une feuille de tarifs horizontale et une colonne photo, pas d’escalier.
- ren-el · 7.6 · signature · `data/portfolio-installation-electrique/captures/ren-el/desktop-haut.png` : Principe retenu : la lisibilité d’artisan qui dit combien dès le premier écran et la grille de prix nette à quatre forfaits (desktop-frame-2). Ni l’escalier de photos à droite du titre, ni la table des quartiers à case sombre.
- heatgeek · 7.5 · signature · `data/portfolio-installation-electrique/captures/heatgeek/desktop-haut.png` : Champ unique répété après chaque bloc de preuve ; repris pour « Votre commune » qui dit si Dyvelec y intervient et renvoie au devis.
- heatable · 7.05 · metier · `data/portfolio-installation-electrique/captures/heatable/desktop-haut.png` : Apport métier : le hero en tuiles à prix affiché, chaque tuile = un besoin + « à partir de » ; repris pour les forfaits.

### d07 · Quel symptôme ?  (P3·T5·S12·M1·I7)
Étalon : lupinelights (7.6), `data/portfolio-installation-electrique/captures/lupinelights/desktop-haut.png`, famille 3 `P3·T4·S2·M1·I1`. À égaler : Un premier écran nocturne où un titre condensé bicolore et une seule action d’orientation suffisent, aussi tranché que lupinelights ; aucune photo de banque ni éclair.
- lupinelights · 7.6 · signature · `data/portfolio-installation-electrique/captures/lupinelights/desktop-haut.png` : Titre bicolore en capitales condensées avec sous-titre en italique sur la nuit ; orientation par sélecteur dès le hero (mobile-haut) ; repris pour « Qu’est-ce qui ne marche plus ? / On regarde ça avec vous. »
- kitchenenergysolutions · 7.55 · signature · `data/portfolio-installation-electrique/captures/kitchenenergysolutions/desktop-haut.png` : Onglet vertical collé au bord droit sur toutes les vues ; repris en onglet « Appeler » permanent.
- elokilenergie · 6.8 · metier · `data/portfolio-installation-electrique/captures/elokilenergie/desktop-pleine-page.png` : Apport métier : tuiles de symptômes et barre mobile à deux sorties (appeler, devis) ; repris pour le sélecteur et la barre basse.

### d08 · Rack de besoins  (P6·T4·S2·M2·I9)
Étalon : kitchenenergysolutions (7.55), `data/portfolio-installation-electrique/captures/kitchenenergysolutions/desktop-pleine-page.png`, famille 4 `P1·T4·S2·M1·I9`. À égaler : La précision de kitchenenergysolutions dans l’usage des aplats pleins : quatre besoins, quatre couleurs, un rythme net sans icône. Ici rangés dans un rack dessiné ; composition propre.
- kitchenenergysolutions · 7.55 · signature · `data/portfolio-installation-electrique/captures/kitchenenergysolutions/desktop-pleine-page.png` : Principe retenu : des panneaux de couleurs pleines différentes, un par besoin, qui donnent le rythme sans icône (desktop-frame-6). Ni la phrase en escalier, ni les vignettes dans la ligne, ni l’onglet de devis vertical.
- havenconstructions · 7.5 · signature · `data/portfolio-installation-electrique/captures/havenconstructions/desktop-frame-5.png` : Liste filetée à gauche, grande photo légendée et numérotée à droite (2/5) ; reprise pour les types de locaux (bureaux, commerces, cabinets, parties communes).
- sireos · 6.81 · metier · `data/portfolio-installation-electrique/captures/sireos/desktop-frame-2.png` : Apport métier : expertises tertiaires en liste dépliable ; reprise pour la maintenance (visites préventives, tests des disjoncteurs et de l’éclairage de sécurité).

### d09 · Rénovation par lots  (P8·T3·S1·M2·I3)
Étalon : acron (7.53), `data/portfolio-installation-electrique/captures/acron/desktop-frame-1.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : La netteté des objets d’acron et la sobriété de ses chapitres : quatre objets réels posés sur une même ligne, nets, deux lignes de texte par lot ; la montée du lot actif doit être aussi fluide que les changements de chapitre d’acron.
- acron · 7.53 · signature · `data/portfolio-installation-electrique/captures/acron/desktop-frame-1.png` : Principe retenu : un chapitre par lot porté par un objet technique net et deux lignes de texte, et la liste de postes en accordéon (desktop-frame-2). Ni le numéro géant derrière l’objet, ni l’index latéral, ni la composition du chapitre.
- climanovaquebec · 7.53 · signature · `data/portfolio-installation-electrique/captures/climanovaquebec/wheel-6.png` : Étapes numérotées, un objet par étape ; principe repris : un lot = un objet réel, repéré par son numéro en petit.
- renoenergie · 6.93 · metier · `data/portfolio-installation-electrique/captures/renoenergie/desktop-frame-2.png` : Apport métier : garanties numérotées et promesse d’un seul interlocuteur ; reprise pour « un seul électricien du tableau aux finitions ».

### d10 · Trajet du kilowatt  (P1·T4·S9·M5·I4)
Étalon : climanovaquebec (7.53), `data/portfolio-installation-electrique/captures/climanovaquebec/wheel-2.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : Une maison sur socle au trait propre où un flux lumineux relie les appareils et change d’état, sans maison 3D bleue ni rendu de catalogue ; aussi épurée que climanovaquebec.
- climanovaquebec · 7.53 · signature · `data/portfolio-installation-electrique/captures/climanovaquebec/wheel-2.png` : Schéma de flux lumineux : panneau, onduleur et batteries reliés par un trait animé, légende courte ; maison sur socle racontée jour, nuit et panne (wheel-1).
- span · 7.5 · signature · `data/portfolio-installation-electrique/captures/span/desktop-frame-2.png` : Accordéon lié à l’écran : la ligne ouverte change la vue à côté ; repris pour les appareils (panneaux, batterie, borne, tableau) liés au dessin.
- zonneplan · 7.38 · metier · `data/portfolio-installation-electrique/captures/zonneplan/desktop-frame-3.png` : Apport métier : maison annotée (panneaux, batterie, borne, réseau) reliée par des pointillés avec sélecteur de journée ; repris pour les étiquettes.

### d11 · Caché, montré  (P2·T1·S5·M4·I2)
Étalon : fontini (7.5), `data/portfolio-installation-electrique/captures/fontini/desktop-haut.png`, famille 5 `P2·T4·S2·M1·I2`. À égaler : Deux moitiés d’écran de matières opposées, nettes, avec l’élégance calme de fontini, sans effet gratuit ; titre posé en bas de l’écran, jamais à cheval sur la frontière.
- fontini · 7.5 · signature · `data/portfolio-installation-electrique/captures/fontini/desktop-haut.png` : Diptyque outils et objets : deux demi-écrans de matières différentes (desktop-haut), principe repris sans le titre à cheval au centre ; puis carrousel d’interrupteurs posés sur leurs papiers peints (desktop-frame-1), repris pour les finitions.
- dinesen · 7.3 · metier · `data/portfolio-installation-electrique/captures/dinesen/desktop-frame-2.png` : Apport métier : triptyque de catégories en lumière rasante, mot serif au centre ; repris pour Éclairage, Domotique, Finitions.
- modelec · 6.95 · metier · `data/portfolio-installation-electrique/captures/modelec/desktop-frame-1.png` : Apport métier : appareillage présenté en vitrine comme un bijou ; repris pour les finitions d’interrupteurs, sans carrousel de logos.

### d12 · Dix-huit mois  (P1·T3·S12·M0·I7)
Étalon : heatgeek (7.5), `data/portfolio-installation-electrique/captures/heatgeek/desktop-haut.png`, famille 7 `P1·T4·S12·M1·I9`. À égaler : La franchise de heatgeek : un premier écran où un seul champ et une accroche nette suffisent. Composition propre : rangée de 18 cases pleine largeur en haut, titre à gauche, champ à droite, sans écusson.
- heatgeek · 7.5 · signature · `data/portfolio-installation-electrique/captures/heatgeek/desktop-haut.png` : Champ unique sous le titre, répété après chaque bloc de preuve (desktop-haut) ; repris pour la date de l’acte. L’écusson cousu dans l’accroche n’est pas repris : la rangée de 18 cases fait le signe d’ouverture.
- quatt · 7.3 · metier · `data/portfolio-installation-electrique/captures/quatt/mobile-haut.png` : Apport métier : bandeau et carte d’échéance (« encore 9 jours ») ; repris pour le compte des mois restants.
- ivy-energy · 7.0 · metier · `data/portfolio-installation-electrique/captures/ivy-energy/desktop-haut.png` : Apport métier : estimateur instantané dans le hero, résultat chiffré qui se met à jour ; repris pour le résultat du compte.

### d13 · Câble à la borne  (P2·T5·S10·M2·I3)
Étalon : caeli-energie (7.5), `data/portfolio-installation-electrique/captures/caeli-energie/wheel-3.png`, famille 1 `P4·T4·S1·M2·I5`. À égaler : La fluidité épinglée de caeli-energie : un élément net qui accompagne le défilement d’une scène réelle à l’autre. Ici le câble qui traverse la page jusqu’à la borne du client sur une photo plein écran, sans titre géant traversé.
- caeli-energie · 7.5 · signature · `data/portfolio-installation-electrique/captures/caeli-energie/wheel-3.png` : Principe retenu : un objet détouré net accompagné au défilement d’une scène réelle à l’autre et la fluidité de la timeline épinglée (wheel-3). Ni le titre géant en capitales traversé, ni le cadrage entre deux mots, ni l’aplat sombre.
- span · 7.5 · signature · `data/portfolio-installation-electrique/captures/span/desktop-frame-2.png` : Accordéon lié à l’écran d’application : la fonction ouverte change l’écran à côté ; repris pour l’explication de la borne et de son application (étape 3 du client).
- easee · 6.83 · metier · `data/portfolio-installation-electrique/captures/easee/desktop-frame-1.png` : Apport métier : solutions par lieu (domicile, immeubles d’appartements, bâtiments commerciaux) ; repris pour particulier, copropriété, entreprise.

### d14 · Tableau ouvert  (P3·T6·S2·M4·I2)
Étalon : span (7.5), `data/portfolio-installation-electrique/captures/span/desktop-frame-3.png`, famille 6 `P4·T4·S2·M1·I1`. À égaler : Le tableau traité comme un objet de design sur fond sombre, photographié net et détaillé, avec un accordéon qui pilote la vue aussi proprement que span.
- span · 7.5 · signature · `data/portfolio-installation-electrique/captures/span/desktop-frame-3.png` : Accordéon lié à l’écran (desktop-frame-2), repris pour lier chaque organe à un zoom de la photo ; et le tableau traité comme un objet net sur fond sombre (desktop-frame-3). Le comparatif ancien / nouveau n’est pas repris.
- arcelectricalgroup · 7.18 · metier · `data/portfolio-installation-electrique/captures/arcelectricalgroup/desktop-frame-1.png` : Apport métier : accordéon des licences et garanties sur fond charbon ; repris pour les obligations (différentiel 30 mA, schéma) sans recopier le RGIE.
- sunsave · 7.03 · metier · `data/portfolio-installation-electrique/captures/sunsave/desktop-frame-1.png` : Apport métier : une explication technique en phrases simples à côté d’un seul visuel, sans chiffre inventé (desktop-frame-1) ; repris pour la mise en page de « Remplacer son tableau ». Son interrupteur avant / après n’est pas repris : aucune photo d’ancien tableau chez le client.

### d15 · Vantaux ouverts  (P5·T3·S2·M1·I2)
Étalon : havenconstructions (7.5), `data/portfolio-installation-electrique/captures/havenconstructions/desktop-frame-1.png`, famille 2 `P1·T4·S2·M1·I2`. À égaler : La retenue de havenconstructions : un premier écran où une seule photo du client, cadrée juste, tient toute l’attention avec une typographie d’entreprise solide et rien d’autre. Composition propre : deux vantaux et un cadre portrait.
- havenconstructions · 7.5 · signature · `data/portfolio-installation-electrique/captures/havenconstructions/desktop-frame-1.png` : Principe retenu : la retenue d’une ouverture où une seule image réelle tient tout l’écran sans autre élément (desktop-frame-1), et les témoignages rangés par projet. Ni le mot-symbole plein cadre, ni l’image entre deux mots, ni l’aplat du pied.
- fontini · 7.5 · signature · `data/portfolio-installation-electrique/captures/fontini/desktop-frame-4.png` : Projets en constellation : vignettes carrées et une ronde dispersées, lieu en légende sous l’image ; repris pour les réalisations (sans mot qui chevauche l’image).
- webbyates · 6.9 · metier · `data/portfolio-installation-electrique/captures/webbyates/desktop-frame-1.png` : Apport métier : projets en quinconce avec catégorie en surtitre ; repris pour neuf, extension, rénovation lourde.

## Familles utilisées et écartées

- Famille 1 `P4·T4·S1·M2·I5` (9 sites, meilleure 8.0, 8 au seuil) : étalon de d01, d02, d03, d04, d05, d09, d10, d13.
- Famille 2 `P1·T4·S2·M1·I2` (11 sites, meilleure 7.6, 2 au seuil) : étalon de d06, d15.
- Famille 3 `P3·T4·S2·M1·I1` (19 sites, meilleure 7.6, 1 au seuil) : étalon de d07.
- Famille 4 `P1·T4·S2·M1·I9` (7 sites, meilleure 7.55, 1 au seuil) : étalon de d08.
- Famille 5 `P2·T4·S2·M1·I2` (12 sites, meilleure 7.5, 1 au seuil) : étalon de d11.
- Famille 6 `P4·T4·S2·M1·I1` (7 sites, meilleure 7.5, 1 au seuil) : étalon de d14.
- Famille 7 `P1·T4·S12·M1·I9` (10 sites, meilleure 7.5, 1 au seuil) : étalon de d12.
- Famille 8 `P1·T4·S2·M1·I1` (12 sites, meilleure 7.43) : écartée comme source d'étalon, aucun site au seuil ; son principe (dossier quadrillé, solutions collantes) recoupe d04 et d09.
- Famille 9 `P3·T4·S10·M1·I6` (4 sites, meilleure 7.28) : écartée comme source d'étalon, aucun site au seuil ; occhio sert d'apport métier à d05 ; le plein écran photo (S10) est repris par d13 et d15 sans vidéo.
- Famille 10 `P6·T4·S2·M1·I2` (6 sites, meilleure 7.2) : écartée comme source d'étalon, aucun site au seuil ; aplats francs : repris par d08 (P6) à partir d'un étalon de la famille 4.
- Famille 11 `P1·T4·S2·M1·I6` (7 sites, meilleure 7.03) : écartée comme source d'étalon, aucun site au seuil ; sunsave, renoenergie, easee servent d'apports métier à d14, d09, d13.
- Famille 12 `P1·T3·S4·M4·I1` (4 sites, meilleure 6.95) : écartée comme source d'étalon, aucun site au seuil ; l'index d'abord (S4) est porté par d02 et d06 à partir d'étalons d'autres familles.
- Famille 13 `P1·T4·S8·M1·I1` (4 sites, meilleure 6.3) : écartée comme source d'étalon, aucun site au seuil ; mosaïque bord à bord : niveau trop faible (6,3) ; la constellation de d15 vient de fontini.
- Famille 14 `P1·T4·S5·M0·I7` (1 sites, meilleure 4.8) : écartée comme source d'étalon, aucun site au seuil ; singleton à 4,8 ; l'écran partagé (S5) est repris par d11 depuis le diptyque de fontini.

## Méthode et limites

- Méthode : classement des 113 sites accessibles par note ; planches-contact (haut, frame-1, frame-2) des 40 premiers regardées avant les notes ; une idée par site au seuil, adossée au contenu réel de Dyvelec (forfaits 55, 55, 75 et 150 € HTVA, 14 services rangés par situation, 3 étapes de conformité et délai de 18 mois, méthode borne en 3 étapes, autoconstruction en 5 étapes, 13 communes, 16 photos de chantier) ; valeurs acceptables de P, T, S, M par idée puis solveur à retour arrière (règle 1, S ≥ 8, clairs et sombres ≥ 4, M5 ≤ 3) ; cahiers écrits en données compactes et développés par un générateur qui contrôle références, seuil, étalons, captures, contrastes, photos, pages et règles.
- Limite 1 : 8 des 15 sites au seuil viennent de la famille 1 (one-page immersif) ; la règle 1 oblige à déplacer la plupart des codes hors de la famille de l'étalon (d01 garde S1 mais passe en M4, d02 passe en S4, d03 en S6, d04 en S7, d10 en S9, d13 en S10). L'étalon donne la mécanique, pas le code complet.
- Limite 2 : 15 sites seulement au seuil pour 45 références : les signatures secondaires réutilisent des sites au seuil (span ×3, acron ×3, heimdallpower, fontini, ren-el, lupinelights, havenconstructions, heatgeek, kitchenenergysolutions, climanovaquebec ×2) et 18 références sont des apports métier sous le seuil (15 étalons + 12 signatures secondaires + 18 apports = 45).
- Limite 3 : données client minces (aucune équipe, aucune certification, aucune paire avant / après, une seule commune de réalisation, consignes et plages d'urgence nulles) : chaque cahier liste ses données d'exemple à marquer « illustratif » ; aucune direction ne repose sur un chiffre absent du dossier.
- Limite 4 : les objets détourés (d09 : tableau, applique, borne, le rack restant en recadrage rectangulaire ; d13 : borne, corps et façade) et le zoom sur le tableau (d14) partent de photos smartphone du client ; leur qualité borne le rendu, à vérifier dès la phase 1 du gabarit. Trois photos du client sont des chantiers en cours (eclairage-cuisine, eclairage-miroir, luminaires-suspensions) : aucune n'ouvre plus une direction, sauf les suspensions de d11 recadrées sur leurs deux tiers hauts.
- Révision 2 (après `CRITIQUE-DIRECTIONS.md`, tour 2) : 12 cahiers repris (d01 à d04, d06 à d10, d12 à d14), ids, codes P, T, S, M et verbes inchangés. d02 renommée « Tas de chantiers » : phrase en haut à gauche, seize tirages en tas dans la moitié basse droite rangés par Flip, miroir sans la personne et WC réduit au ruban (plus de phrase centrée ni d'orbite) ; d09 quatre objets alignés sur un établi avec repères 01 à 04, lot actif soulevé et agrandi, rack en recadrage rectangulaire, page Contact et téléphone dans l'en-tête (plus de numéro géant ni d'index latéral) ; d07 titre « Qu'est-ce qui ne marche plus ? » et page Réalisations ; d06 ligne dépannage sans photo (bloc numéro et horaires), photos légendées par leur sujet réel, plus de photo d'ouverture ; d13 légende « Schéma illustratif, photos de chantiers différents » et titre « Du tableau à la borne. » ; d08 vidéosurveillance en dessin au trait, accueil « le rack » ; d14 zoom sur le différentiel Q1 et page Réalisations ; d10 garanties, zone, résumé RGIE, FAQ complète, Contact et téléphone ; d04 FAQ, certifications et zone ; d03 codes.I = I2, photos sans voile ; d01 étalon sans images dans la phrase ; d12 page Réalisations. Les nouvelles pages Réalisations sont filtrables par type (rénovation, domotique, borne, photovoltaïque, tertiaire).
- Révision 1 (après `CRITIQUE-DIRECTIONS.md`, tour 1) : 13 cahiers repris, ids, codes et verbes inchangés. d06 feuille de tarifs horizontale (« à partir de » et « HTVA » sur chaque ligne), communes en texte ; d15 « Vantaux ouverts » (deux vantaux qui découvrent la chapelle en portrait, sans recadrage) ; d05 photo cadrée, titre en bas à gauche, ligne qui relie les appliques réelles ; d13 « Câble à la borne » (parking plein écran, câble SVG du tableau à la borne, vert profond retiré) ; d08 « Rack de besoins » (quatre modules insérés dans un rack dessiné, bouton devis dans l'en-tête) ; d01 consigne « coupez et appelez » après la bascule, ruban LED et non cuisine, levier de 30vh ; d09 quatre lots à objet réel, avis seul sans photo, conformité en clôture ; d14 accordéon limité au visible (K1, K2, F1 à F15, borniers, place libre), avant / après supprimé ; d11 légende « deux chantiers différents », titre en bas, suspensions recadrées ; d12 « après un achat », état initial à 18 cases pleines, date dépassée ou future gérée, écusson retiré ; d03 photos aux couleurs réelles, six lieux finis, ouverture sur le ruban de cuisine ; d07 typographie seule au premier écran, horaires réels à côté d'« Appeler » ; d02 « Devis » dans l'en-tête et sous la phrase. Communs : FAQ, certifications « à confirmer » et garantie câblage structuré, zone d'intervention et résumé RGIE placés dans chaque cahier repris.
