# REVISION-1 · entreprise-generale-v2-d08 « Calque annoté »

Verdict traité : `JURY-1.md` (A_REVISER, note stricte 6,05). Preuves : script Playwright ciblé
(`.logs/entreprise-generale-v2-r1-verif.log`), captures dans le scratchpad de la session, contrôle
`qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 7 | F0 | Légendes qui se chevauchent à 768 | fait : colonnes de légende par container query sur la carte (`container: rep`), 1 colonne < 30rem, 2 de 30 à 46rem, toutes au-delà ; filets par `gap` | 0 chevauchement, 0 débordement de libellé à 390, 768 et 1440 (accueil, annexe-brique, terrasses) |
| 8 + 1 | F1/F2 | Longs traits qui barrent les photos, cadres emboîtés | fait : aucun trait au repos ni pointillé ; seul le repère actif trace un trait court (64 px, 44 px sous 700 px) qui part du rond vers sa ligne | `traitsVisibles` = 1 sur l'accueil (repère 1 actif), 0 sur les fiches au repos ; capture accueil 1440 |
| 9 | F1 | Mode d'emploi à l'entrée, légende qui mord la photo | fait : repère 1 actif par défaut (`data-actif="1"`, ligne pressée, inclus + lien vers le lot), phrase d'invite retirée, légende posée sous la photo (recouvrement mesuré 0 px, F3 #4 réglé), repères posés en séquence puis trait du repère 1 à 0,95 s ; cadrage 3:1 pour que l'inclus tienne dans 1440×900 (bas à 901 px). **Comparateur sur la grange non fait** : le cahier interdit l'avant/après | mesures `actif`, `recouvre`, `ficheBas` |
| 10 + 6 | F1/F3 | Repères « pelouse, terre nue, salon de jardin, table, haie » | fait : retirés de `reperes.ts` (ainsi que bétonnière, sable, palettes, abords en terre, jardin en friche, porte ouverte) ; « brique foncée » → « parement en brique foncée », « deux niveaux » → « terrasse en bois composite sur deux niveaux » | grep des libellés ; les mots restent seulement dans les sujets de photos (légende = sujet, exigé par le cahier) |
| 11 | F1 | Fiche : tous les postes des lots listés, pas de récit | fait : `POSTES` (postes que le texte ou les photos du chantier montrent) → « Postes réalisés sur ce chantier » ; récit court « Pendant le chantier / Une fois fini » fait des sujets des photos. Demande, solution, commune, année : `null`, non inventées, ajoutées à `client/a-demander-au-client.md` | capture fiche annexe-bois (4 postes au lieu de 13) |
| 12 | F1 | Titres modestes, libellés minuscules | fait : h1 jusqu'à 60 px à 1440 (`--t-xxl`), titres de section 42 px (`--t-xl`) ; libellés mono 14 px (étiquettes, cartouche, état, plan) ; premier chantier en grand (2×2) | h1 60 px, h2 42,6 px mesurés |
| 13 | F1 | Portraits en vignettes ou avec vide | fait : sur les fiches, un portrait prend au plus la moitié de la rangée (paires) ; les paysages gardent leur largeur utile. Les portraits de combles font 309 px de large à la source : pas d'agrandissement | capture combles 1440 |
| 14 + 3 | F1/F2 | /entreprise/ relevé BCE, date de consultation, 25 ans vs 2010 | fait : bloc « Le fondateur » (rôle, 25 ans « sont les siens », création en 2010), numéro BCE écrit une fois (TVA et « N° » du détail retirés), Source = « Banque-Carrefour des Entreprises (registre public) » sans date ; accueil « Entreprise créée en 2010 » ; « Capacité inscrite à la BCE » retirée des services. Photo d'Eric Depasse : `null`, demandée au client | capture entreprise 1440 |
| 15 + 5 | F2/F3 | Fondu à blocs fantômes, pas de transition | fait : entrée des grilles en translation seule (opacité 1) ; transition de vue entre documents, la photo de carte devient la photo de la fiche (nom posé au clic, première planche nommée `chantier`), rien en mouvement réduit ; repères posés en séquence | clic carte → fiche : `view-transition-name` = chantier sur la photo d'arrivée |
| 16 + 2 | F2 | Pas de dépôt de fichiers au devis | fait : zone de dépôt en évidence (glisser-déposer ou choix, liste des fichiers) sur /devis/, champ `pieces_jointes` rattaché au formulaire par l'attribut `form` (le composant du socle n'est pas modifié) ; phrase « envoyez-les par e-mail » retirée | `#depot-fichiers` : type file, `form.id` = formulaire |
| 17 | F2 | Cartes de /realisations/ trop empilées | fait : nom du repère écrit sur la photo, liste de légende retirée, type et état fusionnés sur la ligne du titre, premier chantier en grand, aucune carte orpheline (2×2 à ≥ 1024, pleine largeur de 720 à 1023) | capture réalisations 1440 |
| 18 | F2 | Accueil 390 interminable | fait : 2 vues de l'annexe au lieu de 4, postes repliés (`details`, résumé du lot visible), 6 chantiers + bouton vers les 9. Comparateur non fait (avant/après interdit) | hauteur accueil 390 : 7 826 px |
| 19 | F2 | /zone/ sans plan | fait : plan de situation schématique SVG (siège repère 1, zones A-D, aires en pointillés bleus, étiquettes avec halo ≥ 12 px), liste conservée à côté | capture zone 1440 et 390 |
| 20 | F2 | Services : une photo, peu de texte | fait : section « Le lot sur d'autres chantiers », 2 à 3 photos repérées par lot (`SERVICES_PLUS`, numéro = poste) ; le conseil propre à chaque lot (`NOTES`) reste la réponse | capture service intérieur |
| 21 | F2 | 404 : cercle vide | fait : repère « ? » posé sur un plan vide (papier millimétré, cadre) | capture 404 |
| 22 | F3 | Numéros de légende des services | fait : phrase « Chaque numéro cerclé renvoie au poste du même numéro » + poste surligné au survol ou à l'activation du repère (`:has`) | CSS |
| 4 | F3 | Cartouche qui recouvre le bas de la photo | fait (avec #9) | recouvrement 0 px |

## Contrôle
Build OK. `controle-gabarit` (21 pages) : **0 FAIL**, 26 WARN (phrases-copiees-accueil 10, page-pauvre 9, image-surdimensionnee 5, cliche-metier 2) — `qa/controle-revision.json`. Un débordement
horizontal (étiquettes posées sur les vignettes à 360/390) a été corrigé en cours de passe (`overflow: clip` sur le
cadre des vignettes).
