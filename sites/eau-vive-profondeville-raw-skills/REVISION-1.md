# Révision 1 · L'Eau Vive (raw-skills), après REVUE-1

Périmètre : F1 et F2 (aucun F0). Les F3 ne sont pas traités (hors consigne). Rebuild `scripts/q.sh revision-build pnpm build:site` : R19 OK, 5 pages.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Nav mobile sans défilement ni masque, 4 liens répartis (`site.css`) | 320/360/390/768 : débordement nav et page 0, dernier lien à 20 px du bord (30 px à 768 env.), une rangée |
| F1-2 | corrigé | Bloc « La pièce de la saison » et son CSS supprimés (`carte.astro`, `site.css`) | 0 occurrence dans dist |
| F1-3 | corrigé | « cet automne » remplacé par « À la carte en ce moment » (`index.astro`) | grep : 0 « cet automne » |
| F1-4 | corrigé | Tous les « Réserver » vers `/infos/#reserver` : numéro `tel:` en premier, e-mail, puis « Réserver sur eau-vive.be » (`data.js`, `Base.astro`, pages) | clic à 390 → `/infos/#reserver` ; 1 seul lien externe, sur Infos |
| F2-1 | corrigé | Hauteurs resserrées, soulèvement au survol et bande au repos retirés (`site.css`) | 1440 : 173/211/250 px (au lieu de 240/312/384) |
| F2-2 | corrigé | « La maison en trois dates », sans sur-titre (`maison.astro`) | grep : 0 « Échelle de crue » |
| F2-3 | corrigé | Bloc « Dormir sur place » (Medissey, Le Cube) ; ligne des gares (`maison.astro`, `infos.astro`) | présents dans dist |
| F2-4 | refusé | Rien. `photos/00-logo-blanc.webp` est le logo de « My Groom Service », pas celui de L'Eau Vive (`index.json` le décrit à tort) ; cf. DESIGN.md R16 et RAPPORT.md | image ouverte et lue |
| F2-5 | corrigé | Sur-titres retirés sauf héros d'accueil ; h1 d'une seule encre | `.surtitre` : 0 sur les 4 pages |
| F2-6 | corrigé | En-tête de 97 à 84 px ; en descendant la rangée des pages se replie (`clip-path`), revient en remontant ou au focus ; barre des rubriques recalée | mesure 320/390, voir ci-dessous |
| F2-7 | vérifié, sans changement | Le PDF (`pdftotext -layout site-actuel/carte.pdf`) donne sans ambiguïté sous « Filet Pur Black Angus » : tartare, pomme soufflée, caviar ; grillé, frites, béarnaise ; la joue confite | texte du site identique |
| F2-8 | corrigé | « Réservez votre table au moulin » (`carte.astro`) | grep : 0 ancienne phrase |

F2-6, mesure sur la carte : la barre des rubriques finit vers 105 px en descente (154 px avant).

Reste : logo réel de L'Eau Vive à demander au client ; F3-1 à F3-8 ouverts.
