# Lydie Potelle · variante legacy · 2026-12-25

## 1. Approche conservée vs site d'origine

| Élément | Origine | Legacy |
|---|---|---|
| Type | site à plusieurs pages | mêmes routes ; `/blog` et ses 6 articles retirés (textes inexacts, gate 46a) |
| Hero | photo plein écran voilée | Stage : nom, phrase, actions, photo à côté (source de 1280 px) |
| Nav | transparente, onglet latéral « Prendre RDV » | bannière collante, menu popover sous 68rem |
| Matières | 4 domaines | registre sur l'accueil, 4 pages conservées (URL inchangées) |
| Avocate | présentation sur l'accueil et À propos | À propos |
| Animations | GSAP au défilement | filets du monogramme tracés à l'entrée, rien de caché sans script |

## 2. Axes traités (AUDIT.md)

- Contraste : palette en tokens `:root` ; sloplint 0 FAIL.
- Mise en garde du formulaire : affichée au-dessus du bouton (`Formulaire.astro`).
- Mentions à jour : BCE 1032.551.439 et TVA de la SRL, numéro périmé du site écarté.
- Système typographique : Montserrat auto-hébergée, corps 17 px.
- Registre des matières et composition des pages matières : faits.

## 3. Résultat sloplint

- Avant : 310 FAIL, 96 REFLEX (CSS WordPress compris).
- Après (10 routes, rendu lancé) : 0 FAIL, 0 REFLEX ouvert, 10 WARN, 10 levées, 2 levées refusées, 11 NOTE (`.logs/lydie-potelle-legacy-slopfull.log`).
- Levées : 44c (en-têtes de page intérieure), 49b (titre de matière sur deux lignes à 320 px), 78 (Mentions). L'analyse statique refuse le texte de deux d'entre elles (44c, 78 : « reason shares no word with the page ») ; les constats rendus sont bien levés.
- WARN 77 (3 à 4 sections par page) : écartés, contenu factuel limité, aucune section inventée. WARN kept : écartés, voir ci-dessous.
- Kept : « nothing recorded ». La comparaison automatique avec `before.json` n'a pas été faite (la cible n'est pas la même) ; pas de `.hallmark/compare.html`.
- Dropped : `/blog` et 6 articles. Reworded : « Domaines d'expertise » en « Domaines d'intervention ».
- Build : passe, 11 pages.

## 4. Reviews

- Hero : auto-notation (phase 2).
- Finish : auto-notation (`finish-review: self`, pas d'outil Agent) sur les planches et captures, sans les gates jugées une à une. 1 constat, 1 résolu : au téléphone, grand vide entre le titre et le texte des en-têtes de page (matières, À propos).
- Ce que l'ancien site faisait mieux : la photo plein écran donnait plus de présence au premier écran.
- Jury : non lancé.

## QA (phase 3)

- Captures 390 et 1440 des 8 pages non prises par le crawl (`.shots-lydie-potelle-legacy-qa/`, planches `planche-390.png` et `planche-1440.png`).
- 11 pages à 320x568, 360x740, 390x844, 900x700, 1024x700, 1100x800, 1280x720, 1440x900 : aucun débordement, téléphone et adresse au premier écran, un seul h1, pas de texte mesuré sous 17 px, Montserrat chargée, aucune erreur console.
- Tab et Maj+Tab à 390, 900 et 1440 : un seul signalement (lien du code dans les Mentions, sur deux lignes), vérifié visible : faux positif.
- Audit (agent captures) : 0 FAIL ; WARN adresse répétée sur l'accueil (hero et section des cabinets, voulu), robots.txt et sitemap (le build écrit `sitemap-index.xml`).
- `pnpm index` non lancé : `dist/index.html` est partagé avec les agents parallèles.

## 5. Faits manquants et contrôle déontologique

Aucun placeholder. Sections absentes faute de source : horaires, honoraires, assureur de responsabilité, accès PMR.

Contrôle métier : aucune ALERTE ; code de déontologie lié sur 11 pages, 0 police tierce, aucun montant.

Grep § 9 sur `dist/lydie-potelle/legacy/` :

| Occurrence | Décision |
|---|---|
| « finalité spécialisée » (À propos) | intitulé officiel des diplômes, gardé |
| « expertises » (matières), « expert » dans les URL `/expertise/` | mesure d'instruction et chemins d'origine, gardés |
| « 112% », « 3% », « 2015% » et semblables | CSS et encodage d'URL, sans objet |

À vérifier par le cabinet : photo avec écran écartée, libellé « Barreau de Namur-Dinant », TVA (déduite de la BCE), cabinet de Chimay, politique de vie privée (aucune publiée). À propos dit « Avocate au Barreau de Namur depuis 2020, je suis inscrite au Barreau de Namur-Dinant » : exact mais redondant.

## 6. Demande de matériel

- Photo qui améliorerait le plus la page : un portrait horizontal au cabinet, au moins 2400 px de large, sans dossier ni écran lisible, pour le hero.
- Horaires, méthode d'honoraires et politique de vie privée.

## 7. Leçons structurelles

Voir `data/usage/avocats-3/lecons-proposees/lydie-potelle.md`.
