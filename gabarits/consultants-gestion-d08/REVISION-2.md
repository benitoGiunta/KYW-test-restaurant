# REVISION-2 — consultants-gestion-d08 (25/12/2026)

Verdict calculé : A_REVISER (note stricte 6,8 ; voir JURY-2.md). Build OK. `controle-gabarit` : **0 FAIL, 10 WARN**
(`qa/controle-revision.json`). Preuves : `qa/revision-2/*.png` et mesures Playwright (scratchpad
`consultants-gestion-r2d08/verif.mjs`, journal `.logs/consultants-gestion-r2d08-verif.log`).

Principe de la passe : **une seule phrase mère** partout, « Je m'appelle [nom], je dirige [société], [taille], et je souhaite
[besoin]. Mon projet en quelques mots : [message]. Répondez-moi à [e-mail] », mêmes verbes de besoin (`VERBES`). La fiche la
porte avec le besoin déjà choisi ; /proposition y ajoute « [fonction], » après le nom, « idéalement [échéance] » et « ou au
[téléphone] » ; /contact (V1) la porte avec ses champs facultatifs (`Phrase.astro` variante `entretien`, `PhraseEntretien.astro`
supprimé). La confirmation est la phrase signée partout (`src/lib/signee.ts`, partagé).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 9 / 1 | F0/F2 | Invites tronquées (contact, proposition) | **Fait** : au-dessus de 640 px, chaque champ prend la taille de son invite puis de sa valeur (`field-sizing: content`, 13ch/17ch en repli sans prise en charge). | `qa/revision-2/_proposition_1440-vide.png` : « ma fonction (facultatif) », « téléphone (facultatif) » entiers ; selects et e-mail mesurés sans coupure à 1440/1024/768/390 (mesure canvas avec letter-spacing ; les champs texte ressortent à 4-10 px près, écart du padding, invisibles sur capture). |
| 10 | F1 | « une structure en indépendant », « à la tête de …, en indépendant » | **Fait** : une seule tournure, « je dirige X, où je travaille seul » (accueil, fiche, lettre, entretien) ; les autres tailles en apposition. Les clés des textes d'options se comparent désormais espaces normalisés (`Trou.astro`), sinon seule la première option était réécrite. | Lettre envoyée : « je dirige Atelier Meuse, où je travaille seul, et je souhaite céder mon entreprise, idéalement dès que possible. » |
| 11 | F1 | Phrase empilée au téléphone | **Fait** : sous 640 px les blancs restent en ligne (inline-grid, `field-sizing: content`), ponctuation collée, une proposition par ligne. | `qa/revision-2/accueil-390-vide.png`, `-rempli.png` ; scrollWidth 390. |
| 12 | F1 | Quatre grammaires, confirmation en tableau | **Fait** : phrase mère unique (ci-dessus), « Madame, Monsieur », « Je suis… à la tête de », « Si vous le voulez, dites-en plus » et `VERBES_FICHE` retirés ; « Votre phrase commence ainsi : je souhaite [céder mon entreprise] » sur /expertises reprend les verbes de l'accueil. Confirmation de /contact en phrase signée (le tableau `dl` est masqué). | Envoi /contact, /proposition, fiche cession à 1440 et 390 : `dl` display none, phrase signée (journal verif). |
| 2 | F2 | Résumé du besoin hors de vue | **Fait au téléphone et sous 1200 px** : la réponse s'ouvre sous la phrase, avant « Répondez-moi à ». À 1440 elle reste dans la marge « Selon votre besoin » (signature du DESIGN), sans plus rien repousser. | 390×844 : résumé 662-823, dans la fenêtre ; 1024 : 705-800. |
| 3 | F2 | Sous-titre masqué ≥ 1200 | **Fait** : rendu visible (t-m). | 1440×900 : 274-306 ; bouton 673-732 ; 1280×800 : bouton 647-705 (premier écran tenu). |
| 13 | F2 | Pages intérieures sans relief | **Fait en partie** : un dossier = une phrase en grand corps, client et opération soulignés (`CasPhrase.astro`, t-xl sur /etudes-de-cas, t-l dans « Dossiers publiés » des fiches) ; registre ouvert par le chiffre à grande échelle (« 28 opérations publiées… »). /cabinet non recomposé (budget de la passe). | build ; à relire par la revue suivante. |
| 14 | F2 | Premier dossier en pavé de communiqué | **Fait** : Contexte et Et ensuite = première phrase ; Notre rôle sans formule de communiqué (« a eu le plaisir d'accompagner avec succès », « est ravi / fier d'avoir », « Monsieur ») → « a accompagné ». Aucun mot ajouté. | /etudes-de-cas : détail ouvert 701 caractères. |
| 15 | F2 | 23 transactions face à 28 opérations | **Fait** : chaque chiffre porte sa source ; l'accueil dit « …classement FUSACQ 2025…, chiffre déclaré par le cabinet. Le registre des études de cas liste, lui, les 28 opérations publiées par le cabinet sur son site » ; le registre rappelle l'autre chiffre et son périmètre. L'année 2026 (date de collecte, cf. leçon d12) est retirée des lignes du registre, des cas et de l'accueil. | grep dist. |
| 16 | F2 | « D'abord, nous… » répété | **Fait** : `RESUMES` (voix.ts), un résumé autonome par besoin tiré du déroulé, sans « D'abord » (réponse de la phrase et /expertises) ; le déroulé en deux temps reste sur la fiche, en liste ordonnée. | réponse 390 : « Une vente préparée avec vous (diagnostic… ». |
| 17 | F2 | Vide et ponctuation détachée sur /contact | **Fait** : phrase mère, champs à la taille de leur contenu, virgules et points collés (`.colle`). | `qa/revision-2/_contact_1440-vide.png`. |
| 18 | F2 | Registre de 28 lignes d'un bloc | **Fait** : dix lignes puis « Voir les 28 opérations » (script ; sans script tout reste visible ; un filtre montre toutes ses lignes). | 390 et 1440 : 10 lignes, 28 après clic. |
| 4 | F3 | Bouton du héros coupé à 390×844 | **Fait** (phrase en texte courant) | bouton 655-711. |
| 5 | F3 | Trou sous le bouton au choix du besoin (1440) | **Fait** : la marge ne compte plus dans la hauteur (`contain: size`). | notes à 760 vide et rempli, bouton 732 dans les deux états ; 1280×800 : 733/734. |
| 6 | F3 | Titres qui commentent le procédé | **Fait** : « Cessions, reprises, levées de fonds : neuf dossiers accompagnés » ; ligne « 4 questions, 4 phrases… » retirée. | grep dist. |
| 7 | F3 | « Nous vous répondons à … » | **Fait** : « Votre demande est arrivée au cabinet Closing, à Namur. » | journal verif. |
| 8 | F3 | 3e portrait seul à 390 | **Fait** : trois portraits par ligne au téléphone (accueil ; /cabinet aussi, deux sous 400 px). `sizes` mobile en vw (WARN image-surdimensionnee résolus). | contrôle. |
| 19 | F3 | « à / Namur » | **Fait** : insécable. | — |
| 20 | F3 | Aplat du champ en focus | **Fait** : plus d'aplat au focus, filet épaissi seul. | — |
| 21 | F3 | Colonne « Levées de fonds » | **Fait** : titre « Opérations accompagnées », ouvertures de capital en liens vers le registre. | — |
| 22 | F3 | Point après le texte libre, délai | **Point fait** (phrase et confirmation). **Délai non écrit** : absent des données du client (règle 2) ; déjà dans `client/a-demander-au-client.md`. | — |
| 23 | F3 | Portraits /cabinet à 390 | **Fait en partie** : vignettes plus compactes (3 par ligne dès 400 px), « Parcours » seul visible (nom pour les lecteurs d'écran). Portrait entier cliquable non fait. | — |

## Contrôle
- Premier passage : 2 FAIL sur /cabinet (débordement 363 px à 360 avec trois colonnes ; élision « de Olivier » dans le texte
  `sr-only` ajouté) → deux colonnes sous 400 px, « Parcours, <nom> ». Second passage : **0 FAIL**.
- WARN justifiés : `phrases-copiees-accueil` (9) = la phrase mère et ses options, voulues identiques sur toutes les pages par
  la correction n° 12 ; `page-pauvre` /expertises/levee-de-fonds/ (298 mots pour 300) : les dossiers se lisent en une phrase
  au lieu de titre + phrase.
- `apercu.png` recopié (sous-titre visible en haut de l'accueil).
