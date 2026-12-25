# Révision final 3 · entreprise-generale-v2-d09 (suite de JURY-final3)

Build : `scripts/build-site.mjs gabarits/entreprise-generale-v2-d09` OK. `qa/controle-revision.json` : **0 FAIL**, 19 WARN
(page-pauvre 16, phrases-copiees-accueil 2 au lieu de 10, cliche-metier 1). Mesures : Playwright (`launch` de browser.mjs),
port 6336, scratchpad `entreprise-generale-v2-d09r3/` ; accueil à 1440, 1024, 390, 360, mouvement normal (défilement 0,
110, 400 px, 1,3 s de pose) et réduit ; scrollWidth = largeur d'écran sur 5 pages à 360, 390 et 1440.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 10, 1 | F0/F1 | Téléphone : volets chassés hors champ | FAIT | Sous 768 px le premier écran garde le triptyque 1:2:1 (rangée 6:5), volets articulés à la jonction, repliés sur le centre au départ. À plat, 390 : g 16-106, centre 106-284, d 284-374 px (360 : 16-98 / 98-262 / 262-344) ; mouvement réduit identique. Trois légendes visibles. |
| 11 | F1 | Revers écrasés, sens opposés, corps différents | FAIT | Libellé court (« Pavage et dallage », « Terrasse en pierre »), un seul sens (rotation du volet gauche retirée), un corps commun calculé sur le plus long, départ à 45° au lieu de 60° (revers à cos 45° au lieu de cos 60°). Capture 390 et 1440 au défilement 0. |
| 12, 6 | F1/F3 | « Ouvrir les volets » affiché volets ouverts | FAIT | Classe `trip--avance` posée dès mi-course : bouton `hidden` à 400 px de défilement aux quatre largeurs, visible au départ. |
| 13, 5 | F1/F3 | Aplat vide sous le premier écran | FAIT | Épinglage retiré (cause de la réserve) ; ouverture sur 30 % de fenêtre (160-280 px) depuis le défilement 0. Écart bas du triptyque → section « Deux voies » : 54 px (1440), 46 (1024), 51 (390), 47 (360). |
| 14, 8 | F1/F3 | « La fiche » recolle les légendes | FAIT | Trois lignes : Travaux réalisés (services rattachés), Étapes en photo (avant travaux compris), Résultat (sujet de la photo la plus avancée). La demande du client n'est pas au dossier (déjà dans a-demander-au-client.md) : non écrite. |
| 2 | F1 | Triptyques mêlant des chantiers sans titre | FAIT | Quand les trois photos ne viennent pas d'une même réalisation, chaque légende porte le titre de la sienne (`.trip__chantier`). Ex. accueil : « … · Abords et marches en pierre bleue », « … · Terrasses et allées en pierre bleue ». |
| 15 | F2 | Mouvement réduit : photos collées au titre | FAIT | `padding-top: clamp(1.25rem, 3vw, 2.5rem)` hors `.motion` : écart bas des boutons → haut des photos 40 px (1440), 31 (1024), 20 (390). |
| 3, 16 | F2 | Index et fiches sans le geste du volet | FAIT | /realisations/ : une rangée par réalisation (texte, puis son triptyque qui s'ouvre au défilement ; vignette si pas trois photos d'un même service), filtre gardé. Fiches avec photo « avant travaux » : triptyque avant / pendant / après entrouvert qui s'ouvre au défilement. Entreprise et zone : non repris (pas de jeu de trois photos qui y raconte quelque chose). |
| 4, 20 | F2 | Lamelles à 390 hors premier écran | FAIT | Sous 768 px, sections de l'accueil, tête de service, ouvrages, index : retable à prédelle à plat (centre pleine largeur 2:1, les deux volets côte à côte dessous, 4:3, chacun la moitié de la largeur) ; légendes « En haut / En bas à gauche / En bas à droite ». Hauteur de l'accueil à 390 : 11 130 px. |
| 22 | F3 | Ordre des légendes au téléphone | FAIT | Ordre du DOM rétabli au premier écran : À gauche, Au centre, À droite. |
| 7 | F3 | Légendes des photos encore cachées | FAIT | Légendes des volets voilées (`clip-path`) jusqu'à mi-course : « voile,vue,voile » au départ, « vue,vue,vue » à plat. |
| 19 | F2 | Photos répétées sur une page de service | FAIT | Un ouvrage dont le triptyque reprendrait une photo de tête montre seulement ses autres photos. phrases-copiees-accueil : 10 → 2. |
| 23 | F3 | Triptyques calés à gauche (services) | FAIT | `margin-inline: auto` sur les triptyques de la page service. |
| 21 | F2 | Usage du nom et du téléphone | FAIT (partiel) | Ligne sous le formulaire de /devis/ : usage (rappel au sujet du projet) et destinataire, lien vers /entreprise/ (données officielles). Aucune page de confidentialité au dossier ni au socle : lien vers elle non posé, ajouté à demander. |
| 17 | F2 | Photo centrale floue, vues sombres | NON FAIT | Budget de la passe ; la photo centrale terrasse-02 reste floue (à remplacer par une autre vue d'aménagement extérieur, ou à demander en meilleure définition). |
| 18, 9 | F2/F3 | Zone sans carte, entreprise sans photo, engagements génériques | NON FAIT | Aucune commune de chantier ni portrait au dossier (consigne : aucun visage) ; engagements non réécrits faute de faits vérifiables. Schéma des provinces possible en finition. |

`apercu.png` recopié (haut d'accueil changé : volets repliés à 45°). `dist/` non commité (rôle clôture).
