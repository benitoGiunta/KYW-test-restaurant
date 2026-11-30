# ETAT · Oh Happy Food · variante legacy · phase 1 (construction-1)

## Fait
- Audit (AUDIT.md), deal/draw/scaffold (Hum, Split Studio, seed 19d956), comps (comp.md), DESIGN.md, entrée de `.hallmark/log.json`.
- Contenu : `src/data/site.ts` (tout vient du dossier). 10 pages : /, about-us, our-services, ateliers, teambuilding, ateliers-extrascolaires, stages-pour-enfants, agenda, contactus, 404. Mise en page statique complète, mobile prévu en CSS.
- Build OK : `dist/oh-happy-food/legacy/` ; noindex et KywFooter présents partout.

## Reste (phase 2 et 3)
- Motion : un reveal, états des boutons (8 états), menu mobile `details`, soumission du formulaire (aujourd'hui note statique, `data-endpoint=""`), hero `scroll`.
- QA navigateur : captures 1440 et 375, sloplint `--render` avec `--url`, contraste, ligne critique à recalculer.
- Ajouter le fichier `favicon` propre, JSON-LD éventuel, textes alternatifs à relire, vérifier `.fill`.

## Décisions et hypothèses
- Ce n'est pas un restaurant : la structure book devient contact et devis ; carte → formules (prix du site), horaires → agenda.
- Routes d'origine gardées (slugs anglais d'Odoo) ; Boutique (vide) et Événements (vide) abandonnés (`dropped` dans page.css) ; panier et recherche retirés.
- E-mail : gwen.evrard@gmail.com (pied du site d'origine) ; divergence gwen@ohhappyfood.be sur la page contact, à confirmer.
- Baseline « Cuisine douce, saine et gourmande » lue sur le logo, à confirmer. Logos partenaires (tiers) et portrait/enfant écartés.
- Aucun réseau social propre : mentionné dans le pied, à renseigner.
- Aucune donnée fictive ; un seul slot `.fill` (horaires de réponse, contact).
