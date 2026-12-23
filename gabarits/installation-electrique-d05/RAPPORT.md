# Rapport d05 « Ligne de lumière » (23/12/2026)

**Concept** : le site se comporte comme un ruban LED, une ligne ambrée relie les vrais points de lumière des photos.

## Contrôles (phase 3)
- Audit : 0 FAIL, 5 WARN (tarifs répétés sur `/services/`, robots.txt et sitemap cherchés à la racine du domaine).
- Axe (accueil, éclairage, conformité, 404 ; 1440 et 390) : aucune violation sérieuse. 0 erreur de page.
- LCP mobile bridé (1,6 Mbit/s, processeur x4) : 1,7 s. CLS <= 0,001 (capture QA).
- 1440, 1280, 1024, 390, 360 : aucun débordement ; premier focus « Aller au contenu » ; rangée au clavier ; transition.

## Corrigé
- Contraste du mot « lumière » en pied (décor passé en pseudo-élément).
- Photo mobile d'ouverture recompressée (LCP) ; méta-descriptions ramenées entre 50 et 160 caractères.
- La violation « 404 » de la capture QA venait de la page 404 du serveur local, pas de `404.html`.

## Placeholders
Champs listés dans `nonProuves` (`src/data/site.ts`) : slogan, rayon de zone, plages et frais d'urgence, délais,
certifications, entre autres. Seule l'applique TEKNA est nommée par le site du client ; années et communes des
chantiers inconnues sauf Annevoie ; garantie publiée pour le câblage structuré seulement.

## Ce qui manque
Certifications et avis réels, photos de chantiers de nuit supplémentaires, envoi réel du formulaire.

## Leçons structurelles
- Une signature posée sur les photos lie le contenu au gabarit : prévoir le relevé des points à chaque adaptation.
- Un mot décoratif très peu contrasté se place en pseudo-élément, sinon axe le compte comme texte.
- Pour vérifier la 404 en local, ouvrir `404.html` du gabarit : une URL inconnue sert la page du serveur.
