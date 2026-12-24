# d12 « Dix-huit mois »

## Concept Card
- Idée : après une vente avec PV négatif, l'acquéreur a 18 mois ; le site calcule ce qu'il en reste et dit quoi faire.
- Métaphore : le calendrier du frigo où l'on barre les mois.
- Signature : rangée de 18 cases pleines, « 18 mois » géant, champ « Date de l'acte de vente » ; les mois écoulés se barrent.
- Mécanique reprise partout (composant `Tete` / `Compte`) : cases = documents (avant-vente), services (dépannage),
  chantiers (réalisations), forfaits, champs du devis qui se remplissent, jours ouverts (contact), questions, communes,
  années de garantie, 18 cases barrées (404).
- Émotion : savoir combien de temps il reste et par où commencer. Verbe : décompter. M0 : aucune animation.

## Système
- Palette : blanc #FFFFFF, encre #111111, rouge #C42E2E (seulement « délai dépassé » et erreur), vert #1C7A4C (visite
  favorable), gris case #ECECEA, texte doux #54544F.
- Typo (Fontshare, auto-hébergée) : Clash Display 600/700 (-0.03em) titres et compte ; General Sans 400/500 texte.
- Grille 12 colonnes, mesure 90rem ; 18 colonnes de cases (bureau), 6 × 3 (mobile). Titre col. 1-6, champ col. 8-12.
- Radius 6 px. Aucune texture, aucune photo à l'ouverture.

## Mouvement (phase 2, décision écrite)
- M0 tenu : aucune entrée, aucun préchargeur, aucune transition de page, aucun mouvement au repos. Le premier écran est
  complet au premier rendu ; le résultat (nombre, légende, texte, boutons) change instantanément.
- Un seul geste, porteur du verbe « décompter » : à la saisie, chaque mois écoulé passe au gris puis se barre d'un trait
  diagonal découvert de gauche à droite (`clip-path` sur `.case::before`), en cascade de 32 ms par case (< 0,9 s pour 18).
  Délai dépassé : les traits passent au rouge. Reduced motion : aucune transition (état final direct).
- Légende du grand nombre (col. droite, filet encre au-dessus) : « à compter de l'acte de vente », « restants avant
  l'échéance », « le délai est dépassé ». Le corps du nombre se réduit par mesure si le texte déborde (« Dernier jour »).
- Mois en cours : filet + « en cours » sous la case (bureau), anneau intérieur blanc (mobile 6 × 3).
- États : boutons inversés au survol, enfoncés de 1 px à l'appui ; champs à bord encre au survol, contour 2 px au focus.
- 390 px : « 18 mois » reste à 26vw (30vw du cahier déborde : 392 px pour 358 disponibles).

## Wireframes
```
Accueil   [1][2][3]............................[18]
          18 mois
          PV négatif après un achat ?      | Date de l'acte [____]
          Hors vente, délai différent      | résultat (aria-live) + CTA
          --- Trois étapes : n° | titre, texte | dessin
          ░ rappel : mini-cases, titre, champ ░
          --- Documents (liste)            | Forfait (carte, 150 € HTVA)
          ███ Visite favorable (vert) ███
          --- 3 réalisations, avis · certifications · questions · ░ rappel ░ · pied + KYW
Intérieur [cases propres à la page]
          H1 + chapô                       | grand chiffre + légende
          --- sections (liste, cartes, fiches, formulaire)
390 px    cases 6 × 3, « 18 mois » 26vw, titre, ligne hors vente, champ date, puis étapes en liste.
```

## Test de généricité
Sans le nom restent le délai réel de 18 mois, les trois étapes et les documents publiés par le client, et son forfait
à partir de 150 € HTVA.
