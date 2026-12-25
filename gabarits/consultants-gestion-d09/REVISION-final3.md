# RÉVISION final3 · consultants-gestion-d09 (25/12/2026)

Verdict recopié dans `JURY-final3.md`. Mesures : script maison (`launch` de browser.mjs) sur le build servi au port 5496.
controle-gabarit final : **0 FAIL, 0 WARN** (`qa/controle-revision.json`). `apercu.png` recopié (haut de l'accueil changé).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 6 | F1 créa | Pivot absent sous 900 px | **Fait** | `motion/gsap.ts` : en mobile, le mot quitte le bandeau, se lève à la verticale le long du bord gauche (à la hauteur libre au-dessus du titre), puis se couche et grandit jusqu'à la cible. Course 170 svh. Mesuré à 390, 360 et 768 : angle 0° → −90° (p = 0,2–0,3, mot de 362 px de haut à 390, qui remplit le vide au-dessus du titre) → 0° posé ; 0 chevauchement avec titre, texte et boutons, 0 passage sous l'en-tête, scrollWidth = largeur. Borne U corrigée pour un mot vertical posé sur la colonne de contenu. |
| 7 | F2 design | Tranche qui s'en va en fin de page | **Fait** | `PageMarge` (≥ 900 px) : la colle ne relâche plus, elle se resserre avec le dernier chapitre et le mot se range à sa mesure (`--echelle`) au lieu de s'effacer. À 100 % à 1440 : /404, /proposition, /expertises, /contact : opacité 1, colle 76..545 (pied à 545), mot entier dedans (avant : opacité 0, colle −279..545). |
| 8 | F2 design | CLOSING tranché par l'en-tête en bas de l'accueil | **Fait** | La scène du pivot laisse la place du pied (`--pied-h` mesuré) ; bloc final resserré (titre plus petit ; titre à gauche, phrase et boutons à droite à partir de 1200 × 820). À 100 % : haut du mot sous l'en-tête (77) à 1440×900 (116), 1366×768 (104), 1024×768 (116), réduit 1440 (92) et 1024 (96) ; boutons au-dessus du pied. Limite : sur les fenêtres de 768 px de haut le mot posé ne fait plus que ~50–60 px (pied de 335–350 px). |
| 9 | F2 usab. | Barre collante au filet de demi-largeur | **Fait** | Bandeau : filet plein sur toute la largeur (bord), jauge de 4 px dessinée dedans ; fond déjà opaque. En bureau, même principe sur toute la hauteur de la tranche (jauge de 6 px). |
| 10 | F2 design | « 23 transactions » coupé par le pli, droite vide | **Fait** | ≥ 1100 px : la preuve passe à droite du premier écran, chiffre en grand (jusqu'à 8 rem), filet vertical. Bas de la preuve : 829 / 900 à 1440, 691 / 768 à 1366, 665 / 720 à 1280 ; bouton principal 808, 683, 659 (requête de fenêtre basse élargie à 800 px de haut). Corrige aussi le F3 n° 2. |
| 11 | F2 contenu | Quatre expertises sans preuve | Non fait | Aucune `references[]` ni `transactions[]` ne porte évaluation, conseil financier, montage ou reporting ; un cas « lié » ou un tableau de bord serait inventé. Ajouté à `client/a-demander-au-client.md`. |
| 12 | F2 design | Études de cas uniformes | **Fait en partie** | Issue en corps `--t-l`, premier cas de chaque famille mis en tête (filet accent, nom en `--t-xl`). Secteur déjà affiché. Année non ajoutée : `annee` vaut 2026 (date de collecte) pour toutes les opérations (leçon d12). |
| 13 | F2 créa | Tranche sans vie sur les pages intérieures | **Fait en partie** | Geste commun : jauge d'avancement rendue lisible (filet plein + remplissage 6 px) et, en fin de page, le mot se range dans la tranche qui se resserre jusqu'au pied (n° 7). Pas de transition entre pages (budget). |
| 14 + 1 | F2/F3 design | Associés en 2 + 1, portraits géants au téléphone | **Fait** | 3 colonnes dès 600 px (768 : 224 px ×3 sur une rangée ; 1024 : 232 ×3 ; 1366 : 316 ×3) ; sous 600 px portrait de 7,5 rem à côté du nom (3 rangées de 160 px à 390, au lieu de 3 × 500). `sizes` mobile 120 px. |
| 2 | F3 | Phrase FUSACQ coupée au premier écran | **Fait** | Voir n° 10. |
| 3 | F3 | Mot effacé en bas de /404 et /proposition | **Fait** | Voir n° 7. |
| 4 | F3 usab. | « privés/stratégiques/institutionnels » coupé | **Fait** | /cabinet : espace sans chasse après chaque barre oblique du parcours. |
| 5 | F3 contenu | Blocs rédactionnels à valider | **Fait** | Inscrit dans `client/a-demander-au-client.md`. |
| 15 | F3 design | Formulaires natifs, explications après l'envoi | **Fait** | Listes stylées (flèche dessinée), radios et cases à l'accent ; /proposition ≥ 1200 px : explications (chèques-entreprises) en colonne latérale à filet. |
| 16 | F3 design | Liens des cartes d'équipe à hauteurs différentes | **Fait** | Cartes en colonne, « Parcours » (ou LinkedIn) poussé en bas de carte. |
| 17 | F3 usab. | Fil d'Ariane sur deux lignes au téléphone | **Fait en partie** | Dernier maillon retiré sous 600 px (le titre le porte) : une ligne. Non déplacé au-dessus du mot (le mot est la rangée de tête du h1). |
| 18 | F3 tech. | Mot fantôme au-dessus du titre (pleine page 390/360) | Non fait | Absent des vues fenêtre selon le critique : c'est le bandeau collant (caché jusqu'à `est-range`) photographié par la capture pleine page ; rien à corriger en direct. |
| 19 | F3 contenu | Adresse de Namur écrite deux fois | **Fait** | /contact : le bureau dont la rue figure déjà dans la ligne du siège n'est plus répété. |

## Fichiers
`src/components/PageMarge.astro`, `src/motion/gsap.ts`, `src/styles/marge.css`, `src/components/Portrait.astro`,
`src/pages/{index,contact,cabinet,proposition}.astro`, `src/pages/etudes-de-cas/index.astro`, `apercu.png`,
`JURY-final3.md`, `data/portfolio-consultants-gestion/client/a-demander-au-client.md`.

## Reste
- Chevauchement du pivot bureau vérifié seulement par boîtes englobantes (positifs attendus à −44° / −12°, logique de bornes inchangée en bureau) ; la preuve par quad (révision 2) n'a pas été rejouée.
- Mot posé petit sur les fenêtres de 768 px de haut (n° 8).
