# ETAT pho-bo-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit affiche copié, adapté ; DESIGN.md ; contenu réel (carte 40 articles, horaires, adresse, téléphone, paiements) ; 6 pages ; build OK (`dist/pho-bo/portfolio/`, noindex et mention maquette présentes).
- Photos converties (WebP, public/photos), logos copiés, og.jpg et favicon refaits.

## Reste (phases 2 et 3)
- Aucune capture ni QA navigateur faite : vérifier la pile `.plat` (positions absolues, 5 images) au desktop/mobile, `data-claque` et débordements du bento avec photos, galerie (fonds détourés), plan SVG (texte « RUE DU PRÉSIDENT » hors cadre ?), contraste de l'aplat rouge #c8102e.
- Header : le nom est en texte ; logo-img (`.logo-img`) prévu en CSS mais non utilisé.
- Pastille « ouvert » : repli texte posé, logique des horaires inchangée (à tester avec page.clock).
- Mini-script Playwright (clics en-tête, bas de page 1440) exigé par le prompt.
- RAPPORT.md, `pnpm index`, commit de dist.

## Décisions / hypothèses
- Rouge #c8102e (déduit de « rouge cerise » ; non mesuré sur le logo).
- E-mail `null` (celui du site est personnel) : rien d'affiché.
- Texte « La maison » illustratif (marqué) ; aucun avis, équipe ni réseau inventé.
- Routes renommées : /reservation/ devient /commander/, /histoire/ devient /la-maison/.
- Phở S1/S2 : « Bœuf charale numéro 1 de France » du site non repris (affirmation commerciale, orthographe douteuse).
- `gabarits/UTILISATION.md` non touché (consigne) : à compléter (affiche : pho-bo).
