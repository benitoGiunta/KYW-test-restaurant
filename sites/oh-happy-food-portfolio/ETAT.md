# ETAT : oh-happy-food portfolio, phase 1 sur 3 (30/11/2026)

## Fait
- Gabarit cahier copié et adapté (DESIGN.md : matrice et décisions). Build OK (`scripts/q.sh ohf-build node scripts/build-site.mjs sites/oh-happy-food-portfolio`), 7 pages : /, /ateliers/, /partenaires/, /gwen/, /contact/, /traiteur/, 404.
- Contenu dans `src/data/site.ts` : uniquement des faits du dossier ; rien d'inventé (avis, horaires, e-mail, producteurs absents).
- Photos WebP (23), logo, favicon, OG ; noindex et mention KYW présents (KywFooter).

## Reste (phases 2 et 3)
- Animations : vérifier les tracés manuscrits (Caveat : « é », « € » non utilisé), tampon, timbres, carte postale avec le nouveau contenu.
- QA navigateur : shoot, audit, mobile 320/360/390, clics d'en-tête, bas de page en 1440, contraste du vert #2f6b2c sur papier.
- Tester le hero (polaroïd portrait 1280x1920 : hauteur à plafonner si trop haut), la page Gwen (une seule fiche), le mur de 6 timbres.
- Vérifier les `srcset`/dimensions, `.illu` inutiles, 404 sous base.
- Mettre à jour gabarits/UTILISATION.md (cahier : oh-happy-food), non fait (gabarits/ protégé).

## Décisions et hypothèses
- Pas un restaurant : « Réserver » devient « Contact », « Commander » devient « Traiteur » ; formulaire de démonstration renvoyant vers le formulaire du site actuel.
- E-mail gwen.evrard@gmail.com (le site affiche aussi gwen@ohhappyfood.be : à confirmer). Baseline « Cuisine douce, saine et gourmande » (texte du logo, à confirmer).
- Partenaires (3 noms lus sur logos) marqués « à confirmer ». Stage du 21-22 décembre 2026 : date réelle mais périssable (tampon de l'accueil).
- Prix inconnus affichés « à demander » ; seul tarif connu : teambuilding dès 75 € HTVA par personne.
- Pas de portrait de Gwen (identité non confirmée) : fiche avec initiale.
