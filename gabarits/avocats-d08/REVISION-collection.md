# Révision finale (revue de collection) : avocats-d08 « Encre lente »

Date : 23/12/2026. Rôle : `agents/portfolio-creation/roles/08-revision.md`. Entrée : section « avocats-d08 » de
`data/portfolio-avocats/REVUE-COLLECTION.md` § 7 et défauts communs du § 9 qui concernent d08 (1, 2, 3).
Serveur local : `dist/` sur le port 4538 (arrêté). Captures et scripts : scratchpad `d08/` (`shot.mjs`, `over.mjs`).
Build final : `scripts/q.sh d08-build node scripts/build-site.mjs gabarits/avocats-d08` → 16 pages, OK.

## Corrections de la revue de collection

| # | Niveau · nature | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F2 · design | Mobile : 45 % du haut vide, question à mi-hauteur. Ligne d'encre remontée vers 30 % en 390 px | **fait** | `Seuil.astro` passe `--l` (sans unité) ; `base.css` : `--ligne: calc(var(--l) * 1svh)`, sous 900 px `calc(var(--l) * 0.6svh)` (sauf 404). Le cran du mouvement est réduit d'autant (`setup.ts`, `k = 0.6`). Mesure 390 × 844 : question y = 401 → **232** (27 %) ; question, repère, réponse entière, « Au cabinet… » et « En parler au cabinet » tiennent dans le premier écran (bas du lien y = 690 < 844). 360 × 740 : question y = 203, lien en bas à 684. Mouvement normal = mouvement réduit (mêmes mesures, captures `ap-m-0` / `ap-mr-0`). Hauteur de page à 390 : 9 607 → 9 453 px (baisse). |
| 1b | (même ligne) | Bureau : question à ~7vw | **déjà fait** | `font-size` mesuré 99 px à 1440 (6,9vw), 118,8 px à 1920 ; rien à changer. |
| 2 | F2 · design | Écrans à moitié vides entre deux chapitres : la réponse amorcée quand la question arrive | **fait** | `setup.ts` : sur les chapitres épinglés, un second ScrollTrigger sans pin (`top 85%` → `top 15%`, scrub 0,4) écrit déjà 45 % de la réponse pendant l'entrée ; le pin écrit le reste ; « Au cabinet, pour ce sujet » et le lien paraissent avec la question. Captures 1440 au moment où le chapitre atteint le haut : avant, « Quelle est la force probante… » et « Comment recouvrer une créance ? » seuls sur le noir (`av-d-2700`, `av-d-4500`) ; après, 2,5 lignes écrites + colonne de droite (radar), 1 ligne + avocat et lien (créance, réponse courte) (`w-d-2700`, `w-d-4500`). Ouverture et mouvement réduit inchangés (`w-dr-0` = `ap-d-0`). |
| 3 | F2 · design | Bandeau sans marque : wordmark HEGER à gauche, « Prendre rendez-vous » en vrai bouton | **fait** | `Header.astro` : `bandeau__marque` (HEGER en Spectral 500 espacé + « Association d'avocats » en brou de noix, masqué < 1200 px) à gauche, puis numéro ; nav à droite terminée par `bandeau__rdv` (aplat seiche, texte papier, survol = encre brou qui monte du bas, pression 0,98, page courante remplie). Horaires du bandeau affichés ≥ 1680 px (au lieu de 1400) pour que tout tienne. Mesures : 1440, bouton x 1224 → 1407 ; 1024, 815 → 998 ; 1920, 1697 → 1880 ; mobile : HEGER + numéro + Menu, bouton dans le menu. Captures `ap-bandeaux.png`, `w-planche.jpg`. |
| 4 | F2 · contenu | Retirer « plus de 30 ans » et « plus de 90 années » | **déjà fait** (commit 0074f5486) | `grep -P "30(\s|&nbsp;|\xa0)ans|90(\s|&nbsp;|\xa0)ann"` sur `dist/gabarits/avocats-d08/` : 0 fichier. |

## Défauts communs (§ 9) qui concernent d08

| # | Défaut | Statut | Preuve |
|---|---|---|---|
| 1 | Chiffres d'ancienneté du socle | déjà fait | voir n° 4. |
| 2 | « Finacier » | déjà fait (commit 0074f5486) | `grep Finacier` sur le dist d08 : 0. |
| 3 | Premier rendez-vous (JURY-1 n° 5) : « à préciser par le cabinet », jamais une valeur nue | **fait** | `rendez-vous.astro`, bloc « Le premier rendez-vous » en tête de « Avant de venir » : Lieu = au cabinet + adresse (`modes` = `["cabinet"]`) ; Durée, Coût, En visioconférence = « à préciser par le cabinet » (valeurs `null` dans les données ; s'affichent si le cabinet les publie). Vérifié dans le HTML de `dist/…/rendez-vous/` et sur capture 390 (`v-rdv-1100`). |

## Hors liste, coût d'une ligne

- **Débordement pré-existant de 29 px à 390 sur `rendez-vous/`** (présent dans le dist commité, vérifié sur une copie
  de HEAD) : le `<select>` des matières imposait sa largeur. `.form { grid-template-columns: minmax(0, 1fr) }` et
  `min-width: 0; width: 100%` sur les champs. `scrollWidth - innerWidth` = 0 à 360 et 390 sur accueil, avocats,
  honoraires, contact, mentions, rendez-vous, matières pénal et famille.
- **JURY-1 n° 9 (F3)** : « Au cabinet, pour ce sujet : droit pénal » → « l'équipe en droit pénal » (`Mention.astro`).

## Non fait

- JURY-1 n° 3 (survols), 6 (lien d'évitement), 7, 8, 10 : non demandés par la revue de collection.
- `apercu.png` non régénéré : la clôture régénère les aperçus (§ 6 de la revue) ; le bandeau neuf y sera visible.

Contrôles conservés : `noindex`, mention « illustratives » et `kyw-signature` présents sur l'accueil (grep).
