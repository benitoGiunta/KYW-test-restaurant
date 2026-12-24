# Anti-slop : themis-ambre awwwards (24/12/2026)

## Mesures (Impeccable 4.13.20, dist/themis-ambre/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 12 | 0 | 12 | 4 |
| après | 12 | 0 | 12 | 4 |

## Texte (7 passages)
- Accueil : « Deux parties, un accord. » -> « Médiation » (formule, et laissait entendre un accord assuré) ;
  « Parler d'argent d'emblée » -> « Honoraires » ; triade « taux horaire, frais détaillés, devis » -> deux phrases
  (conditions générales) ; « Et aussi : » -> « Le cabinet pratique aussi le droit pénal et la médiation ».
- Matières : question rhétorique -> « Si vous ne savez pas de quelle matière relève votre question, appelez... » ;
  « pas à pas » retiré (droit des sociétés).
- Rendez-vous : « Un appel ou un e-mail suffit pour commencer. » -> « Appelez le cabinet ou écrivez-lui. »

## Qualité
- Courant des brins : boucle infinie limitée à 4 s à l'arrivée, puis figée ; il repart au défilement ou au
  pointeur et se refige (WCAG 2.2.2). Remplace la ligne « Repos » de DESIGN.md. Vérifié : --flux stable après 8 s.

## Gardé
- `low-contrast` (12, repos et survol, #0d2628 sur #9c3022) : faux positifs. Traits de 2 px en dégradé sur les liens,
  et galets dont les deux remplissages (51 %) couvrent le rouge au survol (styles calculés vérifiés au navigateur).
- « Au confluent. », « Tourné vers l'avenir » (mots du cabinet), 404 « Ce bras ne rejoint pas la rivière. »
  (concept déclaré), rideau, faisceaux, palette, polices, mise en page.
- Honoraire de résultat (« En cas de succès ») : texte des conditions générales, repris complet.

## Contrôle
Accueil, matières, rendez-vous en 1440 et 390 : pas de débordement ni d'erreur console. Faits inchangés.
Pied KYW, mention et noindex intacts. Non commité.
