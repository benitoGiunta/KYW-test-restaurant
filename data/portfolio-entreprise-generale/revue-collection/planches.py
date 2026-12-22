import os,sys
from PIL import Image,ImageDraw,ImageFont
R='/home/user/KYW-test-restaurant'
O=R+'/data/portfolio-entreprise-generale/revue-collection'
ids=sorted(d for d in os.listdir(R+'/gabarits') if d.startswith('entreprise-generale-d'))
sig={'d01':'home/d-04-scroll','d02':'home/d-07-scroll','d03':'home/d-02-scroll','d04':'home/d-03-scroll','d05':'home/d-04-scroll',
'd06':'pages/d-bon-fin','d07':'home/d-03-scroll','d08':'home/d-03-scroll','d09':'extra/sig-garage-d','d10':'home/d-02-scroll',
'd11':'home/d-03-scroll','d12':'jury/sig-4','d13':'home/d-02-scroll','d14':'home/d-03-scroll','d15':'home/d-03-scroll'}
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',14)
except: F=ImageFont.load_default()
def planche(name,files,tw,th,cols):
    rows=(len(files)+cols-1)//cols; g=10; lab=22
    W=cols*(tw+g)+g; H=rows*(th+lab+g)+g
    im=Image.new('RGB',(W,H),(90,90,90)); d=ImageDraw.Draw(im)
    for i,(label,p) in enumerate(files):
        x=g+(i%cols)*(tw+g); y=g+(i//cols)*(th+lab+g)
        d.text((x,y+3),label,fill=(255,255,255),font=F)
        if p and os.path.exists(p):
            t=Image.open(p).convert('RGB'); r=tw/t.width; t=t.resize((tw,int(t.height*r)))
            t=t.crop((0,0,tw,min(th,t.height))); im.paste(t,(x,y+lab))
        else: d.text((x,y+lab+20),'ABSENT '+str(p)[-40:],fill=(255,80,80),font=F)
    im.save(O+'/'+name); print(name,im.size)
def P(i,rel):
    b=f'{R}/.shots-{i}-jury3/{rel}.png'; return b
dk=[(i.split('-')[2],P(i,'home/d-01-hero')) for i in ids]
mo=[(i.split('-')[2],P(i,'home/m-01-hero')) for i in ids]
sg=[(i.split('-')[2]+' '+sig[i.split('-')[2]].split('/')[-1],P(i,sig[i.split('-')[2]])) for i in ids]
ap=[(i.split('-')[2],f'{R}/gabarits/{i}/apercu.png') for i in ids]
planche('p-desktop.png',dk,320,200,5)
planche('p-mobile.png',mo,170,368,8)
planche('p-signature.png',sg,320,200,5)
planche('p-apercu.png',ap,320,200,5)
