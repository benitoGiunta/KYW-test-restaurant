# Revue awwwards · Goisse-Lamal & Associés · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 5 F3)

Lecture en une ligne de l'idée du site : le cabinet rural comme un plan cadastral, chaque matière est une parcelle bornée par des jalons rouges.

Scores /10 :
- Design : 7,5. En-tête mobile rassemblé, plan sans bloc d'encre à l'entrée (`d-90-transition-c`) ; palette et grotesque tenues sur les 7 pages (`relect/p-desk.png`).
- Usabilité : 8,5. Téléphone et adresse au premier écran à 12 tailles, de 320x640 à 1440x900 ; ancres à 16 px après navigation.
- Créativité : 7. Le bornage est propre au cabinet ; les pages intérieures restent des registres.
- Contenu : 8. Les deux F0 sont levés ; une phrase de conseil sans source subsiste.
- Technique : 9. 0 erreur console, 0 violation axe (7 pages, 390 et 1440), 215 liens et ancres internes sans casse.

## Corrections de REVISION-1 vérifiées

| id | résultat | preuve |
|---|---|---|
| F0-1 planification | confirmé | « Il y a deux raisons essentielles de planifier… » dans `dist/`, conforme à la source |
| F0-2 crédit photo | confirmé | aucun « Photos : » sur les 7 pages |
| F1-1 axe `aria-prohibited-attr` | confirmé | axe complet après défilement : 0 violation |
| F1-2 adresse en en-tête | confirmé | présente au premier écran à toutes les tailles, en-tête de 92 px au-dessus de 900 px |
| F2-1 sept matières | confirmé | « puis le droit rural » |
| F2-2 « Maître Goisse » | confirmé | prénom et nom sur les deux fiches |
| F2-3 devise | confirmé (option « phrase de la page Cabinet ») | voir F3-1 |
| F2-4 permis de lotir | confirmé | absent du `dist/` |
| F2-5 en-tête mobile | confirmé | « Menu » sur la ligne de la marque à 320, 360, 390 ; 136 puis 114 px |
| F2-6 entrée du plan | confirmé | cases en papier |
| F2-7 cibles 44 px | partiel | voir F2-2 ci-dessous |

## Contrôles faits

- Contrôle métier (`QA-revue2.md`) : aucune ligne ALERTE. Les trois extraits « §9 » (expertises, experts) sont des frais de justice, sans titre d'expert.
- Grep § 9 : `expert` (frais), `10 ans` (conservation RGPD), `%` (CSS, URL), `maquette` et `illustrati` (pied KYW seul). Rien à retenir.
- Couples avocat ↔ matière (7 matières, 4 fiches, texte du `dist/` contre `donnees.json`) : 0 écart. Aucun montant sur le site. Mentions complètes contre le § 7.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé et aucune requête à l'envoi ; `mailto:` correctement encodé (« Zoé & fils », « # », « ? »).
- Clavier (accueil, matières, rendez-vous) : aucun arrêt masqué ni sans contour ; menu mobile ouvert, fermé par Échap avec retour du focus. Mouvement réduit : seules les 28 bornes décoratives sont masquées. Le tour des jalons s'arrête vers 9 s après le chargement (environ 4 s de mouvement).
- Liens externes OpenStreetMap et Autorité de protection des données : 200.

## Findings

### F2 mineur

- **F2-1 · deontologie (§ 1, phrase sans source)** · `src/pages/rendez-vous.astro:54` : « Vérifiez votre contrat d'assurance avant de venir. » Ni le site actuel ni `donnees.json` ne le demandent ; la source dit que le cabinet pose la question à l'ouverture du dossier. C'est une démarche ajoutée à la voix du cabinet (F3-1 de la passe 1, non traité). Classé F2 : conseil, pas un fait sur le cabinet. Correction : supprimer la phrase.
- **F2-2 · cible sous 44 px (reste de F2-7)** · `src/pages/rendez-vous.astro:22` : à 390 px, le numéro du bureau de Namur, seul sur sa ligne, mesure 354x34 px. REVISION-1 annonce « aucune autre cible seule sous 44 px ». Correction : ajouter `seul` au lien (et à celui de Bruxelles, ligne 29, pour l'homogénéité).

### F3 finition

- **F3-1** `pages/cabinet.astro:11` : « Être conseillé avant évite le procès après. » reste un effet affirmé sans réserve, à la voix du cabinet, en chapô. Si on la garde, l'introduire comme la devise du cabinet ; le point reste en `a_verifier`.
- **F3-2** Fiches de la page Cabinet : les liens de matières en liste à virgules font 22 px de haut à 390 px (25 px à 1440).
- **F3-3** Honoraires : « comparutions aux audiences et plaidoiries » a perdu « pour remise, jugement par défaut » de la source ; `data/site.ts:112`, l'énumération « Habitats groupés… » ne s'accorde pas avec la suite de la phrase.
- **F3-4** Pied KYW à 12 px (paquet partagé, sous les 17 px du § 8) : à traiter par la session mère.
- **F3-5** JSON-LD : `jobTitle` « Avocat » pour Eléonore Goisse, présentée « Avocate » sur le site.

## À vérifier avec le cabinet

- Enseignement à Gembloux Agro-Bio Tech : écrit au présent, page source non datée.

## Ce qui est bien (à ne pas casser)

1. Le plan de parcelles : sept matières au premier écran, ancres exactes, focus visible.
2. Aucun chiffre commercial, avis, « spécialiste » ni montant ; aide juridique, formulaire et Mentions conformes.
3. Aucun débordement ni titre rogné de 320 à 1440 px et en 844x390 ; version sans JavaScript utilisable.

## Preuves

`.shots-goisse-lamal-awwwards-revue2/` (captures QA) et son sous-dossier `relect/` (`p-mob.png`, `p-desk.png`, `p-premier.png`, `menu@390.png`) ; journaux `.logs/goisse-lamal-awwwards-revue2-*.log`. Le lien « Aller au contenu » visible dans les captures pleine page est un artefact (il est hors écran : bas à -16 px).
