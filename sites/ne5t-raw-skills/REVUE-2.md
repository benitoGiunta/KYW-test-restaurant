# Revue raw-skills · NE5T Hôtel & Spa (restaurant Intuition) · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 2 F2, 8 F3)

Lecture en une ligne de l'idée du site : la maison est un mur de pierres taillées ; on le démonte pour lire ce que racontent ses pierres.

Scores /10
- Design : 7,5. Nuit, pierre, or et Cinzel tenus sur les 5 pages ; les pierres sans contenu de l'accueil restent le point faible.
- Usabilité : 8. Menu lisible avec ses « ou », en-tête mobile de 63 px, aucun lien interne mort ; bouton d'appel coupé à 1280 × 720.
- Créativité : 6. Le geste révèle maintenant trois faits, mais il reste modeste.
- Contenu : 8. Faits conformes au dossier, procédure inventée retirée, rien d'inventé relevé.
- Technique : 9. Axe 0 violation (5 pages à 1440 et 390), 0 erreur console, 0 débordement (360 à 1440) ; LCP mobile bridé (CPU ×4) 1,11 s accueil et 0,97 s carte, CLS 0, deux passes.

## Contrôle des corrections annoncées (REVISION-1.md)

| id | état | preuve |
|---|---|---|
| F1-1 choix « ou » | tenu | 3 « ou » (services 02, 03, 05), mode de choix écrit, « la cuisine compose » absent |
| F1-2 signature, pierres vides | en partie | clic au clavier : 3 faits révélés à 390, 768, 1024, 1440, aucune pierre rognée ; chiffres et N° retirés ; sans JS faits visibles. Reste F2-1 |
| F1-3 procédure inventée | tenu | « Jours et heures à confirmer au 081 58 88 88 », lundi et mardi « Fermé » |
| F2-1 répétitions | tenu | pierres 01 et 02 réécrites, « Ce qui compte à table » |
| F2-2 presse | tenu | lien sobre, « KMO, Déco », DH plus répété |
| F2-3 avis chambres | tenu | petit corps, lien « les chambres » en légende |
| F2-4 plan inventé | tenu | schéma retiré, photo de la cour, « Ouvrir le plan » |
| F2-5 en-tête mobile | tenu | 63 px à 360 et 390 |
| F2-6 mois en dur | tenu | « Menu de décembre 2026 », plus de « Ce mois-ci » |
| F2-7 remplissage | tenu | « Le menu, service par service » |
| F2-8 allergies | tenu | carte et page Venir |
| F2-9 étiquettes N° | tenu | aucune sur accueil, maison, infos |
| F3-17 « en terrasse » | tenu | phrase raccourcie |

## Findings

F0 : aucun. F1 : aucun.

### F2 mineurs

1. **F2-1 · Pierres encore vides au repos, faits cachés derrière le bouton** (reste de F1-2). `src/pages/index.astro:62-86`, `src/styles/mouvement.css:50-51`. Preuve : capture ciblée avant clic, trois aplats avec un titre seul (à 1440, « Sous le toit » fait 212 × 486 px ; à 390, trois blocs de 350 × 111 px), visibles aussi sur les planches `home` d-04, m-03, m-04. À 390, les faits 2 et 3 apparaissent 537 et 878 px sous le bouton : au clic on n'en voit qu'un. Correction : afficher les trois faits en permanence (le bouton ne fait que déplacer les pierres), et réduire la pierre haute ou l'élargir.
2. **F2-2 · Bouton « Réserver par téléphone » coupé par le bas d'écran à 1280 × 720.** `src/styles/site.css:28,78-81`. Preuve : bas du bouton à 736 px pour 720 px de fenêtre (capture ciblée), l'adresse est hors écran ; à 1024 × 768 l'adresse est coupée aussi. Correction : borner le corps du titre par la hauteur (`min(7.4vw, …svh)`) ou réduire le rembourrage bas quand la fenêtre fait 800 px de haut ou moins.

### F3 finitions

3. Bouton d'en-tête bureau « Réserver␣␣une table » : double espace toujours visible (`Base.astro:97`, `gap` de 6,8 px ajouté à l'espace). F3-13 de la passe 1, non traité.
4. Mur de l'accueil : le `h3` « La ferme » précède le `h2` « Chaque pierre a retrouvé sa place » dans le DOM ; le bouton change à la fois de libellé et d'`aria-pressed` (« Reposer les pierres, enfoncé »). Placer le bloc titre en premier dans le DOM et garder un seul des deux signaux.
5. « Sous le toit » (`index.astro:82`) coiffe les suites et le spa, dont la piscine est sous des voûtes en brique : écrire « Sous le même toit ».
6. Meta descriptions toujours longues : 186 caractères (accueil), 171 (maison).
7. Carte, service 05 : la photo du dessert aux fraises accompagne toujours « Boule de neige » (pomme) et la brioche.
8. Pied de page : colonne des jours intitulée « Services » ; page Venir, cases « mercredi midi » et « dimanche soir » muettes à l'écran.
9. Formules : « sélection de vins à table » et « forfait 2 verres de vin » commencent par une minuscule.
10. La même photo (façade de jour et bassin) sert sur La maison et sur Venir.

## Non retenu

- Violation de contraste « 404 » de `QA-revue2.md` : c'est la 404 racine servie par `serve.mjs` ; `ne5t/raw-skills/404.html` donne 0 violation.
- JSON-LD `Restaurant` sans horaires : les heures sont inconnues au dossier, ne pas en inventer.
- `robots.txt` et sitemap « absents » : avertissements connus de `audit.mjs` sous `base`.

## Ce qui est bien
1. La carte : trois formules en tête, « ou » clairs, suppléments et allergies.
2. La page Venir : numéro en très grand, tableau des services lisible, plus rien d'inventé sur la réservation.
3. L'ouverture de nuit et le bouton d'appel, lisibles à 390, 1440 et 1920 px ; contenu entièrement visible sans JavaScript.
