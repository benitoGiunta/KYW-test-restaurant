# Oh Happy Food : variante awwwards
**Concept** : « le cercle » (l'assiette, le disque, la rotation lente de photos rondes). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun GL : le concept est du CSS et du clip-path). Base `/oh-happy-food/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/oh-happy-food-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Score jury
Non fait dans cette passe (phase de test, QA sur preuves de l'agent « captures » + corrections ciblées). Aucun score de critique indépendant ; `/jury <url>` re-note avec un critique neuf.

## Mesures (agent captures, build avant corrections)
Accueil : LCP mobile 3040 ms (> 2500, cible non atteinte, élément à identifier), CLS 0,003, FPS 60/60, 0 console, 0 requête échouée, 0 axe, pas de débordement, idleMotion oui. Ateliers : LCP mobile 2524 ms, CLS 0. Audit : 0 FAIL, 3 WARN.

## Corrigé en phase 3
- Ateliers : cinq boutons « Demander une date » identiques : `aria-label` « Demander une date, <offre> » (nom accessible distinct, commence par le texte visible).
- Ateliers : phrase répétée « Enfants de 6 à 12 ans » (offres enfants et stage) : détail du stage devenu « Pour les 6 à 12 ans ».

## Points non résolus ou justifiés
- [perf] LCP mobile accueil 3040 ms (bridé CPU 4x, 4G lente) : au-dessus de 2500. Pistes : hero plus léger (photo ronde plus petite, `fetchpriority="high"` vérifié), moins de JS avant le premier rendu. Non traité faute de budget de réponses.
- [clavier] `skipLinkFirst` false : faux positif de la sonde (regex `skip|#main|#content`) ; le premier arrêt est bien « Aller au contenu » (`href="#main"`, Base.astro:68).
- [clavier] `stuck` sur Ateliers : faux positif ; ce sont cinq liens distincts de même libellé (corrigé par aria-label ; la sonde lit le texte visible).
- [survol] `noHoverChange` « Ateliers » sur la page Ateliers : lien `aria-current`, déjà souligné en plein ; légitime. `colorOnly` sur le téléphone : lien dans le texte (soulignement coloré), accepté.
- [axe] 404 : contraste `.kyw-footer__note` (#6b787d, 4,36) mesuré pendant le fondu d'entrée de la sonde ; la feuille du paquet KYW donne #55646a (supérieur à 4,5). À reconfirmer sur la capture finale. Paquet `kyw-footer` non modifié.
- [audit] « no robots.txt » et « no sitemap » : artefacts de la racine de QA (le sitemap-index.xml est dans `dist/oh-happy-food/awwwards/`, noindex posé sur chaque page).
- [jury] Passes de critique non faites (test).

## Placeholders et hypothèses (à remplacer par le client)
- Aucun contenu fictif. E-mail douteux (donnees.json gwen.evrard@gmail.com contre gwen@ohhappyfood.be sur le site actuel), non corrigé.
- Baseline « Cuisine douce, saine et gourmande » et noms de partenaires lus sur des logos : à confirmer. « Tarifs sur demande » (traiteur) : à confirmer.

## Décisions de théâtre
Pas de loader, pas de GL, pas de curseur suiveur. Repos : rotation lente (idle). Accessoire retiré : non fait (pas de passe jury).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/oh-happy-food.md.
