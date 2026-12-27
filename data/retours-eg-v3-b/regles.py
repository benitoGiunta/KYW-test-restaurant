"""Rattache chaque problème de l'inventaire (d01..d15/modifs.json) à une règle générale H01..H12
par mots-clés, écrit generales.json (format de la page) et un récapitulatif.
Usage : python3 data/retours-eg-v3-b/regles.py
"""
import json, os, re

BASE = os.path.dirname(os.path.abspath(__file__))

REGLES = [
 ("H01", "Les règles qui comptent bloquent la livraison au lieu d'avertir",
  "Les défauts relevés sur ce lot étaient presque tous déjà interdits par les règles v4 : déroulé générique, en-tête mobile, échelle des titres, photos agrandies, filtres sur deux lignes. Ils sont restés parce que le contrôle ne fait qu'avertir. Les contrôles qui portent une règle validée par le propriétaire deviennent bloquants (FAIL), et un gabarit n'est livré qu'à 0 FAIL. Une correction n'est déclarée faite qu'après une mesure ou une capture qui le prouve sur le build réel. Le serveur local doit reproduire l'hébergement (page 404 propre à chaque site sous son dossier) : 7 faux constats de « 404 générique » venaient de ce seul écart.",
  "controle-gabarit (passage de WARN à FAIL), rôles 06, 08 et 10 (preuve obligatoire)",
  [r"404", r"signaler"]),
 ("H02", "Un composant commun se corrige une fois au socle et se propage, jamais 15 fois à la main",
  "Le même défaut se répète d'un site à l'autre parce que chaque gabarit porte sa propre copie des composants communs (déroulé, en-tête, filtres, page Services, rangées de cartes, logotype). Ces composants vivent au socle ; un gabarit ne les recopie que pour les habiller (classes, jetons), et un script les repropage après chaque correction du socle. La revue de collection compte les défauts communs et les renvoie au socle.",
  "rôle 05b (composants non recopiés), outil de propagation du socle vers les gabarits, rôle 07b",
  [r"d[ée]roul", r"[ée]change ?· ?devis", r"logotype", r"nom (de l'entreprise|en vrai)", r"en-t[êe]te"]),
 ("H03", "Une correction ne détruit jamais la signature ni une demande explicite du propriétaire",
  "Plusieurs corrections ont fait perdre l'idée du site (le seuil de « Dedans, dehors », l'effet des bandes), et l'avance automatique demandée par le propriétaire a été retirée en révision. Toute correction est comparée au cahier avant/après : si la signature ou une décision du propriétaire disparaît, la correction est refusée. Les décisions du propriétaire sont tenues dans un fichier lu par chaque rôle.",
  "rôles 07 et 08 (comparaison au cahier, fichier des décisions), rôle 10",
  [r"signature", r"seuil", r"triptyque", r"cadres embo", r"trait", r"bande active", r"avance automatique", r"premi[èe]re ligne"]),
 ("H04", "Chaque mot apprend quelque chose : pas de redite, de jargon administratif, de slogan ni de promesse sans source",
  "Un fait n'apparaît qu'une fois par page ; un sous-titre ne répète pas le titre ; la commune, le nom et le métier une fois chacun au premier écran. Les données administratives (BCE, TVA, date d'inscription) ne sont jamais du contenu. Les engagements interchangeables et les promesses absentes des données (rappel, visite, délai) sont retirés. Aucun texte ne commente les photos ou l'origine du contenu. Un service porte toujours son nom exact, en forme courte constante.",
  "rôle 01b (matière rédigée), socle (dédoublonnage), rôle 06b, controle-gabarit (phrases en double, mots interdits)",
  [r"dire (une|chaque)", r"redite", r"administrati", r"depuis 20", r"engagement", r"promesse", r"m[ée]ta", r"sous-titre", r"malonne", r"vrai nom", r"nommer", r"d[ée]doublonn", r"fait utile", r"faits utiles", r"une seule fois", r"verbe clair", r"coordonn"]),
 ("H05", "Des photos finies, nettes et servies à leur taille",
  "Toute photo affichée en grand (héros, bande, tête de page, vignette de service, état révélé par une interaction) montre un ouvrage terminé et net du cœur de métier. Aucune image n'est peinte plus grande que son fichier (facteur > 1,15 bloquant). Une même photo une fois par page. Les galeries de chantier suivent l'ordre des travaux et finissent sur l'ouvrage terminé.",
  "rôle 01c (netteté, définition), rôle 06, controle-gabarit (image agrandie et photo répétée en FAIL)",
  [r"photo", r"image", r"vignette", r"ouvrage", r"galerie de la r[ée]alisation", r"ordre du chantier", r"fini"]),
 ("H06", "Une mise en page tenue : grille, équilibre des colonnes, pas de vide",
  "Tous les blocs s'alignent sur la grille de l'en-tête. Deux colonnes côte à côte ont un poids comparable ; aucun vide continu de plus de 120 px au premier écran. Le héros tient entier à 1440×900 et 1366×768. Une interaction ne fait jamais sauter la mise en page.",
  "rôle 06 (fin de phase 1 et 2), controle-gabarit (vide, alignement, héros coupé)",
  [r"[ée]quilibr", r"recompos", r"colonne", r"vide", r"grille", r"hauteur du h[ée]ros", r"1366", r"aligne", r"recouvrement", r"relief"]),
 ("H07", "Les interactions montrent leur contenu au repos et révèlent quelque chose de neuf",
  "Un procédé qui révèle du contenu (accordéon, bascule, volet, bande) montre un état ouvert au chargement et fait apparaître une information absente au repos, prouvée par deux captures. Un effet signature se joue pendant que sa scène est entière à l'écran. Un élément non cliquable n'a jamais l'allure d'un bouton.",
  "rôle 06 (garantie R4), rôle 07 (preuve avant/après)",
  [r"r[ée]v[ée]l", r"survol", r"allure de bouton", r"fausses cartes", r"questionnaire", r"au chargement"]),
 ("H08", "Des listes, cartes et filtres qui tiennent pour 1, 2 ou N éléments",
  "La page Services est un sommaire en deux écrans (photo, nom, une ligne, lien). Les filtres d'un registre tiennent sur une ligne, six options courtes au plus, aux noms des services. Une carte porte deux niveaux de texte au plus et ne répète pas la page où elle se trouve. Toute rangée est prévue pour 1, 2 et N éléments : ni colonne vide ni carte étirée. Une séquence au défilement exige trois vraies étapes, sinon une rangée légendée.",
  "rôle 05b (composants de liste), rôle 06b, controle-gabarit (filtres sur deux lignes, carte isolée)",
  [r"filtre", r"sommaire", r"page services", r"carte", r"rang[ée]e", r"s[ée]quence", r"liste", r"registre", r"r[ée]alisations de l'accueil", r"r[ée]alisations en cartes"]),
 ("H09", "Le mobile est conçu, pas déduit du bureau",
  "À 390 px : en-tête sur une ligne avec deux commandes au plus ; le premier écran montre le titre, l'appel et le début des services ; toute galerie de plus de trois éléments défile en ligne ; aucune section de l'accueil ne dépasse deux hauteurs d'écran ; la signature reste lisible.",
  "rôle 05b (en-tête et rangées du socle), rôle 06, controle-gabarit (en-tête et sections mobiles en FAIL)",
  [r"mobile", r"390"]),
 ("H10", "Une échelle typographique mesurée sur chaque type de page",
  "Le titre principal fait au moins 1,5 fois le plus grand titre de section, mesuré dans le navigateur à 1440 et à 390, sur l'accueil et sur chaque type de page intérieure. Un intertitre est toujours plus grand que le texte qu'il titre. La police de caractère sert les étiquettes ; les titres longs restent dans la police de titre. Pas de soulignement permanent sur les titres cliquables.",
  "rôle 04 (échelle du cahier), jetons du socle, controle-gabarit (échelle en FAIL sur tous les types de page)",
  [r"[ée]chelle", r"h1", r"titre principal", r"intertitre", r"mono", r"soulign"]),
 ("H11", "Chaque appel mène à une action immédiate",
  "Le bouton principal mène à une page où l'on agit tout de suite (formulaire et téléphone). Un appel a toujours un titre, une phrase, un bouton au verbe clair et le téléphone ; rien après l'appel final d'une page, sauf le pied. Un formulaire tient dans un écran de bureau.",
  "rôles 05b et 06b (appel final, page contact), controle-gabarit (cible du bouton principal sans formulaire)",
  [r"formulaire", r"appel", r"devis", r"bande finale", r"o[ùu] nous travaillons"]),
]

ids, items = [], {}
for i in range(1, 16):
    s = f"d{i:02d}"
    d = json.load(open(os.path.join(BASE, s, "modifs.json")))
    for m in d["modifs"]:
        ids.append(m["id"]); items[m["id"]] = m

affect = {r[0]: [] for r in REGLES}
for mid in ids:
    m = items[mid]
    txt = (m["titre"] + " " + m["regle_generale_suggeree"]).lower()
    titre = m["titre"].lower()
    choix = None
    for rid, _, _, _, motifs in REGLES:      # d'abord sur le titre seul
        if any(re.search(p, titre) for p in motifs):
            choix = rid; break
    if not choix:
        for rid, _, _, _, motifs in REGLES:
            if any(re.search(p, txt) for p in motifs):
                choix = rid; break
    affect[choix or "H06"].append(mid)

gen = {"intro": "Les 173 problèmes relevés sur les 15 sites se ramènent à 11 règles générales, écrites pour valoir sur n'importe quel prospect et corps de métier. Constat principal : la plupart des défauts étaient déjà interdits par les règles de l'agent, mais le contrôle se contentait d'avertir et chaque site recopiait les composants communs. Les deux premières règles traitent cette cause ; les suivantes précisent les exigences.",
       "regles": [{"id": r[0], "titre": r[1], "regle": r[2], "ou": r[3], "modifs": affect[r[0]]} for r in REGLES]}
json.dump(gen, open(os.path.join(BASE, "generales.json"), "w"), ensure_ascii=False, indent=1)
for r in gen["regles"]:
    print(r["id"], len(r["modifs"]), r["titre"][:60])
