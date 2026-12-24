# Critique des directions · Avocats · tour 4 (23/12/2026)

**Verdict global : A_REPRENDRE.** OK : 14 (d01 à d14). A_REPRENDRE : 1 (d15). A_REMPLACER : 0.

Historique : tour 3 (23/12/2026), A_REPRENDRE (12 OK, 3 A_REPRENDRE, 0 A_REMPLACER) ; tour 2 (23/12/2026), A_REPRENDRE (6 OK, 9 A_REPRENDRE, 0 A_REMPLACER) ; tour 1 (23/12/2026), A_REPRENDRE (1 OK, 14 A_REPRENDRE, 0 A_REMPLACER).

Contrôlé : `directions.json` (d03, d14, d15 en entier, premiers écrans des 15), synchronisation de `DIRECTIONS.md`,
FAQ et barème dans `client/donnees.json`, planche des 15 étalons à 320 px (aucun doublon), mesure des 111 titres en
Plus Jakarta Sans dans Chromium, maquette et vignette du premier écran de d15.

La reprise de d15 est ciblée et entièrement spécifiée ci-dessous : passes_max (3) étant atteint, elle peut être
appliquée au cahier, ou donnée en consigne ferme au bâtisseur, sans nouveau tour.

## Diversité (recalculée par script)

1. Aucune des 105 paires ne partage plus d'un code parmi P, T, S, M et le verbe ; 15 verbes distincts. Tenu.
2. S : 11 valeurs. Claires (P1, P2) : 5. Sombres ou évolutives (P3, P4) : 4, au minimum. Tenu.
3. V1 principal : 7 ; V2 : 5. Tenu.
4. Sept segments (4 à 9 directions chacun) et trois gammes couverts.
5. Vignette (premiers écrans décrits) : pas de doublon ; d03 et d14 ont désormais une masse propre.

Étalons : les 15 sont à 7,5 ou plus (d13 à 7,5 juste).

## Verdicts

| id | verdict | preuve, ou retouche non bloquante à passer au bâtisseur |
|---|---|---|
| d01 | OK | Onglets d'au moins 300 px (titres jusqu'à 115 signes). |
| d02 | OK | `structure` dit « 20 situations » (23 publiées) ; agrandissement de l'arche du portrait à borner. |
| d03 | OK | Reprise faite : cinq aplats pleins, P6 visible ; à 1440 px la rangée tient (environ 1 260 px pour 88vw). Retouche ferme : avec 8vw (115 px) de chevauchement et un premier disque de 173 px, « 15 % » disparaît si le voisin passe dessus. Petit disque toujours au-dessus, texte décalé dans la partie visible, anneau sur un calque supérieur sans faire passer le disque repéré devant. |
| d04 | OK | Borner le vide à la hauteur restante à 900 px. |
| d05 | OK | Tampons Bruxelles, Nivelles, Wavre décalés avec filet ; tampon de Namur sans « 0 km ». |
| d06 | OK | RC professionnelle « à préciser ». |
| d07 | OK | Situations jusqu'à 127 signes : prévoir 26 à 28 px hors du cran central. |
| d08 | OK | Inchangée. |
| d09 | OK | Inchangée. |
| d10 | OK | Scènes en quelques traits. |
| d11 | OK | Ajouter un bouton pause visible. |
| d12 | OK | Inchangée. |
| d13 | OK | Cloner l'affiche décalée dans chaque lamelle (`aria-hidden`) ; portrait de Me van Helleputte à 172 px au plus. |
| d14 | OK | Reprise faite : route de 3vw et voies de 4vw (43 et 58 px à 1440, environ 10 et 13 px en vignette), FAQ citées vérifiées, `a_egaler` corrigé. Retouches : la brume #E8ECE9 sur #FBFBF9 (1,15:1) efface la voie non choisie, prendre un vert moyen ; `screenshot` montre l'état après choix, l'ouverture a les deux voies vertes ; les nœuds prolongent la voie vers le bas. |
| d15 | A_REPRENDRE | Le nom ne se lit pas, et la règle de remplissage des pavés est fausse (détail ci-dessous). Le dimensionnement sur la hauteur, lui, est réglé. |

### d15, preuves

- **Nom fantôme.** Pavés #DCDCD6 sur fond #F7F7F5 : 1,28:1. La maquette 1440 × 900 réduite à 320 px donne un semis de
  rectangles pâles où HEGER se devine à peine. « De loin on lit HEGER » est la signature ; `a_egaler` demande de tenir
  face au DNCO brun massif sur bleu. La ligne `risques` annonce un « contraste franc » que la palette ne donne pas.
- **Titres.** « 56 signes par module, 61 des 111 titres » ne tient pas à la mesure. Titres qui tiennent dans un module :
  38 à 44 à 1440 × 900 (selon la marge intérieure), 95 ou 96 à 1920 × 1080, 1 à 4 à 1280 × 720. Un contrôle au build ne
  peut pas suivre la taille de la fenêtre : appliquée telle quelle, la règle fait déborder les pavés à 1280 × 720.

## Reprises

1. **d15**, deux changements, rien d'autre (codes et diversité inchangés) :
   - pavés des lettres en encre #121212, texte #F7F7F5 (17:1) ; survol citron à texte encre ; le gris #DCDCD6 reste
     réservé à la mosaïque. Mettre à jour `screenshot`, `art_direction.palette` et `risques`. Pourquoi : nom illisible.
   - taille du pavé (1, 2 ou 3 modules, en ligne ou en colonne) choisie par mesure au rendu, après chargement de la
     police et à chaque redimensionnement ; retirer « ≤ 56 signes », « 57 à 110 » et « 61 des 111 » ; promesse : « des
     titres entiers, un par pavé, une quarantaine à 1440 × 900, une trentaine à 1280 × 720 ». Mettre à jour
     `signature`, `structure[0]`, composant « Nom en pavés » et `risques`. Pourquoi : débordement sur portable.

**Verdict : A_REPRENDRE** (14 OK, 1 A_REPRENDRE, 0 A_REMPLACER).

## Suite du tour 4 (orchestrateur, 23/12/2026)

d15 : les deux corrections demandées sont appliquées à la main dans directions.json (pavés des lettres en encre #121212, texte #F7F7F5, survol citron à texte encre, gris #DCDCD6 réservé à la mosaïque ; taille des pavés 1, 2 ou 3 modules choisie par mesure au rendu, une quarantaine de titres à 1440 × 900, une trentaine à 1280 × 720). Les 15 directions sont arrêtées.
