# Revue awwwards · Themisambre · passe 2 (24/12/2026)

Verdict : PUBLIABLE

Les 9 corrections de REVISION-1 (3 F1, 6 F2) sont vérifiées et tenues. Aucun F0 ni F1. Restent 1 F2 (non relevé en passe 1) et 7 F3.

Idée du site en une ligne : deux rives du droit confluent vers l'adresse namuroise du cabinet.

Déontologie : aucun F0. Le grep du § 9 ne sort que « expert-conseil » (liste des débours) et « succès » (honoraire de résultat publié par le cabinet) sur `honoraires/`, plus les pourcentages de ce barème. Mention KYW, logo et `noindex` présents, formulaire avec mise en garde.

Scores /10
- design : 7,5. Brins joints de 320 à 1920 px, en-tête net, plus de barre parasite ; au premier écran 1440 x 900, la jonction reste sous la ligne de flottaison.
- usabilité : 8. « Appeler » 63 x 44 px sur les 7 pages à 390 et 360 (44 x 44 à 320), 0 débordement, menu fermé par Échap avec retour du focus.
- créativité : 6,5. La métaphore se referme désormais sur grand écran (accueil, pied, 404).
- contenu : 7,5. Pénal visible dès le chapeau, texte adressé au visiteur ; une note de recherche subsiste sur `cabinet/`.
- technique : 8,5. 0 erreur console, 22 liens et ancres testés sans échec, CLS 0, LCP mobile 892 ms (QA), axe : une seule violation modérée.

## Corrections de REVISION-1

| id | résultat | preuve |
|---|---|---|
| 1 brins | tenu | captures des SVG à 1920, 1440 (dont mouvement réduit), 1024, 390, 360, 320 : brins joints au lit ; pied complet en fin de défilement (`--trace` = 1) à 1920, 1440, 390, 320 |
| 2 lien mort et phrase | tenu | grep dist : `avocats.be/fr`, « devant un juge » absents |
| 3 pénal | tenu | chapeau, meta description, « Et aussi : droit pénal et médiation », ancres valides |
| 4 commentaires de sources | tenu | « Droit des étrangers », « Autres situations », « Un taux horaire, des frais détaillés… » |
| 5 appel mobile | tenu | mesure sur les 7 pages, en-tête 73 px |
| 6 photo d'audience | tenu | absente de l'accueil (captures, images du DOM) |
| 7 filet d'en-tête | tenu | captures 390 et 1440 |
| 8 « 125 € » géant | tenu | montant dans le texte avec base de septembre 2018 et indexation |
| 9 avocats collés | tenu | captures 390 et 1440 |

## Findings

### F2

1. **Note de recherche affichée à côté d'un nom.** `cabinet/` ; `data/avocats/themis-ambre/donnees.json:121` (`titre`), reprise dans `src/`.
   - Preuve : la page affiche « Coralie Metzler, Secrétaire juridique et collaboratrice (non avocate) ». Le site du cabinet (`textes/cmetzler.txt:55`) dit « Secrétaire juridique et collaboratrice ».
   - Correction : retirer « (non avocate) » dans le texte du site.

### F3

2. `matieres/` : « Droit des étrangers » est une ligne vide à droite, qui paraît incomplète. La rapprocher d'un voisin ou réduire sa hauteur, sans ajouter de texte non sourcé.
3. Accueil 1440 x 900 : le H1 annonce le confluent, mais la jonction (vers 1060 px) n'est pas au premier écran. Réduire le H1 ou la hauteur des rives sur fenêtres basses.
4. `honoraires/` : « L'aide juridique expliquée sur avocats.be » mène à l'accueil d'avocats.be ; de même « code de déontologie de l'avocat » sur `mentions/` (passe 1, n° 10 ; non traité).
5. Photos : portrait de Coralie Metzler pauvre et très contrasté ; crédit « Photos : Themisambre » non prouvé, droits à confirmer par le porteur (passe 1, n° 11).
6. axe : `landmark-no-duplicate-contentinfo` (`.foot`) sur les 7 pages (passe 1, n° 12).
7. `mentions/` : « Droit belge ; tribunaux de Liège, division Namur. » sans sujet (passe 1, n° 13) ; intertitres collés à leur texte.
8. `matieres/` : les étiquettes à filet rouge répètent le paragraphe au-dessus (passe 1, n° 14).

## Signalements QA-revue2 écartés

- Contraste du pied et cible 128 x 20 sur la « 404 » : page de repli du serveur local ; `404.html` ne sort que la violation modérée ci-dessus.
- robots.txt, sitemap : faux positifs sous `base` (`sitemap-index.xml` présent dans dist).
- Survol sans réaction sur « Matières » : lien de la page active, déjà souligné.

## Ce qui est bien (à ne pas casser)

1. Tracé par `clip-path` : brins complets à toutes les largeurs.
2. Premier écran mobile de l'accueil : titre, chapeau, deux actions, deux rives et brins.
3. Page Honoraires : barème complet, lisible à 390 px.

## Méthode

QA-revue2 et ses 2 planches lues (accueil, matières) ; captures ciblées des 7 pages à 1920, 1440, 1024, 390, 360, 320 ; axe sur les 7 pages à 1440 et 390. Build non relancé : repris de QA-revue2 (exit 0), aucun fichier de `src/` plus récent que `dist/`.
