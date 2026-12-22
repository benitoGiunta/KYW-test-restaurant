# Révision 1 : entreprise-generale-d15-maison-par-maison (Maison par maison)

Entrée : `JURY-1.md` (7,2 critique, A_REVISER, 0 F0, 2 F1, 3 F2, 4 F3). Tout est fait **dans le système** de la
direction (kraft, papier, Boska/Synonym, bleu de Prusse, verbe « feuilleter ») : pas de nouvel effet hors vocabulaire.

Preuves : `/tmp/claude-0/s/467410499116/scratchpad/rev/out/` (captures 1440 × 900 et 390 × 844, images de transition à
380 ms et à la fin), planches `…/rev/vt.png`, `…/rev/pages.png`, `…/rev/mobile.png` ; mesures Playwright dans
`.logs/d15-rev1-verif.log` (script `…/rev/verif.mjs`, serveur port 4531 arrêté). Build : `.logs/d15-rev1-build.log`
(exit 0, 13 pages).

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F1 créativité : transition signature invisible | **fait** | « Feuilleter » : au clic sur une couverture (sommaire, rangées, « Lire le numéro » de la une, « Tourner la page »), `motion/setup.ts` nomme la photo et le titre cliqués (`feuille-photo`, `feuille-titre`), puis la couverture et le h1 d'ouverture de l'article après le swap ; la photo s'agrandit jusqu'au hero (0,8 s, 0,9 s avec la page tournée qui glisse toujours depuis la droite), le titre la suit en fondu enchaîné, la page autour s'efface puis revient. Un seul élément par nom et par page, noms retirés à l'arrivée. Reduced motion : aucun nom posé, fondu court seul. | `verif.log` : `vtUne`, `vtSommaire` → `sens: feuillete`, noms posés sur `une__titre` et `couverture__cadre` de l'arrivée, groupe 0,8 s ; `vtTournee` → `sens: tournee`, groupe 0,9 s ; `vtReduit` → `fondu`, aucun nom ; `nomsRestants: 0`. Images `une-vt-380.png`, `sommaire-vt-380.png`, `tournee-vt-380.png` : la photo en vol entre la couverture et le hero. |
| 2 | F1 design : Services, Contact, L'entreprise hors magazine | **fait** | Services : tête de rubrique (« Maison par maison · Rubrique services ») avec sommaire « Dans cette rubrique » numéroté 01 à 06 (ancres) ; rythme alterné : côté de la photo alterne, rubriques 01 et 04 en grande photo 4:5 sur 7 colonnes, les autres 3:2 sur 5 ; « 01 / 06 » au-dessus de chaque titre. Contact : double page, à gauche la couverture « N° 08 · à écrire / Votre maison / Le prochain numéro de la revue » et le titre, à droite le formulaire sur 7 colonnes, champs courts deux par deux. L'entreprise : ouverture comme un numéro (filet de la revue « Rubrique entreprise », h1, photo 4:5 de chantier `annexe-06` avec légende). | `pages.png` (services-d1/d2, contact-d1/d2, entreprise-d1) ; `mobile.png` (pile une colonne) ; `overflow-*: false` à 390 px. |
| 3 | F2 usabilité : survols nuls ou couleur seule | **fait** | Navigation : filet qui se trace de 0 à 100 % sous le lien (bleu), s'épaissit sur la rubrique courante et sur « Contact » ; logo : filet tracé + couleur ; boutons : flèche `→` (texte alternatif vide) qui avance de 0,35 em ; couvertures : la photo avance de 4 % et la pastille de teinte grossit ; carte « N° 08 » : fond papier, bord bleu, lien épaissi ; sommaire de rubrique : retrait de 0,4 em. Durées coupées en reduced motion. | `verif.log` : `hoverNav` 0px→100% 1px, `hoverContact` 1px→2px, `hoverBrand` 0px→100%, `hoverBtn` ::after → translateX 6,3 px, `hoverCouvImg` scale 1,04. |
| 4 | F2 design : bande de couleur sous chaque photo | **fait** | Bande supprimée (photos aux bords nets) ; la teinte du numéro devient une pastille carrée devant « N° 0x · type » dans la légende. | `verif.log` : `bande: 0` ; `grep -c couverture__bande dist/index.html` = 0 ; `home-d1.png`. |
| 5 | F2 usabilité : « Numéros » ne dit pas « réalisations » | **fait** | Entrée de navigation « Réalisations » ; surtitre du sommaire « Les réalisations · N° 01 à N° 07 » (le titre reste « Une maison par numéro ») ; lien d'accueil « Voir toutes les réalisations ». | `labels: ["Réalisations","Services","L’entreprise"]` ; `sommaire-d1.png`. |
| 6 | F3 design : vide de 300 px dans le hero | **fait** (une règle) | ≥ 1024 px : la colonne de texte prend toute la place laissée par la photo (gouttière double), le filet de la revue court jusqu'à la photo. | `hero` : bord droit du texte 709, photo 774 → 65 px (avant 300). |
| 7 | F3 design : photo de l'arche trois fois | **fait** | Page entreprise : ouverture `annexe-06` (gros œuvre), triptyque `neuf-02` (pignon en brique) ; l'arche `neuf-04` ne reste qu'à l'accueil et au N° 03. | `entreprise-d1.png`, `entreprise-d2.png`. |
| 8 | F3 contenu : « Transparence du devis… » | **fait** | « Transparence : des échanges clairs, du devis à la fin du chantier » (`site.ts`). | `grep` sur `dist/entreprise/index.html`. |
| 9 | F3 usabilité : « Un projet comparable » | **fait** | « Parler d’un projet comparable ». | `fiche: ["Parler d’un projet comparable"]`. |

## À surveiller par le jury suivant
- LCP mobile de `entreprise/` : l'ouverture porte maintenant une photo critique (`annexe-06`, 79 Ko, 1600 px, sans
  variante mobile) ; mesurer (2 248 ms avant révision).
- Le titre en vol est un fondu enchaîné entre deux tailles (pas de morphing de glyphes) : si le jury le lit double,
  raccourcir encore le recouvrement (`tournee.css`, groupe `feuille-titre`).
- Les captures `d-90-transition-*` du jury cliquent la navigation (fondu court) ; la signature se voit au clic d'une
  couverture ou de « Tourner la page ».
