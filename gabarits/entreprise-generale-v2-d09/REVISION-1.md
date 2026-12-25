# REVISION-1 · entreprise-generale-v2-d09 (suite de JURY-1, A_REVISER, note stricte 6)

Étalon « en dessous » : la signature elle-même est retravaillée (échelle, rythme, revers des volets, forme mobile), sans
nouvel effet ni changement de direction (safran / aubergine / chaux, Zilla Slab + Source Sans 3, verbe « ouvrir »).
Preuves : `qa/controle-revision.json` (0 FAIL, 21 WARN), mesures Playwright (journal `.logs/entreprise-generale-v2-rev1-mesure2.log`),
greps sur `dist/`. Build : `node scripts/build-site.mjs gabarits/entreprise-generale-v2-d09` OK, 21 pages.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | « un seul ouvrage », Terrasses et allées traité comme un chantier | fait | chapeau de l'index réécrit ; fiche : ensemble détecté par `chantier` d'actifs.json (« cinq photos de quatre chantiers : … des ouvrages terminés », « Services liés à cet ensemble », « Réalisation suivante ») ; grep `un seul ouvrage` = 0, `ce chantier`/`l'ouvrage fini` = 0 sur la fiche |
| 10 | F1 | 390 : photo ~135 px, volets en lamelles | fait | sous 768 px : trois photos pleine largeur empilées, légende sous chacune ; « ouvrir » écarte les deux photos du dessous depuis le milieu (`clip-path` piloté par `--p`, scrub ou bouton). Centre 169 → 357 px à 390 |
| 11 | F1 | ouvrages à une photo calés à gauche | fait | `.ouvrage__photos--une` centrée (720 px), titre et texte d'ouvrage centrés |
| 12 | F1 | index : triptyques de 280 px | fait | une colonne, triptyques 1152 px (centre 576×384 à 1440), ouverture au défilement (survol retiré) |
| 13 | F1 / F2-2 | texte des volets écrasé et coupé | fait | revers = un seul mot (`mot()`), vertical, 32 px, `hyphens: none`, fond aubergine propre ; libellés sous les photos |
| 14 | F1 | fiche : bande plate puis grille | fait | grand triptyque entrouvert qui s'ouvre (1152 px) ; grange : avant (volet gauche), ouvrage rénové (centre), chantier (volet droit) par `ordre()` ; grille trois colonnes (F3-30) |
| 15 | F1 | accueil : six sections identiques, douze boutons | fait | rythme large / texte à gauche / texte à droite, deux sections sur fond chaux, triptyques larges 1400 px bord à bord ; un seul lien par service (« Le détail et les ouvrages ») ; « Décrire mon projet » une fois (appel final) |
| 16 | F1 | devis : cartes avant le formulaire | fait | cartes « deux voies » et leur script retirés ; formulaire en premier (haut à 291 px à 390) |
| 17 | F1 | fiches d'une ligne | partiel | fiche de faits tirée du dossier (type, travaux concernés, état sur les photos, nombre de chantiers). Demande, matériaux, état actuel : `null` au dossier, ajoutés à `client/a-demander-au-client.md` (rien inventé). page-pauvre reste WARN |
| 18 | F1 | chapeau « Capacité BCE » | fait | chapeau = résumé du service (ce que le client obtient) ; capacités BCE seulement sur /entreprise/ ; grep = 0 |
| 19 | F1 / F2-5 | /entreprise/ sans photo, BCE répétée, 25 ans absents | fait | photo de chantier (neuf-03) + récit d'Eric Depasse (« compte 25 ans d'expérience dans le bâtiment », lu dans `experience_annees`), équipe ; engagements sur fond chaux ; données légales en une ligne (TVA non répétée) |
| 3, 20 | F2 | paires de boutons décalées | fait | cause : `p { max-width: 68ch }` sur `.suites` ; `max-width: none` ; écart d'axe mesuré 0 px partout où centré |
| 4 | F2 | ouvrages alternés centrés / à gauche | fait | voir 11 |
| 21 | F2 | premier écran : photo 340 px, bouton flottant | fait | titre, chapeau, bouton sur un axe centré ; triptyque 1368 px (centre 684×456) |
| 22 | F2 | ouverture étroite | fait | bord à bord à 1440 (volets 342 px ouverts) |
| 23 | F2 | photos d'ouverture délavée / salle de bain noire | fait | ouverture exterieur-04 / terrasse-03 / terrasse-02 ; intérieur direct-2592 / sanitaire-05 / sanitaire-08 ; floues retirées de l'accueil (neuf-05, transformation-05/07, sanitaire-06, terrasse-01) (F3-9) |
| 24 | F2 | H1 et chapeau | fait | « Construction, rénovation, extensions et toitures à Malonne » ; chapeau sur les services et l'équipe |
| 7, 25 | F2/F3 | « Volet gauche / Panneau central / Volet droit » | fait | intertitres supprimés (grep 0) |
| 26 | F2 | ocre uni | fait | bandes chaux (services 2 et 5, réalisations, engagements), appel final et pied en aubergine (tokens redéfinis dans la portée) |
| 27 | F2 | contraste « Rénovation » 1,69:1 | fait | fond aubergine sur le mot lui-même ; WARN contraste disparu du contrôle |
| 28 | F2 | même photo en tête puis dessous (extérieur) | fait | les ouvrages d'un service évitent aussi les photos du triptyque de tête ; légendes = sujets d'actifs.json (inchangé : seule source vraie), phrases-copiees reste WARN |
| 29 | F2 | listes sans image ; carte de zone | partiel | accueil : vignette par réalisation (grille 3/2/1). Carte de zone non faite : aucune commune de chantier au dossier (demandé au client) |
| 6, 8 | F3 | dos minuscules à 390 ; dos répétitifs | fait | revers masqués sous 768 ; un mot par revers (type / titre) |
| 9 | F3 | bouton détaché à droite | fait | voir 21 |
| 30 | F3 | orpheline en grille de deux | fait | trois colonnes dès 900 px |
| 31 | F3 | 404 : volets et cartes redondants | fait | revers « Page » / « introuvable », les deux voies une seule fois dessous |
| 32 | F3 | « Projet » | fait | « Devis » (`navigation.ts`) |

Mesures : hauteur de l'accueil 8 156 px à 1440, 15 032 px à 390 (hausse voulue : trois photos pleine largeur par
service, forme demandée par le jury ; aucune page en débordement, 0 erreur de page). Mouvement réduit : volets à plat,
légendes visibles, mêmes positions (accueil 1440 et 390, fiche grange).

Restes pour la passe suivante : WARN page-pauvre (fiches, zone, toiture-facade) tant que le client n'a pas fourni le
récit des réalisations ; phrases-copiees-accueil (légendes communes accueil / services, même source).
