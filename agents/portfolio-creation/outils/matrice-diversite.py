#!/usr/bin/env python3
"""Matrice de diversité et contrat des cahiers de direction (v2, G01 G03 G09 G10 G16 G19 G23).

Usage : python3 agents/portfolio-creation/outils/matrice-diversite.py <slug> [--racine <dépôt>]
Lit data/portfolio-<slug>/directions.json, fiche-metier.json, client/donnees.json, client/actifs.json.
Écrit data/portfolio-<slug>/matrice-diversite.json ({fail: [...], warn: [...], matrice: [...]}) et n'imprime que
les totaux et les FAIL. Code de sortie 1 s'il y a au moins un FAIL.
"""
import json, math, os, re, sys
from collections import Counter, defaultdict

args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
slug = args[0]
racine = args[args.index("--racine") + 1] if "--racine" in args else os.getcwd()
D = os.path.join(racine, "data", f"portfolio-{slug}")


def lire(chemin, defaut=None):
    p = os.path.join(D, chemin)
    if not os.path.exists(p):
        return defaut
    with open(p, encoding="utf-8") as f:
        return json.load(f)


dirs_doc = lire("directions.json")
if dirs_doc is None:
    sys.exit(f"absent : {D}/directions.json")
dirs = dirs_doc.get("directions", dirs_doc if isinstance(dirs_doc, list) else [])
fiche = lire("fiche-metier.json", {}) or {}
donnees = lire("client/donnees.json", {}) or {}
actifs = lire("client/actifs.json", []) or []
if isinstance(actifs, dict):
    actifs = actifs.get("actifs", [])
N = len(dirs)
fail, warn = [], []


def F(regle, ou, detail):
    fail.append({"regle": regle, "direction": ou, "detail": detail})


def W(regle, ou, detail):
    warn.append({"regle": regle, "direction": ou, "detail": detail})


# ---------- Chemins de données consommées ----------
def resoudre(obj, parties):
    """Rend (ok, raison). Syntaxe : a.b ; a[].b = non null dans CHAQUE élément ; a[?].b = dans au moins un."""
    if not parties:
        vide = obj is None or obj == "" or obj == [] or obj == {}
        return (not vide, "null ou vide")
    tete, reste = parties[0], parties[1:]
    m = re.fullmatch(r"([^\[\]]+)(\[(\?)?\])?", tete)
    if not m:
        return (False, f"segment illisible « {tete} »")
    cle, liste, un = m.group(1), m.group(2), m.group(3)
    if not isinstance(obj, dict) or cle not in obj:
        return (False, f"clé absente « {cle} »")
    val = obj[cle]
    if not liste:
        return resoudre(val, reste)
    if not isinstance(val, list) or not val:
        return (False, f"« {cle} » n'est pas une liste non vide")
    res = [resoudre(e, reste) for e in val]
    oks = sum(1 for r in res if r[0])
    if un:
        return (oks > 0, f"aucun élément de « {cle} » ne l'a")
    return (oks == len(res), f"{len(res) - oks}/{len(res)} éléments de « {cle} » sans valeur")


# ---------- Contrat de chaque cahier ----------
REQUIS = ["id", "nom", "pitch", "pitch_galerie", "profil", "segments", "parcours_principal", "codes", "code_M",
          "donnees_consommees", "pages_interieures", "consignes_construction", "photo_ouverture",
          "chantier_ouverture", "fond_percu", "accent_hue", "type_heros", "sujet_premier_ecran", "actifs_contenu"]
FONDS = {"clair_neutre", "clair_chaud", "sombre", "sature", "evolutif"}
HEROS = {"nom_geant", "typo_seule", "photo_pleine", "photo_cadree", "objet", "schema", "outil", "mosaique", "portrait"}
SUJETS = {"realisation", "chantier", "personne", "lieu", "services", "faq", "outil", "prix", "methode", "manifeste", "avis"}
TYPES_PAGES = {"index", "fiche", "service", "contact", "devis", "zone", "entreprise", "faq", "404"}
seg_demo = {s.get("id"): bool((s.get("demontrable") or {}).get("valeur")) if isinstance(s.get("demontrable"), dict) else bool(s.get("demontrable"))
            for s in fiche.get("segments", [])}
actif_par_fichier = {}
for a in actifs:
    for k in ("fichier", "original", "id"):
        if a.get(k):
            actif_par_fichier[os.path.basename(str(a[k]))] = a
portraits = [a for a in actifs if a.get("visage")]

for d in dirs:
    i = d.get("id", "?")
    for k in REQUIS:
        if k not in d:
            F("champ_requis", i, f"champ absent : {k}")
    if "donnees_exemple_necessaires" in d:
        F("veracite", i, "donnees_exemple_necessaires est supprimé en v2 (remplacé par donnees_consommees)")
    # Données consommées : toutes non null (G01, G03).
    dc = d.get("donnees_consommees") or []
    if not dc:
        F("donnees_consommees", i, "liste vide : la direction doit dire quels champs de donnees.json elle affiche")
    for chemin in dc:
        ok, raison = resoudre(donnees, str(chemin).split("."))
        if not ok:
            F("donnees_consommees", i, f"{chemin} : {raison}")
    # Segment principal démontrable (G03).
    segs = d.get("segments") or []
    if segs and seg_demo and not seg_demo.get(segs[0], False):
        F("segment_demontrable", i, f"segment principal « {segs[0]} » non démontrable (fiche-metier.json)")
    # Galerie (G19).
    pg = str(d.get("pitch_galerie") or "")
    if len(pg.split()) > 18:
        F("pitch_galerie", i, f"{len(pg.split())} mots (18 au plus)")
    if re.search(r"\b\d+/\d+\b|scroll|scrub|pin|grille|largeurs?|ScrollTrigger|GSAP", pg, re.I):
        W("pitch_galerie", i, "jargon de cahier dans le pitch de galerie")
    if not re.fullmatch(r"M[0-3]", str(d.get("code_M", ""))):
        F("code_M", i, f"code_M invalide : {d.get('code_M')}")
    # Matrice.
    if d.get("fond_percu") not in FONDS:
        F("matrice", i, f"fond_percu hors liste : {d.get('fond_percu')}")
    if d.get("type_heros") not in HEROS:
        F("matrice", i, f"type_heros hors liste : {d.get('type_heros')}")
    if d.get("sujet_premier_ecran") not in SUJETS:
        F("matrice", i, f"sujet_premier_ecran hors liste : {d.get('sujet_premier_ecran')}")
    h = d.get("accent_hue")
    if h is not None and not (isinstance(h, (int, float)) and 0 <= h < 360):
        F("matrice", i, f"accent_hue invalide : {h}")
    # Pages intérieures (G10).
    pi = d.get("pages_interieures") or {}
    if not isinstance(pi, dict) or not pi:
        F("pages_interieures", i, "objet vide : une entrée par type de page")
    else:
        for t, v in pi.items():
            if t not in TYPES_PAGES:
                W("pages_interieures", i, f"type de page inconnu : {t}")
            if not isinstance(v, dict) or not all(k in v for k in ("composition", "variante_signature", "contenu", "longueur")):
                F("pages_interieures", i, f"{t} : composition, variante_signature, contenu, longueur attendus")
            elif re.search(r"\b(copie|identique|m[êe]me hero|reprend le hero)\b", str(v.get("variante_signature")), re.I):
                F("pages_interieures", i, f"{t} : la variante de signature ne peut pas être une copie du héros")
    # Photo d'ouverture (G08, G09).
    po = d.get("photo_ouverture")
    if po:
        a = actif_par_fichier.get(os.path.basename(str(po)))
        if not a:
            F("photo_ouverture", i, f"{po} absente d'actifs.json")
        else:
            if a.get("cadre") == "exclure_grand_format" or a.get("nettete") == "floue":
                F("photo_ouverture", i, f"{po} exclue du grand format ou floue")
            if a.get("type") in ("realisation", "chantier") and a.get("phase") == "en_cours" and d.get("sujet_premier_ecran") == "realisation":
                W("photo_ouverture", i, f"{po} est un chantier en cours présenté comme réalisation")
            attendu = a.get("chantier") or a.get("sujet")
            if d.get("chantier_ouverture") not in (attendu, a.get("chantier"), a.get("id")):
                W("chantier_ouverture", i, f"chantier_ouverture « {d.get('chantier_ouverture')} » ≠ chantier de la photo « {attendu} »")
    elif d.get("type_heros") in ("photo_pleine", "photo_cadree", "mosaique"):
        F("photo_ouverture", i, "heros photographique sans photo_ouverture")
    # Personne au centre (G23).
    centre = d.get("sujet_premier_ecran") == "personne" or d.get("type_heros") == "portrait" or d.get("centre_personne")
    if centre and not portraits:
        F("portrait_requis", i, "direction centrée sur une personne sans aucun portrait (visage) dans actifs.json")

# ---------- Règles de collection ----------
lim = max(2, math.ceil(N / 5))  # 3 pour 15
compte = Counter(d.get("chantier_ouverture") for d in dirs if d.get("chantier_ouverture"))
for c, n in compte.items():
    if n > 2:
        F("chantier_ouverture", "collection", f"chantier « {c} » ouvre {n} directions (2 au plus)")
cn = sum(1 for d in dirs if d.get("fond_percu") == "clair_neutre")
if cn > math.ceil(N / 3):
    F("fond_percu", "collection", f"{cn} fonds clair neutre (au plus {math.ceil(N / 3)})")
for champ in ("type_heros", "sujet_premier_ecran"):
    for v, n in Counter(d.get(champ) for d in dirs).items():
        if v and n > lim:
            F(champ, "collection", f"« {v} » : {n} directions (au plus {lim})")
hues = [(d.get("id"), d.get("accent_hue")) for d in dirs if isinstance(d.get("accent_hue"), (int, float))]
for i, h in hues:
    proches = [j for j, k in hues if min(abs(h - k), 360 - abs(h - k)) <= 20]
    if len(proches) > lim:
        F("accent_hue", i, f"accent à ±20° partagé par {len(proches)} directions : {', '.join(proches)}")
pauvres = set(dirs_doc.get("blocs_pauvres", [])) if isinstance(dirs_doc, dict) else set()
for b in pauvres:
    n = sum(1 for d in dirs if b in (d.get("actifs_contenu") or []))
    if n > 3:
        F("blocs_pauvres", "collection", f"bloc pauvre « {b} » mis en avant par {n} directions (3 au plus)")
    for d in dirs:
        if d.get("sujet_premier_ecran") == b:
            F("blocs_pauvres", d.get("id"), f"bloc pauvre « {b} » en sujet de premier écran")

# Règles de taxonomie.md (codes formels).
def code(d, k):
    return (d.get("codes") or {}).get(k)


verbe = lambda d: ((d.get("concept") or {}).get("motion_verb") or "").strip().lower() or None
for x in range(N):
    for y in range(x + 1, N):
        a, b = dirs[x], dirs[y]
        communs = [k for k in ("P", "T", "S", "M") if code(a, k) and code(a, k) == code(b, k)]
        if verbe(a) and verbe(a) == verbe(b):
            communs.append("verbe")
        if len(communs) > 1:
            F("taxonomie_1", f"{a.get('id')}/{b.get('id')}", f"partagent {', '.join(communs)} (1 au plus)")
nS = len({code(d, "S") for d in dirs if code(d, "S")})
if nS < math.ceil(N * 8 / 15):
    F("taxonomie_2", "collection", f"{nS} valeurs de S (au moins {math.ceil(N * 8 / 15)})")
clairs = sum(1 for d in dirs if code(d, "P") in ("P1", "P2"))
sombres = sum(1 for d in dirs if code(d, "P") in ("P3", "P4"))
mini = math.ceil(N * 4 / 15)
if clairs < mini or sombres < mini:
    F("taxonomie_2", "collection", f"{clairs} claires et {sombres} sombres ou évolutives (au moins {mini} chacune)")
for p in fiche.get("parcours", []):
    if p.get("essentiel"):
        n = sum(1 for d in dirs if d.get("parcours_principal") == p.get("code"))
        if n < 2:
            F("taxonomie_3", "collection", f"parcours essentiel {p.get('code')} principal de {n} direction(s) (2 au moins)")
for sid, demo in seg_demo.items():
    if demo:
        n = sum(1 for d in dirs if sid in (d.get("segments") or []))
        if n < 2:
            W("taxonomie_4", "collection", f"segment démontrable {sid} couvert par {n} direction(s)")

# ---------- Contrat v3/v4 (agents/portfolio-creation/REGLES.md) : exigé si directions.json porte "version": "v3" ou "v4" ----------
VERSION = str(dirs_doc.get("version", "")).lower() if isinstance(dirs_doc, dict) else ""
V3 = VERSION in ("v3", "v4")
V4 = VERSION == "v4"
demontrables = [s for s, v in seg_demo.items() if v]
if V3:
    for d in dirs:
        i = d.get("id", "?")
        v = d.get("v3")
        if not isinstance(v, dict):
            F("v3", i, "bloc v3 absent (services, signature, interactions, segments_montres)")
            continue
        sv = v.get("services") or {}
        if sv.get("ecran") not in (1, 2):
            F("v3_R1", i, f"services.ecran = {sv.get('ecran')} : les services sont présentés dès l'écran 1 ou 2")
        cats = sv.get("categories") or []
        if not cats or not all(isinstance(c, dict) and c.get("nom") and c.get("segments") for c in cats):
            F("v3_R1", i, "services.categories vide ou incomplet ([{nom, segments}])")
        else:
            couverts = {s for c in cats for s in c.get("segments") or []}
            manque = [s for s in demontrables if s not in couverts]
            if manque:
                F("v3_R1", i, f"services sans catégorie : {', '.join(manque)} (tous les segments démontrables sont présentés)")
        if not str(sv.get("presentation") or "").strip():
            F("v3_R1", i, "services.presentation vide (comment le concept retombe sur la liste des services)")
        sg = v.get("signature") or {}
        if not str(sg.get("majeure") or "").strip() or not sg.get("echos"):
            F("v3_R3", i, "signature.majeure (une seule place) et signature.echos (forme, cadrage, couleur, motif) requis")
        inter = v.get("interactions") or []
        for it in inter:
            if not str((it or {}).get("information") or "").strip():
                F("v3_R4", i, f"interaction « {(it or {}).get('procede')} » sans information révélée")
            elif re.search(r"\bsurlign|\ballume\b|\bmet en (avant|valeur)\b", str(it.get("information")), re.I):
                W("v3_R4", i, f"interaction « {it.get('procede')} » : l'information révélée ressemble à un simple surlignage")
        for p, n in Counter(str((it or {}).get("procede") or "").lower() for it in inter).items():
            if p and n > 2:
                F("v3_R3", i, f"procédé « {p} » utilisé {n} fois (2 au plus par page)")
        if V4:
            # G01 : place de la signature au premier écran, bureau et mobile, lisible sans action
            pe = sg.get("premier_ecran") or {}
            if not str(pe.get("bureau") or "").strip() or not str(pe.get("mobile") or "").strip():
                F("v4_G01", i, "signature.premier_ecran {bureau, mobile} requis : où la signature se voit en grand à 1440×900 et à 390, sans action")
            elif re.search(r"\b(clic|cliqu|survol|touch|défil|scroll|ouvr)", str(pe.get("bureau")) + " " + str(pe.get("mobile")), re.I):
                W("v4_G01", i, "signature.premier_ecran évoque un geste (clic, survol, défilement) : l'idée doit se lire au repos")
            # G03 : échelle typographique franche (h1 ≥ 1,5 × h2 à 1440 et à 390), logotype
            ec = v.get("echelle") or {}
            try:
                r1440 = float(ec["h1_1440"]) / float(ec["h2_1440"]); r390 = float(ec["h1_390"]) / float(ec["h2_390"])
                if min(r1440, r390) < 1.5:
                    F("v4_G03", i, f"échelle h1/h2 = {r1440:.2f} à 1440, {r390:.2f} à 390 (1,5 au moins)")
            except (KeyError, TypeError, ValueError, ZeroDivisionError):
                F("v4_G03", i, "echelle {h1_1440, h2_1440, h1_390, h2_390, logotype} requis (px)")
            if not str(ec.get("logotype") or "").strip():
                F("v4_G03", i, "echelle.logotype vide (logo fourni, ou nom composé en logotype : graisse, taille ≥ 20 px)")
        sm = set(v.get("segments_montres") or [])
        if len(demontrables) >= 2 and len(sm) < 2:
            F("v3_R10", i, f"segments_montres = {sorted(sm)} : le héros et les réalisations mises en avant couvrent au moins 2 segments")
    # R10 à l'échelle de la collection : aucun segment principal pour plus d'un tiers des directions.
    for s, n in Counter((d.get("segments") or [None])[0] for d in dirs).items():
        if s and n > math.ceil(N / 3):
            F("v3_R10", "collection", f"segment « {s} » principal de {n} directions (au plus {math.ceil(N / 3)})")
elif any("v3" in d for d in dirs):
    W("v3", "collection", "blocs v3 présents mais directions.json sans \"version\": \"v3\" ou \"v4\" : contrat non vérifié")

matrice = [{k: d.get(k) for k in ("id", "chantier_ouverture", "fond_percu", "accent_hue", "type_heros", "sujet_premier_ecran", "actifs_contenu", "code_M", "photo_ouverture")} for d in dirs]
with open(os.path.join(D, "matrice-diversite.json"), "w", encoding="utf-8") as f:
    json.dump({"slug": slug, "nb_directions": N, "fail": fail, "warn": warn, "matrice": matrice}, f, ensure_ascii=False, indent=1)
print(f"matrice-diversite {slug} : {N} directions, {len(fail)} FAIL, {len(warn)} WARN -> {D}/matrice-diversite.json")
for e in fail[:25]:
    print(f"  FAIL {e['regle']} [{e['direction']}] {e['detail']}")
if len(fail) > 25:
    print(f"  … {len(fail) - 25} autres FAIL dans le JSON")
sys.exit(1 if fail else 0)
