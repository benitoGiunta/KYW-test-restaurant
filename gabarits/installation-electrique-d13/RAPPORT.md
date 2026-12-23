# Rapport d13 « Câble à la borne »

**Concept** : une borne, c'est d'abord un câble depuis le tableau ; le site suit ce câble jusqu'au parking.

**QA (23/12/2026)** : audit 0 FAIL (agent captures), 0 erreur console ni débordement sur les 12 pages à 1440, 1024, 390 et 360, CLS sous 0,05, LCP mobile 1,46 s à l'accueil, liens des cartes visibles au clavier dans la scène épinglée. Corrigé ensuite : contraste de la note KYW (404), tiret des horaires, fondu au bord du menu mobile, lien d'évitement, `og.jpg` et favicon propres au gabarit. L'audit complet n'a pas été relancé après ces retouches.

**Placeholders** : certifications et agréments (« à confirmer », pastille « illustratif »), schémas de la mise en main, étiquettes d'exemple signalées dans `site.ts`.

**Manque** : organisme et numéros d'agrément ; photos d'un même chantier (tableau, parking et borne viennent de chantiers différents, légende conservée) ; captures réelles de l'application.

**Leçon structurelle** : une scène épinglée bornée par la fenêtre demande un seuil en largeur et en hauteur (1200 x 790), avec repli en colonne en dessous.
