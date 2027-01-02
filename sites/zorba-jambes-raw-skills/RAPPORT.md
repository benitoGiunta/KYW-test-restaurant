# Rapport QA : Le Zorba (Jambes), variante raw-skills

Site : accueil, carte, maison, venir, 404. Sortie : `dist/zorba-jambes/raw-skills/`. Build final : passe. Détail R1 à R22 : `CONTROLE.md`.

## Corrigé en phase 3
- Textes de 11 à 14 px passés à 15 px au minimum.
- Carte 1440 : la phrase d'accompagnement ne chevauche plus la photo.
- Mobile : sur-titres de l'accueil et de la maison sortis des photos.
- Maison : frise « Aujourd'hui » (au lieu de 2027), fenêtres moins vides, débordement à 768 px supprimé, voile net à côté de la photo de salle.
- Venir : libellés du plan lisibles et non coupés en mobile.

## Éléments absents, dits en formule client
- Avis et notes : non affichés.
- Ouvert ou fermé en ce moment, jours fériés : non affichés ; seuls les horaires habituels sont donnés.
- Taille maximale de table le soir et moyens de paiement : à demander par téléphone (absents des données, donc omis du site).

## Illustratif
- Plan d'accès stylisé (repère, pas une carte à l'échelle) avec lien vers le plan réel.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.

## Limites connues
- `audit.mjs` : meta description de l'accueil à 173 caractères ; robots.txt et sitemap signalés à tort ou hors périmètre sous la base.
- Lighthouse et capture sur iPhone réel non faits. Relecture orthographique visuelle, sans outil dédié.
- Socle D téléchargeable non utilisé (sobriété), voir ETAT.md.
