# Révision 1 · Brasserie Le Bovesse (legacy)

Bilan : 5 corrigés (F1-1 en deux images, F2-1 à F2-4), 0 refusé, 0 impossible, plus 2 F3 faits au passage (F3-4, F3-5). Publiable : oui.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 portrait accueil | corrige | `public/photos/serveur-460/920.webp` : recadrage du JPG source sur le plateau (sans visage), anciennes 800/1600 supprimées ; `site.ts` alt réécrit d'après le cadrage ; `Photo.astro` accepte des largeurs par photo ; `index.astro` ratio 3/2 | capture `.close` 1440 : plateau de bières, pas de visage ; grep `serveur-1600` dans dist = 0 |
| F1-1 contact | corrige | `public/photos/veranda-ext-490/980.webp` : crop de `09-terrasse-vue-large.jpg` (toit et baies), intérieur de la véranda flouté en dégradé ; anciens `facade-*` supprimés ; `contact.astro` ratio 4/3 ; alt réécrit | capture contact 1440 : plus aucun visage |
| F2-1 JSON-LD | corrige | `Base.astro` : bloc `Restaurant` (adresse, tel, e-mail, horaires 3 plages, sans avis) | `grep -c ld+json` = 1 sur index, menu, contact, 404 |
| F2-2 og:image | corrige | `Base.astro` : `og:image` absolue (escalope), `og:url`, `og:image:alt`, `twitter:card` large | grep = 1 `og:image` et 1 `og:url` sur les 4 pages |
| F2-3 coquille | corrige | `carte.json:61` « environ 250 gr » (U+00A0) | grep dist : « environ 250 » présent, 0 « environ250 » |
| F2-4 monochrome | corrige | `page.css` : `.band--cream` (crème de la carte, jetons locaux ink, muted, rule, focus) sur la section horaires de l'accueil | capture : section crème contrastée ; axe 0 violation |
| F3-4 | corrige | `site.ts` : `tel:+3281307665` | grep dist |
| F3-5 | corrige | `index.astro` : « Les suggestions du mois » | grep |

Hypothèse : pas de photo de terrasse agrandie en plus (les photos de terrasse montrent des visages) ; la section crème suffit pour le rythme.
Mesures (1440 et 390, accueil, carte, contact) : scrollWidth = largeur de fenêtre, axe 0 violation. DESIGN.md inchangé (la crème figurait déjà aux tokens). Build OK ; sloplint non relancé (changement CSS limité).
