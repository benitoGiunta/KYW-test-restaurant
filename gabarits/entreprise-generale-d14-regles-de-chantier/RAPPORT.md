# Rapport · d14-regles-de-chantier

Concept : le panneau de règles cloué à l'entrée du chantier, cinq engagements en très grands corps, sans effet.

## QA (phase 3, 22/12/2026)
- Cinq pages à 1440 et 390 px : 0 erreur console, 0 requête en échec, 0 débordement, axe 4.14 sans violation,
  clavier avec contour sur tous les arrêts, premier arrêt « Aller au contenu ».
- Mobile ralenti (CPU x4) : LCP de 0,9 à 1,1 s, CLS au plus 0,001.
- Audit de la capture : 0 FAIL ; WARN sitemap et robots dus au sous-chemin, description trop longue des services corrigée.
- Corrigé : deux `contentinfo` et contenu hors repère (pied et barre mobile), espace Coordonnées / Questions en mobile,
  `og.jpg` du socle remplacé, `apercu.png`.

## Placeholders
- Titres descriptifs des chantiers (étiquette « exemple »).
- Aide « TVA à 6 % » (étiquette « exemple », source officielle liée).

## Ce qui manque (à demander au client)
- Commune et date des chantiers, titres réels.
- Une preuve pour les règles 2, 4 et 5 ; un e-mail ou formulaire à confirmer.

## Leçons structurelles
- Un pied de page de gabarit ne doit pas être un `<footer>` : `KywFooter` en est déjà un (axe, deux `contentinfo`).
- Remplissage typographique au pixel : mesurer après chargement des polices, sous la ligne de flottaison seulement.
