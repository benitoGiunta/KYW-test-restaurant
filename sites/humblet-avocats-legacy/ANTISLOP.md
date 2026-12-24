# ANTISLOP · Cabinet d'avocats Humblet · variante legacy (avocat-v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (`detect --json --no-config dist/humblet-avocats/legacy/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

## Texte (passe manuelle, 7 retouches)
- Accueil : question rhétorique « Vous cherchez un avocat… ? Nous sommes à votre service… » remplacée par « Nous vous conseillons et vous assistons dans la région de Namur. »
- Accueil : titre en triade « Dialogue, confiance, écoute » remplacé par « Notre approche » ; « avec conviction » retiré.
- Cabinet : « la solution adaptée à vos attentes et à vos besoins » devient « une solution adaptée à vos besoins » ; « permanent » et « avec dynamisme et rigueur » retirés.
- Honoraires : « Alors, parlons-en. » retiré.

## UI et faux contenu
Rien à changer : aucune capitale espacée, flèche, eyebrow, dégradé de texte, ombre dure, rebond ni boucle trouvé par grep dans `src/`. Formulaire `mailto:` déjà étiqueté.

## Gardé
- Voix du cabinet (R-37) : « approche personnalisée et humaine… dialogue, confiance et écoute », « en toute franchise », « nous nous engageons à défendre vos intérêts » (engagement de moyens, aucun résultat promis).
- « success fee » et « prime de réussite » : termes publiés par le cabinet, accompagnés de l'art. 446ter.
- Palette, polices, mise en page, photos et signature (noms sous les trois chaises) inchangés.

## Contrôles
Build : 12 pages. Captures 1440 et 390 (accueil, cabinet) : aucun débordement, aucune erreur de page, site reconnaissable.
Faits corrigés : aucun. `pnpm index`, commit et publication : non faits ici.
