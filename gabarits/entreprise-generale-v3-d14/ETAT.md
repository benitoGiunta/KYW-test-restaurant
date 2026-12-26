# ETAT d14 « Vous avez » (phase 3 QA build terminée, essai 1, 26/12/2026)

## Fait
- Gabarit copié du socle v3 ; 20 pages ; Bricolage Grotesque local (`src/fonts-d14/`) ; palette prune / rose (`styles/d14.css`) ; build et élagage OK.
- Signature posée : `PhraseATrou.astro` (un h1, hauteur réservée par `data-reserve`, 6 choix + Pause, avance 5 s, arrêt survol/focus/clic/hors écran, mouvement réduit, balayage tactile, fondu-glissé CSS 350 ms). Choix du visiteur seul : événement `d14:situation` (liens de devis `?type=`, formulaire, ligne « J'ai … »).
- `data/choix.ts` (situations, photos, séries de phases, travaux), `data/couvertures.ts`, `data/recit.ts` (récits, conseils par service, méthode et FAQ sans « devis gratuit »), `data/categories.ts` (Construire / Rénover / Aménager).
- Pages : accueil (services, réalisations, zone, devis), services, service (conseil, déroulé avec appel, réalisations, 2 questions), registre filtrable par situation, fiche (Sequence sur 3 séries), contact, 404.
- Contrôle complet : 0 FAIL, 14 WARN (`page-pauvre` : registre, 9 fiches à 134-194 mots, 4 services à 217-239 ; aucun sous 100).
- Vérifié : 1440×900, 1366×768 (h1, choix, Pause, bouton, photo dans la fenêtre), 390 ; éléments immobiles au changement ; 0 erreur JS.

## Fait en phase 2 (signature, art direction, mouvement)
- Changement mis en scène (verbe « compléter ») : blocs de mots en fenêtres `.mot` (clip-path), l'ancienne fin monte et sort (WAAPI), la nouvelle monte à sa place (CSS) ; soulignement des espaces masqué pendant le changement ; entrée de la première fin à l'arrivée. Photo nouvelle découverte de bas en haut sur la précédente (`est-precedente`), aucune entrée sur la photo LCP ; nom du service en fondu-montée.
- Avance pilotée par une jauge CSS de 5 s sur le choix pressé (`animationend` → situation suivante) : suspendue au survol (souris), au focus clavier, hors écran, onglet caché ; arrêtée par un choix ou Pause (« Reprendre »). Vérifié : survol 6 s sans changement, reprise après sortie.
- Bug corrigé : la réserve de hauteur oubliait la première fin (à 390 le h1 passait de 3 à 2 lignes et tout remontait au changement). Les six fins sont réservées ; vérifié par clic sur les six choix à 1440, 1366, 1280, 390 : h1, choix, bouton et photo immobiles.
- 390 : choix sur une rangée défilante (Pause en tête, choix pressé recentré, fondu de bord), balayage horizontal sur phrase et photo (pas sur la rangée) ; bouton de devis à 678-727 px sur 844 (avant : 794-843).
- Retours par rôle : remplissage de bas en haut (boutons, choix), soulignement qui remonte (liens, noms de services, 404), pression 0,97 ; focus des choix en trait rose décalé.
- R8 : zone en grand (lieux en rose) ; devis : colonne « Ou dites-le au téléphone : » avec le numéro en grand (nowrap, cqi), e-mail et horaires ; 404 recomposée en deux plans (phrase en grand sur prune, services en grandes lignes sur prune profond).
- Images fixes : sortie, entrée, repos (1440 et 390), mouvement réduit 390 complet, focus clavier ; 0 erreur JS. Contrôle complet (20 pages) : 0 FAIL, 14 WARN `page-pauvre` (les mêmes qu’en phase 1, pour la 2b).
- Décision : aucune entrée au défilement (pas de `data-motion`), le mouvement se tient dans la phrase et les retours.

## Fait en phase 2b (pages intérieures)
- Fiche : « Le chantier » et « Ce qui a été fait » lus de haut en bas (titre | texte, plus de deux colonnes de texte côte à côte) ; galerie légendée « Vue n/N · état » + sujet d'actifs.json (vues triées aboutie d'abord par le charger), rangées de 3 au plus (4 vues : 2 × 2 resserrée) ; Sequence : sujet de la photo sous chaque étape (`detail`), étapes à 42svh (au lieu de 55) ; appel final : conseil du service (CONSEILS) + inclus en minuscules. Récits complétés (annexe bois, annexe brique, abords) à partir des sujets des photos.
- Service : questions en `dl` visible (plus de `<details>`), déroulé à phrases propres (`TEXTES_ETAPES` de `recit.ts` : visite, chiffrage poste par poste, tour de fin de chantier, matière d'exemples.json), conseil « extensions » complété.
- Registre : section « Les mêmes chantiers, service par service » (lien vers chaque service, nombre et noms des chantiers), appel déplacé dessous ; liens ≥ 24 px.
- Mesures : contrôle complet 0 FAIL, 0 WARN (`qa/controle-2b.json`). Premier bloc 1440 / 390 : accueil 824 / 702 ; /services/ 360 / 231 ; service 700 / 844 ; registre 356 / 260 ; fiche 700 / 840-849 ; contact 356 / 260 ; 404 554 / 527 (tous différents de l'accueil).
- Mots visibles : accueil 263 ; /services/ 237 ; services 257-291 (construction 291, extensions 261, intérieur 284, extérieur 271, rénovation 263, toiture 257) ; registre 202 ; fiches 256-299 (abords 258, annexe bois 261, annexe brique 276, pierre 264, combles 256, salle de bain 260, baie cintrée 299, garage 287, terrasses 284) ; contact 163 ; 404 42.
- Structure R6 : fiche = en-tête (titre h1 + service en grand lié) / contexte / travaux / galerie (Sequence sur 3 fiches, grille ailleurs) / liées (1 à 3) / appel : tout présent. Service = ce que c'est / pour quels projets / avant de nous écrire / déroulé avec appel sur Échange / réalisations liées / 2 questions / appel pré-rempli : tout présent. Données nulles (commune, année, surface) : aucune ligne affichée.

## Phase 3 (QA build)
- capture-gabarit (800 captures, 0 erreur) puis contrôle : 0 FAIL, 0 WARN (`qa/controle-build.json`) ; FICHE.md, RAPPORT.md, apercu.png écrits.
- Corrigé : photo doublée sur le service extensions (prop `eviter`), répétition « présent chaque jour », conseil toiture allongé.

## Écarts au cahier (assumés)
- « une toiture à isoler » au lieu de « toiture plate » : aucune photo nette de toit plat citée pour la toiture ; `transformation-08` montre des tuiles.
- Sous-titre « Devis gratuit, clair et détaillé. » non affiché (cliché de la fiche métier, absent de la structure décrite).
- Situations propres à 4 fiches (`SITUATION_CHANTIER`) quand celle du service ne convient pas.
- Nav sans « Accueil » (le nom y mène).

## Pièges
- `controle-gabarit` ouvre les `<details>` avant de compter les mots : passer une FAQ en `dl` visible n'ajoute aucun mot compté (règle 4 seulement).
- `Deroule.astro` ne garde que la première phrase de chaque étape : un texte d'étape tient en une phrase.
- Les fins de `choix.ts` portent des insécables (« salle de bain », « à refaire ») : `blocs()` découpe aux espaces simples seulement ; la réserve répète les mêmes blocs.
- La jauge pilote l'avance : en mouvement réduit `data-auto` n'est jamais posé, donc aucune avance (ne pas remettre de setInterval).
- `font.mjs google "Bricolage Grotesque" "opsz,wght@…"` échoue (« no woff2 found ») : woff2 latin pris par curl sur la feuille css2.
- La police vit dans `src/fonts-d14/` (URL relative dans le CSS, donc base respectée).
- Le charger du socle filtre déjà « visages non reconnaissables » des sujets.

## Révision 1 (26/12/2026, verdict JURY-1 A_REVISER)
- Fait : boutons du héros = six noms de services (grille 3 × 2, Pause à part), ligne métier grossie ; services sur fond clair avec une photo par famille ; bloc équipe + zone ; filtre « une grange à rénover », combles reclassés en intérieur (`RECLASSE`), titre « Piscine et gros œuvre du garage » (`TITRES`) ; légendes réduites à l'état ; récits et étape Chantier ramenés aux données ; « J'ai » retiré des en-têtes intérieurs ; galeries à 1-2 vues en grand ; 768 en pleine colonne. Détail : REVISION-1.md.
- Reste : formulaire sans envoi (socle, donnée client), rangées liées à 1-2 cartes, menu 390, animation de la phrase, page-pauvre en WARN (13).
- Piège : un champ `filtre` dans SITUATIONS sert au filtre des réalisations sans toucher la signature ; `horsService()` (couvertures.ts) doit filtrer toutes les listes par service (registre, service, liées).

## Révision 2 (26/12/2026, verdict JURY-2 A_REVISER, note 6,7)
- Fait : h1 « Entreprise générale à Malonne » + « « J'ai … » » (voix du visiteur) ; article collé au mot suivant ; fin animée d'un bloc, bouton pressé synchronisé et en contour ; fiche grange ouverte sur le pignon vitré (galerie avant/pendant, plus de Sequence) et conseil propre (`CONSEILS_CHANTIER`) ; légendes seulement si l'état est sûr (`etatLegende`) ; photos < 300 px retirées des galeries ; `Photo.astro` pose `data-lmax` ; têtes 3:2 agrandies, pleine colonne à 768 ; filtre qui remonte sous l'en-tête ; photos de familles sous leur intertitre (< 900) ; photo d'équipe ; pages service : rangées larges photo / travaux au lieu du déroulé commun et de la rangée liée ; /services/ : sommaire, sans « J'ai » ; filtre « du gros œuvre à faire ». Détail : REVISION-2.md.
- Reste : formulaire sans envoi (socle), 360×740 bouton du héros encore coupé, recadrages sanitaire/terrasse, page-pauvre en WARN (14).
- Piège : `.section--services .services` (0,2,0) perd contre le style à portée du composant Services : monter la spécificité (`.enveloppe .services.services`) pour `display: contents`.

## Révision finale de collection (26/12/2026, REVUE-COLLECTION.md section d14)
- Fait : titres en `overflow-wrap: normal` (0 coupure sur 19 pages × 6 tailles) et h1 intérieur fluide en cqi (colonnes égales 900-1199) ; formulaire « Préparer… » + « Votre demande est prête » + « Copier ma demande » (socle intact) ; rotation qui part de « une annexe à construire » (`annexe-02`, cahier et matrice mis à jour, rangée d'accueil sur `annexe-bois-terrasse`), boutons de choix teintés ; fiches étoffées par légendes d'actifs.json filtrées et inclus du service (213-296 mots). Détail : REVISION-collection.md.
- Reste : envoi réel du formulaire (décision de la session mère, défaut commun n° 4) ; commune, durée, contrainte toujours null (à demander au client).
- Piège : changer la première situation du sélecteur change la photo d'ouverture (cahier opposable, 2 accueils par chantier au plus) et peut la répéter dans la rangée de l'accueil.

## Révision finale 2 (26/12/2026, verdict JURY-final2 A_REVISER, note stricte 6,8)
- Fait : héros en deux moitiés, photo 4:3 sur plan profond décalé ; plus d'avance automatique ni de Pause, lien « Voir : <service> » qui suit le choix ; trou et « J'ai … » sans soulignement, noms de service marqués comme liens ; téléphone du devis sous le h1 à toutes les tailles ; relief R8 (repères d'intertitre, surfaces blanches) ; fiches à 1-2 vues complétées par le service du chantier ; grange en trois états en tête ; inclus en liste + lien ; Sequence à étape active nette ; menu 390 avec les six services ; drainage → égouttage ; garage « un garage à construire ». Contrôle : 0 FAIL, 7 WARN page-pauvre (`qa/controle-revision-final2.json`). Détail : REVISION-final2.md.
- Reste : images 768 bornées par largeur_max (piste : photo | liste à 600-899), filtre à résultat unique, recadrages piscine/combles, envoi réel du formulaire, portrait d'Eric et données des fiches (demandés au client), photo d'ouverture finie (cahier).
- Piège : le soulignement du trou était porté par `.mot__i` (pas par `.trouee__trou`) ; EnTete accepte maintenant `panneau` (liens secondaires du menu).

## Révision finale 3 (26/12/2026, verdict JURY-final3 A_REVISER, note stricte 6,8)
- Fait : « Voir : <service> → » en bouton secondaire (espace rétablie) ; tête de fiche sur la première vue nette, floues bornées à 20rem (`data-floue` via charger + Photo), combles sans photo de tête ; 768 : photo de tête 3:2 pleine colonne ; grange en section « Le bâtiment en trois temps » ; rangée liée complétée à 3 ; fin de fiche en deux colonnes ; légendes = état seul ; récits corrigés ; Deroule sur les pages service ; accueil : une photo par service collée à sa carte, cartes égales, carte équipe ajustée, ancienneté retirée ; filtre = fins du héros ; envoi par e-mail annoncé avant la saisie ; séquence garage allongée (bande d'activation 12-22 %). Contrôle : 0 FAIL, 7 WARN page-pauvre.
- Reste : envoi réel du formulaire, retouche d'exposition (terrasse, piscine), FAQ propre à chaque service (données null), filtre à résultat unique, « J'ai » seul à 390, rangée de choix coupée à 768.
- Pièges : `.lien`/`.bouton` en inline-flex mangent l'espace entre texte et span ; la règle de base `.tete__photo` écrasait le bloc 600-899 (spécificité égale, placée après).
