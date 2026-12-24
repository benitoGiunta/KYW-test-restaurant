# d03 « Index des réalisations » : design

## Concept Card
- Idée : un prospect qui compare veut tout voir d'un coup ; l'accueil est la table des matières des chantiers.
- Métaphore : le registre des chantiers tenu au bureau, on ouvre une ligne, ses photos s'étalent.
- Verbe de mouvement : écarter. Code M1 (CSS + IntersectionObserver, aucun GSAP).
- Étalon : bcgbuildingdesign (netteté de l'index numéroté, une seule ligne active). Reprises : étiquette de photo
  (constructiondesourdy), type par réalisation (sels). Ni photo flottante, ni crème et brun, ni mot géant.

## Système
- Couleurs : fond #ECEDEA, papier (ligne ouverte) #F8F8F6, encre #1C1E1D, secondaire #55585A, filet #C8CBC7,
  olive encre #5C6721 (69° : numéros de l'index, bouton principal, jauge ; 5,8:1 sur papier, 5,2:1 sur pierre),
  lichen #7C8A2E (traits : sous le numéro actif, filet de la ligne ouverte ; jamais de texte), filets de l'index en
  lichen pâle #AAB27A. Correction de diversité (planche des heros, tour 1) : l'olive de la matrice est visible.
- Typo : Hanken Grotesk (Google Fonts, fichier variable unique `public/fonts/hanken-grotesk-variable.woff2`,
  graisses 400 à 600), chiffres tabulaires. Titres et lignes 500/600, texte 400.
- Grille : 12 colonnes ; numéro col. 1, titre 2 à 7, mentions 8 à 10, tranches 11 et 12 ; bande ouverte bord à bord.
  Sous 900 px : numéro + une colonne.
- Rythme : lignes de 72 px, filets de 1 px, bande ouverte de 200 px (310 px dès 900 px) ; sections courtes. Radius 0, aucune ombre, aucune texture.

## Mouvement (M1, phase 2)
- Signature (Ouvrir.astro, Web Animations, aucun moteur) : chaque bascule est un FLIP de 560 ms,
  cubic-bezier(0.2, 0.7, 0.2, 1). Les tranches de la ligne s'écartent jusqu'à leur place dans la bande (translate +
  scale + clip-path recadré comme object-fit: cover, décalage 35 ms par photo) ; les photos réservées (sans tranche)
  glissent en fondu ; les lignes suivantes descendent (chaque ligne couvre la précédente, z-index par rang) ;
  légendes, texte et jauge entrent à 280 ms. Fermeture : l'inverse. La ligne cliquée reste immobile à l'écran
  (compensation du défilement, overflow-anchor neutralisé pendant la mesure). Le filtre des réalisations est un FLIP.
- Jauge de bande (2 px, encre sur filet) au lieu de la barre native : suit le doigt (390) et les flèches (1440).
- États par rôle (verbe « écarter ») : ligne de réalisation = tranches qui s'écartent (gap 3 -> 8 px) + titre
  souligné ; ligne-lien = titre qui s'écarte du numéro (0,5 rem) ; boutons = second cadre qui s'écarte (outline
  offset 0 -> 4 px) ; nav et liens = soulignement qui s'écarte du mot ; flèches = poussée de 4 px. Survol sous
  `@media (hover: hover)`, mêmes états au focus clavier ; tactile : pression papier sur les lignes, bouton 0,97.
- Entrées : data-motion sur les listes services et méthode et sur l'invite (M1). Rien sur l'ouverture ni la bande
  (LCP). Repos : décision de s'en passer (registre calme ; la signature répond au geste, rien ne bouge seul).
- Reduced motion : mêmes états, aucune animation (FLIP sauté, compensation gardée), aucun défilement doux.

## Wireframes
Accueil
```
[nom]            Réalisations Services Entreprise Zone  [tél] [Décrire mon projet]
Neuf réalisations d'une entreprise                      [Ouvrir une réalisation]
générale de Malonne
sous-titre
---- 01  Annexe bardée de bois        Extension · 3 photos              ||
---- 02  Annexe en brique foncée      Extension · 5 photos   (ouverte)
         [photo][photo][photo][photo →   bande 280 px, légendes
         texte                                  Ouvrir la réalisation  [<][>]
---- 03 ... 09  (tranches à droite)
---- 10  Votre projet -> devis
Services : 01..06  nom | résumé
Méthode  : 01..03  titre | texte
Invite   : titre | texte, [Décrire mon projet] [Appeler]
Pied entreprise + pied KYW
```
Réalisations : tête, ligne de filtres (Tout + 4 types), même index, invite.
Fiche : fil, numéro + h1 + type et nombre, texte ; une ligne par photo (s'ouvre sur la photo à sa largeur) ;
services liés ; invite ; ligne « suivante ».
Service : tête + résumé ; une ligne par inclus, ouvrante si des photos le montrent (MOTIFS dans `data/voix.ts`),
simple sinon ; réalisations liées ; capacité enregistrée ; méthode ; invite.
Devis : tête ; formulaire en lignes numérotées (la ligne au focus passe sur papier, trait lichen) ; marge téléphone,
e-mail, adresse, horaires ; méthode.
Entreprise : index de faits ouvrant (expérience du fondateur, équipe, engagements, début 2010, BCE, capacités, forme,
TVA) ; méthode ; invite.
Zone : index des 4 zones, siège et horaires, services, invite. 404 : ligne « 00 », index replié en liens.

## Test de généricité
L'accueil est l'inventaire exact des réalisations du dossier (titres, types, photos) : un autre client produit une autre
page. Le titre compte les réalisations au build.

## Consignes de construction et tenue
- 25 ans : « pour Eric Depasse » uniquement ; 2010 = début de l'activité (deux lignes distinctes, /entreprise/).
- Aucun « Devis gratuit » sur un bouton ; la gratuité n'apparaît que via la phrase de méthode (1 fois par page).
- Aucun délai, visite, garantie légale, aide, commune, année, surface, budget : rien n'est affiché.
- Légendes : sujet d'actifs.json sans notes internes (`legendeCourte`), « en cours » selon `phase`.
- Chaque photo voisine d'une autre réalisation porte son titre (pages service).
- Intérieurs : largeur bornée par `largeur_max` (`--max`), jamais pleine largeur.
- Aucun visage ni avatar (Personne.astro) ; aucun compteur, étoile ni icône de métier.
- annexe-05 et neuf-01 : pas de tranche sur l'accueil fermé (`data-reservee`), seulement ligne ouverte.
- Titre : nombre lu dans les données (`realisations.length`, écrit en lettres).
- La photo ne se superpose jamais à la liste ; ligne 02 ouverte au chargement, annexe-04 (annexe montée vue du jardin)
  en tête, annexe-02 et -03 ensuite, gros œuvre annexe-07 et -06 en fin de bande (`OUVERTURE.fin`, accueil seulement).
- Fond gris pierre, encre neutre ; olive pour numéros, bouton et filets, lichen pour les traits.
- Tranches 24 px (11 px à 390) : mêmes éléments que la bande (préparé pour le FLIP de la phase 2).
- « Ouvrir une réalisation » visible sans défiler à 1440×900 et 390×844.
