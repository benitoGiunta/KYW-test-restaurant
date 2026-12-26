# Jury final (passe 3) — entreprise-generale-v3-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.45 < 7.2","6 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.45,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : maisons, annexes et abords (H1).","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs. Les six sont visibles dans le premier écran à 1440 et à 1366x768.","contact":"0479 25 26 16 et « Demander un devis » dans l'en-tête, repris sous le titre.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"defaut","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

Verdict : **A_REVISER** — note stricte 6,45 (< 7,2) ; 6 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité (> 2).
Notes : design 6 · usabilité 7 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit 6,5 / 6,5 contre 8 / 7,5).
Grille : hiérarchie, interaction utile et finition pro en défaut ; le reste ok. Signature image fixe : partielle.
Lecture en 5 s : sans effort (que fait, six services, contact au premier écran).

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | creativite | Signature et consigne d'épinglage non tenues : aucun épinglage ni état en escalier. À 1440, les cadres chevauchés (105 px) ne s'alignent qu'à 450 px de défilement, quand leur haut est déjà sorti de la fenêtre. À 390, rien ne bouge (chorégraphie tactile du cahier absente). |
| 2 | F2 | design | 404 à 1024 : le h1 « Page introuvable » est coupé au milieu du mot (« introuvabl / e »). |
| 3 | F2 | design | Héros : les trois cadres se masquent l'un l'autre et ne sont pas alignés sur les trois colonnes de services (cadres jusqu'à 1105 px, colonnes jusqu'à 1390 à 1440), avec un vide à droite. |
| 4 | F3 | design | h1 en 6 lignes à 390 et 360. |
| 5 | F3 | technique | Accueil à 360 : débordement horizontal de 1 px sur la liste des services (scrollWidth 361). |
| 6 | F3 | design | Photo floue renovation-03 en tête de la fiche « Combles aménagés » et sur sa carte. |
| 7 | F3 | contenu | /realisations/annexe-bois-terrasse/ : 211 mots visibles pour un seuil de 250 (WARN page-pauvre). |
| 8 | F3 | design | Photo d'ouverture annexe-05 au lieu de garage-piscine-05 imposée au cahier (écart documenté dans REVISION-final2.md). |
| 9 | F0 | technique | planche-404-normal.jpg (ligne 1024) et interaction-filtre-menu-404.jpg : « Page introuvable » est coupé en « introuvabl / e ». Réduire le titre ou élargir la colonne et interdire la coupure à l'intérieur d'un mot. |
| 10 | F1 | design | planche-1366x768-haut.jpg : les trois photos du héros se recouvrent, rognent les bâtiments, laissent dépasser des liserés, ne tombent pas sur les colonnes Construire, Rénover et Aménager et s'arrêtent bien avant la marge droite. Afficher d'emblée la composition alignée visible dans planche-accueil-reduit.jpg. |
| 11 | F1 | usabilite | interaction-ecartement-1440.jpg : l'écartement des photos s'achève à 500 px de défilement, quand elles sont presque hors champ, et n'apprend rien. Le supprimer, ou le terminer tant que les photos et leurs familles sont visibles. |
| 12 | F1 | usabilite | Page contact (controle.json, formulaires ; interaction-formulaire-fiche.jpg) : « Préparer ma demande de devis » n'envoie rien, le visiteur doit expédier lui-même un e-mail depuis sa messagerie. Prévoir un envoi direct avec confirmation et ajout de photos. |
| 13 | F2 | design | planche-1366x768-haut.jpg et interaction-ecartement-1440.jpg (ligne 1280) : le chapeau et les boutons flottent en haut à droite, plus haut que le titre ; à 1280 le titre passe sur quatre lignes collées à l'en-tête. Les placer sous le H1 ou les aligner sur lui. |
| 14 | F2 | contenu | planche-services-normal-pleine.jpg comparée à l'accueil : la même annexe en bois illustre « Construire » sur l'accueil et « Toiture, isolation et façade » sur la page services. Donner à chaque service une photo propre qui montre ses travaux. |
| 15 | F2 | contenu | planche-realisations-annexe-bois-terrasse-normal-pleine.jpg (211 mots) : ni commune, ni année, ni durée, ni demande du client, ni difficulté. Raconter la demande, la solution et le résultat. |
| 16 | F2 | contenu | planche-services-renovation-normal-pleine.jpg et fiches de réalisation : libellés mécaniques (« Il appartient à la famille Rénover », « Ce chantier relève du service… Voici les postes qu'il couvre »). Réécrire en langage de client. |
| 17 | F2 | design | planche-accueil-normal-pleine.jpg (390 et 360) : le H1 tient sur six lignes, avec les deux-points en fin de ligne, et repousse les familles de services sous le pli. Raccourcir ou réduire le titre. |
| 18 | F2 | design | planche-services-*-normal-pleine.jpg et accueil : même bloc « Échange, Devis, Chantier » partout, trois courtes phrases sur un grand aplat noir. Montrer des étapes propres à chaque service, avec photo ou schéma. |
| 19 | F3 | usabilite | planche-realisations-garage-et-piscine-normal.jpg : le lien de catégorie a l'allure d'un bouton principal et le héros n'a aucun appel au devis. En faire un lien discret et ajouter le bouton devis. |
| 20 | F3 | usabilite | interaction-sequence.jpg : les étapes inactives en gris pâle sur fond sable sont peu lisibles. Relever le contraste. |
| 21 | F3 | usabilite | interaction-filtre-menu-404.jpg : le menu mobile ne propose pas les six services. Les ajouter en sous-liste. |
| 22 | F3 | design | planche-realisations-normal-pleine.jpg : filtres avec deux boutons étirés en seconde ligne à 1024, liste coupée sans indice à 390 et état actif qui paraît désactivé. Utiliser des puces à largeur naturelle et un état actif en couleur pleine. |
| 23 | F3 | design | planche-realisations-annexe-bois-terrasse-normal-pleine.jpg, « Réalisations proches » : les cadres épais colorés alourdissent les vignettes. Les retirer et garder l'ombre seule. |
| 24 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 25 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
| 26 | F2 | creativite | R4 interaction sans bénéfice ou mal placée (CRITIQUE.md) |
