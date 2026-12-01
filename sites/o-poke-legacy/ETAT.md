# ETAT · O-Poké · variante legacy · phase 1 (construction-1), 01/12/2026

## Fait
- Audit (AUDIT.md), deal/draw/scaffold Squeeze, stamp, DESIGN.md, comp.md (2 comps HTML).
- `src/data/site.ts` (données du client), Base, Nav (slab), Horaires, Photo, SiteFooter.
- Pages : / (hero index, bandeau, bowls et bento, entrées, riz et sauces, boissons, horaires), /review, /contact, /colofon, 404. Routes d'origine gardées.
- Build passe (`scripts/q.sh build pnpm build:site sites/o-poke-legacy` -> `dist/o-poke/legacy/`) ; noindex, mention et kyw-signature présents sur les 5 pages.
- sloplint --render (serveur local, `--url`) : reste REFLEX 59 (écart de 60 px entre sections, non localisé) et REFLEX 77 sur /review ; FAIL 34 sur Base.astro = faux positif du linter (clip posé dans page.css, base.css et un `<style is:global>`).

## Reste (phases 2 et 3)
- Nav au mobile 375, jour courant des horaires (étape de surface), reveal unique, états :disabled/:active.
- Captures et planches desktop/mobile ; relecture des comps c1/c2 (choix fait sur mesures, pas à l'image) ; fold 1280x800.
- Localiser REFLEX 59 ; donner de la masse à /review (REFLEX 77) ; WARN 58 (mots du fold) ; pas de `pnpm index` ni commit des dist faits ici si absent du git log.
- Photos : remplacer le bandeau générique et le placeholder piments dès que le client fournit les siennes.
- Entrée `log` finale du journal (sections, shape) en phase 3.

## Décisions et hypothèses
- Marquee Hero avec hero Index (le menu ouvrait l'original) ; draw eb648d gardé ; Switcher midi/soir et réservation écartés (une carte, pas de réservation).
- Squeeze : le vert saturé porte la fraîcheur des bowls ; Hum et Studio écartés.
- Photothèque sans plat japonais ni bowl : un placeholder (piments sur un marché, sur les sauces), illustratif ; bandeau générique Takeaway du client repris tel quel, illustratif.
- Téléphone +32 493 99 85 99 repris de restaurants.json (absent du site d'origine) : à faire confirmer. « Ouvrir dans Maps » par adresse, aucun GPS inventé.
- Avis « Incroyable » (Héloïse, 7 aoû 2026) et « Oubli de boissons » (Solène, 8 jui 2026) mot pour mot ; « 5 étoiles sur 276 avis » est la mention du site d'origine (Takeaway.com) ; à vérifier avec le client.
- Un seul slot `.fill` (composition des bowls) et une note de vérification des avis ; aucun horaire ni chiffre inventé. « Sur place / à emporter » non affirmé.
