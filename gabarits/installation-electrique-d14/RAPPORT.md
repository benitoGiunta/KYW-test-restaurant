# Rapport d14 « Tableau ouvert »

Concept : le site ouvre le tableau du client comme une notice, organe par organe, sur sa vraie photo.

## Placeholders et incertitudes
- Certifications et agréments : « à confirmer », marqués illustratifs.
- Rôle des contacteurs K1 et K2 inconnu (phrase générique) ; aucun calibre ni valeur en mA.
- Formulaire de devis de démonstration, sans envoi.
- Accord du client requis pour les photos hors maquette.

## Ce qui manque
Calibres et affectation des circuits, certifications, rôle réel des contacteurs.

## QA (phase 3)
- Audit : 0 FAIL, 3 WARN (prix répété sur les tarifs ; robots.txt et sitemap cherchés au sous-chemin).
- LCP mobile de l'accueil : 5,6 s puis 1,4 s ; desktop 2,2 s ; CLS 0,004 au plus. Zone : 1,2 s mobile.
- 13 pages de 360 à 1440 px : aucun débordement horizontal, aucune erreur console. Axe (390 et 1440) : seul défaut, un second repère contentinfo, corrigé.
- Zone : étiquettes du plan désempilées.
- Reste connu : en mouvement réduit sur desktop, la photo HD remplace la 960 px vers 1,8 s ; sur mobile, la HD ne se charge qu'au premier geste (vue un peu douce avant).
- La 404 servie par `serve.mjs` est celle de la racine `dist/` (contraste du pied KYW), pas celle du gabarit.

## Leçons
Un échange différé de `sizes` vers une image plus grande crée un nouveau candidat LCP : le déclencher au premier geste sur mobile.
