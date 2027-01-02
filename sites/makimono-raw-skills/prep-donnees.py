import json,re,sys
from PIL import Image,ImageDraw,ImageFont,ImageOps
R='/home/user/KYW-test-restaurant/'; S=R+'sites/makimono-raw-skills/'
d=json.load(open(R+'data/restaurants/makimono/donnees.json'))
def eur(s):
    return s.replace('.',',')
def prixfr(p):
    if not p: return None
    p=re.sub(r'\s*\(.*?\)','',p).strip()
    p=re.sub(r'(\d+)\.(\d\d)',r'\1,\2',p)
    p=p.replace('à partir de','dès')
    return p.replace(' €','\u00a0€')
out=[];anom=[]
for c in d['carte']:
    cat=c['categorie']; m=re.match(r'^(.*?)\s*\((.*)\)$',cat)
    titre,note=(m.group(1),m.group(2)) if m else (cat,None)
    items=[]
    for p in c['plats']:
        desc=(p.get('description') or '').strip()
        p['nom']=re.sub(r'(\d+)\.(\d\d)',r'\1,\2',p['nom'])
        nom=p['nom']; pieces=None; variantes=[]; ingr=None
        mm=re.match(r'^(.*?)\s*\((\d+) pièces(?:, (.*))?\)$',nom)
        if mm: nom=mm.group(1); pieces=int(mm.group(2)); ingr=mm.group(3)
        mp=re.match(r'^(\d+) pièces\.\s*',desc)
        if mp: pieces=int(mp.group(1)); desc=desc[mp.end():]
        desc=re.sub(r'\s*Prix .*?\(à confirmer\)\.?','',desc)
        mv=re.search(r'\s*(Au choix de la protéine \(prix par protéine\)|Protéine au choix)\s*:\s*(.*)$',desc)
        if mv:
            for v in mv.group(2).split(','):
                v=v.strip().rstrip('.'); mx=re.match(r'^(.*?)\s+(\d+\.\d\d)(?:\s*€)?$',v)
                if mx: variantes.append({'nom':mx.group(1),'prix':eur(mx.group(2))+'\u00a0€'})
                else: anom.append(v)
            desc=desc[:mv.start()].strip()
        if c['plats'] and p.get('prix') is None:
            # lignes de composition (Create.Your.*)
            desc=re.sub(r'(\d+)\.(\d\d)',r'\1,\2',desc)
        desc=desc.rstrip('.')
        if ingr and not desc: desc=ingr
        items.append({'nom':nom,'pieces':pieces,'desc':desc.replace(' - ',', ') if desc else None,'prix':prixfr(p.get('prix')),'variantes':variantes})
    note2=re.sub(r'(\d+)[.,](\d\d)',r'\1,\2',note) if note else None
    out.append({'titre':titre,'note':note2,'plats':items})
menus=[{'nom':m['nom'],'desc':m['description'],'prix':prixfr(m['prix'])} for m in d['menus']]
txt=json.dumps({'familles':out,'menus':menus},ensure_ascii=False,indent=1)
# Espaces insécables à l'intérieur des guillemets et avant %.
open(S+'src/data/carte.json','w').write(txt.replace('« ','«\u00a0').replace(' »','\u00a0»').replace('100 %','100\u00a0%'))
print('lignes',sum(len(f['plats']) for f in out),'variantes anomalies',anom)
print([ (f['titre'],f['note']) for f in out])
# favicons / og
logo=Image.open(R+'data/restaurants/makimono/photos/00-logo.jpg').convert('RGB')
w,h=logo.size; mascot=logo.crop((int(w*.12),int(h*.0),int(w*.88),int(h*.70)))
sq=ImageOps.pad(mascot,(180,180),color=(251,247,239)); sq.save(S+'public/apple-touch-icon.png')
ImageOps.pad(mascot,(64,64),color=(251,247,239)).save(S+'public/favicon.ico',sizes=[(32,32),(48,48),(64,64)])
fk=ImageFont.truetype if False else None
for nom,ph,t in [('accueil','11-rolls-saumon-snacke.jpg','Uramaki créatifs à Namur'),('carte','12-rolls-assiette.jpg','La carte, pièce par pièce'),('maison','13-nigiri-saumon-flambe.jpg','Rue Saint-Loup, fait avec amour'),('infos','09-facade-terrasse.jpg','Rue Saint-Loup 14, Namur')]:
    im=ImageOps.fit(Image.open(R+'data/restaurants/makimono/photos/'+ph).convert('RGB'),(1200,630),centering=(.5,.5))
    dr=ImageDraw.Draw(im); dr.rectangle((0,470,1200,630),fill=(31,44,43)); dr.rectangle((0,470,1200,478),fill=(240,113,79))
    try: f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',52)
    except: f=ImageFont.load_default()
    dr.text((60,515),'Makimono · '+t,fill=(251,247,239),font=f)
    im.save(S+'public/og/'+nom+'.jpg',quality=82)
print('ok')
