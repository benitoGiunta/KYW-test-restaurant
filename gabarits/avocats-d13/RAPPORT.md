# Rapport · avocats-d13

Concept : neuf matières d'un même cabinet sur un panneau publicitaire à lamelles prismatiques, une bascule par cran.

## QA (phase 3)
- Audit : 0 FAIL, 85 WARN (surtout des phrases répétées entre pages, textes du client ; 1 titre de 85 caractères ; robots.txt et sitemap non vus car servis sous le sous-chemin).
- Accueil et fiche avocats : 0 erreur console, axe sans violation sérieuse, pas de débordement, CLS <= 0,007, LCP mobile 1,0 à 1,5 s. Autres pages : couvertes par l'audit, non recapturées.
- Corrigé : copies des lamelles (attribut de test en double qui faisait échouer la capture de l'accueil), voie réservée pour la pastille sur les chapitres intérieurs (vérifié à 1440 et 1024), fond sombre résiduel du portrait Bayet, `og.jpg`.
- FPS au défilement de l'accueil en rendu logiciel : 47 en bureau, 43 au téléphone bridé (pire image 167 ms) ; à vérifier sur un appareil réel.

## Données d'exemple
Voir `placeholders` dans `site.ts` (fondation, langues, coordonnées géographiques, numéro d'urgence, langues, titres et e-mails d'avocats, documents et étapes du rendez-vous).

## Ce qui manque
Photos de deux avocates (initiales), portrait van Helleputte en basse définition (125 x 162 px), envoi réel du rendez-vous.

## Leçons structurelles
Une signature qui clone le contenu doit retirer des copies les id, tabindex et attributs posés après coup. Une pastille fixe a besoin d'une voie réservée sur toutes les pages, pas seulement l'accueil.
