#!/usr/bin/env python3
"""Liste les libellés de brouillon visibles (à confirmer, exemple, illustratif, démonstration, placeholder…) dans dist/.
Usage : python3 scripts/scan-brouillon.py <sortie.json> <slug> [<slug>…]. Seule exception admise : la mention du pied KYW.
Mode gabarit (23/12/2026, v2 portfolio-creation, G02) :
  python3 scripts/scan-brouillon.py --gabarit <id-gabarit> [--json <sortie.json>]
  lit dist/gabarits/<id>/**/*.html, lexique élargi (à compléter, à préciser, à valider, non publié, maquette, KYW hors pied…)
  avec une sévérité par motif (FAIL : méta-discours certain ; WARN : mot ambigu, ex. « exemple » hors badge, « provisoire »).
  « par exemple » n'est jamais relevé. Sortie JSON : {gabarit, fichiers, hits: [{texte, motif, severite, pages}]}.
  N'imprime que les totaux et les 12 premiers libellés. Code de sortie 0 (le JSON dit tout)."""
import re,sys,glob,json,html,os

def texte_visible(t,options=True):
  t=re.sub(r"(?s)<(script|style|noscript|template)[^>]*>.*?</\1>"," ",t)
  if not options: t=re.sub(r"(?s)<option[^>]*>.*?</option>"," ",t)  # « À préciser » d'un select n'est pas du méta-discours
  t=re.sub(r'(?s)<footer[^>]*kyw-footer.*?</footer>',' ',t)
  return html.unescape(re.sub(r"<[^>]+>","\n",t))

if len(sys.argv)>1 and sys.argv[1]=="--gabarit":
  args=sys.argv[2:]
  if not args: sys.exit("usage : scan-brouillon.py --gabarit <id> [--json sortie.json]")
  gid=args[0]; out=args[args.index("--json")+1] if "--json" in args else None
  base=f"dist/gabarits/{gid}"
  if not os.path.isdir(base): sys.exit(f"{base} absent : construire le gabarit d'abord")
  A=r"['’]"
  MOTIFS=[ # (nom, regex, sévérité)
    ("a-confirmer", r"(?<!autre, )(?<!autre )(?<!autres, )\b[àa] (?:confirmer|compléter|completer|préciser|preciser|valider|fournir|communiquer)\b", "FAIL"),
    ("a-venir-actif", r"\b(?:photo|portrait|image|visuel|texte|contenu|logo)s? à venir\b", "FAIL"),
    ("illustratif", r"\billustrati(?:f|ve|fs|ves)\b", "FAIL"),
    ("non-publie", r"\bnon (?:publié|communiqué|renseigné|vérifié|disponible sur le site)e?s?\b", "FAIL"),
    ("demonstration", r"\b(?:formulaire|site|version|page|donnée|contenu|texte|envoi|outil)s? de (?:démonstration|démo)\b|\bdémo\b|\bdemo\b", "FAIL"),
    ("maquette", r"\b(?:texte|site|données|contenu)s? de maquette\b|\bcette maquette\b|\bmaquette (?:KYW|du site|de démonstration)\b", "FAIL"),
    ("kyw", r"\bKYW\b", "FAIL"),
    ("placeholder", r"\bplaceholder\b|\blorem\b|\btodo\b|\bxx+\b|\?\?|\btbd\b", "FAIL"),
    ("exemple-badge", r"^\W*exemples?\W*$|\bd"+A+r"exemple\b|[(\[]\s*exemples?\s*[)\]]|·\s*exemple\b|\bexemples? (?:illustratif|fictif)|\bdonnées? d"+A+r"exemple", "FAIL"),
    ("exemple", r"(?<!par )\bexemples?\b", "WARN"),
    ("provisoire", r"\bprovisoire\b|\bà vérifier\b|\bfictif\b|\bfictive\b|\bmaquette\b|\bà définir\b|\bdémonstration\b", "WARN"),
  ]
  MOTIFS=[(n,re.compile(r,re.I),s) for n,r,s in MOTIFS]
  hits={}; fichiers=sorted(glob.glob(f"{base}/**/*.html",recursive=True))
  for f in fichiers:
    page="/"+os.path.relpath(f,base).replace("index.html","")
    for line in texte_visible(open(f,encoding="utf-8",errors="ignore").read(),options=False).split("\n"):
      l=" ".join(line.split())
      if not l or "Maquette KYW" in l: continue
      for nom,rx,sev in MOTIFS:
        if rx.search(l):
          k=(l[:160],nom); h=hits.setdefault(k,{"texte":l[:160],"motif":nom,"severite":sev,"pages":[]})
          if page not in h["pages"]: h["pages"].append(page)
          break  # premier motif (le plus sévère) seulement
  res={"gabarit":gid,"fichiers":len(fichiers),"hits":list(hits.values())}
  nf=sum(1 for h in res["hits"] if h["severite"]=="FAIL"); nw=len(res["hits"])-nf
  print(f"{gid} : {len(fichiers)} pages, {nf} libellés FAIL, {nw} WARN")
  for h in res["hits"][:12]: print(f"  - [{h['severite']}] {h['texte'][:90]}  [{', '.join(h['pages'])[:50]}]")
  if out: json.dump(res,open(out,"w"),ensure_ascii=False,indent=1)
  sys.exit(0)

pat=re.compile(r"(à confirmer|a confirmer|exemple|illustrati\w*|placeholder|photo à (?:venir|fournir)|à venir|todo|lorem|xx\b|\?\?|non vérifié|à vérifier|provisoire|démo|démonstration|fictif|fictive)",re.I)
res={}
OUT=sys.argv[1]; sys.argv=sys.argv[1:]
for slug in sys.argv[1:]:
  for v in ("portfolio","awwwards","legacy","raw-skills"):
    hits={}
    for f in glob.glob(f"dist/{slug}/{v}/**/*.html",recursive=True):
      t=open(f,encoding="utf-8",errors="ignore").read()
      t=re.sub(r"(?s)<(script|style)[^>]*>.*?</\1>"," ",t)
      t=re.sub(r'(?s)<footer[^>]*kyw-footer.*?</footer>',' ',t)
      t=html.unescape(re.sub(r"<[^>]+>","\n",t))
      for line in t.split("\n"):
        l=" ".join(line.split())
        if l and pat.search(l) and "Maquette KYW" not in l:
          hits.setdefault(l[:110],set()).add(f.split(f"/{v}/")[1])
    res[f"{slug}/{v}"]={k:sorted(p) for k,p in hits.items()}
for k,h in res.items():
  print(f"\n### {k} : {len(h)} libellés")
  for l,p in list(h.items())[:12]: print(f"  - {l}  [{', '.join(p)[:60]}]")
json.dump(res,open(OUT,'w'),ensure_ascii=False,indent=1)
