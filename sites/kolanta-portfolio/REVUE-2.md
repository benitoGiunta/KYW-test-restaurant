# Revue portfolio · Ko Lanta · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md, avis de la passe 1 confirmé par les captures) : une carte thaïlandaise lue comme un « rouleau » horizontal (parchemin crème, titres verticaux, vignettes découpées, plan d'accès au trait), sobre, bleu nuit et bordeaux.

Scores /10
- Design 8 : en-tête de /emporter/ désormais lisible (voile haut), identité intacte ; restent les vides longs sur mobile (390-home, F3-6).
- Usabilité 8 : filtre « Plats pimentés » juste (11 plats, 52a et 53a inclus), 0 débordement, 0 cible < 24 px sur les 6 pages x 3 largeurs.
- Créativité 8 : rouleau, titres verticaux et plan au trait inchangés, pas de signature d'IA.
- Contenu 8 : accueil et /histoire/ ne se recopient plus (0 phrase commune, `grep` sur le dist) ; 0 écart de fait ; 0 apostrophe droite.
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, CLS 0, LCP mobile /histoire/ 1,79 et 1,87 s.

Méthode : `dist/` (21:47) postérieur à `src/` (`find -newer` vide) ; `QA-revue2.md` (3 pages sur 6, captures 21:54) lu avec ses 2 planches (accueil, carte), réutilisé pour l'accueil et la carte ; pages non couvertes (emporter, histoire, reservation, 404.html réel) mesurées ici. Serveur `serve.mjs` port 4872 (PID 5903, arrêté). Script maison unique : 6 pages x 390/768/1440 (console, requêtes, axe-core complet de node_modules après défilement, débordement de tout `main`, cibles, balises, mention, logo, JSON-LD), puis scripts ciblés (filtre par clic réel, comptages de texte, LCP/CLS CDP CPU x4 + 4G en 2 passes sur 3 pages, 10 captures de /histoire/ et crops de /emporter/, toutes vues sur planches). Liens : 158 liens/ressources internes confrontés aux fichiers du `dist/`, 0 mort.

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constat | statut |
|---|---|---|---|
| F1-1 | 52a `piments: 1`, 53a `piments: 2` | dist : « un piment » sur 52a, « deux piments » sur 53a ; bouton « Plats pimentés 11 » ; clic réel : 11 lignes visibles (19, 20, 26, 27, 31, 34, 35, 42, 43, 52a, 53a) = liste de `donnees.json` ; 5 « un piment » + 6 « deux piments » | corrigé |
| F2-1 | voile haut sur /emporter/ | crops 390 et 1440 (`kolanta-r2-emporter-*.png`) : nav et titre crème sur fond ~RVB 50,52,69 ; contraste texte/fond estimé 6,2:1 à 390 px (≈ 2:1 en passe 1) | corrigé |
| F2-2 | texte différencié accueil / histoire | `grep` dist : « frais et authentiques » 1 sur l'accueil, 0 ailleurs ; « installé chaussée » 1 sur /histoire/, 0 sur l'accueil ; script de phrases > 40 car. communes entre pages : seuls restent « Douze plats… / Cinquante-six plats… » (accueil/carte), « riz blanc » (carte/emporter), légende du plan (accueil/réservation), tous courts et justifiés | corrigé |
| F2-3 | photos plats sous « La cuisine », enseigne recadrée sous « Le lieu » | plats (rouleaux, curry jaune) sous « La cuisine » : oui (planche hist-d). Enseigne sous « Le lieu » : oui. **Recadrage sans effet** : `enseigne.webp` 1080 x 1350 dans une boîte 400 x 500 (même rapport 4:5), `object-position: 50% 92%` ne rogne rien ; le panneau « Centre Paramédical de Wépion » reste aussi grand que « KO LANTA » | corrigé en partie (voir F2-R1) |
| F2-4 | majuscule du repère du plan | dist : « Derrière le centre paramédical de Wépion ; en face du club nautique, côté Meuse. » sur accueil et réservation | corrigé |
| F2-5 | `salle-baie-960.webp` 104 → 71 Ko | fichier 70 780 octets ; préchargement mobile et bureau présent ; LCP mobile /histoire/ remesuré : 1788 et 1868 ms (2720 et 2760 en passe 1), carte 2340 et 2340 ms, accueil 1292 et 1288 ms, CLS 0 partout | corrigé |
| F3-3 | apostrophes droites | 0 apostrophe droite dans le texte des 6 pages | corrigé |
| F3-1, 3-2, 3-4, 3-5, 3-6 | non traités | confirmés non traités (voir ci-dessous) | ouverts |

## Findings restants (triés par gravité)
### F0 / F1 : aucun
Build OK, 0 erreur console, 0 requête en échec, 0 lien mort (158), 0 débordement (scrollWidth = fenêtre sur 18 cas ; seuls éléments à droite de la fenêtre : le rail d'index de la carte à 390 px, défilant par construction), 0 violation axe critique ou sérieuse, mention + 1 logo KYW + `noindex, nofollow` (conforme au prompt § 3.3) + `lang="fr"` + 1 h1 + JSON-LD sur les 6 pages et à 3 largeurs.

### F2 (mineur)
- **F2-R1 · Recadrage de l'enseigne inopérant (`histoire.astro:42`).** Le style `object-position: 50% 92%` ne change rien car l'image a déjà le rapport de sa boîte ; le panneau vert « Centre Paramédical de Wépion » domine encore la vignette (1440-histoire, planche `kolanta-r2-planche-hist-d.png`). Correction : recadrer l'image en bas (fichier recoupé sur « KO LANTA » ou boîte plus large que haute avec `aspect-ratio: 1/1` sur cette vignette), ou la retirer au profit d'une photo de salle ; REVISION-1 annonçait ce recadrage comme fait.

### F3 (finition)
- **F3-1 · `landmark-no-duplicate-contentinfo` (modéré)** toujours sur les 6 pages x 3 largeurs (2 `<footer>` de premier niveau : pied du site + `kyw-footer`).
- **F3-2 · Photos agrandies au-delà de leur taille native en 1440** (pad thaï, salle-baie 1080 px, salle-table-ronde) : inchangé, sources client.
- **F3-4 · « Canard flambé sauce champignon sur plaque » (43a)** : la source dit « tipan », « plaque » reste une interprétation (`grep` dist : 1 occurrence).
- **F3-5 · Alts hors `photos/index.json`** toujours présents : « herbes fraîches », « dans un bol doré », « sauce dans un petit pot ».
- **F3-6 · Vides sur mobile** : 390-home (planche QA, « Découvrir la maison » puis « La salle », « À table ») garde ~300 px de crème entre sections.
- **F3-7 · Répétition interne à l'accueil** : « touche contemporaine » 2 fois (titre « Thaï, avec une touche contemporaine » puis corps de texte). Sans gravité.
- **F3-8 · `QA-revue2.md` annonce « pas de robots.txt/sitemap » à tort** (`robots.txt`, `sitemap-0.xml`, `sitemap-index.xml` présents dans le dist) ; WARN d'`audit.mjs` sous `base`, faux positif connu.

## Ce qui est bien (à ne pas casser)
1. Le rouleau de l'accueil et les titres verticaux, tenus sur 6 pages et à 390 px.
2. Le plan d'accès au trait, « Schéma indicatif, sans échelle », honnête et lisible (légende maintenant correctement capitalisée).
3. La carte : 56 plats, filtre sticky « Plats pimentés 11 » désormais exact, ancres par rubrique, prix alignés.

Hypothèses : contraste de l'en-tête sur photo estimé par échantillonnage de pixels de la capture (axe ne le mesure pas) ; faux positifs axe `color-contrast` « incomplete » (30 à 300 nœuds, texte sur fond à motif) non retenus, contraste jugé nœud par nœud en passe 1 (0 sous le seuil).
