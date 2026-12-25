# ETAT · strepenne-avocat-portfolio · construction-3 (phase 3 sur 3, terminée)

## Fait (phase 1)
- Gabarit d14 copié et réduit ; contenu dans `src/data/site.ts` (faits du dossier seuls).
- Pages : accueil, matières, cabinet, contact (rendez-vous), mentions, 404.

## Fait (phase 2)
- Mouvement : intro de la fourche (CSS), route des pages intérieures, sommaire à jalons (matières, contact), route
  verticale qui suit le défilement sur la page Matières, traits des secteurs dessinés à l'entrée, rideau de transition.
- Interactions et états : choix d'une voie (voie de l'URL reprise au chargement, « Revoir les deux voies » rend le
  focus et nettoie l'URL), menu mobile (libellé Fermer, Échap, clic dehors), barre de rendez-vous rangée devant le
  formulaire, formulaire (champs obligatoires dits, erreur visible, message après préparation de l'e-mail).
- Corrections : ancres de la même page (Lenis `anchors: false`), ancre après navigation, retour arrière, menu sans JS,
  en-tête à 320 px, accroche à 768 px, tronc continu des bandes mobiles.
- Build OK. Contrôle métier : seules alertes « préférentiel » (fiche annuaire de Me Strepenne : justifiées). Grep § 9 :
  seuls `%` de l'URL Google Maps encodée (faux positif).
- Vérifié au navigateur : aucun débordement (320 à 1440), Maj+Tab à 390 et 900 (matières, contact), mouvement réduit et
  sans JS (rien de caché), envoi « Zoé & fils » encodé, aucune erreur console dans les parcours testés.

## Fait (phase 3, QA)
- Planches lues ; Cabinet, Contact, Mentions, 404 capturées (320 à 1440). Corrigé : route en petit carré au téléphone
  (pages sans jalons), alignement et intertitres des Mentions. Rebuild, contrôle métier OK. `RAPPORT.md` écrit.

## Reste
- Rien pour la construction. Points à vérifier par le cabinet : voir `RAPPORT.md`.

## Décisions
- Ville « Namur » (BCE, site) ; barreau écrit tel quel : « Barreau de Bruxelles (Francophone) » (annuaire), jamais
  « barreau de Namur ».
- « avocat fiscaliste » : mot du cabinet ; aucun « spécialiste » ; « expertise » non repris ; citation resserrée.
- Textes sur impôts directs / indirects : information générale de droit belge, sans engagement du cabinet.
- Paragraphe honoraires général (déontologie § 5) sur la page Contact, sans montant ni aide juridique.
- `donnees.json` non modifié. Ligne ajoutée à `data/avocats/UTILISATION-gabarits.md` (fichier partagé, non commitée).

## Pièges
- Mesures : `serve.mjs dist --port 4895`, serveur lancé et arrêté dans le même script.
