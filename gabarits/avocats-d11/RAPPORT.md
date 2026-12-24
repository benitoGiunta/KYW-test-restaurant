# Rapport avocats-d11

Concept : le site parle comme un panneau autoroutier à messages variables, une situation à la fois, avec l'appel toujours à côté.

## QA (23/12/2026)
- Audit : 0 FAIL, 22 WARN (phrases répétées par construction, `robots.txt` et sitemap non détectés).
- Corrigé : tirets demi-cadratins des horaires, titres de plus de 70 caractères, description des mentions, CLS mobile de la page Matières (0,094 à 0, police 800 préchargée).
- Matières : 0 erreur console, axe sans violation, LCP mobile 1,1 s. 404 du gabarit : 0 violation, LCP mobile 1,3 s. La violation de contraste du premier passage venait de la 404 racine du dépôt (`dist/404.html`), servie par le serveur local pour une adresse inconnue.
- Accueil : mesures du passage de build (CLS 0, LCP mobile 1,05 s, clavier sans défaut).

## Placeholders
Étapes et documents du premier rendez-vous (marqués « exemple »), prix du forfait (« Prix non publié »), pas de permanence hors heures.

## Ce qui manque
Droits des photos du cabinet à confirmer, étapes et documents à valider, prix du forfait. Trame de points à vérifier sur un écran réel à DPR 1.

## Leçons structurelles
- Une trame par masque en `em` peut transformer É en Ë : marge haute sur les lignes et pas de trame fin.
- Précharger chaque graisse de titre visible au premier écran mobile, sinon le changement de police décale la page.
- Le serveur local répond par `dist/404.html` à toute adresse inconnue : auditer la 404 d'un gabarit par son fichier `404.html`.
