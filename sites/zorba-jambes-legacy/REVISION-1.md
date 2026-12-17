# REVISION-1 · zorba-jambes-legacy (17/12/2026)

F0 : aucun. Build final : `scripts/q.sh revision-build pnpm build:site` OK (8 pages). Vérification ciblée seulement (grep dans `dist/`, captures accueil 1440 et 390, mesure de boîtes), pas de QA complète.

| id | décision | ce qui a changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `index.astro` : entrées « 16 à 60 € » (mezze collectifs inclus, mention dans la description), plats « 22 à 30 € » avec juniors « (10 à 15 €) » dans la description, desserts « 3,50 à 12 € », phrase d'en-tête « de 3,50 € (la boule de glace) à 31 €, hors mezze à partager (jusqu'à 60 €) et boissons » | grep `dist/index.html` ; bornes recalculées sur `carte.json` (16-60, 22-30, 10-15, 3,50-12, grillades 24-31 inchangé) |
| F1-2 | corrige | `carte.json` : youvetsi agneau et scampis reprennent la description du youvetsi poulet avec la viande adaptée, sans ingrédient nouveau ; lignes mezze 2/3/4 et « sans … » relues, justes | grep `dist/plats/index.html` |
| F1-3 | corrige | `public/photos/facade-{800,1600}.webp` recadrées sur la façade du restaurant (x 25 à 1075 de la source, vitrophanies voisines exclues), `site.ts` h 1460, `og.jpg` 1200x630 recadré sur le néon et les parasols | captures d-hero et m-hero : plus de vitrophanie ; og.jpg relue |
| F2-1 | corrige | `index.astro` : « Les boissons sont sur la page de la carte, les thés et cafés avec les desserts » (lien) ; méta de `carte.astro` corrigée | grep `dist/index.html`, `dist/carte/index.html` |
| F2-2 | corrige | `Base.astro` : deux `OpeningHoursSpecification` (11:30-14:00, 18:00-22:00), lundi et mercredi à dimanche | grep : 2 plages sur index et contact (génération commune aux 8 pages) |
| F2-3 | corrige | `carte.json` : « fromage de chèvre » (note de transcription retirée) | grep `dist/entrees` : 0 « selon la carte » |
| F2-4 | corrige | `page.css` : sous 60 rem le hero s'empile (image 5/4 puis plaque), plus de recouvrement ; à 1440 px le recadrage de F1-3 décale l'enseigne à droite de la plaque | mobile : image 68-380, plaque 404-806 ; desktop : « Le Zorba » lisible, scrollWidth 1440 et 390 |
| F2-5 | corrige | `desserts.astro` : photo de la salle (légende « La salle, ses nappes rouges et le bar au fond. ») à la place de la salade | grep `dist/desserts` : 0 salade, 1 salle |
| F2-6 | refuse | Fraktur « Grenze Gotisch » : choix du tirage Vellum consigné dans `DESIGN.md`, finding F2 non bloquant ; changer la typo ou limiter le gothique au logo refait l'identité | aucun changement |

Hypothèses : les horaires restent ceux du site officiel (le flyer 2023 diffère, à confirmer avec le client). Le hero s'empile aussi à 768 px (tablette), choix assumé. sloplint (src + accueil) : seul FAIL 34, faux positif connu (règle posée dans `base.css`), 0 REFLEX. `pnpm index` non relancé (hors périmètre, aucun ajout de site). Serveur arrêté (kill du PID noté).
