# Brasserie 126 · direction (raw-skills, phase 1)

Démarche `website-art-direction` appliquée sans arrêt pour validation (le prompt interdit les questions : choix motivé ci-dessous).

## Cadre et limites de la preuve
- Pages : accueil, carte, maison (esprit du lieu), infos, 404. Public : clientèle de Jambes et Namur, familles, tablées du midi.
- Preuves visuelles : **une seule photo** (`photos/01-plat-charcuterie-verre-vin.jpg`, 851 × 315, qualité 2) ; captures du site actuel (`site-actuel/desktop-haut.png`, `mobile-haut.png`).
- Faits : `donnees.json` uniquement. Aucune carte, aucun prix, aucune note publique, aucun avis.
- Champs incertains écartés (R14) : soirées au chalet (« à confirmer »), noms complets des exploitants (« rapprochement à confirmer »), cuisine non-stop 14 h 30 – 18 h (contredit les horaires, fermés entre 14 h 30 et 18 h), situation juridique (non affichée, elle ne change ni les horaires ni le contact publiés).

## Audit du site actuel
Observations :
- One-page Resto1Click : héros scindé, fond nuit `#10101c`, accent rose, « BRASSERIE 126 » en grotesque géométrique grasse (Poppins), photo 851 px agrandie plein écran, donc floue.
- Un seul paragraphe tient tout le discours (maison de maître, terrasse, cuisine ouverte, viandes grillées, poisson le vendredi).
- Aucun prix ni carte ; contact et horaires lisibles.

Hypothèses de design :
- Le nom est le numéro de la maison (n° 126 de l'avenue) : c'est l'identité la plus singulière disponible, et elle est vraie par l'adresse.
- La photo ne supporte pas plus de 567 px d'affichage : le site doit tenir par la typographie et le dessin, la photo reste un médaillon.
- Le rose du site actuel ne vient pas du lieu ; le rouge vin et le bois de la photo, si.

## Trois directions (chacune sur un objet réel nommé)
1. **La plaque du 126** (objet : le numéro de la maison, `donnees.json` adresse.numero = nom ; enseigne « BRASSERIE 126 » de `site-actuel/desktop-haut.png`). La plaque émaillée de façade et la porte de la maison de maître (imposte en demi-lune au-dessus) deviennent le système : plaque, imposte, enfilade des pièces de la rue à la terrasse. Impossible à transposer : aucun autre lieu ne s'appelle par son numéro de rue dans une maison de maître rénovée par ses exploitants.
2. **La planche** (objet : la planche de bois ronde de charcuterie, `photos/01-plat-charcuterie-verre-vin.jpg`). Cercles de bois, cernes, masques ronds. Écartée : une planche apéritive vaut pour toute brasserie (critère de singularité), et la seule photo devrait être répétée.
3. **Le verre de rouge** (objet : le verre à pied, même photo). Silhouette de verre en masque, palette vin. Écartée : objet générique, système pauvre (un masque, pas trois composants), carte sans ancrage.

## Choix
| Critère | 1 Plaque 126 | 2 Planche | 3 Verre |
|---|---|---|---|
| Singularité | forte (nom = adresse) | faible | faible |
| Faisabilité avec une photo | bonne (typographie + dessin) | moyenne | moyenne |
| Lisibilité de la carte | ardoise en imposte, 5 lignes | bonne | bonne |
| Système de composants (R1) | plaque, imposte, enfilade, corniche | cercles seulement | masque seulement |

**Retenue : 1, « La plaque du 126 ».** Concept en une phrase : *on entre au 126 comme dans une maison : plaque, porte, puis les pièces en enfilade jusqu'à la terrasse.*

Objet directeur : la plaque du numéro 126 et la porte à imposte de la maison de maître. Fichiers à l'appui : `site-actuel/desktop-haut.png` (enseigne, numéro) ; la forme de la porte est une hypothèse de type (maison de maître namuroise), dessinée et non photographiée, notée comme telle.

Refero : non téléchargé dans cette phase (budget de réponses) ; l'exécution suit les principes de DESIGN.md.
