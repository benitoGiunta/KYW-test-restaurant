# d09 « Rénovation par lots » : DESIGN

Client : Dyvelec (Boninne). Segments : rénovation et conformité, neuf et extension. Gamme G2. Parcours : devis rénovation (V2), appel (V1).

## Concept Card

- Idée : une rénovation électrique fait peur parce qu'on ne voit ni le début ni la fin. Le site la découpe en lots, comme un métré, et montre l'objet que chaque lot change.
- Métaphore : le métré de chantier posé sur une table en pierre bleue.
- Signature : quatre objets réels du client (tableau, applique, coffret de brassage, borne) sur un filet d'établi ocre ; le lot actif se soulève et s'agrandit, les trois autres se tassent (scène collée en sticky sur ≈ 4,5 écrans, palier recalculé au défilement, Flip des objets, filets retracés).
- Verbe de mouvement : numéroter. Émotion : la maîtrise devant un chantier découpé.
- Étalon : acron.no/energyupgrades (netteté des objets, sobriété des chapitres).

## Système

- Palette : pierre bleue #3D4448, calcaire #DAD6CC, mousse #8A9C78, encre #1B1E20, ocre grès #D29A49. Ocre réservé aux filets, repères actifs et CTA (texte encre dessus) ; jamais de petit texte ocre sur pierre (4:1).
- Typo : Cabinet Grotesk 800/900 (titres, slogans ; -0.04em) ; General Sans 400/500 (texte, postes) ; repères en mono système. Fontshare, auto-hébergées.
- Grille : 12 colonnes, max 90rem ; établi = 4 colonnes égales ; lot = 5 + 6 colonnes (objet, slogan et postes).
- Radius 0 ; seuls les cercles pointillés des postes sont ronds. Grain SVG léger sur la pierre.
- Imagerie : deux détourages au polygone (applique, borne), tableau et coffret en recadrage rectangulaire net (révision 1 : le détourage du tableau laissait un coin de mur) ; ombre portée douce ; échelle de pose par `--echelle`. Revue de collection (23/12) : le tableau est recadré dans `tableau-domotique` (coffret entier), `tableau-electrique` étant la photo-signature de d14 ; en mobile, l'ouverture montre les quatre objets en rangée (plus de rangée défilante). Titres display : `word-spacing: 0.1em` compense l'interlettrage -0,04 em.
- Motion (phases 2) : un seul grand geste (soulèvement du lot), révélations par ligne en conformité, accordéons ; aucune boucle au repos (décision : le filet et les objets sont un étal, il ne bouge pas seul).

## Wireframes

```
Accueil 1440                              Lot
| Dyvelec  nav        tél [Devis] |       | [objet      ]  Lot 01                |
| Quatre lots,          chapô     |       | [  grand    ]  Le tableau,           |
| un seul électricien.  convention|       |                d'abord.              |
|                                 |       |                (1.1) poste        +  |
|  [tableau] [appl.] [rack] [|]   |       |                (1.2) poste        +  |
|  ═════════ filet ocre ═════════ |       | ═══════════    [case lot] détail tél |
|  01 Tableau 02 Lumière 03  04   |
puis : lots 01-04, conformité (étapes + faits), avis (mousse), autoconstruction (encart), FAQ, devis (lots cochés sur les objets), pied clair, KYW.

Page intérieure : en-tête / [pierre : h1 + chapô + actions, établi à 4 objets, lot concerné soulevé] / contenu calcaire.
Devis : h1, téléphone, fieldset = les quatre objets à cocher, champs, envoi (démo).
Réalisations : tête + établi, puis fiches rangées lot 01 à 04.
404 : « Lot 05 : il n'existe pas. » au-dessus de l'établi.

390 px : en-tête (marque, téléphone, Menu) ; titre ; rangée défilante des 4 objets (58vw) ; rail collant 01-04 ; lots empilés, objet 60vw au-dessus des postes.
```

## Test de généricité

Sans le nom, il reste les objets photographiés sur les chantiers du client, ses étapes de conformité et son accompagnement en autoconstruction chiffré : un autre électricien devrait apporter ses propres objets et ses propres postes.

## Données et limites

- Découpage en quatre lots : convention KYW, dite à l'écran. Durées et prix par lot : non affichés ; forfaits publiés seulement.
- Aucune certification au dossier : « à confirmer ». Garantie 5/2 ans : câblage structuré uniquement. Avis unique, sans photo.
