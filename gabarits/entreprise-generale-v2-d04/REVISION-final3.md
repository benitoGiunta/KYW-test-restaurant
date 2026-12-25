# Révision final 3 — entreprise-generale-v2-d04

Verdict recopié dans `JURY-final3.md`. Build OK (`scripts/build-site.mjs`). Contrôle : voir la fin du fichier.
Preuves : scratchpad `entreprise-generale-v2-d04-final3/` (m2.mjs, planches M1.png et M2.png, captures 1440 / 1024 / 390, normal et réduit).

## Corrections

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F2 contenu | Grange : titres sans « après » ni « fin » | Fait : accueil « Une grange, trois vues du chantier », fiche « Trois vues du chantier » ; 3e étape « Dernière vue » (transformation-03 est `en_cours`) | grep dist : plus de « du début à la fin » ni « Avant, pendant, après » |
| 2 | F2 design | Séquence de la grange : petite photo, fond nu ; « Les travaux » à deux liens | Fait : triptyque (n° 13) ; bloc de la fiche renommé « Le chantier », avec « Services » et « Postes du chantier » (table POSTES, `postesDe`) | M1.png |
| 3 | F2 créativité | Services : photo identique aux cinq positions | Fait : effet retiré sur les services (`Cartes suivi={false}`, face non collante) | cartes-cn.png |
| 4 | F2 contenu | Terrasses et allées : tête en bois composite | Fait : `TETES` → terrasse-03 (terrasse dallée) ; /realisations/ ouvre désormais sur terrasse-01 | m2 : tête terrasse-03 |
| 5 | F2 contenu | Engagements absents de /entreprise/ | Fait : section « Nos engagements » (textes du client) sur /entreprise/ | M2.png |
| 6 | F2 contenu | « 10 métiers » | Fait : nombre retiré (« ses accès à la profession, inscrits au registre, vont du gros œuvre au carrelage ») | grep dist « métiers du bâtiment » : 0 |
| 7 | F3 design | Vide sous la photo des services (accueil) | Non fait (F3, réserve de la face collante au défilement des six cartes) | — |
| 8 | F3 design | « Les travaux » redit par « LES TRAVAUX » | Fait : titre « Le chantier » quand il n'y a qu'un temps, libellé « Services » | — |
| 9 | F3 contenu | /realisations/ vues en cours sans statut ; « Avant travaux » redit dans la légende de la grange | Partiel : légende du triptyque sans « Avant travaux : » ; statut de la grille non touché | M1.png |
| 10 | F3 contenu | /devis/ « Vos travaux, et où. » | Fait : « Décrivez les travaux et la commune du chantier. » | — |
| 11 | F3 design | /zone/ sans visuel | Fait : schéma SVG sans échelle (Malonne et environs au centre, Brabant wallon au nord, Hainaut à l'ouest, province de Namur autour), légendé « Schéma sans échelle » ; textes ≥ 12 px à 360 | M2.png, controle /zone/ 0 FAIL |
| 12 | F1 design | Photo de tête rétrécie entre deux marges brunes à 1440 | Fait : tête dans `.enveloppe`, de la marge gauche à la marge droite (24 + 1392 px à 1440, x = x du h1), cover, hauteur clamp(16rem, 54svh, 34rem) ; bornée par `largeur_max` (neuf-01 : 1200 px, collée à gauche) ; 390 : pleine largeur | m2 : `24+1392x486` sur /realisations/, annexe-brique-foncee, terrasses, garage |
| 13 | F1 créativité | Avant / pendant / après : une petite photo à la fois | Fait : `Sequence.astro` réécrit en triptyque, trois photos 4/5 de même taille (441×551 à 1440, 358×448 à 390, sous `largeur_max` 500), étape du milieu décalée ; deuxième signature : `data-motion="triptyque"` (gsap, scrub) : les volets montent de hauteurs décalées, rotation ±1,6° et se dévoilent du bas l'un après l'autre (graviter) | M1.png (normal après la pose = réduit) |
| 14 | F1 usabilité | Mouvement réduit : deux étapes grisées, une photo | Fait : triptyque statique, trois photos et textes en pleine encre (aucune opacité réduite) | acc-trip-1440r.png |
| 15 | F1 contenu | « Un nom, une équipe » sans personne | Partiel : photo des deux ouvriers sur les fondations (garage-piscine-04) à la place de la façade bâchée ; aucun portrait au dossier → `a-demander-au-client.md` | top_entreprise_1440.png |
| 16 | F1 contenu | Fiches : demande, contrainte, solution, commune, durée, surface | Non fait pour ces données (`null`, et le cahier interdit commune, durée, surface) ; ajout réel : « Postes du chantier » (postes des services que la fiche montre) ; demandes ajoutées à `a-demander-au-client.md` | — |
| 17 | F2 design | « Avant d'ouvrir le chantier » seul dans un écran vide | Fait : conseil placé sous la photo de « Ce qui est compris » (services) | cartes-cn.png |
| 18 | F2 design | « Mêmes travaux » et « Chantier suivant » en pastilles | Fait : vignettes 4/3 avec titre ; chantier suivant en grande image (16/10, 7 colonnes) + titre en grand | suite-garage.png |
| 19 | F2 design | En-tête sur le toit (accueil) | Fait : recadrage `50% 14%` (toit et ciel sous l'en-tête) | acc-top-1440.png |
| 20 | F2 usabilité | Ligne métier légère, bouton perdu | Fait : « Extensions et annexes à Malonne » en Archivo 800 (clamp 1,6–3,1 rem), bouton aligné dessous à gauche ; bas du bouton 864 px à 1440×900, 638 px à 390×844 | m2 |
| 21 | F2 contenu | Cinq valeurs génériques sur l'accueil | Fait : remplacées par trois faits des données (fondateur bachelier présent sur chantier ; deux ouvriers qualifiés et un apprenti ; inscription BCE) ; les engagements passent sur /entreprise/ | — |
| 22 | F2 contenu | La piscine partout | Fait : tête de Construction neuve = maison en brique (neuf-01) ; photo des services de l'accueil = volume neuf en brique claire (exterieur-08) ; Garage et piscine garde la piscine (aucun garage fini au dossier → demandé) | M2.png |
| 23 | F2 technique | Épinglage de 17vh imperceptible | Fait : supprimé sur les services (n° 3) | — |
| 24 | F2 contenu | Surtitre « LES TRAVAUX » ; 3e étape « Après » | Surtitre retiré (n° 8) ; « Après » non appliqué : la dernière vue est `en_cours` (abords en terre), conflit avec la correction n° 1 du verdict, qui prime | — |
| 25 | F2 design | /zone/ sans schéma | Fait (n° 11) | — |
| 26 | F3 design | Point final seul à la ligne | Fait : dernier lien et point dans un `span.nowrap` | — |
| 27 | F3 contenu | Liens en minuscules ; légendes qui répètent l'étape | Fait : noms des services avec leur capitale ; « Avant travaux : » retiré des légendes du triptyque | — |

## Contrôle
- `controle-gabarit` (port 6326) : **21 pages, 0 FAIL, 18 WARN** (page-pauvre 15, cliche-metier 3, justifiés comme avant) → `qa/controle-revision.json`.
- FAIL intermédiaire corrigé : texte-trop-petit sur /zone/ à 390 (étiquettes du schéma à 9,6 px) → corps 21/24 px dans le viewBox 560, ≥ 12 px à 360.
- Mesures (m2.mjs) : aucun débordement (scrollWidth = largeur) à 1440, 1024, 390 sur 9 pages ; tête x = h1 x à 1440 et 1024.
- `apercu.png` recopié (haut de l'accueil changé : ligne métier, bouton, recadrage).

## Non faits, et pourquoi
- n° 7 et statut des vues de la grille (F3) : hors coût d'une ligne.
- n° 15, 16, 22 (part données) : portrait, demande, contrainte, commune, durée, surface, garage fini absents (`null`) ; ajoutés à `data/portfolio-entreprise-generale-v2/client/a-demander-au-client.md`.
- n° 24 « Après » : la donnée (`phase: en_cours`, abords en terre) l'interdit ; la correction n° 1 du verdict dit l'inverse et prime.
