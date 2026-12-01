# ETAT o-poke awwwards, construction phase 1 (01/12/2026)

## Fait
- DESIGN.md : brief, 3 concepts notés (choix B « Onze sauces », verbe napper), Concept Card, palette, typo, grille, plan de composition, checklist 1 à 18 (9 en partie).
- Contenu `src/data/site.ts` (carte complète, 11 sauces avec couleurs, horaires, avis du site actuel attribués, espace réservé marqué `placeholder`).
- Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/` (« Commander et venir »), `404`. Mise en page statique complète, desktop et 390 px, zéro débordement horizontal mesuré sur les 5 pages.
- Engine copié de la variante atelier-de-bossime (identique à engine.md sans GL), tokens, styles, favicon (rond du logo), og.png (hero), polices Bricolage 800 + Switzer 400/500.
- Build OK (`scripts/q.sh build pnpm build:site sites/o-poke-awwwards`), dist/o-poke/awwwards/ généré. Mesures hero 1440, 1280, 1024, 390 : h1 et CTA dans le viewport, display à gauche ≥ 12 px (optique).

## Reste (phases 2 et 3)
- Nappage : fond de `<html>` qui change de sauce au scroll (clip-path, variables `--c-bg`/`--c-fg`), transition de page en rond rouge/bande, hover lignes de sauce, repos du rond (respiration), révélations `data-reveal`/`data-split`.
- Pied : barre des 11 sauces statique pour l'instant. OG composée (le rond + mot) à refaire, carte : aperçu au survol facultatif.
- QA navigateur complète, axe, clavier, LCP, RAPPORT.md (non écrit en phase 1), points 9 et 42 à 63 de la checklist.

## Décisions et pièges
- Nom « O'Poké » (donnees.json) ; logo et site actuel : « O-Poké ». Logo non affiché (cercle blanc imposé) : seul le rond rouge est repris en CSS.
- Pas de réservation de table : CTA « Commander » (Takeaway.com) + tel ; nav « Commander » pointe `/reservation/`. Sur place non confirmé : dit tel quel.
- Une seule image : bandeau générique (qualité 2) marqué illustratif, en bande scrollable sur mobile ; pas de Picsum (aléatoire, hors sujet).
- Données douteuses à noter dans RAPPORT.md : Arizona 3,90 € (boissons) et 3,80 € (asiatiques) ; « moutarde sucré » corrigé en « sucrée » ; e-mail info@opoke.be vient de restaurants.json ; avis 5/5 sur 276 = clients Takeaway.com, repris du site actuel.
- Piège : `.format b` et `.entete h1` en `--t-mega` débordaient (mots trop larges) : tailles dédiées.
- Serveur de test port 4417 arrêté (PID dans .logs/opoke-serve.pid).
