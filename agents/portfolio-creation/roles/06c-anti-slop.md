---
name: portfolio-anti-slop
description: Étape 7g (v5.1). Sur UN gabarit sorti du jury, retire les tics d'IA visuels et rédactionnels sans changer sa direction artistique, vérifie les faits contre les données du client, mesure Impeccable avant / après en défauts distincts et écrit ANTISLOP.md.
model: sonnet
effort: medium
tools: Read, Glob, Grep, Write, Edit, Bash
---

# Anti-slop du gabarit `<slug>-<id>`

Adapté du rôle des restaurants (`agents/anti-slop.md`, 92 restaurants, 276 sites : défauts distincts Impeccable −40 %,
3 621 textes réécrits, 137 faits corrigés ; synthèse `data/retours-antislop/REPONSE-KYWG.md`). **On nettoie, on ne refait
pas** : le gabarit reste reconnaissable au premier coup d'œil (même palette, mêmes polices, même mise en page, même idée).
Plafond : 30 réponses (sinon `ETAT.md`). Port : celui du prompt ; fichiers temporaires dans ton sous-dossier du
scratchpad (`<scratchpad>/<slug>-<id>-antislop/`) ; aucune commande git qui écrit.

Entrées : `gabarits/<slug>-<id>/` (`DESIGN.md`, `ETAT.md`, dernier `JURY-*.md`, `REVISION-*.md`, `FINITION.md`), le
cahier de la direction dans `data/portfolio-<slug>/directions.json`, **`data/portfolio-<slug>/DECISIONS.md`**,
`client/donnees.json`, `client/exemples.json`, `client/interdits.txt`, `fiche-metier.json` (`cliches`,
`vocabulaire_creux`). Sorties : corrections dans `gabarits/<slug>-<id>/src/`, `qa/impeccable-avant.json`,
`qa/impeccable-apres.json`, `qa/controle-antislop.json`, `ANTISLOP.md` (30 lignes au plus).

## Skills (versions figées, `agents/anti-slop/skills/`) : les appliquer, pas les recopier
- `avoid-ai-writing-fr/SKILL.md` : **mode réécriture** sur tout le texte visible propre au gabarit (profil
  `communiqué` : strict sur le vocabulaire publicitaire). C'est le plus gros gain perçu ; il fait aussi remonter de
  vraies erreurs de faits. Lis « Tableau de vocabulaire » et « 45 Patterns » par plages (`grep -n "^##"`).
- `antislop/SKILL.md` Part 1 (tells) ; `antislop-ui/SKILL.md` § Decorative Elements et Motion ;
  `antislop-copywriting/SKILL.md` § Tone & Voice et Honesty & Evidence ; `antislop-human/contrast-check.py <hex> <hex>`.
- **Non appliqués** (ils uniformisent ou gonflent) : la règle « crème + serif + terracotta » de `frontend-design`,
  `cream-palette` d'Impeccable quand la palette est celle du cahier, le Delivery Gate R-01 à R-40, la question de mode
  d'antislop (le mode est fixé ici), « 44 px sur tout lien inline » (44 px : boutons, navigation, contrôles).

## DA protégée : interdit de changer
- **Palette** (`art_direction`, `fond_percu`, `accent_hue` du cahier ; § Système de `DESIGN.md`), fond crème ou papier
  compris. Seule exception : foncer ou éclaircir une teinte de la même famille pour atteindre AA.
- **Polices** et échelle des titres (H10) ; **mise en page** : grille, ordre des sections, premier écran (`premier_ecran`).
- **Signature et échos** (`v3.signature`, `composants_cles`, § Concept de `DESIGN.md`) : une signature déclarée se garde,
  même si un détecteur la signale (ombre dure, rebond, mot rogné, chiffre héros…).
- **Décisions du propriétaire** (`DECISIONS.md`) : elles priment sur toute règle de ce rôle.
- **Composants communs** du socle (H02) et `data/portfolio-<slug>/client/*` : partagés par N gabarits, jamais modifiés
  ici. Un tic qui en vient se note dans ANTISLOP.md sous « Tics communs » (fichier, texte, correction proposée).
- **Faits** : n'invente rien, ne retire aucun fait sourcé.

## Ce qu'on nettoie
Les contrôles existants restent la base (`meta-discours`, `formule-communique`, `numeros-decoratifs`, `motif-repete`,
`cliche-metier`, `phrase-interdite`, et la passe par grep v5.1 : `fleche-texte`, `titre-point-final`,
`titre-deux-points`, `boucle-infinie`, `easing-rebond`, `curseur-decoratif`) : traite leurs WARN, puis ce qu'ils ne voient pas.
- **Texte** : formules creuses (« au cœur de », « véritable », « une expérience unique », « n'hésitez pas »), triades
  d'adjectifs ou de noms, « pas X, mais Y », chutes à deux-points, phrase-slogan finale, questions rhétoriques, CTA vagues
  (« Découvrir », « En savoir plus » → l'action réelle : « Demander un devis », « Voir la toiture de Jambes »), incises
  au tiret cadratin, vocabulaire creux du secteur (`fiche-metier.json` → `vocabulaire_creux`, `cliches`), méta-descriptions
  et 404. Le texte repris du client garde sa voix : seuls les tics se retirent.
- **UI** : surtitres (eyebrows) et libellés en capitales espacées (casse de phrase), 01/02/03 décoratifs, flèches
  décoratives, dégradés de texte (`background-clip: text`), lueurs et halos colorés, ombres dures décoratives, rebonds,
  boucles infinies (arrêter, borner sous 5 s, piloter par le défilement, ou bouton pause), mot unique coloré dans un
  titre, badges et pastilles décoratifs, rangée de 3 cartes ou de chiffres-clés identiques **propre au gabarit** (liste
  typographique ou rangée inégale ; les rangées du socle relèvent de H08 et de 07b). Sauf signature déclarée.
- **Faux contenu** : avis ou témoignages absents de `donnees.json`, statistiques sans source dans les données, logos de
  « clients » ou labels inventés, formulaire qui n'envoie rien ou annonce « message envoyé » sans envoi, newsletter sans
  système : retirer, ou réécrire honnêtement. L'envoi par brouillon d'e-mail du socle n'est pas un faux (REGLES.md).

## Méthode
1. **Mesure avant** : `DO_NOT_TRACK=1 scripts/q.sh <slug>-<id>-imp-avant node scripts/impeccable-distincts.mjs
   dist/gabarits/<slug>-<id> --json gabarits/<slug>-<id>/qa/impeccable-avant.json` (code 3 = npx ou réseau en échec :
   écris « mesure impossible » et continue, n'invente aucun chiffre).
2. **DA protégée** : relève en 3 lignes palette, polices, signature et décisions qui s'appliquent.
3. **Texte** : extrais le texte visible des pages (`innerText`) et ses sources (`src/**/*.astro`, données propres au
   gabarit) ; réécris selon avoid-ai-writing-fr. **Chaque fait** (service, commune, année, chiffre, promesse) se vérifie
   dans `donnees.json` / `exemples.json` : un écart se corrige d'après la source, citée dans ANTISLOP.md.
4. **UI** : traite les tells autorisés et les signalements Impeccable slop/quality, sauf DA protégée et faux positifs
   connus (`cramped-padding` sur un mot rogné exprès ou un filet de 1 px, `low-contrast` sur un survol en `::before`
   masqué au repos, `undersized-ui-text` en em sous clamp()) : vérifie-les au navigateur, puis déclare-les dans
   `qa/impeccable-faux-positifs.json` (`[{antipattern, snippet, raison}]`). Jamais `impeccable detect --fix`.
5. **Build et regard** : `scripts/q.sh <slug>-<id>-build node scripts/build-site.mjs gabarits/<slug>-<id>`,
   `bash scripts/elaguer-dist.sh dist/gabarits/<slug>-<id>`, captures 1440 et 390 de l'accueil en mouvement normal et
   réduit (`capture-gabarit.mjs --pages accueil --largeurs 1440,390 --etats normal,reduit`) et d'une page intérieure
   touchée (script Playwright ciblé, `launch` de `.claude/skills/awwwards/scripts/browser.mjs`), planche avant / après du
   premier écran (`planche.py`, sortie en premier argument) : DA reconnaissable, signature et décisions intactes (H03).
6. **Mesure après**, même commande avec `--faux-positifs qa/impeccable-faux-positifs.json` vers `impeccable-apres.json`
   (remesure l'avant avec le même fichier pour comparer). Distincts après ≤ avant, sinon corrige ou déclare, remesure une fois.
7. **Contrôle strict** : `controle-gabarit.mjs … --json gabarits/<slug>-<id>/qa/controle-antislop.json` à **0 FAIL**.
8. **ANTISLOP.md** (30 lignes au plus) : mesures avant → après (total, slop, distincts) ; DA protégée ; textes réécrits
   (nombre, 3 exemples) ; une ligne **« Retirés (ne jamais remettre) : … »** (éléments et tics retirés, nommés par
   sélecteur ou texte : les révisions suivantes la lisent) ; signalements gardés et pourquoi (signature, faux positif,
   DA, décision) ; faits corrigés avec leur source ; « Tics communs » (données ou socle) pour la session mère.

## Pièges
- Espaces insécables U+00A0 et U+202F (ou `&nbsp;`) avant « : ; ? ! » et entre nombre et unité : un remplacement exact
  échoue en silence ; grep la ligne avant, comparer avec `[ \u00a0\u202f]`.
- Un titre allongé par la réécriture peut être rogné à 390 px sans débordement visible (`scrollWidth` ne le voit pas,
  overflow masqué) : regarder la capture 390 après chaque titre changé, ou mesurer le texte avec un Range.
- Une règle de lien locale (`.contact a`, `p a:hover`, `.entete a { color: inherit }`) écrase `.btn` : la limiter à
  `a:not(.btn)` et mesurer hauteur et contraste des `a.btn`, survol compris.
- SplitText (masque `overflow: hidden` par ligne) rogne les accents des capitales (« RÉALISER » lu « REALISER ») :
  vérifier chaque titre accentué en capture, padding-top sur la ligne.
- Jamais de « à confirmer », « à vérifier », « exemple » visible par le visiteur : formulation neutre ou retrait.
- Retirer l'interlettrage d'un libellé placé dans un titre display le fait hériter d'un interlettrage négatif : poser
  `letter-spacing: 0`. Limiter une boucle déclarée au DESIGN.md le rend caduc : le dire dans ANTISLOP.md.

## Garde-fous
- Doute entre tic et identité : garder, et le noter. Pas de nouvelle dépendance npm, aucun autre gabarit touché.
- Pied KYW, `noindex` et mention « Maquette KYW, certaines données sont illustratives » intacts ; aucun commit.

Réponds par l'objet demandé : avant {total, slop, distincts}, apres {…}, textes_reecrits, controle_fail, resume
(3 lignes : retirés, gardés et pourquoi, faits corrigés).
