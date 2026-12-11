# Pizza Mania Florennes · variante legacy · 11/12/2026

## 1. Approche conservée vs site d'origine
| Élément | Origine (gabarit Takeaway) | Legacy |
|---|---|---|
| Type | multi-pages (menu, review, contact, colofon) | idem, 4 routes + 404 |
| Hero | bandeau de stock, la carte ouvre | Index : « 40 pizzas, de 10 à 15 € » + panneau de 10 rubriques avec prix |
| Nav | gabarit Takeaway | dalle d'encre, 4 liens + « Commander », Popover sous 60rem |
| Carte | 75 lignes, prix, compositions | identique, en lignes filetées, rubrique collante |
| Animations | aucune | aucune (thème Halftone, still) |
Dérogations : waive 8 (ordre hero, carte, photo, offre, horaires gardé du client), 83 (deux photos de remplacement), 44c (pages à en-tête sans hero).

## 2. Axes traités (AUDIT.md)
Couleurs et polices en tokens, hiérarchie des prix, menu mobile, jour courant des horaires, états des boutons, cibles 44 px : faits (phases 1 et 2). Non traités : photos réelles, e-mail, zone de livraison (données absentes).

## 3. Résultat sloplint
Before : 177 FAIL, 29 REFLEX. After (4 routes, `--render`) : 0 FAIL, 0 REFLEX, 3 WAIVED (8, 83, 44c), 4 DISMISSED (49, 77, F15, 58 en NOTE), render tourné. Kept : `nothing recorded` (la comparaison `.hallmark/site-actuel` n'est pas rendable en URL, 2 WARN restants, routes, liens et carte vérifiés à la main : 4 routes, `tel:`, lien Takeaway conservés). Build : OK, 5 pages, noindex, KywFooter et mention sur les 5, 0 tiret cadratin. Journal : `.logs/legacy-p3-sloplint5.log`.

Corrections de la QA :
- `/review` : l'action « Commander sur Takeaway » sous le pli à 1280x800 (FAIL 44b, bas à 1464 px) remontée dans l'en-tête (bas à 426 px, vérifié 1280 et 320).
- `/contact` : lien « Pizza Mania Florennes » coupé sur 2 lignes à 320 px (49b) : taille fluide et `nowrap` sous 26rem, une ligne vérifiée à 320 et 375.
- Ligne « aujourd'hui » des horaires : texte collé au bord de son fond (72) : padding-inline à la place du box-shadow.
- Audit du build (40 WARN) : polices TTF/OTF, canonical, og:/twitter:, sitemap et robots sont des faux positifs ou des choix de maquette noindex (leçons communes) ; la capture complète de la passe build avait échoué, les captures de sloplint (4 routes, 1280/1440/1920 et 375) les remplacent.

## 4. Reviews
Hero review : self, 3 findings, 3 résolus. Finish review : self (pas d'outil Agent), 3 findings, 3 résolus, 0 non résolu. Ce que l'ancien site faisait mieux : un bouton de commande visible sur chaque page et le bandeau de stock rassurant ; le legacy garde « Commander » dans la barre. Jury : non lancé.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo four et pâte | accueil, contact | photos Wikimedia CC BY-SA créditées, `data-placeholder` | photos du restaurant |
| E-mail | /contact (slot `.fill`) | « à renseigner par le restaurant » | adresse réelle |
| Zone de livraison | /contact (slot `.fill`) | « à renseigner par le restaurant » | zone réelle |
| Horaires du dimanche | accueil, contact | 17 h 30 à 22 h 00 (site client) | à confirmer (Facebook : lundi à samedi) |
| Avis | /review | 6 extraits mot pour mot, Takeaway, note 4,5 / 92 avis relevée le 11/12/2026 | à vérifier |
| Coordonnées GPS | contact | absentes | carte ou lien Maps |

## 6. Demande de matériel
Slots : photo sous le hero (1600x900, plat sorti du four ou comptoir), photo de /contact (portrait 4:5, mains ou façade). LA photo qui améliorerait le plus la page : une pizza sortie du four, au-dessus de la carte.

## 7. Leçons structurelles
`/home/user/KYW-test-restaurant/data/usage/test-4/lecons-proposees/pizza-mania-florennes.md` (mode figé). Nouveau : un waive sloplint a trois champs (gate · garde · raison), sinon « malformed » ; `--kept` et `--before` s'excluent à l'appel.
