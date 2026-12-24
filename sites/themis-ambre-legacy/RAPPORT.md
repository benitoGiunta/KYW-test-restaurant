# Themisambre · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| Sujet | Origine | Legacy |
|---|---|---|
| Type | thème WordPress | Bodoni Moda (titres), Geist (texte) |
| Hero | slider et devise latine | question du cabinet et coordonnées (slider retiré, gate 18) |
| Nav | bandeau et barre | conservée ; panneau Popover sous 60rem |
| Matières | grilles d'icônes, pages vides | registre et liste des litiges |
| Avocats | portraits | fiches |
| Animations | slider | filet double tiré une fois |

## 2. Axes d'AUDIT.md
Arguments interdits et clichés retirés ; registre des matières ; contacts au premier écran ; honoraires repris en entier ; typographie refaite. Non traité : polices livrées en TTF/OTF (435 Ko, WARN de l'audit).

## 3. Sloplint et build
- Avant : 146 FAIL, 53 REFLEX. Après : 0 FAIL, 0 REFLEX ouvert, 46 levés par waiver (44c, 77, 79, 59 : en-têtes et prose des pages de texte), 2 WARN, 18 NOTE.
- Contrôle `kept` non fait : le site d'origine n'a pas été rendu dans ce passage, l'outil n'a donc pas comparé liens et champs.
- Dropped et Reworded : DESIGN.md. Libellé raccourci : « Déontologie sur avocats.be ». Compare non ouvert. Build : 14 pages, passe.

## 4. Revues et QA
Revues en auto-notation (pas d'outil de sous-agent). Jury non lancé. Entrée dans .hallmark/log.json non écrite. Checklist des 72 points de DESIGN.md incomplète.
Corrigé : prose centrée hors de l'axe du titre ; paragraphes collés et lignes de 90 caractères ; titres de pied en h2 ; liens isolés sous 44 px ; un libellé sur deux lignes à 320 px.
Les défauts « 404 » de QA-build.md (contraste, cible) concernent la page du serveur de test ; `404.html` du site : axe 0 violation, 0 petite cible.
Vérification après correction : sloplint sur 12 URL, planches d'une sélection de pages. Captures complètes et axe de toutes les routes non refaits.

## 5. Faits manquants et déontologie
Aucun placeholder. Absents : horaires, premier rendez-vous, numéro de TVA. Seule mention illustrative : pied KYW.
Grep du § 9 sur dist : « expert » (expert-conseil, dans les débours) et « succès » (honoraire de résultat) dans les conditions générales et la page honoraires : texte des conditions du cabinet, gardé. Aucune autre occurrence. L'article d'actualité dit que les modes alternatifs résolvent les conflits « plus rapidement » : information générale reprise du cabinet, à confirmer au regard du § 2.

À trancher avant démarchage : lien avec Me Coline Blanquart non publié ; Me Canvat présenté « Avocat » seul ; figure de Thémis du logo non reprise ; droits du portrait de Me Sohet.

## 6. Demande de matériel
Portraits originaux en haute définition (4:5) ; photo de la salle de médiation (3:2, 2000 px), celle qui améliorerait le plus le site ; logo vectoriel ; horaires.

## 7. Leçons
data/usage/avocats-1/lecons-proposees/themis-ambre.md
