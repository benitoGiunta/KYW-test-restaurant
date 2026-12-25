# Révision de collection · consultants-gestion d08 (25/12/2026)

Entrée : section « d08 » de `data/portfolio-consultants-gestion/REVUE-COLLECTION.md`, plus les défauts communs n° 1
(méta-discours sur les chiffres) et n° 5 (composition à 1440). Build OK. `controle-gabarit` (`qa/controle-revision.json`) :
**0 FAIL, 10 WARN** (phrases-copiees-accueil 9, page-pauvre 1 : déjà justifiés dans `RAPPORT.md`).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Méta-discours sur l'origine des chiffres | **Fait.** Accueil : « 23 » + libellé seul (« transactions M&A réalisées, classement FUSACQ 2025 (top 20…) »), sans « chiffre déclaré par le cabinet » ni la phrase sur le registre. `/cabinet/` : même chose. `/etudes-de-cas/` : titre « 28 opérations accompagnées en 2026 » (toutes les transactions sont de 2026), note « À ne pas confondre… » supprimée (et l'import devenu inutile). | `grep` dans `dist/gabarits/consultants-gestion-d08/` des 13 formules du défaut commun n° 1 (`déclaré par le cabinet`, `sur son site`, `publiées par le cabinet`, `ne pas confondre`, etc.) : 0 occurrence. |
| 2 | F0 technique | Reçu « de mon entreprise.. » | **Fait.** `src/lib/signee.ts` : quand un trou est suivi d'un `.ponct`, la valeur saisie perd sa ponctuation finale (`[\s.,;:!?…]+$`) avant d'être recopiée. | Envoi réel à 390 avec le message « je veux préparer la cession de mon entreprise. » : le reçu affiche « …de mon entreprise. Répondez-moi à… », un seul point. |
| 3 | F1 usabilité | À 390, la fiche « Cession » coupe la phrase et repousse le bouton | **Fait.** `.phrase__grille > .reponse { order: 4 }` sous 640 px (au lieu de `order: 0`, qui la plaçait entre la phrase et « Répondez-moi à »). | 390, besoin « Cession » choisi : bas de la phrase 593, « Répondez-moi à » 613, bouton 696, fiche 776. Avant le choix, bouton à 655 : il ne recule plus que de 41 px (le libellé choisi est plus long que l'invite), contre ~230 px. `qa/revision-collection/apres3-390-cession.png`. |
| 4 | F1 design | Besoins et portraits tassés à gauche à 1440 et 1024 | **Fait, dans le système** (Switzer, tokens, `--t-phrase`). À 1024 px et plus : chaque famille a son intertitre à gauche (4/12) et son texte à droite (8/12), puis ses lignes sur toute la grille, verbe au corps de la phrase du héros (`--t-phrase`, 500) et nom de l'expertise calé à droite sur le même filet. Équipe : trois colonnes égales sur la grille, noms en `--t-l`. `Portrait.astro` reçoit une prop `plafond` (420 sur l'accueil, 320 ailleurs) : le cadre reste sous `largeur_max` (900). | 1440 : lignes 1200 px de large (x 120 → 1320), portraits 3 × 373 px (x 120, 533, 947) contre 3 × 240 px (120 → 904) avant ; 1024 : lignes 950 px, portraits 3 × 290 px. scrollWidth = largeur d'écran aux deux tailles. Rien ne change sous 1024 px. `qa/revision-collection/avant-1440-equipe.png`, `apres3-1440-equipe.png`, `apres3-1440-besoins.png`, `apres3-1024-besoins.png`. |

Non repris : le jury p3 (n° 4) cite aussi le « 23 » à grande échelle ; la revue de collection ne le retient pas pour d08.
Il reste en « Reste » dans `ETAT.md`.

Le haut de l'accueil n'a pas changé : `apercu.png` est conservé tel quel.
