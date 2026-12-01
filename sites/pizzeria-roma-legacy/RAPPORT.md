# Pizzeria Roma · variante legacy · 01/12/2026

QA phase 3 (test) : QA-build.md absent (pas de captures de l'agent « captures ») ; sweep sloplint --render lancé ici (7 URL, dist servi port 4400, 35 planches dans `.hallmark/shots/`), planches home et menu lues, livraison recadrée.

## 1. Approche conservée vs site d'origine
Ordre des sections, textes et prix gardés (waive 8) ; nouveau : thème Vellum (parchemin, blackletter), masthead à double filet, carte à barre d'ancres, photos du client.

## 2. Axes traités
Voir AUDIT.md et DESIGN.md (phases 1 et 2) : nav, formulaire, carte, états, impression.

## 3. Résultat sloplint
Avant : 55 FAIL, 14 REFLEX. Après : 0 FAIL, 0 REFLEX, 20 waived, 14 WARN, 12 NOTE. Kept : `kept: nothing recorded` (câblage manuel, voir leçons) ; 3 corrections de coquilles consignées (Raffaele Esposito, chair de saucisse, olives noires). Build : 8 pages, noindex, mention et kyw-signature vérifiés par grep.

Corrigé en phase 3 :
- Fiche carte : photo du tagliere avec deux bandes blanches (fichier source) et bande grise en bas : recadrée à 722x616.
- Livraison : section « zones » mince (61 % de large) et filet de h3 tronqué à 40ch : h2 au-dessus, `max-width: none`.
- Carte : écarts entre sections 105 et 93 px portés à `--section-gap` (REFLEX 59).
- Waivers 44c, 79, 71, 77 avec preuve en tête de page.css.
- Faux positif écarté : « Boissons » souligné dans la barre d'ancres sur capture, absent au chargement (mesuré : aucun `aria-current` au chargement, « Pizzas » après défilement).

## 4. Reviews
Hero review et finish review : auto-notation `self` (pas d'outil sous-agent). Jury non lancé. Ce que l'ancien site faisait mieux : rien de mesurable ; garde le ton direct de la livraison.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| E-mail | contactez-nous | absent | e-mail réel du client |
| Avis, note | accueil | non repris (`null`) | avis vérifiés |
| Parking | contactez-nous | non affirmé | à confirmer |
| Formulaire | contactez-nous | `data-endpoint=""`, message « Rien n’a été envoyé » | endpoint réel |
| Pages évènements, services en ligne | — | non affichés | à confirmer |
Slots `.fill` : aucun slot vide.

## 6. Demande de matériel
Photo qui manque le plus : la salle remplie ou la façade de jour (la page Sur place n'a que le comptoir et la salle vide). Pizza 50 cm à côté d'un couvert pour montrer la taille (carte, 1600x1000 mini).

## 7. Leçons
Une ligne dans data/usage/test-3/lecons-proposees/pizzeria-roma.md.
