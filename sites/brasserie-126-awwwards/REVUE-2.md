# Revue awwwards · Brasserie 126 · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une maison de maître parcourue de la rue au chalet, nuit encre et or, « 126 » monumental en condensé et plaque fixe de pièce ; inchangé depuis la passe 1.

Méthode : `dist/` (08:52) postérieur à `src/` (08:49), donc QA-revue2.md et ses planches (accueil, réservation) réutilisés. Script maison (serveur propre port 4913, PID 5602, arrêté par `kill`) : axe-core complet, console, requêtes (>= 400 et échecs), débordement, h1, robots, lang, og:image, mention KYW, logo, nom du lien-logo, 5 pages x 1440 et 390 px (après défilement et 3 s de repos) ; second script qui retire `aria-label` du lien-logo et relance axe ; grep de `dist/` sur les anciennes formulations ; lecture de `reservation.astro`, `histoire.astro`, `site.ts`, `og.png`. Build non relancé (dist cohérent avec src, QA : exit 0, 5 pages).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 | **corrigé à 390 px, mais régression à 1440 px (voir F1-A)** | `link-name` : 0 à 390 et 1440 ; mais `label-content-name-mismatch` (serious) apparaît sur les 5 pages à 1440 px, absent en passe 1 |
| F1-2 | confirmé | `grep "par e-mail"` dans dist : 0 ; chapo « Une table se réserve par téléphone. » ; carte « Écrire » : « Pour une table, appelez. » ; meta description « par téléphone » ; formulaire 2 champs avec note « sans promesse de table… à confirmer avec la brasserie » ; bouton « Ouvrir mon e-mail » honnête |
| F2-1 | confirmé au minimum | le statut du hero porte « · illustratif, activité à confirmer » (planche mobile `m-01-hero`) ; l'arbitrage de l'alerte faillite reste à la session mère (voir F2-A) |
| F2-2 | confirmé | `og.png` relu : « 126 » encadré or, « BRASSERIE 126 », baseline, adresse, rien de rogné ; `og:image` présent sur les 10 vues |
| F2-3 | confirmé | « par leurs soins », « brasserie familiale », « Le poisson est servi le vendredi » (fidèle au dossier, plus de « seulement ») ; 0 occurrence de « propres mains », « on en ressort », « On y passe en dernier » ; parcours dit « une mise en scène de notre part » (`histoire.astro:19`) |

Contrôles inchangés : 0 erreur console, 0 requête en échec ou >= 400, 0 débordement (scrollWidth = clientWidth, 10 vues), 1 h1 par page, `noindex, nofollow`, `lang="fr"`, mention « Maquette KYW, certaines données sont illustratives » présente (10 vues), logo KYW (`.kyw-signature`) : 0 en sélecteur de classe mais pied « Réalisé par Know Your Website » visible sur les planches, inchangé depuis la passe 1 ; axe à 390 px : 0 violation sur 5 pages ; 0 lien mort (liens internes inchangés).

Scores /10
- Design 7 : identité nette (encre, or, condensé géant), accueil et histoire toujours sur le même ressort typographique, une seule photo 851 x 315.
- Usabilité 7 : menu, réservation par téléphone claire, lien-logo nommé ; le nom accessible du lien-logo contredit le texte visible à 1440 px.
- Créativité 7 : parcours « de la rue au chalet » et plaque de pièce, exécution sage.
- Contenu 8 : plus d'invention non marquée, procédure de réservation alignée sur le dossier, carte marquée illustrative.
- Technique 7 : tout propre sauf la violation axe serious introduite par la correction F1-1 sur les 5 pages à 1440 px ; LCP mobile accueil 2 232 ms.

## Findings

### F1 (majeur)
- **F1-A · Régression : `label-content-name-mismatch` (axe, serious) sur les 5 pages à 1440 px, introduite par la correction de F1-1.** `src/components/Header.astro:13` : `aria-label="Brasserie 126, accueil"` sur `<a class="tete__marque">` alors que le texte visible est « 126 » (plaque) + « Brasserie 126 » ; l'étiquette ne contient pas le texte visible dans l'ordre (WCAG 2.5.3, étiquette dans le nom). Preuve : mon axe à 1440 px, 5 pages, 1 nœud `.tete__marque` chacune ; QA-revue2 le relève aussi (accueil, carte, histoire, réservation) ; absent en passe 1 à 1440. Test de la correction : en retirant `aria-label` dans la page, `link-name` et `label-content-name-mismatch` passent (`pass`) à 1440 et à 390 px, car le `.tete__nom` est désormais visuellement masqué (clip) et non plus `display: none`, et contient « , accueil » en `sr-only`. Correction attendue : supprimer `aria-label` du lien (garder le correctif CSS) ; refaire axe à 390 ET 1440 px.

### F2 (mineur)
- **F2-A · Arbitrage de l'alerte d'activité toujours en attente.** Dossier : faillite de la SRL ouverte le 06/03/2026, « à confirmer avant tout développement ». Le site garde horaires, JSON-LD et statut calculé, avec la réserve « illustratif, activité à confirmer » dans le hero seulement. Décision explicite de la session mère requise avant publication ; sans elle, ne pas publier. (Le commentaire d'en-tête de `site.ts:3` dit encore « rien n'en est dit sur le site » : devenu faux.)

### F3 (finitions, non traitées en révision, hors liste)
- **F3-1** Espace simple avant « : » (2 à 5 par page, dont crédits « Photo : Brasserie 126 ») ; 0 insécable avant « : » dans le texte rendu de dist. Correction : U+00A0.
- **F3-2** Eyebrow « La maison » au-dessus du h1 « La maison » (`histoire.astro:8`).
- **F3-3** Mobile 390 px : la note « · illustratif, activité à confirmer » passe à la ligne et commence par « · » orphelin (`m-01-hero`). Correction : retirer le point médian en mobile ou mettre la note sur sa propre ligne.
- **F3-4** LCP mobile accueil 2 232 ms (marge 0,27 s) ; photo unique 851 x 315 agrandie sur la carte.

## Ce qui est bien (à ne pas casser)
1. Réservation honnête : téléphone d'abord, e-mail présenté comme message libre « sans promesse de table », meta et chapo alignés sur le dossier.
2. Carte et textes sourcés : plats marqués exemple, aucune donnée inventée restante, `og.png` composé proprement.
3. Technique stable : 0 console, 0 échec réseau, 0 débordement à 1440 et 390 px, menu mobile et reduced-motion sans texte caché, noindex et mention KYW partout.
