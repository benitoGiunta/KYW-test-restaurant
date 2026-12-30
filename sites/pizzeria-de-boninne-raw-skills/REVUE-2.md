# Revue raw-skills · La Dolce Vita (Boninne) · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 10)

Lecture en une ligne de l'idée du site : la maison comme une pizza découpée en parts (médaillon, roue des huit familles, huit faits en cadran), dans le noir et or du logo.

Scores /10 :
- Design : 7. Système tenu sur les 5 pages ; restent le titre d'accueil qui mord le médaillon et une seule photo.
- Usabilité : 7,5. La recherche filtre et la roue mobile est nommée ; le mot « boissons » ne trouve rien.
- Créativité : 7. Roue des familles, cadran de « La maison » et 404 « Il manque une part » propres au lieu.
- Contenu : 6,5. Carte juste, jargon et fausse citation retirés ; « 12 ans » redit trois fois sur « La maison ».
- Technique : 8. 0 erreur console, 39 adresses internes testées sans lien mort, 0 débordement de 320 à 1280, LCP mobile 0,99 s et CLS 0 (QA) ; axe : un seul défaut modéré.

Critères PUBLIABLE vérifiés : build OK (QA), 0 erreur console, 0 lien interne mort, 0 fait faux ni invention relevés, 0 débordement, 0 violation axe sérieuse ou critique sur les 5 pages, mention, pied KYW et `noindex` partout.

## Corrections de REVISION-1.md

Preuves : script Playwright sur `dist/` à 1440×900 et 390×844 ; captures dans `.shots-pizzeria-de-boninne-raw-skills-revue2/cible/`.

| id | annoncé | constat | preuve |
|---|---|---|---|
| F1-01 | corrigé | confirmé, deux réserves (F2-A, F3-A) | lignes affichées : truffe 4, creme 20, oeuf 11, pâtes 14, biere 5, zzz 0 avec message, vide 86 ; saisie depuis le bas : 1er résultat sous la barre ; sans JS : champ invisible |
| F2-02 | corrigé | confirmé, mais régression F2-A | huit secteurs, « VIII Boissons », chapeau « Huit familles » |
| F2-03 | corrigé | confirmé | 8 liens nommés, 171 px de large, 48 à 67 px de haut à 390 ; lisible à 320 |
| F2-04 | corrigé | confirmé | ancres Boissons et Salades à 390 : titre à y=177, barre jusqu'à 130 ; voir F3-C |
| F2-05 | corrigé | confirmé | `scrollWidth` = largeur à 320, 360, 390, 768, 900, 1024, 1280 sur les 5 pages |
| F2-06 | corrigé | confirmé | « 86 plats et boissons », « Réserver par le formulaire en ligne » |
| F2-07 | corrigé | confirmé | citation disparue, huit faits, bloc four avec photo marquée ; cadran lisible au défilement et en mouvement réduit |
| F2-08 | partiel | confirmé partiel | voir F2-B |

## Findings

### F2-A · F2 · Chercher « boissons » (ou « boisson ») ne trouve rien
- Où : `src/pages/carte.astro`, `data-texte={plier(`${p.motCle ?? f.titre} …`)}` : pour la famille fusionnée, `motCle` (« Softs », « Bières ») remplace le titre « Boissons » au lieu de s'y ajouter.
- Preuve : « boissons » 0 ligne, « boisson » 0, « softs » 10, « biere » 5. La page affiche « Aucun plat ne correspond » alors que la famille VIII s'appelle « Boissons ». Régression de la correction F2-02.
- Correction : `plier(`${f.titre} ${p.motCle ?? ''} ${p.nom} ${p.description}`)`.

### F2-B · F2 · Une seule photo pour tout le site
- Preuve : `four-pizza.webp` à l'accueil et sur « La maison » ; carte et infos sans image de plat ni de lieu.
- Correction : deux ou trois photos (pâte, salle, plat) fournies par le client ou d'une banque libre, `placeholder: true`. Dépend d'une source accessible ; ne bloque pas la publication.

### F3-A · « oeuf » remonte aussi le bœuf
11 lignes dont « Bolognaise » (pâtes) et « Tagliata de bœuf », sans œuf. Chercher en début de mot (`\boeuf`).

### F3-B · Retour du filtre incomplet
Les compteurs restent « 7 choix » quand une seule ligne est affichée ; aucun nombre de résultats annoncé (pas de `role="status"`) ; après effacement, les 8 familles restent ouvertes (86 lignes sur mobile, fermées à l'arrivée).

### F3-C · Recherche hors de portée dans la liste sur mobile
Le champ n'est plus collant sous 900 px (il passe sous l'en-tête) : depuis le bas de la carte il faut remonter. Un bouton « Chercher » dans la barre des familles suffirait.

### F3-D · « La maison » se répète
« Depuis 12 ans à Boninne » (surtitre), « 12 ans à Boninne » (part I), « depuis 12 ans à Boninne » (titre du four) sur la même page ; « à table comme en cuisine » n'est pas tiré du dossier. Garder une occurrence.

### F3-E · Texte générique non repris (ancien F3-09)
« Ce que la maison sert en premier » (accueil), « La maison a ses pages Instagram et Facebook. » (infos).

### F3-F · Plan : « Boninne » traversé par la route (ancien F3-10)
`src/pages/infos.astro:53`, `full-1440-infos.png`. Remonter le libellé d'une dizaine d'unités.

### F3-G · Logo d'en-tête illisible (ancien F3-12)
Vignette d'environ 96 × 76 px au bureau, moins sur mobile ; « BONINNE » à quelques pixels de haut.

### F3-H · Accueil : le titre mord le médaillon (ancien F3-14)
`home/d-01-hero.png` : « au feu » recouvre le cercle doré et le bas de la photo ; les rinceaux sont coupés par un bord vertical net de part et d'autre.

### F3-I · Deux `contentinfo`, petites cibles (ancien F3-13)
axe `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages ; liens du pied et téléphone hauts de 19 px, itinéraire 20 px.

### F3-J · Détails de géométrie
À 320 px, « La carte » et « La maison » passent sur deux lignes dans la barre basse ; à 1440, le texte de la part III de « La maison » touche l'anneau du médaillon.

## Ce qui est bien (à ne pas casser)
1. La roue des familles, nommée sur mobile comme au bureau, et les ancres qui ouvrent la bonne famille sous la barre.
2. La carte complète en HTML, la recherche sans accents, le message « Aucun plat ne correspond » et le repli sans JavaScript.
3. La page « Venir » (numéro en grand, horaires, plan) et la 404 dessinée.

## Notes
- « La maison », « Venir » et la 404 manquaient aux captures de QA : capturées ici. En capture pleine page, le cadran de « La maison » paraît effacé et tourné : artefact des animations liées au défilement (captures au défilement nettes).
- Pas d'artefact de suivi publié pour cette passe.
