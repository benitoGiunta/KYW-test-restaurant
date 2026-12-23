# Révision 1 · installation-electrique-d12 (« Dix-huit mois »)

Entrée : `JURY-1.md` (1 F0, 6 F2, 6 F3). Toutes traitées. Build vert (`scripts/q.sh d12-rev-build2 node scripts/build-site.mjs gabarits/installation-electrique-d12`).
Vérifications : Playwright ciblé sur `dist/` racine (port 4537), captures dans
`/tmp/claude-0/s/467410499116/scratchpad/rev-d12/` (planches `p1.png`, `p2.png`), mesures dans `.logs/d12-rev-v.log` et `.logs/d12-rev-v2.log`.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | **F0** prix « 15000A0€00A0HTVA » | fait | Cause : 12 chaînes de `src/data/site.ts` portaient le texte littéral `00A0` (échappement perdu par le script de typographie). Remplacé par de vraies U+00A0. `grep -c 00A0` = 0 dans tout le `dist/` du gabarit ; rendu lu « à partir de 150 € HTVA », 55, 75, 99, « 50 à 180 € HTVA » (grep sur accueil, tarifs, dépannage-rénovation, accompagnement) ; capture `home-1440.png` et `conformite-full.png` (carte forfait). |
| 2 | **F2** compte répété 3 fois, hero de conformité copié | fait | Accueil : bloc « Combien de temps vous reste-t-il ? » supprimé (2 `data-compte` : hero + reprise finale). La reprise ne répète plus le lien hors vente ni les phrases du hero (phrases > 40 car. répétées sur l'accueil : 5 → 1). Conformité : en-tête `Tete` à compteur (3 cases = 3 étapes, liens `#etape-n`, « 3 étapes jusqu'à la visite favorable », boutons Devis / Calculer mon délai / Appeler) ; une seule reprise du compte en bas (`#conf-fin`, ancre testée : arrivée à 81 px, sous l'en-tête collant). 0 phrase répétée sur conformité. |
| 3 | **F2** en-tête mobile non collant | fait | `.header { position: sticky; top: 0 }`. Mesure à 390 sur réalisations, scrollY 3000 : top de l'en-tête = 0 (contre −3000) ; capture `m-sticky.png` : Appeler · Devis · Menu au pouce. |
| 4 | **F2** menu mobile en liens nus | fait | Panneau sous l'en-tête : liens en Clash 600 corps `--t-m`, filets, numéros en cases (case pleine = page courante ou survol), ombre, bord encre 2 px ; `summary` en bouton contour, plein quand ouvert. Le hero ne bouge plus à l'ouverture (déplacement du h1 mesuré : 0 px). Capture `m-menu.png`. |
| 5 | **F2** devis sans délai de réponse ni visite technique | fait | Sous « Devis gratuit. » : liste « Délai de réponse : à préciser par l'entreprise » et « Visite technique : gratuite ou facturée : à préciser par l'entreprise » (données `null` au dossier ; s'affichent si renseignées). Capture `devis-1440.png`. |
| 6 | **F2** survols absents (lien hors vente, logo, téléphone, nav soulignée) | fait | Logo, nav, téléphone : filet de 2 px qui se remplit de gauche à droite (`background-size` 0 → 100 %, mesuré « 0px 2px » au repos, « 100% 2px » au survol). Liens isolés (`.lien` : hors vente, « Vous vendez ? », « Le détail ») : filet 1 px au repos qui remplit la case au survol, texte blanc (même geste que l'inversion des CTA). Captures `hov-logo.png`, `hov-lien.png`. Transitions coupées en mouvement réduit (règle globale). |
| 7 | **F2** légendes de réalisations qui répètent le titre | fait | La légende n'est affichée que si elle apporte au moins 2 mots absents du titre : restent Annevoie (appliques TEKNA), bornes (mur et poteau), salle de bains (miroir) ; « Tableau électrique. », « Rack informatique. », etc. supprimées (grep = 0). Communes et années : absentes du dossier sauf Annevoie, déjà affichée. Capture `realisations-1440.png`. |
| 8 | F3 quart droit vide sous « installe aussi » | fait | `.fiches--3` : 3 colonnes à ≥ 900 px, photos en 4/3. Capture `home-1440.png`. |
| 9 | F3 « Données techniques de la borne » | fait | « (si borne) » dans la donnée : 4 occurrences (accueil, conformité, avant-vente ×2 dont la case sr-only). |
| 10 | F3 date future sans message | fait | Le message d'erreur (role=alert) dit désormais « Date à venir : le délai démarrera le 15 juin 2027 (échéance le 15 décembre 2028). » (testé, `futur-1440.png`). |
| 11 | F3 « Retour au compte » | fait | « Retour au compte à rebours » (grep dans `404.html` du gabarit). |
| 12 | F3 pictos génériques des étapes | fait | SVG retirés ; à droite de chaque étape, 3 cases du motif qui se remplissent (1/3, 2/3, 3/3). Captures `home-1440.png`, `conformite-full.png`. |
| 13 | F3 petites cibles | fait | Logo, liens isolés et téléphone avec marge verticale : 0 lien de `header`, `main` ou pied < 24 px à 390 (lien hors vente : 35 px). La cible « la page d'accueil 128x20 » est dans `dist/404.html` racine, hors gabarit. |

Contrôles de non-régression ciblés : `scrollWidth - innerWidth` = 0 et 0 élément de `main` hors écran à 1440, 390 et 360
(accueil, conformité, tarifs, réalisations, devis) ; 0 erreur console sur ces 4 pages ; compte synchronisé (date saisie
dans le hero → reprise « Il vous reste 9 mois », champ vidé → chaque bloc retrouve son texte initial). Hauteur de
l'accueil à 390 : 7 099 px (baisse, un bloc retiré) ; aucune hausse sans contenu neuf.

Non fait : rien. Le ressenti du mouvement et la QA complète restent pour la passe de jury 2.
