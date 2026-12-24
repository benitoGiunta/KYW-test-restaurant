# Révision legacy · CITALEX · passe 1 (révision ciblée, 24/12/2026)

7 corrigés (0 F0, 2 F1, 5 F2), 0 refusé, 0 impossible. Les F3 (R8 à R14) sont hors périmètre ; R11 est réglé par R2 (le logo est utilisé).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | chapô liquidation avec proposition principale (`site.ts`) | grep `dist/` : nouvelle phrase présente, ancienne absente |
| R2 | corrigé | logo du client en en-tête (version encre, recadrée sans le sous-titre, illisible à 52 px) et en pied (original sur fond sombre) ; favicon tiré de l'arc ; `--color-mark` en bleu du logo (`Base.astro`, `page.css`, `tokens.css`, `public/`, `DESIGN.md`) | captures 1440 et 390 ; largeur 116 px, en-tête 73 px, débordement 0 à 1440/390/320 |
| R3 | corrigé | `aria-label` retiré, nom accessible = alt « CITALEX » + « , accueil » masqué (`Base.astro`) | HTML construit ; axe non relancé (revue suivante) |
| R4 | corrigé | bande retirée de l'accueil ; `/citalex/` montre la photo des deux avocates sur le muret (`object-position: 50% 0`) ; le panorama, inutilisé, est supprimé | captures accueil et cabinet à 1440 et 390 |
| R5 | corrigé | ligne « Matière préférentielle de Me … » avec lien vers la fiche : famille, construction, biens, immobilier et bail (baux seulement, précisé), sociétés (les deux) (`matieres/[slug].astro`) | Playwright : ligne présente sur bail et sociétés, absente sur pénal |
| R6 | corrigé | sur `/contact/`, la barre mobile propose « Écrire » vers `#formulaire` (`Base.astro`) | Playwright : href `#formulaire` sur contact, `contact/` ailleurs |
| R7 | corrigé | « … ou une société en difficulté » (`site.ts`) | grep `dist/` |

Contrôles : build 21 pages ; sloplint (`--genre editorial`, sources + `/citalex/`) 0 FAIL, 0 WARN ; 0 erreur console sur 6 pages aux 3 largeurs ; mention maquette sur 21 pages.

Hypothèse : « Droit civil » et « Droit pénal » ne reçoivent pas de ligne, aucune matière préférentielle de l'annuaire ne les nomme.
