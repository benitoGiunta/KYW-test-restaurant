# Fiche · Enveloppe tracée (d12-maison-thermique)

## Pour qui
- Segments : rénovation énergétique, rénovation globale. Gamme G2.
- Parcours : demande de devis composée par postes (principal), puis vitrine et appel téléphonique.
- Convient à un entrepreneur dont l'offre se découpe en quelques couches désignables d'une maison (toiture, murs, sols, combles).

## Sections
- Accueil : coupe de maison et quatre cases (ouverture), un bloc par poste (résumé, inclus, photos ou vignette de coupe), TVA à taux réduit, demande de devis.
- Pages : postes, TVA et démarches, réalisations, devis, 404 (coupe sans trait).

## Composants
`Coupe` (SVG tracé), `CasesPostes` (choix partagé entre pages, `lib/postes.ts`), `Ajouter`, `BlocDevis`, `FormDevis`, `Photo`, `Exemple` (étiquette), `Header`, `Footer` (+ `@kyw/footer`), `motion/trace.ts`.

## Limites
- La coupe est dessinée pour quatre postes fixes (maison à deux pentes et annexe à toit plat) : un autre découpage demande de redessiner `Coupe.astro` et de revoir `PosteId`.
- Le formulaire n'a pas de serveur : il prépare un e-mail dans la messagerie du visiteur.
- Aucun gain énergétique, aucune classe PEB, aucun prix.
- Peu de photos : le gabarit repose sur le dessin ; un client riche en chantiers sera mieux servi par un gabarit à galerie.

## Données exigées (`src/data/site.ts`)
Nom, forme, BCE et TVA, adresse, téléphone, e-mail, heures de bureau ; les quatre postes (résumé, détail, inclus) ; photos légendées avec les postes visibles ; zone ; information TVA ou primes avec lien officiel.
