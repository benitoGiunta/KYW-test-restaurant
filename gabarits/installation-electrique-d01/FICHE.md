# Fiche · installation-electrique-d01 « Différentiel relevé »

## Pour qui
Électricien indépendant ou petite équipe qui vit du dépannage et de la remise en conformité. Segments : dépannage, rénovation et conformité. Gamme : populaire, accessible (G3). Parcours : appeler tout de suite (V3), puis demander un devis (V2). Ambiance franche, rassurante, concrète.

## Sections et pages
- Accueil : écran coupé (question, numéro, levier), puis photo rallumée, phrase, quatre forfaits, bandeau d'appel, garanties et conformité, questions.
- Dépannage (symptômes et consignes), services, tarifs, réalisations, conformité, certifications et garanties, zone d'intervention, FAQ, contact et devis, 404.
- Chaque page intérieure porte la scène (photo propre et levier « Couper le courant »).

## Composants
Scene et Levier (signature : glisser, clic, clavier ; état mémorisé pour la session), Forfaits, Faq, Appel, Barre (appel et devis en mobile), Header (navigation en deux rangées en mobile), Footer, Photo (WebP 640 / 960 / 1600).

## Données exigées
Nom, téléphone, adresse, TVA, horaires, forfaits avec prix de départ et contenu, services détaillés, photos de chantiers dont une d'ouverture qui montre un éclairage posé, questions fréquentes, communes desservies, garantie publiée. Tout se trouve dans `src/data/site.ts`.

## Limites
- Sans numéro de dépannage joignable, la signature n'a plus de sens : changer de gabarit.
- La photo d'ouverture doit montrer une lumière, sinon le rallumage ne se voit pas.
- Formulaire de démonstration : aucun envoi réel.
- En mobile, le premier écran de l'accueil montre le numéro tout en bas (801 px sur 844) ; sur un écran plus court, il faut défiler.
