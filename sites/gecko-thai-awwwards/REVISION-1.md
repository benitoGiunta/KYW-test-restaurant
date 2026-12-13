# Révision 1 · Gecko Thai Kitchen (awwwards)

Aucun finding F0 dans REVUE-1. Passe ciblée : F1, F2 (F3 non traités).

| id | décision | changé (fichier) | vérification |
|---|---|---|---|
| F1-1 | corrigé | `src/motion/retrait.ts` (heure de Bruxelles via Intl, ouvert/fermé selon `creneauxMin` des deux adresses, retrait plafonné à la fermeture du créneau, sinon « Fermé, on rouvre <jour> à HH:MM ») ; `index.astro`, `reservation.astro` (`data-retrait-label`) | `page.clock` : sam 22 h 30, dim 15 h, mar 03 h, lun 12 h → « Fermé, on rouvre … » ; mar 12 h → 12:30 ; mer 18 h → 18:30, identique avec fuseau New York |
| F1-2 | corrigé | `index.astro` : `.choix__liste` en `tabindex="0"` + `aria-label` | axe 390 px : 0 violation sur 4 pages |
| F2-1 | corrigé | `Pied.astro` : `<footer>` en `<section aria-label="Adresses et horaires">` (footer du paquet KYW conservé) | axe 390 et 1440 : 0 violation (accueil, commander, carte, histoire) |
| F2-2 | corrigé | `site.ts` (valeurs, histoire), `index.astro` (note du hero) : formule du dossier ; « au wok à l'instant » et « à la commande » retirés | grep |
| F2-3 | corrigé | `reservation.astro` : « Allergique ou intolérant ? Signalez-le à la commande. » | grep |
| F2-4 | corrigé | `carte.json`, `carte.astro` : 37, 220, 222, 224, 225 ajoutés (prix Namur du dossier, « Non listé à la carte de Grez-Doiceau ») ; chapeau de l'accueil nuancé | 43 plats rendus, 5 numéros présents |

Hypothèses : ouvert = dans un créneau d'au moins une adresse ; description du 37 sans le « 2.50€ » de la source ; les Yam marqués piquants comme leur voisin de Grez-Doiceau.
Non fait : F3-1 à F3-7. Rebuild final via `scripts/q.sh` : OK (5 pages).
