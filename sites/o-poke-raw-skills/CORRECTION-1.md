Anti-slop : avant 10/6 → après 10/6 (Impeccable 4.13.20)

# CORRECTION-1 · O'Poké (raw-skills), 01/01/2027

Photos : Unsplash (licence Unsplash, crédit non exigé), `images.unsplash.com/photo-<id>` : `1604259597308-5321e8e4789c` (saumon : centre du bandeau, bol-centre), `1546069901-ba9599a7e63c` (tofu : gauche du bandeau), `1512621776951-a57141f2eefd` (légumes : droite du bandeau, bol-gauche), `1546069901-d5bfd2cbfb1f` (tofu : bol-rouge). Toutes restent légendées « Photo d'illustration ».

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| 1 | contenu | corrige | bandeau générique Takeaway et ses trois recadrages remplacés par des photos Unsplash, `alt` réécrits, 4 images OG régénérées avec les polices du site (règle aussi F3-4) ; le logo du restaurant est gardé | .shots-a4-apres-o-poke-raw-skills (supprimé après contrôle), `public/og/` |
| 2 | disposition | corrige | anneaux à texte : cercle porté par `::before`, seul le cercle est masqué par le tracé | capture 768×1024 après correction : libellés entiers |
| 3 | disposition | corrige | « Saint-Rémy » insécable dans les titres (accueil, infos), sans débordement à 360 px | captures après, contrôle 360/768/1440 |
| 4 | fonctionnel | corrige | la marque de l'index s'efface au-dessus de la première famille | contrôle Playwright |
| 5 | disposition | refuse | grille de la carte : la correction toucherait la mise en page | planche carte |
| 6 | fonctionnel | corrige | pied du site en `div` ; le pied KYW reste le seul contentinfo | build |
| 7 | fonctionnel | refuse | `verifier-livraison.mjs` (R19) exige canonique et og:url sur la 404 | essai : ECHEC R19 sans eux |
| 8 | disposition | refuse | bouton du héros sous le pli à 360×640 et 844×390 : mise en page à revoir, le bouton collant mobile couvre l'action | REVUE-3 |
| 9 | langue | refuse (a_verifier) | « moutarde sucré » est le libellé du site client | donnees.json |
| 10 | contenu | refuse | `/esprit/` gardé pour ne pas casser les liens | REVUE-3 |

Libellés restants au scan : les légendes « Photo d'illustration » (2 formes), voulues pour des photos libres.
