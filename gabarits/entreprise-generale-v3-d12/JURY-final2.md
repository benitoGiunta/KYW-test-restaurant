# Jury final 2 — entreprise-generale-v3-d12 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.3 < 7.2","6 F0/F1 (dont 1 des règles v3)","9 F2 design/usabilité > 2"],"note_stricte":6.3,"notes":{"design":6,"usabilite":7,"creativite":6,"contenu":6},"lecture_5s":{"que_fait":"Entreprise générale à Malonne depuis 2010 : construction, rénovation et aménagements, du gros œuvre à la terrasse.","services":"Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture-isolation-façade, aménagements intérieurs, aménagements extérieurs (tous visibles sans défiler à 1440 et 1366).","contact":"Téléphone 0479 25 26 16 et bouton « Demander un devis » en tête de page, devis répété dans le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"defaut"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER** — note stricte 6.3 (< 7.2) ; 6 F0/F1 (dont 1 des règles v3) ; 9 F2 design/usabilité (> 2).
- Notes : design 6, usabilité 7, créativité 6, contenu 6. Étalon : en dessous (gabarit 6.5/6 contre 8/7).
- Grille : services visibles ok ; hiérarchie défaut ; interaction utile ok ; pages structurées ok ; finition pro défaut ; segment équilibré défaut.
- Signature image fixe : partielle.

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Correction |
|---|---|---|---|
| 1 | F2 | design | Signature partielle : la bande au centre découvre sa photo sur toute la largeur, mais garde la même hauteur (le cahier prévoyait 40 à 56 vh) et ne révèle aucun contenu nouveau, le résumé et le lien étant permanents. |
| 2 | F2 | design | Photo d'ouverture (transformation-03, vue demandée par la revue) terne : ciel gris et moitié basse en terre, gravats et sacs. Éclaircir ou recadrer le bas. |
| 3 | F2 | contenu | R11 : sur les fiches, les légendes des galeries décrivent l'image (« baies sans menuiseries, terre nue », « portique métallique rouge, étais, baie courbe en attente » sur l'annexe en brique foncée). |
| 4 | F2 | technique | Photos agrandies à 1440 : cartes de réalisations des pages services servies en 480 px pour 627×470 (annexe-05 ×1,8, renovation-03 ×1,75, terrasse-02 ×1,57) ; séquence garage-et-piscine en 800 px (×1,66). |
| 5 | F3 | contenu | Le titre « Une question fréquente » coiffe deux questions sur les six pages services. |
| 6 | F3 | contenu | Fiche annexe en brique foncée : « Le gros œuvre est terminé » (et « en U ») est déduit des photos, phrase écrite en dur dans src/data/textes.ts et absente de donnees.json. |
| 7 | F3 | usabilite | La page Rénovation montre « Combles aménagés » (aménagement intérieur) parmi « Des chantiers de ce type ». |
| 8 | F3 | design | La grange apparaît trois fois à l'accueil (héros, étape 3, carte) et les six services y sont listés deux fois (arbitrage R1) ; vide entre le filet et l'index des services à 1440. |
| 9 | F3 | design | /realisations/ remet en grande bande l'annexe en brique foncée, une coque sans menuiseries. |
| 10 | F3 | contenu | 13 pages sous 250 mots ; le bloc engagements de l'accueil reprend le devis et le chantier au lieu de la qualité du travail et de la présence sur le terrain prévues au cahier. |
| 11 | F0 | contenu | planche-services-extensions-normal-pleine.jpg (et les autres pages service) : titre « Une question fréquente » au-dessus de deux questions. Écrire « Questions fréquentes » ou accorder au nombre. |
| 12 | F1 | design | accueil-haut-1366x768.jpg : héros sous ciel gris, sol en terre et sacs de gravats. Choisir un ouvrage fini et lumineux, ou deux à trois images de types de travaux différents (annexe bois, maison en brique, terrasse). |
| 13 | F1 | contenu | planche-accueil-normal-pleine.jpg et sequence-1440x900-etape3.jpg : la même grange fait le héros, toute la section récit et une carte de réalisation ; l'étape 3 reprend la photo du héros. Sortir la grange du héros. |
| 14 | F1 | usabilite | planche-accueil-normal-pleine.jpg 390/360 et signature-1440x900.jpg : six liens de services puis six grands bandeaux des mêmes services, avec plusieurs titres géants par écran sans titre de section. Garder une seule liste en grand ; raccourcir les bandeaux ou les passer en grille compacte sous un titre. |
| 15 | F1 | design | planche-accueil-normal.jpg 768 : photo du héros centrée entre deux aplats bleus, services hors du premier écran. Recadrer pleine largeur et moins haut, ou garder deux colonnes. |
| 16 | F2 | design | planche-services-extensions-normal-pleine.jpg, -exterieur-, -interieur- : voile bleu sur toute la photo du héros, illisible. Limiter le dégradé à la zone du texte. |
| 17 | F2 | usabilite | planche-accueil-normal.jpg 390/360 : la photo occupe près de la moitié du premier écran, les services passent sous la flottaison et « Nos services » est coupé à 360. Réduire la photo à environ un tiers de la hauteur. |
| 18 | F2 | contenu | planche-services-*-normal-pleine.jpg et controle.json (page-pauvre) : « De l'échange au chantier » identique sur toutes les pages, liste de deux mots sur Extensions, pages sous 250 mots. Écrire des étapes, contraintes et exemples propres à chaque métier. |
| 19 | F2 | design | planche-realisations-garage-et-piscine-normal-pleine.jpg et planche-services-exterieur-normal-pleine.jpg : « Pendant les travaux » (une vignette), « Pour un projet semblable » et « Bon à savoir » (un seul bloc) laissent de grands vides. Élargir le bloc ou le fusionner avec la section voisine. |
| 20 | F2 | design | planche-realisations-batiment-en-pierre-normal-pleine.jpg : la catégorie en grand lien souligné sous le H1 fait un second titre. La réduire à une petite étiquette. |
| 21 | F2 | usabilite | planche-contact-normal-pleine.jpg et controle.json (formulaires) : « Préparer l'e-mail de ma demande » ne transmet rien et exige une messagerie. Proposer un envoi direct ou, à défaut, la copie du message. |
| 22 | F2 | design | planche-accueil-normal-pleine.jpg 1440 : « Sur vos travaux », deux lignes sans relief qui font remplissage. L'intégrer au bloc contact ou lui donner une vraie preuve (photo du responsable, déroulé). |
| 23 | F3 | usabilite | planche-realisations-normal-pleine.jpg 390/360 : filtres coupés au bord sans indice de défilement. Les passer à la ligne. |
| 24 | F3 | contenu | planche-accueil-normal-pleine.jpg et « À voir aussi » : libellés « Extension », « Aménagement intérieur » contre « Extensions et annexes » dans planche-realisations-normal-pleine.jpg. Utiliser un seul libellé. |
| 25 | F3 | design | signature-1366x768.jpg : le voile de l'état actif ternit une large part du bâtiment. Le resserrer derrière le texte. |
| 26 | F3 | technique | controle.json : transformation-01 servie à 1200 px pour 500 px affichés. Ajouter une taille intermédiaire dans le srcset. |
| 27 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 28 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
| 29 | F2 | contenu | R10 un segment domine la page (CRITIQUE.md) |
