# Rapport · entreprise-generale-v3-d12

Concept : une suite de tirages grand format ; la bande de service au centre de l'écran s'agrandit et livre son résumé et son lien.

## Contrôle (`qa/controle-heros.json`)
0 FAIL, 14 WARN, 20 pages (après la correction du héros). Captures : 800, 0 erreur (`qa/captures/`).

WARN justifiés :
- `cliche-metier` (13) : « devis gratuit » est un fait écrit dans les données du client (méthode et FAQ) ; le contrôle le reconnaît comme tel. Il n'est pas retiré.
- `phrases-copiees-accueil` (1, /contact/) : mentions du pied et du formulaire du socle, présentes aussi à l'accueil ; structurel.

## Corrections de la QA
- /services/ : la liste « Au programme » passait tout en minuscules (« epdm », « eternit », « wc ») ; seules les initiales de mots ordinaires le sont désormais.

## Vu aux planches
Accueil (héros en deux bandes, cinq largeurs) sans composition cassée ; les six cartes de réalisation ont leur image à 768. Fiche à séquence, page service, index, contact et 404 vus à l'étape précédente, inchangés depuis.

## Leçons
- Ne jamais passer une liste de prestations entière en `toLowerCase()` : les sigles et les marques y perdent leurs capitales.
