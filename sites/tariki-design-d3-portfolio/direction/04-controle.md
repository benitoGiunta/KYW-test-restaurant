# Contrôle (QA section-layout-systems + design-imagery-photography), sur captures 390 et 1440

## Motifs rendus (relevés par script sur le HTML construit, `data-motif` de chaque section) = plan

| Page | Plan | Rendu |
|---|---|---|
| Accueil | spread, ledger, séquence, phrase-affiche, matrice | editorial-spread, ledger, sequence, phrase-affiche, matrice |
| Carte | plaque graphique, ledger, split ledger/séquence, ligne d'action | plaque-graphique, ledger, split-ledger-sequence, ligne-action |
| Chemin | artifact plate, ligne de route, ledger, bande média + prose, citation | artifact-plate, ligne-de-route, ledger, bande-media-prose, citation |
| Infos | affiche d'adresse, matrice, ledger d'actions, ligne d'action | affiche-adresse, matrice, ledger-actions, ligne-action |

Aucun motif trois fois de suite ; aucune rangée de cartes. Débordement horizontal : 0 px sur les 8 captures.

## Photo

- Ratios : 16:9 (braises ≥ 700 px), 4:5 (braises < 700 px), 1:1 (feu de camp). Rien d'autre.
- Point focal : bûche incandescente visible et centrée à 390 (recadrage 4:5) et à 1440 (16:9, `object-position: 52% 50%`).
- Voile sous texte : légende de l'accueil et bande « Autour du feu » (dégradé braise 0,82 à 0,86 en pied).
- Aucune image agrandie : largeurs rendues ≤ native / 1,2 (braises 784 et 1225 px ≤ 1600 ; 4:5 390 ≤ 720 ; feu 390 et 520 ≤ 853 ; logo 104 et 150 ≤ 342).
- Une photo au plus une fois par page ; braises en héros seulement sur l'accueil (soutien sur Chemin), feu de camp en héros seulement sur Chemin.

## Correction (une passe)

Défauts vus : flamme de la carte sous le texte d'intro à 390 px ; repères de coupe horizontaux masqués par un `overflow` ; formule à trois colonnes trop étroite dans le split de la carte ; « ou » soulignés avec leur espace ; heures coupées en fin de ligne ; flèche soulignée avec « Belgique ». Tous corrigés, captures refaites.
