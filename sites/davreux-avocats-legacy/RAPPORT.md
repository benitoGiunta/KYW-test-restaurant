# THALES Namur (SRL Davreux-Avocats-Associés) · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine

Refonte complète, contenu et liens conservés (détail de l'audit : AUDIT.md, système : DESIGN.md).

| Élément | Legacy |
|---|---|
| Forme | Multi-pages gardé (11 pages et une 404), site calme |
| Type | Serif en titres, identité marine et or du logo THALES |
| Hero | Titre à gauche, photo de la salle à droite |
| Navigation | Bandeau marine avec téléphone et adresse, menu Popover sous 72rem |
| Matières | Index des matières de Namur relié aux avocats |
| Animations | Aucune |

## 2. Axes traités

Voir AUDIT.md et la liste Sur-utilisation de DESIGN.md.

## 3. QA et sloplint

- Build : vert (12 pages).
- Captures : accueil et /avocats-namur/ (agent captures, QA-build.md) ; les 12 pages capturées à 390 et 1440 en phase 3. Aucun débordement, aucune erreur console ni requête en échec, aucun tiret long visible dans le texte rendu.
- Corrigé : e-mail de chacun des cinq avocats ajouté à la page Mentions (déontologie § 7) ; `text-wrap: balance` sur les titres des Mentions (WARN F3).
- Clavier : `keyboard.stuck` de l'accueil (QA-build) est un faux positif, la tabulation avance jusqu'au téléphone de clôture (noms d'avocats répétés dans l'index).
- Sloplint (src et 11 routes) : avant 32 FAIL, 33 REFLEX ; après 0 FAIL, 0 REFLEX, 4 WARN, 50 WAIVED (portes 23, 44c, 59, 77, 78), 13 NOTE. Lancé avant la retouche F3, non relancé.
- WARN écartés : 28a (portraits sous le premier écran, chargement différé voulu) ; les deux « kept not compared » (l'ancien site n'est pas rendu à nouveau, `kept: nothing recorded`).
- WARN d'audit non traités : canonical et twitter:card absents (maquette en noindex).

## 4. Revues

- Revue hero et revue finale : auto-notation (self), pas d'outil Agent. La revue finale n'a pas suivi la grille complète de `review-finish.md`.
- Jury : non lancé.

## 5. Faits manquants, placeholders et contrôle déontologique

Placeholders : aucun.

Non publiés faute de source : horaires, montants d'honoraires, TVA, assureur RC propre à Namur, barreau de François Davreux.

Contrôle métier : aucune ligne ALERTE ; code de déontologie en 200, polices tierces 0.

Grep § 9 :
- « Expertise immobilière » (matieres) : intitulé d'une question traitée, mots du cabinet, gardé.
- « 2067% », « 205000% » (contact) : encodage d'URL de l'itinéraire, pas un chiffre affiché.

À vérifier par le cabinet :
- « la médiation s'est imposée comme un outil incontournable » (matières) et « tarifs qu'il veut raisonnables et transparents » (le cabinet) : phrases du cabinet, reprises.
- Statut de François Davreux (présenté sans « Me » ni barreau).
- Rattachement « barreau de Namur-Dinant » (annuaire).

## 6. Demande de matériel

Une photo de la façade ou de l'entrée rue du Lombard 67 (paysage, 1600 px de large au moins) ; des portraits récents de même cadrage (celui de Me Leprince n'existe qu'en 200 px).

## 7. Non fait

- `.hallmark/preflight.json` non produit.
- Entrée de `.hallmark/log.json` : celle de la phase 1 existe (`waived` vide) ; non réécrite (journal partagé).
- `pnpm index` non lancé (fichier partagé `dist/index.html`, laissé à la publication).
