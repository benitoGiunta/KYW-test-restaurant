# DESIGN : Brasserie Sauvenière (Les Grignoux), variante awwwards

## Brief
Sujet : brasserie du cinéma Sauvenière (ASBL Les Grignoux), place Xavier Neujean 12, Liège. Maquette basée sur la Brasserie Sauvenière (hypothèse : l'entité est une ASBL de cinémas). Publics : spectateurs avant ou après séance, déjeuner en semaine (suggestion du chef 15 €), habitués, touristes. Métier : venir (pas de réservation), lire la carte, appeler. Ressources : 2 photos de salle (dont une du Caféo, Namur), 3 logos, carte du PDF du 13/05/2026. Contraintes : statique, `base` /les-grignoux/awwwards/. Hypothèses : voir `src/data/site.ts`.

## Trois concepts
| | A. Le brailleux (service) | B. Le générique (métier du cinéma) | C. L'escalier (lieu) |
|---|---|---|---|
| Idée | la carte appelée à voix haute au comptoir | tout le site est un générique de fin : rôles à gauche, noms à droite | la photo de l'escalier tournant noir devient la structure : page en spirale |
| Territoire | process, culture locale | matière du métier, nom | lieu |
| Règle de mise en page | tickets numérotés | axe central, rôle / nom | rotations |
| Verbe | appeler | défiler | tourner |
| Voix typo | mono de ticket | grotesque serré + mono de rôle | grotesque |
| Palette | papier thermique | noir de salle, lumière de projecteur, vert banquette | noir, vert |
| Signature | le numéro s'allume | le projecteur de rail descend le générique | la page pivote |
| Ancre | le « brailleux » qui prévient quand le plat est prêt | brasserie à côté du cinéma, CinéMiam (repas + café + film 30 €) | escalier tournant (photo 01) |
| Originalité / adéquation / faisabilité / portabilité | 3 / 4 / 4 / 3 | 4 / 5 / 5 / 1 | 4 / 3 / 2 / 2 |

Test de l'échange : B ne tient qu'avec un lieu qui sert des repas à côté d'un cinéma. Retenu : B. De A, on garde un détail (« le brailleux » dans le texte et le pied) ; de C, le recadrage vertical de la photo à l'accueil.

## Concept Card
- **Idée** : le site est le générique de fin du film qu'on vient de voir : rôles à gauche de l'axe, noms à droite.
- **Métaphore** : la carte est une distribution (catégorie = rôle, plat = nom, prix = ligne de droite).
- **Signature (et recette)** : le projecteur de rail : un faisceau chaud suit le défilement du générique et allume la ligne sous lui (phase 2, motion.md scrub + tick GSAP).
- **Émotion (3 premières secondes)** : entrer dans une salle sombre, un titre en grand, une lumière sur la salle.
- **Verbe** : défiler.
- **Capture** : la carte, axe central, rôles en grands titres à gauche, prix en mono à droite.
- **Ancre** : brasserie du cinéma Sauvenière, CinéMiam, projecteurs sur rail visibles sur la photo 01.
- **Théâtre** : loader non (un restaurant doit montrer horaires et téléphone tout de suite) ; GL non (aucune image à déformer, une photo de salle et du texte ; budget mobile). Transition de page : rideau de cinéma à deux pans.

Le concept tient au pied (la fin du générique : adresse, téléphone, horaires en rôles), à la carte, à la page Venir et à la 404 (« Rôle : la page que vous cherchiez. Interprète : introuvable »).

## Système
- **Palette** (références : photo 01 de la salle, lumière tungstène d'un projecteur de rail) : ground `#0c0e0b`, ink `#ece6d3`, muted `#a4aa96`, line `#2c3328`, accent `#b9cc4c` (vert pistache des banquettes), curtain `#16200f`. Écran blanc : `#ece6d3` / `#0c0e0b`. Justification : l'accent vert sur noir vient de la photo, pas d'un réflexe « acide sur noir » ; le crème sert d'encre et d'écran, jamais de fond dominant.
- **Typo** : Familjen Grotesk 400 à 700 (display et corps), DM Mono 400 et 500 (rôles, prix, légendes). Échelle fluide `--t-mega` (3,4 à 13,5 rem) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs`. Display : interligne 0,92, interlettrage -0,035em (mega -0,035 via `.display`). Prix `tabular-nums`, insécables.
- **Grille** : 12 colonnes (stack à 60 rem). Lignes fortes : l'axe central du générique et la marge gauche (gutter). Humeurs d'espacement : serre, normal, aéré, entracte. Rayon 0.
- **Mouvement (planifié)** : easing `ease.out`/`inOut` de l'engine ; hover n°1 CTA et navigation : le texte défile (Roll) ; n°2 plats et images : le projecteur s'allume (les autres lignes s'estompent) ; n°3 liens utilitaires : couleur. Repos : le faisceau du projecteur dérive très lentement sur le hero (phase 2).
- **Plan de composition (accueil)** : affiche (titre + cinémascope 2,39) ; énoncé ; écran blanc (billets 15 € et 30 €) ; extrait du générique (index) ; paire asymétrique au comptoir ; pied (fin du générique). Carte : générique complet, rôle collant. Mobile 390 : axe à gauche, rôle au-dessus des noms, hero recomposé (photo 16/9 au-dessus du texte).
- **Test de généricité** : « une brasserie sombre à serif et accent chaud » ? Non : l'axe central de générique et l'écran blanc en sont absents des modèles. Changé : le hero n'est pas centré, l'accent n'est pas terracotta, la carte n'est pas en deux colonnes marchandes.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange (tableau ci-dessus).
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni mise en place, ni cadre, ni solde, ni phrase unique) ; le cinémascope du hero est un recadrage, pas un cadre de viewport.
3. [x] Concept Card au format exact, verbe « défiler ».
4. [x] Concept au pied (`Footer.astro`), à la carte (`carte.astro`), à Venir, à la 404 (`404.astro`, `.credits`).
5. [x] Moment signature : le projecteur de rail sur le générique (recette en phase 2).
6. [x] Palette 6 rôles, références nommées (photo 01).
7. [x] Aucun des défauts : pas de crème+terracotta, pas d'acide sur noir pur (pistache de photo, justifié), pas de violet, pas de verre, pas d'eyebrow sur chaque titre (seulement mono de contexte sur 4 pages), pas de 01/02/03, pas d'Inter/Fraunces/Playfair.
8. [x] Test de généricité ci-dessus.
9. [ ] Détails 7 vs 8 : sélection dans l'accent (`site.css` ::selection), focus dans l'accent (engine.css), favicon `public/favicon.svg`, OG composée (`public/og.png`, à refaire en phase 3 après animations), pied en composition finale, 404 dans le concept ; reste le contrôle en phase 3.
10. [x] Polices : 3 fichiers, 2 préchargés (`Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`), sauts mega / xl / l.
12. [x] Display réglé (`.display` : 0,92, négatif, balance).
13. [x] Corps 17 à 19 px, UI 13 à 14 px.
14. [x] Typographie française : insécables (`site.ts`, `carte.ts`), « », ’.
15. [x] Grille 12 col., axe central + marge gauche (pas de cadre quatre coins : le générique n'en a pas, justifié).
16. [x] Familles d'accueil : affiche, énoncé, écran, index, paire, pied : chacune une fois.
17. [x] Hero en 3 s : nom, brasserie, CTA Venir et Appeler visibles à 1280×720 (CTA bas 550 px).
18. [x] Mobile 390 recomposé (axe à gauche, hero réordonné) ; pas de strip horizontal nécessaire.
