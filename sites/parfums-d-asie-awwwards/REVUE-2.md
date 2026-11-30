# Revue awwwards · Parfums d'Asie · passe 2
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2 ; 5 F3 de finition, non bloquants)
Lecture en une ligne de l'idée du site : un site-menu typographique noir, orange et crème dont l'odomètre géant fait défiler les numéros de plats et dont la carte se parcourt par plages de numéros (inchangé depuis la passe 1).

Hypothèses : `dist/` (20:22) postérieur à `src/` (aucun fichier plus récent), captures de `QA-revue2.md` (20:24 à 20:27) postérieures au dist : réutilisées. Le constat « 404 : contraste 4,36:1 et cible 128x20 » du QA vient de la réponse brute de `serve.mjs` (leçon commune) : écarté, la vraie `404.html` est mesurée. Mesures propres : serveur sur le port 4913 (PID noté, arrêté), axe-core complet de node_modules après défilement par 300 px et 2,3 s de repos, 5 pages (accueil, carte, maison, réserver, 404.html) x 6 largeurs (320, 390, 768, 1024, 1280, 1440) = 30 cas ; console, requêtes, débordement (`right` de tous les éléments de `main`), cibles < 24 px, h1, noindex, mention ; recouvrement photos/horaires à 7 largeurs ; légende contre roues de l'odomètre (36 relevés par largeur, 5 largeurs) ; LCP/CLS mobile CPU x4 + 4G lente en 2 passes ; reduced-motion ; liens internes (13, 0 mort) et externes comparés à `donnees.json`.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté |
|---|---|---|
| F1-a | photo plus sur les horaires | CONFIRMÉ. Recouvrement photo/lignes d'horaires = 0 px² sur 7 lignes à 390, 768, 900, 1024, 1280, 1440, 1920 ; aucun recouvrement non plus avec le titre et le chapeau (`paire__txt`). Capture `.shots/pda-aw-rl2/pl-paire.png` (390, 1024, 1440) : les 7 jours lisibles, petite photo sous le tableau. |
| F2-a | plus d'`aria-prohibited-attr` | CONFIRMÉ. 0 occurrence sur 30 cas ; `aria-label` du `.statement__texte` = null. |
| F2-b | « pour douze » retiré | CONFIRMÉ. Intro de Réserver : « Réservez par téléphone ou par e-mail. », conforme à `donnees.json` (« Formulaire du site (e-mail) ou téléphone ») ; mailto `parfums.dasie.namur@gmail.com` = dossier. |
| F2-c | phrase de procédure retirée | CONFIRMÉ. Texte du dist : aucune « date, heure et nombre de personnes ». |
| F2-d | odomètre ne traverse plus la légende | CONFIRMÉ. Écart légende moins bas des roues : +12, +10, +8 px à 1440, 1280, 1024 (constant, 36 relevés chacun) ; à 768 et 390 la légende est à côté du numéro (grille 2 colonnes), pas dessous : aucun recouvrement vertical possible. Planches `pl-odo1440.png` et `pl-odo390.png` : chiffres posés entiers (`overflow: clip` ne les rogne pas), chiffres en transit coupés proprement dans la fenêtre. Pas de régression : reduced-motion, 0 texte caché, « 31 » imprimé. |

Aucune régression : 0 erreur console, 0 requête en échec, scrollWidth = largeur sur 30 cas, 0 élément hors fenêtre, 0 cible < 24 px, un seul h1, `lang="fr"`, noindex, mention KYW, un logo KYW, JSON-LD `Restaurant` (adresse, 2 `openingHoursSpecification`, téléphone, e-mail, sameAs). Performance : LCP mobile 2340 et 2292 ms (image du hero, marge < 0,2 s sous 2,5 s), CLS 0,005 puis 0.

Scores /10
- Design 8 : concept tenu sur toutes les pages (`pl-pages1440.png`, `pl-pages390.png`), tableau d'horaires et photos désormais propres ; photos de salle de 750 px agrandies.
- Usabilité 8 : horaire du dimanche lisible à toutes largeurs, téléphone et e-mail partout, menu mobile ; 0 cible < 24 px.
- Créativité 8 : odomètre « le numéro », 404 « Ce numéro n'existe pas ».
- Contenu 8 : faits exacts, 0 invention non marquée ; restent une note de travail visible et deux tournures de chiffres (F3-b, F3-d).
- Technique 8 : build servi OK, 0 erreur, 0 débordement, axe : seule violation restante `landmark-no-duplicate-contentinfo` (moderate, F3-a).

## Findings (tous F3, non traités par la révision, hors périmètre F0 à F2)
- **F3-a · axe `landmark-no-duplicate-contentinfo` (moderate)** sur 30 cas sur 30 : `.pied` du site et `footer` du paquet KYW. Correction : donner au pied du site un rôle non `contentinfo` (`div` avec `aria-label`) sans toucher `packages/kyw-footer`.
- **F3-b · « 116 plats, 116 numéros » et « du 01 au 104 »** (`index.astro:33`, `404.astro`, a-propos) : les numéros s'arrêtent à 104. Correction : « 116 plats numérotés de 01 à 104 ».
- **F3-c · espaces ordinaires avant « : »** : 4 (accueil), 3 (Réserver), 4 (La maison), 3 (404). Visible : à 1024 px, `home` bloc « Midi et soir » : « …lanternes à la vitrine » puis « : la salle » à la ligne suivante (capture `pl-paire.png`, milieu). Correction : U+00A0 avant « : » dans les pages et le pied.
- **F3-d · note de travail visible sur Réserver** (`reservation.astro:31`) : « Parking, accessibilité et terrasse : informations à confirmer avec le restaurant, illustratif en attendant. » Correction : supprimer (la phrase précédente suffit) ou ne rien affirmer.
- **F3-e · photo du hero** 750 px agrandie, enseigne tierce lisible (limite du fonds photographique) ; LCP mobile à 2,3 s : précharger ou alléger l'image du hero pour gagner de la marge.
- Écartés : `noindex, nofollow` (prompt § 3.3), WARN robots/sitemap (présents dans dist), 404 brute de serve.mjs.

## Ce qui est bien
1. Le concept numéroté tient sur les cinq pages et ne ressemble à aucun gabarit.
2. Faits, prix, horaires (mardi midi fermé), adresse, téléphone, e-mail et Facebook conformes au dossier ; 13 liens internes, 0 mort.
3. Robustesse : 30 cas sans débordement ni erreur, mobile 390 recomposé, reduced-motion complet.
