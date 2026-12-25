# Revue portfolio · Proesmans Avocats · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 2 F2, 6 F3)

Lecture en une ligne de l'idée du site : deux « portes » (famille, entreprise) partagent l'écran en deux couleurs, les solutions communes tiennent sur la ligne de partage.

## Scores /10
- Design 7,5 : partage craie et bordeaux tenu sur les 9 pages ; la ligne de partage se casse au survol (`cible/survol-famille.png`).
- Usabilité 8,5 : téléphone et adresse au premier écran de 320x568 à 1440x900 sur l'accueil et Contact ; consigne en jargon disparue.
- Créativité 6 : les deux portes restent lisibles ; la couture n'est plus qu'un pointillé derrière deux cartes.
- Contenu 8 : phrases du cabinet entières, rien de chiffré ni d'inventé ; une étiquette de public non sourcée.
- Technique 9,5 : 9 pages x 9 tailles sans erreur console, requête en échec ni débordement ; axe 0 violation à 390 et 1440 ; 19 liens internes, 0 mort.

## Corrections annoncées par REVISION-1
| id | résultat |
|---|---|
| F1-1 couture | vérifié : étiquettes, consigne, glisser et « Voir » absents, `motion/couture.ts` supprimé, phrases entières dès l'arrivée ; « Autres solutions » sans doublon |
| F2-1 médiation | vérifié : phrase identique à `site-actuel/textes/accueil.txt` |
| F2-2 « l'équipe » | vérifié : « le cabinet œuvre… Il couvre… » |
| F2-3 jargon | vérifié : « Voir aussi : … », « Voir le droit des entreprises » ; 0 « autre porte » |
| F2-4 SRL | vérifié : 0 « 0835.333 » dans `dist/` |
| F2-5 pastilles et bascule | vérifié pour les 4 pages annoncées et l'en-tête ; pastilles encore sur les deux parcours (F3-2) |
| F2-6 cibles 44 px | vérifié en grande partie (navigation, marque, pied) ; reste F3-1 |
| F3-5 vide sous les portes | réglé : cartes au-dessus du pli à 900x700, 1024x700, 1280x720, 1440x900 |

## Contrôles de déontologie et croisés
- Contrôle métier relancé : aucune ALERTE ; `/deontologie` et `/aide-juridique` en 200 ; 0 police tierce ; 404 du site présente.
- Grep § 9 : seuls des pourcentages de CSS et d'URL.
- Avocat et matières : 3 matières et 5 préférentielles identiques à `donnees.json` ; la famille n'est rattachée à personne.
- Tarifs : aucun montant.
- Mentions : dénomination, avocat et barreau, adresse, `tel:`, deux `mailto:`, BCE, Ordre, lien du code, vie privée présents.
- Formulaire : mise en garde au-dessus du bouton ; sans JavaScript, bouton désactivé, rien ne part, `noscript` présent.
- Mention KYW, un logo, `noindex`, un seul `h1`, `lang="fr"` sur les 9 pages. Crédit de la citadelle présent, image non recadrée (CC BY-ND).

## Findings

### F2 mineur
- **F2-1 · « Pour les deux publics » n'est pas dans la source, et la page Particuliers le contredit** (`src/components/Couture.astro:22`, `src/pages/[porte].astro:15`).
  - La section « Solutions » du site du cabinet ne distingue aucun public ; « récupération de créances » ne figure que dans la liste entreprise.
  - L'accueil annonce le recouvrement « Pour les deux publics », mais `/particuliers/` ne liste que la Médiation (`proesmans-avocat-item/planche.png`, « Solutions »).
  - Correction : intituler le bloc « Solutions » (« Autres solutions » reste juste plus bas).
- **F2-2 · La ligne de partage se casse au survol d'une porte** (`src/components/Couture.astro:39-42`, `:56-58`).
  - `cible/survol-famille.png` et `cible/survol-ent.png` : le haut glisse à 64 % ou 36 %, le bas reste à 50 % ; une marche apparaît dans l'aplat bordeaux, comme un défaut d'affichage.
  - Correction : faire suivre `--split` à tout le fond de `.portes` (et au pointillé), ou ne plus faire glisser la ligne.

### F3 finition
- **F3-1** · Liens à 33 à 37 px de haut : adresses électroniques et téléphone des Mentions, téléphone du bandeau de nom, lien de licence (mesure à 320, 390, 900, 1024, 1440). Au-dessus des 24 px de WCAG 2.2 AA, sous les 44 px du § 8.
- **F3-2** · Pastilles « Famille » et « Entreprise » qui redisent le `h1`, centrées au téléphone alors que le texte est aligné à gauche (`cible/entreprises-390.png`).
- **F3-3** · Au téléphone, « · Successions » commence toujours la ligne par le point (`cible/pli-home-320x568.png`) ; F3-2 de la passe 1, hors liste.
- **F3-4** · Page Contact : adresse en italique, seule du site (`cible/contact-390.png`) ; F3-3 de la passe 1.
- **F3-5** · Pied KYW à 12 px (composant commun `packages/kyw-footer`) ; F3-4 de la passe 1.
- **F3-6** · Mentions : « Numéros d'entreprise (BCE) » au pluriel pour un seul numéro.

## Ce qui est bien
1. Aucune invention : ni montant, ni horaire, ni matière prêtée.
2. Premier écran robuste à toutes les tailles mesurées, menu fermé par Échap avec retour du focus.
3. Formulaire sobre et sûr, liste des matières filtrée par public.

## Preuves
`QA-revue2.md` et ses planches ; captures ciblées dans `.shots-proesmans-avocat-portfolio-revue2/cible/` (`planche-1440.png`, `planche-390.png`, `planche-pli.png`) ; journaux `.logs/proesmans-avocat-portfolio-r2-mesure.log` et `-r2b-mesure.log`. Non mesuré : zoom 200 %, LCP sous CPU bridé. Build non relancé (celui de `QA-revue2.md`, aucune source plus récente que `dist/`).
