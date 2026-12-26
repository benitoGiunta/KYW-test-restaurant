# Jury final3 — entreprise-generale-v3-d03 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.48 < 7.2","3 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.48,"notes":{"design":6.1,"usabilite":7.3,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne, du gros œuvre aux finitions.","services":"Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture, isolation et façade, aménagements intérieurs, aménagements extérieurs : les six sont visibles sans défiler à 1440×900 et 1366×768.","contact":"Téléphone 0479 25 26 16 et « Demander un devis » dans l'en-tête, plus « Demander un devis » sous le titre.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":7.5,"creativite":7}},"signature_image_fixe":"partielle"}
```

## Corrections

| Niveau | Nature | Correction |
| --- | --- | --- |
| F2 | design | Accueil : aucune ligne de la table n'est ouverte au chargement, contrairement au cahier. La signature reste invisible avant un clic (planches accueil-haut-*). Conflit cahier / R10 déjà arbitré en révision 2. |
| F2 | design | Registre des réalisations à 1440 : les intitulés de colonnes « Réalisation » et « Service » sont traversés par le filet du tableau (registre-1440). |
| F2 | contenu | R11 : des légendes de galerie des fiches décrivent l'image (« Une porte d'entrée encadrée de pierre, des baies en retrait… », « La façade en cours d'isolation, deux ouvriers au travail », « Le carrelage foncé et la mosaïque… »). Les supprimer, ou dire une information utile au client. |
| F2 | contenu | Fiche « Transformation d'un bâtiment en pierre » : « devient habitable » affirme un usage absent des données (photos du chantier en cours). Retirer. |
| F2 | technique | « Préparer l'e-mail » n'envoie rien par lui-même : sans messagerie, la demande est perdue. L'écran le dit honnêtement et la décision relève du socle Formulaire.astro / de la mise en production. Classé F1 aux passes précédentes, ramené en F2. |
| F3 | design | Fiche Combles aménagés : galerie de trois vues minuscules et sombres. |
| F3 | design | Page service intérieur : rangée de chantiers à deux cartes avec un tiers vide. Accueil : section « Qui conduit vos travaux » très clairsemée. |
| F3 | design | Vignette « Aménager » peu lisible. Variantes de signature du cahier non reprises en pages intérieures (lignes du registre qui ne s'écartent pas, pas de colonne « Type »). |
| F3 | design | Formulaire : messages d'erreur mécaniques (« Ce champ est obligatoire : nom. »), composant du socle. |
| F3 | usabilite | Accueil à 390 : à côté de « + Détail », la flèche seule ne dit pas qu'elle mène à la page du service. |
| F3 | contenu | 12 pages sous 250 mots (page-pauvre) : matière à demander au client, ne rien inventer. |
| F1 | technique | registre-1440.jpg et interaction-registre-filtre-1440.jpg : le filet horizontal barre les en-têtes « Réalisation » et « Service », collés sous les filtres. Placer les en-têtes au-dessus du filet, avec de l'air. |
| F1 | design | accueil-haut-1440x900.jpg et accueil-haut-1280x720.jpg : le premier écran est un tableau de texte, avec trois vignettes d'environ 188×94 px qui ne montrent presque rien. Donner aux photos une taille qui porte l'écran (colonne plus large ou photo dominante), en gardant les six services visibles. |
| F2 | usabilite | accueil-haut-1440x900.jpg : « + Détail » et « Voir le service » se disputent chaque ligne (douze commandes répétées). Garder un seul geste apparent par ligne : le titre mène à la page, un signe discret déplie, sans le mot « Détail ». |
| F2 | design | planche-realisations-abords-pierre-bleue-normal-pleine.jpg, -garage-et-piscine-, -annexe-brique-foncee- et planche-services-renovation-normal-pleine.jpg : à 768, la photo de tête s'arrête avant le bord droit ; à 390 et 360, les photos « Du terrain à la dalle » de garage-et-piscine aussi. Les mettre à la largeur de la colonne. |
| F2 | contenu | registre-1440.jpg : le filtre n'a que cinq services (« Toiture, isolation et façade » manque), avec des libellés abrégés et dans un autre ordre que l'accueil. Ajouter le service avec un chantier rattaché et reprendre les noms et l'ordre. |
| F2 | design | accueil-equipe-1440.jpg et accueil-equipe-1024.jpg : grand bloc sombre sans photo, textes empilés avec un trou au milieu, moitié droite vide. Ajouter une photo d'Eric Depasse ou de l'équipe sur chantier, ou resserrer en une seule composition. |
| F2 | contenu | controle.json (page-pauvre), page-fiche-combles-1440.jpg et page-fiche-bain-1440.jpg : 159 à 198 mots par fiche. Ajouter commune, année ou durée, point de départ, difficulté et résultat, à partir de faits confirmés par le client. |
| F2 | contenu | page-service-neuve-1440.jpg et page-service-interieur-1440.jpg : « Comment se passe le chantier » est identique d'une page à l'autre et « Questions sur ce service » n'a qu'une question. Écrire des étapes propres à chaque service et deux ou trois vraies questions, ou retirer la section. |
| F2 | usabilite | formulaire-envoi-1440.jpg et formulaire-envoi-390.jpg : le formulaire prépare seulement un e-mail que le visiteur doit encore envoyer. Prévoir un envoi direct à la mise en production. |
| F3 | design | interaction-ligne3-ouverte-1440x900.jpg et signature-100.jpg : la ligne ouverte étire la colonne de gauche, laisse un vide sous la vignette et chasse la famille « Aménager » hors écran. Réduire la hauteur du volet ou détacher les vignettes des lignes. |
| F3 | design | page-fiche-combles-1440.jpg : photo de tête très sombre et rangée de photos arrêtée aux trois quarts de la largeur. Éclaircir et remplir la largeur. |
| F3 | usabilite | accueil-haut-390.jpg : le nom passe sur deux lignes et le héros avec ses deux boutons repousse la moitié des services. Retirer le second bouton ou compacter le héros. |
| F3 | contenu | page-service-interieur-1440.jpg et planche-services-toiture-facade-normal-pleine.jpg : légendes d'un ou deux mots (« Isoler »), en petit gris. Décrire ce que montre la photo. |
| F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
