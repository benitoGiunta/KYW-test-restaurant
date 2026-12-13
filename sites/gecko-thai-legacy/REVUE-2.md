# Revue legacy · Gecko Thai Kitchen & Take Away · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : signalétique de comptoir à emporter, fond papier kraft, aplats orange (Namur) et bleu (Grez-Doiceau), titres Jost en capitales, qui aiguille le visiteur vers l'une des deux adresses puis la carte, les horaires et le téléphone.

Méthode : `dist/` (20:00) postérieur à tout `src/` et `public/` (`find -newer` vide) ; QA-revue2 (captures 20:05) postérieur au dist, réutilisé (planche de l'accueil lue, captures d'accueil et de Grez-Doiceau refaites à 1440x900). Mesures maison sur mon propre serveur (port 4781, PID 8737, arrêté) : axe-core complet (node_modules) sur 9 pages x 1440 et 390 px après défilement par 300 px, console, requêtes, débordement (enfants hors fenêtre), images cassées, cibles tel/mailto, liens (27 distincts, 6 externes, 0 mort), CLS/LCP sous CPU x4 + 4G lente en deux passes, JSON-LD confronté à `donnees.json`, Tab et reduced-motion. Rien modifié dans le site.

Scores /10
- Design 7,5 : le hero d'accueil est maintenant composé (h1 299-534, lead, bouton, bloc centré dans 1440x900, `home` capture) ; identité d'aplats cohérente ; le h1 « GECKO GREZ- / DOICEAU » se coupe encore au trait d'union.
- Usabilité 8 : 0 débordement sur 18 cas, 0 cible tel/mailto < 23,5 px, Tab : lien d'évitement puis nav, anneau 3 px solide, reduced-motion sans texte à l'opacité 0.
- Créativité 6 : inchangée, parti pris net mais sage hors hero.
- Contenu 8,5 : 0 fait faux, 0 invention ; slogan ramené à 2 occurrences sur l'accueil ; prix de l'accueil désormais nommés « cornet » / « boîte » ; JSON-LD identique à `donnees.json`.
- Technique 8,5 : 0 erreur console, 0 requête en échec, 0 violation axe (toutes sévérités, 18 cas), CLS mobile 0,000 sur 7 pages x 2 passes ; seul point faible : LCP de la galerie à 2,9 s.

## Vérification des corrections annoncées (REVISION-1)
| Finding | Verdict | Preuve |
|---|---|---|
| F1-1 CLS mobile Namur | CORRIGÉ | CLS 0,000 aux 2 passes sur accueil, namur, grez-doiceau, galerie, traiteur, contact, carte-namur (avant : 0,140) ; `document.fonts` : Jost 700 et Karla `loaded` ; `fonts.googleapis` : 0 occurrence dans les 9 pages ; 2 `preload` woff2 présents |
| F1-2 JSON-LD | CORRIGÉ | `ld+json` = 1 par page (9/9), JSON valide, `@graph` de 2 `Restaurant` (1 selon REVISION sur les pages d'établissement : en fait 2 partout, sans écart de contenu) ; adresses, tél. `+32 81 41 48 88` / `+32 10 68 07 02`, geo et horaires (Namur mar-sam 11:30-14:30 / 17:30-21:30 ; Grez-Doiceau mar 17:00-21:30, mer-dim 11:00-14:00 / 17:00-21:30) identiques à `donnees.json` ; 0 `aggregateRating` |
| F2-1 hero accueil | CORRIGÉ | capture 1440x900 : bloc texte au centre vertical, plus de vide de 400 px |
| F2-2 slogan | CORRIGÉ | « Pas de précuit, pas de réchauffé » : 2 fois sur l'accueil (lead + h2), 1 sur Namur, 0 ailleurs ; « Cuisiné à la demande » en 1re ligne de liste |
| F2-3 double contentinfo | CORRIGÉ | `footer, [role=contentinfo]` = 1 sur 18 cas ; axe complet 0 violation (landmark-no-duplicate-contentinfo disparu) |
| F2-4 méta | CORRIGÉ | canonical, 7 balises `og:*`, `twitter:card` sur 9/9 pages ; og:image = `photos/plat-curry-basilic.webp` |
| F2-5 prix accueil | CORRIGÉ | « Namur cornet dès 8,50 € / Grez-Doiceau boîte dès 14,50 € » (Pad Thai et Keng Deng), mobile compris (planche `m-03`) |
| F2-6 cibles 19 px | CORRIGÉ | 0 lien tel/mailto < 23,5 px sur 9 pages x 2 largeurs ; 404 : tél. 26 px |
| F3-1 title accueil | NON CORRIGÉ malgré l'annonce | `<title>` = 74 caractères (`src/pages/index.astro:11`), REVISION annonce 70 ; audit QA : WARN 74 |

## Findings (tous gravités confondues, triés)
Aucun F0, aucun F1.

### F2
- **F2-1 · LCP mobile de la galerie 2,9 s** (seuil 2,5 s ; 2 passes CPU x4 + 4G lente : 2816 et 2908 ms ; les 6 autres pages 0,75 à 1,06 s). Élément LCP : la première photo `plat-curry-basilic.webp` (800 px, ~100 Ko) en `loading="lazy"`, `fetchpriority="auto"`. Correction : `loading="eager"` + `fetchpriority="high"` sur la première (ou les deux premières) image de `src/pages/galerie.astro`, puis remesurer (cible < 2,5 s).

### F3
- **F3-1 · `<title>` de l'accueil à 74 caractères** (annoncé corrigé) : « Gecko Thai Kitchen, cuisine thaïlandaise à emporter, Namur et Grez-Doiceau » → par exemple « Gecko Thai Kitchen, cuisine thaïlandaise à emporter, Namur et Grez » est faux ; préférer « Gecko Thai Kitchen · cuisine thaïlandaise à emporter, Namur » ou retirer « cuisine » (≤ 70).
- **F3-2 · h1 « GECKO GREZ- / DOICEAU » coupé au trait d'union** à 1440 px (2 lignes, capture refaite) : U+2011 ou `white-space: nowrap` sur « Grez-Doiceau ». Non traité (déclaré non traité).
- **F3-3 · Horaires « 11:30 à 14:30 »** (5 occurrences sur l'accueil) : « 11 h 30 à 14 h 30 » en français de Belgique. Non traité.
- **F3-4 · Carte mobile (390 px)** : la description des plats se compose dans une colonne d'environ 100 px (« Nouilles de riz sautées avec des pousses de soja… » sur 6 lignes, `m-03-scroll.png` de l'accueil) ; élargir la colonne ou passer les prix sous le nom. F3-3 et F3-4 de la revue 1 (galerie : dernière photo seule ; répétition « en face du Colruyt ») non revérifiés.

## Ce qui est bien (à ne pas casser)
1. Les polices locales préchargées : CLS 0,000 partout, plus aucune requête tierce.
2. Le JSON-LD, les méta (canonical, OG, twitter) et le pied unique (un seul `contentinfo`, `kyw-footer` intact, mention « Maquette KYW… » et `noindex` sur 9/9 pages).
3. Le hero d'accueil recentré et les prix nommés « cornet » / « boîte » ; contenu toujours fidèle au dossier (0 fait faux, 0 invention).

## Limites
Sloplint non relancé (rôle de la révision, non exploitable en `file://` selon la passe 1). Serveur arrêté (`kill 8737`).
