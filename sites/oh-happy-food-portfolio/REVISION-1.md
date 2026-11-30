# Révision 1 · Oh Happy Food · portfolio (30/11/2026)

Hypothèse : F0 = aucun (revue). Seuls F1 et F2 traités ; F3 non traités (hors liste). Rebuild OK (`q.sh revision-build pnpm build:site`, 7 pages).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/data/site.ts` : « Teambuilding dès 8 personnes » devient « Teambuilding sur devis » (le prix reste sur la ligne `prix`) ; le tracé SVG est généré au build par `Manuscrit` | `dist/.../index.html` contient « Teambuilding sur devis » ; plus de « Teambuilding dès » dans dist |
| F2-1 | corrigé | `partenaires.astro` (intro en voix du site + « Noms illustratifs », section valeurs remplacée), `site.ts` (précisions « à confirmer » retirées), `contact.astro` (intro et note du formulaire sans « site actuel »), `index.astro` (« dates à demander à Gwen ») | grep dist : 0 « site actuel » / « à confirmer » ; texte rendu des 6 pages : 0 occurrence |
| F2-2 | corrigé | légendes limitées au sujet : `ateliers.astro` (toasts, cake pops, croissants), `index.astro` (galette, salade ; note « tablier et matériel fournis » retirée sous la photo) ; description meta de `ateliers` précisée « ateliers adultes dès 8 personnes » | grep dist : 0 « pour les ateliers enfants », « à faire en atelier », « Galette en cœur…pour les enfants » |
| F2-3 | corrigé (partiel) | `engine/loader.ts` MIN 1,1 à 0,5 s et MAX 2,6 à 1,8 s ; `motion/setup.ts` sortie 1,23 s à 0,82 s | `is-loaded` à 1 976-2 040 ms à 1440 et 390 px (2 passes), contre 2 925-2 967 ms ; sous CPU x4 + 4G : 4,99-5,01 s contre 6,3-6,5 s (le reste est du réseau/JS avant le moteur) |
| F2-4 | corrigé | `public/photos/assiette-legumes-390.webp` (50 Ko) et `-780.webp` (112 Ko) ; `Polaroid.astro` prop `variantes` (srcset + sizes) ; hero d'accueil `variantes={[390,780]}` ; recompression de `assiette-legumes` (278 Ko), `biscuits-coeur` (278 Ko), `biscuits` (276 Ko) | LCP à 390 px sous CPU x4 + 4G : 2,31 s (2 passes), contre 3,76 s ; élément LCP = `assiette-legumes-780.webp` ; plus aucune photo > 300 Ko dans dist |
| F2-5 | corrigé | `partenaires.astro` : liste « Ce qu'on tient » retirée (reste sur `gwen/`) ; `ateliers.astro` : prix absent du bloc « Au programme » (`MenuDuJour prix={false}`) et phrase sans gluten allégée ; `traiteur.astro` : phrase sans gluten allégée et tampon « prix à demander » retiré (2 mentions au lieu de 3) | grep dist ; `ateliers/` : prix teambuilding 3 fois (2 lignes de sommaire + tarif) au lieu de 4 |

Non traités : F3-1 à F3-5 (finitions). Aucun débordement horizontal à 390 et 1440 px sur 6 pages (script maison). Pas de QA complète (rôle de la revue suivante).
