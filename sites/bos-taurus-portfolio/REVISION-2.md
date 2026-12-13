# Révision 2 · Bos Taurus portfolio (revue REVUE-2.md : 0 F0, 1 F1, 2 F2 ; F3 non traités)

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 contraste pendant la bascule sombre vers crème | corrigé | `src/motion/braise.ts` : sur le segment 125 vers 122 °C (ancien 115, bascule resserrée de 10 à 3 °C), l'encre est choisie par la luminance du fond (seuil 0,173, jamais d'encre à demi-teinte) ; en demi-teinte (luminance 0,11 à 0,38) `muted` et `accent` prennent l'encre pleine, `on` s'inverse. | axe color-contrast à 13 positions de défilement (attente 1,8 s), accueil, carte, maison, réservation, 1440 et 390 px : 0 nœud (avant : 14 nœuds, min 1,68:1). |
| F2-1 numéros de plats | corrigé | `base.css` : `.plat__num` et `.cuisson__item .num` en `var(--c-accent)` (suit le fond) au lieu de `--c-cuivre` fixe. Le cuivre clair proposé (#d9895a) ne donnait que 3,6:1 sur #5f3b29 : refusé tel quel. `.cuisson__item .det` opacité 0,8 vers 0,92 (4,49:1 relevé). | même mesure : 0 nœud. |
| F2-2 mots du manifeste | corrigé | `base.css` : état de départ des mots `#8f857a` (5,2:1 sur #141110) au lieu de `--c-line` (2,45:1) ; la tween scrub finit déjà à la sortie de section. | 0 nœud sur l'accueil 1440 aux 13 positions. |

Bilan : 3 corrigés, 0 refusé, 0 impossible. Rebuild OK (`pnpm build:site`). Serveur arrêté (kill du PID). `DESIGN.md` : seuil de bascule encre/fond désormais 125 vers 122 °C (au lieu de 115) ; concept inchangé.
Hypothèses : le fond « sable » intermédiaire dure 3 °C de défilement au lieu de 10, jugé acceptable pour la direction artistique. F3 non traités.
