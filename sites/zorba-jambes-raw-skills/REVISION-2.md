# Révision raw-skills · Le Zorba (Jambes) · passe 2

F0 : aucun. F2 : aucun. F1 : 2 corrigés, 0 refusé, 0 impossible. F3 (R20 à R25) hors périmètre de cette révision ciblée, non traités.

| id | décision | changement | preuve |
|---|---|---|---|
| R18 débordement de la carte | corrigé | `src/pages/carte.astro` : sous 420 px, `gap` 8 px, titres de famille et interlettrage réduits, prix longs à la ligne ; sous 340 px, titre et compteur encore réduits | Playwright, familles ouvertes, 320/360/375/390/420/421/768/1440 px, tactile et fenêtre : `scrollWidth` = largeur partout, aucun texte (titres, compteurs, plats, prix) hors de sa famille, aucun mot de titre coupé ; capture à 360 px : « + »/« − » entier |
| R19 « famille grecque » non prouvée | corrigé | `src/pages/maison.astro` : « La maison : Le Zorba, tenu en famille à Jambes depuis 1982 » | `dist/.../maison/index.html` : 0 « famille grecque », 3 occurrences du nouveau titre |

Rebuild : `pnpm build:site` réussi via `scripts/q.sh`. Serveur arrêté par PID. `DESIGN.md` inchangé (aucune décision de design modifiée).

Hypothèse : le nouveau titre évite « restaurant grec familial depuis 1982 », qui laisserait croire à une ouverture en 1982 (la maison date de 1972).
