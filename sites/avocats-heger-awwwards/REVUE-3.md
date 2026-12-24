# Revue awwwards · Heger Association · passe 3

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 4 F3)

Lecture en une ligne de l'idée du site : le constat amiable (colonne A « Vous demandez », colonne B « On vous met en cause »), 22 situations du cabinet à cocher, reprises dans la demande de rendez-vous.

## Scores /10

- **Design : 7.** Système net (encre, bleu, jaune, filets), sans cliché du métier ; portraits inégaux sur Cabinet (F3-1).
- **Usabilité : 8.** Les cases et le formulaire disent désormais la même chose après retour, rechargement et passage par le menu (1440 et 390).
- **Créativité : 7.** La signature mène au rendez-vous et garde son état.
- **Contenu : 8.** Aucun fait inventé relevé ; la phrase des Mentions est exacte.
- **Technique : 9.** Axe 0 violation, 0 erreur, 0 débordement, 0 cible < 24 px (7 pages × 1440, 390, 320) ; 25 liens internes, 0 mort ; CLS 0, LCP mobile 788 ms (QA, accueil et matières).

## Vérification des corrections de REVISION-2

| id | vérifié | preuve (mesures de cette passe, sur `dist/`) |
|---|---|---|
| F1-1 cases perdues | oui | Playwright 1440 et 390 (mouvement réduit) : 1 et 22 cochées, rendez-vous (objet « Circulation routière, Pénal »), retour, rechargement, retour par le menu : [1, 22], croix tracées, relevé « 2 cases cochées ». Décocher 22 : objet « Circulation routière ». Tout décocher : stockage vide, objet vide |
| F1-2 phrase des Mentions | oui | La phrase décrit le stockage de session ; mesuré : 2 clés `sessionStorage`, `localStorage` vide, aucun cookie |
| F2-1 `og.png` | oui | Image lue : « Voir les 22 cases du constat », flèches à l'index ; `public/` et `dist/` identiques |

Aucune régression relevée. Grep déontologie § 9 : seules occurrences légitimes (barème publié, expertises). Mention, logo KYW, `noindex` et un seul `h1` sur les 7 pages ; mise en garde du formulaire présente.

## Findings

Aucun F0, F1 ni F2. Les quatre F3 de la passe 2, hors périmètre de la révision ciblée, restent ouverts et ne bloquent pas la publication.

- **F3-1 · Cabinet** (`cabinet.astro`) : portrait de van Helleputte nettement plus petit que les deux autres ; grands blocs « PC » et « IP » en mobile. Preuve : `pl-1440.png`, `pl-390.png`. Attendu : cadres de même taille.
- **F3-2 · relevé collant haut en mobile** : 181 px à 390 et 320 (21 % et 32 % de l'écran), 175 px à 844 × 390 (45 %). L'en-tête n'est pas collant, le relevé seul occupe l'écran. Attendu : les deux boutons côte à côte.
- **F3-3 · Honoraires** (`honoraires.astro`) : en 1440, le barème commence plus haut que son titre ; vides inégaux entre sections.
- **F3-4 · Honoraires, TVA** : « Les personnes morales peuvent la déduire » est la phrase publiée par le cabinet (`site-actuel/textes`), mais trop large : seuls les assujettis déduisent. À signaler au cabinet, ou préciser « assujetties à la TVA ».

## Ce qui est bien (à ne pas casser)

1. La fidélité des 22 situations et du barème avec ses conditions.
2. L'état du constat, cohérent entre l'écran, le stockage d'onglet et le formulaire.
3. La sobriété technique : axe vierge à trois largeurs, aucun envoi réel.

## Notes

- La capture « 404 » du QA montre la 404 racine du dépôt (réponse de `serve.mjs`), d'où sa violation de contraste : elle n'est pas celle du site. `404.html` du site est propre (axe 0) et `vercel.json` route vers lui.
- Le lien d'évitement visible dans les captures pleine page est un artefact (hors écran en fenêtre : bas à -48 px).
- Build : celui du QA (OK), non relancé.
- Captures et scripts : `/tmp/claude-0/s/637628118786/scratchpad/heger-r3/` ; journaux `.logs/heger-r3-etat.log`, `heger-r3-check.log`, `heger-r3-h.log`.
- À faire avant publication : les changements de REVISION-2 (`src/`, `public/og.png`, `dist/avocats-heger/awwwards/`, dont le nouveau fichier JS) ne sont pas encore commités dans l'arbre de travail ; la relecture porte sur cet état.
