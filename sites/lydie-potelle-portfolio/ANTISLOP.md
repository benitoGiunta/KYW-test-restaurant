# Anti-slop : lydie-potelle / portfolio (25/12/2026)

Impeccable 4.13.20 : avant 2 signalements (slop 0, quality 2, 2 distincts) ; après 1 (slop 0, quality 1, 1 distinct).
Build vert, contrôle métier 0 ALERTE, captures 1440/390 (accueil, À propos, Contact) sans débordement. Aucune boucle sans fin (gsap.ticker : Lenis et chargeur seulement).

Fichiers de src touchés : data/site.ts, pages/a-propos.astro, pages/contact.astro, styles/base.css.
UI : flèche « → » au survol des rangs retirée (filet conservé) ; interligne de `.citation` 1,25 → 1,3.
Gardés : low-contrast « :hover » (faux positif vérifié au navigateur : remplissage en dégradé sur le bouton) ; panneau à points, capitales d'affichage, ombre 2 px du panneau (signature et DA) ; flèches précédent/suivant (contrôles) ; récit de parcours d'À propos (voix de l'avocate).

| fichier | avant (mot pour mot) | après |
|---|---|---|
| site.ts | du barreau de Namur passionnée par le droit et spécialement le droit des assurances, la responsabilité, la circulation routière et les dommages corporels. | du barreau de Namur, en droit des assurances, responsabilité, circulation routière et dommages corporels. |
| site.ts | Je suis là pour enquêter, analyser les preuves et établir clairement qui est responsable dans des situations diverses, comme les accidents, les affaires de construction ou les cas de responsabilité médicale. | Mon rôle est d’enquêter, d’analyser les preuves et d’établir qui est responsable, dans les accidents, les affaires de construction ou les cas de responsabilité médicale. |
| site.ts | Démarches à la suite d’un jugement de condamnation. (texte du message) | Je peux également vous guider concernant les démarches à réaliser à la suite d’un jugement de condamnation. (mots du cabinet) |
| site.ts | Élaboration de contrats, représentation en cas de litige, malfaçons. | Mon rôle englobe notamment l’élaboration de contrats, la représentation en cas de litige et les malfaçons. |
| site.ts | Victime ou responsable, de la déclaration de sinistre à l’indemnisation. | Que vous soyez victime ou responsable, je vous guide depuis la déclaration de sinistre jusqu’à l’indemnisation. |
| site.ts | Je m’efforce de fournir une assistance complète et dévouée pour aider mes clients à surmonter leurs défis juridiques. | Je m’efforce de fournir à mes clients une assistance complète et dévouée. |
| site.ts | La confiance mutuelle est au cœur de la relation avec mes clients. Ils peuvent compter sur… | Mes clients peuvent compter sur… |
| site.ts | L’écoute attentive est fondamentale dans ma pratique. Je prends le temps d’entendre les préoccupations de mes clients, de comprendre leurs besoins et de… | Je prends le temps de comprendre les besoins de mes clients et de… |
| a-propos.astro | Mon parcours m’a amenée à effectuer un stage au sein du cabinet Derenne & Associés, à Namur, où j’ai pu acquérir une expérience pratique. | J’ai effectué un stage au cabinet Derenne & Associés, à Namur. |
| a-propos.astro | L’écoute attentive est fondamentale dans ma pratique. (bloc « Écouter d’abord ») | Je prends le temps d’entendre les préoccupations de mes clients. |
| contact.astro | Nous joindre (panneau) | Me joindre |
| contact.astro | Joindre (titre) | Téléphone et e-mail |
