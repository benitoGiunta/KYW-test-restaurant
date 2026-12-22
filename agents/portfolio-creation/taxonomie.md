# Taxonomie commune des directions (vocabulaire fermé)

Tous les évaluateurs remplissent **les mêmes axes avec ces codes**, et seulement ces codes. Un site qui n'entre dans
aucune valeur prend la plus proche et l'écrit dans `ecart` (une phrase). Le libellé libre (`libelle`, 2 à 4 mots) reste
pour la lecture humaine, mais le regroupement en familles se fait sur les codes.

## Axes visuels (servent au regroupement)

**P · Palette dominante**
- `P1` clair neutre (blanc, gris) · `P2` clair chaud ou papier (ivoire, crème, kraft) · `P3` sombre (noir, nuit, brun profond)
- `P4` évolutive (change franchement au fil du scroll ou de l'heure) · `P5` bicolore franc · `P6` aplats multicolores
- `P7` monochrome d'une teinte saturée · `P8` naturelle ou minérale (verts, terres, pierre)

**T · Typographie de titrage**
- `T1` serif éditorial de texte · `T2` serif display à fort contraste · `T3` grotesque monumentale ou étendue
- `T4` grotesque discrète · `T5` condensée en capitales · `T6` mono · `T7` manuscrite ou script · `T8` display excentrique · `T9` slab

**S · Structure**
- `S1` one-page immersif à chapitres épinglés · `S2` multi-pages éditorial · `S3` défilement horizontal
- `S4` index ou catalogue d'abord (la liste est l'accueil) · `S5` écran partagé · `S6` frise ou chronologie
- `S7` document (carnet, dossier, rapport) · `S8` mosaïque bord à bord · `S9` ludique, objets manipulables
- `S10` plein écran photo ou vidéo · `S11` brutaliste · `S12` outil d'abord (simulateur, configurateur, formulaire en ouverture)

**M · Mouvement**
- `M0` quasi statique · `M1` révélations douces · `M2` scroll narratif (pin, scrub) · `M3` transitions de page
- `M4` interaction curseur ou glisser · `M5` canvas ou WebGL · `M6` typographie cinétique

**I · Imagerie**
- `I1` photo plein cadre · `I2` photo cadrée éditoriale · `I3` détourages en couches · `I4` illustration ou trait
- `I5` 3D ou rendu · `I6` vidéo · `I7` typographie seule · `I8` photo traitée (duotone, grain, virage) · `I9` documentaire (chantier, atelier, coulisses)

## Axes métier (servent à la couverture, pas au regroupement)

**C · Ton de la copy** : `C1` institutionnel · `C2` éditorial narratif · `C3` complice · `C4` expert technique · `C5` luxe retenu · `C6` ludique

**G · Gamme** : `G1` premium ou luxe · `G2` milieu de gamme soigné · `G3` populaire, accessible

**V · Parcours de conversion** (ce que le site fait faire au visiteur ; la fiche métier dit lesquels comptent)
- `V1` réserver ou prendre rendez-vous · `V2` demander un devis · `V3` appeler tout de suite (urgence)
- `V4` acheter ou commander · `V5` parcourir des réalisations puis contacter · `V6` venir sur place (adresse, horaires)
- `V7` s'inscrire ou s'abonner

## Code de famille

`famille = P·T·S·M·I` (ex. `P3·T2·S1·M2·I3`). Deux sites sont de la même famille s'ils partagent au moins 3 des 5 codes
dont S. L'agent « familles » calcule ces regroupements (`familles.json` : code, membres triés par note, note moyenne,
meilleure note, libellés proposés, segments et parcours couverts) ; l'agent « directions » part de ce calcul.

## Règles de diversité de la collection

1. Deux directions ne partagent jamais plus d'**un** code parmi P, T, S, M et le verbe de mouvement.
2. Au moins 8 valeurs de S différentes sur 15 directions ; au moins 4 directions claires (P1, P2) et 4 sombres ou
   évolutives (P3, P4).
3. Chaque parcours V marqué « essentiel » dans `fiche-metier.json` est le parcours principal d'au moins 2 directions.
4. Chaque segment du métier listé dans la fiche a au moins 2 directions plausibles ; les 3 gammes sont couvertes.
5. Test de la capture : deux directions dont les heros se confondraient en vignette de 320 px sont une seule direction.
