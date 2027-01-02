# Revue raw-skills · Le D’Arville · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 8)

Lecture en une ligne de l’idée du site : la vague bleue du mur de la salle devient le motif d’une ferme-table (bandeaux ondulés, lambris blond, Fraunces italique, orange du monogramme).

Preuves : `QA-revue2.md` et ses planches (accueil, carte), postérieures au build révisé ; contrôle maison sur les 5 pages (accueil, carte, maison, venir, 404) à 320/390/768/1024/1440/1920 px en reduced motion ; captures maison et venir ; LCP bridé ; vague au pointeur ; ancres de la carte.

## Corrections annoncées par REVISION-1

| id | état | preuve |
|---|---|---|
| F1-1 homard | confirmée | vedette avec `02-salle` ; la 05 est à côté des « Plats », homard hors de cette liste |
| F1-2 congés 2027 | confirmée | accueil, Venir sous le tableau, pied ; dates conformes au `dossier.md` |
| F1-3 phrase inventée | confirmée | absente de `dist/` |
| F1-4 filets sans prix | confirmée | 0 filet sans prix sur 30 cas (5 pages × 6 largeurs) |
| F1-5 images, LCP | confirmée | 390 px DPR 3, CPU ×4, réseau 1,6 Mbit/s, 2 passes : LCP accueil 2,06 / 2,07 s, CLS 0, 524 Ko, aucun fichier > 300 Ko |
| F2-1 en-tête | confirmée, avec un effet de bord (F2-A) | 96 px à 320/390, 61 px à 768 ; ancres : titre sous la nav à 320/390/700/768/1440 |
| F2-2 h1 | confirmée | une ligne de 320 à 1920, sur le bleu |
| F2-3 bande des menus | confirmée | deux colonnes alignées (`home/d-03-scroll.png`) |
| F2-4 liste du domaine | confirmée | puces seules, tracé retiré |
| F2-5 menus | confirmée | « Les menus et le homard du vivier » ; Bon Plan sourcé (`site-actuel` : « simple, rapide et d’actualité ») |
| F2-6 répétitions | confirmée | frise courte, détail dans la section Villa |
| F2-7 plan, parking | confirmée | « Parking privé », « Schéma, sans échelle » |
| F2-8 étiquettes | confirmée | aucune étiquette « signature » |

Point que la révision déclarait non vérifié : la vague qui suit le pointeur ne touche pas le h1. Marge minimale entre le creux et le haut des capitales : 7 px (768×1024), 8 à 18 px de 1024 à 1920 ; CTA dans le premier écran.

## Scores /10
- Design 7,5 : univers tenu sur les cinq pages ; il reste les filets réduits à un tilde et les surtitres répétés.
- Usabilité 8 : réservation, téléphone, jours et congés trouvables, 0 débordement ; « Réserver » disparaît sur la carte mobile (F2-A).
- Créativité 7 : vague, lambris et fenêtres ondulées viennent du lieu ; le plan reste décoratif.
- Contenu 8 : noms, prix et congés conformes au dossier, aucune invention relevée ; quelques incohérences de forme.
- Technique 9 : 0 erreur console, 0 violation axe, 13 liens internes et ancres en 200, 0 texte caché en reduced motion, noindex, mention et logo sur chaque page.

## Findings

### F2
- **F2-A · Carte mobile sans accès à la réservation pendant la lecture** (`src/styles/global.css`, en-tête non collant sur la carte sous 38rem ; introduit par la correction de F2-1). À 390 px, l’en-tête est en `position: relative` (bas à -1718 px aux Entrées, -3666 px aux Desserts) : ni « Réserver » ni téléphone jusqu’à l’appel de fin de page. Correction : ajouter un « Réserver » compact dans la barre collante des rubriques, sans la faire grandir.

### F3
- **F3-1** (ex-F3-1) Surtitres en capitales encore présents sur les 5 pages (2 sur la carte et sur la maison).
- **F3-2** (ex-F3-2) La pastille d’adresse flotte toujours sur le ciel du hero.
- **F3-3** (ex-F3-3) « 19e » sans exposant dans la frise, `src/pages/maison.astro:10`.
- **F3-4** (ex-F3-4) « Tendance de saison 73 € » : menu noté « jusqu’au 20/12/2026 » dans `donnees.json`, à faire confirmer avant envoi.
- **F3-5** Carte : le chapeau annonce « cinq plats », la rubrique « Les plats » en liste quatre (le homard est en vedette au-dessus). Écrire « quatre plats et le homard ».
- **F3-6** Accueil : les descriptions des menus commencent en minuscule (« mises en bouche… », « servi en deux assiettes »), en majuscule sur la carte (`src/pages/index.astro`).
- **F3-7** Carte mobile : 8 filets sur 13 à 320 px et 5 sur 13 à 390 px font moins de 40 px et ressemblent à un « ~ » parasite (planche carte m-04, m-05). Les masquer sous cette largeur.
- **F3-8** Les congés apparaissent deux fois à la suite sur l’accueil (bloc horaires puis pied) et aussi deux fois sur Venir (WARN de l’audit).

## Ce qui est bien
1. La vague, le lambris et les fenêtres ondulées, tenus jusqu’au mobile, y compris avec la vague qui suit la main.
2. La carte en texte réel, prix conformes, ancres qui tombent juste et rubrique courante signalée.
3. Les congés 2027 affichés aux bons endroits : au 02/01/2027, le visiteur voit que la maison est fermée jusqu’au 6.

## Limites
- Pas de nouveau shoot ni d’audit complet : ceux de `QA-revue2.md` sont repris (0 FAIL, 3 WARN ; robots.txt et sitemap relèvent de la racine).
- La violation de contraste du QA vise la 404 brute de la racine, pas la 404 du site.
- JSON-LD sans horaires : les heures sont inconnues, l’omission est voulue.
