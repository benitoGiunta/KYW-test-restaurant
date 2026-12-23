# Rapport avocats-d05

Concept : le cabinet est un point sur la carte, d'où une route part vers chaque juridiction où tombe un tampon de greffe.

## QA (phase 3)
- Sept pages mesurées (accueil, 404, une matière, avocats, rendez-vous, venir, honoraires) : 0 erreur console, 0 violation axe, aucun débordement, CLS 0, LCP mobile au plus 2,0 s, aucun focus invisible.
- Audit : 0 FAIL. Les WARN restants viennent des répétitions voulues (12 fiches de juridiction, matières par avocat) et du sitemap non vu sous la base.
- Ces mesures précèdent l'agrandissement du titre d'accueil et la reformulation des durées, contrôlés par l'audit et la capture d'aperçu à 1440 px.

## Corrigé
- Nom accessible des tampons de la carte aligné sur le texte visible.
- Tiret demi-cadratin des horaires (JSON-LD adapté), titre trop long de la fiche créances, phrases en double sur les fiches matières.
- Durées relatives du dossier (« plus de 30 ans », « plus de 90 années ») neutralisées ; elles se contredisaient, à confirmer par le client.
- Titre d'accueil agrandi en desktop, survol du nom du cabinet.

## Placeholders et manques
- Étapes et documents du rendez-vous : exemples marqués.
- Position exacte du cabinet à vérifier (distances indicatives).

## Leçons structurelles
- Un lien SVG à `aria-label` doit reprendre les textes visibles dans l'ordre du DOM, sinon axe le signale.
