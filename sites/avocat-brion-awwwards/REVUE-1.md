# Revue awwwards · Yvon Brion · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (formée sur les captures) : chez cet avocat, rien ne se fait sans votre accord, et des cases paraphées le montrent.

Scores /10 :
- Design : 7. Grande grotesque, fond gris clair, un seul bleu, aucun cliché du métier (planche accueil).
- Usabilité : 5. Téléphone et rendez-vous visibles dès le premier écran, mais les liens de matières de l'accueil mènent au mauvais endroit et sont inaccessibles au clavier avant défilement.
- Créativité : 7. Le fil de cases du hero porte une vraie idée ; les autres cases la diluent.
- Contenu : 6. Faits conformes et sobres, mais un crédit photo faux et une « Médiation familiale » présentée comme prestation.
- Technique : 6. 0 erreur console, 0 lien mort, 0 débordement (6 pages × 320, 390, 768, 1024, 1440), LCP mobile 2,2 s ; ancres et ordre clavier cassés.

Comptes : F0 = 2, F1 = 3, F2 = 6, F3 = 4.

Contrôles faits : build (QA), grep déontologie § 9 (2 occurrences, `3%` et `63%` de l'URL Google Maps, faux positifs), texte des 6 pages du dist confronté à `donnees.json` et `dossier.md`, axe-core complet 6 pages × 2 largeurs, menu mobile (ouverture, piège de focus, Échap, lien : conformes), mouvement réduit et sans JS (aucun texte caché), noindex, mention et logo KYW présents, mise en garde du formulaire présente.

## Findings

### F0

**F0-1 · deontologie / T-invente · crédit photo inventé** (`src/data/site.ts:61`, affiché par `src/pages/index.astro:29` et `src/pages/mentions.astro:17`)
- Preuve : « photo : cabinet Yvon Brion » sous le panorama et dans Mentions. `photos/index.json` dit « auteur et licence inconnus ». Les Mentions écrivent à la fois « (photo : cabinet Yvon Brion) » et « auteur non précisé ».
- Correction : `credit` = « Source : site du cabinet, auteur non précisé. » (ou aucun crédit sous la photo), sans jamais attribuer la photo au cabinet.

**F0-2 · deontologie / T-invente · « Médiation familiale » et « Conflits entre parents » ajoutés comme prestations** (`src/data/site.ts:36`, `/matieres/#famille`)
- Preuve : deux lignes à case sous « Droit de la famille ». `donnees.json` : `situations: []` pour la famille et `agrements: []`. La source dit seulement que la médiation est recommandée entre parents. La ligne laisse croire que Me Brion propose la médiation familiale (qualité protégée, déontologie § 3).
- Correction : `situations: []` pour la famille ; le paragraphe sourcé reste tel quel. Ne pas rendre la liste quand elle est vide.

### F1

**F1-1 · bug · les liens de matières de l'accueil n'arrivent jamais à la matière** (`src/engine/index.ts:100`, `resetScroll()` sans tenir compte du hash)
- Preuve : clic sur « Droit pénal » ou « Droit de la jeunesse » à 1440 et 390 : URL `matieres/#penal`, `scrollY` = 0, cible à 1337 à 2067 px sous le haut ; la capture montre « Les matières » puis « Droit de la famille ». Les 10 liens sont touchés. L'accès direct à `matieres/#roulage` fonctionne.
- Correction : après la transition, si `location.hash` désigne un élément, y défiler (immédiat) au lieu de remonter en haut ; vérifier les 10 liens et le retour arrière. Les 7 « autres matières » n'ont qu'un nom : le visiteur doit au moins voir la ligne visée et le téléphone.

**F1-2 · accessibilité · les 10 liens de matières sont sautés au clavier** (`src/pages/index.astro:38` et `:41`, `.motion [data-reveal] { visibility: hidden }` dans `src/styles/engine.css:67`)
- Preuve : au chargement, `.index` et `.registre` sont en `visibility: hidden` ; la tabulation passe de « Appeler le 081/73.68.78 » (hero) à « Préparer votre prise de contact ». Ces liens sont aussi absents pour un lecteur d'écran avant défilement.
- Correction : pas de `data-reveal` sur les conteneurs de liens, ou une révélation par opacité/translation qui les laisse focusables et se termine au `focusin`.

**F1-3 · usabilité / tact · cases pré-cochées sur la situation du visiteur** (`src/pages/matieres.astro:21`)
- Preuve : « Vous avez reçu une citation à comparaître au tribunal », « Divorce à l'amiable » et « Divorce par voie contentieuse » ont l'air d'un formulaire déjà rempli à la place du visiteur, les deux voies de divorce cochées ensemble (planche matières, `m-02` à `m-04`). La case cochée, qui signifie « votre accord » dans le hero, perd son sens et aucune n'est cliquable.
- Correction : liste simple à filet, sans case, pour les situations ; réserver le paraphe au fil « décider, valider, suivre ».

### F2

**F2-1 · usabilité · cases vides qui ressemblent à des champs** (accueil `.index`, pied de toutes les pages)
- Preuve : trois cases vides à droite des domaines de prédilection, jamais cochées au tactile (`m-03`) ; la case du pied montre un trait bleu clignotant qui se lit comme un champ de saisie ou un défaut (captures mentions et rendez-vous 1440).
- Correction : remplacer les cases de l'index par un signe de lien (flèche ou soulignement) ; retirer la plume clignotante, ou cocher la case une fois à l'entrée.

**F2-2 · contenu · la 404 ne parle pas clairement** (`src/pages/404.astro:10-11`)
- Preuve : « Page non validée. La case reste vide : cette adresse ne figure pas au dossier. » Un visiteur inquiet peut croire que son dossier est refusé. Le `<title>` dit « Page introuvable ».
- Correction : h1 « Page introuvable », puis « Cette adresse ne correspond à aucune page du site. »

**F2-3 · contenu / exactitude · deux formulations qui débordent la source** (`src/data/site.ts:58`, `src/pages/cabinet.astro:10`)
- Preuve : « La correspondance entre lui et vous est confidentielle. » alors que `deontologie.txt` ajoute « sauf de rares exceptions, elle ne peut être produite en justice ». « à la tête d'un cabinet à taille humaine » suggère une équipe ; la source dit « tout en gardant un cabinet à taille humaine » et la forme est une personne physique.
- Correction : ajouter « sauf de rares exceptions » ; écrire « Avocat au barreau de Namur. Un cabinet à taille humaine, proche de ses clients et de leurs besoins. »

**F2-4 · accessibilité · texte utile en 14 et 15 px** (`src/styles/site.css:15`, `--t-s`, `--t-xs`)
- Preuve : à 390 px, mise en garde de confidentialité, note du formulaire, adresse, GSM et lien Mentions du pied à 15 px ; légende photo à 14 px. La déontologie § 8 demande 17 px.
- Correction : mise en garde, adresse et liens du pied à `--t-body`.

**F2-5 · accessibilité · cibles sous 44 px** (`.lien`, `site.css:25`)
- Preuve : liens du pied 40 px, liens dans les pages 43 px (« Prendre rendez-vous à ce sujet », GSM, e-mails, itinéraire), à 390 et 1440.
- Correction : `min-height: 44px` (ou `padding-block: 0.65rem`) sur `.lien`.

**F2-6 · robustesse · aucune navigation sur mobile sans JS**
- Preuve : JS désactivé à 390 px, la nav est en `display: none`, le bouton « Menu » ne fait rien et le pied ne lie ni Matières, ni Le cabinet, ni Rendez-vous.
- Correction : masquer `.nav` seulement sous `.motion` ou une classe JS, ou ajouter ces trois liens au pied.

### F3

- **F3-1** : axe `landmark-no-duplicate-contentinfo` sur les 6 pages (`footer.pied` et pied KYW). Passer `footer.pied` en `div`, sans laisser son contenu hors repère.
- **F3-2** : à 320 px le bouton « Menu » passe sous le nom (en-tête sur deux lignes, `home-320`).
- **F3-3** : Mentions, « Code de déontologie ... consultable sur avocats.be » pointe la racine ; lier la page du code si son adresse est vérifiée.
- **F3-4** : « Les règles professionnelles [...] s'articulent [...] autour de trois principes » reformule « Les rapports des avocats avec les tiers s'articulent autour de trois principes » ; reprendre la phrase source.

## À signaler à Benito (pas un défaut du site)
- Adresse : le site affiche celle de la BCE (Chaussée de Charleroi 63/002), le site actuel du cabinet en donne une autre. À confirmer avant tout envoi au cabinet.
- Photo de Namur : auteur et licence inconnus, à vérifier avant une mise en ligne réelle.

## Ce qui est bien (à ne pas casser)
1. Le hero : « Les décisions se prennent avec vous. » face aux trois engagements sourcés, deux actions claires, téléphone visible dès le premier écran mobile.
2. Aucun chiffre, avis, « spécialiste » ni tarif ; la protection juridique est reprise fidèlement ; formulaire `mailto` avec mise en garde au-dessus du bouton et explication honnête.
3. Typographie lisible, contraste conforme (axe : 0 violation de contraste), menu mobile solide, contenu entier en mouvement réduit.
