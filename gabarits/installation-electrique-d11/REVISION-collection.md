# Révision finale (revue de collection) · installation-electrique-d11 « Caché, montré »

23/12/2026. Source : section « d11 » de `data/portfolio-installation-electrique/REVUE-COLLECTION.md` (§ 7) et défauts
communs (§ 9). Vérification ciblée : `scratchpad/d11-rc/cap.mjs` (port 4561), journaux `.logs/d11rc-avant.log` et
`.logs/d11rc-apres.log`, planches `scratchpad/d11-rc/p-mobile.png` (avant 390, après 390 / 360 / 390 mouvement réduit)
et `scratchpad/d11-rc/p-paire.png` (d03 390, d11 avant, d11 après).

| # | Correction | Statut | Preuve |
|---|---|---|---|
| 1 | F2 design · hero mobile qui se lisait comme d03 (titre serif, chapô, puis photo) : ouvrir sur la paire Caché / Montré et sa poignée, pleine largeur, sur au moins la moitié du premier écran, titre dessous ou sur la couture ; bureau inchangé | **fait** | `src/styles/base.css`, bloc « Revue de collection, F2 » (< 768 px, accueil seul : `.partage--ouverture`) : le titre perd son `order: -1` et passe sous la scène, sur un filet laiton de 2 px qui prolonge la couture (le même que l'enduit des volets, dans le système). Mesures (en-tête 68 px) : **390 × 844** scène 68 → 574 px (506 px, **60 %** de l'écran ; avant 282 → 771, sous 214 px de texte), poignée à 300 px, h1 596 → 683 (dans le premier écran), chapô jusqu'à 764 ; **360 × 640** scène 68 → 444 (376 px, **59 %**), h1 466 → 552 ; mouvement réduit identique à 1 px près ; **1440** identique à l'avant (scène 68 → 594, h1 618 → 791). Débordement 0 à 360 et 390 ; hauteur de page 390 : 9 418 → 9 431 px (+0,1 %) ; 0 erreur console. Planche d03 / d11 : d03 ouvre sur la frise horaire et le titre sur fond saumon, d11 sur la paire photo et la poignée ; la paire n'est plus superposable. |

## Défauts communs (§ 9) qui concernent d11

- **1 photos d'ouverture en double** : d11 non cité (paires d01 / d03, d09 / d14). Rien à faire.
- **2 survols en couleur seule** : d11 n'est pas dans la liste ; ses boutons ont déjà un aplat qui balaie depuis la
  gauche (`.btn`, `background-size`, base.css l. 39). Rien à faire.
- **3 interlettrage négatif des display** : h1 / h2 d'Erode à -0,01 em (base.css l. 9), sous la limite de -0,02 em.
  Rien à faire.
- **4 aperçus périmés** : le bureau est inchangé, `apercu.png` reste juste ; la clôture les régénère de toute façon.
- **5, 6, 7** : galerie, notes, forfaits : hors gabarit.

## Reste pour la suite

- Planche complète des 15 heros mobiles et bureau (contrôle de la revue) : à rejouer par la clôture / la revue
  suivante, une paire corrigée pouvant en créer une autre.
- Build : `pnpm build:site gabarits/installation-electrique-d11` OK (24 pages). Rien n'est commité.
