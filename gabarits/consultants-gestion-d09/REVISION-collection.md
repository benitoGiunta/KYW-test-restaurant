# Révision finale · consultants-gestion-d09 (revue de collection, 25/12/2026)

Entrée : section « d09 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md` (2 F0, 2 F1) et points 1 à 3 de
`jury/p3/CRITIQUE.md` qu'elle reprend. Preuves : `/tmp/claude-0/s/467410499116/scratchpad/consultants-gestion-rc-d09/`
(`entete.mjs`, `marge.mjs`, `pivot.mjs`, `reduit.mjs`, `planche-marge.png`, `planche-pivot.png`).

| Correction | Fait | Preuve |
|---|---|---|
| F0 contenu : supprimer « , chiffre déclaré par le cabinet » (accueil) | Fait : `index.astro`, la ligne finit au libellé de la donnée (« 23 transactions M&A réalisées, classement FUSACQ 2025 (top 20 …). »). La source reste dans `donnees.json`. | `grep -rl "chiffre déclaré" dist/gabarits/consultants-gestion-d09/` : 0 fichier |
| F0 technique : à 1024, « Demander un entretien » coupé, « Études de cas » sur 2-3 lignes | Fait dans `marge.css` (le socle `EnTete.astro` / `base.css` est intact) : liens en `nowrap` ; de 1024 à 1279 px, le lien « Accueil » s'efface (le logo y mène), le téléphone passe à « Appeler » (`entete__court`, même lien `tel:`), écarts de 1,25 rem. Les liens restent en ligne, sans bouton Menu (garantie du socle). | `entete.mjs`, 6 pages (accueil, cabinet, études de cas, 404, reporting, contact) × 1024/1100/1280/1440 : avant 12 KO (action à droite 1040 > 1024, scrollWidth 1040 ; « Études de cas » sur 2 lignes à 1024 et 1100) ; après 24/24 ok (action à droite 996 à 1024, 0 lien sur 2 lignes, 0 chevauchement, scrollWidth = largeur) |
| F1 design : mot de marge d'une seule couleur sur deux fonds (« REPORTING » violet sur aubergine) | Fait : le script de `PageMarge` peint le mot en tranches à la frontière même de chaque section (dégradé à arrêts francs, `background-clip: text`, couleur du nom propre au ton de chaque section : encre sur ivoire, violet sur lilas, violet clair sur prune et nuit, papier sur violet). Le compteur (`02/03`) prend la couleur de la section qu'il longe, la jauge est peinte en tranches comme le mot. Hors pivot de l'accueil ; sans JS, couleur unique comme avant. | `marge.mjs` : limite de chaque section posée au milieu du mot, reporting, cabinet, cession × 1440/1024/390/360 : chaque tranche a la couleur de sa section, contraste tranche/fond ≥ 5,2:1 partout (avant : 1,88:1, violet #6B3FA0 sur prune #3A2346) ; compteur ≥ 5,2:1 ; `planche-marge.png` (coupure nette au pixel de la frontière). Mouvement réduit (accueil) : mot en tranches, 0 erreur JS |
| F1 créativité : le geste finit sur un « CLOSING » délavé | Fait (`motion/gsap.ts`) : le fondu de fin de course est supprimé ; le mot est posé aux trois quarts de la course (`D` = 0,78 bureau, 0,7 mobile ; course allongée de 170 à 190 svh, 135 à 150 svh en mobile, vitesse du geste inchangée), le dernier quart tient la scène composée ; une fois posé, le mot passe la main à sa copie `.entretien__nom` (même place, même taille, violet clair plein, opacité 1), qui part avec la scène comme un titre. Couleur gardée dans le système (violet clair = accent sur sombre), calage sur la colonne du titre et des boutons inchangé. | `pivot.mjs` à 1440/1280/1024/768/390/360 : à la passation, boîte du mot = boîte de la copie à 1 px près (ex. 1440 : 352-1373 × 255-571 contre 352-1373 × 255-571) ; mot posé et immobile de 80 à 100 % de la course ; à 125 %, copie visible et opaque, qui remonte avec la scène ; 0 point du mot sur le texte, scrollWidth = largeur, 0 erreur JS ; `planche-pivot.png` |

## Fin
- Build OK ; `controle-gabarit` : **0 FAIL, 0 WARN** (`qa/controle-revision.json`, 15 pages).
- `apercu.png` non recopié : le haut de l'accueil à 1440 est inchangé (l'en-tête ne change qu'entre 1024 et 1279 px).
- Piège rencontré : le `padding` horizontal ajouté au mot pour le détourage (`est-tranche`) faussait la mesure de
  `offsetWidth` du pivot (mot posé à 92 % de la copie) ; règle restreinte à `:not(.est-pivot)`, consigné dans
  `agents/lecons/portfolio-revision.md`.
- Serveur 5496 arrêté. Rien n'est commité.
