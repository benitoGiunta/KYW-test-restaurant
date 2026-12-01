# Revue awwwards · Chez Rouge · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : un bistrot dessiné au trait (façade et bonhomme du logo) en grands titres condensés noirs, rouge réservé aux actions, carte et horaires traités comme un tableau d'affichage ; inchangé depuis la passe 1.

Hypothèses : `QA-revue2.md` est postérieur à la révision (dist 02:37, captures 02:42) mais ne couvre que l'accueil, la carte et une 404 interrompue : j'ai donc refait mes mesures sur le `dist/` actuel (identique à `sites/chez-rouge-awwwards/dist`), serveur propre port 4793 (PID 5448, arrêté). Scripts maison : 5 pages x 7 largeurs (320 à 1920 px), axe-core complet de `node_modules` à 320, 390 et 1440 px, texte du h1 mesuré noeud par noeud (et non par `Range` du bloc, qui renvoie la boîte), LCP/CLS sous CPU x4 + 4G lente en 2 passes, reduced-motion, Tab, menu mobile. Planches : `.shots-chez-rouge-awwwards-revue2b/` (`planche-mobile.png`, `planche-home.png`, `404-*.png`).

## Vérification des corrections annoncées par REVISION-1
| id | annoncé | constat passe 2 |
|---|---|---|
| F1-1 formulaire coupé | corrigé | CONFIRMÉ : `scrollWidth` = largeur à 320, 360, 390 px ; right max des champs 304 / 344 / 374 ; captures `res-320.png`, `res-360.png` propres |
| F2-1 double `contentinfo` | corrigé | CONFIRMÉ : 1 seul `<footer>` par page (5 pages), axe complet 0 violation à 320, 390, 1440 px |
| F2-2 libellés du tableau | corrigé | PARTIEL, voir F2-1 ci-dessous : plus de débordement, mais « BOIRE » et « MANGER » se coupent en « BOIR / E » et « MAN / GER » à 320, 360 et 390 px |
| F2-3 h1 réservation 768 px | corrigé | CONFIRMÉ : texte right 656 pour une fenêtre de 768 (était 794) ; 360 à 1440 px : texte toujours dans la fenêtre sur 5 pages, aucun « HORS » |
| F2-4 `_blank` | corrigé | CONFIRMÉ : le lien Plan de la réservation porte `target="_blank" rel="noopener"` |
| F2-5 « à Chez Rouge » | corrigé | CONFIRMÉ : « Réserver une table à Chez Rouge, rue Saint-Jean 7 à Namur… » (140 car.), `og:description` identique |
| F2-6 404 desktop | corrigé | CONFIRMÉ : à 1440 x 900 titre sur 3 lignes, boutons à 657-709 px ; 1280 x 720 : 611-663 ; 1920 x 1080 : 787-839 ; `404-1440.png` |
| F3-1 ajouts non prouvés | corrigé | CONFIRMÉ : 0 occurrence de « elle suit le marché », « indiquez le jour », « nouveau bistrot », « assiettes se préparer » dans le texte rendu |
| F3-2 nom du logo | corrigé | CONFIRMÉ : `aria-label` = « Chez Rouge, accueil » ; premier arrêt Tab « Aller au contenu » |
| F3-3, F3-4, F3-5 | non traités | confirmé non traités (`planche-home.png` : grands blancs encore présents sous « Affogato » et autour de « La cuisine est dans la salle ») |

## Scores /10
- Design 7,5 : identité toujours forte et cohérente ; les grands vides de l'accueil desktop subsistent et le tableau mobile casse ses libellés.
- Usabilité 7,5 : formulaire utilisable dès 320 px, menu mobile correct (`aria-expanded` true puis false après Échap, focus rendu à « Menu »), 18 arrêts Tab tous avec contour visible (sauf le sélecteur natif de date).
- Créativité 7 : inchangée (tracé de façade, tableau d'affichage) ; survol de la carte toujours discret (F3-3).
- Contenu 8 : faits conformes à `donnees.json` (adresse, tél. +32 81 13 74 73, e-mail, horaires 12:00-14:30 / 18:00-21:30, prix, presse) ; les inventions de la passe 1 sont retirées.
- Technique 8,5 : build présent, 0 erreur console et 0 requête échouée (45 chargements), 0 violation axe, 0 débordement de page (5 pages x 7 largeurs), LCP mobile 868 à 1244 ms, CLS 0,003 à 0,008 (identique en 2 passes), reduced-motion 0 texte caché, 12 URL de liens et de fichiers (robots, sitemap, og) en 200.

## Findings (triés par gravité)

### F1 majeurs
Aucun.

### F2 mineurs
- **F2-1 · Accueil mobile : les libellés « BOIRE » et « MANGER » du tableau se coupent au milieu du mot.** `src/styles/site.css:65` : la correction de REVISION-1 ajoute `overflow-wrap: anywhere` et `width: 24 %` sur `tbody th`, mais le tableau est en `table-layout: fixed` : la largeur vient de la première ligne (`thead th`), donc la colonne reste à 1/8 de la largeur (45 px à 390 px, 41 px à 360, 36 px à 320) et le mot est coupé de force (« BOIR / E », « MAN / GER »). Le débordement a disparu mais le défaut visible demeure, et REVISION-1 annonce « corrigé » sur la seule mesure `scrollWidth`. Preuve : `planche-mobile.png` (3e image, 390 px) ; mesure th 44 px de large pour un texte « MANGER » en 16,8 px. À 701 px, « Manger » dépasse encore de 3 px sa cellule (scrollWidth 84 pour 81). Correction attendue : fixer la largeur sur la cellule de tête (`thead th:first-child { width: 4.5rem }` ou `<col>`) ou, sous 700 px, réduire à `font-size: 0.7rem` avec `letter-spacing` nul, et retirer `overflow-wrap: anywhere` ; vérifier à 320, 360, 390 px et à 701 px.

### F3 finitions
- **F3-1 · 404 : l'accent de « MÈNE » touche la ligne du dessus** (le grave coupe le bas du « A » de « TRAIT » à 1440 px et à 390 px, `404-1440.png`, `planche-mobile.png`). Correction : `line-height` du h1 `.perdu` à 0,95 au minimum ou `padding-top` sur chaque ligne.
- **F3-2 · Méta description de la carte trop longue** : 165 caractères (`carte/index.html`), les autres pages font 114 à 155. L'ETAT annonce « descriptions < 160 ». Correction : retirer « Charcuteries et fromages de chez KAAS » ou raccourcir.
- **F3-3 · « Relevée sur chezrouge.be le 1er décembre 2026 »** (`src/data/site.ts:24`, `carte.astro:11`) : date de relevé en dur absente du dossier (qui ne donne ni date ni source de relevé de la carte). Plausible (date du jour de construction), mais à justifier ou à marquer illustrative.
- **F3-4 (reporté de la passe 1) · survol des lignes de la carte discret** (prix qui vire au rouge, filet) : renforcer par un décalage ou une inversion.
- **F3-5 (reporté) · rythme vertical desktop de l'accueil** : grands vides sous « Affogato comme un tiramisu » et autour de « La cuisine est dans la salle ».
- **F3-6 (reporté) · formulaire `mailto:` en `text/plain`** : honnête (bouton « Ouvrir mon e-mail »), corps brut `champ=valeur` ; acceptable pour une maquette.

### Contrôles sans écart
- Mention « Maquette KYW, certaines données sont illustratives. », 1 logo KYW (`kyw-footer__logo`), `noindex` : présents sur les 5 pages ; `lang="fr"`, 1 seul `h1`, titres uniques (« La carte | Chez Rouge », « Histoire | Chez Rouge », « Réserver | Chez Rouge », « Page introuvable | Chez Rouge »), og:image, favicon, JSON-LD présent sur chaque page.
- Liens : internes, ancres `#entrees`, tel, mailto, Instagram, presse (Vif, Moustique, G&M) cohérents avec le dossier ; réservation en ligne vers `https://www.chezrouge.be` (URL Zenchef du dossier).
- Pas de tiret cadratin, pas de tutoiement, pas de filler repéré dans le texte rendu ; ponctuation française correcte.

## Ce qui est bien (à ne pas casser)
1. Le dessin de façade et le bonhomme du logo comme seules images : identité honnête et cohérente, LCP mobile 1,2 s.
2. Le tableau « Boire et manger » en desktop (noir, mardi courant en rouge, cases fermées hachurées) : à corriger seulement sur mobile.
3. Formulaire de réservation désormais propre dès 320 px, boutons pleine largeur, menu mobile plein rouge avec focus géré.
