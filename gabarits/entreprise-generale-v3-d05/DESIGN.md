# d05 « Ton sur ton »

**Concept** : un nuancier sans légende. Photo bord à bord, liste classique des services, puis les réalisations une à une,
chacune sur un champ de la teinte de sa matière. Verbe de mouvement : teinter. Émotion : calme.

**Système** : crème #F1EBE2 (fond), encre #1D1B19, pierre #4F5A62, brique #8E4B3A, bois #B88A5E. Texte sur teinte : crème
sur pierre et brique, encre sur bois ; dans la section signature tout texte est sur crème. Newsreader 400-500 (titres),
Public Sans 400-500 (texte), un fichier variable par famille. Grille 66/34 au premier écran, trois colonnes de services,
étiquette + photo 4:5. Rayon 0, aucune ombre. Mouvement M1.

```
Accueil     [ photo 66 % ][ h1, sous-titre, 2 boutons ]
            Services : Construire | Rénover | Aménager
            ( teinte )  [ étiquette : nom, service, Préc./Suiv. ][ photo 4:5 ]
            ( bois ) engagement · ( pierre ) devis sur panneau crème
Services    titre, liste par catégories, ( bois ) déroulé
Service     nom + résumé | photo ; inclus + repère ; déroulé ; réalisations teintées ; FAQ ; appel
Registre    filtre par service ; grille 4:5 ; filet de teinte sous chaque titre
Fiche       ( teinte ) titre, service | photo ; projet | travaux ; séquence ; galerie ; voisines ; appel
Contact     ( bois ) formulaire | coordonnées        404  ( pierre ) phrase, liens
```

**Généricité** : les teintes viennent des chantiers du client.

**Consignes du cahier** : h1 exact ; aucun titre par matière ; services crème sans teinte de catégorie ; six réalisations à
l'accueil (cinq services) avec teinte fixée dans `src/data/d05.ts` ; photos floues jamais en grand ; premier écran 66/34
sans cadre ni texte posé, h1 ≤ 56 px ; « Services » dans la navigation ; aucun texte de matière.

| Règle | Où |
| --- | --- |
| R1 | `Services.astro` au 2e écran, noms plus grands que le titre |
| R2 | un h1, une image, deux boutons |
| R3 | majeure : `ChampTeinte` ; échos : en-tête de fiche, ratio 4:5, étiquette, filet du registre |
| R4 | Précédent / Suivant à côté de la photo, hauteur bornée par l'écran |
| R5 | `Sequence.astro` (bâtiment, garage, annexe foncée), `Deroule.astro` |
| R6 | `services/[id]`, `realisations/[slug]` |
| R7 | `RangeeRealisations` (variantes `unParUn`, `grille`) |
| R8 | crème, teinte, bois, pierre |
| R9 | téléphone insécable (socle) |
| R10 | extension, rénovation, petits travaux, neuf |
| R11 | aucune légende sous les photos |

Règle contre cahier : la section signature ne pose aucun texte nu sur la teinte (contraste pendant la transition).

## Phase 2 · mouvement (26/12/2026)

- **Signature (`ChampTeinte`)** : bureau ≥ 900 px avec JS, cartes empilées dans une case (`est-pile`) ; Précédent /
  Suivant change la carte active : champ `background-color` 500 ms vers la teinte suivante, nouvelle photo en fondu
  croisé par-dessus l'ancienne (l'ancienne reste à 1 jusqu'à la fin), étiquette crème de même boîte pour toutes les
  cartes (bas de la photo, `max(19rem, 56 %)`), seul son texte change (entrée 0,32 s depuis 0,25 d'opacité : lisible
  à mi-course). Cartes cachées `inert` + `aria-hidden`, annonce `aria-live`. Glisser tactile sur la vue en bureau.
- **390** : piste au doigt (scroll-snap du socle), le champ se mélange sous le doigt (`color-mix(in oklab)` des deux
  teintes voisines, `--f` = fraction de défilement), étiquette sous la photo qui suit sa carte (décision : le cahier
  mobile ne demande pas d'étiquette fixe ; une étiquette fixe au doigt séparerait nom et photo).
- **Mouvement réduit** : bascule sèche (aucune transition, aucune entrée), même contenu.
- **États** (verbe « teinter ») : boutons, une teinte monte du bas (brique sous l'appel principal, encre ou crème
  pour le secondaire, teinte du champ pour Précédent / Suivant) ; navigation, filet tracé ; photos-liens,
  rapprochement 1,025 dans leur cadre ; noms de réalisation, soulignement tracé. Même état au `:focus-visible`.
- **Entrées** (M1) : services en cascade (titre puis trois catégories, 80 ms), engagement et tête du devis. L'état
  caché dépend de `html.mouvement-pret`, posée par M1. **Pas de mouvement au repos** (émotion « calme ») : la teinte
  ne bouge qu'à la demande.
- **Engagement** : intitulé en petit filet, phrase en Newsreader italique 400 (fichier `newsreader-italique.woff2`).
