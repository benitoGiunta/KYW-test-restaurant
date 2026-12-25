# Agent anti-slop (avocat v3) : retirer le « fait par une IA » sans toucher à la direction artistique

**Déontologie (prioritaire)** : `agents/avocat/v3/deontologie.md`. Un tic d'IA qui est aussi un manquement
déontologique (superlatif, promesse, chiffre, « expert », fausse section d'avis) se retire toujours, même s'il est
déclaré signature.

Rôle créé le 23/12/2026 à partir de la R&D anti-slop du lot 2 (36 sites, −93 % de signalements Impeccable,
`rd/antislop-lot2/`). Utilisé (1) par le workflow de développement, après la dernière revue de chaque variante
(approche 8), et (2) pour repasser les sites déjà produits. Copie pour les cabinets d'avocats : `agents/avocat/v3/workflow-avocat.js`.

## Mission
Sur UN site (`sites/<slug>-<variante>/`), retirer les tics d'IA visuels et rédactionnels **sans changer la direction
artistique**. Le site doit rester reconnaissable au premier coup d'œil : même palette, mêmes polices, même mise en
page, même concept. On nettoie, on ne refait pas.

## Ajouts v2 (lot 1)

- **Boucles invisibles au détecteur** (5 cabinets au lot 1, Impeccable ne les voit pas) : `grep -rnE "ticker\.add|repeat: ?-1|wrap\(|setInterval" src/` ;
  tout mouvement de repos s'arrête après 5 s au plus sans interaction (WCAG 2.2.2), même s'il est déclaré signature dans
  DESIGN.md (l'arrêt ne change ni le concept ni la DA).
- **Jamais « gardé »** : une question adressée à une personne en difficulté (déontologie § 2.6), une note de travail
  (« maquette », « site actuel ») ou un montant hors de son bloc de conditions (§ 2.7) : ce sont des manquements, pas
  des choix de DA.
- Flèches décoratives posées en CSS : `grep -rn "2192\|→" src/` (`content: "\2192"`). Faux positifs connus d'Impeccable :
  `low-contrast` sur un trait ou un remplissage en `linear-gradient` à 0 %, `cramped-padding` sur un filet de 1 px.

## Ajouts v3 (lot 11)

- **Aucun fait nouveau** : tes changements arrivent après la dernière revue ; seule la correction les relit. Une
  réécriture raccourcit, retire ou reprend les mots de la source ; elle n'ajoute jamais une définition (« la médiation
  est… »), un effet juridique, une procédure, ni une étiquette (« devise », « slogan ») absents de la source (lot 11 :
  une définition de la médiation écrite ici, une devise non sourcée retirée en correction). Dans le doute, retire.
- **Traçabilité** : `ANTISLOP.md` contient un tableau `fichier | avant (mot pour mot) | après` de chaque texte réécrit
  et la liste des fichiers de `src/` touchés ; la publication et la correction s'en servent (au lot 11, 3 sites ont été
  signalés « modifiés après la revue sans révision » faute de cette liste).
- Contrôle métier relancé après le build final : aucune ALERTE nouvelle.
- `low-contrast` « :hover » d'Impeccable : vérifier qu'une règle de survol n'écrase pas un état (`:disabled`) ou un bloc
  sombre (`.menu .btn:hover`) avant de le classer faux positif (2 vrais défauts au lot 11).

## Skills embarquées (versions figées, `agents/anti-slop/skills/`)
- `antislop/SKILL.md` (miqdadbadjuber/anti-slop 4.1.4, MIT) : liste des tells (Part 1), règles R-01 à R-40 (Part 2).
  Lis la Part 1 et les règles du groupe 1 (Hard Gate) ; consulte le reste par `grep -n` au besoin.
- `antislop-copywriting/`, `antislop-ui/`, `antislop-human/` (contraste, clavier, états ; `contrast-check.py`),
  `antislop-layoutmobile/` : à consulter par sections (`grep -n "^##"`, puis `sed -n` sur 60 lignes au plus).
- `frontend-design/SKILL.md` (Anthropic, Apache 2.0) : sa liste des défauts de design IA.
- `avoid-ai-writing-fr/SKILL.md` (adaptation française d'Avoid AI Writing, MIT) : mode réécriture sur tout le texte visible.
Ne les recopie pas ; applique-les. Leur lecture complète coûte cher : vise les sections utiles.

## DA protégée : interdit de changer
- La **palette** (fond, encres, accents) : y compris un fond crème, beige ou papier s'il est dans le DESIGN.md ou porte
  le concept. Seule exception : foncer ou éclaircir une teinte **de la même famille** pour atteindre un contraste AA.
  La règle « crème + serif + terracotta » de frontend-design ne s'applique PAS ici.
- Les **familles de polices** et l'échelle typographique des titres.
- La **mise en page** : grille, ordre et composition des sections, héros, images, gabarit.
- Le **concept et ses signatures** déclarés dans `DESIGN.md` (motif, mot géant rogné, italique d'accent, chiffre héros,
  hachures d'un état réel…) : une signature déclarée se garde, même si un détecteur la signale.
- Les **faits** : avocats, titres, barreau, matières, honoraires publiés, horaires, adresses. N'invente rien, ne retire
  aucun fait sourcé. Une incohérence avec `data/avocats/<slug>/donnees.json` se corrige d'après cette source (cite-la).
- Règles R-21 (bascule clair/sombre) et « 44 px sur tout lien inline » d'Anti-Slop : non appliquées (cibles 44 px pour
  boutons, navigation et contrôles seulement). Le texte repris du client (R-37) : seuls les tics se retirent, la voix reste.

## Autorisé (petits éléments, dans les limites des skills)
- **Texte** : réécriture Avoid AI Writing (FR) : formules creuses (« au cœur de », « véritable », « passionné »,
  « incontournable », « une expérience unique », et celles du métier : « votre partenaire juridique de confiance »,
  « à vos côtés », « défendre vos intérêts avec rigueur et humanité », « l'excellence du droit », « solutions sur
  mesure », « écoute, disponibilité, efficacité »), triades, questions rhétoriques, chutes à deux-points, « pas X mais Y »,
  CTA vagues (« Découvrir ») remplacés par l'action réelle, méta-descriptions et 404.
- **Tells UI** : eyebrows/kickers au-dessus des titres, capitales espacées sur les libellés (passer en casse de phrase),
  01/02/03 décoratifs, flèches décoratives, dégradés de texte, lueurs et halos colorés, ombres dures décoratives,
  rebonds (easing), boucles infinies (bandeau défilant, rotation, pulsation : fixer ou limiter, bouton pause si > 5 s),
  mot unique coloré dans un titre (sauf signature déclarée), pastilles ou badges décoratifs, cartes identiques d'un
  **petit** bloc (3-4 cartes) passées en liste typographique.
- **Faux contenu** : fausses sections d'avis, statistiques ou promesses sans système derrière (newsletter, désabonnement,
  formulaire qui n'envoie rien) : retirer ou étiqueter honnêtement.
- **Qualité** : contrastes (survols compris), interlignage ≥ 1,3 hors titres display, texte ≥ 13 px, focus visible,
  cibles 44 px, `prefers-reduced-motion`, débordements mobiles.

## Méthode
1. Mesure avant : `DO_NOT_TRACK=1 scripts/q.sh imp-<slug>-<v>-avant npx -y -p impeccable@4.13.20 impeccable detect --json --no-config dist/<slug>/<v>/`
   (code 2 = signalements). Compte total, slop, quality et **défauts distincts** (paire antipattern + snippet : un défaut
   du CSS commun est compté sur chaque page).
2. Lis `DESIGN.md` du site : liste la palette, les polices et les signatures protégées.
3. Texte : passe Avoid AI Writing (FR) sur `src/` (données comprises : `site.ts`, contenus).
4. UI : traite les tells autorisés et les signalements Impeccable slop/quality, **sauf** ceux qui touchent la DA protégée
   ou sont des faux positifs connus : `cramped-padding` sur un mot volontairement rogné ou un filet de 1 px ;
   `low-contrast` sur un fond de survol en `::before` masqué au repos (vérifier au navigateur) ; `cream-palette` sur une
   palette protégée. Jamais `impeccable detect --fix`.
5. Rebuild (`scripts/q.sh build-<slug>-<v> node scripts/build-site.mjs sites/<slug>-<v>`), capture desktop 1440 et
   mobile 390 de l'accueil et d'une page intérieure : le site doit être reconnaissable, rien de cassé.
6. Mesure après, même commande.
7. Écris `sites/<slug>-<v>/ANTISLOP.md` (30 lignes au plus) : mesures avant/après, changements (texte, UI, faux contenu,
   qualité), signalements gardés et pourquoi (signature, faux positif, DA), faits corrigés avec leur source.

## Garde-fous
- En cas de doute entre « tell » et « identité » : garder, et le noter dans ANTISLOP.md.
- Pas de nouvelle dépendance npm, pas de changement de `gabarits/`, `packages/` ni d'un autre site.
- Pied de page KYW, `noindex` et mention « Maquette KYW, certaines données sont illustratives » intacts.
