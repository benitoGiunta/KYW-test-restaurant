# Revue awwwards · Heger Association · passe 2

Verdict : **A_CORRIGER** (0 F0, 2 F1, 1 F2, 4 F3)

Lecture en une ligne de l'idée du site : le constat amiable (colonne A « Vous demandez », colonne B « On vous met en cause »), 22 situations du cabinet à cocher, reprises dans la demande de rendez-vous.

## Scores /10

- **Design : 7.** Système net (encre, bleu, jaune, filets), sans cliché du métier ; portraits toujours inégaux sur Cabinet (`p-1440-cabinet`).
- **Usabilité : 7.** Cocher donne un relevé collant à 360, 390, 1440, 320 × 568 et 844 × 390, 0 focus masqué sur 30 tabulations ; mais les cases se perdent au retour alors que le formulaire les garde.
- **Créativité : 7.** La signature mène maintenant au rendez-vous.
- **Contenu : 8.** 22 situations sur 22 retrouvées mot pour mot dans `site-actuel/textes/` ; une phrase fausse aux Mentions.
- **Technique : 8.** Axe 0 violation, 0 erreur console, 0 débordement, 0 cible < 24 px (7 pages × 1440, 390, 320) ; 30 liens, 0 mort ; CLS 0, LCP mobile 792 ms (QA) ; un état de session incohérent.

## Vérification des corrections de REVISION-1

| id | vérifié | preuve |
|---|---|---|
| F0-1 | oui | 0 occurrence des deux accroches dans `dist/` |
| F0-2 | oui | 0 occurrence de la consigne d'urgence dans `dist/` |
| F1-1 | oui | « héritage » (14) et « factures » (12) présentes et verbatim |
| F1-2 | oui, avec deux régressions | relevé `sticky` et à l'écran ; objet pré-rempli ; voir F1-1 et F1-2 ci-dessous |
| F1-3 | oui | 0 case sur `matieres/` |
| F1-4 | oui | détention préventive en une case ; « Voir les 22 cases » |
| F2-1 | oui | RC professionnelle en colonne A |
| F2-2 | oui | taux au niveau d'un intertitre (`p-1440-honoraires`) |
| F2-3 | oui, chronométré | deux passages (environ 2 s à 8,5 s) puis repos ; rien en mouvement réduit |
| F2-4 | oui sur le site, non sur `og.png` | flèches sur l'accueil ; voir F2-1 |
| F2-5 | oui | fond papier et croix, sans soulignement (`c-390`, `c-1440`) |
| F3-2 | oui | « Appeler le cabinet au 081 23 08 13 » |

Couples matière / avocat de `site.ts` confrontés à `donnees.json` : pas de rattachement non prouvé. Grep déontologie § 9 : seules occurrences légitimes (expertises judiciaires, barème publié). Mention, logo KYW, `noindex`, `lang="fr"`, un `h1`, mise en garde du formulaire : présents. Menu mobile : ouvre, Échap ferme.

## Findings

### F1 (majeur)

**F1-1 · les cases cochées disparaissent, le formulaire les garde.** (introduit par la correction F1-2)
- Fichier : `src/motion/constat.ts:109-122` (stockage au `change`) et `:126-132` (lecture sur le rendez-vous) ; `maj(false)` au chargement ne lit ni ne vide `sessionStorage`.
- Preuve (Playwright, 1440) : cocher les cases 1 et 22, « Prendre rendez-vous » (objet « Circulation routière, Pénal »), retour : 0 case cochée, « Aucune case cochée », mais objet toujours « Ma demande concerne : Circulation routière, Pénal. ». Même résultat après rechargement de l'accueil.
- Effet : la personne ne peut plus retirer « Pénal » depuis le constat (sauf recocher puis décocher) ; l'écran et le message se contredisent.
- Correction : stocker les numéros des cases et les recocher à l'initialisation (croix et relevé compris). À défaut, `removeItem(CLE)` quand aucune case n'est cochée au chargement de l'accueil.

**F1-2 · phrase fausse dans les Mentions.** (introduit par la correction F1-2)
- Fichier : `src/pages/mentions.astro:18`, « n'enregistre ni les cases cochées ni le formulaire ».
- Preuve : `sessionStorage['constat-matieres']` contient « Circulation routière, Pénal » et survit au rechargement (0 cookie, ce point-là est exact).
- Correction : par exemple « Cette maquette ne dépose aucun cookie. Les matières cochées restent dans le stockage de session de cet onglet pour préremplir le formulaire ; elles ne sont pas envoyées par le site. Le formulaire n'est pas enregistré. »

### F2 (mineur)

**F2-1 · `og.png` périmé.**
- Fichier : `public/og.png` (copié dans `dist/`).
- Preuve : l'image affiche « Voir les 23 cases du constat » (le site en annonce 22) et les carrés vides de l'index retirés par F2-4.
- Correction : recapturer l'image et reconstruire.

### F3 (finition)

- **F3-1 · Cabinet** (reste de la passe 1) : portrait de van Helleputte bien plus petit que les deux autres ; blocs « PC » et « IP » d'environ un tiers d'écran en mobile (`p-390-cabinet`).
- **F3-2 · relevé collant haut en mobile** : 181 px à 390 et 320, soit 32 % de l'écran à 320 × 568 ; 175 px, soit 45 %, à 844 × 390 (`c-320`, `c-390`). Les deux boutons s'empilent en mobile : les mettre côte à côte.
- **F3-3 · Honoraires** (reste de la passe 1) : le barème commence plus haut que son titre, grands vides entre sections (`p-1440-honoraires`).
- **F3-4 · `honoraires.astro:51`** : « Les personnes morales peuvent la déduire » est trop large en droit belge (seuls les assujettis déduisent) ; préciser « les personnes morales assujetties à la TVA ».

## Ce qui est bien (à ne pas casser)

1. La fidélité des 22 situations et du barème avec ses conditions.
2. Le relevé collant : il n'occulte jamais le focus et le numéro reste à un geste.
3. L'accessibilité et la sobriété technique : axe vierge à trois largeurs, mouvement réduit respecté, aucun envoi réel.

## Notes

- Le lien d'évitement visible au milieu des captures pleine page est un artefact de capture (position fixe hors écran).
- Captures et scripts : `/tmp/claude-0/s/637628118786/scratchpad/heger-r2/` ; journaux `.logs/heger-r2-check.log`, `heger-r2-inter.log`, `heger-r2-menu.log`.
