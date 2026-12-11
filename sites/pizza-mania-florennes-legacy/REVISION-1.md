# Révision 1 · Pizza Mania Florennes · legacy
Revue traitée : REVUE-1.md (aucun F0/F1). Ciblée sur les F2 ; F3 faits car peu coûteux. Build : `pnpm build:site` OK. Mesures : Playwright maison (serveur port 4811, PID 8450, arrêté), axe-core complet sur 5 pages x 1440/390 px.

| id | décision | changé | preuve |
|---|---|---|---|
| F2-1 | corrigé | `src/layouts/Base.astro` : JSON-LD `Restaurant` (nom, adresse, tél., 17:30-22:00 sept jours, url Takeaway, sans aggregateRating), sur toutes les pages | `grep -c ld+json` = 1 sur les 5 pages du dist |
| F2-2 | corrigé | `src/data/carte.ts` : 9 noms de boissons normalisés (Fanta Exotic 33 cl, Fanta Citron 33 cl / 1,5 L, Sprite 33 cl, Coca-Cola 33 cl / 1,5 L, Zero, Cherry, Fanta Orange 33 cl) ; descriptions réglementaires et « Orange » mises à null ; prix inchangés | grep dist : 0 SLEEKCAN, 0 Soft drink, 0 Lemonade |
| F2-3 | corrigé | hero : « 7 jours sur 7 » (au lieu de « chaque soir ») ; ligne Dimanche : « (à confirmer) » discret, accueil et contact (`.aconf`) | capture horaires contact ; grep « à confirmer » dans dist |
| F2-4 | corrigé | `src/components/Pied.astro` : `<footer>` du site remplacé par `<section aria-label="Coordonnées et liens">` ; `kyw-footer` intact | `<footer` = 1 par page ; axe : 0 violation sur 5 pages x 2 largeurs (pas de `region`) |
| F3-1 | corrigé | prosciutto, « 3 ingrédients », « jambon, champignon », œuf ; « Sp » laissé tel quel (sens non établi, pas d'invention) | grep dist : 0 proscuitto, 0 oeuf |
| F3-2 | corrigé | `site.ts` alt : « Une pizzaïola enfourne… » | grep dist |
| F3-3 | corrigé | og:title/description/image/type/locale + canonical dans Base | 1 de chaque sur 5 pages |
| F3-4 | corrigé | `.horaires div` : marge/padding -12/+12 sur toutes les lignes, fond sur `aria-current` seul | capture : fond et filets alignés ; une seule paire d'extrémités de lignes par page |
| F3-5 | corrigé | `.pied__credits a` inline-block, hauteur 24 px | mesure : 24 px à 1440 et 390 |
| woff2 | non traité | remarque hors finding | - |

Sloplint (src, genre atmospheric) : voir fin de journal ; 0 débordement horizontal (scrollWidth = fenêtre) aux deux largeurs. DESIGN.md inchangé. Hypothèses : canonical basé sur `site` Astro ; JSON-LD sur toutes les pages (pas seulement accueil/contact).
