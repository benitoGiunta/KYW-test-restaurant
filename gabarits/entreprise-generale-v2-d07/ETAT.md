# ETAT · entreprise-generale-v2-d07 « Maison en coupe »

## Fait (phase 1 : structure, contenu, voix)
- Copie du socle, paquet `gabarit-entreprise-generale-v2-d07`, DESIGN.md, polices Gloock et Figtree (fichier variable).
- Dessin `components/Maison.astro` (SVG isométrique calculé, six zones-boutons, props actives / interactif / zoom).
- Données des parties `data/parties.ts`, questions `data/questions.ts`, `Panneau.astro`, `Cliche.astro`.
- Toutes les pages (21). Choix d'une partie fonctionnel sur l'accueil et /devis/ (`?partie=<id>` pré-remplit le type).
- Build OK ; controle-gabarit : 0 FAIL, 22 WARN (17 pages sous 250 mots : cibles sans seuil, non gonflées ;
  2 clichés présents dans les données ; 2 phrases reprises de l'accueil : composant formulaire, pied, inclus et
  légendes factuels ; 1 image renovation-02/05 servie à 2× sa case de 200 px).

## Fait (phase 2 : signature et mouvement, M1, sans GSAP), 24/12/2026
- Ordre des parties revu (`data/parties.ts`) : 1 murs (repos), 2 toiture, 3 intérieur, 4 dalle, 5 annexe, 6 terrasse,
  pour tenir l'image fixe du cahier : 0 % murs, 50 % intérieur (salle de bain), 100 % terrasse. Numéros des pastilles,
  boutons, panneaux et /devis/ suivent.
- Épinglage CSS sticky ≥ 1100 px et hauteur ≥ 700 px, sous html.motion : scène `.ouverture__grille` collée sous
  l'en-tête (hauteur 100vh − en-tête), piste `.ouverture.est-epingle` = scène + 149 vh (capture-gabarit : course
  1341 px à 1440×900). Palier n = floor(p×6 − 0,5) (murs tient 1,5 palier au début). Un choix du visiteur tient jusqu'au
  palier suivant. Filet JS : si la scène déborde, classe `sans-epingle` (pas d'épinglage). Jauge 2 px sous les boutons.
- Panneaux superposés dans une case (≥ 1100 px, `align-self: center`) : hauteur de scène constante ; entrée « tiroir »
  (clip-path du haut + contenu décalé) à toutes les largeurs. À 390 : tiroir sous le dessin, remonté dans l'écran au
  toucher s'il est sous le pli (scrollBy).
- Maison : prop `deplier` (accueil) : les parties écartées se rassemblent au chargement (0,8 s, décalages ≤ 0,48 s,
  pastilles à 1 s) ; aplats en fondu 0,45 s ; survol (pointeur fin) : trait épaissi + la partie sort de 12 % de son
  axe ; même geste au survol d'un groupe de chantiers. Pastille murs déplacée sur le mur gauche ; fenêtre ajoutée au mur
  du rez de droite (grande face grise).
- Pages service : la partie zoomée est remplie de son aplat sur un fond teinté à 26 % (avant : partie blanche sur aplat).
- /entreprise/ : phrase reprise (« Du toit à la dalle, son équipe travaille sur chaque partie de la maison. »).
- Décision : pas d'entrée au défilement sous la maison (animation-timeline view() essayée : sections vides en capture
  pleine page ; filet M1 de 2,5 s : jamais vues). Pas de mouvement au repos (outil, pas spectacle).
- Vérifié par captures (scratchpad) : 1440 repos/0/50/100 %, 1024 (pas d'épinglage), 390 tiroir, mouvement réduit
  (pas d'épinglage, murs actif), zoom des six pages service à 1440 et 390. Build OK.

## Reste (phase 2, non fait faute de réponses)
- Planche à deux avec l'étalon (schaerholzbau) et passe « retire un accessoire » non faites.
- controle-gabarit non relancé après la phase 2 (à faire en phase 3).

## Fait (phase 2b : pages intérieures), 24/12/2026
- `components/Parties.astro` (nouveau) : les six parties en liste, pastille d'aplat numérotée, nom lié au service, détail
  au choix (résumé du service, capacité enregistrée, rien). Variante « index » du dessin, utilisée sur service (5 autres
  parties), entreprise (capacités en regard de la maison complète), zone (six parties) et 404 (entrées directes).
- `data/parties.ts` : `photosDuService(id, exclure)` lit `nettete` dans `client/actifs.json` (le chargeur ne la porte
  pas) ; une photo par chantier d'abord, jamais floue ni exclue du grand format.
- Service : « Sur nos chantiers » montre des photos propres (hors panneau d'accueil et hors vignettes des liées) ;
  cartes liées avec leur texte ; section « Les autres parties de la maison ». Plus de phrases copiées sur /services/renovation/.
- Fiche : « Autres chantiers : <groupe> » (titres et textes du même groupe), conseil de préparation (exemples.json),
  grille de photos sans orpheline à ≥ 900 px (`--cols` : 4 → 4, 7 et 8 → 4, sinon 3), marge avant le second h2.
- Entreprise : « Six parties, un seul interlocuteur » (capacités par partie) et « Comment un chantier se déroule »
  (trois temps d'exemples.json, distincts de la méthode de l'accueil). Coordonnées non répétées (déjà au pied).
- Zone : « Les mêmes travaux partout dans la zone » (six parties). 404 : bouton « Décrire mon projet » + six parties.
- Hauteur du premier bloc (1440 / 390, px) : accueil 2169 / 1384 ; index 441 / 393 ; fiche 485 / 600 ; service
  819 / 975 ; devis 2238 / 2171 ; entreprise 512 / 665 ; zone 719 / 941 ; 404 680 / 1120 (toutes différentes).
- controle-gabarit (toutes pages) : 0 FAIL, 13 WARN (page-pauvre 10, cliché 2 présents dans les données, phrases du
  formulaire du socle sur /devis/). Build OK. Captures 1440 et 390 relues (scratchpad entreprise-generale-v2-d07-06b).
- Mots visibles : accueil 355 ; index 313 ; devis 205 ; entreprise 377 ; zone 184 ; 404 52 ; services : construction
  303, extérieur 348, intérieur 297, rénovation 277, extensions 272, toiture 260 ; fiches : maison-brique 233,
  garage 223, combles 219, annexe-brique 214, salle-de-bain 198, annexe-bois 195, bâtiment-pierre 184,
  terrasses 181, abords 173.

## Reste (pages intérieures)
- Fiches sous 250 mots (173 à 233) : la matière réelle est épuisée (texte d'une phrase, pas de commune, année ni
  surface) ; non gonflées. À compléter par le client (contrainte, récit du chantier) ou à fondre dans l'index.
- Services rénovation, extensions et toiture sous les 300 mots du cahier (260 à 297) : deux ou trois inclus seulement.
- /devis/ : trois phrases du formulaire du socle identiques à l'accueil (le formulaire y figure aussi), WARN accepté.

## Phase 3 (faite)
- Épinglage recalé (`top: 0`, en-tête dans le padding de la scène). Contrôle : 21 pages, 0 FAIL, 13 WARN. apercu.png, FICHE.md, RAPPORT.md à jour.

## Pièges
- La géométrie du SVG est peinte dans l'ordre `ordre` ; une zone ajoutée doit y être placée selon sa profondeur.
- Les styles du dessin sont `is:global` dans Maison.astro ; `--dx/--dy` par zone servent au dépliage et au survol.
- Le script d'accueil déclare `epingle` après `activer` : n'appeler `activer` qu'après la fin du script (événements).

## Révision heros (planche tour 1, paire d07/d04-d05), 24/12/2026
- Partie par défaut murs → toiture (sauge) ; ordre 1 toiture, 2 murs, 3 intérieur, 4 dalle, 5 annexe, 6 terrasse
  (intérieur reste à 50 %, terrasse à 100 %). Sélection en vert d'eau #2E9C7E (`--c-selection`) : pastille active,
  bouton actif, onglet du panneau, bouton « Décrire ces travaux », jauge. Pastilles numérotées à l'aplat dans les boutons.
- Photos : toiture transformation-03 + -08 (plus -08/-02, ouvertures de d06/d10) ; murs transformation-04 + -01.
- Pages service : exclusion des photos du panneau par défaut ; une photo restante s'affiche seule en grand
  (`.cliches--seul`, /services/toiture-facade/).
- Cahier : photo_ouverture transformation-03, chantier batiment-en-pierre (matrice 0 FAIL). Contrôle : 0 FAIL, 14 WARN
  (nouveau : page-pauvre /services/toiture-facade/ 237 mots). Détail : REVISION-heros.md.
- Constat hors périmètre : épinglage inactif à 1280×900 et 1100×900 (scène 1151/1186 px > écran, filet sans-epingle),
  déjà le cas avant la révision (mesuré sur l'état d'avant).

## Phase 3 · QA étape heros (essai 1/2), 24/12/2026
- Build, capture-gabarit (845 captures, 0 erreur), controle-gabarit → qa/controle-heros.json : 21 pages, 0 FAIL, 14 WARN.
- Planches d'accueil relues (1440 à 360, réduit, épinglage). La vue pin1-0 attrape le tiroir en cours d'entrée (transition),
  p0 est propre. apercu.png, FICHE.md, RAPPORT.md à jour. Aucun code modifié.

## Révision jury 1 (24/12/2026)
- Voir REVISION-1.md. Ordre 5 terrasse / 6 annexe (annexe à 100 %) ; aplats toiture lichen et annexe lavande ; vert
  réservé à l'action ; boutons de partie en grille 3 × 2 (libellé court) ; panneaux à deux photos 4:3, cinq inclus au
  plus, hauteur figée (stretch) ; légende courte « état + ouvrage » (legendeCourte, etatPhoto dans metier.ts).
- Accueil : « Sur nos chantiers, partie par partie » (#parties, six grandes photos liées aux services) remplace la liste.
- Réalisations : six parties, filtre par le dessin et les boutons, lien de devis avec ?partie ; couvertures choisies.
- Services sans zoom (maison entière, partie remplie), sans capacité BCE ; devis dessin | formulaire ; entreprise avec
  photos d'équipe, registre en bas ; carte de zone redessinée (Sambre, Meuse, villes) ; 404 à deux actions.
- controle-gabarit : 0 FAIL, 19 WARN (page-pauvre 14, phrases-copiees-accueil 3, cliche-metier 2).
- Reste : fiches sans commune, durée, demande du client (null, déjà demandé au client) ; en-tête 390 non allégé.

## Révision jury 2 (24/12/2026)
- Voir REVISION-2.md. FAQ et méthode limitées au dossier ; un nom par partie (nom du service) ; cartes d'accueil liées
  par photo (`ficheDe`) ; maison en brique sous Dalle, grange sous Murs, Toiture sans fiche (renvoi) ; accueil 1440 en
  7/5 (dessin 53 %), paliers [0,1 ; 0,3 ; 0,6 ; 0,75 ; 0,9] ; fiches : grande photo, repère, récit par photos, galerie
  agrandissable ; devis : formulaire juste après les boutons à 390 ; entreprise : registres repliés.
- controle-gabarit : 0 FAIL, 28 WARN. Reste : portrait, communes et années (client), carte de zone (F3), état actif
  « Services » (en-tête du socle).

## Révision finale · revue de collection (24/12/2026)
- Voir REVISION-collection.md. /realisations/ : note « rangé sous murs » retirée (Toiture liste la grange et le service).
  Fiches : moment fort Avant/Pendant → Après en grand (grange, maison en brique, garage-piscine) ; étapes une photo +
  une légende chacune (`ol.etapes`) à la place du récit texte et de la galerie ; postes inclus sous les services liés.
  « devis gratuit » 13 → 2 (FAQ des services sans cette question) ; `.etat` et légendes du panneau à 14 px.
- controle-gabarit : 0 FAIL, 18 WARN (qa/controle-revision.json).

## Révision JURY-final2 (24/12/2026)
- Voir REVISION-final2.md. Horaires : ligne publiée seule (plus de week-end ni de statut). Fiches : plus de paire
  Avant/Après, un statut par photo (`phase`), ouverture et étapes plafonnées à largeur_max (intérieurs 640), étapes
  alternées légende en haut, garage-piscine-03 ajouté. Panneaux titrés, annexe sur un seul chantier. Accueil : ligne
  `.rappel` sous les boutons (< 1100 px), h1 agrandi à 1440. controle-gabarit : 0 FAIL, 18 WARN.
- Reste (F1) : /realisations/ famille Toiture sans photo ; /services/construction-neuve/ galerie doublée par les
  réalisations liées ; garage-piscine-04 agrandi sur /entreprise/. F2 : grille équipe, registre entreprise, carte de
  zone, réaction de la partie, dessin du bloc devis neutre. Vérifier par capture `.rappel`, étapes et épinglage 1440.

## Révision JURY-final3 (25/12/2026)
- Voir REVISION-final3.md. `plafondCadre()` (metier.ts) : 0 photo au-delà de largeur_max (mesure 14 pages × 3 largeurs) ;
  /realisations/ toiture en cartes photo, carte seule commune ; services : une seule galerie sans doublon ; entreprise :
  équipe en 3 colonnes, langage clair ; boutons « Rénovation » / « Gros œuvre » ; garage ouvert sur la piscine ; accueil
  sans `.rappel`, dessin du bloc devis neutre ; partie active détachée ; étapes en 2 colonnes, état affiché au changement.
- Reste : géométrie de la dalle, carte de zone (taille, teinte), vignettes des listes de fiche, F3 12/13/29, étapes à
  largeur_max 200 (photos à remplacer par le client).
