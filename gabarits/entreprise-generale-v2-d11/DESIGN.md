# d11 « Fiche à filets » — système et plan (phase 1)

## Concept card
- Idée : avant de confier sa maison, on vérifie (numéro d'entreprise, capacités enregistrées, qui sera sur le chantier). Le site range ces faits comme une fiche technique, chacun avec sa source.
- Métaphore : le bordereau de chantier rempli à la machine et tamponné au bureau.
- Verbe de mouvement : tamponner. Émotion : la tranquillité de pouvoir tout vérifier.
- Moment : le bordereau (rubriques 01 à 06, coches, tampons violets légèrement de travers).

## Système
- Palette : papier `#F1E9C6`, encre carbone `#1F2633`, tampon violet `#5A3E9E`, filet `#C9BE94`, secondaire `#5D5847`.
- Typo : Courier Prime 400/700 (Google Fonts) pour titres, rubriques, valeurs ; Public Sans 400-600 (fichier variable unique) pour le texte courant. Libellés en capitales +0.04em, 14 px minimum.
- Grille : feuille de 12 colonnes = libellé 3, valeurs 7, marge 2 (tampons, photo agrafée). Sous 900 px : une colonne.
- Rythme : filet simple entre lignes, filet double entre sections. Rayon 0, aucune ombre.
- Matière : trame de papier à 2 %, deux trous de classeur dans la marge gauche (dès 1280 px).
- Mouvement (M1) : coche et tampon (TVA, ONSS) posés à l'entrée dans l'écran (échelle 1,15 vers 1, 220 ms, une fois) ; tampon BCE posé dès le chargement ; reduced motion : tout est posé.

## Wireframes

Accueil (1440)
```
[Entreprise Depasse · lun-ven]   Réalisations Services Entreprise Zone  [0479..] [Décrire mon projet]
o  ENTREPRISE DEPASSE · MALONNE ................................................. BORDEREAU
   Entreprise générale à Malonne, Eric Depasse sur                   |  [photo agrafée 280]
   le chantier chaque jour                                           |  légende · en cours
   sous-titre   [Décrire mon projet]                                 |  [TAMPON BCE]
   ═══
   01 SERVICES   | [x] Construction neuve et gros œuvre … [x] Aménagements extérieurs | 
   02 SUR CHANTIER | [x] Eric Depasse … Deux ouvriers … Un apprenti                   | 
   03 HORAIRES  | …     04 NUMÉRO D'ENTREPRISE | …  [TAMPON TVA]
   05 DÉBUT D'ACTIVITÉ | …  [TAMPON ONSS]      06 ZONE | …
   ═══ CAPACITÉS ENREGISTRÉES À LA BCE : 10 lignes numérotées, aucun lien de devis
   ═══ RÉALISATIONS : n° | titre | type | nb photos | vignette agrafée
   ═══ DEVIS ET TÉLÉPHONE
   [pied entreprise] [pied KYW]
```
390 : en-tête, titre (4 à 5 lignes), bouton visible sans défiler, rubriques en une colonne, tampons dans la case, photo agrafée sous la rubrique 02.

Index réalisations : titre + bordereau des 9 lignes (n°, titre, type, photos) cochées, vignette en marge.
Fiche réalisation : feuille (type en mention violette, nombre de photos, service lié, statut des photos) puis photos agrafées en colonne, légendées, puis clôture.
Service : bordereau du service, inclus en lignes cochées, capacité enregistrée en note de bas de feuille, photo agrafée, réalisations liées, clôture.
Devis : le formulaire est le bordereau (libellé 3, case 7), photos/plans en case large, coche au succès, téléphone et horaires en marge.
Entreprise : fiche d'identité complète, tampons tous posés, source sous chaque case, équipe, engagements.
Zone : 4 lignes de communes cochées, adresse, horaires, aucun tampon.
404 : une case barrée « 404 · page introuvable », liens dans les cases voisines.

## Test de généricité
Chaque case et chaque tampon portent un fait réel de l'entreprise (numéros KBO, équipe, horaires) : une autre entreprise aurait d'autres numéros.

## Consignes de construction : comment elles sont tenues
1. « 25 ans » : case « Expérience du fondateur » sur la ligne d'Eric Depasse, lue dans `experience_annees` ; l'entreprise n'a que « début d'activité 2010 ».
2. Aucun « Devis gratuit » sur un bouton : la gratuité vient de `methode[Devis].texte`, une fois, en clôture de page.
3. Aucune promesse de délai, visite, garantie ou aide : aucun texte de ce type.
4. Réalisations sans commune, année, surface, durée ni budget : seuls titre, type, texte, photos.
5. Photos légendées par leur sujet (`actifs.json`), « en cours » quand `phase = en_cours` ; chaque réalisation porte son titre.
6. Statut lu dans `actifs.json`, jamais dans `avant`.
7. Aucune page gonflée pour atteindre les longueurs cibles.
8. Intérieurs : la figure est plafonnée à `largeur_max` (et 280 px).
9. Personnes en lignes de texte (`Personne.astro`).
10. Aucun compteur, note, étoile ni icône métier.
11. Sur l'accueil, annexe-05 et neuf-01 seulement en vignettes de 120 px.
12. Valeurs lues au build (`src/data/bordereau.ts`) : capacités = découpage de `garanties[1].detail` par « ; ».
13. Aucune valeur animée.
14. Section « Capacités enregistrées à la BCE » après les services, sans bouton ni lien ; électricité et chauffage restent des intitulés de capacité.
15. h1 imposé, sans « inscrite à la BCE ».
16. Ni Doto, ni lignes rouges, ni canvas.
17. (= 14.)
18. Tampons : uniquement BCE, TVA, ONSS, tirés de `garanties[0].detail`. La « mention » violette du type, sur les fiches, est un cadre rectangulaire distinct du tampon.
19. Tampon BCE statique au premier écran, les deux autres au défilement.
20. « Décrire mon projet » au premier écran à 1440×900 et 390×844.

## Phase 2 · signature, art direction, mouvement (tenue)
- Moteur : aucun (M1). `components/mouvement/Pose.astro` (inline, inclus par `Feuille.astro`) observe chaque `.coche` et chaque `[data-pose="tampon"]` ; plus aucun `data-motion` dans le gabarit, donc le filet à 2,5 s de `M1.astro` ne s'applique plus (la pose se voit au défilement).
- Pose : coche tracée (`stroke-dashoffset`, `pathLength=1`, 240 ms) ; les éléments qui entrent ensemble se posent dans l'ordre de lecture, 70 ms d'écart, le tampon 80 ms après la dernière coche (échelle 1,15 → 0,97 → 1, rotation −2,5° → 0, 220 ms). Départ après `document.fonts.ready` + 150 ms. Ligne de déclenchement : 80 % de l'écran en bureau, 70 % sous 900 px.
- 390 (chorégraphie au doigt) : la liste se coche ligne à ligne sous le pouce ; le tampon tombe à droite dans sa case, dans un emplacement de cachet en pointillé (filet `--c-ligne`), qui s'efface quand le tampon est posé : aucune case vide sans raison sur une image fixe.
- Saut (ancre, Fin) : ce qui passe au-dessus de l'écran sans être vu est posé sans animation (`pose-sans`). Déjà au-dessus au chargement : idem.
- Image fixe : 0 % = bordereau complet, valeurs lisibles, coches vides, BCE posé (statique, consigne 19), emplacements de cachet ; 50 % = coches 01-03 et TVA posés ; 100 % et repos = tout coché, trois tampons.
- Grain d'encre : filtre SVG `#encre` (une fois par page dans `Feuille.astro`) : trous fins (turbulence 0,9), densité inégale (turbulence 0,012, alpha 0,7 à 1), bord tremblé (déplacement 2,2). Lisible à 1x.
- Cases à filets (étalon) : en bureau, filet vertical entre libellé et valeurs, repère de coupe sur le filet haut, valeurs au corps L ; tampons de marge qui mordent le filet haut de leur case.
- États par rôle : bouton principal → violet tampon ; secondaire et Appeler → encrés (fond carbone) ; appui = touche de machine (2 px) ; navigation soulignée à la règle ; ligne cochée : case violette avec son lien ; registre : filet violet tracé à la règle sous la ligne et vignette qui pivote sur son agrafe ; 404 : case voisine encrée ; succès du formulaire : la case ☑ se pose.
- Mouvement au repos : aucun, par décision (un bordereau ne bouge pas ; la pose a lieu une fois). Pas d'entrée en fondu des textes : les valeurs sont lisibles à 0 %.
- Mouvement réduit / sans JS : `html.pose-active` absent, tout est posé, aucun pointillé.
- Accessoire retiré : le tassement de la case au coup de tampon.
