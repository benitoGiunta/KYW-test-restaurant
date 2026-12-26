# Défauts communs : collection entreprise-generale-v3 (étape 7b, après les jurys p1 de d01 à d03)

## Corrigés au socle du métier et propagés aux 15 gabarits (15 builds OK)

| Défaut | Vu par | Correctif |
| --- | --- | --- |
| Engagements non confirmés (visite, démarches et permis, tour de fin, TVA), contraires à `a-demander-au-client.md` | d01 (F0, F1), d03 (F3) ; `exemples.json` identique partout | `exemples.json` et textes en dur réécrits en conseils adressés au visiteur ; titres de questions alignés |
| « Étape N sur M » et compteurs de vues | d01, d02, d03 | `Deroule.astro`, `Sequence.astro` ; légendes d01 et d14 : état seul |
| « Précédent » / « Suivant » grisés sans rien à faire défiler | d01, d03 | `RangeeRealisations.astro` : boutons masqués |
| « Ouvrir l'e-mail » coulé dans la phrase ; bouton « Envoyer » qui n'envoie rien | d02 (F1), d03 (F1) | `Formulaire.astro` : bouton sur sa ligne, libellé « Préparer… » |
| Boutons radio natifs sur les filtres | d02, d03 (12 gabarits) | radio masqué (clavier conservé), filtre coché souligné |
| Couverture salle de bain = gros plan de douche | d01, d03 | `charger.ts` et couvertures en dur : `sanitaire-08` |
| Alt « même type de bâtiment », « grange rénovée » sur un chantier en cours | d03, d02 | `donnees.json`, `actifs.json` (source, socle, gabarits) |
| Chapeau qui décrit la page ou compte les chantiers sur `/realisations/` | d01, d02, d03 | second paragraphe retiré (d01, d02, d07, d12, d15) |

Socle du métier seul : lien « Voir le service … » sur la fiche (sinon `page-pauvre` à 99 mots une fois les compteurs
retirés). Socle : 0 FAIL. Contrôle après propagation : d01, d08 et d15 à 0 FAIL (les 12 autres non repassés ; aucune de
leurs pages n'est passée sous 100 mots). Filtres, rangées et formulaire vérifiés au navigateur sur les 15.
Les captures et les jurys p1 précèdent ces correctifs.

## Pour les réviseurs (règles v3, liées aux compositions, non corrigées ici)

- R8 site cru (d01, d02, d03) et R2 écrans chargés (d01, d02, d03) : F1 / F2 à traiter gabarit par gabarit.
- R12 et R1, services peu lisibles au premier écran (d02, d03) : F1.

## Non traités

- d03 (F3) : le menu mobile ne liste pas les six services (`EnTete.astro` du socle).
- d01 (F2) : « Chantiers de ce type » filtre sur les photos et non sur `serviceDe()` (`services/[id].astro`).
- d03 (F3) : logo KYW absent de deux captures du contact, non vérifié.

## Défauts du socle commun (`gabarits/_socle-portfolio/`, non modifié, pour la session mère)

- `components/Deroule.astro`, `Sequence.astro` : retirer le paragraphe « Étape N sur M » (la liste `ol` porte l'ordre).
- `components/RangeeRealisations.astro` : masquer les boutons quand `scrollWidth - clientWidth <= 2`, avec `ResizeObserver`.
- `components/Formulaire.astro` : sortir `.formulaire__mailto` du paragraphe ; refuser un libellé « Envoyer… » sans envoi réel.
- `pages/realisations/index.astro` : filtres à radio masqué et état coché visible.
- `components/EnTete.astro` : sous-liste des services dans le panneau mobile.

## Méthode (rôle 01b)

`exemples.json` ne doit porter aucun engagement ni démarche que `a-demander-au-client.md` laisse sans réponse : la
matière se rédige en conseil au visiteur, jamais en « nous faisons avec vous ».
