# Revue legacy · Brasserie Le Bovesse · passe 3

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 3 F3)

Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une brasserie namuroise en vert sapin, héros escalope-sauce avec carte « Réserver une table », menu de Noël à 55 € en grand chiffre, carte en listes à prix et section crème pour les horaires ; sobre, lisible et exact, les trois corrections de la passe 2 tiennent, mais une photo de la véranda aux clients nets reste servie dans le dossier publié.

Fraîcheur des preuves : `src/` et `public/` plus anciens que `dist/` (`find -newer` vide, dist 10:45:45) ; captures de QA-revue3 (10:53) postérieures au dist, donc réutilisées (planches accueil et carte lues, 404 brute écartée). Contact absent des captures du QA : mesuré et capturé ici. Serveur propre port 4821, PID 22773, arrêté par `kill`. Scripts maison `.shots/bov3-mesure.mjs` (axe-core de `node_modules`, console, requêtes, débordement, cibles, balises, JSON-LD ; 4 pages × 1440 et 390 px), `bov3-cap.mjs` (boîtes des 3 photos corrigées à 1440, 1024, 768, 390, 320 px), `bov3-foc.mjs` (16 Tab × 2 largeurs, menu mobile), `bov3-ct.mjs`.

## Vérification des corrections annoncées (REVISION-2)

| id | annoncé | constat | verdict |
|---|---|---|---|
| F1-2 bandeau terrasse | recadré sur le haut (toit, arbres, baies), `toit-*`, ratio 11/2, `terrasse-*` supprimés | `bov3-1440-terrasse.png` / `bov3-390-terrasse.png` : arbres, tentes de marché, toit et baies de la véranda ; deux ou trois passants de moins de 30 px au loin, non identifiables ; `toit-1600.webp` = 1600×290, boîte 1440×262 (ratio 5,5), 390×140 sur mobile ; aucun `terrasse-*` dans `public/` ni `dist/…/legacy/photos/` ; légende conservée | corrigé |
| F2-1 alt plateau | alt réécrit, 0 « tasses » | `site.ts:42` et `index.html` : « Un serveur en chemise blanche porte un plateau de bières et d’une boisson citronnée, vu sans visage » ; 0 « tasses » sur index, menu, contact ; cadrage (`bov3-pl-d.png`) : 3 bières Jupiler et un verre citronné, manche, stylo, aucun visage (silhouettes sombres floues derrière la vitre) | corrigé |
| F2-2 photo de contact | coupée à la hauteur du flou, 980×182, ratio 16/5 | `bov3-ct-1440.png` : image 640×200 nette, toit, parasol fermé, arbres, plus de zone floutée ; 358×112 à 390 px ; 1440 à 320 px sans débordement | corrigé (image sombre et peu parlante, voir F3-1) |

Vérifs de la révision recontrôlées : `scrollWidth` = largeur de fenêtre sur accueil, menu, contact et 404 à 1440 et 390 px, et sur les 3 pages à photo à 1024, 768, 320 px ; `noindex` présent partout.

Régression : aucune. Build OK (QA-revue3 : exit 0). Axe : 0 violation sur 4 pages × 1440 et 390 px (la violation `color-contrast` à 4,36 : 1 du QA sur la « 404 » est la réponse brute du serveur ; la vraie `404.html` est à 0). Console 0, requêtes en échec 0, réponses ≥ 400 : 0. Cibles < 24 px : 0. Un `h1` et `lang="fr"` par page, `noindex`, mention « Maquette KYW, certaines données sont illustratives » et un seul `.kyw-footer__logo` sur les 4 pages, un seul `contentinfo`. JSON-LD `Restaurant` à 3 `openingHoursSpecification` sur les 4 pages. Clavier : 16 Tab à 1440 et 390 px, outline visible partout (le « focus invisible » de « Voir toute la carte » dans le QA est un faux positif). Menu mobile (popover) : Accueil, La carte, Contact, 56 px de haut. Liens internes et ancres : `/menu/#…`, `#noel`, `menu-noel.jpg`, `carte-boissons.pdf`, `logo.png` présents ; Zenchef, Facebook, Instagram, `tel:+3281307665`, `mailto:info@lebovesse.be` identiques à `donnees.json`. « Plus de 18 personnes : par téléphone ou par e-mail » est dans `donnees.json` (`outil`). Prix, textes et horaires non modifiés depuis la passe 2 (0 écart alors).

## Scores /10
- Design : 7. Rythme vert/crème et typographie nets (`d-01-hero`, `m-05-scroll`) ; la page reste verte d'un bout à l'autre et le bandeau terrasse montre des tentes de marché plutôt qu'une terrasse.
- Usabilité : 8. Réservation et téléphone dans le premier écran, 0 cible < 24 px, menu mobile, outline sur 16 arrêts, 0 débordement de 320 à 1440 px.
- Créativité : 5. Parti pris inchangé (vert sapin et escalope), rien de propre au lieu ; la terrasse, atout du lieu, n'est suggérée que par un toit.
- Contenu : 8. 0 écart avec `donnees.json`, 0 invention, JSON-LD exact, alt du plateau juste ; légende du bandeau à nuancer (F3-1).
- Technique : 8. Build OK, console 0, axe 0 sur 8 cas, LCP mobile 724 ms (accueil) et 844 ms (carte), CLS 0, 648 Ko pour la page la plus lourde ; polices TTF encore livrées.

## Findings

### F2
- **F2-1 · Photo de la véranda aux clients reconnaissables encore publiée.** `public/photos/veranda-800.webp` (57 Ko) et `veranda-1600.webp` (178 Ko), recopiées dans `dist/brasserie-le-bovesse/legacy/photos/` : sans lien depuis le HTML ni le CSS (grep négatif), mais servies à l'URL directe ; `bov3-photos.png` : une dame souriante et un homme à lunettes au premier plan, une douzaine d'autres convives, tous nets. `dossier.md` § Photos : « clients reconnaissables : recadrer ou flouter, usage d'ambiance » ; la révision a supprimé `terrasse-*` mais pas ce fichier, et `site.ts:46` garde l'entrée `veranda` (alt « tables occupées »). Correction : supprimer `veranda-800/1600.webp` de `public/` (et l'entrée `veranda` de `site.ts`), rebuild, vérifier `ls dist/brasserie-le-bovesse/legacy/photos/` : plus aucun fichier de client reconnaissable.

### F3
- **F3-1 · Bandeau terrasse peu parlant.** `index.astro:49` : le crop montre tentes blanches, camionnette et arbres de la place (jour de marché) ; la légende « La grande terrasse et la véranda couverte accueillent 100 couverts au total. » parle d'un lieu que la photo ne montre qu'au toit. Correction : serrer le recadrage sur la véranda (`pos` vers la droite, 70 % 40 %) ou nuancer la légende.
- **F3-2 · Polices** : Gabarito et Manrope depuis `fonts.googleapis.com`, sans `preload`, 3 fichiers TTF (286 Ko) par page (inchangé).
- **F3-3 · Pas de `robots.txt` ni de `canonical`** (WARN du QA) ; sans effet tant que `noindex` est posé. « 55 € » encore 3 fois sur l'accueil et « 9 h 00 à 23 h 00 » répété 2 fois (inchangés).

## Ce qui est bien (à ne pas casser)
1. La section crème des horaires (`.band--cream`) et le badge « Aujourd'hui ».
2. Le recadrage du plateau (3/2, sans visage) et le nouvel alt.
3. Le JSON-LD `Restaurant`, les méta OG et le pied KYW (un logo, mention, noindex) sur les 4 pages.

## Pièges et hypothèses
- Hypothèse : un fichier servi mais non référencé compte comme publié (Vercel sert `dist/` tel quel), d'où F2 et non F3.
- Captures `h-*` du QA non rouvertes (survol inchangé depuis la passe 1) ; sloplint non relancé ; auto-notation `self`, pas de jury indépendant.
- La 404 de la planche QA est la réponse brute de `serve.mjs` : ignorée, `404.html` réelle mesurée (axe 0).
