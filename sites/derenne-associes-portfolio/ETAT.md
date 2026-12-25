# ETAT · phase 3 sur 3 (24/12/2026)

## Fait
- Phase 1 : concept, DESIGN.md, contenu, 9 pages, OG, favicon, formulaire sans envoi, pied KYW 17 px.
- Phase 2 : panneau sans boucle sans fin (2 changements en moins de 5 s à l'arrivée, puis « Faire défiler » = un tour,
  pause), annonce aria-live, Échap et retour de focus sur le volet, swipe ; titres de section « allumés » à l'entrée ;
  menu mobile (Échap, clic à côté, défilement) ; ancres inter-pages et retour arrière avec ClientRouter + Lenis ;
  survols, champs, cibles 44 px, voyants sur deux rangs au téléphone ; mouvement réduit et sans JS vérifiés.
- Mesuré : 9 routes à 320, 390, 844x390, 900, 1024, 1199, 1280, 1440 (téléphone, adresse, marque au premier écran,
  aucun débordement, 9 messages dans le panneau) ; Maj+Tab à 390, 900, 1440 sur 3 pages ; clics d'en-tête ; console vide.
- Build OK, contrôle métier sans ALERTE ; occurrences du grep § 9 issues du texte source.

## Phase 3 (QA) faite
- Pages restantes capturées (390, 1440), interligne des titres corrigé, build OK, contrôle métier sans ALERTE, RAPPORT.md.

## Reste
- Rien côté construction (revue ensuite) ; points à vérifier avec le cabinet dans RAPPORT.md.

## Pièges
- Un menu `<details>` fermé renvoie des boîtes étroites à Playwright (contenu contenu) : mesurer menu ouvert.
- Les captures pleine page dessinent l'en-tête collant et le lien d'évitement au milieu de page : artefact.

## Décisions
- FAQ du cabinet non reprises (promesses, « spécialisé », délais à vérifier).
- Honoraire au pourcentage : présenté en complément du taux horaire, même bloc (§ 5). a_verifier inchangé.
- Me Michel Derenne : « Avocat associé » comme sur le site, sans barreau actuel (statut a_verifier).
- Barreau actuel : « Namur-Dinant » (annuaire) ; les dates « barreau de Namur » restent dans les parcours.
- « développé une expertise importante » (accueil) remplacé par « Nous pratiquons les matières que nous connaissons bien ».
- `data/avocats/UTILISATION-gabarits.md` : ligne ajoutée, non commitée (fichier partagé).
