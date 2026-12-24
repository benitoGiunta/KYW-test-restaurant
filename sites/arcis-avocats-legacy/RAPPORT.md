# Arcis Avocats · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Type | long accueil, fiches, pages matières vides | long accueil, 2 fiches, mentions, confidentialité, 404 |
| Hero | plus haut que l'écran | titre, duo photographié, rendez-vous et deux téléphones au premier écran |
| Nav | ancres | ancres, menu popover sous 68rem |
| Matières | tuiles filtrables | registre « qui pratique quoi », filtre par avocate (gate 18) |
| Avocates | cartes | portraits, fiches avec parcours, formation, contributions |
| Animations | carrousel, compteurs | un seul reveal (trait de section) |

Retirés : témoignages et compteurs (46a), promesses, pages matières sans texte, /page-test/.

## 2. Axes d'AUDIT.md
Traités : chiffres et témoignages retirés ; mentions et confidentialité réécrites ; registre matière / avocate ; système recomposé. Non traités : textes par matière (aucun publié).

## 3. sloplint
- Before : 65 FAIL, 25 REFLEX, 15 WARN (`.hallmark/before.txt`).
- After : 0 FAIL, 0 REFLEX ouvert, 4 WARN, 6 WAIVED (44c, 78), 6 NOTE (58), rendu fait sur 5 routes (404 non lintée : capturée).
- WARN écartés : 77 (pages légales courtes, faute de contenu) ; « kept » ×2 (site d'origine non rendu dans cette passe, comparaison non rejouée ; les retraits sont consignés en `dropped` dans `page.css`).

## 4. QA de la phase 3
- Corrigé : tirets demi-cadratins des contributions (plages de pages, « ASBL - Actualités ») remplacés par des traits d'union ; pied KYW porté à 17 px (surcharge de taille locale).
- Pages non prises par le crawl, capturées à 390 et 1440 : fiche Devies, mentions, confidentialité, 404 du site.
- Mesuré sur 6 pages à 390 et 1440 : débordement 0, aucun texte sous 17 px, polices chargées, pas d'erreur console.
- Audit (agent captures, avant corrections) : 0 FAIL, 4 WARN. « Avocate au barreau de Namur, associée fondatrice » répétée (un titre par personne : gardée) ; tirets (corrigés) ; robots.txt et sitemap (contrôle de racine ; `sitemap-index.xml` existe). `skipLinkFirst: false` est un faux négatif (« Aller au contenu » est le premier arrêt).
- Build final : passe.

## 5. Contrôle métier et faits manquants
`controle-metier.sh` : aucune ALERTE ; liens avocats.be en 200 ; code de déontologie sur 6 pages ; 0 police tierce. Trois lignes § 9 légitimes : titre de spécialiste (prouvé par l'annuaire), « Expertise » (titre d'ouvrage), « finalité spécialisée » (intitulé de master).

Placeholders : aucun. Absents, donc non traités : textes par matière, honoraires, horaires, premier rendez-vous, accès, PMR, assureur, attribution de la fonction publique et du pénal social.

À vérifier avec le cabinet : « Barreau de Namur » (site) contre « Namur-Dinant » (annuaire) ; matières préférentielles des deux avocates reprises de l'annuaire. `a_verifier` : le site du cabinet donne pour Me Preumont « droit social, droit des entreprises et de l'insolvabilité », l'annuaire « droit des biens, droit social, droit de la construction » ; sur le site actuel, les deux numéros (dont celui de Me Preumont) pointent vers le WhatsApp de Me Devies.

## 6. Reviews
Hero : ship (self). Finish : self ; le titre « Cabinet d'avocats à Namur » reste générique (contenu gardé en redesign). L'ancien site montrait toutes les matières sous forme de tuiles repérables d'un coup d'oeil. Jury non lancé.

## 7. Demande de matériel
La plus utile : une photo de la façade ou de l'entrée Rue du Lombard 21 (paysage, 2000 px), pour le bloc « Arx » et l'accès au cabinet.

## 8. Restes
`pnpm index` non lancé et `.hallmark/log.json` (entrée `arcis-avocats-legacy` présente, `waived` vide) non commité : fichiers partagés, à la charge de la session mère.
