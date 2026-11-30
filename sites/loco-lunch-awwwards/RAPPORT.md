# Loco : variante awwwards
**Concept** : un mur de carreaux colorés qui se retournent (verbe « retourner »), identité de la marque Loco. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : pas de GL, le concept est en CSS/GSAP). Base `/loco-lunch/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/loco-lunch-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Self-score, non indépendant : aucun critique neuf n'a été lancé (pas d'outil Agent en phase de test). Aucun score chiffré revendiqué ; une seule passe de QA sur preuves, pas de passe jury.

## Mesures (passe finale, captures ciblées de l'accueil)
- LCP mobile bridé : 860 ms (img de tuile, avant correction le shoot donnait 7700 à 9840 ms, valeur du shoot non reproduite en mesure directe). CLS mobile : 0 (était 0,145 après swap de police).
- loaderMs null (pas de loader), settledMs 6205 (échange de carreaux au repos toutes les 2,2 s), scrollFps 60 desktop, idleMotion true.
- overflowX : false desktop et mobile (scrollWidth 1440 / 390). Console 0, requêtes en échec 0.
- Audit : 1 FAIL (faux positif, voir plus bas), 1 WARN (sitemap : présent dans `dist/…/sitemap-index.xml`, faux positif sous base). Poids page max ~423 Ko, JS 61 Ko gz, polices woff2 uniquement.
- noHoverChange : « h-06 a "Loco" » (logo, déjà signalé, non traité). axe 404 : contraste du pied KYW vu en cours de fondu ; état final #55646a sur #f3f2ef, conforme.

## Corrections de cette passe
1. Débordement horizontal desktop (mur de 15 carreaux : colonnes `1fr` étirées par « Campagnard », carreaux en rotation 3D) : `minmax(0,1fr)` sur `.mur`, `.mur404`, `overflow-wrap` sur `.carreau`, `overflow-x: clip` sur `.section`. Vérifié : scrollWidth 1440.
2. CLS 0,145 mobile (accueil) : le bouton « Voir la carte » passait à la ligne avec la police de repli et décalait la mosaïque. Boutons empilés sous 520 px ; polices de repli à métriques ajustées (`Clash Fallback`, `General Fallback`). Vérifié : CLS 0, mosaïque à 457 px avec ou sans police.
3. Cibles du pied de page (liens de 20 à 22 px) : `padding-block` 0,4 rem sur `.pied .lien`.

## Points non résolus
- [Audit] `/carte/` « h3 dupliqué » : « T’chin T’chin » est le vrai nom du plat (données client), pas une copie décorative. Faux positif justifié.
- [Hover] logo « Loco » sans changement de survol détecté, à restyler.
- [Jury] pas de critique indépendant ; `/jury http://…` à lancer.
- [Transition] `d-90..92` et captures complètes des pages carte, histoire, réservation non refaites (budget de réponses) ; seules mesures ciblées.
- [Clavier] `skipLinkFirst: false` du rapport = faux positif connu (le lien « Aller au contenu » est le premier arrêt).

## Placeholders et hypothèses (à remplacer par le client)
Aucun `placeholder: true` posé dans `site.ts` (champ prévu, jamais utilisé). Hypothèses : prénoms Antoine et Clément et la recette d'Ursule et Petula viennent du dossier ; horaires et téléphone 081/24.10.21 des données ; photos du client, crédit « Photos : Loco ».

## Décisions de théâtre
Pas de loader, pas de GL, pas de follower de curseur ; repos actif (échange de deux carreaux). Accessoire retiré : aucun cette passe (passe finale « retirer un accessoire » non faite).

## Leçons structurelles
Proposée dans data/usage/test-3/lecons-proposees/loco-lunch.md.
