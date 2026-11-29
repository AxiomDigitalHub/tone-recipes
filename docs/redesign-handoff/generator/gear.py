import math
INK='#0A0908'; PAPER='#EDEAE4'; WASH='#E2DED6'; AMBER='#E4A235'; OUT='#1A1512'; CREAM='#F4F1EA'
OSW="Geist, Arial, sans-serif"; SER=OSW; MONO="'Geist Mono', ui-monospace, Menlo, monospace"

def h2r(h): h=h.lstrip('#'); return [int(h[i:i+2],16) for i in (0,2,4)]
def r2h(c): return '#%02X%02X%02X'%tuple(max(0,min(255,round(v))) for v in c)
def mix(a,b,t): A,B=h2r(a),h2r(b); return r2h([A[i]+(B[i]-A[i])*t for i in range(3)])
def li(c,t): return mix(c,'#FFFFFF',t)
def dk(c,t): return mix(c,'#000000',t)
def lum(c): r,g,b=h2r(c); return (0.299*r+0.587*g+0.114*b)/255
def f(v): return ('%.2f'%v).rstrip('0').rstrip('.')

class P:
    def __init__(s,uid,style,color):
        s.u=uid; s.style=style; s.color=color; s.defs={}; s.o=[]
        s.on = INK if lum(color)>.52 else CREAM
    def st(s,a,b,c): return {'studio':a,'ink':b,'flat':c}[s.style]
    def d(s,key,markup):
        i=f'{s.u}-{key}'
        if i not in s.defs: s.defs[i]=markup.replace('ID',i)
        return i
    def add(s,m): s.o.append(m)
    def blur(s,n): return s.d(f'b{n}',f'<filter id="ID" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{n}"></feGaussianBlur></filter>')
    def lin(s,key,stops,x2=0,y2=1):
        st=''.join(f'<stop offset="{o}" stop-color="{c}"></stop>' for o,c in stops)
        return s.d(key,f'<linearGradient id="ID" x1="0" y1="0" x2="{x2}" y2="{y2}">{st}</linearGradient>')
    def rad(s,key,stops,cx=.5,cy=.3,r=.75):
        st=''.join(f'<stop offset="{o}" stop-color="{c}"></stop>' for o,c in stops)
        return s.d(key,f'<radialGradient id="ID" cx="{cx}" cy="{cy}" r="{r}">{st}</radialGradient>')
    def metal(s): return s.lin('mt',[(0,'#FFFFFF'),(.45,'#CFCDC7'),(1,'#85837D')])
    def hatch(s): return s.d('hat',f'<pattern id="ID" patternUnits="userSpaceOnUse" width="3.2" height="3.2" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="{INK}" stroke-width="1"></line></pattern>')
    def grain(s): return s.d('gr','<filter id="ID" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4"></feTurbulence><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.5 -0.7"></feColorMatrix><feComposite in2="SourceGraphic" operator="in"></feComposite></filter>')
    def svg(s,vw,vh,h,label):
        w=h*vw/vh
        defs=''.join(s.defs.values())
        return (f'<svg viewBox="0 0 {vw} {vh}" width="{f(w)}" height="{f(h)}" role="img" aria-label="{label}" style="display: block; flex-shrink: 0">'
                f'<defs>{defs}</defs>{"".join(s.o)}</svg>')

def text(p,x,y,s,size=6,weight=600,fill=None,anchor='middle',fam=OSW,ls=.6,italic=False,op=1):
    it=' font-style="italic"' if italic else ''
    p.add(f'<text x="{f(x)}" y="{f(y)}" font-family="{fam}" font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" text-anchor="{anchor}" fill="{fill or p.on}" opacity="{op}"{it}>{s}</text>')

def box(p,x,y,w,h,rx=12,wall=8,color=None,grain=True):
    c=color or p.color
    if p.style=='studio':
        b=p.blur(7)
        p.add(f'<rect x="{x+5}" y="{y+18}" width="{w-10}" height="{h+wall-2}" rx="{rx}" fill="#000" opacity=".34" filter="url(#{b})"></rect>')
        p.add(f'<rect x="{x}" y="{y+wall}" width="{w}" height="{h}" rx="{rx}" fill="{dk(c,.45)}" stroke="{OUT}" stroke-width="1.5"></rect>')
        g=p.lin('bd'+c[1:],[(0,li(c,.18)),(.5,c),(1,dk(c,.16))])
        p.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="url(#{g})" stroke="{OUT}" stroke-width="1.5"></rect>')
        if grain:
            gr=p.grain()
            p.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="#000" opacity=".16" filter="url(#{gr})"></rect>')
        bv=p.d('bev','<linearGradient id="ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"></stop><stop offset=".3" stop-color="#fff" stop-opacity="0"></stop><stop offset=".7" stop-color="#000" stop-opacity="0"></stop><stop offset="1" stop-color="#000" stop-opacity=".3"></stop></linearGradient>')
        p.add(f'<rect x="{x+2.4}" y="{y+2.4}" width="{w-4.8}" height="{h-4.8}" rx="{rx-2}" fill="none" stroke="url(#{bv})" stroke-width="1.6"></rect>')
    elif p.style=='ink':
        hp=p.hatch()
        p.add(f'<ellipse cx="{x+w/2+6}" cy="{y+h+wall+7}" rx="{w*.5}" ry="6" fill="url(#{hp})" opacity=".55"></ellipse>')
        p.add(f'<rect x="{x}" y="{y+wall}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{INK}" stroke-width="1.7"></rect>')
        p.add(f'<rect x="{x}" y="{y+wall}" width="{w}" height="{h}" rx="{rx}" fill="url(#{hp})"></rect>')
        p.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" stroke="{INK}" stroke-width="1.7"></rect>')
        cp=p.d(f'cp{x}{y}',f'<clipPath id="ID"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"></rect></clipPath>')
        p.add(f'<rect x="{x+w-13}" y="{y}" width="13" height="{h}" fill="url(#{hp})" opacity=".55" clip-path="url(#{cp})"></rect>')
        p.add(f'<rect x="{x+4}" y="{y+4}" width="{w-8}" height="{h-8}" rx="{rx-3}" fill="none" stroke="{INK}" stroke-width=".7" opacity=".55"></rect>')
    else:
        p.add(f'<rect x="{x+8}" y="{y+wall+9}" width="{w}" height="{h}" rx="{rx}" fill="{INK}" opacity=".16"></rect>')
        p.add(f'<rect x="{x}" y="{y+wall}" width="{w}" height="{h}" rx="{rx}" fill="{dk(c,.32)}"></rect>')
        p.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}"></rect>')
        cp=p.d(f'cp{x}{y}',f'<clipPath id="ID"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"></rect></clipPath>')
        p.add(f'<polygon points="{x},{y} {x+w*.62},{y} {x+w*.18},{y+h} {x},{y+h}" fill="{li(c,.16)}" clip-path="url(#{cp})"></polygon>')

KN={'black':('#121010','#55514D','#1C1A18','#F4F1EA'),'cream':('#BDB296','#FFFCF2','#D6CBAE',INK),
    'silver':('#7F7D78','#FFFFFF','#A5A39D',INK),'amber':(dk(AMBER,.4),li(AMBER,.35),dk(AMBER,.1),INK)}
def knob(p,cx,cy,r,val=5,kind='black',label=None,ticks=True):
    ang=-135+val/10*270
    sk,c1,c2,pt=KN[kind]
    if ticks:
        for i in range(11):
            a=math.radians(-135+27*i-90)
            p.add(f'<circle cx="{f(cx+(r+4.6)*math.cos(a))}" cy="{f(cy+(r+4.6)*math.sin(a))}" r="{f(max(.55,r*.045))}" fill="{p.on}" opacity=".7"></circle>')
    if p.style=='studio':
        b=p.blur(3)
        p.add(f'<ellipse cx="{cx}" cy="{f(cy+r*.42)}" rx="{f(r*1.02)}" ry="{f(r*.95)}" fill="#000" opacity=".45" filter="url(#{b})"></ellipse>')
        gs=p.lin('ks'+kind,[(0,li(sk,.22)),(1,dk(sk,.25))])
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{gs})" stroke="{OUT}" stroke-width="1"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r-1.5)}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2.2" stroke-dasharray="1.1 1.7"></circle>')
        gc=p.rad('kc'+kind,[(0,c1),(1,c2)])
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*.72)}" fill="url(#{gc})" stroke="#000" stroke-opacity=".55" stroke-width=".8"></circle>')
        p.add(f'<ellipse cx="{cx}" cy="{f(cy-r*.4)}" rx="{f(r*.4)}" ry="{f(r*.16)}" fill="#fff" opacity=".22"></ellipse>')
        p.add(f'<line x1="{cx}" y1="{f(cy-r*.18)}" x2="{cx}" y2="{f(cy-r*.93)}" stroke="{pt}" stroke-width="{f(r*.15)}" stroke-linecap="round" transform="rotate({f(ang)} {cx} {cy})"></line>')
    elif p.style=='ink':
        hp=p.hatch()
        p.add(f'<circle cx="{f(cx+2.5)}" cy="{f(cy+3)}" r="{r}" fill="url(#{hp})"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{CREAM}" stroke="{INK}" stroke-width="1.5"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r-1.6)}" fill="none" stroke="{INK}" stroke-width="1.6" stroke-dasharray=".8 2"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*.66)}" fill="{CREAM}" stroke="{INK}" stroke-width="1"></circle>')
        p.add(f'<line x1="{cx}" y1="{f(cy-r*.1)}" x2="{cx}" y2="{f(cy-r*.95)}" stroke="{INK}" stroke-width="{f(r*.17)}" stroke-linecap="round" transform="rotate({f(ang)} {cx} {cy})"></line>')
    else:
        p.add(f'<circle cx="{f(cx+3)}" cy="{f(cy+4)}" r="{r}" fill="{INK}" opacity=".25"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{INK}"></circle>')
        p.add(f'<line x1="{cx}" y1="{f(cy-r*.2)}" x2="{cx}" y2="{f(cy-r*.9)}" stroke="{CREAM}" stroke-width="{f(r*.18)}" stroke-linecap="round" transform="rotate({f(ang)} {cx} {cy})"></line>')
    if label: text(p,cx,cy+r+11.5,label,size=max(5.2,min(6.4,r*.38)))

def fsw(p,cx,cy,r=17):
    pts=' '.join(f'{f(cx+r*.74*math.cos(math.radians(30+60*i)))},{f(cy+r*.74*math.sin(math.radians(30+60*i)))}' for i in range(6))
    if p.style=='studio':
        b=p.blur(3); m=p.metal()
        p.add(f'<ellipse cx="{cx}" cy="{f(cy+r*.4)}" rx="{r}" ry="{f(r*.9)}" fill="#000" opacity=".4" filter="url(#{b})"></ellipse>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{m})" stroke="{OUT}" stroke-width="1"></circle>')
        m2=p.lin('mt2',[(0,'#E9E7E2'),(1,'#77756F')])
        p.add(f'<polygon points="{pts}" fill="url(#{m2})" stroke="#000" stroke-opacity=".5" stroke-width=".8"></polygon>')
        d=p.rad('dome',[(0,'#FFFFFF'),(.55,'#BDBBB5'),(1,'#6E6C67')],cy=.28,r=.8)
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*.47)}" fill="url(#{d})" stroke="#000" stroke-opacity=".55" stroke-width=".8"></circle>')
        p.add(f'<ellipse cx="{cx}" cy="{f(cy-r*.22)}" rx="{f(r*.24)}" ry="{f(r*.1)}" fill="#fff" opacity=".8"></ellipse>')
    elif p.style=='ink':
        hp=p.hatch()
        p.add(f'<circle cx="{f(cx+2.5)}" cy="{f(cy+3)}" r="{r}" fill="url(#{hp})"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{CREAM}" stroke="{INK}" stroke-width="1.5"></circle>')
        p.add(f'<polygon points="{pts}" fill="{CREAM}" stroke="{INK}" stroke-width="1"></polygon>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*.45)}" fill="{CREAM}" stroke="{INK}" stroke-width="1.3"></circle>')
        p.add(f'<path d="M{f(cx-r*.25)},{f(cy-r*.2)} a{f(r*.3)},{f(r*.3)} 0 0 1 {f(r*.4)},-{f(r*.08)}" fill="none" stroke="{INK}" stroke-width=".8"></path>')
    else:
        p.add(f'<circle cx="{f(cx+3)}" cy="{f(cy+4)}" r="{r}" fill="{INK}" opacity=".25"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#DAD5CA"></circle>')
        p.add(f'<polygon points="{pts}" fill="#B4AEA2"></polygon>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*.45)}" fill="{CREAM}"></circle>')

def led(p,cx,cy,r=3,color='#E5382B'):
    if p.style=='studio':
        b=p.blur(3); m=p.metal()
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r*3}" fill="{color}" opacity=".55" filter="url(#{b})"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*1.55)}" fill="url(#{m})" stroke="{OUT}" stroke-width=".8"></circle>')
        g=p.rad('led'+color[1:],[(0,'#FFFFFF'),(.35,li(color,.35)),(1,dk(color,.25))],cy=.3,r=.7)
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{g})"></circle>')
    elif p.style=='ink':
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*1.5)}" fill="{color}" stroke="{INK}" stroke-width="1.2"></circle>')
        for i in range(8):
            a=math.radians(45*i)
            p.add(f'<line x1="{f(cx+r*2.3*math.cos(a))}" y1="{f(cy+r*2.3*math.sin(a))}" x2="{f(cx+r*3.3*math.cos(a))}" y2="{f(cy+r*3.3*math.sin(a))}" stroke="{INK}" stroke-width=".8"></line>')
    else:
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*2.6)}" fill="{color}" opacity=".3"></circle>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="{f(r*1.4)}" fill="{color}"></circle>')

def screws(p,x,y,w,h,inset=10):
    for sx,sy in ((x+inset,y+inset),(x+w-inset,y+inset),(x+inset,y+h-inset),(x+w-inset,y+h-inset)):
        if p.style=='studio':
            m=p.metal()
            p.add(f'<circle cx="{sx}" cy="{sy}" r="2.6" fill="url(#{m})" stroke="#000" stroke-opacity=".6" stroke-width=".7"></circle><line x1="{sx-1.6}" y1="{sy-1}" x2="{sx+1.6}" y2="{sy+1}" stroke="#000" stroke-opacity=".6" stroke-width=".8"></line>')
        elif p.style=='ink':
            p.add(f'<circle cx="{sx}" cy="{sy}" r="2.4" fill="{CREAM}" stroke="{INK}" stroke-width=".9"></circle><line x1="{sx-1.4}" y1="{sy-1}" x2="{sx+1.4}" y2="{sy+1}" stroke="{INK}" stroke-width=".8"></line>')
        else:
            p.add(f'<circle cx="{sx}" cy="{sy}" r="2.2" fill="{INK}" opacity=".35"></circle>')

def cable(p,d):
    if p.style=='studio':
        b=p.blur(3)
        p.add(f'<path d="{d}" fill="none" stroke="#000" stroke-width="5" opacity=".3" filter="url(#{b})" transform="translate(0 6)"></path>')
        p.add(f'<path d="{d}" fill="none" stroke="#161412" stroke-width="5.2" stroke-linecap="round"></path>')
        p.add(f'<path d="{d}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2" stroke-linecap="round" transform="translate(0 -1.3)"></path>')
    else:
        p.add(f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="3.4" stroke-linecap="round"></path>')

def jacks(p,xl,xr,y,chain=False,vw=200,power=None):
    for side,xe in (('l',xl),('r',xr)):
        sgn=-1 if side=='l' else 1
        if chain:
            edge=0 if side=='l' else vw
            px=xe+sgn*22
            mid=(edge+px)/2
            cable(p,f'M{edge},{y} L{f(px)},{y}')
            x0=min(px,xe+sgn*7)
            fill=p.st('#2B2826',CREAM,INK); stroke=p.st(f' stroke="{OUT}" stroke-width="1"',f' stroke="{INK}" stroke-width="1.2"','')
            p.add(f'<rect x="{f(x0)}" y="{y-5.5}" width="15" height="11" rx="2.5" fill="{fill}"{stroke}></rect>')
        x0=xe-8 if side=='l' else xe
        if p.style=='studio':
            m=p.lin('mth',[(0,'#8A8882'),(.5,'#F4F3EF'),(1,'#9B9993')])
            p.add(f'<rect x="{x0}" y="{y-9}" width="8" height="18" rx="2" fill="url(#{m})" stroke="{OUT}" stroke-width="1"></rect>')
        elif p.style=='ink':
            p.add(f'<rect x="{x0}" y="{y-9}" width="8" height="18" rx="2" fill="{CREAM}" stroke="{INK}" stroke-width="1.3"></rect>')
        else:
            p.add(f'<rect x="{x0}" y="{y-9}" width="8" height="18" rx="2" fill="#B4AEA2"></rect>')
    if power:
        x,y0=power
        fill=p.st('#1B1917',INK,INK)
        p.add(f'<rect x="{x-8}" y="{y0-8}" width="16" height="10" rx="2" fill="{fill}"></rect>')

def toggle(p,cx,cy,up=True):
    dy=-9 if up else 9
    if p.style=='studio':
        m=p.metal(); b=p.blur(3)
        p.add(f'<circle cx="{cx}" cy="{cy+2}" r="8" fill="#000" opacity=".4" filter="url(#{b})"></circle>')
        pts=' '.join(f'{f(cx+7*math.cos(math.radians(60*i)))},{f(cy+7*math.sin(math.radians(60*i)))}' for i in range(6))
        p.add(f'<polygon points="{pts}" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></polygon>')
        p.add(f'<circle cx="{cx}" cy="{cy}" r="3.4" fill="#55534E"></circle>')
        p.add(f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy+dy}" stroke="{OUT}" stroke-width="5.4" stroke-linecap="round"></line>')
        p.add(f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy+dy}" stroke="url(#{m})" stroke-width="3.6" stroke-linecap="round"></line>')
        p.add(f'<circle cx="{cx}" cy="{cy+dy}" r="1.2" fill="#fff"></circle>')
    else:
        p.add(f'<circle cx="{cx}" cy="{cy}" r="7" fill="{p.st("",CREAM,"#DAD5CA")}" stroke="{INK}" stroke-width="{p.st(0,1.3,0)}"></circle>')
        p.add(f'<line x1="{cx}" y1="{cy}" x2="{cx}" y2="{cy+dy}" stroke="{INK}" stroke-width="4.4" stroke-linecap="round"></line>')

def std(p,chain,xl=38,w=124,y=22,h=200):
    """standard enclosure with jacks, screws; returns nothing"""
    jacks(p,xl,xl+w,104,chain,power=(xl+w/2,y))
    box(p,xl,y,w,h)
    screws(p,xl,y,w,h)

def name(p,y,s,size=15,sub=None,fam=OSW,italic=False,weight=600,ls=1.2,x=100):
    text(p,x,y,s,size=size,weight=weight,fam=fam,italic=italic,ls=ls)
    if sub: text(p,x,y+10,sub,size=5.4,weight=500,ls=1.1,op=.8)

def pedal(kind,uid,style='studio',h=200,chain=False,color=None,vals=None,title=None,disp=None,label=None,cloth='#BBB09A'):
    CL=f'<pattern id="ID" patternUnits="userSpaceOnUse" width="5" height="5"><rect width="5" height="5" fill="{cloth}"></rect><path d="M0,1.2 H5 M0,3.7 H5" stroke="{dk(cloth,.25)}" stroke-width="1"></path><path d="M1.2,0 V5 M3.7,0 V5" stroke="{li(cloth,.3)}" stroke-width=".7" opacity=".8"></path></pattern>'
    C={'comp':'#B4473A','drive':'#E4A235','drive2':'#C9C1AE','fuzz':'#8E8C86','mod':'#6FA6C4','delay':'#2D5A50','reverb':'#9FCDBD','eq':'#26231F','vol':'#3A3835','amp':'#1E1C1A','cab':'#1E1C1A','delay2':'#E7DCC2','head':'#1E1C1A','preamp':'#26231F','mic':'#1E1C1A'}
    c=color or C[kind]; p=P(uid,style,c); vw=200; vh=250
    v=vals
    if kind=='comp':
        v=v or [6,7]; std(p,chain)
        led(p,100,44)
        knob(p,70,76,18,v[0],'black','SUSTAIN'); knob(p,130,76,18,v[1],'black','LEVEL')
        name(p,142,title or 'COMPRESSOR',size=11.5,ls=1.2,sub='DYNAMICS'); fsw(p,100,188)
    elif kind in('drive','drive2'):
        v=v or [4,5,7]; std(p,chain)
        led(p,100,42)
        kk='black' if kind=='drive' else 'amber'
        knob(p,68,66,16,v[0],kk,'DRIVE'); knob(p,132,66,16,v[2],kk,'LEVEL'); knob(p,100,108,11.5,v[1],kk,'TONE')
        if kind=='drive': name(p,152,title or 'OVERDRIVE',size=12.5,ls=1.6)
        else: name(p,152,title or 'BOOST',size=14,sub='TRANSPARENT DRIVE')
        fsw(p,100,190)
    elif kind=='mod':
        v=v or [3,6]; std(p,chain)
        led(p,100,42,color='#4FA3FF')
        knob(p,68,72,17,v[0],'cream','RATE'); knob(p,132,72,17,v[1],'cream','DEPTH')
        toggle(p,100,116); text(p,100,134,'VIBE / CHORUS',size=5.2)
        name(p,156,title or 'CHORUS',size=13,ls=3); fsw(p,100,190)
    elif kind=='reverb':
        v=v or [2,5,2]; std(p,chain)
        led(p,100,40,color='#35C36B')
        knob(p,100,78,23,v[1],'silver','DECAY')
        knob(p,60,128,10.5,v[0],'silver','MIX'); knob(p,140,128,10.5,v[2],'silver','PRE')
        name(p,160,title or 'SPRING',size=12.5,ls=3); fsw(p,100,192)
    elif kind=='fuzz':
        v=v or [8,6]
        jacks(p,20,180,104,chain,power=(100,26)); box(p,20,26,160,196,rx=14); screws(p,20,26,160,196)
        name(p,62,title or 'FUZZ',size=17,ls=7)
        led(p,100,84)
        knob(p,62,116,23,v[0],'black','FUZZ'); knob(p,138,116,23,v[1],'black','VOLUME')
        fsw(p,100,188,17)
    elif kind in('delay','delay2'):
        v=v or [5,4,3]
        jacks(p,14,186,104,chain,power=(100,22)); box(p,14,22,172,200,rx=12); screws(p,14,22,172,200)
        dtxt=disp or '300'
        if style=='studio':
            p.add(f'<rect x="62" y="42" width="76" height="27" rx="3" fill="#0B0D0B" stroke="#000" stroke-width="1.2"></rect>')
            p.add(f'<rect x="64" y="44" width="72" height="23" rx="2" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"></rect>')
            b=p.blur(3)
            p.add(f'<text x="92" y="63" font-family="{MONO}" font-size="17" font-weight="700" text-anchor="middle" fill="#F5B94C" filter="url(#{b})" opacity=".8">{dtxt}</text>')
            p.add(f'<text x="92" y="63" font-family="{MONO}" font-size="17" font-weight="700" text-anchor="middle" fill="#FFD27A">{dtxt}</text>')
            p.add(f'<text x="124" y="63" font-family="{MONO}" font-size="7" font-weight="600" text-anchor="middle" fill="#F5B94C">ms</text>')
        else:
            p.add(f'<rect x="62" y="42" width="76" height="27" rx="3" fill="{INK}"></rect><text x="100" y="62" font-family="{MONO}" font-size="15" font-weight="700" text-anchor="middle" fill="{AMBER}">{dtxt}</text>')
        kk='cream' if kind=='delay' else 'black'
        knob(p,52,106,14,v[0],kk,'TIME'); knob(p,100,106,14,v[1],kk,'REPEATS'); knob(p,148,106,14,v[2],kk,'MIX')
        name(p,152,title or 'DELAY',size=13,ls=4)
        led(p,58,166,2.6); led(p,142,166,2.6,color='#F5B94C')
        fsw(p,58,192,14); fsw(p,142,192,14)
        text(p,100,195,'TAP',size=5.4,anchor='middle')
    elif kind=='eq':
        v=v or [3.6,4.3,5,5.7,6.4]; std(p,chain)
        led(p,100,40)
        p.add(f'<line x1="54" y1="88" x2="146" y2="88" stroke="{p.on}" stroke-width=".6" opacity=".5"></line>')
        for i,val in enumerate(v):
            x=62+19*i; cy=122-val*6.8
            p.add(f'<rect x="{x-1.6}" y="54" width="3.2" height="68" rx="1.6" fill="{p.st("#050505",INK,INK)}" stroke="{p.st("#4a4744",INK,INK)}" stroke-width=".6"></rect>')
            if style=='studio':
                g=p.lin('sl',[(0,li(AMBER,.4)),(.5,AMBER),(1,dk(AMBER,.3))])
                p.add(f'<rect x="{x-6}" y="{f(cy-3.6)}" width="12" height="7.2" rx="1.6" fill="url(#{g})" stroke="{OUT}" stroke-width=".8"></rect><line x1="{x-4}" y1="{f(cy)}" x2="{x+4}" y2="{f(cy)}" stroke="{OUT}" stroke-width=".8"></line>')
            else:
                p.add(f'<rect x="{x-6}" y="{f(cy-3.6)}" width="12" height="7.2" rx="1.6" fill="{AMBER}" stroke="{INK}" stroke-width="{p.st(0,1,0)}"></rect>')
        text(p,62,135,'LOW',size=5.2); text(p,138,135,'HIGH',size=5.2)
        name(p,157,title or 'TILT EQ',size=13,ls=3); fsw(p,100,192)
    elif kind=='vol':
        jacks(p,48,152,104,chain)
        box(p,48,18,104,208,rx=12)
        if style=='studio':
            g=p.lin('rub',[(0,'#34312E'),(1,'#141211')])
            p.add(f'<rect x="57" y="27" width="86" height="170" rx="7" fill="url(#{g})" stroke="#000" stroke-width="1.2"></rect>')
            for i in range(17):
                yy=37+i*9.2
                p.add(f'<rect x="64" y="{f(yy)}" width="72" height="4.2" rx="2.1" fill="#0A0908"></rect><rect x="64" y="{f(yy-.9)}" width="72" height="1" rx=".5" fill="#fff" opacity=".13"></rect>')
        else:
            p.add(f'<rect x="57" y="27" width="86" height="170" rx="7" fill="{p.st("",CREAM,dk(c,.3))}" stroke="{INK}" stroke-width="{p.st(0,1.4,0)}"></rect>')
            for i in range(17):
                p.add(f'<line x1="64" y1="{f(39+i*9.2)}" x2="136" y2="{f(39+i*9.2)}" stroke="{INK}" stroke-width="2.4" stroke-linecap="round"></line>')
        text(p,100,213,title or 'VOLUME',size=7.5,ls=3)
    elif kind=='amp':
        vw=290; v=v or [3.5,5,5.5,6,5,5.5]
        if chain:
            cable(p,'M0,104 L40,104'); cable(p,'M290,104 L250,104')
        if style=='studio':
            b=p.blur(7)
            p.add(f'<rect x="28" y="60" width="234" height="176" rx="10" fill="#000" opacity=".36" filter="url(#{b})"></rect>')
            p.add('<rect x="46" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect><rect x="218" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect>')
            m=p.metal()
            p.add(f'<path d="M112,36 Q145,14 178,36" fill="none" stroke="{OUT}" stroke-width="9" stroke-linecap="round"></path><path d="M112,36 Q145,14 178,36" fill="none" stroke="#3B3835" stroke-width="6" stroke-linecap="round"></path>')
            p.add(f'<rect x="103" y="31" width="16" height="9" rx="2" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></rect><rect x="171" y="31" width="16" height="9" rx="2" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></rect>')
            g=p.lin('tol',[(0,li(c,.1)),(.2,c),(1,dk(c,.4))])
            p.add(f'<rect x="22" y="38" width="246" height="190" rx="11" fill="url(#{g})" stroke="{OUT}" stroke-width="1.5"></rect>')
            gr=p.grain()
            p.add(f'<rect x="22" y="38" width="246" height="190" rx="11" fill="{'#fff' if lum(c)<.4 else '#000'}" opacity=".1" filter="url(#{gr})"></rect>')
            p.add('<rect x="24.5" y="40.5" width="241" height="185" rx="9" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.2"></rect>')
            # panel
            pm=p.lin('pan',[(0,'#F3F1EB'),(.5,'#CFCCC4'),(1,'#A9A69E')])
            p.add(f'<rect x="36" y="52" width="218" height="34" rx="3" fill="url(#{pm})" stroke="{OUT}" stroke-width="1"></rect>')
            p.add(f'<circle cx="50" cy="69" r="4.6" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></circle><circle cx="50" cy="69" r="2" fill="#0A0908"></circle>')
            p.on=INK
            for i,val in enumerate(v):
                knob(p,76+27*i,69,8,val,'black',None,ticks=False)
            led(p,240,69,3.2,color='#E5382B')
            # grille
            cl=p.d('cloth',CL)
            p.add(f'<rect x="36" y="94" width="218" height="122" rx="4" fill="url(#{cl})" stroke="{OUT}" stroke-width="1"></rect>')
            sp=p.rad('spk',[(0,'#000'),(.6,'#000'),(1,'#000')])
            sh=p.d('spk2','<radialGradient id="ID" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".34"></stop><stop offset=".28" stop-color="#000" stop-opacity=".2"></stop><stop offset=".85" stop-color="#000" stop-opacity=".16"></stop><stop offset="1" stop-color="#000" stop-opacity="0"></stop></radialGradient>')
            p.add(f'<circle cx="145" cy="155" r="54" fill="url(#{sh})"></circle>')
            vg=p.d('vig','<linearGradient id="ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"></stop><stop offset=".25" stop-color="#000" stop-opacity="0"></stop><stop offset="1" stop-color="#000" stop-opacity=".12"></stop></linearGradient>')
            p.add(f'<rect x="36" y="94" width="218" height="122" rx="4" fill="url(#{vg})"></rect>')
            p.add('<rect x="38.5" y="96.5" width="213" height="117" rx="3" fill="none" stroke="#EFE7D2" stroke-width="1.4"></rect>')
            p.add(f'<rect x="46" y="103" width="34" height="9" rx="1.5" fill="url(#{m})" stroke="{OUT}" stroke-width=".7"></rect>')
            for (cx_,cy_,rot) in ((22,38,0),(268,38,90),(268,228,180),(22,228,270)):
                p.add(f'<path d="M0,0 H17 Q13,5 9,9 Q5,13 0,17 Z" fill="url(#{m})" stroke="{OUT}" stroke-width="1" transform="translate({cx_} {cy_}) rotate({rot})"></path>')
        else:
            p.add(f'<rect x="22" y="38" width="246" height="190" rx="10" fill="{c}" stroke="{INK}" stroke-width="1.6"></rect><rect x="36" y="94" width="218" height="122" fill="{CREAM}"></rect><rect x="36" y="52" width="218" height="34" fill="#DAD5CA"></rect>')
    elif kind=='cab':
        vw=250
        if chain:
            cable(p,'M0,104 L40,104'); cable(p,'M250,104 L220,104')
        if style=='studio':
            b=p.blur(7); m=p.metal()
            p.add(f'<rect x="20" y="70" width="216" height="168" rx="10" fill="#000" opacity=".36" filter="url(#{b})"></rect>')
            p.add('<rect x="36" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect><rect x="188" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect>')
            g=p.lin('tol',[(0,li(c,.1)),(.2,c),(1,dk(c,.4))])
            p.add(f'<rect x="14" y="48" width="222" height="180" rx="11" fill="url(#{g})" stroke="{OUT}" stroke-width="1.5"></rect>')
            gr=p.grain()
            p.add(f'<rect x="14" y="48" width="222" height="180" rx="11" fill="{'#fff' if lum(c)<.4 else '#000'}" opacity=".1" filter="url(#{gr})"></rect>')
            p.add('<rect x="16.5" y="50.5" width="217" height="175" rx="9" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.2"></rect>')
            cl=p.d('cloth',CL)
            p.add(f'<rect x="27" y="61" width="196" height="154" rx="4" fill="url(#{cl})" stroke="{OUT}" stroke-width="1"></rect>')
            sh=p.d('spk2','<radialGradient id="ID" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".34"></stop><stop offset=".28" stop-color="#000" stop-opacity=".2"></stop><stop offset=".85" stop-color="#000" stop-opacity=".16"></stop><stop offset="1" stop-color="#000" stop-opacity="0"></stop></radialGradient>')
            p.add(f'<circle cx="78" cy="138" r="46" fill="url(#{sh})"></circle><circle cx="172" cy="138" r="46" fill="url(#{sh})"></circle>')
            vg=p.d('vig','<linearGradient id="ID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"></stop><stop offset=".25" stop-color="#000" stop-opacity="0"></stop><stop offset="1" stop-color="#000" stop-opacity=".12"></stop></linearGradient>')
            p.add(f'<rect x="27" y="61" width="196" height="154" rx="4" fill="url(#{vg})"></rect>')
            p.add('<rect x="29.5" y="63.5" width="191" height="149" rx="3" fill="none" stroke="#EFE7D2" stroke-width="1.4"></rect>')
            for (cx_,cy_,rot) in ((14,48,0),(236,48,90),(236,228,180),(14,228,270)):
                p.add(f'<path d="M0,0 H17 Q13,5 9,9 Q5,13 0,17 Z" fill="url(#{m})" stroke="{OUT}" stroke-width="1" transform="translate({cx_} {cy_}) rotate({rot})"></path>')
        else:
            p.add(f'<rect x="14" y="48" width="222" height="180" rx="10" fill="{c}" stroke="{INK}" stroke-width="1.6"></rect><rect x="27" y="61" width="196" height="154" fill="{CREAM}"></rect>')
    elif kind=='mic':
        m=p.metal(); b3=p.blur(3); mh=p.lin('mth',[(0,'#8A8882'),(.5,'#F4F3EF'),(1,'#9B9993')],x2=1,y2=0)
        p.add(f'<ellipse cx="100" cy="238" rx="40" ry="6" fill="#000" opacity=".35" filter="url(#{b3})"></ellipse>')
        p.add(f'<ellipse cx="100" cy="233" rx="34" ry="6.5" fill="#1B1917" stroke="{OUT}" stroke-width="1.2"></ellipse><ellipse cx="100" cy="231" rx="26" ry="3.6" fill="#fff" opacity=".1"></ellipse>')
        p.add(f'<rect x="96.5" y="150" width="7" height="82" fill="url(#{mh})" stroke="{OUT}" stroke-width="1"></rect>')
        # yoke
        p.add(f'<path d="M62,92 V132 Q62,152 82,152 H118 Q138,152 138,132 V92" fill="none" stroke="{OUT}" stroke-width="7.5" stroke-linecap="round"></path><path d="M62,92 V132 Q62,152 82,152 H118 Q138,152 138,132 V92" fill="none" stroke="#D5D3CD" stroke-width="5" stroke-linecap="round"></path><path d="M62,92 V132 Q62,152 82,152 H118 Q138,152 138,132 V92" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2" stroke-linecap="round" transform="translate(-1 -1)"></path>')
        # body
        p.add(f'<rect x="76" y="26" width="48" height="118" rx="20" fill="#000" opacity=".3" filter="url(#{b3})" transform="translate(0 5)"></rect>')
        bg=p.lin('rib',[(0,'#77746F'),(.18,'#F1EFEA'),(.5,'#C9C7C1'),(.85,'#8C8A85'),(1,'#5E5C58')],x2=1,y2=0)
        p.add(f'<rect x="74" y="24" width="52" height="120" rx="22" fill="url(#{bg})" stroke="{OUT}" stroke-width="1.5"></rect>')
        cp=p.d('ribc','<clipPath id="ID"><rect x="80" y="32" width="40" height="80" rx="16"></rect></clipPath>')
        p.add(f'<rect x="80" y="32" width="40" height="80" rx="16" fill="#191715" stroke="{OUT}" stroke-width="1"></rect>')
        sl=''.join(f'<rect x="80" y="{36+i*5.2:.1f}" width="40" height="2.6" fill="url(#{bg})" opacity=".92"></rect>' for i in range(15))
        p.add(f'<g clip-path="url(#{cp})">{sl}<rect x="97.5" y="32" width="5" height="80" fill="url(#{bg})"></rect></g>')
        p.add(f'<rect x="74" y="116" width="52" height="5" fill="#000" opacity=".28"></rect>')
        p.add(f'<rect x="88" y="126" width="24" height="8" rx="2" fill="#191715"></rect>')
        for sx in (66,134):
            p.add(f'<circle cx="{sx}" cy="92" r="6.5" fill="url(#{m})" stroke="{OUT}" stroke-width="1"></circle><circle cx="{sx}" cy="92" r="2.2" fill="#55534E"></circle>')
    elif kind=='head':
        vw=290; v=v or [3.5,5,5.5,6,5,5.5]
        if chain: cable(p,'M0,104 L40,104'); cable(p,'M290,104 L250,104')
        b=p.blur(7); m=p.metal(); gr=p.grain()
        p.add(f'<rect x="28" y="110" width="234" height="126" rx="10" fill="#000" opacity=".36" filter="url(#{b})"></rect>')
        p.add('<rect x="46" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect><rect x="218" y="226" width="26" height="10" rx="2" fill="#0B0A09"></rect>')
        p.add(f'<path d="M112,92 Q145,70 178,92" fill="none" stroke="{OUT}" stroke-width="9" stroke-linecap="round"></path><path d="M112,92 Q145,70 178,92" fill="none" stroke="#3B3835" stroke-width="6" stroke-linecap="round"></path>')
        p.add(f'<rect x="103" y="87" width="16" height="9" rx="2" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></rect><rect x="171" y="87" width="16" height="9" rx="2" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></rect>')
        g=p.lin('tol',[(0,li(c,.1)),(.2,c),(1,dk(c,.4))])
        p.add(f'<rect x="22" y="94" width="246" height="134" rx="11" fill="url(#{g})" stroke="{OUT}" stroke-width="1.5"></rect>')
        p.add(f'<rect x="22" y="94" width="246" height="134" rx="11" fill="#fff" opacity=".1" filter="url(#{gr})"></rect>')
        p.add('<rect x="24.5" y="96.5" width="241" height="129" rx="9" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.2"></rect>')
        cl=p.d('cloth',CL)
        p.add(f'<rect x="36" y="108" width="218" height="60" rx="4" fill="url(#{cl})" stroke="{OUT}" stroke-width="1"></rect><rect x="38.5" y="110.5" width="213" height="55" rx="3" fill="none" stroke="#EFE7D2" stroke-width="1.4"></rect>')
        p.add(f'<rect x="46" y="117" width="34" height="9" rx="1.5" fill="url(#{m})" stroke="{OUT}" stroke-width=".7"></rect>')
        pm=p.lin('pan',[(0,'#F3F1EB'),(.5,'#CFCCC4'),(1,'#A9A69E')])
        p.add(f'<rect x="36" y="176" width="218" height="38" rx="3" fill="url(#{pm})" stroke="{OUT}" stroke-width="1"></rect>')
        p.add(f'<circle cx="50" cy="195" r="4.6" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></circle><circle cx="50" cy="195" r="2" fill="#0A0908"></circle>')
        p.on=INK
        for i,val in enumerate(v): knob(p,76+27*i,195,9,val,'black',None,ticks=False)
        led(p,240,195,3.2,color='#E5382B')
        for (cx_,cy_,rot) in ((22,94,0),(268,94,90),(268,228,180),(22,228,270)):
            p.add(f'<path d="M0,0 H17 Q13,5 9,9 Q5,13 0,17 Z" fill="url(#{m})" stroke="{OUT}" stroke-width="1" transform="translate({cx_} {cy_}) rotate({rot})"></path>')
    elif kind=='preamp':
        vw=290; v=v or [4,6,5,5,6,7]
        if chain: cable(p,'M0,104 L60,104 L60,150'); cable(p,'M290,104 L230,104 L230,150')
        b=p.blur(7); m=p.metal(); gr=p.grain()
        p.add(f'<rect x="16" y="140" width="258" height="80" rx="6" fill="#000" opacity=".36" filter="url(#{b})"></rect>')
        p.add(f'<rect x="10" y="126" width="270" height="8" rx="3" fill="{dk(c,.5)}" stroke="{OUT}" stroke-width="1.2"></rect>')
        em=p.lin('mth',[(0,'#8A8882'),(.5,'#F4F3EF'),(1,'#9B9993')])
        p.add(f'<rect x="6" y="132" width="278" height="80" rx="4" fill="url(#{m})" stroke="{OUT}" stroke-width="1.5"></rect>')
        g=p.lin('pre',[(0,li(c,.16)),(.5,c),(1,dk(c,.2))])
        p.add(f'<rect x="28" y="132" width="234" height="80" fill="url(#{g})" stroke="{OUT}" stroke-width="1.2"></rect>')
        p.add(f'<rect x="28" y="132" width="234" height="80" fill="#000" opacity=".14" filter="url(#{gr})"></rect>')
        for sx in (17,273):
            for sy in (146,198):
                p.add(f'<ellipse cx="{sx}" cy="{sy}" rx="4.6" ry="3.2" fill="#0A0908"></ellipse>')
        p.on=CREAM
        p.add(f'<circle cx="46" cy="172" r="5.4" fill="url(#{m})" stroke="{OUT}" stroke-width=".9"></circle><circle cx="46" cy="172" r="2.3" fill="#0A0908"></circle>')
        text(p,46,192,'INPUT',size=5)
        labs=['GAIN','BASS','MID','TREBLE','PRES','MASTER']
        for i,val in enumerate(v): knob(p,76+30*i,168,10,val,'silver',labs[i],ticks=False)
        led(p,248,168,3.2,color='#F5B94C')
        text(p,248,192,'ON',size=5)
        text(p,145,146,title or 'PREAMP',size=6.5,ls=4,op=.85)
    return p.svg(vw,vh,h,label or kind)

def dial(uid,frac,size=60,accent=AMBER,track='#DCDFE2'):
    p=P(uid,'studio','#FFFFFF'); cx=cy=32; R=27
    def pt(a): 
        r=math.radians(a); return f'{f(cx+R*math.sin(r))},{f(cy-R*math.cos(r))}'
    a1=-135+270*max(0,min(1,frac))
    p.add(f'<path d="M{pt(-135)} A{R},{R} 0 1 1 {pt(135)}" fill="none" stroke="{track}" stroke-width="3" stroke-linecap="round"></path>')
    if frac>0.004:
        p.add(f'<path d="M{pt(-135)} A{R},{R} 0 {1 if a1+135>180 else 0} 1 {pt(a1)}" fill="none" stroke="{accent}" stroke-width="3" stroke-linecap="round"></path>')
    knob(p,cx,cy,19,frac*10,'black',None,ticks=False)
    return p.svg(64,64,size,'dial')
