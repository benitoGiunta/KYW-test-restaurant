# Leçons : portfolio-socle

Intégré à la v3 le 25/12 : remappage original → recadrage, textes propres (notes de tri, forme juridique, rôle), formulaire replié, `telHref` et « [object Object] » corrigés dans le socle commun ; confrontation de la fiche aux données (rôle 05b, point 3). (3 leçons retirées de ce fichier.)
Intégré à la v4 le 27/12 : défauts du socle commun relevés par EG v3 (service d'une réalisation, `type` brut, page-pauvre des fiches, déroulé en une ligne, finition des images, chargeur qui perdait `nettete`) corrigés dans `gabarits/_socle-portfolio/` (README, « Ce que la v4 garantit »).


- 25/12 (EG v3) : le socle commun échoue au contrôle avec des données réelles (`page-pauvre` sur réalisations au texte
  d'une ligne), affiche `realisations[].type` brut et prend le service d'une réalisation sur sa première photo. Voir
  `gabarits/_socle-entreprise-generale-v3/README.md` (« Défauts du socle commun ») avant de repartir du socle commun.
- 26/12 (EG v3, correction collection) : `overflow-wrap: break-word` sur `body` (socle commun) coupait les titres en
  plein mot (« CONSTR/UCTION ») sans que le contrôle le voie. Le corps est en `overflow-wrap: normal; hyphens: manual`,
  `anywhere` seulement pour e-mails, téléphones et URL ; `controle-gabarit` a une règle WARN `mot-coupe`. Un titre trop
  long pour 360 px se règle par la taille (`min(…, Nvw)`), jamais par la coupure.
- 26/12 (EG v3) : la finition des images (cadre à ratio fixe, `cover`, galerie homogène, carte seule en large) se pose
  une fois au socle (`base.css` « Finition commune », `body[data-page]` posé par `Base.astro`) : 15 fiches réalisation
  écrites à la main avaient chacune leurs plafonds `max-width` par photo, d'où des galeries disparates.
