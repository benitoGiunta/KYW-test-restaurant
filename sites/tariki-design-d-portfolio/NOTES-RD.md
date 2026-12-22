# Tariki D : portfolio complet de skills (Refero → DESIGN.md + web-typography → MWG → Emil)

Pages : `/` accueil, `/carte/`, `/histoire/`, `/infos/`. Build : `pnpm build:site sites/tariki-design-d-portfolio` (OK, 4 pages).

**Direction en une phrase** : une « affiche de route au feu de bois » : papier crème et encre des affiches du client, capitales Clarendon (Besley), une seule zone charbon pour la braise, et la baseline rendue littérale par une ligne de route Syrie → Liban → Turquie → Grèce → Belgique → Namur dont la dernière étape, « jusqu'à votre table », est la réservation.

## Ce que chaque étape a apporté

1. **Refero** (`~/.claude/skills/refero-design/SKILL.md` + `references/anti-ai-slop.md`, `color.md`, `typography.md`, `copywriting.md`, `visual-workflow.md` ; pas de MCP, donc références embarquées + identité réelle du client comme source primaire). Apport : un **verrou de référence** et des rôles de jetons stricts (ocre = flamme seulement, braise #A8350F = « maintenant » seulement : jour courant, page courante, focus, dernière étape), le refus des cartes à ombre et du mot italique coloré, et la contrainte « image-led » : braises en héros plein cadre, arcades légendées « illustration », aucune photo de plat inventée.
2. **DESIGN.md** (spec Google Labs lue, `DESIGN.md` écrit, `npx @google/design.md lint` : 0 erreur, 0 avertissement après liaison des jetons aux composants ; `export --format css-tailwind` → `src/styles/tokens.css`, `@theme` converti en `:root`). **web-typography** (SKILL.md + `pairing-strategies.md`) : appariement par époque « Clarendon + Franklin Gothic » → Besley + Libre Franklin, Noto Naskh Arabic en sous-ensemble de 6 Ko (seulement طريقي, بيتي, pays, Namur), corps 17 px / 1,6, polices auto-hébergées 72 Ko. Limite : le CLI n'exporte ni `motion` ni `components` (recopiés à la main dans global.css).
3. **Modern Web Guidance** (`search` puis `retrieve` : navbar, scroll-progress-indicator, scroll-entry-exit-effects, visually-stable-font-fallbacks, optimize-image-priority, cross-document-transitions, responsive-table, coordinate-global-events). Apports : navigation en un seul arbre `<nav>` avec **popover natif** et bascule par mesure (pas de point de rupture), ligne de route **scroll-driven** (`view-timeline`, `@supports` + mouvement réduit), `fetchpriority="high"` sur la braise en AVIF/WebP, transitions **cross-document** `@view-transition`, tableau d'horaires sémantique, « aujourd'hui / ouvert maintenant » calculé en **Europe/Brussels** (Temporal si présent, sinon Intl).
4. **Emil Kowalski** : `emil-design-eng`, `animate`, `choreograph` lus et appliqués (courbe `cubic-bezier(0.23,1,0.32,1)`, pression `scale(.97)`, survols derrière `(hover:hover)`, menu 200 ms entrée / 180 ms sortie origine haut-droite, entrée du héros chorégraphiée titre → CTA → méta 0/110/180 ms, fond statique pour ne pas retarder le LCP, mouvement réduit = fondu seul). **fix-layout-shift** exécuté (harnais Playwright ralenti Slow 4G, cache coupé, CPU ×4 en mobile, 390 et 1440, vidéos avant/après dans le scratchpad) : CLS desktop 0,011–0,024 → 0,002–0,004, mobile 0. Causes corrigées : bascule du menu après le premier rendu (script passé en ligne), retours à la ligne différents entre repli et police web (faces `size-adjust` mesurées + mesures `ch` → `em`), ligne « aujourd'hui » en gras qui élargissait les colonnes, statut du jour sans hauteur réservée.

## 3 apports concrets du portfolio
- Un système vérifié par outil (DESIGN.md lint 0 erreur → variables CSS) au lieu de valeurs au jugé.
- Des API natives récentes là où on aurait écrit du JS (popover, scroll-driven, view transitions, Temporal).
- Une chasse au décalage mesurée et prouvée (CLS divisé par ~6 sur desktop).

## Alertes
- **`review-animations` n'a pas pu être lancée** : l'outil Skill la refuse (`disable-model-invocation`, réservée à l'invocation par l'utilisateur) et interdit d'en reproduire le déroulé ; à lancer à la main (`/review-animations`).
- fix-layout-shift : pas de vidéo côte à côte ffmpeg (seul le ffmpeg de Playwright est présent, rien installé) ; vidéos avant/après séparées dans `/tmp/claude-0/s/097993565895/scratchpad/layout-shift/`. Résidu < 0,004 dû au changement de police sur les titres.
- Playwright du dépôt attend chromium 1248 : lancé avec `executablePath` vers le headless shell 1243.
- Logo : les variantes recolorées crème étaient illisibles sur la flamme ; le logo original est posé sur une plaque papier (`brand-plate`).
- Données : prix de la version /la-carte, « Le début du voyage » 18 € marqué à confirmer ; accès, stationnement, privatisation, à emporter : « non communiqués ». Image du feu de camp légendée « image d'ambiance » (banque d'images probable).
- Durée : environ 85 minutes de travail actif (hors pause de limite d'usage).
