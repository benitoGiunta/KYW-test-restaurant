# Contrôle (QA section-layout-systems + design-imagery-photography)

Captures pleine page à 390 et 1440 px des 4 pages (script Playwright hors dépôt), passe v1 puis **une** correction (v2), puis vérification en `prefers-reduced-motion: reduce`.

## Motifs rendus vs plan (`04-plan-sections.md`)

| Page | Motifs rendus (ordre) | Conforme |
|---|---|---|
| Accueil | fond perdu + prose → split ledger sous frise → spread arche + liste → index typographique → diptyque asymétrique → citations en escalier → bande de nuit | oui |
| Carte | bande photo → en-tête + chapô → note en deux colonnes → index collant + registre (à partager, entrées, salades) → plate + registre (viandes) → matrice (tartares) → registre (burgers, poissons, pâtes) → rangées groupées (bambins, accompagnements) → plate + registre (desserts) → registre (glaces, crêpes) → registre une colonne (boissons) → bande de nuit | oui, avec un écart : le registre revient 3 fois de suite en début de carte (à partager, entrées, salades), dans un seul motif continu ; la rupture arrive avec la plate des viandes |
| La maison | fond perdu + légende → spread inversé (prose + arche) → timeline → spread (arche + ledger) → media slab → liste d'articles → bande de nuit | oui |
| Infos | plate cadrée + titre → affiche typographique (demi-lune dessinée) → split ledger → rangées groupées → bande de nuit | oui |

Aucune carte arrondie, aucune rangée de cartes, aucun compteur, aucun numéro de section.

## Photo

| Contrôle | Résultat |
|---|---|
| Ratios | 3 : fond perdu (héros), arche 2:3, 3:2 (+ 16:9 cadré pour la façade de jour, qui est son ratio natif) |
| Un héros par page, jamais deux fois le même | 08 / 05 / 10 / 01 : oui |
| Photo répétée sur une page | aucune (03 apparaît sur l'accueil et sur la maison, jamais deux fois sur la même page, jamais en héros) |
| Agrandissement (largeur rendue ≤ native / 1,2) | aucun dépassement mesuré : max 1440/2000 (08, 05), 1440/1707 (10), 742/1067 (01 à 1440), 872/1000 (02), 760/954 (03) |
| Point focal 1440 | v1 : le logotype du héros d'accueil chevauchait la demi-lune allumée → **corrigé** (logotype ramené à 400 px dans la zone sombre) |
| Point focal 390 | v1 : le texte couvrait la façade → **corrigé** (photo 62svh, texte sous la photo sur fond acier, voile court) |
| Voile sous texte | uniquement héros d'accueil ; texte blanc sur voile acier 0,82 et zone de parking sombre |
| Débordement horizontal | v1 : carte et maison à 390 (grille d'en-tête de 12 colonnes à 48 px de gouttière, sommaire défilant) et infos à 1440 (titre de plaque) → **corrigé**, v2 : aucun sur 8 vues |
| Mouvement réduit | 8 vues sans débordement, tout le contenu visible (seule animation : vitres de la demi-lune, désactivée) |
