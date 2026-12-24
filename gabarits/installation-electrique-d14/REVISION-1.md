# Révision 1 — installation-electrique-d14 « Tableau ouvert »

Entrée : `JURY-1.md` (0 F0, 1 F1, 7 F2, 3 F3). 23/12/2026. Build final :
`scripts/q.sh d14-rev1-build2 node scripts/build-site.mjs gabarits/installation-electrique-d14` (13 pages, OK).
Preuves : `.logs/d14-rev1-verif.log`, `.logs/d14-rev1-verif2.log` (script Playwright ciblé, serveur `dist/` port 4531),
captures dans le scratchpad de la session (`d14rev/planche1.png`, `planche2.png`).

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 · appel visible sur mobile | **fait** | `Header.astro` : bouton icône téléphone `.header__appel` (44 × 44, filet laiton, `aria-label="Appeler le +32 468 23 09 94"`) entre la marque et « Devis », visible < 640 px (au-delà, le numéro en clair reprend). Mesure : visible et dans l'écran sur les 12 pages à 360 et 390, `href=tel:+32468230994` ; capture m-depannage / m-form. |
| 2 | F2 · photo du hero floue au zoom | **fait** | Variantes refaites depuis la source 3456 × 4608 : `tableau-electrique-2800.webp` (q80, 508 Ko) et `-1800` (q84), idem `tableau-domotique` (2800 q72) ; `lib/photo.ts` ajoute 2800w au `srcset` (préchargement de l'accueil aussi). Le HTML initial garde `sizes=44vw` (LCP intact) ; après 1,8 s, l'image active est `tableau-electrique-2800.webp` (mesuré). Capture d-home-vue : marquages du différentiel Q1 (« TEST », « Q1 », « K1 ») lisibles, plus de blocs JPEG. |
| 3 | F2 · même cadrage, même composition sur 4 pages | **fait** | `Notice.astro` : prop `variante="gauche"` (classe `notice--gauche`, photo à gauche, grille 6/5 à ≥ 1000 px) ; dépannage ouvre sur « Une pièce ne marche plus » → cadrage des disjoncteurs F1–F15, étiquette « Disjoncteurs ». Mesure 1440 : `.notice__vue` x = 80, `.notice__tete` x = 819, organe ouvert `circuit`. Accueil = Q1 à droite, remplacement = bande des protections à droite, dépannage = disjoncteurs à gauche, devis = vue entière. Même composant, même mouvement (dans le système). |
| 4 | F2 · FAQ : colonne gauche vide, triangles natifs | **fait** | `index.astro` : colonne gauche occupée (titre, consigne « une photo du tableau porte ouverte… », lien vers /faq/) ; `summary` sans marqueur natif (`list-style: none`), signe +/− de l'accordéon (`.organe__signe`, pivote à l'ouverture), filet laiton tiré au-dessus de la question ouverte. Mesure : `list-style-type: none`, signe présent ; capture d-faq. |
| 5 | F2 · champs fichier et date natifs | **fait** | `FormDevis.astro` : zones de dépôt stylées en français (« Ajouter des photos du tableau », « Joindre le PV de contrôle », aide, liste des fichiers choisis en direct), input natif transparent par-dessus (focus visible par `:focus-within`) ; échéance en texte `jj/mm/aaaa` (`pattern`, `inputmode=numeric`). Mesure : 0 `input[type=date]`, opacité des 2 inputs fichier = 0 ; captures d-devis, m-form. |
| 6 | F2 · délai de réponse, visite technique, étapes | **fait (données marquées)** | Formulaire en 3 étapes numérotées (`fieldset` 01 Vous / 02 Le chantier / 03 Le tableau, filet laiton) sur une seule page. Colonne gauche : « Après l'envoi » (3 étapes, « Devis gratuit » prouvé), « Délai de réponse : non publié, à confirmer », « Visite technique : gratuite ou facturée, à confirmer » + mention bleue « Données non publiées par l'entreprise (mention illustrative) » : `delai_reponse` et `visite_technique` sont `null` au dossier, rien n'est inventé. Le texte se met à jour seul si la donnée est renseignée dans `site.ts`. |
| 7 | F2 · dépannage : consignes « en attendant », déplacement | **fait (marqué)** | `depannage.astro` : section « En attendant l'électricien » (ne pas réarmer en boucle un différentiel qui redéclenche, débrancher avant de remettre un disjoncteur, couper un circuit qui chauffe, noter le repère) marquée « Consignes générales de prudence, à valider par Dyvelec (mention illustrative) » (`urgence.consignes` = null) ; « Ce que coûte la venue » : forfait prouvé « à partir de 55 € HTVA », frais de déplacement « non publiés, précisés au téléphone » + mention à confirmer, bouton d'appel. Capture d-depannage-attente. |
| 8 | F2 · réalisations sans commune ni année | **fait (dit sur la fiche)** | Le dossier n'a que « Annevoie » et aucune année : `Fiche.astro` affiche « Commune et année non publiées sur le site de l'entreprise » (ou « Année non publiée » pour Annevoie). Mesure : 12 fiches / 12 portent la mention ; capture d-fiche. |
| 9 | F3 · `reduced.moving` | **non fait** | Pas une ligne. Piste : la bascule HD (`sizes` 44vw → 140vw à 1,8 s) repeint la photo entre 1,5 et 4 s, fenêtre où `shoot.mjs` mesure `moving` ; à confirmer à la passe suivante (sous mouvement réduit, le zoom et le volet sont déjà coupés). |
| 10 | F3 · liens texte et marque sans retour au survol | **fait (1 ligne)** | `.link:hover` : soulignement qui s'épaissit et descend (offset 0,2 → 0,32 em, transition) ; `.header__marque:hover` passe au laiton. |
| 11 | F3 · bloc « Garanties » titré câblage structuré | **fait** | Titre « 5 ans sur les travaux, 2 ans sur le matériel », texte « Garantie publiée par l'entreprise pour ses travaux de câblage structuré et de réseau » (la garantie n'est prouvée que pour ce poste : pas d'extension abusive). |

## Mesures de contrôle
- `scrollWidth - innerWidth` = 0 sur les 12 pages à 360 et 390 ; 0 erreur JS (devis).
- Hauteurs à 390 : accueil 6420, dépannage 3646, devis 3565 px ; les hausses de dépannage et devis viennent de contenu
  neuf (consignes, coût de la venue, « Après l'envoi »), pas d'un relâchement de composition.
- `noindex` présent (accueil, devis, dépannage) ; pied KYW inchangé.

## Reste pour la passe 2
- Confirmer `reduced.moving` (F3 #9) ; vérifier le poids de /realisations/ (inchangé) et de l'accueil après 1,8 s
  (+508 Ko différés, hors LCP).
- Jury 1 était une auto-évaluation : le jury 2 doit être un critique neuf.
