# Révision final 2 · consultants-gestion-d10 (verdict calculé A_REVISER, note stricte 7,2)

Mesures : script Playwright (`launch` de browser.mjs), port 5498, scratchpad `consultants-gestion-final2-d10/` (mesure.mjs,
captures 1440/390/360). Build OK (`scripts/build-site.mjs`). Contrôle : voir fin.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | /cabinet note 1 « rôle, téléphone et parcours » faux | fait | `cabinet.astro` : « dont N associés ; chacune avec son rôle. » (grep : 0 occurrence de « son téléphone et son parcours ») |
| 2 | F1 contenu | Tableau de bord rédigé sur /expertises/reporting | fait | bloc `#tableau-de-bord` et donnée `tableauBord` supprimés (`rapport.ts`, `[id].astro`, CSS `.tdb`) ; le renvoi « Voir le tableau de bord » devient un renvoi vers la section 1 du rapport (reporting périodique). Mesure : `tdb=false` sur les 3 largeurs |
| 3 | F1 design | « 28 » de la note 1 plus grand que le h1 à 390/360 | fait | `.note__chiffre` à 28 px sous 900 px (toutes les notes, y compris le 15 de la note 6, qui dépassait aussi : 36 px) ; h1 d'accueil 34 px à 390 et 360 ; chiffres de registre des fiches `clamp(2rem, -0.3rem + 6.2vw, 7rem)` (32 px à 390, sous le h1 36) |
| 4 | F2 design | Encre tracée à l'ouverture contre « sans animation » | fait | bloc `@keyframes trace` / `trace-souligne` retiré de `rapport.css` : `animationName` de la flèche = `none` ; captures normal = réduit |
| 5 | F2 contenu | Cas : situation-notice, rôle de courtoisie | fait | titre = opération + client + année ; fiche Opération / Rôle du cabinet (tirés de `transactions[]`, appariés par nom du client) / Secteur ; « Ce que le cabinet a fait » = intervention sans formule de courtoisie (« a eu le plaisir d'accompagner », « est ravi d'avoir accompagné avec succès » → « a accompagné ») ; « L'issue » = `resultat` ; « L'entreprise » = `contexte`, en dernier |
| 6 | F3 contenu | Note 5 sans rapport avec le reporting | fait | la note 5 renvoie à la section 1 (le conseil stratégique s'appuie sur un reporting périodique), lien `#s1` |
| 7 | F3 usabilité | /proposition : appel 1 sans « Note 1 » | fait | la marge s'intitule « Note ① · avant d'envoyer » |
| 8 | F0 technique | Flèche de la section 3 non tracée en mouvement normal | fait | cause : l'animation de tracé (clip-path sur le SVG étiré). Sans animation : flèche de 452 px de « financement, » à la note 4, capture `accueil-s3-1440.png` (trait entier, pointe sur la note) |
| 9 | F1 créativité | Lien texte-note limité à l'accueil | fait (en partie) | même repère partout : appel = numéro cerclé rouge (`.renvoi`), la note le reprend (« Note ① », composant `Note`) à toutes les largeurs ; fiches de transaction : ligne « Mise en œuvre » marquée en marge, note alignée à sa hauteur (écart 42 px) et reliée par flèche ancrée ; fiches de conseil : flèche de la ligne soulignée à sa note (reporting : 432 px). Non fait : note 3 des fiches de transaction (« Avant de mettre en vente ») reste sous son texte, hors budget |
| 10 | F1 design | 3 à 5 lignes soulignées en rouge (« Mise en œuvre ») | fait | souligné remplacé par un trait rouge en marge (`.trait-marge`, ancre de la flèche) ; mesure : 0 `.souligne` de plus de 2 lignes sur cession, reporting, cabinet, cas, contact, proposition |
| 11 | F2 design | Feuille étroite entre bandes kraft, titres timides | fait | feuillet 75 % → 88 % dès 1200 px (main 1080 → 1267 px à 1440), 1360 px dès 1600 ; h1 intérieurs 80 → 89 px à 1440 ; titres de section en `--t-xl` |
| 12 | F2 usabilité | /cabinet : onze rangées, lien détaché du nom | fait | grille `auto-fill minmax(21rem)` : 3 fiches par rangée à 1440 (x = 145 / 539 / 933), une à 390 ; « Parcours et coordonnées » dans la fiche, sous le téléphone ; hauteur /cabinet 1440 : 3502 px ; balise `</div>` orpheline retirée |
| 13 | F2 usabilité | Registre en deux paires de colonnes | fait | un seul tableau (Opération, Secteur, Rôle du cabinet), légende « 15 opérations de ce type au registre 2026 » ; corps courant (`--t-texte`) ; à 390 le tableau du socle passe en lignes |
| 14 | F2 usabilité | Cas et cessions ouverts d'office | fait | `open` retiré des cas et des groupes du registre : 0 `details[open]` au chargement ; ligne de résumé = client, secteur, opération · rôle |
| 15 | F2 contenu | Rôle et situation sans enjeu ni difficulté | fait en partie | voir 5 ; l'enjeu et la difficulté de chaque opération ne sont pas au dossier : rien n'est inventé, demande ajoutée à `client/a-demander-au-client.md` |
| 16 | F3 design | Fonds de portraits brûlés | fait | `.vignette` : fond #e7e0d2 et filet 1 px |
| 17 | F3 contenu | « 28 » redit en note, folios inutiles | fait | note 1 = répartition par type (« dont 15 cessions, … : le détail en annexe A ») ; folios « Page n » retirés (0 `.folio`) |
| 18 | F3 design | Menu ouvert : kraft vide sous le panneau | fait en partie | panneau en pleine hauteur (`min-height: calc(100svh - en-tête)`) ; « Demander un entretien » et l'adresse non ajoutés (composant EnTete du socle, hors budget F3) |
| 19 | F3 design | 360 : h1 sur quatre lignes, bouton sur deux | fait | h1 `clamp(2.125rem, 0.6rem + 6vw, 6rem)` : 3 lignes à 390 et 360 ; « de mission » masqué sous 400 px : bouton 48 px (une ligne) |
| 20 | F3 usabilité | Descriptions grises et petites | fait | `.reponse` (Transactions) et `.sommaire--grand p` (/expertises) en encre du texte, `--t-texte` |

Aucune donnée inventée : rôles et opérations des cas tirés de `transactions[]`, issue de `references[].resultat`. Débordement : scrollWidth = largeur
d'écran sur les 7 pages mesurées à 1440, 390 et 360.
