# Chez Rouge : variante awwwards
**Concept** : dessin au trait de la façade de la rue Saint-Jean qui se trace, panneau rouge qui s'allume, ligne de rue qui défile au repos. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : le dessin et le trait suffisent, aucun shader nécessaire). Base `/chez-rouge/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/chez-rouge-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non produits : l'outil Agent n'est pas disponible dans cette session, aucun critique neuf n'a été lancé. Aucun score jury donné (une auto-notation ne serait pas indépendante). Critères de sortie mesurés ci-dessous.

## Mesures (passe finale, serveur de production, `.shots/home2` et pages carte, histoire, reservation)
- Audit : 0 FAIL, 1 WARN (« no sitemap » : faux positif sous `base`, sitemap-index.xml présent et lié). Descriptions raccourcies (< 160), `width`/`height` ajoutés aux copies de façade.
- LCP mobile 1208 ms (img.dessin), CLS 0,007, loaderMs null (pas de loader), settledMs 2279 desktop, scrollFps 60 desktop et mobile bridé.
- Console 0 erreur, 0 requête échouée, pas de débordement horizontal (4 pages, desktop et mobile), axe : 0 violation, 20 zones « needs review » (texte sur hachures et sur dessin, texte en encre 7,5:1 ou rouge 6:1 vu à l'oeil, lisible).
- Mouvement réduit : 0 texte caché, rien ne bouge. Clavier : lien d'évitement en premier (`stops[0]`), pas de focus invisible. `stuck` sur réservation : faux positif connu (champ date).
- `noHoverChange` vide partout. `colorOnly` : « Réserver » (inversion rouge vers encre pleine, traitement), plat de la carte (le prix vire au rouge et le filet s'épaissit à 5 px, pseudo-élément non mesuré), liens du logo (réaction secondaire).
- `idleMotion` : false au départ, corrigé (vitesse de la ligne de rue 0,55 à 1,2 px/frame, souffle du panneau plus ample) : true.
- Poids : page la plus lourde ~221 Ko, JS 61 Ko gz, polices woff2 uniquement, aucune image > 500 Ko. 0 tiret cadratin/demi-cadratin, robots noindex partout, KywFooter partout.
- OG recomposée (nom, adresse, façade entière, plus de recadrage).

## Points non résolus
- [Jury] aucun critique neuf (outil Agent absent) : à faire par la session mère, deux passes.
- [Content] aucune photo réelle de salle ou de plat n'existe : le site repose sur le dessin et le logo du client.
- [Hover] lignes de plats : réaction discrète (couleur du prix, filet 5 px) ; à renforcer si le jury la juge faible.

## Placeholders et hypothèses (à remplacer par le client)
Aucun contenu fictif (`placeholder: true` : aucun). Adresse rue Saint-Jean 7 reprise du site client (restaurants.json : rue des Fripiers 9, siège BCE, non reprise). Distinctions Gault&Millau du dossier à confirmer ; ouverture 2026 et salle « place du Marché » non reprises ; horaires du bar non publiés. Réservation : lien externe chezrouge.be, tel:, mailto:.

## Décisions de théâtre
Pas de loader, pas de GL (concept graphique au trait). Repos : ligne de rue et panneau qui respire. Accessoire retiré : non fait faute de passe jury ; le plus faible à couper serait le souffle du panneau.

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/chez-rouge.md.
