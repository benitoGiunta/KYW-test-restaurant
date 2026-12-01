# Revue awwwards · Les Terrasses du Prince · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : inchangée depuis la passe 1, une brasserie de Gembloux montrée comme une journée à deux services (nuit et ocre, frise horaire Midi / Soir, carte typographique, photos de salle en cadres francs) ; la révision n'a touché que des correctifs (JSON-LD, accessibilité, 320 px, typographie), pas la composition.

Preuves : `dist/` (01:30) postérieur à `src/` (01:22) et à REVISION-1 ; `QA-revue2.md` (01:37) postérieur au dist, donc réutilisé (accueil, carte, 404 : 0 erreur console, 0 requête en échec, LCP mobile 1 072 ms, CLS 0 mobile, audit 0 FAIL ; sa « 404 » axe serious et sa cible 128 x 20 viennent de la réponse brute de serve.mjs, hors périmètre, voir leçon commune). Mesures propres (script maison via q.sh, `.logs/rl2-tdp-mesure.log`, `rl2-tdp-cible.log`, `rl2-tdp-404.log`) : 5 pages (dont `/404.html` réelle) x 1440 / 390 / 320 = 15 cas, axe-core complet de `node_modules`, console, requêtes, débordements par élément, cibles tactiles, h1, lang, noindex, mention, logo. Captures dans `.shots/rl2/` (planches `rl2-hist.png`, `rl2-resa.png`, `rl2-pied.png` lues).

## Vérification des corrections de REVISION-1

| id | annonce | verdict | preuve |
|---|---|---|---|
| F1-1 JSON-LD samedi midi | corrigé | confirmé | JSON-LD de `dist/…/index.html` : 12:00-14:30 = Mon,Tue,Wed,Thu,Fri,Sun (sans Sat) ; 18:30-22:00 = 7 jours ; conforme à `donnees.json` et à la page (« Fermé » le samedi midi, `resa-1.png`) |
| F2-1 bande photos non focalisable | corrigé | confirmé | `.mur__bande` : `tabindex="0"`, `aria-label` « Photos de la salle, défilement horizontal », défilante à 390 et 320 ; axe `scrollable-region-focusable` absent sur l'accueil à 390 et 320 |
| F2-2 pied rogné / débordement 320 | corrigé | confirmé | `scrollWidth` = largeur de fenêtre (1440, 390, 320) sur les 5 pages, 0 élément hors écran ; `rl2-pied.png` : « Soir 18 h 30 à 22 h » entier à 320, Midi à gauche, Soir à droite |
| F2-3 logo sans nom à 320 | corrigé | confirmé | `aria-label="Les Terrasses du Prince, accueil"`, lien 44 x 44 px à 320 (168 x 44 à 390), axe `link-name` 0 sur 15 cas |
| F2-4 réservation sortante | corrigé | confirmé | 2 liens `target="_blank" rel="noopener"` + « (s’ouvre dans un nouvel onglet) » ; href Tablebooker du dossier inchangé |
| F2-5 espaces insécables | corrigé | partiel | pages carte, histoire, réservation, 404 : 0 espace simple avant `: ; ! ?` ou dans « » (NBSP : 89, 5, 9, 1). Accueil : 6 espaces simples restent, les 3 citations d'avis (`src/pages/index.astro:107`, `« {e.texte} »` avec espaces ordinaires). REVISION les disait « probables faux positifs » : ce sont de vrais résidus, d'effet visuel faible (guillemet fermant isolé en fin de ligne possible). Voir F3-8 |
| F3-2 débordement 1 px | non traité | levé en pratique | `scrollWidth` = viewport sur réservation 1440 et accueil 390 |
| F3-1, F3-3 à F3-7 | non traités | restent | voir ci-dessous |

## Scores /10
- Design 7,5 : inchangé, palette nuit/ocre tenue ; le pied à 320 px est désormais propre (`rl2-pied.png`) ; grands aplats vides restants (`hist-2.png`, `resa-3.png`, `resa-5.png`).
- Usabilité 8 : 0 violation axe serious/critical sur 15 cas, logo nommé, bande de photos au clavier, lien de réservation annonce l'onglet, 0 débordement de 320 à 1440.
- Créativité 6,5 : inchangé (frise à curseur d'heure et 404 « Entre deux services » ; pas de moment de mise en scène en plus).
- Contenu 8 : 0 fait faux (JSON-LD corrigé), 0 invention ; reste des phrases d'ambiance sans fait et un « signe la carte » au présent (`hist-0.png`, `hist-2.png`).
- Technique 8,5 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort (15 cas, 404 à 404 attendu seulement sur `/404.html`), LCP mobile 1,07 s, CLS 0 ; seul moderate d'axe : contentinfo dupliqué.

## Findings (triés par gravité)

**F0 : aucun.** **F1 : aucun.** **F2 : aucun** (F2-1 à F2-4 confirmés corrigés ; F2-5 ramené en F3-8, voir ci-dessus).

**F3-1 · Axe moderate sur les 15 cas : `landmark-no-duplicate-contentinfo`** (sélecteur `.pied` ; pied du site + `kyw-footer`). Non traité, volontairement (leçon commune : ne pas repeindre le composant). Correction : retirer le rôle `contentinfo` du pied du site ou du bandeau KYW si le paquet le permet.

**F3-3 · Zones vides ocre/nuit restantes.** `hist-2.png` (bas du bloc « noms cités », ~150 px d'ocre uni sous la liste), `resa-3.png` (haut du bloc « Menus de fêtes », ~100 px), `resa-5.png` (bandeau ocre vide avant le pied). Visibles en défilement réel (non seulement états de révélation). Correction : réduire les `padding-block` de ces sections.

**F3-4 · Prix à deux valeurs « 1 pièce 11 € | 2 pièces 17 € » coupés en mobile** : non traité, non remesuré (aucun changement dans REVISION). Correction : une valeur par ligne.

**F3-5 · Phrases d'ambiance sans fait** (« Deux services par jour, deux lumières dans la salle. », « Midi ou soir, la table est prête ») : non traité.

**F3-6 · Histoire au présent** : « signe la carte depuis février 2022 » (`hist-2.png`, ligne Pierre Résimont) alors que le dossier dit « à confirmer pour 2026 » ; la ligne porte déjà la mention. Correction : « a signé la carte en février 2022 ».

**F3-7 · Crédit « photos : Les Terrasses du Prince » en double dans l'accueil** (audit WARN) : non traité.

**F3-8 · Espaces simples résiduels dans les 3 citations d'avis de l'accueil** (`src/pages/index.astro:107`). Correction : `«\u00a0{e.texte}\u00a0»`. Reste de F2-5 mal classé « faux positif » dans REVISION-1.

Hors décompte : lien de marque de l'en-tête à 24 px de haut au bureau (206 x 24), juste au seuil WCAG 2.5.8 ; 44 px en mobile.

Faux positifs écartés : « 404 sans h1/lang » et axe serious de la 404 du QA (réponse brute de serve.mjs ; `/404.html` réelle : h1 1, lang fr, noindex, 0 violation sauf contentinfo), WARN sitemap/robots d'`audit.mjs`, `noindex, nofollow` conforme au prompt § 3.3.

## Ce qui est bien (ne pas casser)
1. Frise horaire Midi / Soir à curseur d'heure : identité propre, reprise dans le pied et la 404, intacte après révision.
2. Pied de page à 320 px : colonne unique, horaires Midi / Soir en deux colonnes lisibles, aucun rognage (`rl2-pied.png`).
3. Fiabilité des données : JSON-LD aligné sur les horaires réels, incertitudes affichées (« à confirmer pour 2026 »), mention KYW + logo unique + noindex sur les 5 pages aux 3 largeurs.

Décompte : F0 0 · F1 0 · F2 0 · F3 7.
