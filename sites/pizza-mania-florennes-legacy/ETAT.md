# ETAT · pizza-mania-florennes · legacy · fin de la phase 1 (11/12/2026)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`), approche conservée (Index-First, hero Index, routes `/`, `/review`, `/contact`, `/colofon`), deal Halftone 1/3, draw 653457 (échanges nommés), scaffold `tokens.css` / `base.css`, `page.css` avec stamp et waivers, deux comps (`comp.md`), `DESIGN.md` (Picks, Approche, Thème, Composants, Sur-utilisation 1 à 7 cochés).
- Contenu : `src/data/site.ts` (faits) et `src/data/carte.ts` (75 lignes, coquilles corrigées : « préstigieuses », « amende », « viande haché »).
- Pages statiques : accueil (hero Index, pizzas en Rows, photo, bande Mini Mania, pâtes / accompagnements / desserts / boissons, horaires et adresse, pied statement), avis, contact, mentions légales, 404.
- Build passe (`pnpm build:site`), `dist/pizza-mania-florennes/legacy/` : noindex, mention KYW et KywFooter sur les 5 pages, 0 tiret cadratin.

## Reste (phases 2 et 3)
- Phase 2 : menu mobile (la nav passe sur deux lignes en attendant), jour courant dans les horaires (`data-jour`), états des contrôles (8 états), un reveal au plus, mesure LCP.
- Phase 3 : QA navigateur 1440 / 375, `sloplint --render` (Floor 16, aucun lancé en phase 1), 404 et liens cliqués, `--kept`, entrée de log finale, planche-contact.
- Leçon structurelle : en une ligne dans `data/usage/test-4/lecons-proposees/pizza-mania-florennes.md` (mode figé, `agents/` intact).

## Décisions et hypothèses
- Hero Index au lieu de Poster : le client n'a aucune photo de plat (seul le logo). Photos de remplacement : four à pierre (Øyvind Holmstad, CC BY-SA 4.0) sous le hero et pâte pétrie (Shixart1985, CC BY 2.0) sur /contact, créditées au pied, `data-placeholder`.
- Routes gardées telles quelles (`review`, `colofon`) ; libellés de nav : La carte, Avis, Contact, Mentions légales. Liens Takeaway (conditions, confidentialité, cookies) et panier / bandeau de cookies non repris (`dropped` dans le stamp).
- « Pizzas les préstigieuses » devient « Pizzas prestigieuses » (reworded). Titre du hero calculé sur la carte : 40 pizzas, de 10 à 15 €.
- Avis : 6 extraits mot pour mot (fautes d'origine comprises, dont les deux négatifs), prénoms et dates de la source ; note 4,5 sur 92 avis Takeaway relevée le 11/12/2026.

## À vérifier avec le client
- Horaires du dimanche (Facebook évoque lundi à samedi ; le site client dit 7 jours sur 7).
- Slots `.fill` sur /contact (2) : e-mail, zone de livraison. Aucune histoire, équipe ni note Google : absentes.
- Photos réelles de plats et du comptoir à fournir pour remplacer les deux stands-in.
- Coordonnées GPS approximatives : aucune carte intégrée.

## Pièges
- `capture.mjs` écrase la capture si le même `--out` sert aux deux comps (`comp.md`).
- `halftone`: la trame (`.screen`) reste sur une piste sans texte ; ne pas la placer sous un titre.
