# Revue legacy · Les Terrasses du Prince · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : brasserie de Gembloux en carte de salle chaleureuse, crème, brun et rouge, portée par la photo de salle sur papier peint floral et par la carte complète, sans changement d'idée depuis la passe 1.

Scores /10 :
- design 7 : inchangé ; les lignes à prix multiples sont désormais lisibles à 360 et 390 px (crops `.row--multi`), mais les vides de la grille de la carte à 1440 px subsistent (QA-revue2 `terrasses-du-prince-item/planche.png`, F3-2).
- usabilité 8 : 0 recouvrement nom/prix sur 30 cas (6 pages x 5 largeurs : 360, 390, 412, 768, 1440), 0 débordement, 13 liens internes testés, 0 KO ; prix sous le nom en pile mobile, nom à 312 px (360) et 342 px (390).
- créativité 6 : inchangé (périmètre legacy ; parti pris = photos et couleurs du décor).
- contenu 8 : JSON-LD vérifié contre `donnees.json` (adresse, +3281877008, e-mail, URL client, horaires dont samedi soir seul), texte de la page Job sans promesse ni procédure ; 0 tiret cadratin sur l'accueil ; 0 invention ajoutée par la révision.
- technique 8 : axe complet (sans filtre d'impact) = 0 violation sur 30 cas, y compris `landmark-no-duplicate-contentinfo` ; 0 erreur console, 0 requête en échec ; CLS mobile 0,0005 (accueil) / 0,0002 (carte, job) et LCP 684 à 780 ms sous CPU x4 + 4G, deux passes ; reduced-motion : 0 texte à l'opacité 0.

Méthode : `QA-revue2.md` couvre l'accueil, la carte et une page inexistante de test (3 pages sur 6) ; `dist/` (01:23) est postérieur à tout fichier de `src/` (aucun `src/` plus récent), donc la QA et mes mesures portent sur la dernière version. Serveur propre sur le port 4893 (PID 11847, tué). Scripts maison dans le scratchpad (préfixe `rev2tdp-`) : axe-core de `node_modules` + recouvrements + débordement + méta sur 6 pages (accueil, carte, contact, fêtes, job, 404.html) x 5 largeurs ; crops d'éléments assemblés en planche PIL (lue) ; planche QA de la carte (lue) ; CLS/LCP par CDP ; liens. Le build n'a pas été relancé par moi : QA-revue2 annonce `exit 0`, 6 pages.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté | statut |
|---|---|---|---|
| F1-1 | `row--multi`, prix sous le nom sous 40 rem | crops carte à 360 et 390 : « Fondu au parmesan « maison » », « Croquette de crevettes « maison » » et prix « 1 pièce 11 € \| 2 pièces 17 € » sur deux lignes distinctes, 0 recouvrement mesuré ; à 1440 la grille garde deux colonnes (277 et 306 px), pas de régression | confirmé |
| F2-1 | même correctif sur l'accueil | Orval à 260 px (360) et 290 px (390), prix en dessous, 0 recouvrement ; une ligne tombe sur deux lignes à 360 (« Orval (jeune / 2 ans / 4 » puis « ans) »), acceptable | confirmé |
| F2-2 | JSON-LD Restaurant + OG | 1 JSON-LD et `og:type/title/description/image` sur les 5 pages du site (404 exclue), horaires conformes à `donnees.json`, pas de `servesCuisine` ; `og:image` en URL absolue `https://kyw-test-restaurant.vercel.app/…/photos/hero.webp`, fichier présent (218 Ko) | confirmé |
| F2-3 | `<footer class="pied">` devient `<section aria-label>` | 1 seul `<footer>` par page, axe complet = 0 violation (annoncé « non relancé » par la révision, relancé ici) | confirmé |
| F2-4 | texte de chantier remplacé | « Les offres sont publiées sur la page Job du site actuel. » ; « à compléter » absent du `dist/` | confirmé |

## Findings (triés par gravité)

### F0 / F1 / F2
Aucun.

### F3 (finition, non bloquants)
- **F3-1 · (reporté de la passe 1) Horaires du dimanche présentés comme certains.** `donnees.json` : « Autres jours de fermeture non précisés (à confirmer) » ; l'accueil affiche le dimanche midi et soir sans note (grep « à confirmer » dans `dist/index.html` : 0) et le JSON-LD l'indexe. `donnees.json` donne bien ces horaires, donc ni `T-faux` ni `T-invente` ; seule la mention de pied couvre le doute. Ajouter une note discrète sous le tableau.
- **F3-2 · (reporté) Vides verticaux dans la grille de la carte à 1440 px.** Planche QA de la carte : colonnes gauche et droite de hauteurs inégales (`.rows--deux`, `page.css:82`). Passer à `columns: 2` avec `break-inside: avoid`.
- **F3-3 · (reporté) Bouton Réserver sans `target="_blank"`** vers `https://embed.tablebooker.be/01253920/fr/light` (`rel="noopener"` seul dans `dist/index.html`) ; à trancher en ligne.
- **F3-4 · (reporté, hors périmètre) Polices TTF/OTF, 376 Ko** (QA-build, WARN audit).
- **F3-5 · REVISION-1 ne cite pas les F3 de la passe 1** (ni corrigés, ni écartés) : à consigner comme « reportés » dans un prochain REVISION.
- **F3-6 · Faux positifs QA à ne pas corriger** : « Page introuvable » à 1 violation `color-contrast` et cible « la page d'accueil » 128 x 20 px sur la capture de test (réponse brute de `serve.mjs`, pas la `404.html` du site : mesurée ici, axe 0 et 1 h1) ; 4 contrastes « à vérifier » du héros d'accueil (fond en pseudo-élément, déjà jugés en passe 1) ; « lien d'évitement en premier : non » (lire `keyboard.stops[0]`).

## Critères de publication
Build OK (QA-revue2, exit 0) · 0 erreur console · 0 lien mort (13 liens internes, 0 hors `base`) · 0 fait faux · 0 invention non marquée · 0 débordement (30 cas) · 0 violation axe · mention « Maquette KYW, certaines données sont illustratives », un seul logo `.kyw-footer__logo` et `meta robots noindex` sur les 6 pages x 5 largeurs.

## Ce qui est bien (à ne pas casser)
1. Le héros à photo de salle sur papier peint floral, sans CLS (0,0005), et la carte en `Rows` à prix tabulaires.
2. La pile mobile des prix multiples (`row--multi`), qui règle le chevauchement sans toucher au rendu desktop.
3. Le JSON-LD tiré de `site.ts` (une seule source pour les horaires affichés et indexés) et le formulaire honnête qui n'affirme pas avoir envoyé.
