# Revue raw-skills · Le 54 · passe 3

Verdict : PUBLIABLE

Idée du site : une table de village au bord de la Meuse, habillée des formes de son logo (losange, pinceau bleu, doré, bords en pointe), où le menu du moment se lit comme un parcours de services.

## Scores /10

- Design : 7,5. Jonctions en pointe et losanges tenus sur accueil et carte (planches QA) ; images OG restées en police de repli.
- Usabilité : 8. En mobile, logo et « Réserver » restent collés, entiers, à 320, 360, 390 et 760 px ; ordre clavier égal à l'ordre visuel.
- Créativité : 7. Signature losange et transition de page du losange.
- Contenu : 8. Prix, plats, horaires, adresse et contacts relus conformes au dossier ; plus de numéros sur le parcours du chef.
- Technique : 8,5. 0 violation axe sur 5 pages x 8 largeurs, 0 débordement, CLS 0, LCP mobile ~1 s ; un message de transition intermittent (R3-1).

## Vérification des corrections de REVISION-2

| id | état | preuve |
|---|---|---|
| R2-1 en-tête mobile | corrigé | 5 pages à 320, 360, 390, 760 px, `scrollY` ~600 : en-tête 0-64, logo et « Réserver » (13-52) entiers, nav basse sortie de l'écran, `scrollWidth` égal à la fenêtre ; à 761, 800, 1024, 1440 la nav est dans l'en-tête ; une seule nav affichée ; planches QA `m-02` à `m-06` |
| R2-2 chronologie numérotée | corrigé (reste un F3) | `maison/` : numéros absents du texte rendu, losanges vides à 320, 390 et 761 px |
| R2-3 logo flou | corrigé | `naturalWidth` 260 pour 86 px (1440) et 72 px (390) |
| R2-4 ordre clavier mobile | corrigé | 390 : évitement, logo, Réserver, La carte, La maison, Infos ; focus visible, non rogné |

## Findings

Aucun F0, F1 ni F2.

### F3 finition

- **R3-1** · Message navigateur intermittent « Transition was aborted because of invalid state. ViewTransition opt-in disabled » (`src/styles/motion.css:75-77`). Vu une fois par le QA (accueil bureau), reproduit 2 fois sur environ 150 navigations de test normales (1/6, 1/14, puis 0/45, 0/45, 0/32). Page d'arrivée affichée, titres non voilés ; seule la transition est abandonnée. Classé F3 car aucun effet pour le visiteur et aucun script du site n'est en cause : c'est un jugement, une lecture stricte de « 0 erreur console » donnerait A_CORRIGER. Piste non prouvée : déclarer `@view-transition` dans un `<style>` en ligne du `<head>` (`Base.astro`).
- **R3-2** · « Le parcours du chef » place encore la reprise (2010) avant l'école, en escalier : la suite peut se lire comme chronologique. Demander la date de la formation au client.
- **R2-5** · JSON-LD sans `openingHoursSpecification` (plages à confirmer dans `donnees.json`).
- **F3-1** · Espaces sécables avant « € », « : », « ? » ou après « ½ » (3 sur l'accueil, 10 sur la carte).
- **F3-2** · Image OG de l'accueil en police de repli (`dist/le-54/raw-skills/og/accueil.jpg` ouverte).
- **F3-3** · Carte à 390 px : sommet du premier losange de « Quelques assiettes » rogné (planche carte `m-04`).
- **F3-4** · Répétitions : jours fériés deux fois sur les infos, allergies sur carte et maison.
- **F3-5** · « garniture estivale » en janvier : à confirmer par le client.
- **F3-6** · Tableau des jours sans légende visible pour les losanges pleins et vides.

## Ce qui est bien (à ne pas casser)

1. La signature losange, pinceau et doré, et les jonctions en pointe.
2. La carte, fidèle au dossier et lisible à 320 et 390 px ; le mardi, le mercredi et le lundi « Appelez-nous » sans invention.
3. Le socle : 0 violation axe, un seul `h1`, `noindex`, mention et logo KYW sur les 5 pages, liens internes en 200.

## Méthode et hypothèses

- Build non relancé : QA-revue3 (exit 0) ; `dist/` postérieur à `src/`, captures postérieures à `dist/`.
- Mesures maison : 5 pages (dont `404.html`) x 320, 360, 390, 760, 761, 800, 1024, 1440 px, axe à deux positions.
- La violation axe et la cible 128x20 de la « 404 » du QA viennent de la 404 racine de `dist/` ; `404.html` du site : 0 violation. Le WARN « no sitemap » est faux (`sitemap-0.xml` présent).
- Liens externes non testés.
