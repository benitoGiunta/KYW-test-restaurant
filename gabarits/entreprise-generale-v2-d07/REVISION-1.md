# REVISION-1 · entreprise-generale-v2-d07 « Maison en coupe »

Verdict d'entrée : A_REVISER (note stricte 6,5). Build OK ; `controle-gabarit` : **0 FAIL**, 19 WARN
(`qa/controle-revision.json` : page-pauvre 14, phrases-copiees-accueil 3, cliche-metier 2). Preuves : captures et
mesures Playwright dans le scratchpad `entreprise-generale-v2-d07-r1` (script `cap.mjs`), port 6332.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|------|-----------|------|-------------------|
| 1 | F1 | Terrasse 5 / Annexe 6, annexe à 100 % | fait | `data/parties.ts` ; mesure 1440 : 0 % toiture, 50 % intérieur, 100 % annexe |
| 2 | F2 | Casse des inclus (EPDM, Eternit, WC) | fait | `toLowerCase` retiré dans `realisations/[slug].astro` |
| 3 | F2 | « Avant travaux … chantier en cours » | fait | `etatPhoto` : « Avant travaux » prime, plus jamais suivi de « en cours » |
| 4 | F2 | Panneau : trois vignettes, légendes longues | fait | deux photos 4:3 en 2 colonnes, légende courte, 5 inclus au plus ; panneau 394 × 679 px à 1440×900 |
| 5 | F3 | Tabulation des zones dans l'ordre de peinture | fait | zones du SVG en `tabindex=-1` ; la rangée de boutons numérotés (1 → 6) porte le clavier |
| 6 | F3 | « Services » mène à l'accueil | fait | lien vers `/#parties` : six services en grandes photos |
| 7 | F3 | « province de … » sans majuscule | fait | majuscule initiale à l'affichage (zone) |
| 8 | F1 | Dessin zoomé et coupé sur les pages service | fait | prop `zoom` plus utilisée : maison entière, partie remplie, pastilles, sur l'aplat teinté |
| 9 | F1 | Photos de tailles inégales (« Sur nos chantiers ») | fait | même cadre et ratio pour toute la grille (`max-width: none`, auto-fit), sources < 800 px écartées ; rénovation 659/659 px |
| 10 | F1 | Légendes = descriptions d'image | fait | légende courte « ÉTAT + ouvrage » (`legendeCourte`) ; le sujet complet reste dans l'alt |
| 11 | F1 | Mobile : boutons sur 3-4 lignes, fiche hors écran | fait | grille 3 × 2 (libellés courts, 93 px) ; après toucher : titre de la fiche à y = 327 (390), 235 (360), 583 (768) |
| 12 | F1 | Réalisations 1440 : petites photos, couvertures faibles | fait | grille auto-fit 22rem, fiche seule en photo | texte, couvertures choisies (grange rénovée, salle de bain entière, piscine…), photos éclaircies (`brightness 1.07`) |
| 13 | F1 | Plus de photo après la section épinglée | fait | « Sur nos chantiers, partie par partie » : six grandes photos (une par partie, hors panneaux) |
| 14 | F2 | Réalisations : demande, commune, durée, état | partiel | état ajouté (vues terminées / chantier ouvert) ; commune, durée et demande sont `null` au dossier : non inventées, déjà dans `client/a-demander-au-client.md` (point 7) |
| 15 | F2 | Bandeau, bouton, pastille restent verts ; verts voisins | fait | bandeau = aplat sur encre, bouton et pastille à l'aplat ; toiture → lichen #C4BD8C, annexe → lavande #B6A8D0 ; vert réservé à l'action |
| 16 | F2 | Boutons et fiche bougent pendant l'épinglage | fait | grille fixe sans changement de graisse ; panneaux en `align-self: stretch` ; x des boutons et boîte du panneau identiques à 0/50/100 % |
| 17 | F2 | Titre petit, fiche de texte minuscule | fait | colonnes 4/5/4, h1 33 → 51 px à 1440 ; deux photos plus grandes |
| 18 | F2 | Entreprise sans visage ni chantier | partiel | « L'équipe sur les chantiers » (trois photos d'ouvriers au travail) ; registre et capacités déplacés en bas ; aucun portrait au dossier (point 16 de la liste client) |
| 19 | F2 | Devis : formulaire hors écran, dessin sans couleur | fait | dessin | formulaire dès 900 px (dessin collant), partie choisie colorée, phrase qui dit que le dessin remplit « Type de travaux » |
| 20 | F2 | Concept arrêté après l'accueil | fait | réalisations filtrées par le dessin et les boutons, devis qui emporte `?partie=` ; services et 404 par les six parties |
| 21 | F2 | Quatre catégories au lieu de six parties | fait | six groupes numérotés et colorés (filet d'aplat), une fiche par partie dominante |
| 22 | F2 | Carte de zone grossière | fait | carte au trait : Sambre et Meuse, Namur au confluent, Malonne (siège), Charleroi, Wavre, Gembloux, Andenne, Dinant, limites en tirets ; étiquettes à halo, 0 chevauchement (contrôle) |
| 23 | F3 | Capacité BCE en tête des services | fait | retirée des services (reste sur Entreprise) |
| 24 | F3 | Vignettes au même titre dans une fiche | fait | panneaux en `titre={false}` : plus de titre de réalisation répété |
| 25 | F3 | En-tête 390 tassé ; 404 à quatre boutons | partiel | 404 : une action principale + un lien de retour ; en-tête du socle non modifié (garantie d'une rangée) |

Signature : l'idée est renforcée sans changer de direction (la couleur de la partie suit le visiteur de l'accueil aux
réalisations et au devis). `apercu.png` recopié (haut de l'accueil changé).
