# d15 · L'arche qui s'ouvre

## Concept Card
- Idée : sur papier plein, un h1 serif très grand ; au centre, une arche qui grandit au défilement et découvre le portrait
  de David Franeau, associé, puis la phrase d'approche du cabinet.
- Métaphore : la porte en arche qui s'ouvre. Verbe : ouvrir. Émotion : accueil discret. Gamme G1, ton C5, code M2.
- Étalon : barberhauler (retenue, ouverture) ; ni bandes, ni marine, ni or, ni raison sociale en typographie.

## Système
- Palette : papier #F2EDE3, encre #141414, prune #7A2E5C (liseré, action, focus), filet #D8CFBF, discret #55504A ;
  pierre #8C857A en décor seulement (contraste trop faible pour du texte).
- Typo : Bodoni Moda (Google, axes opsz 6-96 et wght 400-500, italique 400) ; Supreme 400/500 (Fontshare). Fichiers
  dans `src/assets/fonts/`. h1 `--t-xxl` (34 px à 390, ~118 px à 1440).
- Grille : 12 colonnes ; h1 sur 12 ; arche colonnes 4-9, largeur min(100 %, (100svh - en-tête) x 0,75) ; intro 1-3,
  approche 10-12. Rayon 0 partout sauf l'arche en plein cintre. Rythme lent (sections 4 à 8 rem).
- Arche : `components/Arche.astro` (double liseré prune). Variantes : image, texte, pleine prune (fermée), vide.
- Mouvement (M2) : phase 2 (ouverture au défilement, liseré canvas en bureau) ; en phase 1 seuls les `data-motion`
  du socle (titres de section, cas).

## Wireframes
```
ACCUEIL 1440                              390
| Closing   nav  tél  [Entretien]  |     | Closing Appeler Entretien Menu |
| CONSEIL EN CESSION               |     | h1 34 px                       |
| D'ENTREPRISE À NAMUR             |     | sous-titre + [Demander]        |
| intro  |    /‾‾‾‾‾\    | approche|     |   /‾‾‾‾\  carré visage         |
| [CTA]  |   | portrait |          |     |  |      |  légende            |
| Transactions  | Conseil financier|     | approche                       |
| 5 cessions : nom | secteur | issue|    | (colonnes empilées)            |
| texte équipe | arche Rémy, Maxime|
|        arche « Demandez un entretien »  |
```
```
/expertises        h1 ; 2 colonnes, petite arche autour du titre de famille ; liste ; « Par où commencer »
/expertises/[id]   h1 ; arche sur le déroulé (ou résumé) | repère + CTA ; références ; registre ; (cinq temps si
                   aucune opération) ; expertises voisines
/etudes-de-cas     h1 + chiffre déclaré ; 9 x [arche année/secteur | client, contexte, intervention, résultat italique] ;
                   registre des transactions sur 2 colonnes
/cabinet           h1 ; cinq temps ; atouts ; 3 associés en arches ; vignettes ; fiche | arche « Rencontrons-nous »
/contact           arche ouverte : h1, invitation, formulaire V1 ; questions | bureaux
/proposition       h1 ; arche pleine prune (avertissement) | formulaire V2
/404               arche vide « Page introuvable » + liens
```

## Test de généricité
Portrait, approche, cas nommés et méthode sont ceux de Closing ; l'arche porte chaque type de page. Risque : proximité
avec une banque privée, contrée par les cas réels.

## Consignes de construction : comment elles sont tenues
- h1 métier + Namur, plus grand texte ; téléphone en en-tête partout (EnTete du socle).
- Portraits bornés par `Portrait.astro` / `largeur_max` ; alt = sujet d'actifs.json (élision dans `Photo.astro`) ;
  David dans l'arche, carré visage sous 768 px (`Photo srcMobile`) ; aucune phrase attribuée.
- Seul « sans engagement » ; aucun honoraire, délai, durée, lieu (`apres_envoi` non affiché).
- Chèques-entreprises : phrase de preuve (Thierry Dehout) sur /cabinet et /proposition seulement.
- FUSACQ : libellé complet + « Chiffre déclaré par le cabinet », sur /etudes-de-cas seulement.
- Registre : titre, opération, secteur, rôle si présent ; aucun montant ; aucune citation ; R-Medic sans résultat.
- Atouts toujours sous `atouts_intro` ; méthode : cinq titres dans l'ordre sur /cabinet (phrases dans `data/temps.ts`).
- Formulaires V1/V2 du socle + avertissement + mention RGPD ; aucun e-mail général ; logo orange non utilisé.
- Bureaux au numéro de Namur : numéro non affiché. Pas de route /etudes-de-cas/[id].
- Action « Demander un entretien » (navigation.ts) ; la conversion sous portrait ne promet aucun associé.
- Phase 2 : canvas suspendu hors écran et absent à 390 (liseré CSS fixe actuel) ; 150 vh au plus.
