# Révision 1 · portfolio · Avocats Huet-Duvivier

| Id | Décision | Changement | Preuve |
|---|---|---|---|
| F1-01 | corrigé | `Roue.astro` : réduction bornée à 17 px, opacité 1 à 0,75, masquage calculé sur la hauteur et la largeur du texte, pas adaptatif ; `base.css` : fondu et ellipse retirés, survol sans baisse d'opacité | 900x800, 1024x700, 1440x900, 17 crans : min 17,04 px, opacité min 0,75, 0 tronqué, 0 sur le panneau, tous dans la hauteur de la roue ; 3 à 5 visibles |
| F2-01 | corrigé | « Choisissez un sujet », `aria-label` et nav « Sujets », boutons « Précédent / Suivant », `Panneau.astro` liste les sujets avec le choisi marqué, cran « Responsabilité civile et assurances » (`site.ts`) | grep `dist/`, captures |
| F2-02 | corrigé | puces compactes, choix au toucher ou aux boutons, titre du panneau masqué à l'œil | 390x844 : rangée de 77 px, 3 puces entières au départ, panneau à 516 px ; 320x640 : panneau à 543 px (barre à 573), compteur au-dessus de la barre ; débordement 0 |
| F2-03 | corrigé | même cadre pour les deux portraits, `object-position: 52% 50%` | 272x344 pour les deux, accueil et `/avocats/`, 1440 et 390 |
| F2-04 | corrigé | `engine/astro.ts` : classes `js` et `motion` posées sur le nouveau document avant l'échange | retour arrière 3 essais : 390 2417>2417, 900 1626>1626, 1440 1734>1734 |
| F2-05 | corrigé | « d’Avocats Huet-Duvivier » dans la méta des Mentions | grep `dist/` |

F3-01 à F3-06 : non traités (hors périmètre de la révision ciblée).

Contrôle métier : une seule ALERTE (« préférentiel »), déjà jugée conforme en revue (mots de la fiche annuaire de Me Duvivier). Image OG inchangée : elle ne porte aucun des textes modifiés. 0 erreur JavaScript pendant les mesures.

Non mesuré ici : clavier, mouvement réduit et axe après ces changements (revue suivante).
