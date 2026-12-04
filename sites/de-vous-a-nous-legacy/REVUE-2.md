# Revue legacy · De Vous à Nous · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une page unique sobre et éditoriale (papier crème, encre, serif), qui présente la façade, le Menu Dégustation, les suggestions à la carte et les horaires de François Duvivier à Montigny-le-Tilleul ; inchangée depuis la passe 1.

Preuves : `dist/de-vous-a-nous/legacy/` (11:16:58) postérieur à `src/` (aucun fichier plus récent) et à REVISION-1 (11:11:44) ; captures de QA-revue2 (11:17 à 11:23) postérieures au dist, donc réutilisées ; planches `home/planche.png` et `404/planche.png` ouvertes, plus `m-01-hero.png` ; extraction du HTML servi (grep, JSON-LD parsé) ; script maison sur serveur propre (port 4797, PID 31869 arrêté) : axe-core de node_modules complet, console, requêtes, débordement, cibles, balises, titres, accueil et vrai `404.html` à 1440, 390 et 320 px, capture ciblée du tableau des prix à 1440 et 390 px.

## Vérification des corrections annoncées (REVISION-1)
| id | annonce | constat | verdict |
|---|---|---|---|
| F1-1 | colonnes « Menu » et « Sélection de vins », aucun total | En-têtes `Menu` / `Sélection de vins` dans le dist ; « Avec vins » et « Sans vins » : 0 occurrence ; valeurs 45 € / 22 € et 52 € / 27 € conformes à donnees.json (menus et sélection de vins) ; lisible à 1440 et 390 px (captures d'élément, l'en-tête « Sélection de vins » passe sur deux lignes sans coupe) | corrigé |
| F2-1 | phrase « La sélection de vins accompagne… » supprimée | 0 occurrence dans index et 404 | corrigé |
| F2-2 | `openingHoursSpecification` générée | JSON-LD valide, type Restaurant, adresse, 8 plages (mer. à ven. 12-14 et 19-21, sam. 19-21, dim. 12-14), rien lundi ni mardi : conforme à `horaires` et au bloc visible | corrigé |

Aucune régression : accueil et 404 à 1440, 390 et 320 px : 0 erreur console, 0 requête en échec, 0 violation axe (70 « à vérifier » de contraste à 1440, déjà levés nœud par nœud en passe 1, aucun changement de style depuis), scrollWidth = fenêtre, un seul h1, `lang="fr"`, `noindex`, mention « Maquette KYW, certaines données sont illustratives », un logo KYW, 0 cible < 24 px. Le seul « titre débordant » mesuré (« Entrées ») est un `h3` `visually-hidden` (faux positif).

Scores /10 : design 7,5 (inchangé, hero 1440 agrandi à ×1,25, enseigne coupée sur mobile) ; usabilité 7,5 (tableau des prix désormais juste, barre de réservation mobile, clavier propre) ; créativité 6 (prudent, cohérent avec legacy) ; contenu 8 (plus de prix faux ni de phrase inventée ; reste F3-2, F3-5) ; technique 8,5 (0 axe, 0 console, JSON-LD complet, LCP QA 592 ms bureau et 876 ms mobile, CLS ≤ 0,001).

## Findings (F0 : 0, F1 : 0, F2 : 0, F3 : 7, tous déjà notés en passe 1 et non traités par la consigne de révision)
Critères PUBLIABLE tous remplis : build OK (QA), 0 console, 0 lien mort (6 ancres résolues, liens externes du dossier), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention + logo + noindex présents.

- **F3-1 · Hero.** `01-facade.webp` 1151 px de large pour 1440 px de hero (rendu 1440 × 774), et sur mobile l'enseigne reste tronquée (« De Vous à N… », `m-01-hero.png`, `object-position` dans `index.astro:10`). Correction : `object-position` décalé sous 40 rem.
- **F3-2 · Répétitions.** Adresse 4 fois dans le HTML (`Rue de Grand Bry`), note « Les produits sont frais… » 2 fois (`index.astro:62` et `:81`). Correction : retirer la seconde note et la ligne d'adresse sous l'accroche.
- **F3-3 · Survol.** « Voir sur la carte » (`index.astro:104`) toujours sans classe `link`. Correction : ajouter la classe.
- **F3-4 · Commentaires de travail dans le HTML livré.** 2 commentaires « Hallmark · … » (nav et « dropped "midi et soir, sauf le mardi" ») dans `index.html` (1 dans `404.html`). Correction : commentaire Astro `{/* */}`.
- **F3-5 · « diplômé premier de cuisine ».** `index.astro:23` toujours présent ; dossier : « diplômé de cuisine de l'Institut Notre-Dame de Fleurus en 2000 ». Correction : reprendre la formulation du dossier.
- **F3-6 · Poids.** 5 photos non référencées encore livrées (`08`, `11`, `16`, `17`, `18` : 0 référence dans le HTML, 13 fichiers dans `photos/`) ; polices Fontshare et Google Fonts en TTF, non locales.
- **F3-7 · Menu.** Deux lignes « Entrée » sans explication de laquelle s'applique à la formule 1 entrée (donnees.json : « Mêmes choix, deux entrées »). Correction : un seul intitulé « Entrées » ou confirmation client.

## Ce qui est bien (à ne pas casser)
1. Le tableau des prix désormais fidèle au vocabulaire du client, sans total déduit, lisible à 390 px.
2. Texte du client vouvoyé, sans filler, typographie française propre ; horaires assumés « indicatifs, à confirmer ».
3. Tenue technique : 0 axe, 0 console, aucun débordement jusqu'à 320 px, JSON-LD Restaurant complet, pied KYW unique avec mention et noindex sur l'accueil et la 404.
