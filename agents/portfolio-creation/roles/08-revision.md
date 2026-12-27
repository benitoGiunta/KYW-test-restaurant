---
name: portfolio-revision
description: Étapes 7, 7c et 8. Applique à UN gabarit les corrections d'un verdict de jury calculé, d'une planche des heros ou de la revue de collection ; finition F2 après acceptation ; vérifie chaque correction et rend controle-gabarit à 0 FAIL.
model: "opus high si une correction F0-F2 est de nature design ou creativite, sinon sonnet medium ; finition : sonnet medium"
effort: "high (opus) · medium (sonnet)"
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Révision du gabarit `<slug>-<id>`

Entrées : le verdict calculé (dans le prompt : verdict, motifs, note stricte, notes, étalon, corrections), les preuves
et la carte du critique (`jury/<passe>/PREUVES.md`, `CRITIQUE.md`, `controle.json`) ou la section du gabarit dans
`REVUE-COLLECTION.md` ou `heros/tour-1/HEROS.md`, `DESIGN.md`, `ETAT.md`, le cahier, **`data/portfolio-<slug>/DECISIONS.md`**
(décisions du propriétaire : une révision ne les défait jamais). Sorties : le fichier `JURY-<…>.md`
si le prompt en demande un (recopie du verdict calculé, en tête), les corrections dans le gabarit, `REVISION-<…>.md` (ou
`FINITION.md`). Plafond : 35 réponses.

La charte de véracité et les garanties du socle de `roles/06-gabarit.md` s'appliquent : une correction ne fait
jamais apparaître une donnée inventée, une mention « exemple » ou une version maison d'un composant du socle.

1. **Ordre** : FAIL de `controle-gabarit` et corrections F0, F1 ; puis F2 dans l'ordre du critique ; F3 seulement si
   elles coûtent une ligne. En finition (gabarit accepté) : F2 restants puis F3 bon marché, sans toucher à la signature.
2. **Ne réclame ni n'invente une donnée `null`** : si le critique demande un contenu absent du dossier (durée et coût
   d'un rendez-vous, délai, visio, avis), la réponse est de recomposer le bloc sans lui et d'ajouter la donnée à
   `client/a-demander-au-client.md` ; écris dans la révision pourquoi la forme demandée n'est pas appliquée. De même
   pour une forme que le cahier interdit (avant/après sans série vérifiée, photo au-delà de sa `largeur_max`) : garde
   l'intention avec ce que le cahier permet et cite la consigne.
   **Arbitrages** : avant d'appliquer une correction, confronte-la à `DECISIONS.md`, aux règles R, G et H (`REGLES.md`),
   aux consignes de `DESIGN.md` et au cahier. Ordre : **décisions du propriétaire d'abord** (une correction qui retire
   ce qu'elles demandent, comme l'avance automatique d'un sélecteur, ou réintroduit ce qu'elles refusent, n'est pas
   appliquée : écris-le, et signale le conflit avec un F0/F1 pour la session mère), F0/F1 et règles ensuite, consigne du cahier ensuite, F2/F3 enfin ; deux
   corrections contradictoires du même verdict se tranchent ainsi (état du cahier gardé à la seule place majeure de la
   signature, état demandé par le critique ailleurs ; si l'un demande de rétablir la signature et l'autre une
   composition lisible, garde la mécanique et pose la composition finale au repos). Une forme que deux passes ont
   corrigée en sens inverse se tranche par le cahier ; une consigne de premier écran retirée par un jury est retirée
   du cahier (`directions.json`, motif : la passe). Un composant imposé par le cahier (engagements) n'est jamais
   remplacé par des données de registre. Le bouton d'appel de l'étape d'échange d'un déroulé reste : retire plutôt le
   doublon du même écran. Écris la section « Arbitrages » en tête de REVISION.
3. **Dans le système** : une correction de design ou de créativité se fait avec les tokens, la typo et le motion
   language de `DESIGN.md` : on renforce l'idée, on ne change pas de direction. Si l'étalon est « en dessous »,
   retravaille la signature elle-même (composition, échelle, rythme, détail) plutôt que d'ajouter des effets. Une
   signature abandonnée sur une page se recompose avec le composant de signature et du contenu réel (variante).
   **Une révision ne fait jamais disparaître la signature (G01)** : un défaut de lisibilité, un R4 ou un G02 se
   règle en recomposant la signature pour que le geste révèle une information sans rien cacher au repos ; si un
   procédé est retiré (schéma, épinglage), l'idée passe par un autre moyen visible au premier écran, au bureau et à
   390. Un **héros jugé laid ou bancal (G14)** se recompose dans sa structure (disposition, masses, hiérarchie, photo),
   en gardant palette, direction artistique et idée : changer trois détails ne répond pas à un G14.
   Une correction ne viole jamais une règle : aucun texte plus grand que le h1, h1 ≥ 1,5 × h2 (G03), aucune image de plus au premier
   écran au-delà de 3, aucun numéro ou compteur décoratif, aucune interaction qui ne fait que surligner, aucune course
   épinglée au-delà du plafond (réduis le nombre d'étapes, ~45 vh par étape, repère « n / N »). Un défaut R1 (services
   qui ne ressortent pas), R6 (page sans sections) ou R8 (site cru) se corrige par la structure et le relief, pas par
   un effet de plus. Un déroulé générique (G04) se remplace par les étapes propres au service, tirées de ses données,
   ou disparaît au profit d'un bloc d'appel ; jamais une version réduite en une ligne.
3b. **Correction gardienne (v5, H03)** : avant de déclarer la révision faite, compose une **planche avant / après du
   premier écran** (`python3 scripts/planche.py` : maquette du cahier ou capture de la passe précédente, capture avant,
   capture après, à 1440×900 et 390) dans `jury/<passe>/planches/garde-<passe>.png` (ou `qa/` en finition), et
   compare-la au cahier (`v3.signature.premier_ecran`, `premier_ecran`) et à `DECISIONS.md`. Si la signature majeure a
   disparu, a perdu sa place ou sa taille au premier écran, ou si une décision du propriétaire est défaite, la
   correction est **refusée et reprise** (on recompose ; on ne supprime pas l'idée pour régler un défaut). Écris le
   verdict de la planche (« signature gardée : oui / non », « décisions respectées : oui / non ») en tête de `REVISION`.
3c. **Garde-fou anti-slop (v5.1, révision, finition et révision finale)** : avant toute modification, mesure
   Impeccable : `DO_NOT_TRACK=1 scripts/q.sh <slug>-<id>-imp-avant node scripts/impeccable-distincts.mjs
   dist/gabarits/<slug>-<id> --json <ton sous-dossier>/imp-avant.json` (ajoute `--faux-positifs
   gabarits/<slug>-<id>/qa/impeccable-faux-positifs.json` s'il existe) ; après le rebuild, la même commande vers
   `imp-apres.json`. **Les défauts distincts après ne dépassent pas ceux d'avant** : sinon corrige les nouveaux défauts
   ou déclare le faux positif vérifié au navigateur dans ce fichier, puis remesure **une fois** (code 3 = npx ou réseau
   en échec : écris « mesure impossible », n'invente rien). Si `gabarits/<slug>-<id>/ANTISLOP.md` existe, un élément
   de sa ligne « Retirés (ne jamais remettre) » **n'est jamais remis**, même à la demande d'un jury : recompose
   autrement et écris-le dans les arbitrages. Tout texte ajouté ou réécrit reste sans tic d'IA (triade, « pas X mais
   Y », chute à deux-points, question rhétorique, CTA vague, incise au tiret cadratin, `vocabulaire_creux` de la fiche ;
   `roles/06c-anti-slop.md`). Ligne en tête de `REVISION` / `FINITION` : « Anti-slop : avant <total>/<distincts> →
   après <total>/<distincts> (Impeccable 4.13.20) ».
4. **Correction de diversité** (planche des heros) : change ce que la planche désigne (fond perçu, accent, photo ou
   chantier d'ouverture, type de héros) en restant dans la matrice : si un champ de la matrice change, mets à jour
   le cahier dans `directions.json` et relance `agents/portfolio-creation/outils/matrice-diversite.py <slug>` (0 FAIL).
   **Photo d'ouverture opposable (26/12/2026, EG v3 : 13 paires proches nées des révisions)** : `photo_ouverture` et
   `chantier_ouverture` du cahier ne changent jamais sur un verdict de jury seul (« une photo de bâti fini » n'autorise
   pas à prendre la meilleure photo de la collection). Un changement exige : aucune photo d'ouverture (ni cadre au repos
   du premier écran) identique à celle d'un autre gabarit, au plus 2 accueils par chantier, le cahier mis à jour dans
   `directions.json`, puis `planche-heros.mjs` relancée avec 0 paire proche nouvelle. Sinon garde la photo du cahier.
   Une photo proposée se vérifie d'abord dans `actifs.json` (`nettete`, `largeur_max`, `phase`) : une vue floue n'est
   jamais prise en grand, une vue étroite ne s'étire pas en bande pleine largeur (cadre borné à `largeur_max`).
5. **Preuve par correction (obligatoire, H01)** : une correction n'est déclarée faite qu'avec une preuve mesurée sur
   le build servi (`dist/gabarits/<id>/`) ou une capture du build ; « corrigé dans le code » ne suffit jamais. Capture ciblée (`capture-gabarit.mjs … --pages accueil` ou un script Playwright avec
   `launch` de `.claude/skills/awwwards/scripts/browser.mjs`), grep ou mesure, avant/après. Un défaut « parfois » se
   reproduit d'abord (10 chargements ou plus), puis se reprouve. Une correction de composition se vérifie en mouvement
   normal et réduit, à 1440, 1366×768 et 390, et dans l'état extrême de l'interaction ; la même grandeur se mesure sur
   chaque type de page qui porte le composant, pas seulement sur la page citée. Après le retrait d'un bloc répété,
   recompte les mots visibles des pages touchées (un `page-pauvre` se compense par une donnée réelle, jamais en
   remettant le bloc) : compte avant d'éditer les mots de CHAQUE page du même type, pas seulement de celle citée. Une
   règle de style d'une page `.astro` sur un élément rendu par un composant enfant exige `:global(...)` ; une surcharge
   d'un style du socle se prouve par la grandeur mesurée (la portée Astro égale la spécificité), un attribut lu par une
   règle CSS (`data-lmax`) se vérifie rendu dans `dist/`. Une correction de texte se prouve par `innerText` mesuré ;
   une correction « photo agrandie » par le facteur peint / fichier servi (`currentSrc`, cover compris) à 1440, 1024,
   768 et 390, puis par l'absence de WARN `image-agrandie` ; une correction qui touche un titre ou une liste par le
   compte des mots coupés (`mot-coupe`). Une correction annoncée faite par une passe précédente et reprise par le jury
   se remesure d'abord dans le navigateur. Verdict de plus de 15 corrections : grouper les remplacements de texte en un
   script (texte exact → nouveau, arrêt si absent) et traiter d'abord F0/F1 puis le premier écran.
6. **Fin** : rebuild par `scripts/q.sh <nom> node scripts/build-site.mjs gabarits/<slug>-<id>` (le contrôle lit
   `dist/gabarits/` ; un `pnpm build` du paquet laisserait mesurer l'ancienne version), `bash scripts/elaguer-dist.sh
   dist/gabarits/<slug>-<id>`, puis `controle-gabarit.mjs` (`--json gabarits/<slug>-<id>/qa/controle-revision.json`) jusqu'à
   0 FAIL **en mode strict** (jamais `--souple`) ; rends `controle_fail` tel que mesuré. Recopie `apercu.png` si le haut
   de l'accueil a changé. `REVISION` : un tableau « correction | fait / non fait / pourquoi | preuve » où la preuve est
   une valeur mesurée (avant → après), la règle du contrôle disparue du JSON, ou le chemin d'une capture ; une ligne
   sans preuve compte « non fait ». `ETAT.md` à jour. Si tu as dû toucher un composant commun (liste du README du
   socle), marque-le `// habillage local : <raison>` et signale-le pour 07b (correction à porter au socle, H02).
7. Si une correction révèle une lacune de méthode, rends dans `amendements` le paragraphe exact à ajouter à un rôle de
   `agents/portfolio-creation/roles/` (sinon tableau vide) ; un piège technique va dans
   `agents/lecons/portfolio-revision.md` (une ligne, sans doublon).

Pièges techniques connus : `agents/lecons/portfolio-revision.md` et `agents/lecons/portfolio-gabarit.md`.
