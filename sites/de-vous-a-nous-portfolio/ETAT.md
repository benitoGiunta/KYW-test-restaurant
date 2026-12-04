# ETAT — de-vous-a-nous · portfolio · construction phase 1/3

## Fait
- Gabarit velours copié (sans photos d'origine), package renommé, `pnpm install` OK, `pnpm build:site` OK (7 pages, dist 2,5 Mo).
- `src/data/site.ts` entièrement remplacé (dossier + donnees.json) ; helper `horairesResume` réécrit (midi, soir, fermé calculés).
- Pages : accueil, menu (Menu Dégustation + suggestions), formules, la maison, groupes, réservation, 404 ; en-tête/pied adaptés.
- 19 photos WebP via sharp, OG, favicon DN. DESIGN.md écrit. Aucun « Potes/Namur/tiret cadratin » dans src ni dist.

## Reste (phases 2 et 3)
- QA navigateur (desktop, mobile 320/360/390, reduced motion), clics réels d'en-tête, bas de page visible (leçon intégrée).
- Vérifier : cercle « DN » de l'en-tête, hero 1440, chapitre « 2005 » (chiffre à 4 chiffres, largeur du `.chiffre` sur mobile), onglets à 3 offres, alt/CLS.
- Animations avancées : aucune ajoutée, celles du gabarit sont intactes.
- RAPPORT.md (placeholders, audit) ; `scripts/q.sh` shoot/audit par l'agent captures.

## Décisions et hypothèses
- Baseline illustrative (marquée) ; citation = extrait Google via Restaurant Guru (« à confirmer ») ; distinctions Michelin/G&M marquées « à confirmer ».
- Horaires : site actuel (fermé lun, mar, sam midi, dim soir) + créneaux Guru, mention « à confirmer » sur /reservation/.
- Réservation par téléphone uniquement (url RestoBookings inconnue) ; e-mail affiché dans le pied (visible sur le site actuel).
- Photo N&B de la main : jamais attribuée à François Duvivier. Textes des 3 espaces de groupes marqués « illustratif ».
- Champs `chefs` et `ouverture` de `site.chiffres` détournés (2005, 40 personnes), noté dans site.ts.
- `gabarits/UTILISATION.md` non mis à jour (dossier protégé) : ajouter « velours : de-vous-a-nous ».
