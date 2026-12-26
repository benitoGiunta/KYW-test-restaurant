# Révision 2 — entreprise-generale-v3-d04 (verdict A_REVISER, note stricte 6.65)

## Arbitrages
- **Consignes 1 et 5 contre F2 n° 13 de p1** (en-tête identique partout) : le cahier l'emporte sur l'accueil seulement. `Base` reçoit `sansNom` (`html[data-sans-nom]`) : sur l'accueil l'en-tête n'a plus le nom, il garde navigation, téléphone et « Demander un devis » ; les autres pages gardent l'en-tête complet (logo mesuré `display: none` sur l'accueil seul).
- **Signature (F2 n° 3, étalon « en dessous ») contre F1 n° 10 de p1** (texte posé sur la photo) : l'enseigne revient SUR la façade, mais comme une vraie plaque bois opaque accrochée en haut à gauche de la photo (ombre portée, filets crème), pas comme un texte sur voile : l'arche reste dégagée à droite. Même système (Archivo 800/125, bois, crème), même idée, composition retravaillée.
- **F1 n° 2 et n° 10 (bande des métiers au premier écran) contre la consigne « nom + résumé sur la même ligne »** : on ne change pas la bande (titres de service en lettres d'enseigne, cliquables, résumé sur la même rangée) ; c'est le héros qui raccourcit (`clamp(20rem, 100svh − en-tête − 13rem, 38rem)`) et la phrase de services en texte courant (redite) disparaît.
- **F2 n° 18 (envoi réel du formulaire)** : non appliqué. Le formulaire est celui du socle (`Formulaire.astro`, garanties) et la maquette statique n'a ni adresse de réception validée ni service d'envoi au dossier ; brancher un envoi demanderait un point d'accès inventé. Gardé : ouverture de la messagerie avec la demande pré-remplie.
- **F2 n° 13 (photos sombres en grand)** : aucune photo n'est agrandie au-delà de `largeur_max` ; on ne retouche pas les fichiers, on retire de la galerie les vues floues quand il reste deux vues nettes, puis les vues de 200 px s'il en reste deux (`ECLAT` garde l'éclaircissement d'affichage).

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Nom dans l'en-tête de l'accueil | **fait** | `.entete__logo` mesuré `display: none` à 1440, 1366, 1280, 390 sur l'accueil ; présent sur les autres pages (capture maison-1440). |
| 2 | F1 | Bande bois sous le pli | **fait** | Haut de `.metiers` : 693 / 561 / 513 / 623 px pour 900 / 768 / 720 / 844 ; bas des deux premiers titres de service 799-857 (1440×900), 665-723 (1366×768), 615-671 (1280×720) ; 736 (390). |
| 3 | F2 | Signature partielle | **fait** | Plaque bois posée sur la façade (x 160-770, y 132-315 à 1440×900 ; arche à droite entière), métiers visibles dessous au repos ; à 390 la plaque reste au-dessus de la photo (lisibilité). |
| 4 | F2 | garage-piscine-04 au-delà de 600 px | **fait** | Règle générée par photo de séquence sous 720 px de plafond (`max-width: <plafond>px`) : 600 px à 1440, 768 et en mouvement réduit (mesuré). |
| 5 | F3 | Mouvement réduit : photos de séquence à 1179 px | **fait** | `.sequence__photo-flux` ≤ 720 px au bureau (= sizes 50vw). |
| 6 | F3 | Galerie du bâtiment hors ordre | **fait** | Galerie unique dans l'ordre du récit : avant travaux, isolation, parement (3 × 383 px à 1440). |
| 7 | F3 | Minuscule, ton administratif | **fait** | Voir n° 11 et n° 16. |
| 8 | F3 | page-pauvre | **WARN** | Voir contrôle. |
| 9 | F1 | Héros de la fiche maison coupe la baie | **fait** | Couverture = neuf-01 (photo d'accueil, autorisée par la correction), `object-position` 50 % 24 % (68 % 30 % sous 600 px) : arche entière au-dessus du titre (capture maison-1440). |
| 10 | F1 | Bandeau géant redondant, services en texte courant | **fait** | Mot d'enseigne 135 → 90 px (1440), 77 px (1366) ; phrase de services et bouton « Nos services » retirés ; les titres de service cliquables (40 px) entrent au premier écran (n° 2). h1 90 px > plus grand texte non-h1 40 px. |
| 11 | F1 | « deux ouvriers… » | **fait** | « Deux ouvriers qualifiés et un apprenti, autour d'Eric Depasse. » (capture accueil-entreprise). |
| 12 | F2 | Galeries à formats inégaux | **fait** | Une seule grille 4:3, toutes les cases à la même largeur (`--case` = plus petite largeur sans agrandissement, `largeurCase()` lit le ratio d'actifs.json), centrée : combles 2 × 269, bâtiment 3 × 383, salle de bain 2 × 587 (1440). Plus de rangée de vignettes à part. |
| 13 | F2 | Photos sombres ou molles en grand | **fait** | Vues floues retirées quand deux nettes restent (salle de bain : sanitaire-06) ; vues de 200 px retirées (combles : renovation-05, -02) ; la vue « isolation » passe de 900 à 383 px. |
| 14 | F2 | Bandeau brun à moitié vide | **fait** | `Enseigne.astro` : titre à gauche, chapeau et actions à droite (flex, `align-items: end`), padding resserré : réalisations 288 px, contact 215 px, extensions 298 px. |
| 15 | F2 | Même photo deux fois sur les services | **fait** | Photo de « Pour quels projets » prise parmi les vues nettes du service absentes des vignettes plus bas : 0 doublon sur les 6 services (mesuré). |
| 16 | F2 | Mentions BCE administratives | **fait** | Accueil : « Depuis 2010 — Inscrite à la TVA depuis août 2010, employeur depuis 2011. » (numéro en pied, `TVA …`) ; services : « Accès à la profession reconnu : gros œuvre. » |
| 17 | F2 | Conseils génériques avant l'appel | **fait** | Bloc `appel__conseil` retiré des 10 fiches (mesuré absent). |
| 18 | F2 | Envoi réel du formulaire | **non fait** | Arbitrage (socle, aucun point d'envoi au dossier). |
| 19 | F2 | Réalisations en petites vignettes, entreprise sans image | **fait** | Accueil : réalisations en 2 × 2 (587 px de large à 1440) ; « L'entreprise » : photo de l'équipe aux fondations (garage-piscine-04, 484 px ≤ 600). |
| 20 | F2 | Filtre toiture absent, pastille seule | **fait** | Filtres = services présents dans le service ou les travaux de chaque réalisation (`data-services`) : « Toiture, isolation et façade » montre 2 chantiers ; grille 4 + 3 à partir de 1024 (tops 451 ×4, 503 ×3). |
| 21 | F3 | Première étape du déroulé surlignée | **fait** | Même filet pour toutes les étapes (`base.css`). |
| 22 | F3 | Deux cartes dans trois colonnes | **fait** | `.liees--deux` : `--rangee-n: 2` (mesuré sur 4 services). |
| 23 | F3 | « / » en début de ligne du fil | **fait** | Séparateur en `::after` de l'élément précédent (reste en fin de ligne). |
| 24 | F3 | 404 obscure ; « Extension » | **fait en partie** | 404 → « Page introuvable ». « Extension » vient du `type` des données affiché par `RangeeRealisations` (socle) et sert à l'appariement des services : non changé. |
| 25 | F1 | R12 services au premier écran | **fait** | Voir n° 2 et n° 10. |
| 26 | F1 | R8 site cru | **fait** | Plaque bois en relief sur la façade, photo d'équipe dans « L'entreprise », galeries régulières, bandeaux remplis. |
| 27 | F2 | R2 trop de texte/titres | **fait** | Premier écran : 1 image, 1 h1, nom une fois, plus de phrase-redite ni de bouton secondaire ; conseils retirés des fiches. |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 22 WARN = page-pauvre 15 (les fiches perdent le conseil générique et, pour les combles et la salle de bain, les vues floues : 151-206 mots mesurés à 1440, au-dessus du seuil FAIL de 100 ; aucune matière réelle de plus au dossier, on ne remet pas les blocs retirés), cliche-metier 6 (« devis gratuit », fait de `methode`), phrases-copiees-accueil 1 (/contact/, texte du `Formulaire.astro` du socle). 0 débordement horizontal mesuré (1440, 1366, 1280, 768, 390). `apercu.png` recopié (nouveau haut d'accueil).
