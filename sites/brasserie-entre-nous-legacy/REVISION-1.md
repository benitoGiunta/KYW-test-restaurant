# Révision 1 · Brasserie Entre Nous (legacy)
Revue traitée : REVUE-1.md (0 F0, 1 F1, 5 F2). Résultat : 6 corrigés, 0 refusé, 0 impossible. F3 non traités, sauf F3-2 (alt) fait au passage.

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1 note interne | corrige | `src/data/carte.json` : description de « Tagliatelles au pesto et roquette » vidée ; le slot « prix à confirmer » reste | `grep -c "non lisible" dist/.../index.html` = 0 |
| F2-1 photo comptoir | corrige | `Services.astro` (légende « Photographie d’illustration, à remplacer par une photo du comptoir »), `page.css` (`.services__photo`) ; alt des 2 photos décrit l'image (F3-2) | 2 occurrences de « Photographie d’illustration » ; capture Services lue, légende visible. Hero : crédits du pied de page conservés |
| F2-2 deux contentinfo | corrige | `Footer.astro` : `<footer class="foot">` devient `<section class="foot" aria-label="Coordonnées">` (paquet kyw-footer intact) | 1 seul `<footer>` dans le dist ; axe 1440 : 0 violation (region comprise) |
| F2-3 CLS | corrige | `tokens.css` : deux `@font-face` de repli (Arial, `size-adjust` 52 % pour Sofia Sans Extra Condensed mesuré en majuscules, 92,9 % pour Barlow) placés dans les piles de polices | CLS mobile 4G lente + CPU x4 : 0,085 avant réglage de repli (mesure maison) puis 0,0032 (2 passes) ; bureau 1440 : 0,0016 (avant 0,0487) |
| F2-4 JSON-LD | corrige | `index.astro` : bloc `Restaurant` (nom, adresse, téléphone, e-mail, `openingHoursSpecification` générée depuis `site.horaires`, `servesCuisine`, `sameAs`) ; pas d'avis ni d'image | `grep -c ld+json` = 1 ; JSON valide, 6 plages d'ouverture (dimanche fermé) |
| F2-5 doublon boucher | corrige | `Boucher.astro` : H2 renommé « Trois pièces à la braise », ligne des sauces retirée (déjà dans l'onglet), mention « prix à confirmer » sous l'entrecôte (`verifier: true`), `page.css` | capture lue ; plus d'homonymie H2/H3 |

Autres vérifications : 0 débordement (scrollWidth = largeur à 320, 390, 768, 1024, 1440, 1920) ; axe 1440 : 0 violation ; build passe. sloplint (src + url, atmospheric) : 1 REFLEX (Horaires mince, F3-4, déjà connu) et 1 FAIL « no overflow-x: clip » sur `Base.astro` : faux positif de lecture des sources, la règle est dans `base.css` (`html, body { overflow-x: clip; }`), non modifié par cette révision ; à vérifier si la revue suivante le reproduit.
Hypothèses : repli Arial/Liberation Sans présent sur les postes ; pas de préchargement de police (URL Google à hash non stable). DESIGN.md inchangé (renommage de section et légendes seulement).
Publiable : oui (F1 levé).
