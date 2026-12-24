# ETAT d08 « Calque annoté »

## Fait (phase 1 : structure, contenu, voix)
- Socle v2 copié ; `DESIGN.md` écrit ; polices IBM Plex Mono 400/500 et Sans (variable) dans `public/fonts`.
- 21 pages : accueil, réalisations (index + 9 fiches), 6 services, devis, entreprise, zone, 404.
- Composants : `PhotoReperee` (ronds, traits, cartouche), `Ouverture` (premier écran, 2 cadrages), `Reperage` (script
  d'activation, chargé par `Base`). Données des repères : `src/data/reperes.ts` ; styles : `src/styles/calque.css`.
- Build OK ; `controle-gabarit` : 0 FAIL, 27 WARN. Aucun commit.

## WARN laissés
- page-pauvre (17) : fiches et services peu documentés ; le cahier interdit de gonfler.
- phrases-copiees-accueil (8) : postes des lots (exigés sur l'accueil), zone du pied, capacités.
- cliche-metier (2) : « devis gratuit » (méthode, /devis/) et « 25 ans d'expérience » (/entreprise/), faits du client.

## Fait (phase 2 : signature, états, mouvement ; détail dans DESIGN.md § Phase 2)
- Tracé d'entrée des traits (pointillés → plein, du cartouche vers le repère, 300 ms, pas de 450 ms), numéro du
  cartouche allumé puis anneau sur le repère ; sur toutes les photos repérées, à 35 % de visibilité. 390 : pointage
  numéro + rond ; toucher un rond l'active. Ouverture recadrée en 2,5:1 (inclus visible à 1440×900).
- États : repère actif, ligne active, inclus qui glisse, survol des vignettes sans état résiduel, boutons et liens.
- Grilles basses en `animation-timeline: view()` (`data-motion="vue"`) ; ouverture (LCP) sans fondu (`trace`).
- Vérifié : captures 0/50/100 % et actif à 1440, 390 (mi-course, repos, toucher), reduced motion (traits pleins,
  0 animation) ; build OK ; `controle-gabarit` 0 FAIL, 27 WARN (mêmes qu'en phase 1). Aucun commit.

## Fait (phase 2b : pages intérieures, 24/12)
- Fiche : planches en flex à leur largeur utile (`--max` = largeurAffichee) ; les petits formats (200 px) se rangent
  à côté d'une 600 px au lieu d'une colonne vide ; relevé des planches dans la fiche technique (lien `#planche-n`,
  nombre de repères, statut par photo) ; section « Du même lot » (3 chantiers partageant un service, texte réel).
- Service : section « Les autres lots » (nomenclature mono numérotée 01-06, nom + résumé).
- Zone : deux colonnes ≥ 1024 ; texte = réponse FAQ « Où intervenez-vous ? » ; cartouche de situation (siège repère 1,
  zones A-D en mono grand corps) ; résumé de chaque service sous son nom.
- Entreprise : cartouche agrandi (dd en --t-l à ≥ 1024, filet 2 px), ligne « Source » (preuve KBO des garanties) ;
  réponse FAQ « Qui suit le chantier ? » en tête de l'équipe.
- Build OK ; `controle-gabarit` 0 FAIL, 25 WARN (page-pauvre 14, phrases-copiees 8, cliche 2, epinglage-trop-long 1).
- Mots visibles : entreprise 194 ; fiches abords 233, annexe-bois 217, annexe-brique ≥ 250, batiment-pierre 187,
  combles 225, maison-baie ≥ 250, salle-de-bain 208, garage-piscine ≥ 250, terrasses 246 ; services construction 200,
  extensions 170, extérieur 222, intérieur 205, rénovation 180, toiture 184 ; zone 163 ; index, devis, 404 sans WARN.

## Fait (phase 3 : QA, essai 1, étape build, 24/12)
- Build OK ; captures complètes (890, 90 planches, 0 erreur) ; `controle-gabarit` 0 FAIL, 25 WARN (RAPPORT.md).
- Corrigé : repères d'annexe-06 sur la fiche, notes internes des sujets filtrées, « finis », fiche technique non
  collante à 5 photos ou plus. `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Aucun commit.

## Pièges
- Numéros des photos secondaires : attribués de gauche à droite (traits sans croisement) ; sur les services, numéro =
  numéro du poste (sans trait).
- `cadre={4/3}` recadre et convertit les repères : un repère près d'un bord peut sortir, vérifier à 390.
- Ouverture : positions converties depuis le % de l'image 16:10 (`Ouverture.astro`) ; changer le ratio 2,5 ou la
  position `62.3%` impose de garder les deux d'accord (CSS et composant). Cartouche à 84 % du cadre.
- Le formulaire du socle n'a pas de champ fichier : la « zone de dépôt » du cahier est la phrase encadrée.
- Captures d'un état de la chorégraphie : retirer puis remettre `.trace-ok` (relance) et figer par
  `document.getAnimations()` + `currentTime` ; une animation finie sans `forwards` n'est plus listée.
- Le trait plein est caché (`opacity: 0`) sous `html.motion` tant que `.trace-ok` manque : si le script ne tourne pas,
  restent les pointillés (lisibles), jamais rien.
