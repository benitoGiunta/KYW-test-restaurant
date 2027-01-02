# Revue raw-skills · Brasserie Sauvenière (Les Grignoux) · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 6 F3)

Idée du site : la brasserie traitée comme une séance de cinéma (photo projetée, lettres du logo, tickets, générique).

Scores /10
- design : 7. Identité tenue sur 5 pages et affiche du label à ses proportions ; les panoramas restent des bandelettes à 1440.
- usabilité : 9. Aucun débordement de page à 1440, 768, 390 et 320 px, 4 liens internes distincts sans erreur, le bouton principal mène aux infos.
- créativité : 7. La métaphore de la salle est propre à ce lieu.
- contenu : 8. Terrasse et wifi présents, agenda lié, saison écrite dans le pied ; une phrase est recopiée sur deux pages.
- technique : 9. 5 pages x 4 largeurs : 0 violation axe, 0 erreur console, 0 réponse en échec ; build exit 0, CLS 0, LCP mobile 0,96 s (QA-revue2).

## Corrections annoncées par REVISION-1.md : les 9 sont vérifiées

| Finding passe 1 | État | Preuve (passe 2) |
|---|---|---|
| F1-1 téléphone illisible | corrigé | `rgb(241,239,230)` sur `rgb(76,105,113)` à 96 px (1440) et 44 px (390) ; axe complet 0 violation aux 4 largeurs |
| F1-2 affiche étirée | corrigé | boîte 238 x 304 = taille naturelle (1440 et 390) |
| F1-3 terrasse et wifi | corrigé | présents sur l'accueil et La maison ; conforme à `site-actuel/pages/brasserie-sauveniere.txt` |
| F1-4 agenda non sourcé | corrigé | lien `grignoux.be/fr/agenda`, HTTP 200 |
| F2-5 « Venir sans réserver » | corrigé | href `/les-grignoux/raw-skills/infos/` |
| F2-6 plan inventé | corrigé | aucun `.plan` ; section « Au cœur de Liège » sans trou à 1440 et 390 |
| F2-7 saison dans le pied | corrigé | « du 1er avril au 31 décembre » sur les 5 pages |
| F2-8 JSON-LD sans horaires | corrigé | 7 entrées lues dans le navigateur, conformes à `donnees.json`, 2027-04-01 à 2027-12-31 |
| F2-9 bière sans volume | corrigé | « 25 cl » sous La Grignoux dorée |

## Findings restants

### F3
1. **Phrase recopiée** (introduite par la révision) · `src/data/site.ts`, accueil et La maison. « À la belle saison, la vaste terrasse ombragée […] Le wifi est gratuit. » est identique sur les deux pages ; sur l'accueil elle suit la photo du comptoir intérieur, sous « Tout se passe au comptoir ». Correction : la raccourcir ou la reformuler sur l'une des deux.
2. **Panoramas en bandelettes** (passe 1, n° 10, non traité) : accueil « comptoir » et La maison « cour » à 1440, `relecteur-bureau.png`.
3. **Index de la carte désynchronisé** (n° 11, non traité) : après lecture complète puis retour à `scrollY=0`, « Softs, limonades, vins » reste `aria-current` à 1440 et 390.
4. **Carton « Projet Duo2Change avec l'asbl INTERRA »** (n° 12, non traité) : seul en pleine largeur à 1440, sans explication.
5. **« À l'affiche, tous les jours »** (n° 13, non traité) · `src/pages/index.astro` : le « tous les jours » n'est pas garanti par le dossier.
6. **Apostrophe droite** (n° 14, non traité) dans la meta description de la 404 (« Cette page n'existe pas »).

## Hors site, non compté
- La violation `color-contrast` de la « 404 » de QA-revue2 vient de la page 404 globale de `dist/` (« Page introuvable »), pas de celle du site : `/les-grignoux/raw-skills/404.html` a 0 violation axe.
- Les 14 tirets signalés par l'audit sur /infos/ : lus dans le texte, ce sont des plages horaires (« 11 h – 23 h ») en demi-cadratin, pas des tirets de phrase.
- Les éléments dépassant la fenêtre sur la carte à 768 px et moins sont ceux de la barre d'index défilante (voulu).

## Ce qui est bien (à ne pas casser)
1. La mise en scène cinéma (écran, tickets CinéMiam, 404 « Bobine introuvable »).
2. La carte complète en HTML avec index par rubrique et volumes.
3. La page Infos : tableau bar et cuisine, dernier verre, jours fériés, avertissement de saison.

Preuves : `.shots-les-grignoux-raw-skills-revue2/` (planches QA, `relecteur-bureau.png`, `relecteur-mobile.png`) ; mesures `.logs/grignoux-raw-p2-mesure.log`. Liens externes autres que l'agenda non retestés.
