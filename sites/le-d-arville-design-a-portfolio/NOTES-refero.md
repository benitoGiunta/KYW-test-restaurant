# Notes Refero (approche A) — Le D'Arville

Mode : **sans MCP** (pas de serveur Refero) → recherche sur les références embarquées de la skill
(`anti-ai-slop.md`, `typography.md`, `color.md`, `visual-workflow.md`) + matière réelle :
22 photos (`photos/index.json`), données (`donnees.json`, `dossier.md`), captures du site actuel
(logo « b » orange, fond blanc, accent orange). Aucune recherche styles/screens/flows live possible :
ce manque est assumé, la piste est verrouillée sur les photos et la marque existante.

## 1. Brief (format de la skill)
Designing un site vitrine 4 pages pour les convives d'une table gastronomique (Wierde, Namur) sur le web (mobile d'abord pour l'accès/réservation).
Goal : réserver une table (Zenchef ou téléphone) après avoir vu la carte et le lieu.
Tone : ferme de briques vivante, généreuse, colorée (voile orange, banquette bleue, étang vert), pas un palace feutré.
Main objection/risk : « gastronomique = guindé et cher » ; heures exactes inconnues.
Must remember : la semaine de service lisible d'un coup d'œil (jours midi/soir) + les deux menus en gros chiffres.
Constraints : faits sourcés seulement, AA, reduced-motion, Astro statique, pied KYW.
Research needed : styles (direction visuelle) ; pas de flow (réservation externe Zenchef).
Path : direct build verrouillé (pas de génération d'image : vraies photos disponibles).

## 2. Directions envisagées (écrites, pas d'outil image)
1. **Image-led « ferme en couleur »** — photos plein cadre, grotesque à largeur variable (condensé pour l'affiche), fond blanc net, orange marque réservé à l'action, bleu nuit de la banquette pour une seule bande « menus ». → **retenue**.
2. Calme éditorial crème + serif italique — **rejetée** (tell #4 anti-slop ; les photos sont saturées, HDR, pas feutrées).
3. Sombre luxe or/noir — **rejetée** (tell #3 dark par défaut ; contredit la terrasse ensoleillée).

## 3. Verrou de références
- Primary direction : affiche/carnet de service image-led, tirée des photos du lieu et de la marque actuelle (blanc + orange).
- Preserve : photos dominantes plein cadre (test image) ; typographie unique Archivo en largeurs contrastées (62 condensé pour titres, 100 pour texte) ; angles droits (rayon 0) ; prix en chiffres tabulaires.
- Borrow only : (a) bleu nuit de la banquette (photo 10) comme surface d'une seule bande par page ; (b) brique (façade) en couleur d'étiquette/numérotation uniquement.
- Role rules : orange = action (Réserver, liens d'action) et rien d'autre ; bleu nuit = surface de bande « menus » ; brique = petites étiquettes ; focus = anneau encre/blanc distinct.
- Media strategy : vraies photos (2018) via `<Picture>` AVIF/WebP ; hero 09 (bâtiment + étang) 16:9 plein cadre ; portraits 14/16 en 4:5.
- Reject : crème, serif italique, cartes à ombre, bande latérale décorative, hero texte-gauche/image-droite, emoji, indigo.
- Token commitments : fond #FCFCFA, encre #191512, encre-2 #5A524C, orange #C4460F (blanc dessus 5,1:1), nuit #16263A, brique #8A3B22, filets rgba(25,21,18,.16), rayon 0.

## 4. Registre de décisions
| Décision | Source | Rôle | Pourquoi |
|---|---|---|---|
| Fond blanc, pas crème | anti-ai-slop #4/#7 ; site actuel fond blanc | canevas | évite le centroïde « calme éditorial » |
| Orange #C4460F CTA seul | marque actuelle (logo/bouton orange) ; color.md 60/30/10 | action | une seule couleur d'action, AA avec texte blanc |
| Archivo seule, largeurs 62→100 | typography.md « one-font rule » | display/texte | distinction par largeur/graisse, pas par serif |
| Hero photo plein cadre 09 | anti-ai-slop test image ; index.json qualité 5 | média | le lieu (étang, briques) est l'argument |
| Semainier midi/soir | données horaires (jours seulement) ; « one memorable detail » | info utile | lisible en 1 s ; heures marquées « à confirmer » |
| Bande bleu nuit menus | photo 10 (banquette bleue) | surface unique | contraste fort, une seule par page |
| Prix tabulaires + filets | typography.md §10 tabular numbers | carte | colonnes de prix alignées |
| Pas de cartes | anti-ai-slop #2 | — | listes et filets à la place |
| Rayon 0 | photos briques/bois, affiche | composants | netteté, pas de « soft rounded » |

## 5. QA visuelle
Voir fin de fichier (rempli après build).

QA visuelle (1440 et 390, Playwright, 4 pages) — résultat : passé.
- Source de vérité : verrou §3. Typo Archivo 62/100 conservée, orange limité à Réserver/liens d'action, bleu nuit une bande par page (menus / chef), rayon 0, aucune carte à ombre.
- Corrigé : P2 grand vide sous les prix des menus (marge du `<p>` 8rem) ; P2 dégradé du hero renforcé pour le contraste du titre ; P3 barre d'ancres de la carte rendue statique en mobile (chevauchait l'en-tête à deux lignes).
- Restant : P3 photos 2018 très saturées (HDR) non retouchées ; heures de service absentes (semainier par jours, mention « à confirmer »).
- Pas de débordement horizontal (la barre d'ancres de la carte défile volontairement en mobile), aucun lien interne cassé.
