# Révision 1 · Pizzeria Napoli Jambes (awwwards)
Rebuild OK (`pnpm build:site`). Vérifié sur `dist/` (grep) et un contrôle Playwright à 390 px (scrollWidth 390 sur 4 pages, un seul contentinfo par page).

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 | corrigé | `src/data/carte.json` : entrée « Votre commande » retirée ; compteurs calculés (`nbReferences`) | dist : 0 « Votre commande », « 143 références » (carte, accueil), Boissons « 20 » |
| F1-2 | corrigé | `a-propos.astro` : « porte de Namur » retiré, « ou en appelant… » retiré ; `reservation.astro` : carte « Par téléphone » remplacée par « Livraison » (commande en ligne), chapeau et méta sans téléphone, phrase paiement/zone retirée | grep dist : 0 « porte de Namur », 0 « par téléphone / au téléphone / en appelant », 0 « Paiement » |
| F2-1 | corrigé | `Footer.astro` : `<footer class="pied">` devenu `<section aria-label>` | 1 seul `<footer>` par page (kyw-footer) |
| F2-2 | corrigé | réserve « Numéro à confirmer, relevé dans les annuaires publics. » sous le CTA du hero et dans le pied (donc sur chaque page) ; `tel:` conservé | grep dist : présent accueil et carte |
| F2-3 | corrigé | 11 libellés de boissons normalisés (« Coca-Cola 33 cl », « Fanta orange 1 L »…), descriptions réglementaires répétées retirées ; prix et contenances inchangés | grep dist : 0 « Soft drink / SLEEKCAN / Lemonade / Boisson rafra » |
| F2-4 | corrigé | `&nbsp;` avant « : » dans les textes des pages et les libellés sr-only « 30 cm : » / « 50 cm : » | grep dist |

Réserve : les méta-descriptions (accueil, a-propos) gardent une espace normale avant « : » (hors rendu visible). F3 non traités. Hypothèse : « livraison possible » repose sur le dossier (commande en ligne, livraison).
Publiable : oui.
