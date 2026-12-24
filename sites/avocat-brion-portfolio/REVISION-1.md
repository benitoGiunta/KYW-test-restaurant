# Révision 1 · portfolio · Yvon Brion (avocat-brion), après REVUE-1

13 findings F0/F1/F2 : 13 corrigés, 0 refusé, 0 impossible. F3 hors périmètre (F3-1 `region` de la pastille réglé par
F2-1 ; non revérifié à axe).

Preuves : build `pnpm build:site` (9 pages), grep sur `dist/avocat-brion/portfolio/`, script Playwright ciblé (320×568,
360×640, 360×740, 390×844, 768×1024, 1024×768, 1280×720, 1440×900, les 10 volets ; 9 pages à 360, 390 et 1440), planches.
Pas de QA complète (ni axe, ni LCP) : revue suivante.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | `https://avocats.be/deontologie` (`site.ts`) | curl 200 ; 0 `fr/deontologie` dans dist |
| F0-2 | corrigé | consignes supprimées (`honoraires`, `rendez-vous` avec son titre « Protection juridique », `contact`, `site.ts`) | grep des six formules : 0 fichier |
| F1-1 | corrigé | `centrer()` fait défiler le rail, immédiat en mouvement réduit (`panneau.ts`) | volet actif visible dans le rail sur les 10 volets à toutes les largeurs, et en mouvement réduit à 390 |
| F1-2 | corrigé | « les juges de la famille » (`site.ts`) | grep « affaires familiales » : 0. Écart à signaler au client : son site actuel écrit « juges aux affaires familiales » |
| F1-3 | corrigé | seules `famille` et `divorce` ont une page ; huit matières sans « En savoir plus », en texte simple sur `/avocat/` ; « Voir aussi » remplace précédent/suivant | dist `matieres/` : divorce, famille ; sitemap et liens : ces deux seules |
| F1-4 | corrigé | affiche famille : information générale distincte du corps ; bloc relation retiré des pages de matière (lien vers `/avocat/`), gardé sur l'accueil et `/avocat/` | code et build |
| F2-1 | corrigé | pastille devenue `nav` « Contact rapide » : Rendez-vous + téléphone (bureau, empilés), Rendez-vous + Appeler (barre mobile) ; Appeler seul sur `/rendez-vous/` | planches 390 et 1440 ; aucun recouvrement du texte des volets |
| F2-2 | corrigé | sommaire, pied, boutons, légende au corps (≥ 17 px) ; sommaire en rail sous 80 rem | 0 texte < 17 px hors pied KYW (360, 390, 1440) |
| F2-3 | corrigé | liens du pied à 44 px | 0 cible < 44 px (pied, pastille) |
| F2-4 | corrigé | `h1` visible sur le volet 01 : « Yvon Brion / avocat au barreau de Namur » (`Affiche.astro`, `index.astro`) | un `h1` par page ; planches |
| F2-5 | corrigé | une description par page | 0 description en double |
| F2-6 | corrigé | au téléphone, le chiffre occupe la place laissée par le texte (unités de conteneur) ; volet 01 sans chiffre sous 760 px de haut | aucun chevauchement chiffre/texte, planches |
| F2-7 | corrigé | « Namur » remplace « 5000 » (`contact.astro`) | planches 390 et 1440 |

Reste connu : à 320×568, l'enseigne commence 2 px sous la boîte de l'en-tête (dans sa marge intérieure de 12 px, sans
recouvrement visible attendu ; non capturé). « À confirmer avant publication réelle » de la revue (adresse, photo) inchangé.
