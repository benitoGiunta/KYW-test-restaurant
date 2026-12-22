# Révision 2 : entreprise-generale-d02-questions-franches

Corrections de `JURY-2.md` (22/12/2026). Captures ciblées : `.shots-entreprise-generale-d02-questions-franches-revision2/`
(planches `b.png`, `c.png`), serveur `serve.mjs dist` port 4587 (arrêté). Build final OK
(`scripts/q.sh d02rev2-build2 node scripts/build-site.mjs gabarits/entreprise-generale-d02-questions-franches`).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F2 design | Une seule phrase domine le héros | **fait** | Nouveau jeton `--t-question-colonne: clamp(3rem, min(7.4vw, 11.5vh), 7.5rem)` pour la question épinglée (103,5 px à 1440x900, 82,8 px à 1280x720, était 86 / 75) ; les 8 fins mesurées tiennent sur 2 lignes au plus (fente `min-height: 2.18em`, pas de saut au roulement), colonne fixe 583 px sur 828 (1440x900), 507 sur 648 (1280x720). Index du héros en Public Sans `--t-s` (était serif `--t-m`) : il se lit comme une table, la question reste seule en grand. `c-hero.png`, `c-hero-1024.png`. |
| 2 | F2 design | Noirs bouchés des photos | **fait** | Filtre SVG `#leve-noirs` (Base.astro : désaturation puis gamma 0,62 + 6 %) au lieu de `grayscale contrast brightness` : les ombres s'ouvrent au lieu d'être écrasées ; plancher `lighten` à 76 % d'encre (soir #4a5044). Tuile « Rénovation » (services) lisible : maison en pierre, baie, toiture (`b-serv.png`) ; réalisations : briques et échafaudage lisibles (`b-real.png`). Un premier essai (plancher à 54 %, sans courbe) laissait la tuile uniforme à 118/255 (mesure PIL, min = moyenne-19) : écarté. |
| 3 | F2 design | Cartes d'équipe vides | **fait** | Une seule carte : « Eric Depasse / Fondateur, bachelier en construction, présent sur chantier / Avec deux ouvriers qualifiés et un apprenti. » (calculé depuis `site.equipe`, `services.astro`) ; 1 occurrence dans `dist/services/`. `ap-equipe.png`. |
| 4 | F2 usabilité | En-tête mobile collé sur deux lignes | **fait** | Sous 900 px la navigation passe au-dessus (`order: -1`, hauteur `--nav-h` 2.75rem) et l'en-tête colle à `top: -(nav-h + 1px)` : en haut de page les deux lignes, au défilement seule la ligne « Entreprise Depasse / Devis » reste, sans script ni saut. Mesure 390x844 : en-tête collé 57 px visibles (était 105 px, 210 px en DPR 2). Ancien bloc `max-width: 699px` (`order: 3`, `--header-h: 6.5rem`) supprimé. `b-m0.png`, `b-m1.png`. |
| 5 | F2 créativité | Le refrain disparaît sur téléphone | **fait** | Repère `.repere` (aria-hidden) fixé sous l'en-tête : la question de la réponse en cours (début romain + fin italique) apparaît en glissant quand son h2 est sorti de l'écran, disparaît quand la question suivante arrive (40 % de l'écran) ou dans une bande. Mesures 390x844 : défilement 2100 → « Combien vont coûter les travaux ? », 4400 → « Qui suit mon chantier ? », top 57 px, aucun débordement. `c-m.png`, `c-m2.png`. |
| 6 | F3 contenu | Espaces insécables | **fait** | 38 chaînes de `site.ts` : espace insécable avant `: ; ? ! %` et après « ; textes en dur de `devis`, `questions` (TVA à 6 % ?), `realisations`, `services`, `index`. Contrôle : `Malonne\302\240: six` dans `dist/index.html` ; `b-devis-m.png` : « sans serveur : » reste sur sa ligne. |
| 7 | F3 design | Double filet /questions | **fait** | `.theme details:last-child { border-bottom: 0 }` : un seul filet entre groupes (`ap-quest.png`). |
| 8 | F3 contenu | Libellés en minuscule | **fait** | 6 libellés `geste` de `site.ts` + le CTA de la méthode en majuscule initiale (« Appeler Eric Depasse », « Décrire mon projet », « Demander un devis »). `c-m.png`, `c-m2.png`. |
| 9 | F3 technique | `keyboard.stuck` sur /devis | **vérifié, rien à corriger** | Parcours clavier Playwright de 40 Tab : 14 textarea, 15 `input[pieces_jointes]:file`, 18 `button:submit` « Préparer l'e-mail », puis pied de page et retour au lien d'évitement (27). Le « stuck » venait de la limite de 12 arrêts de `shoot.mjs`. |
| 10 | F3 technique | Poids de /realisations | **non fait** | Plus d'une ligne (largeurs `sizes` par emplacement et nouvelles variantes) ; les variantes `-800.webp` + `srcset` de la révision 1 sont en place. |
| 11 | F3 usabilité | Téléphone du héros 22 px | **fait** | `.js .colonne .tel` en `inline-flex`, `min-height: 44px` : 44 px mesurés. |

Contrôles : `noindex` et mention « Maquette KYW, certaines données sont illustratives » + `kyw-signature` sur les 6 pages
de `dist/` ; débordement horizontal nul à 390 sur l'accueil.

Reste pour la passe de jury suivante : ressenti du repère mobile (glissement 0,35 s), coût du filtre SVG au défilement
sur téléphone lent (non mesuré), soir : plancher #4a5044 non capturé.
