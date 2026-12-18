# Révision 1 · sabai-sabai legacy (F2 seulement, aucun F0/F1)
Build final : `pnpm build:site sites/sabai-sabai-legacy` OK (3 pages). Serveur local arrêté. sloplint (atmospheric, source + URL accueil) : 0 FAIL, 0 WARN.

| id | décision | changé | preuve |
|---|---|---|---|
| F2-1 | corrigé | `src/pages/index.astro` : « Carte complète avec les boissons : menu.thai.cafe. Prix sur place ; à emporter et en livraison, ils peuvent différer. » | mesure Playwright : texte de `.note` |
| F2-2 | corrigé | `Schedule.astro` : une ligne « Tous les jours, de 12 h 00 à 22 h 30 » (erreur de build si les horaires divergent) ; `page.css` : plus de capitales, `nowrap` ; script « Aujourd'hui » dans `Base.astro` adapté (`data-all`) | accueil 390 et 1440 : texte relevé, `scrollWidth` = largeur de fenêtre |
| F2-3 | corrigé (mesure) | polices locales + `size-adjust` sur repli (`Sofia repli`, `Barlow repli`), `tokens.css` | CLS mobile 0,000 (CPU x4, 4G lente, scroll) ; 0 requête externe |
| F2-4 | corrigé | `public/fonts/` : 3 woff2 (Sofia 200/400, Barlow 400 utilisé aussi en 500), préchargés ; Google Fonts supprimé (copiés de brasserie-francois/legacy, mêmes familles) | 0 requête hors serveur local, 0 réponse >= 400, `googleapis` = 0 dans dist |
| F2-5 | corrigé | `page.css` : sommaire de la carte en rangée défilante horizontale sous 64 rem | carte 390 px : sommaire 30 px de haut, premier plat à y = 473 (capture) |
| F2-6 | corrigé | `page.css` : `padding-block` 0,3 rem sur liens du pied, `.note a`, `.info a` | hauteurs des liens du pied 34 px, aucun lien < 24 px à 390 et 1440 |
| F3-1, F3-2, F3-3, F3-5 | corrigés en passant | `carte.json` (« currys : », « Panang, »), `Foot.astro` (note retirée), `site.ts` et `index.astro` (« selon le groupe »), 404 sans canonical ni JSON-LD (prop `erreur`) | grep dist : 2 occurrences corrigées ; 404 : canonical/JSON-LD absents |

Non traités : F3-4, F3-6, F3-7 (acceptés/à vérifier après publication). Aucun refus, aucun impossible. DESIGN.md inchangé (horaires : une ligne au lieu de sept cases, même langage visuel).
Hypothèses : Barlow 500 rendu par le 400 (aucun 500 utilisé dans les CSS). Publiable : oui.
