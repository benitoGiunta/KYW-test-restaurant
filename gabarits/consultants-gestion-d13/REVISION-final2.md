# Révision final 2 · consultants-gestion-d13 (25/12)

Entrée : verdict calculé `JURY-final2.md` (A_REVISER, note stricte 6,35), `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`.
Mesures : script Playwright maison (port 5504, 7 tailles : 1440×900, 1280×720, 1180×800, 1024×768, 768×1024, 390×844,
360×740 ; journal `.logs/consultants-gestion-d13f2-mes.log` du scratchpad), grep sur `dist/`, `controle-gabarit`.

## F0
- **Accueil, h1 coupé au milieu d'un mot (1024, 1180, 1280)** : FAIT. `.outil__tete` en conteneur, h1 à
  `min(4,25rem, 12,5cqi)` (le plus long mot, « d'entreprise », 12 signes de DM Mono, tient toujours) et
  `overflow-wrap: normal`. Preuve : mots coupés = 0 aux 7 tailles (corps 64 px à 1440, 57 à 1280, 52 à 1180, 44 à 1024).
- **Champ nom carré à 1024, libellé sur 3 lignes** : FAIT. Champs de l'outil réglés sur la largeur du panneau
  (`@container`) : nom | e-mail sur une rangée, bouton dessous dès 440 px de panneau, empilés en dessous ; plus jamais
  trois éléments sur une rangée. Preuve : champ nom 288 px (1440), 258 (1280), 235 (1180), 200 (1024), 282 (768) ;
  libellé sur 1 ligne partout ; nom et e-mail alignés (même y).

## F1
- **« 29 Votre opération » sans objet** : FAIT. Les lignes 26, 27, 28 du registre (dernières opérations, liens vers
  `#op-NN`) montent au pied de la colonne d'encre ; la ligne 29 ouvre le panneau violet en pointillés, avec « La n° 29
  au registre : la vôtre ». Après envoi, la demande s'inscrit sur la ligne 29 (statut remplacé par « Inscrite : <e-mail> »).
- **Moitié gauche du héros vide, formulaire à une autre hauteur** : FAIT. Le registre occupe le vide sous le h1 ; h1 et
  ligne 29 partent du même y (185 à 1440×900, 163 à 1280×720, 169 à 1024×768, mesuré).
- **23 transactions contre 28 opérations** : FAIT. /cabinet ajoute sous le chiffre : « Deux comptes différents : 23,
  celui du classement FUSACQ 2025 sur sa période ; 28, les opérations publiées par le cabinet et reprises au registre de
  ce site. » (libellé et période tirés du dossier, rien d'ajouté).
- **Registre sans date ; filtre 07, 08… non annoncé** : FAIT en partie. Accueil : « Les reprises seules : 5 sur 28
  opérations » (et « Les cessions seules : N sur 28 »). Années NON affichées : le dossier porte 2026 sur les 28
  opérations (année de la collecte) ; la date réelle est déjà demandée dans `client/a-demander-au-client.md`.
- **Formules « a eu le plaisir / est ravi / est fier » (revue de collection, section 2)** : FAIT. Réduites à leur fait
  au chargement des références (`aSonFait`, `src/data/metier.ts` : « Closing a accompagné … »), donc dans les récits et
  les « Cas racontés ». Preuve : grep dist 0 fichier (avant : 6 / 6 / 2 occurrences).

## F2
- **Bouton d'inscription sous le pli à 390×844 et 360×740** : FAIT. Premier écran resserré sous 1024 (marges, champs
  48 px) et, sur téléphone court (hauteur ≤ 760), h1 à 2 rem, question à 1,5 rem, statut de la ligne 29 affiché après
  inscription seulement. Preuve : bas du bouton 778 (390×844), 727 (360×740), 653 (1280×720), 653 (1024×768).
- **Champ nom 68-123 px de 1024 à 1280** : FAIT (voir F0).
- **Signature partielle, état final sombre uniforme** : FAIT. L'aplat d'encre ne remplit plus le panneau violet : seule
  la ligne 29 s'encre de gauche à droite (clip-path, 500 ms, mouvement réduit : immédiat) et porte l'e-mail ; l'état
  final garde la composition bicolore (capture `succes-1440.png` du scratchpad : encre | violet, ligne 29 encrée).
- **Titres de page cassés (« Levée de / fonds », « Études / de cas »)** : FAIT. `.tete__titre` en conteneur, h1 à
  `min(t-xxl, 4,5rem, 11,5cqi)` : un mot ou groupe de 14 signes tient sur une ligne ; les titres plus longs passent à la
  ligne entre deux mots.
- **Portraits Bethume, Pirotte plus courts (/cabinet)** : FAIT. Toute l'équipe à la plus petite `largeur_max`
  (200 px, prop `plafond` de `Portrait.astro`) : même ratio, noms alignés.
- **Troisième associé seul sur sa rangée** : FAIT. `.associes` en 3 colonnes à toutes les largeurs ; `sizes` ajusté
  (pas de nouvelle image surdimensionnée).
- **Bloc Fidusud à moitié vide** : FAIT. Récit déplié en trois colonnes Contexte | Intervention | Suite sur toute la
  largeur (≥ 1024) ; règle aussi le F3 « récit sur un tiers de largeur » pour tous les cas.
- **« Cas racontés » en communiqués** : FAIT par la réduction ci-dessus (chaque cas dit qui, quoi, à qui).
- **Cinq fiches d'expertise sur le même gabarit, 157-195 mots** : NON FAIT. Le dossier ne donne pour ces expertises ni
  opération du registre, ni cas, ni durée, ni livrable, ni interlocuteur (les durées et livrables sont interdits
  d'`exemples.json`) ; rien à ajouter sans inventer. Pistes : rattacher un consultant à chaque expertise et des
  livrables types (à demander au client).
- **Proposition, cinq champs facultatifs dépliés** : NON FAIT (plafond de réponses) ; demande une option de repli dans
  `Formulaire.astro` (socle d13).

## F3
- « À côté » → « Expertises voisines » : FAIT.
- Message d'erreur et liseré : FAIT en partie (liseré blanc de 2 px autour d'un filet d'encre, le message prend la
  largeur du champ e-mail élargi : 432 px à 1440).
- Bouton « S'inscrire » décalé (fiche acquisition, 768-360) : non traité (variante « page », non modifiée).
- Solidfog et Omega « Cession » / « rapprochement » : non traité (libellé de l'expertise du dossier).
- Pavé « Vous êtes plutôt… » ; h1 différent du cahier ; un seul article sur l'accueil : non traités (choix antérieurs
  documentés dans REVISION-2 et REVISION-collection).

## Contrôle
- Build OK. `controle-gabarit` (`qa/controle-revision.json`) : 0 FAIL, 11 WARN (page-pauvre 8,
  phrases-copiees-accueil 2, lexique-interdit 1 faux positif connu) ; l'image surdimensionnée des associés (3 colonnes) corrigée par `sizes`.
- `apercu.png` recopié (haut de l'accueil changé).
