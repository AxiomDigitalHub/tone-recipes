import json,sys,os
sys.path.insert(0,'.')
from gear import pedal,dial,AMBER
from logo import logo
ROOT='../root/project'; PRE='../preview'
SANS="Geist, -apple-system, 'Helvetica Neue', Arial, sans-serif"; MONO="'Geist Mono', ui-monospace, Menlo, Consolas, monospace"
PAPER='#ffffff';WASH='#f6f6f4';INV='#0c0d0e';ONINV='#f4f4f2';ONINV2='#b9bdc2';INK='#131416';INK2='#4a4f55';INK3='#666c73';LINE='#dcdfe2';LINE2='#eceef0';LSTR='#858b92';AMBD='#7A5200'
FONT='<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&amp;family=Geist+Mono:wght@400;500&amp;display=swap" rel="stylesheet">'
HELMET=f'''{FONT}
<style>
body{{margin:0}}
a{{color:inherit;text-decoration:none}}a:hover{{opacity:.78}}
.r-sm{{border-radius:6px;corner-shape:squircle}}.r-md{{border-radius:12px;corner-shape:squircle}}.r-lg{{border-radius:20px;corner-shape:squircle}}.r-xl{{border-radius:28px;corner-shape:squircle}}
@supports (corner-shape: squircle){{.r-sm{{border-radius:9px}}.r-md{{border-radius:18px}}.r-lg{{border-radius:30px}}.r-xl{{border-radius:42px}}}}
</style>'''
_n=[0]
def uid():
    _n[0]+=1; return f'g{_n[0]}'
def ped(kind,h=200,**k): return pedal(kind,uid(),h=h,**k)
def dl(fr,size=60,**k): return dial(uid(),fr,size=size,**k)

T1=f'margin: 0; font-size: 40px; line-height: 44px; font-weight: 600; letter-spacing: -0.03em; color: {INK}'
T2=f'margin: 0; font-size: 28px; line-height: 34px; font-weight: 600; letter-spacing: -0.02em; color: {INK}'
T3=f'margin: 0; font-size: 20px; line-height: 26px; font-weight: 600; letter-spacing: -0.01em; color: {INK}'
LEAD=f'margin: 0; font-size: 20px; line-height: 30px; letter-spacing: -0.01em; color: {INK2}'
BODY=f'margin: 0; font-size: 16px; line-height: 26px; color: {INK}'
SM=f'margin: 0; font-size: 14px; line-height: 22px; color: {INK2}'
CAP=f'margin: 0; font-size: 13px; line-height: 18px; color: {INK3}'
DATA=f"font-family: {MONO}; font-size: 13px; line-height: 20px; color: {INK}"
LABEL='font-size: 15px; line-height: 20px; font-weight: 500; letter-spacing: -0.005em'
WRAP='max-width: 1180px; margin: 0 auto; padding: 0 24px; box-sizing: border-box'
def btn(t,kind='primary',href='#'):
    st={'primary':f'background: {INK}; color: {PAPER}; border: 1px solid {INK}','secondary':f'background: transparent; color: {INK}; border: 1px solid {LSTR}',
        'accent':f'background: {AMBER}; color: {INK}; border: 1px solid {AMBER}','light':f'background: {ONINV}; color: {INK}; border: 1px solid {ONINV}','ghost':f'background: transparent; color: {ONINV}; border: 1px solid #70767d'}[kind]
    return f'<a href="{href}" style="display: inline-flex; align-items: center; justify-content: center; height: 48px; padding: 0 22px; border-radius: 999px; box-sizing: border-box; white-space: nowrap; {LABEL}; {st}">{t}</a>'
CHEV=f'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M9 6l6 6-6 6"></path></svg>'
SEARCH='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>'
TICK='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>'
DOWN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M12 4v12M6.5 11l5.5 5.5 5.5-5.5M5 20h14"></path></svg>'

def header(active):
    items=[('Tones','Browse.dc.html'),('Learn','Learn.dc.html'),('News','News.dc.html'),('Pricing','Pricing.dc.html')]
    nav=''
    for t,h in items:
        a=t==active
        nav+=f'<a href="{h}" style="display: inline-flex; align-items: center; height: 64px; box-sizing: border-box; border-bottom: 2px solid {AMBER if a else "transparent"}; border-top: 2px solid transparent; {LABEL}; color: {INK if a else INK2}">{t}</a>'
    return f'''<header style="border-bottom: 1px solid {LINE}; background: {PAPER}">
<div style="{WRAP}; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; min-height: 64px">
<div style="display: flex; align-items: center; gap: 40px; flex-wrap: wrap">
<a href="#" aria-label="Fader &amp; Knob home" style="display: inline-flex; align-items: center; height: 64px">{logo(38,INK)}</a>
<nav aria-label="Main" style="display: flex; align-items: center; gap: 28px; flex-wrap: wrap">{nav}</nav>
</div>
<div style="display: flex; align-items: center; gap: 12px">
<button type="button" aria-label="Search" style="display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 999px; border: 1px solid {LSTR}; background: transparent; color: {INK}; cursor: pointer; padding: 0">{SEARCH}</button>
<a href="#" style="display: inline-flex; align-items: center; height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid {LSTR}; box-sizing: border-box; {LABEL}; color: {INK}">My rig</a>
</div>
</div>
</header>'''

def footer():
    def col(title,links):
        return f'<div style="display: flex; flex-direction: column; gap: 10px; min-width: 150px"><p style="{SM}; color: {INK}; font-weight: 600">{title}</p>'+''.join(f'<a href="#" style="font-size: 14px; line-height: 22px; color: {INK2}">{l}</a>' for l in links)+'</div>'
    return f'''<footer style="border-top: 1px solid {LINE}; background: {PAPER}">
<div style="{WRAP}; padding-top: 64px; padding-bottom: 40px; display: flex; flex-direction: column; gap: 48px">
<div style="display: flex; flex-wrap: wrap; gap: 48px; justify-content: space-between">
<div style="display: flex; flex-direction: column; gap: 14px; max-width: 320px">{logo(44,INK)}<p style="{SM}">Tone recipes for modeler players. Every recipe is built from the original recording: the gear, the chain, the sources.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 48px">
{col('Explore',['Browse tones','Ask Axl (tone chat)','Gear','Compare','Request a tone'])}
{col('Learn',['Learning center','Platform guides','How it works','News','Community hub','The experiment'])}
{col('Site',['About','Affiliate disclosure','Privacy','Terms'])}
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 16px 32px; justify-content: space-between; align-items: center; border-top: 1px solid {LINE2}; padding-top: 24px">
<p style="{CAP}">Part of Guitar Nerd Tools: <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Fader &amp; Knob</a> for tone, <a href="https://diagramwiring.com" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Diagram Wiring</a> for wiring.</p>
<p style="{CAP}">© 2026 Axiom Digital</p>
</div>
</div>
</footer>'''

def dialcell(label,val,fr,size=60,inv=False):
    lc=ONINV2 if inv else INK2; vc=ONINV if inv else INK
    return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 64px">{dl(fr,size,track="#2b2e32" if inv else "#DCDFE2")}<span style="font-size: 13px; line-height: 18px; color: {lc}">{label}</span><span style="{DATA}; color: {vc}; font-weight: 500">{val}</span></div>'

GTR={'strat':('b649af0512a32bb9fb7510ede630b016','Strat style guitar in fiesta red'),'tele':('4036632516bcaea61776cc02ec4de4c1','Tele style guitar in butterscotch blonde'),'lp':('86dc649b27c702f8b491040fa8a4df50','Les Paul style guitar in gold top'),'sg':('6a8955a40680e2f576659942bec2322a','SG style guitar in cherry'),'335':('ef803c1424627fde7c4a8b9ca2f4eddd','335 style semi-hollow guitar in natural blonde'),'hss':('e91233b593b1aa1303684cee0adac449','HSS superstrat guitar in green'),'offset':('6150dea00f36456b06db9c8890448cc4','Offset guitar in surf green'),'p90':('6a30db21cebf472ae66eb1a374dd7d18','Single-cut P-90 guitar in TV yellow'),'prs':('8f06f5e7e7cf8654d3312100ba81a4b1','PRS style guitar in blue'),'firebird':('5381e4768f9282c1e6cdaf106e0e2585','Firebird style guitar in tobacco sunburst'),'v':('a779e51c5ba0e937bc0509daac778eaf','Flying V style guitar in natural korina'),'rg':('a46525259461f9965653f2be664c9008','RG style guitar in purple'),'explorer':('f46c800a86f9346d9309d3b84ec45446','Explorer style guitar in black')}
def gtr(k,h):
    i,alt=GTR[k]
    return f'<img src="/_blob/{i}" alt="{alt}" width="{h*400/316:.0f}" height="{h}" style="display: block; flex-shrink: 0">'

# ---------- recipe data (Sultans of Swing, from the live page) ----------
AMPV=[3.5,5,5.5,6,5,5.5]
def chain_row(h,names=None):
    items=[('vol',{}, 'Volume','Volume Pedal'),('comp',{'vals':[6,7]},'Compressor','Red Squeeze'),('drive',{'vals':[1.5,5,7]},'Drive','Scream 808'),
           ('drive2',{'vals':[2,5.5,7]},'Drive','Minotaur'),('amp',{'vals':AMPV},'Amp','US Deluxe Vib'),('cab',{},'Cab','2x12 Double C12N'),
           ('reverb',{'vals':[1.8,1.5,2]},'Reverb','Spring'),('eq',{},'EQ','Tilt')]
    out=''
    for i,(k,kw,typ,nm) in enumerate(items):
        if names: nm=names[i]
        out+=f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; flex-shrink: 0">{ped(k,h,label=nm,**kw)}<span style="font-size: 13px; line-height: 18px; color: {INK3}">{typ}</span><span style="font-size: 14px; line-height: 18px; font-weight: 600; color: {INK}; text-align: center">{nm}</span></div>'
    return out

# ---------- HOME ----------
def home():
    hero_card=f'''<div class="r-lg" style="background: #ffffff; padding: 28px; display: flex; flex-direction: column; gap: 20px; box-sizing: border-box">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap">
<div style="display: flex; flex-direction: column; gap: 2px"><h2 style="{T3}">Sultans of Swing</h2><p style="{SM}">Mark Knopfler, Dire Straits, 1978</p></div>
<span style="{DATA}; color: {INK3}">8 blocks</span>
</div>
<div style="display: flex; justify-content: center; align-items: center; overflow: hidden">{ped('comp',132,vals=[6,7])}{ped('drive',132,vals=[1.5,5,7])}{ped('drive2',132,vals=[2,5.5,7])}{ped('amp',132,vals=AMPV)}</div>
<div style="border-top: 1px solid {LINE2}; padding-top: 18px; display: flex; flex-direction: column; gap: 12px">
<p style="{SM}; color: {INK}; font-weight: 600">US Deluxe Vib amp</p>
<div style="display: flex; flex-wrap: wrap; gap: 14px 10px; justify-content: space-between">{dialcell('Drive','3.5',.35,52)}{dialcell('Bass','5.0',.5,52)}{dialcell('Mid','5.5',.55,52)}{dialcell('Treble','6.0',.6,52)}{dialcell('Presence','5.0',.5,52)}{dialcell('Ch vol','5.5',.55,52)}</div>
</div>
</div>'''
    hero=f'''<section style="padding: 12px">
<div class="r-xl" style="background: {INV}; padding: 96px 0">
<div style="{WRAP}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 64px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 28px">
<h1 style="margin: 0; font-size: 64px; line-height: 66px; font-weight: 600; letter-spacing: -0.04em; color: {ONINV}; text-wrap: balance">Tone recipes from the songs you love</h1>
<p style="{LEAD}; color: {ONINV2}; max-width: 520px">We map the full signal chain of an iconic recording and give you the exact numbers for your Helix, Quad Cortex, TONEX, Fractal, Kemper, Katana or pedalboard.</p>
<form role="search" class="r-xl" style="display: flex; align-items: center; gap: 8px; height: 56px; padding: 0 6px 0 20px; background: #ffffff; border-radius: 999px; max-width: 480px; box-sizing: border-box; color: {INK3}">
{SEARCH}
<label for="home-q" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Search tones</label>
<input id="home-q" type="search" placeholder="Try a song, artist or guitarist" style="flex: 1; min-width: 0; height: 44px; border: 0; outline: 0; background: transparent; font-family: inherit; font-size: 16px; color: {INK}">
<button type="submit" style="height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: {INK}; color: #ffffff; font-family: inherit; {LABEL}; cursor: pointer">Search</button>
</form>
<div style="display: flex; flex-wrap: wrap; gap: 12px">{btn('Browse the tones','light','Browse.dc.html')}{btn('How it works','ghost')}</div>
<p style="{SM}; color: {ONINV2}">The whole site is an open AI experiment. <a href="#" style="color: {ONINV}; text-decoration: underline; text-underline-offset: 3px">Watch it run</a>.</p>
</div>
<div style="display: flex; flex-direction: column; gap: 12px; min-width: 0">
{hero_card}
<p style="{CAP}; color: {ONINV2}">A real recipe: a Strat into a clean amp, a compressor and two light drives. Knobs sit where the recipe sets them.</p>
</div>
</div>
</div>
</section>'''
    tones=[('Sultans of Swing','Dire Straits, Mark Knopfler','1978','9','Dire Straits'),('Painkiller','Judas Priest, Glenn Tipton','1990','9','Painkiller'),
           ('Smoke on the Water','Deep Purple, Ritchie Blackmore','1972','8','Machine Head'),('Under the Bridge','Red Hot Chili Peppers, John Frusciante','1991','7','Blood Sugar Sex Magik'),
           ('Crazy Train','Ozzy Osbourne, Randy Rhoads','1980','8','Blizzard of Ozz'),('More Than a Feeling','Boston, Tom Scholz','1976','7','Boston'),
           ('Cemetery Gates','Pantera, Dimebag Darrell','1990','8','Cowboys from Hell'),('Tom Sawyer','Rush, Alex Lifeson','1981','8','Moving Pictures')]
    cards=''
    for t,who,yr,bl,alb in tones:
        cards+=f'''<a href="Recipe.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">
<div class="r-lg" style="background: {WASH}; aspect-ratio: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; overflow: hidden; border: 1px dashed {LSTR}; box-sizing: border-box; padding: 16px; text-align: center"><span style="{CAP}">Album cover</span><span style="font-size: 15px; line-height: 20px; font-weight: 500; color: {INK2}">{alb}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px">
<div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h3 style="{T3}">{t}</h3>{CHEV}</div>
<p style="{SM}">{who}</p>
<p style="{DATA}; margin: 0; color: {INK3}">{yr} · {bl} blocks</p>
</div></a>'''
    popular=f'''<section style="padding: 96px 0 0">
<div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap"><h2 style="{T2}">Popular tones</h2><a href="#" style="{LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px">See all recipes</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 40px 24px">{cards}</div>
</div></section>'''
    def step(n,t,d):
        return f'<div style="display: flex; flex-direction: column; gap: 14px"><span style="display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 999px; background: {AMBER}; color: {INK}; font-size: 15px; font-weight: 600">{n}</span><h3 style="{T3}">{t}</h3><p style="{BODY}; color: {INK2}">{d}</p></div>'
    steps=f'''<section style="padding: 96px 0 0">
<div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<h2 style="{T2}">Three steps from your favorite song to your rig</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 32px 48px">
{step(1,'Find your tone','Search by song, artist or guitarist. Every recipe is built from the original recording: the gear, the chain, the sources.')}
{step(2,'Download it','Grab the preset for Helix, Quad Cortex or Katana. On TONEX, Fractal, Kemper or pedalboards, dial it in by hand.')}
{step(3,'Rock on','Plug in and play along with the record. Tweak to taste from there. Then turn it right up to 11.')}
</div></div></section>'''
    def lrn(k,kw,t,d):
        return f'''<a href="#" style="display: flex; align-items: center; gap: 16px; color: {INK}"><div class="r-md" style="background: {PAPER}; width: 96px; height: 96px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; overflow: hidden">{ped(k,86,**kw)}</div><div style="display: flex; flex-direction: column; gap: 4px"><h3 style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{t}</h3><p style="{CAP}">{d}</p></div></a>'''
    learn=f'''<section style="padding: 96px 0 0">
<div style="background: {WASH}; padding: 96px 0">
<div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap"><div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T2}">Learn how tone works</h2><p style="{BODY}; color: {INK2}">Guides on signal chains, modeler blocks and the gear behind the records.</p></div><a href="Learn.dc.html" style="{LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px">Open the learning center</a></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 24px 40px">
{lrn('delay',{},'Which delays run out of time at slow tempos?','Modeler masterclass, 9 min read')}
{lrn('cab',{},'Can an IR do room correction on a modeler?','Modeler masterclass, 7 min read')}
{lrn('vol',{},'Does a volume pedal&#39;s tuner output cost you tone?','Signal chain')}
</div></div></div></section>'''
    news=f'''<section style="padding: 96px 12px">
<div class="r-xl" style="background: {INV}; padding: 64px 0">
<div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 32px; align-items: center; justify-content: space-between">
<div style="display: flex; flex-direction: column; gap: 8px; max-width: 520px"><h2 style="{T2}; color: {ONINV}">Get tone recipes and news</h2><p style="{BODY}; color: {ONINV2}">The sounds behind your favorite songs, plus all that&#39;s new in guitar tone.</p></div>
<form style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
<label for="nl" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Email address</label>
<input id="nl" type="email" placeholder="you@example.com" class="r-md" style="height: 48px; width: 280px; max-width: 100%; box-sizing: border-box; padding: 0 16px; border: 1px solid #70767d; background: #151618; color: {ONINV}; font-family: inherit; font-size: 16px">
<button type="submit" style="height: 48px; padding: 0 22px; border-radius: 999px; border: 0; background: {AMBER}; color: {INK}; font-family: inherit; {LABEL}; cursor: pointer">Subscribe</button>
</form></div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("")}{hero}{popular}{steps}{learn}{news}{footer()}</div>'

# ---------- RECIPE ----------
def recipe(mode='helix'):
    PB=mode=='pedal'
    def chip(t,on=False):
        st=f'background: {INK}; color: {PAPER}; border: 1px solid {INK}' if on else f'background: transparent; color: {INK}; border: 1px solid {LSTR}'
        return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="height: 44px; padding: 0 18px; border-radius: 999px; font-family: inherit; {LABEL}; cursor: pointer; {st}">{t}</button>'
    def fact(k,v): return f'<div style="display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-top: 1px solid {LINE}"><span style="{SM}">{k}</span><span style="{DATA}">{v}</span></div>'
    top=f'''<section style="padding: 32px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 8px; {CAP}"><a href="#">Tones</a><span>/</span><a href="#">Mark Knopfler</a><span>/</span><span style="color: {INK}">Sultans of Swing</span></nav>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 48px 64px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; flex-wrap: wrap; gap: 20px 24px; align-items: center">
<div class="r-md" style="width: 132px; height: 132px; flex-shrink: 0; background: {WASH}; border: 1px dashed {LSTR}; display: flex; align-items: center; justify-content: center; text-align: center; box-sizing: border-box; padding: 10px"><span style="{CAP}">Album cover</span></div>
<div style="display: flex; flex-direction: column; gap: 10px; min-width: 240px; flex: 1">
<h1 style="margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}">Sultans of Swing</h1>
<p style="{LEAD}">Mark Knopfler, Dire Straits, 1978</p>
</div></div>
<p style="{BODY}; max-width: 620px">One of the most distinctive clean guitar tones in rock. Knopfler plays with his bare fingers instead of a pick, which gives his Stratocaster a warm, rounded attack. The tone is clean and articulate: a Strat through a clean Fender amp with almost no effects.</p>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">
<a href="#" style="display: inline-flex; align-items: center; gap: 8px; height: 48px; padding: 0 22px; border-radius: 999px; background: {INK}; color: {PAPER}; {LABEL}">{DOWN}{"Download settings sheet" if PB else "Download Helix preset"}</a>
{btn('Settings PDF','secondary')}
<a href="#" style="{LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px; padding: 12px 8px">Listen on YouTube</a>
<a href="#" style="{LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px; padding: 12px 8px">Tab on Songsterr</a>
</div></div>
<div class="r-lg" style="position: relative; overflow: hidden; background: {WASH}; padding: 28px; min-height: 320px; box-sizing: border-box; display: flex; align-items: center">
<img src="/_blob/{GTR['strat'][0]}" alt="{GTR['strat'][1]}" width="260" height="205" style="position: absolute; right: -24px; top: 58px; width: 260px; height: 205px; max-width: none; transform: rotate(-10deg)">
<div style="position: relative; width: 230px; max-width: 100%; display: flex; flex-direction: column">
<h2 style="{T3}; padding-bottom: 12px">Fender Stratocaster (1961)</h2>
{fact('Pickups','SSS (neck)')}{fact('Tuning','Standard')}{fact('Strings','.010-.046')}
</div></div>
</div></div></section>'''
    stage=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px">
<h2 style="{T2}">The signal chain</h2>
<div role="group" aria-label="Settings for" style="display: flex; flex-wrap: wrap; gap: 8px">{chip('Helix',not PB)}{chip('Quad Cortex')}{chip('TONEX')}{chip('Fractal')}{chip('Kemper')}{chip('Katana')}{chip('Pedalboard',PB)}</div>
</div>
<div class="r-lg" style="background: {WASH}; padding: 40px 24px 32px; overflow-x: auto; box-sizing: border-box"><div style="display: flex; gap: 6px; width: max-content; margin: 0 auto">{chain_row(146,['Volume pedal','MXR Dyna Comp','Tube Screamer','Klon Centaur','Vibrolux Reverb','Built-in 2x10','Amp spring tank','Tilt EQ'] if PB else None)}</div></div>
<p style="{CAP}">Signal runs left to right, guitar to output. Every knob is drawn at the recipe&#39;s setting.</p>
</div></section>'''
    def card(art,nm,based,typ,dials,wide=False,brk=None):
        rows=[dials[:brk],dials[brk:]] if brk else [dials]
        d=''.join('<div style="display: flex; flex-wrap: wrap; gap: 16px 14px">'+''.join(dialcell(*x) for x in r)+'</div>' for r in rows)
        span='grid-column: 1 / -1; ' if wide else ''
        return f'''<article class="r-lg" style="{span}border: 1px solid {LINE}; background: {PAPER}; padding: 24px; display: flex; gap: 24px; flex-wrap: wrap; align-items: flex-start; box-sizing: border-box">
<div class="r-md" style="background: {WASH}; flex-shrink: 0; display: flex; align-items: center; justify-content: center; padding: 8px; box-sizing: border-box">{art}</div>
<div style="flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; flex-direction: column; gap: 2px"><div style="display: flex; justify-content: space-between; gap: 12px; align-items: baseline"><h3 style="{T3}">{nm}</h3><span style="{CAP}; white-space: nowrap">{typ}</span></div><p style="{SM}">{based}</p></div>
<div style="display: flex; flex-direction: column; gap: 20px">{d}</div>
</div></article>'''
    cards=''.join([
     card(ped('vol',150),'Volume Pedal','Volume pedal','Volume',[('Pedal','100%',1.0)]),
     card(ped('comp',150,vals=[6,7]),'Red Squeeze','Based on the MXR Dyna Comp','Compressor',[('Sensitivity','0.6',.6),('Output','0.7',.7),('Mix','75',.75),('Level','0 dB',.5)]),
     card(ped('drive',150,vals=[1.5,5,7]),'Scream 808','Based on the Tube Screamer, set as a warm boost','Drive',[('Gain','1.5',.15),('Tone','5.0',.5),('Level','7.0',.7)]),
     card(ped('drive2',150,vals=[2,5.5,7]),'Minotaur','Based on the Klon Centaur, an alternate clean boost','Drive',[('Gain','2.0',.2),('Tone','5.5',.55),('Level','7.0',.7)]),
     card(ped('amp',190,vals=AMPV),'US Deluxe Vib','Based on the Fender Vibrolux Reverb, clean','Amp',[('Drive','3.5',.35),('Bass','5.0',.5),('Mid','5.5',.55),('Treble','6.0',.6),('Presence','5.0',.5),('Ch vol','5.5',.55),('Master','10',1.0),('Bias','5.5',.55),('Bias X','5.0',.5),('Sag','5.5',.55),('Hum','5.0',.5),('Ripple','5.0',.5)],wide=True,brk=7),
     card(ped('cab',150),'2x12 Double C12N','Based on the Vibrolux Reverb built-in speakers','Cab',[('Low cut','19.9 Hz',0.0),('High cut','20.1 kHz',1.0),('Level','0 dB',.5),('Pan','0.5',.5),('Delay','0',0.0)]),
     card(ped('reverb',150,vals=[1.8,1.5,2]),'Spring','Based on the Vibrolux Reverb spring tank','Reverb',[('Mix','18',.18),('Decay','0.5 s',.15),('Predelay','20 ms',.2),('Low cut','200 Hz',.38),('High cut','6 kHz',.22)]),
     card(ped('eq',150),'Tilt','Tilt EQ for global brightness','EQ',[('Tilt','0.5',.5),('Center','1 kHz',.55),('Level','0',.5)]),
    ])
    blocks=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T2}">Every knob, broken out</h2><p style="{BODY}; color: {INK2}">Helix values for all 8 blocks, in signal order.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr)); gap: 24px">{cards}</div>
</div></section>'''
    check=f'''<section style="padding: 64px 0 96px"><div style="{WRAP}; display: flex; flex-direction: column; gap: 20px">
<h2 style="{T2}">What we checked</h2>
<div class="r-md" style="background: #eef6ef; padding: 20px 24px; display: flex; gap: 12px; align-items: flex-start; color: #2f6b3a; max-width: 760px; box-sizing: border-box">{TICK}<p style="{BODY}"><strong style="font-weight: 600; color: #2f6b3a">Pass.</strong> The Helix preset builds complete: every block in the recipe is in the file.</p></div>
<p style="{CAP}; max-width: 760px">Computed by a program, on this recipe, every time this page is built. <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">How this works</a></p>
</div></section>'''
    if PB:
        EXT='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0"><path d="M14 5h5v5M19 5l-8 8M11 7H6v11h11v-5"></path></svg>'
        def pcard(art,nm,note,dials,buy='shop',wide=False,brk=None):
            rows=[dials[:brk],dials[brk:]] if brk else [dials]
            d=''.join('<div style="display: flex; flex-wrap: wrap; gap: 16px 14px">'+''.join(dialcell(*x) for x in r)+'</div>' for r in rows)
            if buy=='shop':
                foot=f'''<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; border-top: 1px solid {LINE2}; padding-top: 16px"><div style="display: flex; align-items: center; gap: 14px"><div class="r-sm" style="width: 64px; height: 64px; flex-shrink: 0; border: 1px dashed {LSTR}; display: flex; align-items: center; justify-content: center; text-align: center; {CAP}; font-size: 11px; line-height: 14px">Retailer photo</div><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; line-height: 20px; font-weight: 600; color: {INK}">[PRICE]</span><span style="{CAP}">Live from the retailer feed</span></div></div><div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center"><button type="button" aria-pressed="false" style="height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid {LSTR}; background: transparent; font-family: inherit; {LABEL}; color: {INK}; cursor: pointer">I own this</button><a href="#" rel="sponsored nofollow" style="display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 18px; border-radius: 999px; background: {INK}; color: {PAPER}; {LABEL}">Check price at [RETAILER]{EXT}</a></div></div>'''
            else:
                foot=f'<div style="border-top: 1px solid {LINE2}; padding-top: 16px"><p style="{SM}">{buy}</p></div>'
            span='grid-column: 1 / -1; ' if wide else ''
            return f'''<article class="r-lg" style="{span}border: 1px solid {LINE}; background: {PAPER}; padding: 24px; display: flex; flex-direction: column; gap: 20px; box-sizing: border-box"><div style="display: flex; gap: 24px; flex-wrap: wrap; align-items: flex-start">
<div class="r-md" style="background: {WASH}; flex-shrink: 0; display: flex; align-items: center; justify-content: center; padding: 8px; box-sizing: border-box">{art}</div>
<div style="flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 16px"><div style="display: flex; flex-direction: column; gap: 2px"><h3 style="{T3}">{nm}</h3><p style="{SM}">{note}</p></div><div style="display: flex; flex-direction: column; gap: 20px">{d}</div></div></div>{foot}</article>'''
        pcards=''.join([
          pcard(ped('comp',150,vals=[6,7]),'MXR Dyna Comp','Compressor, first in the chain.',[('Sensitivity','0.6',.6),('Output','0.7',.7)]),
          pcard(ped('drive',150,vals=[1.5,5,7]),'Tube Screamer','Set as a warm boost, not a distortion.',[('Gain','1.5',.15),('Tone','5.0',.5),('Level','7.0',.7)]),
          pcard(ped('drive2',150,vals=[2,5.5,7]),'Klon Centaur','An alternate clean boost. The original is long out of production, so this slot links to a current klone: [KLONE PICK].',[('Gain','2.0',.2),('Tone','5.5',.55),('Level','7.0',.7)]),
          pcard(ped('vol',150),'Volume pedal','Any passive volume pedal works here: [VOLUME PEDAL PICK].',[('Pedal','100%',1.0)]),
          pcard(ped('amp',190,vals=AMPV),'Fender Vibrolux Reverb','Clean, with the built-in 2x10 speakers and spring reverb. No separate cab or reverb pedal needed.',[('Volume','3.5',.35),('Bass','5.0',.5),('Treble','6.0',.6),('Reverb','1.8',.18)],wide=True),
          pcard(ped('eq',150),'Tilt EQ','Optional. Use the amp&#39;s bright switch or an EQ pedal: [EQ PEDAL PICK].',[('Tilt','0.5',.5),('Center','1 kHz',.55),('Level','0',.5)]),
        ])
        def li(nm,st): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding: 14px 0; border-top: 1px solid {LINE}"><span style="font-size: 16px; line-height: 22px; font-weight: 500; color: {INK}">{nm}</span><span style="display: flex; align-items: center; gap: 16px"><span style="{DATA}; color: {INK3}">[PRICE]</span><a href="#" rel="sponsored nofollow" style="display: inline-flex; align-items: center; gap: 6px; {LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px; padding: 10px 0">{st}{EXT}</a></span></div>'
        blocks=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-wrap: wrap; gap: 20px 48px; justify-content: space-between; align-items: flex-end">
<div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T2}">The real gear, and where to set it</h2><p style="{BODY}; color: {INK2}">5 pieces. You own 0 of them. <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Set up your rig</a> to tick off what you have.</p></div>
<p class="r-md" style="{SM}; background: {WASH}; padding: 12px 16px; max-width: 420px">Some links on this page are affiliate links. If you buy through one, Fader &amp; Knob may earn a commission at no extra cost to you.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(480px, 100%), 1fr)); gap: 24px">{pcards}</div>
</div></section>'''
        check=f'''<section style="padding: 64px 0 96px"><div style="{WRAP}"><div class="r-lg" style="background: {WASH}; padding: 32px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 8px"><h2 style="{T2}">Shopping list</h2><p style="{CAP}">Affiliate links. Prices come live from the retailer.</p></div>
{li('MXR Dyna Comp','Check price')}{li('Tube Screamer','Check price')}{li('Klone: [KLONE PICK]','Check price')}{li('Volume pedal: [VOLUME PEDAL PICK]','Check price')}{li('Fender Vibrolux Reverb','Check price')}
<p style="{SM}; padding-top: 12px">Not buying an amp for one song? <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Switch to a modeler version</a> of this recipe.</p>
</div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Tones")}{top}{stage}{blocks}{check}{footer()}</div>'

# ---------- THUMBNAIL SYSTEM ----------
import math
PAL={'amber':('#F3C567','#B9770F'),'teal':('#A9D9CC','#2D5A50'),'blue':('#BCD3EA','#3E6C9C'),'pink':('#F1C1BC','#B4473A'),'lilac':('#D2C8EC','#6A58A8'),'sand':('#D8CDB6','#9C8F74'),'green':('#C5DDB0','#4F7A36'),'char':('#2A2725','#EFE7D2')}
def pat(kind,pal=None):
    u=uid()
    d={'wave':'amber','ripple':'teal','path':'blue','dots':'pink','stripes':'lilac','plain':'sand','tolex':'char','cloth':'sand'}
    bg,fg=PAL[pal or d[kind]]
    if kind=='wave':
        rows=''
        for r in range(6):
            y0=30+r*48; pts=[]
            for x in range(0,401,4):
                g=0.5+2.2*x/400; v=max(-1,min(1,math.sin(x/9.0+r)*g))
                pts.append(f'{x},{y0-v*15:.1f}')
            rows+=f'<polyline points="{" ".join(pts)}" fill="none" stroke="{fg}" stroke-width="2" stroke-linejoin="round" opacity=".55"></polyline>'
        return bg,rows
    if kind=='ripple':
        return bg,''.join(f'<circle cx="200" cy="150" r="{18+i*22}" fill="none" stroke="{fg}" stroke-width="2" opacity="{max(.12,.6-i*.045):.2f}"></circle>' for i in range(13))
    if kind=='tolex':
        return '#2A2725',f'<defs><filter id="{u}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="7"></feTurbulence><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.75"></feColorMatrix></filter></defs><rect width="400" height="300" filter="url(#{u}t)" opacity=".2"></rect><rect x="12" y="12" width="376" height="276" rx="14" fill="none" stroke="#EFE7D2" stroke-width="2" opacity=".85"></rect>'
    if kind=='cloth':
        return '#C9BDA4',f'<defs><pattern id="{u}c" patternUnits="userSpaceOnUse" width="10" height="10"><path d="M0,2.5 H10 M0,7.5 H10" stroke="#9C8F74" stroke-width="2"></path><path d="M2.5,0 V10 M7.5,0 V10" stroke="#E6DDC8" stroke-width="1.4"></path></pattern></defs><rect width="400" height="300" fill="url(#{u}c)" opacity=".8"></rect>'
    if kind=='path':
        dots=''.join(f'<circle cx="{20+i*40}" cy="{20+j*40}" r="1.6" fill="{fg}" opacity=".45"></circle>' for i in range(10) for j in range(8))
        return bg,dots+f'<path d="M-10,230 C80,230 90,70 200,70 S320,230 410,230" fill="none" stroke="{fg}" stroke-width="3" opacity=".55"></path><path d="M-10,250 C80,250 90,90 200,90 S320,250 410,250" fill="none" stroke="{fg}" stroke-width="1.5" opacity=".35"></path>'
    if kind=='dots':
        return bg,''.join(f'<circle cx="{14+i*28+(14 if j%2 else 0)}" cy="{14+j*24}" r="4.5" fill="{fg}" opacity=".28"></circle>' for i in range(15) for j in range(13))
    if kind=='stripes':
        return bg,''.join(f'<line x1="{-300+i*36}" y1="320" x2="{20+i*36}" y2="-20" stroke="{fg}" stroke-width="12" opacity=".2"></line>' for i in range(24))
    return bg,''
FRAME={'front':'','tilt':'rotate(-10deg) scale(1.08)','tiltR':'rotate(12deg) scale(1.08)','close':'translate(0, 50%) scale(2.3)','foot':'translate(0, -56%) scale(2.2)','corner':'translate(24%, 26%) rotate(-18deg) scale(1.7)','edge':'translate(-40%, 6%) rotate(8deg) scale(1.6)','top':'translate(0, 44%) rotate(180deg) scale(1.5)'}
def thumb(gear,kind='plain',frame='front',ratio='16 / 10',cls='r-lg',pal=None,extra=''):
    bg,inner=pat(kind,pal)
    tf=FRAME.get(frame,'')
    st=f' transform: {tf};' if tf else ''
    return f'<div class="{cls}" style="position: relative; background: {bg}; aspect-ratio: {ratio}; overflow: hidden; display: flex; align-items: center; justify-content: center; {extra}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">{inner}</svg><div style="position: relative; display: flex; align-items: center; justify-content: center; gap: 4px;{st}">{gear}</div></div>'
def tile_fn(kind,gear,ratio='16 / 10',cls='r-lg'): return thumb(gear,kind,'front',ratio,cls)

def thumbsys():
    V=[('drive',{},'wave','front','amber'),('drive',{},'wave','close','pink'),('drive',{},'stripes','tilt','green'),('drive',{},'dots','foot','lilac'),('drive',{},'plain','corner','blue'),('drive',{},'ripple','edge','teal'),
       ('delay',{},'ripple','front','teal'),('delay',{},'dots','close','amber'),('delay',{},'path','tiltR','blue'),('delay',{},'stripes','corner','pink'),('delay2',{},'ripple','foot','lilac'),('delay2',{},'plain','edge','green'),
       ('amp',{},'tolex','front',None),('amp',{},'cloth','close',None),('head',{'color':'#D9CDB4','cloth':'#6B5B45'},'stripes','tilt','amber'),('cab',{},'wave','corner','blue'),('preamp',{},'path','tiltR','pink'),('mic',{},'dots','close','teal'),
       ('fuzz',{},'wave','tiltR','lilac'),('comp',{},'plain','close','amber'),('reverb',{},'ripple','corner','pink'),('mod',{},'stripes','foot','blue'),('eq',{},'path','edge','green'),('vol',{},'dots','tilt','sand')]
    tiles=''.join(thumb(ped(k,130,**kw),kind,fr,'4 / 3','r-lg',pal) for k,kw,kind,fr,pal in V)
    return f'''<div style="width: 1440px; height: 1090px; box-sizing: border-box; padding: 64px; background: {PAPER}; font-family: {SANS}; color: {INK}; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">Thumbnail system</h1><p style="{BODY}; color: {INK2}; max-width: 860px">One drawing, many pictures. Each thumbnail is a gear drawing, a framing, a pattern and a colour. 16 drawings, 8 framings, 8 patterns and 8 colours give over 8,000 combinations before any new art is drawn.</p></div>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px">{tiles}</div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px; border-top: 1px solid {LINE}; padding-top: 28px">
<div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T3}">Drawing</h2><p style="{SM}">The gear the guide is about. Knobs can take the settings from the article.</p></div>
<div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T3}">Framing</h2><p style="{SM}">Front, tilt left, tilt right, knob close-up, footswitch close-up, corner, edge, top.</p></div>
<div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T3}">Pattern</h2><p style="{SM}">Set by topic: waveform, ripples, tolex, cloth, signal path, dots, stripes, plain.</p></div>
<div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T3}">Colour</h2><p style="{SM}">Eight soft grounds. Amber is the only one shared with the site accent. No copper.</p></div>
</div></div>'''

# ---------- NEWS ----------
def news():
    N=[('New gear','Nov 23','guitarworld.com','Mooer&#39;s Future Flex is a $209 battery modeler with built-in stereo speakers and NAM A2','Amp, effects and battery specs. The price is reported but not yet on Mooer&#39;s site, and the NAM A2 loading method is unclear.',('preamp',{},'path','tilt','blue')),
       ('New gear','Nov 20','harleybenton.com','Harley Benton FLY-STOMP: a $54 battery multi-effects with a Klone, a Muff and a Green 9','A rechargeable three-switch box in guitar and bass versions. It has drives, delays and reverbs but no amp sims, so it isn&#39;t a modeler.',('drive',{},'dots','close','pink')),
       ('New gear','Nov 20','guitarworld.com','Graham Coxon&#39;s Manson GC T-Style: a humbucker Tele with a Sustainiac and a kill switch','Two limited signature models. Price wasn&#39;t in the launch coverage. Here is how to get the same features on a modeler.',('G:tele',{},'plain','front','amber')),
       ('New gear','Nov 19','guitarworld.com','Epiphone&#39;s $849 Bonamassa Skinnerburst &#39;59 Les Paul: what&#39;s actually in it','Finish, neck and hardware at $849. Launch reports disagree on pickup placement, so check before you buy.',('G:lp',{},'plain','front','blue')),
       ('Firmware','Nov 18','guitarworld.com','Fender&#39;s November Tone Master Pro firmware rebuilds the Virtual Capo','A free update with the rebuilt Virtual Capo in public beta. The Lightyear overdrive is renamed Lightspeed, with no sound change.',('eq',{},'path','foot','green')),
       ('New gear','Nov 18','guitarworld.com','Gibson&#39;s two Billy Gibbons Pearly Gates Les Pauls','A Murphy Lab replica and a Standard. Strings and amp setup matter as much as the pickups.',('G:lp',{},'plain','front','pink')),
       ('New gear','Nov 17','premierguitar.com','Seymour Duncan 805+ Overdrive adds a Forza-voiced Plus mode for $189','A second, full-range voice with an active three-band EQ. True bypass, 9 to 18V supply.',('drive',{'color':'#7E9A5B'},'stripes','tilt','green')),
       ('Firmware','Nov 16','guitarworld.com','Line 6 warns HX owners off hacked NAM A2 firmware','Line 6 advises against unofficial firmware that adds NAM A2 support, citing support problems and possible warranty risk. Official support has no date yet.',('preamp',{},'tolex','edge',None)),
       ('New gear','Nov 16','guitarpedalx.com','Tone King Royce puts a three-12AX7 AC30 preamp on your pedalboard for $600','A two-channel tube preamp pedal with built-in effects, IRs and MIDI. In US stock.',('drive2',{},'dots','close','teal')),
       ('Firmware','Nov 13','tone3000.com','Blackstar ID:X Floor gets native NAM A2-Lite','A free update adds NAM A2-Lite playback and TONE3000 browsing. Only amp-plus-cab captures are supported.',('cab',{},'ripple','corner','blue'))]
    def chip(t,on=False):
        st=f'background: {INK}; color: {PAPER}; border: 1px solid {INK}' if on else f'background: transparent; color: {INK}; border: 1px solid {LSTR}'
        return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="height: 44px; padding: 0 18px; border-radius: 999px; font-family: inherit; {LABEL}; cursor: pointer; {st}">{t}</button>'
    def meta(c,d,src): return f'<p style="{CAP}"><span style="color: {INK}; font-weight: 500">{c}</span> · <span style="font-family: {MONO}">{d}</span> · via {src}</p>'
    c,d,src,t,dek,(k,kw,kind,fr,pal)=N[0]
    lead=f'''<a href="#" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 28px 40px; align-items: center; color: {INK}">{thumb(ped(k,230,**kw),kind,fr,'16 / 10','r-lg',pal)}<div style="display: flex; flex-direction: column; gap: 12px">{meta(c,d,src)}<h2 style="{T1}; font-size: 34px; line-height: 40px; text-wrap: balance">{t}</h2><p style="{BODY}; color: {INK2}">{dek}</p></div></a>'''
    rows=''
    for c,d,src,t,dek,(k,kw,kind,fr,pal) in N[1:]:
        rows+=f'''<a href="#" style="display: flex; gap: 20px; align-items: flex-start; padding: 24px 0; border-top: 1px solid {LINE2}; color: {INK}">{thumb(gtr(k[2:],74) if k.startswith('G:') else ped(k,84,**kw),kind,fr,'1 / 1','r-md',pal,'width: 112px; flex-shrink: 0;')}<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">{meta(c,d,src)}<h3 style="{T3}">{t}</h3><p style="{SM}">{dek}</p></div></a>'''
    fw=''.join(f'<a href="#" style="display: flex; flex-direction: column; gap: 2px; padding: 12px 0; border-top: 1px solid {LINE}; color: {INK}"><span style="font-size: 15px; line-height: 21px; font-weight: 500">{t}</span><span style="{DATA}; color: {INK3}">{d}</span></a>' for t,d in [('Fender Tone Master Pro: rebuilt Virtual Capo','Nov 18'),('Line 6 HX: warning on hacked NAM A2 firmware','Nov 16'),('Blackstar ID:X Floor: native NAM A2-Lite','Nov 13')])
    return f'''<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("News")}
<section style="padding: 48px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 12px"><h1 style="margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}">Modeler news</h1><p style="{LEAD}; max-width: 680px">Firmware updates, new gear and industry moves, with what each one means for your rig.</p></div>
<div role="group" aria-label="Filter news" style="display: flex; flex-wrap: wrap; gap: 8px">{chip('All',True)}{chip('Firmware updates')}{chip('New gear')}{chip('Industry')}{chip('Tips')}</div>
</div></section>
<section style="padding: 40px 0 96px"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 48px 56px; align-items: flex-start">
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 32px">{lead}<div style="display: flex; flex-direction: column">{rows}</div>
<div style="display: flex; justify-content: center">{btn('Older news','secondary')}</div></div>
<aside style="flex: 1 1 260px; max-width: 320px; display: flex; flex-direction: column; gap: 24px">
<div class="r-lg" style="background: {WASH}; padding: 24px; display: flex; flex-direction: column; gap: 8px"><h2 style="{T3}; padding-bottom: 8px">Latest firmware</h2>{fw}<a href="#" style="{LABEL}; color: {INK}; text-decoration: underline; text-underline-offset: 4px; padding-top: 12px">All firmware updates</a></div>
<div class="r-lg" style="border: 1px solid {LINE}; padding: 24px; display: flex; flex-direction: column; gap: 12px"><h2 style="{T3}">Get the news by email</h2><p style="{SM}">Tone recipes and modeler news, in one email.</p><form style="display: flex; flex-direction: column; gap: 10px"><label for="nn" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Email address</label><input id="nn" type="email" placeholder="you@example.com" class="r-md" style="height: 48px; box-sizing: border-box; padding: 0 16px; border: 1px solid {LSTR}; background: {PAPER}; font-family: inherit; font-size: 16px; color: {INK}"><button type="submit" style="height: 48px; border-radius: 999px; border: 0; background: {AMBER}; color: {INK}; font-family: inherit; {LABEL}; cursor: pointer">Subscribe</button></form></div>
</aside></div></section>{footer()}</div>'''

# ---------- SOCIAL CAROUSELS (1080 x 1350) ----------
# Readability rules: text only on solid grounds, pattern only behind gear, nothing under 28px.
SEC='rgba(19,20,22,.78)'
def slide(inner,n,total,kind=None,pal=None,bg=PAPER,fg=INK):
    back=''
    if kind:
        bg,pi=pat(kind,pal)
        back=f'<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%; opacity: .3"><g transform="scale(1.25 1.67)">{pi}</g></svg>'
    return f'''<div style="position: relative; width: 1080px; height: 1350px; box-sizing: border-box; background: {bg}; color: {fg}; font-family: {SANS}; overflow: hidden; -webkit-font-smoothing: antialiased">{back}<div style="position: relative; height: 100%; box-sizing: border-box; padding: 72px 72px 56px; display: flex; flex-direction: column; gap: 36px">{inner}
<div style="margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end">{logo(64,fg)}<span style="font-family: {MONO}; font-size: 30px; color: {fg}">{n} / {total}</span></div>
</div></div>'''
def HD(t,size=92,col=INK): return f'<h1 style="margin: 0; font-size: {size}px; line-height: {round(size*1.06)}px; font-weight: 600; letter-spacing: -0.03em; color: {col}; text-wrap: balance">{t}</h1>'
def stage(gear,kind=None,pal=None,h=None,tf=None):
    hh=f'height: {h}px; ' if h else 'flex: 1; min-height: 0; '
    t=f' transform: {tf};' if tf else ''
    return f'<div style="{hh}display: flex; align-items: center; justify-content: center"><div style="display: flex; align-items: center; justify-content: center; gap: 8px;{t}">{gear}</div></div>'
def readout(items):
    cells=''.join(f'<div style="display: flex; flex-direction: column; gap: 6px; flex: 1"><span style="font-size: 30px; line-height: 36px; color: {SEC}">{l}</span><span style="font-family: {MONO}; font-size: 50px; line-height: 56px; font-weight: 500; color: {INK}">{v}</span></div>' for l,v in items)
    return f'<div style="display: flex; gap: 32px">{cells}</div>'
def bigdial(l,v,fr): return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px">{dl(fr,200,accent=INK,track="#ffffff")}<span style="font-size: 34px; line-height: 40px; color: {SEC}">{l}</span><span style="font-family: {MONO}; font-size: 50px; line-height: 56px; font-weight: 500; color: {INK}">{v}</span></div>'
def BODY_S(t,col=INK): return f'<p style="margin: 0; font-size: 40px; line-height: 52px; color: {col}">{t}</p>'
def FINE(col=SEC,pre=''): return f'<p style="margin: 0; font-size: 28px; line-height: 38px; color: {col}">{pre}Settings researched and written by AI. Corrections are published on the site.</p>'
def kicker(t): return f'<p style="margin: 0; font-size: 36px; line-height: 42px; color: {SEC}">{t}</p>'
def closer(line,n,total):
    return slide(f'{HD(line,104,ONINV)}{BODY_S("Full settings: link in profile.",ONINV)}{FINE(ONINV2)}',n,total,bg=INV,fg=ONINV)
def tilt(g,deg,ml=0): return f'<div style="transform: rotate({deg}deg); margin-left: {ml}px">{g}</div>'
def social():
    S={}
    S['Social-SundaySound-1']=slide(f'''{HD('Your delay is fighting the drummer on What a Beautiful Name.',84)}{stage(ped('delay',600,disp='331',vals=[5,4,3.5]),tf='rotate(-11deg)')}{kicker('What a Beautiful Name, Hillsong Worship')}''',1,4,kind='ripple')
    S['Social-SundaySound-2']=slide(f'''<div style="display: flex; flex-direction: column; gap: 6px">{kicker('Delay')}{HD('Lock it to 331 ms.',112)}</div>{stage(ped('delay',400,disp='331',vals=[5,4,3.5]),'ripple')}{readout([('Note','Dotted 1/8'),('Tempo','136 BPM'),('Key','D')])}''',2,4,kind='ripple')
    S['Social-SundaySound-3']=slide(f'''<div style="display: flex; flex-direction: column; gap: 6px">{kicker('Reverb')}{HD('Plateaux',104)}</div>{stage(ped('reverb',330,vals=[3.5,7,2],title='PLATE'),'ripple',h=400)}<div style="display: flex; justify-content: space-between; gap: 16px">{bigdial('Mix','35',.35)}{bigdial('Decay','7 s',.7)}{bigdial('Predelay','20 ms',.2)}</div>{BODY_S('Predelay keeps attacks clear before the long tail blooms.')}''',3,4,kind='ripple')
    S['Social-SundaySound-4']=closer('Send this to your music director.',4,4)
    S['Social-KnobCard-1']=slide(f'''{HD('The G12T-75 has less low end than a Greenback.',104)}{stage(ped('cab',640))}''',1,2,kind='stripes',pal='sand')
    S['Social-KnobCard-2']=slide(f'''<div style="display: flex; flex-direction: column; gap: 6px">{kicker('Celestion&#39;s own specs')}{HD('80 Hz against 75 Hz.',100)}</div>{readout([('Greenback','75–5000 Hz'),('G12T-75','80–5000 Hz')])}{BODY_S('What sounds like more bass is headroom. On Helix, start with the 4x12 Brit T75 cab:')}<div style="display: flex; justify-content: space-around; gap: 24px">{bigdial('Low cut','80–100 Hz',.3)}{bigdial('High cut','5–6 kHz',.62)}</div>{BODY_S('Full settings: link in profile.')}{FINE()}''',2,2,kind='stripes',pal='sand')
    S['Social-NewTone-1']=slide(f'''{HD('All the Small Things is not scooped.',112)}{stage(tilt(ped('drive',300),-10)+tilt(ped('head',330,vals=[6.5,5,5.5,6,5,5]),0,-24)+tilt(ped('cab',300),0,-36)+tilt(ped('mic',300),9,-36))}<div style="display: flex; gap: 24px; align-items: center"><div class="r-md" style="width: 120px; height: 120px; flex-shrink: 0; background: rgba(255,255,255,.6); border: 2px dashed {INK}; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 28px; line-height: 30px; color: {INK2}; box-sizing: border-box">Cover</div>{kicker('Blink 182, Tom DeLonge')}</div>''',1,2,kind='wave')
    S['Social-NewTone-2']=slide(f'''<div style="display: flex; flex-direction: column; gap: 6px">{kicker('Rectifier-style amp')}{HD('Mids sit at 5.5.',112)}</div>{stage(ped('head',320,vals=[6.5,5,5.5,6,5,5]),h=380,tf='rotate(-6deg)')}<div style="display: flex; justify-content: space-around; gap: 24px">{bigdial('Drive','6.5',.65)}{bigdial('Mid','5.5',.55)}</div>{BODY_S('Full settings: link in profile.')}{FINE()}''',2,2,kind='wave')
    S['Social-WorshipRig-1']=slide(f'''{HD('Your piezo&#39;s quack sits at 2.5–4 kHz.',104)}{stage(ped('eq',640,vals=[3.2,4.2,5,3.4,4.6],title='ACOUSTIC EQ'),tf='rotate(12deg)')}''',1,2,kind='path')
    rows=[('Presence cut','2.5–4 kHz','The quack. Biggest change.'),('Low-mid cut','200–350 Hz','The boxy honk.'),('High-pass','80 Hz','Rumble and mud.'),('High shelf','8 kHz, −2 dB','Brittle top end. Optional.')]
    tr=''.join(f'<div style="display: flex; flex-direction: column; gap: 4px; padding: 22px 0; border-top: 2px solid rgba(19,20,22,.25)"><div style="display: flex; justify-content: space-between; gap: 24px; align-items: baseline"><span style="font-size: 44px; line-height: 52px; font-weight: 600; color: {INK}">{a}</span><span style="font-family: {MONO}; font-size: 40px; line-height: 52px; font-weight: 500; color: {INK}">{b}</span></div><span style="font-size: 34px; line-height: 44px; color: {SEC}">{c}</span></div>' for a,b,c in rows)
    S['Social-WorshipRig-2']=slide(f'''{HD('Cut it first. Then these.',96)}<div style="display: flex; flex-direction: column">{tr}</div>{BODY_S('Save this for your next rehearsal.')}{FINE()}''',2,2,kind='path')
    return S

# ---------- LEARN ----------
def learn():
    tile=tile_fn
    def topic(kind,gear,t,d):
        return f'<a href="#" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">{tile(kind,gear)}<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h2 style="{T3}">{t}</h2>{CHEV}</div><p style="{SM}">{d}</p></div></a>'
    picker=f'''<section style="padding: 48px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 12px"><h1 style="margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}">Learn</h1><p style="{LEAD}">Pick a part of the chain, or start at the beginning below.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(330px, 100%), 1fr)); gap: 40px 24px">
{topic('wave',ped('comp',150)+ped('drive',150)+ped('fuzz',150),'Drive, fuzz and compression','Gain staging, stacking, where the squeeze goes.')}
{topic('ripple',ped('delay',150)+ped('reverb',150),'Delay and reverb','Tap tempo, note values, trails.')}
{topic('tolex',ped('head',150,color='#D9CDB4',cloth='#6B5B45')+ped('preamp',150),'Amps','Channels, headroom, bias and sag.')}
{topic('cloth',ped('cab',150)+ped('mic',150),'Cabs, mics and IRs','Speakers, mic position, room correction.')}
{topic('path',ped('vol',150)+ped('eq',150)+ped('mod',150),'The whole signal chain','Block order, volume pedals, buffers.')}
</div></div></section>'''
    FR=['tilt','close','corner','tiltR','foot','edge','front','close','tiltR']
    cnt=[0]
    def item(k,kw,t,pk=('plain','sand')):
        fr=FR[cnt[0]%len(FR)]; cnt[0]+=1
        return f'<a href="Article.dc.html" style="display: flex; align-items: center; gap: 14px; color: {INK}">{thumb(ped(k,62,**kw),pk[0],fr,"1 / 1","r-md",pk[1],"width: 80px; flex-shrink: 0;")}<span style="font-size: 15px; line-height: 21px; font-weight: 600">{t}</span></a>'
    def track(t,items,pk=('plain','sand')): return f'<div style="display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{t}</h3>'+''.join(item(*i,pk=pk) for i in items)+'</div>'
    learn.tile=tile
    start=f'''<section style="padding: 64px 0 0"><div style="{WRAP}"><div style="border-top: 1px solid {LINE}; padding-top: 64px; display: flex; flex-direction: column; gap: 32px">
<h2 style="{T2}">Start at the beginning</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 32px">
{track('How a signal chain works',[('vol',{},'Does a volume pedal&#39;s tuner output cost you tone?'),('vol',{'color':'#5B5853'},'Why your guitar dulls with the volume pedal partway down'),('drive2',{},'Two cables into one input: what happens at the jack')],('path','blue'))}
{track('Your first modeler preset',[('preamp',{},'Your preset won&#39;t fit. Here&#39;s the order to cut things in'),('cab',{},'One amp, two cabs: what a dual cab block gets you'),('mic',{},'Can an IR do room correction on a modeler?')],('stripes','amber'))}
{track('Delay that stays in time',[('delay',{},'Which delays run out of time at slow tempos?'),('delay2',{},'Why a tempo-synced delay drifts from the tap light'),('delay',{'color':'#6B3A4E'},'Tap tempo pitch: accurate or transparent?')],('ripple','teal'))}
</div>
<p style="{SM}">When it goes wrong: <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Jumping your amp&#39;s channels</a> · <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">Polyphonic pitch blocks cost you half a path</a></p>
</div></div></section>'''
    def plat(n,d): return f'<a href="#" class="r-lg" style="display: flex; flex-direction: column; gap: 8px; padding: 24px; background: {PAPER}; color: {INK}; box-sizing: border-box"><span class="r-sm" style="display: inline-flex; align-items: center; justify-content: center; width: 96px; height: 40px; border: 1px dashed {LSTR}; {CAP}; margin-bottom: 8px">Official logo</span><span style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><span style="{T3}">{n}</span>{CHEV}</span><span style="{SM}">{d}</span></a>'
    plats=f'''<section style="padding: 96px 0 0"><div style="background: {WASH}; padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T2}">Learn your platform</h2><p style="{BODY}; color: {INK2}">Deep how-tos for the box you own. Each one starts from a fresh preset.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 20px">
{plat('Helix','Paths, snapshots, DSP limits and tap tempo.')}{plat('Quad Cortex','Rows, scenes, captures and the grid.')}{plat('TONEX','Tone models, the cab section and live rigs.')}{plat('Fractal','Blocks, channels and scene controllers.')}
{plat('Kemper','Profiles, rigs and the stomp section.')}{plat('Katana','Amp types, the effect slots and Tone Studio.')}{plat('Pedalboard','Real pedals, power, order and buffers.')}
</div>
<p style="{CAP}">Guide topics per platform are placeholders until they are matched to real articles.</p>
</div></div></section>'''
    def gcol(t,n,links): return f'<div style="display: flex; flex-direction: column; gap: 10px"><h3 style="margin: 0 0 4px; font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{t}</h3>'+''.join(f'<a href="#" style="font-size: 14px; line-height: 22px; color: {INK2}">{l}</a>' for l in links)+f'<a href="#" style="font-size: 14px; line-height: 22px; font-weight: 500; color: {INK}; text-decoration: underline; text-underline-offset: 3px">All {n} guides</a></div>'
    every=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<h2 style="{T2}">Every guide</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 40px 32px">
{gcol('Gear lab',100,['Putting a big solid-state amp on a vintage speaker','Do alnico speaker magnets lose strength?','How much clean headroom a pedal steel needs','Alnico or ceramic, same speaker','Recone or replace an old speaker?'])}
{gcol('Signal chain',85,['Does a volume pedal&#39;s tuner output cost you tone?','Why your guitar dulls with the volume pedal partway down','Two cables into one input'])}
{gcol('Modeler masterclass',85,['Which delays run out of time at slow tempos?','Can an IR do room correction on a modeler?','Does an expression pedal&#39;s pot value matter?','Helix legacy blocks are mono'])}
{gcol('Tone recipes',42,['Blessed Be Your Name on the Helix','Build My Life on the Helix','Great Are You Lord on the Helix','Firm Foundation on the Helix'])}
</div></div></section>'''
    def new(t,meta): return f'<a href="#" style="display: flex; justify-content: space-between; align-items: baseline; gap: 24px; flex-wrap: wrap; padding: 16px 0; border-top: 1px solid {LINE2}; color: {INK}"><span style="font-size: 16px; line-height: 24px; font-weight: 500">{t}</span><span style="{DATA}; color: {INK3}">{meta}</span></a>'
    latest=f'''<section style="padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 20px">
<h2 style="{T2}">New this week</h2>
<div style="display: flex; flex-direction: column">
{new('Blessed Be Your Name guitar tone on the Line 6 Helix','Nov 20 · 7 min')}{new('Can an IR do room correction on a modeler?','Nov 20 · 7 min')}{new('Build My Life guitar tone on the Line 6 Helix','Nov 17 · 8 min')}{new('Which delays run out of time at slow tempos?','Nov 17 · 9 min')}
</div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Learn")}{picker}{start}{plats}{every}{latest}{footer()}</div>'

# ---------- ARTICLE ----------
def article():
    learn()  # builds learn.tile
    tile=learn.tile
    P=f'margin: 0; font-size: 18px; line-height: 30px; color: {INK}'
    H2=f'{T2}; padding-top: 24px'
    def take(n,t): return f'<li style="display: flex; gap: 16px; align-items: baseline"><span style="{DATA}; color: {AMBD}; font-weight: 500">0{n}</span><span style="font-size: 16px; line-height: 26px; color: {INK}">{t}</span></li>'
    rows=[('300 ms','Helix Bucket Brigade',100,150,200,300,400),('400 ms','TimeLine dBucket, Single',75,113,150,225,300),('500 ms','Elephant Man, Euclidean, Glitch',60,90,120,180,240),('800 ms','TimeLine dBucket Double, TimeLine MX dBucket',38,56,75,113,150),('1,800 ms','Adriatic',17,25,33,50,67),('2,000 ms','Cosmos Echo, Transistor Tape',15,23,30,45,60),('2,500 ms','TimeLine Digital, dTape Normal',12,18,24,36,48),('4,000 ms','Vintage Digital, Ducked, Heliosphere',8,11,15,23,30)]
    TH=f'text-align: right; padding: 12px 14px; font-size: 13px; line-height: 18px; font-weight: 600; color: {INK}; white-space: nowrap'
    TD=f"text-align: right; padding: 12px 14px; border-top: 1px solid {LINE2}; {DATA}"
    trs=''.join(f'<tr><th scope="row" style="text-align: left; padding: 12px 14px; border-top: 1px solid {LINE2}; font-weight: 400"><span style="{DATA}; font-weight: 500">{r[0]}</span><br><span style="{CAP}">{r[1]}</span></th>'+''.join(f'<td style="{TD}">{v}</td>' for v in r[2:])+'</tr>' for r in rows)
    table=f'''<div class="r-md" style="overflow-x: auto; border: 1px solid {LINE}"><table style="border-collapse: collapse; width: 100%; min-width: 600px"><caption style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Slowest tempo in BPM each delay maximum can hold, by note value</caption><thead><tr style="background: {WASH}"><th scope="col" style="{TH}; text-align: left">Max delay time</th><th scope="col" style="{TH}">1/8</th><th scope="col" style="{TH}">Dotted 1/8</th><th scope="col" style="{TH}">1/4</th><th scope="col" style="{TH}">Dotted 1/4</th><th scope="col" style="{TH}">1/2</th></tr></thead><tbody>{trs}</tbody></table></div>'''
    def bar(label,val,pct,col): return f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="display: flex; justify-content: space-between; gap: 12px"><span style="{SM}; color: {INK}">{label}</span><span style="{DATA}; font-weight: 500">{val}</span></div><div style="height: 14px; border-radius: 999px; background: {PAPER}; overflow: hidden"><div style="width: {pct}%; height: 100%; border-radius: 999px; background: {col}"></div></div></div>'
    fig=f'''<figure style="margin: 0; display: flex; flex-direction: column; gap: 12px"><div class="r-lg" style="background: {WASH}; padding: 28px; display: flex; flex-wrap: wrap; gap: 28px; align-items: center">{ped('delay',190,disp='300')}<div style="flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 18px">{bar('The note asks for','375 ms',100,INK)}{bar('The model can hold','300 ms',80,'#858b92')}{bar('What you hear','187.5 ms',50,AMBER)}</div></div><figcaption style="{CAP}">A dotted eighth at 120 BPM on a 300 ms delay. Past the ceiling, the Helix halves the time, so it comes back as a dotted sixteenth.</figcaption></figure>'''
    toc=''.join(f'<a href="#" style="font-size: 14px; line-height: 20px; color: {INK if i==0 else INK2}; padding: 6px 0 6px 14px; border-left: 2px solid {AMBER if i==0 else LINE}">{t}</a>' for i,t in enumerate(['What happens when the note doesn&#39;t fit?','Which maximums are documented?','The numbers that catch people','How to find a model&#39;s maximum on your own unit','Picking a model for a slow song']))
    def nxt(k,kw,pk,t,m): return f'<a href="#" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">{thumb(ped(k,150,**kw),pk[0],pk[1],"16 / 10","r-lg",pk[2])}<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><h3 style="{T3}">{t}</h3><p style="{CAP}">{m}</p></div></a>'
    top=f'''<section style="padding: 32px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 8px; {CAP}"><a href="Learn.dc.html">Learn</a><span>/</span><a href="#">Delay and reverb</a><span>/</span><span style="color: {INK}">Max delay time by model</span></nav>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 40px 64px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 20px">
<h1 style="margin: 0; font-size: 52px; line-height: 56px; font-weight: 600; letter-spacing: -0.035em; color: {INK}; text-wrap: balance">Which delays run out of time at slow tempos?</h1>
<p style="{LEAD}">Helix, DL4 MkII and Strymon TimeLine delay maximums, the slowest BPM each can hold a note at, and what happens past the limit.</p>
<p style="{CAP}">By Viktor Kessler, an AI voice. November 17, 2026. 9 min read.</p>
</div>
{tile('ripple',ped('delay',230,disp='300'),'4 / 3')}
</div></div></section>'''
    short=f'''<section style="padding: 56px 0 0"><div style="{WRAP}"><div class="r-lg" style="background: {WASH}; padding: 32px; display: flex; flex-direction: column; gap: 20px; box-sizing: border-box">
<h2 style="{T3}">The short version</h2>
<ol style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 16px 48px">
{take(1,'A tempo-synced delay can only hold a note value if that note is shorter than the model&#39;s maximum time.')}
{take(2,'When a tapped time is past a Helix delay&#39;s range, the Helix picks the closest in-tempo value inside the range. On the Bucket Brigade, a 400 ms tap becomes 200 ms.')}
{take(3,'A 300 ms maximum can&#39;t hold a dotted eighth below 150 BPM or a quarter note below 200 BPM.')}
{take(4,'Line 6&#39;s DL4 MkII table runs from 500 ms for Elephant Man, Euclidean and Glitch up to 4 seconds for Vintage Digital, Ducked Delay and Heliosphere.')}
{take(5,'On the original Strymon TimeLine, a tapped quarter note on dBucket only holds at 75 BPM and above.')}
</ol></div></div></section>'''
    body=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 48px 64px; align-items: flex-start">
<nav aria-label="In this article" style="flex: 1 1 220px; max-width: 280px; display: flex; flex-direction: column; gap: 4px"><p style="{SM}; color: {INK}; font-weight: 600; padding-bottom: 8px">In this guide</p>{toc}</nav>
<article style="flex: 999 1 560px; min-width: 0; max-width: 720px; display: flex; flex-direction: column; gap: 24px">
<p style="{P}">A tempo-synced delay has two numbers in it: the time the note value asks for and the longest time the model can produce. When the first is bigger than the second, the delay doesn&#39;t stop or warn you on most units. It quietly picks a shorter note. At slow tempos, that happens far earlier than most presets assume.</p>
{table}
<p style="{P}">Below the BPM in a cell, that note value doesn&#39;t fit and the unit substitutes something shorter. The formula is <span style="{DATA}; font-size: 15px; background: {WASH}; padding: 3px 8px" class="r-sm">slowest BPM = 60,000 × beats ÷ max ms</span>, with a dotted eighth at 0.75 beats, a quarter at 1, a dotted quarter at 1.5 and a half at 2.</p>
<h2 style="{H2}">What happens when the note doesn&#39;t fit?</h2>
<p style="{P}">Line 6&#39;s knowledge base article on Helix FX models and tap tempo states the rule: if a tapped tempo is beyond the range of the effect model, the Helix picks the closest value that is in tempo and within range. Its example is the Bucket Brigade, which has a 300 ms maximum. Tap 400 ms and the delay runs at 200 ms.</p>
{fig}
<p style="{P}">So the failure mode is a halving, from the first repeat. It isn&#39;t drift and it isn&#39;t silence. A delay set to a dotted eighth that comes back as a dotted sixteenth still lands on the grid, which is exactly why nobody notices it in the preset and everybody notices it in the room.</p>
<h2 style="{H2}">The numbers that catch people</h2>
<p style="{P}">I expected the long-time limit to be a slow-tempo problem only, something that matters at 60 BPM and nowhere else. The table says otherwise for the short models.</p>
<ul style="margin: 0; padding: 0 0 0 22px; display: flex; flex-direction: column; gap: 14px">
<li style="{P}"><strong style="font-weight: 600">Bucket Brigade can&#39;t hold a dotted eighth below 150 BPM.</strong> A dotted eighth at 120 BPM is 375 ms, past the 300 ms ceiling, so it plays 187.5 ms instead.</li>
<li style="{P}"><strong style="font-weight: 600">Elephant Man&#39;s quarter note dies at 119 BPM.</strong> At 120 BPM a quarter is exactly 500 ms and fits. At 119 BPM it&#39;s 504 ms and halves to an eighth.</li>
<li style="{P}"><strong style="font-weight: 600">A half note on a 2-second model has one tempo of headroom.</strong> 2,000 ms is the half note at 60 BPM. At 59 BPM it halves.</li>
</ul>
</article></div></section>'''
    more=f'''<section style="padding: 96px 0"><div style="{WRAP}"><div style="border-top: 1px solid {LINE}; padding-top: 64px; display: flex; flex-direction: column; gap: 32px">
<h2 style="{T2}">Keep learning about delay</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 24px">
{nxt('delay2',{},('ripple','tilt','teal'),'Why a tempo-synced delay drifts from the tap light','Sean Nakamura. 10 min read.')}
{nxt('delay',{'color':'#6B3A4E'},('ripple','close','pink'),'Tap tempo pitch: accurate or transparent?','Sean Nakamura.')}
{nxt('cab',{},('cloth','corner',None),'Can an IR do room correction on a modeler?','Dev Okonkwo. 7 min read.')}
</div></div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Learn")}{top}{short}{body}{more}{footer()}</div>'

# ---------- BROWSE ----------
def browse():
    def grp(title,opts,sel=0):
        o=''
        for i,(l,c) in enumerate(opts):
            on=i==sel
            o+=f'<button type="button" aria-pressed="{"true" if on else "false"}" class="r-md" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border: 0; background: {WASH if on else "transparent"}; font-family: inherit; font-size: 15px; font-weight: {600 if on else 400}; color: {INK}; cursor: pointer; text-align: left"><span>{l}</span><span style="{DATA}; color: {INK3}">{c}</span></button>'
        return f'<div role="group" aria-label="{title}" style="display: flex; flex-direction: column; gap: 2px"><h2 style="margin: 0; padding: 0 12px 8px; font-size: 15px; line-height: 20px; font-weight: 600; color: {INK}">{title}</h2>{o}</div>'
    rail=grp('Era',[('All eras',271),('2010s',18),('2000s',67),('1990s',61),('1980s',67),('1970s',49),('1960s',6)])+grp('Platform',[('All platforms',271),('Helix',271),('Quad Cortex',271),('TONEX',271),('Fractal',271),('Kemper',271),('Boss Katana',271)])+grp('Genre',[('All genres',271),('Hard rock',97),('Metal',84),('Heavy metal',55),('Alternative metal',52),('Rock',46),('Classic rock',38),('Nu metal',30),('Alternative',26),('Blues rock',25)])
    T=[('All the Small Things','Blink 182, Tom DeLonge','Enema of the State',1999,8),('Limelight','Rush, Alex Lifeson','Moving Pictures',1981,9),('Far Behind','Candlebox, Peter Klett','Candlebox',1993,9),('Tuesday&#39;s Gone','Lynyrd Skynyrd, Gary Rossington','Pronounced Leh-nerd Skin-nerd',1973,7),('Heartbreaker','Led Zeppelin, Jimmy Page','Led Zeppelin II',1969,7),('Barracuda','Heart, Roger Fisher','Little Queen',1977,7),('Harvester of Sorrow','Metallica, James Hetfield','...And Justice for All',1988,7),('Hangar 18','Megadeth, Dave Mustaine','Rust in Peace',1990,7),('Buddy Holly','Weezer, Rivers Cuomo','Weezer (Blue Album)',1994,7),('Blackened','Metallica, James Hetfield','...And Justice for All',1988,7),('Raining Blood','Slayer, Jeff Hanneman','Reign in Blood',1986,7),('When I Come Around','Green Day, Billie Joe Armstrong','Dookie',1994,7)]
    cards=''
    for t,who,alb,yr,bl in T:
        cards+=f'''<a href="Recipe.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">
<div class="r-lg" style="background: {WASH}; aspect-ratio: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border: 1px dashed {LSTR}; box-sizing: border-box; padding: 16px; text-align: center"><span style="{CAP}">Album cover</span><span style="font-size: 15px; line-height: 20px; font-weight: 500; color: {INK2}">{alb}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h3 style="{T3}">{t}</h3>{CHEV}</div><p style="{SM}">{who}</p><p style="{DATA}; margin: 0; color: {INK3}">{yr} · {bl} blocks</p></div></a>'''
    pg=''.join(f'<a href="#" aria-current="{"page" if i==1 else "false"}" style="display: inline-flex; align-items: center; justify-content: center; min-width: 44px; height: 44px; border-radius: 999px; {LABEL}; {"background: "+INK+"; color: "+PAPER if i==1 else "color: "+INK}">{i}</a>' for i in range(1,7))
    return f'''<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Tones")}
<section style="padding: 48px 0 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 24px 48px; justify-content: space-between; align-items: flex-end">
<div style="display: flex; flex-direction: column; gap: 12px"><h1 style="margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}">Browse tones</h1><p style="{LEAD}">271 tone recipes. Filter by era, platform or genre.</p></div>
<form role="search" style="display: flex; align-items: center; gap: 8px; height: 56px; padding: 0 6px 0 20px; border: 1px solid {LSTR}; border-radius: 999px; width: 440px; max-width: 100%; box-sizing: border-box; color: {INK3}">{SEARCH}<label for="bq" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Search tones</label><input id="bq" type="search" placeholder="Try a song, artist or guitarist" style="flex: 1; min-width: 0; height: 44px; border: 0; outline: 0; background: transparent; font-family: inherit; font-size: 16px; color: {INK}"><button type="submit" style="height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: {INK}; color: #ffffff; font-family: inherit; {LABEL}; cursor: pointer">Search</button></form>
</div></section>
<section style="padding: 48px 0 96px"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 40px 48px; align-items: flex-start">
<aside aria-label="Filters" style="flex: 1 1 220px; max-width: 260px; display: flex; flex-direction: column; gap: 32px">
<a href="#" class="r-lg" style="display: flex; flex-direction: column; gap: 6px; padding: 18px; background: {WASH}; color: {INK}"><span style="display: flex; justify-content: space-between; align-items: center; font-size: 15px; font-weight: 600">Your rig{CHEV}</span><span style="{CAP}">Tell us what you own and each recipe shows what matches.</span></a>
{rail}</aside>
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid {LINE}"><p style="{SM}">Showing 1 to 48 of 271</p><div style="display: flex; align-items: center; gap: 10px"><label for="sort" style="{SM}">Sort by</label><select id="sort" class="r-md" style="height: 44px; padding: 0 14px; border: 1px solid {LSTR}; background: {PAPER}; font-family: inherit; font-size: 15px; color: {INK}"><option>Newest</option><option>Oldest</option><option>Song year</option><option>Song A to Z</option><option>Artist A to Z</option><option>Most blocks</option></select></div></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 40px 24px">{cards}</div>
<nav aria-label="Pages" style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; padding-top: 24px"><a href="#" style="{LABEL}; color: {INK3}; padding: 12px 14px">Previous</a>{pg}<a href="#" style="{LABEL}; color: {INK}; padding: 12px 14px">Next</a></nav>
</div></div></section>{footer()}</div>'''

# ---------- PRICING ----------
def pricing():
    TICKS=f'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0; margin-top: 3px"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>'
    def feats(items,col): return '<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px">'+''.join(f'<li style="display: flex; gap: 10px; font-size: 15px; line-height: 24px; color: {col}">{TICKS}<span>{i}</span></li>' for i in items)+'</ul>'
    def plan(name,note,price,per,sub,desc,items,button,fine,dark=False):
        bg=INV if dark else PAPER; fg=ONINV if dark else INK; sec=ONINV2 if dark else INK2; ter=ONINV2 if dark else INK3
        bd='' if dark else f'border: 1px solid {LINE}; '
        return f'''<article class="r-lg" style="{bd}background: {bg}; color: {fg}; padding: 32px; display: flex; flex-direction: column; gap: 20px; box-sizing: border-box">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T3}; color: {fg}">{name}</h2><span style="font-size: 13px; line-height: 18px; color: {ter}">{note}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px"><p style="margin: 0; display: flex; align-items: baseline; gap: 8px"><span style="font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em">{price}</span><span style="font-size: 16px; color: {sec}">{per}</span></p><p style="margin: 0; font-family: {MONO}; font-size: 13px; line-height: 20px; color: {ter}">{sub}</p></div>
<p style="margin: 0; font-size: 16px; line-height: 26px; color: {sec}">{desc}</p>
<div style="border-top: 1px solid {"#2b2e32" if dark else LINE2}; padding-top: 20px; flex: 1">{feats(items,fg)}</div>
{button}
<p style="margin: 0; font-size: 13px; line-height: 18px; color: {ter}">{fine}</p></article>'''
    full=lambda b: b.replace('display: inline-flex;','display: flex; width: 100%;',1)
    plans=''.join([
      plan('Free','','$0','forever','No card needed','The whole recipe library on every platform, plus 5 preset downloads a month.',['Browse every tone recipe','5 preset downloads a month (Helix, Quad Cortex, Katana)','10 recipe PDFs a month','Unlimited saved recipes','Recipe comments'],full(btn('Sign up free','secondary')),'No card. No upsell on the way in.'),
      plan('Pass','Most players pick this','$49','a year','$4.08 a month, billed yearly','Stop counting downloads. Unlimited presets and PDFs for players who use the site every week.',['Everything in Free','Unlimited preset downloads (Helix, Quad Cortex, Katana)','Unlimited recipe PDFs'],full(btn('Start Pass','accent')),'Cancel from your dashboard any time.',dark=True),
      plan('Pro','Best value with Set Packs','$79','a year','$6.58 a month, billed yearly','Everything in Pass, plus every Set Pack while you are subscribed. One pack is $19, so one pack a year pays for the upgrade.',['Everything in Pass','Every Set Pack while subscribed','Commercial-use license'],full(btn('Start Pro','primary')),'Set Packs stay yours to use for as long as you are on Pro.'),
    ])
    YES=f'<span style="display: inline-flex; color: {INK}" role="img" aria-label="Included">{TICK}</span>'
    NO=f'<span style="color: {INK3}">Not included</span>'
    rows=[('Browse every recipe',YES,YES,YES),('Preset downloads','5 a month','Unlimited','Unlimited'),('Recipe PDFs','10 a month','Unlimited','Unlimited'),('Saved recipes','Unlimited','Unlimited','Unlimited'),('Set Packs','$19 each','$19 each','Included'),('Commercial-use license',NO,NO,YES)]
    TH=f'text-align: left; padding: 14px 16px; font-size: 15px; line-height: 20px; font-weight: 600; color: {INK}'
    trs=''.join(f'<tr><th scope="row" style="text-align: left; padding: 14px 16px; border-top: 1px solid {LINE2}; font-size: 15px; font-weight: 400; color: {INK2}">{r[0]}</th>'+''.join(f'<td style="padding: 14px 16px; border-top: 1px solid {LINE2}; font-size: 15px; color: {INK}">{c}</td>' for c in r[1:])+'</tr>' for r in rows)
    compare=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px"><h2 style="{T2}">Compare the plans</h2>
<div class="r-md" style="overflow-x: auto; border: 1px solid {LINE}"><table style="border-collapse: collapse; width: 100%; min-width: 620px"><thead><tr style="background: {WASH}"><th scope="col" style="{TH}"><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Feature</span></th><th scope="col" style="{TH}">Free</th><th scope="col" style="{TH}">Pass</th><th scope="col" style="{TH}">Pro</th></tr></thead><tbody>{trs}</tbody></table></div></div></section>'''
    def soon(n,k,kind,pal,fr): return f'<div style="display: flex; align-items: center; gap: 14px">{thumb(ped(k,58),kind,fr,"1 / 1","r-md",pal,"width: 76px; flex-shrink: 0;")}<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{n}</span><span style="{CAP}">Coming next</span></div></div>'
    packs=f'''<section style="padding: 96px 0 0"><div style="background: {WASH}; padding: 96px 0"><div style="{WRAP}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 48px 64px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 20px">
<h2 style="{T1}">Set Packs</h2>
<p style="{LEAD}">One preset, eight snapshots and a map of which snapshot fits which song. You buy it once and keep it.</p>
<p style="{BODY}; color: {INK2}">On Pro, every Set Pack is included while you are subscribed.</p>
<div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px">{soon('Classic Rock','head','wave','amber','tilt')}{soon('90s and Alternative','fuzz','stripes','lilac','close')}{soon('Blues','drive','dots','blue','tiltR')}</div>
</div>
<article class="r-lg" style="background: {PAPER}; padding: 20px; display: flex; flex-direction: column; gap: 20px; box-sizing: border-box">
{thumb(ped('preamp',150)+ped('delay',170)+ped('reverb',170),'ripple','front','16 / 9','r-md','teal')}
<div style="padding: 0 12px 12px; display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap"><h3 style="{T2}">Worship Set Pack</h3><p style="margin: 0; display: flex; align-items: baseline; gap: 8px"><span style="font-size: 40px; line-height: 44px; font-weight: 600; letter-spacing: -0.03em">$19</span><span style="{SM}">one time</span></p></div>
<p style="{BODY}; color: {INK2}">One Helix preset. 8 snapshots. 30 worship songs mapped to snapshots.</p>
{feats(['FK-Worship.hlx preset','8 snapshots, from clean to rock crunch','30-song setlist mapper','Lifetime updates as the pack improves'],INK)}
{full(btn('Buy the Worship Set Pack','primary'))}
</div></article>
</div></div></section>'''
    def qa(q,a): return f'<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 8px 48px; padding: 24px 0; border-top: 1px solid {LINE}"><h3 style="{T3}">{q}</h3><p style="{BODY}; color: {INK2}">{a}</p></div>'
    faq=f'''<section style="padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px"><h2 style="{T2}">Questions</h2><div style="display: flex; flex-direction: column">
{qa('Pass or Pro?','Start with Pass if you mostly want unlimited downloads. Pick Pro if you would buy Set Packs. Each pack is $19 on its own, so one pack a year covers the difference, and you get every future pack while subscribed.')}
{qa('Is there a free trial?','The free plan is the trial. You get 5 downloads a month, every feature is visible, and no card is needed. If you keep hitting the limit, upgrade. If you do not, you did not need a subscription.')}
{qa('Can I cancel any time?','Yes, from your dashboard. No email needed. You keep your paid features until the end of the period you paid for, then your account goes back to Free. There are no partial refunds for unused time.')}
{qa('Why are Set Packs a one-time price?','A Set Pack solves one problem: your gig. One preset, eight snapshots, 30 songs mapped. You use it for years, so you pay for it once. Pro subscribers get every pack included.')}
{qa('Will there be more Set Packs?','Yes. Classic Rock, 90s and Alternative, and Blues are next. Buy them one at a time for $19 each, or get every pack with Pro.')}
{qa('What about the old 2026 Tone Pass and Pro plans?','Those plans are retired and are separate from the current Pass and Pro. If you subscribed then, you keep full access and billing has stopped. Email hello@faderandknob.com if you want a prorated refund on the time left.')}
</div></div></section>'''
    seg=f'''<div role="group" aria-label="Billing period" style="display: inline-flex; padding: 4px; border: 1px solid {LSTR}; border-radius: 999px; gap: 4px"><button type="button" aria-pressed="true" style="height: 40px; padding: 0 20px; border-radius: 999px; border: 0; background: {INK}; color: {PAPER}; font-family: inherit; {LABEL}; cursor: pointer">Yearly</button><button type="button" aria-pressed="false" style="height: 40px; padding: 0 20px; border-radius: 999px; border: 0; background: transparent; color: {INK}; font-family: inherit; {LABEL}; cursor: pointer">Monthly</button></div>'''
    top=f'''<section style="padding: 48px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-wrap: wrap; gap: 24px 48px; justify-content: space-between; align-items: flex-end">
<div style="display: flex; flex-direction: column; gap: 12px; max-width: 640px"><h1 style="margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}">Pricing</h1><p style="{LEAD}">Browsing is free: every recipe, on every platform. Pay only if you want unlimited downloads or the Set Packs.</p></div>
<div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap">{seg}<span style="{SM}">Yearly saves about 18%</span></div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 24px; align-items: stretch">{plans}</div>
</div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Pricing")}{top}{compare}{packs}{faq}{footer()}</div>'

# ---------- ARTIST ----------
def artist():
    H1=f'margin: 0; font-size: 56px; line-height: 58px; font-weight: 600; letter-spacing: -0.035em; color: {INK}'
    crumb=f'<nav aria-label="Breadcrumb" style="display: flex; gap: 8px; align-items: center; {SM}"><a href="Browse.dc.html" style="color: {INK2}; text-decoration: underline; text-underline-offset: 3px">Tones</a><span aria-hidden="true" style="color: {INK3}">/</span><span style="color: {INK}">Eric Clapton</span></nav>'
    def fact(k,v): return f'<div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">{k}</span><span style="font-size: 16px; line-height: 24px; font-weight: 500; color: {INK}">{v}</span></div>'
    hero=f'''<section style="padding: 32px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">{crumb}
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 40px 64px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 20px">
<h1 style="{H1}">Eric Clapton</h1>
<p style="{LEAD}">Blues-rock guitarist. His sound runs from loud, thick Cream leads to the small-amp bite of Layla.</p>
<div style="display: flex; flex-wrap: wrap; gap: 16px 40px; padding-top: 4px">{fact('Tone recipes','3')}{fact('Years covered','1967 to 1970')}{fact('Bands','Cream, Derek and the Dominos')}</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px">{btn('See his 3 tones','primary','#tones')}{btn('Request a Clapton tone','secondary')}</div>
</div>
{thumb(gtr('sg',250)+ped('head',150),'wave','front','4 / 3','r-lg','amber')}
</div></div></section>'''
    sig=f'''<section style="padding: 64px 0 0"><div style="{WRAP}"><article class="r-lg" style="background: {INV}; color: {ONINV}; padding: 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 32px 64px; align-items: center; box-sizing: border-box">
<div style="display: flex; flex-direction: column; gap: 14px">
<h2 style="{T2}; color: {ONINV}">The woman tone</h2>
<p style="margin: 0; font-size: 18px; line-height: 28px; color: {ONINV2}">His best known sound, from the Cream years. Turn the guitar's tone knob all the way down. Turn the amp all the way up. The lead goes thick and vocal, with almost no pick attack.</p>
<p style="margin: 0; font-size: 15px; line-height: 22px; color: {ONINV2}">Use the neck pickup, or both pickups together.</p>
<div style="padding-top: 8px">{btn('Hear it in Sunshine of Your Love','accent','Recipe.dc.html')}</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 24px 32px; justify-content: center">{dialcell('Guitar tone','0',0,96,True)}{dialcell('Guitar volume','10',1,96,True)}{dialcell('Amp volume','10',1,96,True)}</div>
</article></div></section>'''
    T=[('Layla','Layla and Other Assorted Love Songs',1970,9,'Strat into a small Fender Champ'),('Sunshine of Your Love','Disraeli Gears',1967,7,'SG into a Marshall, woman tone'),('Crossroads','Wheels of Fire',1968,7,'Gibson into a Marshall stack, live')]
    cards=''
    for t,alb,yr,bl,gear in T:
        cards+=f'''<a href="Recipe.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">
<div class="r-lg" style="background: {WASH}; aspect-ratio: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border: 1px dashed {LSTR}; box-sizing: border-box; padding: 16px; text-align: center"><span style="{CAP}">Album cover</span><span style="font-size: 15px; line-height: 20px; font-weight: 500; color: {INK2}">{alb}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h3 style="{T3}">{t}</h3>{CHEV}</div><p style="{SM}">{gear}</p><p style="{DATA}; margin: 0; color: {INK3}">{yr} · {bl} blocks</p></div></a>'''
    tones=f'''<section id="tones" style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T1}">Clapton tones</h2><p style="{SM}">3 recipes, each for Helix, Quad Cortex, TONEX, Fractal, Kemper and Katana</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 40px 24px">{cards}</div></div></section>'''
    def era(g,kind,pal,name,yrs,gear,txt,foot):
        return f'''<article style="display: flex; flex-direction: column; gap: 16px">{thumb(gtr(g,190),kind,'front','16 / 10','r-lg',pal)}
<div style="display: flex; flex-direction: column; gap: 6px; padding: 0 4px"><div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h3 style="{T3}">{name}</h3><span style="{DATA}; color: {INK3}">{yrs}</span></div>
<p style="margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}">{gear}</p><p style="{SM}">{txt}</p>{foot}</div></article>'''
    lk=lambda t,h='#': f'<a href="{h}" style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}; text-decoration: underline; text-underline-offset: 3px">{t}</a>'
    eras=f'''<section style="padding: 96px 0 0"><div style="background: {WASH}; padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 640px"><h2 style="{T1}">What he played</h2><p style="{LEAD}">Three eras, three different rigs. Pick the one that matches the song you are chasing.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 24px">
{era('sg','plain','pink','Cream','1966 to 1968','SG or Les Paul into Marshall stacks','Loud, thick and midrange heavy. This is where the woman tone comes from.',lk('2 tones from this era','#tones'))}
{era('strat','plain','sand','Derek and the Dominos','1970','Strat into a small Fender Champ','A small amp turned up until it bites. Thinner and brighter than the Cream sound.',lk('1 tone from this era','#tones'))}
{era('strat','plain','blue','Solo years','1974 onward','Strat into Fender style amps','Cleaner and more laid back. Later Strats add a mid boost for thicker leads.',lk('No tones yet. Request one'))}
</div></div></div></section>'''
    def nxt(k,kw,pk,t,m): return f'<a href="Article.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">{thumb(ped(k,150,**kw),pk[0],pk[1],"16 / 10","r-lg",pk[2])}<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><h3 style="{T3}">{t}</h3><p style="{CAP}">{m}</p></div></a>'
    guides=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">Guides for this sound</h2>{lk('All guides','Learn.dc.html')}</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 40px 24px">
{nxt('head',{},('tolex','tilt','char'),'How to set a Marshall style amp for blues-rock leads','Amps · 9 min read')}
{nxt('amp',{},('cloth','front','sand'),'Small amp, turned up: getting the Layla bite on a modeler','Amps · 7 min read')}
{nxt('drive',{},('wave','tiltR','amber'),'Do you need a drive pedal for Clapton tones?','Drive · 6 min read')}
</div></div></section>'''
    def pl(n,d): return f'<a href="#" class="r-lg" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 20px 24px; background: {WASH}; color: {INK}"><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 600">{n}</span><span style="{CAP}">{d}</span></span>{CHEV}</a>'
    more=f'''<section style="padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px"><h2 style="{T2}">Players with a similar sound</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px">{pl('Stevie Ray Vaughan','Texas blues, Strat')}{pl('Jimi Hendrix','Strat into Marshall')}{pl('Duane Allman','Played on Layla')}{pl('Peter Green','British blues, Les Paul')}</div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("Tones")}{hero}{sig}{tones}{eras}{guides}{more}{footer()}</div>'

# ---------- RECIPE, LOWER HALF ----------
def recipe_lower():
    XT='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16L16 8M9 8h7v7"></path></svg>'
    OK=f'<span role="img" aria-label="Complete" style="display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 999px; background: {INK}; color: {PAPER}; flex-shrink: 0"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span>'
    PART=f'<span role="img" aria-label="Partly complete" style="display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 999px; border: 1.5px solid {LSTR}; box-sizing: border-box; flex-shrink: 0"><span style="width: 10px; height: 2px; background: {INK2}"></span></span>'
    NONE=f'<span role="img" aria-label="No file" style="display: inline-flex; width: 28px; height: 28px; border-radius: 999px; border: 1.5px dashed {LSTR}; box-sizing: border-box; flex-shrink: 0"></span>'
    def frow(ic,n,st,more=''):
        m=f'<a href="#" style="{SM}; color: {INK}; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap">{more}</a>' if more else ''
        return f'<div style="display: flex; align-items: center; gap: 14px; padding: 14px 0; border-top: 1px solid {LINE}">{ic}<span style="width: 110px; flex-shrink: 0; font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{n}</span><span style="flex: 1; {SM}">{st}</span>{m}</div>'
    def stat(k,v,d): return f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="{CAP}">{k}</span><span style="font-size: 28px; line-height: 34px; font-weight: 600; letter-spacing: -0.02em; color: {INK}">{v}</span><span style="{SM}">{d}</span></div>'
    def no(t): return f'<li style="display: flex; gap: 12px; font-size: 15px; line-height: 24px; color: {INK}"><span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 999px; background: {LSTR}; margin-top: 9px; flex-shrink: 0"></span><span>{t}</span></li>'
    check=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T2}">What we checked</h2><p style="{BODY}; color: {INK2}">A program checks this recipe every time the page is built. <a href="#" style="color: {INK}; text-decoration: underline; text-underline-offset: 3px">How this works</a></p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 24px 48px; padding: 28px 32px; border: 1px solid {LINE}; box-sizing: border-box" class="r-lg">{stat('Helix DSP','58.5%','Fits on one chip')}{stat('Sources','5','4 do their own gear reporting')}{stat('Attribution','Documented','Lifeson is named for this part')}</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 40px 64px; align-items: start">
<div style="display: flex; flex-direction: column"><h3 style="{T3}; padding-bottom: 14px">Preset files</h3>
{frow(OK,'Helix','Complete. Every block is in the file.')}
{frow(PART,'Quad Cortex','5 blocks use a stand-in model.','Which ones')}
{frow(PART,'Katana','1 block missing. 4 use a stand-in model.','Which ones')}
{frow(NONE,'TONEX','Settings only. No file yet.')}
{frow(NONE,'Kemper','Settings only. No file yet.')}
{frow(NONE,'Fractal','Settings only. No file yet.')}
</div>
<div class="r-lg" style="background: {WASH}; padding: 28px 32px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box"><h3 style="{T3}">What we did not check</h3>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px">{no('Nobody played this through a real amp. No person has listened to it.')}{no('The settings are worked out from the sources below. They are not measured off the record.')}{no('There is no audio for this recipe yet. You cannot hear it before you load it.')}</ul></div>
</div></div></section>'''
    mic=f'''<section style="padding: 64px 0 0"><div style="{WRAP}"><article class="r-lg" style="background: {WASH}; padding: 24px; display: flex; flex-wrap: wrap; gap: 24px 32px; align-items: center; box-sizing: border-box">
{thumb(ped('mic',120),'plain','front','1 / 1','r-md','sand','width: 140px; flex-shrink: 0;')}
<div style="flex: 1 1 320px; display: flex; flex-direction: column; gap: 6px"><p style="{CAP}">The mic in this chain</p><h2 style="{T3}">Shure SM57</h2><p style="{BODY}; color: {INK2}">Still made, and still the studio default. It is the cheapest part of this chain to get right.</p></div>
<div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-start"><div style="display: flex; flex-wrap: wrap; gap: 10px">{btn('Amazon','primary')}{btn('Sweetwater','secondary')}</div><p style="{CAP}; max-width: 300px">Affiliate links. We may earn a commission at no extra cost to you.</p></div>
</article></div></section>'''
    def src(pub,what): return f'<a href="#" style="display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 14px 0; border-top: 1px solid {LINE}; color: {INK}"><span style="display: flex; flex-wrap: wrap; gap: 4px 16px; align-items: baseline"><span style="font-size: 16px; line-height: 22px; font-weight: 500">{what}</span><span style="{CAP}">{pub}</span></span><span style="color: {INK3}">{XT}</span></a>'
    sources=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column"><h2 style="{T2}; padding-bottom: 20px">Sources</h2>
{src('guitarworld.com','[Article title]')}{src('musicradar.com','[Article title]')}{src('guitarworld.com','[Article title]')}{src('guitarplayer.com','[Article title]')}{src('2112.net','[Article title]')}
</div></section>'''
    star=f'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="{LSTR}" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"></path></svg>'
    talk=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 24px">
<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px 32px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box"><h2 style="{T3}">Rate this tone</h2><div role="img" aria-label="No ratings yet" style="display: flex; gap: 4px">{star*5}</div><p style="{SM}">No ratings yet. Be the first to rate it.</p><div>{btn('Sign in to rate','secondary')}</div></div>
<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px 32px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box"><h2 style="{T3}">Comments</h2><p style="{SM}">No comments yet. Tried this preset? Tell other players what you changed.</p><div style="margin-top: auto">{btn('Sign in to comment','secondary')}</div></div>
</div></section>'''
    def nxt(k,kw,pk,t,m): return f'<a href="Article.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">{thumb(ped(k,150,**kw),pk[0],pk[1],"16 / 10","r-lg",pk[2])}<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><h3 style="{T3}">{t}</h3><p style="{CAP}">{m}</p></div></a>'
    lk=lambda t,h='#': f'<a href="{h}" style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}; text-decoration: underline; text-underline-offset: 3px">{t}</a>'
    guides=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">Guides for this tone</h2>{lk('All guides','Learn.dc.html')}</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 40px 24px">
{nxt('delay',{},('ripple','tilt','teal'),'How to stack two delays without making mud','Delay · 8 min read')}
{nxt('head',{},('tolex','front','char'),'Setting a Plexi style amp for sustain, not fizz','Amps · 9 min read')}
{nxt('comp',{},('wave','tiltR','pink'),'Where a compressor goes when delay is doing the work','Compression · 6 min read')}
</div></div></section>'''
    T=[('Tom Sawyer','Rush, Alex Lifeson','Moving Pictures',1981,5),('Comfortably Numb','Pink Floyd, David Gilmour','The Wall',1979,7),('Time','Pink Floyd, David Gilmour','The Dark Side of the Moon',1973,4)]
    cards=''
    for t,who,alb,yr,bl in T:
        cards+=f'''<a href="Recipe.dc.html" style="display: flex; flex-direction: column; gap: 14px; color: {INK}">
<div class="r-lg" style="background: {WASH}; aspect-ratio: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; border: 1px dashed {LSTR}; box-sizing: border-box; padding: 16px; text-align: center"><span style="{CAP}">Album cover</span><span style="font-size: 15px; line-height: 20px; font-weight: 500; color: {INK2}">{alb}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px; padding: 0 4px"><div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h3 style="{T3}">{t}</h3>{CHEV}</div><p style="{SM}">{who}</p><p style="{DATA}; margin: 0; color: {INK3}">{yr} · {bl} blocks</p></div></a>'''
    more=f'''<section style="padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">More like this</h2>{lk('Browse all tones','Browse.dc.html')}</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 40px 24px">{cards}</div></div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{check}{mic}{sources}{talk}{guides}{more}{footer()}</div>'

# ---------- EXPERIMENT ----------
def experiment():
    H1=f'margin: 0; font-size: 56px; line-height: 60px; font-weight: 600; letter-spacing: -0.035em; color: {INK}'
    lk=lambda t,h='#': f'<a href="{h}" style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}; text-decoration: underline; text-underline-offset: 3px">{t}</a>'
    hero=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 20px">
<h1 style="{H1}; max-width: 820px">Can AI build guitar resources players actually use?</h1>
<p style="{LEAD}; max-width: 720px">Fader &amp; Knob is that question, answered in public. One person directs AI to do the recipes, the writing, the presets and the code. Every number below is counted from the work itself. The mistakes are counted too.</p>
<p style="{SM}">Running since <span style="font-family: {MONO}; color: {INK}">March 16, 2026</span>. Log updated <span style="font-family: {MONO}; color: {INK}">October 10, 2026</span>.</p>
</div></section>'''
    def stat(v,k,d,dark=False):
        bg=INV if dark else WASH; fg=ONINV if dark else INK; sec=ONINV2 if dark else INK2
        return f'<div class="r-lg" style="background: {bg}; padding: 24px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box"><span style="font-size: 44px; line-height: 48px; font-weight: 600; letter-spacing: -0.03em; color: {fg}">{v}</span><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {fg}">{k}</span><span style="font-size: 14px; line-height: 20px; color: {sec}">{d}</span></div>'
    dash=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">The numbers</h2><p style="{SM}">Counted from the code and content each time this page is built. Nobody types them in.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 16px">
{stat('26','Public corrections','Mistakes found and fixed in the open',True)}{stat('245','Tone recipes','3 platforms get a preset file. 3 get settings only.')}{stat('429','Articles','Written by the AI writers')}{stat('10','AI writers','Named, and labeled as AI')}
{stat('208','Days running','Since March 16, 2026')}{stat('789','Code changes','Every one is on the public record')}{stat('87','Days it published itself','No one pressed a button')}{stat('245','Tones with a Helix download','The file is built when you ask for it')}
</div></div></section>'''
    def made(k,kw,pk,t,d,l,h): return f'<article style="display: flex; flex-direction: column; gap: 16px">{thumb(ped(k,150,**kw),pk[0],pk[1],"16 / 10","r-lg",pk[2])}<div style="display: flex; flex-direction: column; gap: 8px; padding: 0 4px"><h3 style="{T3}">{t}</h3><p style="{SM}">{d}</p>{lk(l,h)}</div></article>'
    produced=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px"><h2 style="{T2}">What the experiment made</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 24px">
{made('head',{},('tolex','tilt','char'),'Tone recipes','Each one starts with the song. The AI researches the real rig, then writes the signal chain with real settings.','Browse the tones','Browse.dc.html')}
{made('drive',{},('wave','front','amber'),'Guides by 10 AI writers','Guitarists are not one person, so the guides are not one voice. Every writer is an AI, and says so.','Read the guides','Learn.dc.html')}
{made('delay',{},('ripple','tiltR','teal'),'Axl, a tone chatbot','It answers from the settings we have published. If a song is not in the library, it says so.','Ask Axl','#')}
</div></div></section>'''
    def chipn(n): return f'<span class="r-md" style="display: inline-flex; align-items: center; height: 36px; padding: 0 12px; background: {PAPER}; font-size: 14px; color: {INK}">{n}</span>'
    def prow(n,v): return f'<div style="display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-top: 1px solid {LINE}"><span style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}">{n}</span><span style="{SM}">{v}</span></div>'
    def dept(n,t,d,body): return f'<article class="r-lg" style="background: {WASH}; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box"><div style="display: flex; flex-direction: column; gap: 6px"><span style="{DATA}; color: {INK3}">Step {n}</span><h3 style="{T3}">{t}</h3><p style="{SM}">{d}</p></div>{body}</article>'
    writers=''.join(chipn(n) for n in ['Rick Dalton','Jess Kowalski','Sean Nakamura','Margot Thiessen','Carl Beckett','Dev Okonkwo','Nathan Cross','Viktor Kessler','Hank Presswood','Elena Ruiz'])
    staff=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 680px"><h2 style="{T1}">Everyone here is a machine</h2><p style="{LEAD}">Every writer, preset builder and inspector is software. This is how the work moves through them.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 24px; align-items: stretch">
{dept(1,'The writers write','Ten AI writers, each with its own bio, rig and voice. They publish guides and news every day on their own.',f'<div style="display: flex; flex-wrap: wrap; gap: 8px">{writers}</div>')}
{dept(2,'The recipe bench builds','One AI researches the real rig, cites its sources and writes the settings. Then it translates them to six platforms.','<div>'+prow('Line 6 Helix','Preset file')+prow('Boss Katana','Preset file')+prow('Quad Cortex','Build sheet')+prow('Kemper','Settings on the page')+prow('Fractal','Settings on the page')+prow('TONEX','One ToneNET search')+'</div>')}
{dept(3,'The inspectors check','A second AI has one job: fail the first one&#39;s work. Nothing reaches you unchecked.','<div>'+prow('Recipe audit','245 of 245 clean')+prow('Preset check','Helix files only')+prow('Fact check','Overnight, against outside sources')+prow('Corrections','Counted on this page')+'</div>')}
</div>
<p style="{SM}">The whole site runs on its own $6 server and publishes itself every day.</p>
</div></section>'''
    # chart (illustrative shape; the build draws it from the audit history)
    X=lambda i: 60+i*(1040/10); Y=lambda v: 250-v*220/250
    tot=[50,60,75,110,150,180,205,205,225,240,245]; cl=[5,20,75,70,120,150,150,205,190,240,245]
    area=lambda a: 'M'+' L'.join(f'{X(i):.0f} {Y(v):.0f}' for i,v in enumerate(a))+f' L{X(10):.0f} {Y(0):.0f} L{X(0):.0f} {Y(0):.0f} Z'
    line=lambda a: 'M'+' L'.join(f'{X(i):.0f} {Y(v):.0f}' for i,v in enumerate(a))
    grid=''.join(f'<line x1="60" x2="1100" y1="{Y(v):.0f}" y2="{Y(v):.0f}" stroke="{LINE2}" stroke-width="1"></line><text x="48" y="{Y(v)+4:.0f}" text-anchor="end" font-family="Geist Mono, monospace" font-size="12" fill="{INK3}">{v}</text>' for v in [0,50,100,150,200,250])
    mons=''.join(f'<text x="{X(i*2):.0f}" y="276" text-anchor="middle" font-family="Geist, sans-serif" font-size="13" fill="{INK3}">{m}</text>' for i,m in enumerate(['May','Jun','Jul','Aug','Sep','Oct']))
    chart=f'<svg viewBox="0 0 1120 290" role="img" aria-label="Chart: recipes that pass every rule, May to October. It starts at 5 of 50 and ends at 245 of 245." style="width: 100%; height: auto; display: block">{grid}{mons}<path d="{area(tot)}" fill="{LINE}"></path><path d="{area(cl)}" fill="{AMBER}"></path><path d="{line(cl)}" fill="none" stroke="{INK}" stroke-width="2" stroke-linejoin="round"></path><circle cx="{X(2):.0f}" cy="{Y(75):.0f}" r="5" fill="{INK}"></circle><circle cx="{X(10):.0f}" cy="{Y(245):.0f}" r="5" fill="{INK}"></circle></svg>'
    key=lambda c,t: f'<span style="display: inline-flex; align-items: center; gap: 8px; {SM}"><span style="width: 14px; height: 14px; border-radius: 4px; background: {c}"></span>{t}</span>'
    record=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 720px"><h2 style="{T2}">The inspector&#39;s record</h2><p style="{BODY}; color: {INK2}">The recipe audit runs every rule against every recipe. In May it passed 5 of 50. On June 21 the whole library passed for the first time. Today it is 245 of 245.</p></div>
<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; gap: 8px 24px">{key(AMBER,'Passes every rule')}{key(LINE,'Not yet')}</div>{chart}
<p style="{CAP}">51 audit runs since May 4. The grey comes back each time a batch of new recipes lands. That is the inspector doing its job.</p></div>
</div></section>'''
    def seg(t,n,on=False): return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid {INK if on else LSTR}; background: {INK if on else PAPER}; color: {PAPER if on else INK}; font-family: inherit; {LABEL}; cursor: pointer">{t} <span style="font-family: {MONO}; font-size: 13px; opacity: .7">{n}</span></button>'
    def entry(d,kind,t,b):
        return f'''<article style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 8px 32px; padding: 28px 0; border-top: 1px solid {LINE}">
<div style="display: flex; flex-direction: column; gap: 4px"><span style="{DATA}">{d}</span><span style="font-size: 14px; line-height: 20px; color: {AMBD if kind=='Correction' else INK3}; font-weight: {500 if kind=='Correction' else 400}">{kind}</span></div>
<div style="grid-column: span 3; display: flex; flex-direction: column; gap: 8px; max-width: 720px"><h3 style="{T3}">{t}</h3><p style="{BODY}; color: {INK2}">{b}</p><div>{lk('Read the full entry')}</div></div></article>'''
    MC=[('Mar',6),('Apr',4),('May',2),('Jun',1),('Jul',15),('Aug',9),('Sep',2),('Oct',1)]
    strip='<div class="r-lg" role="img" aria-label="Log entries per month, March to October. July was the busiest with 15." style="background: '+WASH+'; padding: 24px 28px 16px; margin-bottom: 8px; box-sizing: border-box"><div style="display: flex; align-items: flex-end; gap: 12px; height: 120px">'+''.join(f'<div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; height: 100%"><span style="{DATA}; color: {INK2}">{n}</span><div style="width: 100%; max-width: 72px; height: {n*84//15+4}px; border-radius: 6px 6px 0 0; background: {AMBER if n==15 else INK}"></div></div>' for m,n in MC)+'</div><div style="display: flex; gap: 12px; padding-top: 8px; border-top: 1px solid '+LINE+'">'+''.join(f'<span style="flex: 1; text-align: center; {CAP}">{m}</span>' for m,n in MC)+f'</div><p style="{CAP}; padding-top: 12px">Log entries per month. July was the month we stopped building and started measuring.</p></div>'
    log=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; padding-bottom: 28px"><div style="display: flex; flex-direction: column; gap: 8px"><h2 style="{T1}">The running log</h2><p style="{BODY}; color: {INK2}">Newest first. 40 entries since day one.</p></div>
<div role="group" aria-label="Filter the log" style="display: flex; flex-wrap: wrap; gap: 8px">{seg('All',40,True)}{seg('Corrections',17)}{seg('New features',9)}{seg('Improvements',5)}{seg('Quality checks',4)}{seg('Behind the scenes',5)}</div></div>
{strip}
{entry('Oct 8, 2026','Correction','The album-cover checker lied again, the same way','It reported 69 of 240 songs as broken. All 69 were fine. The August fix only caught one kind of refused request, so the rest slipped through as missing albums.')}
{entry('Sep 29, 2026','Correction','We had the wrong note for drop tunings','A guide gave the lowest note of drop A as 110 Hz. It is 55 Hz. That matters, because the page is about where to set a low-cut filter.')}
{entry('Sep 15, 2026','New feature','The site starts posting to social on its own','It now writes its own social posts from each article and posts them without anyone pressing anything.')}
{entry('Aug 24, 2026','Quality check','The site gets its first real tests','Until this week nothing here had an automated test. Now 22 tests have to pass before anything ships. It should have been there in March.')}
{entry('Aug 24, 2026','Correction','Every tone request you sent us was failing','The request form had been returning an error on every submission. Nothing reached us. The same audit found three more problems, and all four are fixed.')}
{entry('Aug 22, 2026','Correction','Our blog images were inventing gear that does not exist','We asked the image generator for real products and it drew fakes. Image prompts now describe a shape and never a product. Eighteen images were redone.')}
<div style="display: flex; justify-content: center; padding: 32px 0 0; border-top: 1px solid {LINE}">{btn('Show 34 older entries','secondary')}</div>
</div></section>'''
    def rule(n,t,d): return f'<div style="display: flex; gap: 20px; align-items: flex-start"><span style="font-size: 28px; line-height: 34px; font-weight: 600; letter-spacing: -0.02em; color: {AMBD}; width: 28px; flex-shrink: 0">{n}</span><div style="display: flex; flex-direction: column; gap: 6px"><h3 style="{T3}">{t}</h3><p style="{SM}">{d}</p></div></div>'
    how=f'''<section style="padding: 96px 0 0"><div style="background: {WASH}; padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 36px"><h2 style="{T1}">How to read this page</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 36px 64px">
{rule(1,'The numbers are counted, not written','If a number is wrong, the code that counts it is wrong. That gets fixed in public too.')}
{rule(2,'The writers are AI','They are named, they are different from each other, and they are labeled.')}
{rule(3,'Corrections stay in the log','Fixed settings, deleted fake data and dead-end redesigns all stay. The log is the experiment.')}
{rule(4,'When something is not known, we say so','No made-up checks. No borrowed credentials.')}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding-top: 8px">{btn('How we work','primary')}{btn('Tell us what is wrong','secondary')}<span style="{SM}">Spotted a mistake? The fix ships in public.</span></div>
</div></div></section>'''
    def stg(g,t,d): return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; flex: 1 1 150px; max-width: 200px; text-align: center">{g}<span style="font-size: 17px; line-height: 22px; font-weight: 600; color: {INK}">{t}</span><span style="{SM}">{d}</span></div>'
    steps=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 680px"><h2 style="{T1}">How the work gets done</h2><p style="{LEAD}">Think of it as a signal chain. The song goes in on the left. A checked recipe comes out on the right.</p></div>
<div class="r-lg" style="background: {WASH}; padding: 48px 32px 40px; display: flex; flex-wrap: wrap; gap: 32px 16px; justify-content: space-around; align-items: flex-start; box-sizing: border-box">
{stg(ped('comp',170,title='RESEARCH',vals=[6,7]),'Research','An AI finds the real rig and cites its sources.')}
{stg(ped('drive',170,title='WRITE',vals=[5,6,7]),'Write','It writes the chain and every setting.')}
{stg(ped('drive2',170,title='BUILD',vals=[6,5,7]),'Build','Builders turn the settings into preset files.')}
{stg(ped('eq',170,title='INSPECT'),'Inspect','A second AI tries to fail the work.')}
{stg(ped('reverb',170,title='PUBLISH',vals=[5,5,6]),'Publish','The site publishes itself every day.')}
</div>
<p style="{CAP}">Ten AI writers run a second chain like this one for guides and news.</p>
</div></section>'''
    def col(mark,t,items,c):
        li=''.join(f'<li style="font-size: 15px; line-height: 23px; color: {ONINV}">{i}</li>' for i in items)
        return f'<div style="display: flex; flex-direction: column; gap: 12px"><div style="display: flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 12px; height: 12px; border-radius: 999px; background: {c}"></span><h3 style="margin: 0; font-size: 18px; line-height: 24px; font-weight: 600; color: {ONINV}">{t}</h3></div><ul style="margin: 0; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 8px">{li}</ul></div>'
    glance=lambda k,v: f'<div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">{k}</span><span style="font-size: 16px; line-height: 24px; font-weight: 500; color: {INK}">{v}</span></div>'
    hero=f'''<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 20px">
<p style="{SM}">Case study. Running since <span style="font-family: {MONO}; color: {INK}">March 16, 2026</span>.</p>
<h1 style="{H1}; max-width: 860px">How one person and AI built this site</h1>
<p style="{LEAD}; max-width: 720px">Fader &amp; Knob is a live test of one question: can AI build guitar resources players actually use? This page shows the method, the results and every mistake.</p>
<div style="display: flex; flex-wrap: wrap; gap: 16px 48px; padding-top: 8px">{glance('Team','1 person, plus AI')}{glance('Running','208 days')}{glance('Built so far','245 tone recipes, 429 guides')}{glance('Server cost','$6 a month')}</div>
<article class="r-lg" style="margin-top: 20px; background: {INV}; padding: 40px; display: flex; flex-direction: column; gap: 28px; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 24px 48px"><div role="img" aria-label="A dial pointing halfway between No and Yes" style="display: flex; flex-direction: column; align-items: center; gap: 6px; flex-shrink: 0">{dl(.5,168,track="#2b2e32")}<div style="display: flex; justify-content: space-between; width: 168px; font-size: 14px; line-height: 18px; color: {ONINV2}"><span>No</span><span style="color: {ONINV}; font-weight: 600">Partly</span><span>Yes</span></div></div><div style="flex: 1 1 360px; display: flex; flex-direction: column; gap: 10px"><span style="font-size: 15px; line-height: 20px; color: {ONINV2}">Can AI build guitar resources players actually use?</span><h2 style="margin: 0; font-size: 44px; line-height: 48px; font-weight: 600; letter-spacing: -0.03em; color: {ONINV}">Where it stands: it partly works.</h2><span style="font-size: 14px; line-height: 20px; color: {ONINV2}">Updated <span style="font-family: {MONO}">October 10, 2026</span></span></div></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 32px 48px">
{col('','What works',['Every tone builds a complete Helix preset file.','Every recipe cites its sources.','A second AI checks the first one&#39;s work. It has caught 26 mistakes so far.'],AMBER)}
{col('','What does not work yet',['Quad Cortex and Katana files swap some blocks for stand-ins.','About 2,600 knob values use the wrong scale.','Kemper, Fractal and TONEX get settings to copy, not files.'],'#E0705F')}
{col('','What we do not know',['No person has listened to any of these presets.','No tone has audio, so you cannot hear it before you load it.','Whether the settings match the record. They are worked out from sources, not measured.'],ONINV2)}
</div></article>
</div></section>'''
    def use(v,k,d): return f'<div class="r-lg" style="background: {WASH}; padding: 24px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box"><span style="font-size: 44px; line-height: 48px; font-weight: 600; letter-spacing: -0.03em; color: {INK}">{v}</span><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{k}</span><span style="{SM}">{d}</span></div>'
    def made1(v,k): return f'<div style="display: flex; align-items: baseline; gap: 8px"><span style="font-size: 20px; line-height: 26px; font-weight: 600; color: {INK}">{v}</span><span style="{SM}">{k}</span></div>'
    score=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 720px"><h2 style="{T1}">The results so far</h2><p style="{LEAD}">Making a lot is the easy part for AI. The real test is whether players use it. So those numbers come first.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 16px">
{use('[N]','Presets downloaded','In the last 30 days')}{use('[N]','Players with an account','[N] came back this month')}{use('[N]','Tones rated by a player','Out of 245')}{use('[N]','Tone requests filled','Out of [N] asked for')}
</div>
<div class="r-lg" style="border: 1px solid {LINE}; padding: 20px 24px; display: flex; flex-wrap: wrap; gap: 12px 36px; align-items: baseline; box-sizing: border-box"><span style="font-size: 15px; line-height: 22px; font-weight: 600; color: {INK}">What the AI has made</span>{made1('245','tone recipes')}{made1('429','guides')}{made1('789','code changes')}{made1('87','days it published itself')}{made1('208','days running')}</div>
<p style="{CAP}">Every number is counted from the site&#39;s own records each time this page is built. Nobody types them in.</p>
</div></section>'''
    def st(t,c): return f'<span style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; line-height: 20px; font-weight: 500; color: {INK}; white-space: nowrap"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 999px; background: {c}"></span>{t}</span>'
    def issue(t,who,d,status,c,act=''):
        a=f'<div style="padding-top: 4px">{lk(act)}</div>' if act else ''
        return f'''<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 8px 32px; padding: 22px 0; border-top: 1px solid {LINE}; align-items: start">
<div style="grid-column: span 2; display: flex; flex-direction: column; gap: 4px"><h3 style="margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; color: {INK}">{t}</h3><p style="{SM}">{d}</p>{a}</div>
<div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">Affects</span><span style="font-size: 15px; line-height: 22px; color: {INK}">{who}</span></div>
<div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">Status</span>{st(status,c)}</div></div>'''
    def led(n,lit,c):
        return '<div role="img" aria-label="'+f'{lit} of {n}'+'" style="display: flex; gap: 4px">'+''.join(f'<span style="width: 22px; height: 12px; border-radius: 3px; background: {c if i<lit else LINE}"></span>' for i in range(n))+'</div>'
    def plat(n,lit,c,t): return f'<div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap; padding: 12px 0; border-top: 1px solid {LINE}"><span style="width: 130px; font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{n}</span>{led(8,lit,c)}<span style="{SM}">{t}</span></div>'
    cover_m=f'<div class="r-lg" style="border: 1px solid {LINE}; padding: 24px 28px; margin-bottom: 28px; box-sizing: border-box"><h3 style="{T3}; padding-bottom: 12px">How complete is the file you get?</h3>{plat("Helix",8,INK,"Complete. Every block is in the file.")}{plat("Quad Cortex",4,AMBER,"Loads, but some blocks are stand-ins.")}{plat("Katana",4,AMBER,"Loads, but some blocks are stand-ins.")}{plat("TONEX",0,INK,"No file. Settings to copy.")}{plat("Kemper",0,INK,"No file. Settings to copy.")}{plat("Fractal",0,INK,"No file. Settings to copy.")}</div>'
    broken=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 720px; padding-bottom: 28px"><h2 style="{T1}">What is still broken</h2><p style="{LEAD}">A case study that hides the open problems is an advert. These are not fixed yet.</p></div>
{cover_m}
{issue('Quad Cortex and Katana files swap some blocks','Every tone on those two platforms','The file loads, but some blocks are stand-ins. Each recipe page names the blocks to set by hand.','Open since Aug 5','#E0705F')}
{issue('About 2,600 knob values use the wrong scale','Mostly Katana','A Katana knob runs 0 to 100. We described many of them as 0 to 10.','Being fixed',AMBER)}
{issue('No tone has audio','All 245 tones','You cannot hear a tone before you load it.','Open',LSTR)}
{issue('No person has listened to these presets','All 245 tones','This is the biggest gap on the site. You can close it.','Open',LSTR,'Rate a tone you have tried')}
<div style="display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; padding-top: 24px; border-top: 1px solid {LINE}"><span style="{SM}"><span style="font-weight: 600; color: {INK}">26 fixed so far.</span> Every fix is in the log below.</span>{lk('See what was fixed','#log')}</div>
</div></section>'''
    LG={1:('eq',{},'path','front','blue'),2:('comp',{},'wave','tilt','pink'),3:('delay',{},'ripple','tiltR','teal'),4:('vol',{},'stripes','front','lilac'),5:('cab',{},'cloth','front','sand'),6:('fuzz',{},'dots','tilt','green')}
    def lesson(n,t,d,src):
        k,kw,pk,fr,pal=LG[n]
        return f'<article class="r-lg" style="background: {PAPER}; padding: 12px 12px 24px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box">{thumb(ped(k,120,**kw),pk,fr,"16 / 9","r-md",pal)}<div style="padding: 8px 16px 0; display: flex; flex-direction: column; gap: 10px; flex: 1"><span style="font-size: 28px; line-height: 34px; font-weight: 600; letter-spacing: -0.02em; color: {AMBD}">{n}</span><h3 style="{T3}">{t}</h3><p style="{SM}; flex: 1">{d}</p><a href="#log" style="{CAP}; text-decoration: underline; text-underline-offset: 3px">From the log, {src}</a></div></article>'
    lessons=f'''<section style="padding: 96px 0 0"><div style="background: {WASH}; padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 720px"><h2 style="{T1}">What we have learned</h2><p style="{LEAD}">Six rules that came out of the mistakes. Take them for your own AI build.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px">
{lesson(1,'One AI builds. A second AI tries to fail it.','The first tone passed every written rule. The inspector failed the preset file anyway, with four real problems.','Jul 8')}
{lesson(2,'A file that loads is not a file that is right.','A compressor came out as an overdrive in 175 tones. Every one of those files loaded perfectly.','Aug 5')}
{lesson(3,'When a check fails in one solid block, suspect the check.','69 songs in a row were flagged. The data was fine. The connection had dropped.','Oct 8')}
{lesson(4,'A broken safety check should say no, not yes.','The download counter now refuses to serve anything if it cannot count.','Aug 24')}
{lesson(5,'Count the thing you would rather not count.','We said we build for worship guitarists. Five songs in the whole library were worship songs.','Jul 25')}
{lesson(6,'Never ask an image model to draw a real product.','It drew a fake floor unit with a garbled logo. Players who own the real one spot that at once.','Aug 22')}
</div></div></div></section>'''
    def who(t,items): return f'<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box"><h3 style="{T3}">{t}</h3><ul style="margin: 0; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 8px">'+''.join(f'<li style="font-size: 15px; line-height: 23px; color: {INK}">{i}</li>' for i in items)+'</ul></div>'
    staff=f'''<section style="padding: 96px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 680px"><h2 style="{T2}">Who does what, and what it costs</h2></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 16px">
{who('The person',['Decides what gets built next','Reads the inspection reports','Writes this log','Does not plug in a guitar to test presets'])}
{who('The AI',['10 writers publish guides and news every day','One agent researches each rig and writes the settings','Builders turn the settings into preset files','Inspectors check the recipes, the files and the facts'])}
{who('What it costs',['$6 a month for the server','[AI cost] a month for the AI','[N] hours a week of one person&#39;s time'])}
</div></div></section>'''
    log=log.replace('<section style="padding: 96px 0 0">','<section id="log" style="padding: 96px 0 0">',1)
    def act(k,kw,pk,t,d,b): return f'<article style="display: flex; flex-direction: column; gap: 16px">{thumb(ped(k,150,**kw),pk[0],pk[1],"16 / 10","r-lg",pk[2])}<div style="display: flex; flex-direction: column; gap: 8px; padding: 0 4px"><h3 style="{T3}">{t}</h3><p style="{SM}">{d}</p><div style="padding-top: 4px">{btn(b,"secondary")}</div></div></article>'
    join=f'''<section style="padding: 96px 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 32px">
<div style="display: flex; flex-direction: column; gap: 10px; max-width: 720px"><h2 style="{T1}">Help run the experiment</h2><p style="{LEAD}">The AI cannot hear. You can. Three ways to make the answer clearer.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 40px 24px">
{act('head',{},('tolex','tilt','char'),'Rate a tone you tried','Load a preset. Tell us if it sounds like the record. Your rating is the listening test we do not have.','Pick a tone')}
{act('drive',{},('wave','front','amber'),'Report a mistake','Wrong amp, wrong setting, wrong fact. It gets fixed, and it gets counted on this page.','Report a mistake')}
{act('delay',{},('ripple','tiltR','teal'),'Ask for a tone','If the song you need is not here, ask. Requests tell us what to build next.','Request a tone')}
</div>
<form class="r-lg" style="background: {INV}; padding: 32px 40px; display: flex; flex-wrap: wrap; gap: 20px 48px; align-items: center; justify-content: space-between; box-sizing: border-box">
<div style="display: flex; flex-direction: column; gap: 6px; max-width: 480px"><h3 style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 600; letter-spacing: -0.015em; color: {ONINV}">Get the log by email</h3><p style="margin: 0; font-size: 15px; line-height: 22px; color: {ONINV2}">One short email each time there is a new entry. The mistakes are included.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; flex: 1 1 360px; max-width: 480px"><label for="xem" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Email address</label><input id="xem" type="email" placeholder="you@example.com" style="flex: 1 1 200px; min-width: 0; height: 48px; padding: 0 18px; border-radius: 999px; border: 1px solid #3a3d42; background: #17191b; color: {ONINV}; font-family: inherit; font-size: 16px; box-sizing: border-box">{btn('Follow the experiment','accent')}</div>
</form>
</div></section>'''
    return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{header("")}{hero}{steps}{staff.replace('padding: 96px 0 0','padding: 48px 0 0',1)}{record}{score}{broken}{lessons}{log}{join}{footer()}</div>'

# ---------- ACCOUNT AREA ----------
def lk(t,h='#'): return f'<a href="{h}" style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}; text-decoration: underline; text-underline-offset: 3px">{t}</a>'
def acct_header(initials='SR'):
    return header('').replace('>My rig</a>',f'>My rig</a><a href="#" aria-label="Account menu" style="display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 999px; background: {INK}; color: {PAPER}; {LABEL}">{initials}</a>')
def acct_tabs(active,items=None,badge=None):
    items=items or ['Home','My tones','My rig','Requests','Account']
    t=''
    for i in items:
        a=i==active
        b=f' <span style="font-family: {MONO}; font-size: 12px; background: {AMBER}; color: {INK}; border-radius: 999px; padding: 1px 7px; margin-left: 6px">{badge[i]}</span>' if badge and i in badge else ''
        t+=f'<a href="#" aria-current="{"page" if a else "false"}" style="display: inline-flex; align-items: center; height: 52px; box-sizing: border-box; border-bottom: 2px solid {INK if a else "transparent"}; {LABEL}; color: {INK if a else INK2}">{i}{b}</a>'
    return f'<nav aria-label="Account" style="border-bottom: 1px solid {LINE}"><div style="{WRAP}; display: flex; gap: 32px; flex-wrap: wrap">{t}</div></nav>'
def cover(alb,size=64): return f'<div class="r-md" role="img" aria-label="Album cover slot: {alb}" style="width: {size}px; height: {size}px; flex-shrink: 0; background: {WASH}; border: 1px dashed {LSTR}; box-sizing: border-box"></div>'
def shell(inner): return f'<div style="font-family: {SANS}; color: {INK}; background: {PAPER}; -webkit-font-smoothing: antialiased">{inner}</div>'
def card(inner,extra=''): return f'<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box; {extra}">{inner}</div>'

def acct_home():
    def tone(t,who,alb,meta,b1,b2=''):
        return f'<div style="display: flex; align-items: center; gap: 16px; padding: 16px 0; border-top: 1px solid {LINE}; flex-wrap: wrap">{cover(alb)}<div style="flex: 1 1 220px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; line-height: 24px; font-weight: 600; color: {INK}">{t}</span><span style="{SM}">{who}</span><span style="{CAP}">{meta}</span></div><div style="display: flex; gap: 8px; flex-wrap: wrap">{btn(b1,"secondary")}{btn(b2,"primary") if b2 else ""}</div></div>'
    def meter(used,total,label,note):
        return f'<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{label}</span><span style="{DATA}">{total-used} of {total} left</span></div><div role="img" aria-label="{used} of {total} used" style="height: 8px; border-radius: 999px; background: {LINE2}; overflow: hidden"><div style="width: {used*100//total}%; height: 100%; background: {INK}"></div></div><span style="{CAP}">{note}</span></div>'
    def req(t,st,c,act=''): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 0; border-top: 1px solid {LINE}; flex-wrap: wrap"><span style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}">{t}</span><span style="display: inline-flex; align-items: center; gap: 12px"><span style="display: inline-flex; align-items: center; gap: 8px; {SM}"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 999px; background: {c}"></span>{st}</span>{lk(act) if act else ""}</span></div>'
    def news_row(t,d,a): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px 24px; padding: 16px 0; border-top: 1px solid {LINE}; flex-wrap: wrap"><div style="display: flex; flex-direction: column; gap: 2px; flex: 1 1 320px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{t}</span><span style="{SM}">{d}</span></div>{lk(a)}</div>'
    S=[('Limelight','Rush, Alex Lifeson','Moving Pictures'),('Sultans of Swing','Dire Straits, Mark Knopfler','Dire Straits'),('Layla','Derek and the Dominos','Layla'),('Time','Pink Floyd, David Gilmour','The Dark Side of the Moon')]
    saved=''.join(f'<a href="Recipe.dc.html" style="display: flex; flex-direction: column; gap: 12px; color: {INK}"><div class="r-lg" style="background: {WASH}; aspect-ratio: 1 / 1; border: 1px dashed {LSTR}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; text-align: center; padding: 12px"><span style="{CAP}">Album cover<br>{a}</span></div><div style="display: flex; flex-direction: column; gap: 2px; padding: 0 4px"><span style="font-size: 17px; line-height: 24px; font-weight: 600">{t}</span><span style="{SM}">{w}</span></div></a>' for t,w,a in S)
    body=f'''{acct_header()}{acct_tabs('Home')}
<section style="padding: 40px 0 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 32px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="margin: 0; font-size: 40px; line-height: 44px; font-weight: 600; letter-spacing: -0.03em">Welcome back, Sam</h1><p style="{BODY}; color: {INK2}">Your rig: <span style="color: {INK}; font-weight: 500">Helix</span>, a Strat and a Les Paul. Every tone opens on Helix. {lk('Change')}</p></div>
<form role="search" style="display: flex; align-items: center; gap: 8px; height: 52px; padding: 0 6px 0 18px; border: 1px solid {LSTR}; border-radius: 999px; width: 400px; max-width: 100%; box-sizing: border-box; color: {INK3}">{SEARCH}<label for="hq" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Find a song</label><input id="hq" type="search" placeholder="Find a song or artist" style="flex: 1; min-width: 0; height: 40px; border: 0; outline: 0; background: transparent; font-family: inherit; font-size: 16px; color: {INK}"><button type="submit" style="height: 40px; padding: 0 18px; border-radius: 999px; border: 0; background: {INK}; color: #ffffff; font-family: inherit; {LABEL}; cursor: pointer">Search</button></form>
</div></section>
<section style="padding: 40px 0 0"><div style="{WRAP}; display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
<div style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 16px"><h2 style="{T2}">Pick up where you left off</h2>{lk('All my tones')}</div>
{tone('Limelight','Rush, Alex Lifeson','Moving Pictures','Downloaded for Helix on Nov 20','Open','Download again')}
{tone('Sultans of Swing','Dire Straits, Mark Knopfler','Dire Straits','Opened on Nov 18. Not downloaded yet.','Open','Download for Helix')}
{tone('Layla','Derek and the Dominos','Layla','Saved on Nov 12','Open','Download for Helix')}
<div style="padding-top: 40px; display: flex; flex-direction: column"><h2 style="{T2}; padding-bottom: 16px">New for you</h2>
{news_row('Your request is ready: Slow Dancing in a Burning Room','You asked for this on Nov 9.','Open the tone')}
{news_row('A tone you downloaded was corrected','Limelight: the compressor settings changed. Your file is out of date.','Download the fixed file')}
{news_row('New Rush tone: Tom Sawyer','You saved another Rush tone.','Open the tone')}
</div></div>
<aside style="flex: 1 1 320px; max-width: 400px; display: flex; flex-direction: column; gap: 16px">
{card(f'<h2 style="{T3}">This month on Free</h2>{meter(3,5,"Preset downloads","Resets on Dec 1")}{meter(2,10,"Settings PDFs","Resets on Dec 1")}<div style="border-top: 1px solid {LINE}; padding-top: 16px; display: flex; flex-direction: column; gap: 12px"><p style="{SM}">Pass removes both limits. It is $49 a year.</p><div>{btn("See Pass","accent","Pricing.dc.html")}</div></div>')}
{card(f'<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T3}">Your requests</h2><span style="{DATA}; color: {INK3}">1 of 2 left</span></div><div>{req("Slow Dancing in a Burning Room","Ready",AMBER,"Open")}{req("Hysteria, the solo","In progress",LSTR)}</div><div>{btn("Request a tone","secondary")}</div>')}
</aside>
</div></section>
<section style="padding: 72px 0 96px"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px"><div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">Saved tones</h2>{lk('See all 9')}</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 32px 24px">{saved}</div></div></section>{footer()}'''
    return shell(body)

def acct_first():
    P=[('Helix','Preset file'),('Quad Cortex','Build sheet'),('Boss Katana','Preset file'),('TONEX','Settings'),('Fractal','Settings'),('Kemper','Settings'),('Real pedals and amp','Settings')]
    plats=''.join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}" class="r-lg" style="display: flex; flex-direction: column; gap: 4px; align-items: flex-start; padding: 20px; min-height: 88px; border: {"2px solid "+INK if i==0 else "1px solid "+LSTR}; background: {PAPER}; font-family: inherit; cursor: pointer; text-align: left; box-sizing: border-box"><span style="font-size: 18px; line-height: 24px; font-weight: 600; color: {INK}">{n}</span><span style="{CAP}">You get: {g}</span></button>' for i,(n,g) in enumerate(P))
    G=[('strat','Strat style'),('tele','Tele style'),('lp','Les Paul style'),('sg','SG style'),('335','Semi-hollow'),('hss','Superstrat')]
    gs=''.join(f'<button type="button" aria-pressed="false" class="r-lg" style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 16px 12px; border: 1px solid {LINE}; background: {WASH}; font-family: inherit; cursor: pointer; box-sizing: border-box">{gtr(k,96)}<span style="font-size: 14px; line-height: 20px; font-weight: 500; color: {INK}">{n}</span></button>' for k,n in G)
    def step(n,t,d,inner,on=True): return f'<section style="display: flex; flex-direction: column; gap: 20px; opacity: {1 if on else .55}"><div style="display: flex; gap: 16px; align-items: baseline"><span style="font-size: 28px; line-height: 34px; font-weight: 600; color: {AMBD}; width: 24px">{n}</span><div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T2}">{t}</h2><p style="{SM}">{d}</p></div></div><div style="padding-left: 40px">{inner}</div></section>'
    find=f'<form role="search" style="display: flex; align-items: center; gap: 8px; height: 56px; padding: 0 6px 0 20px; border: 1px solid {LSTR}; border-radius: 999px; max-width: 560px; box-sizing: border-box; color: {INK3}">{SEARCH}<label for="fq" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Find a song</label><input id="fq" type="search" placeholder="Try Limelight, or Gilmour" style="flex: 1; min-width: 0; height: 44px; border: 0; outline: 0; background: transparent; font-family: inherit; font-size: 16px; color: {INK}"><button type="submit" style="height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: {INK}; color: #ffffff; font-family: inherit; {LABEL}; cursor: pointer">Find it</button></form>'
    body=f'''{acct_header()}
<div style="max-width: 860px; margin: 0 auto; padding: 64px 24px 96px; box-sizing: border-box; display: flex; flex-direction: column; gap: 56px">
<div style="display: flex; flex-direction: column; gap: 12px"><h1 style="margin: 0; font-size: 48px; line-height: 52px; font-weight: 600; letter-spacing: -0.03em">You are in. Two quick questions.</h1><p style="{LEAD}">Then every tone opens with settings for your gear.</p></div>
{step(1,'What do you play through?','Pick one. You can change it any time.',f'<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 12px">{plats}</div>')}
{step(2,'What guitar do you play most?','Optional. We use it to tell you when a recipe needs a different pickup.',f'<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); gap: 12px">{gs}</div>')}
{step(3,'Find your first song','Free gets you 5 preset downloads a month.',find)}
<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center; padding-left: 40px">{btn('Save and browse tones','primary','Browse.dc.html')}{lk('Skip for now')}</div>
</div>{footer()}'''
    return shell(body)

def acct_admin():
    def need(n,t,d,a,hot=False):
        bg=INV if hot else WASH; fg=ONINV if hot else INK; sec=ONINV2 if hot else INK2
        return f'<a href="#" class="r-lg" style="background: {bg}; padding: 24px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box; color: {fg}"><span style="font-size: 44px; line-height: 48px; font-weight: 600; letter-spacing: -0.03em">{n}</span><span style="font-size: 16px; line-height: 22px; font-weight: 600">{t}</span><span style="font-size: 14px; line-height: 20px; color: {sec}; flex: 1">{d}</span><span style="font-size: 15px; font-weight: 500; text-decoration: underline; text-underline-offset: 3px; padding-top: 8px">{a}</span></a>'
    def stat(v,k,d): return f'<div style="display: flex; flex-direction: column; gap: 4px"><span style="{CAP}">{k}</span><span style="font-size: 28px; line-height: 34px; font-weight: 600; letter-spacing: -0.02em; color: {INK}">{v}</span><span style="{SM}">{d}</span></div>'
    def row(a,b): return f'<div style="display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-top: 1px solid {LINE}"><span style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}">{a}</span><span style="{DATA}; color: {INK2}">{b}</span></div>'
    body=f'''{acct_header('DL')}{acct_tabs('Today',['Today','Queue','Recipes','Numbers','Back to my account'],{'Queue':'9'})}
<section style="padding: 40px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="margin: 0; font-size: 40px; line-height: 44px; font-weight: 600; letter-spacing: -0.03em">Needs you today</h1><p style="{BODY}; color: {INK2}">Things only a person can decide. Everything else runs on its own.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 16px">
{need('7','Tone requests waiting','Oldest has waited 6 days.','Work the requests',True)}{need('2','Player recipes to review','Shared by players. Approve or reject.','Review them')}{need('0','Reports','Nothing flagged.','See past reports')}{need('0','Recipes failing the audit','245 of 245 clean.','Open the audit')}
</div></div></section>
<section style="padding: 64px 0 0"><div style="{WRAP}; display: flex; flex-direction: column; gap: 20px"><div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T2}">Last 7 days</h2>{lk('All numbers')}</div>
<div class="r-lg" style="border: 1px solid {LINE}; padding: 28px 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 24px 48px; box-sizing: border-box">{stat('[N]','New accounts','[N] the week before')}{stat('[N]','New subscribers','Pass and Pro')}{stat('[N]','Downloads','[N] the week before')}{stat('[N]','Monthly income','Estimate')}</div></div></section>
<section style="padding: 48px 0 96px"><div style="{WRAP}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 24px">
{card(f'<h2 style="{T3}">Most downloaded this week</h2><div>{row("[Recipe]","[N]")}{row("[Recipe]","[N]")}{row("[Recipe]","[N]")}{row("[Recipe]","[N]")}</div>')}
{card(f'<h2 style="{T3}">Newest accounts</h2><div>{row("[Name], Helix","Free")}{row("[Name], Quad Cortex","Pass")}{row("[Name], Katana","Free")}{row("[Name], no platform set","Free")}</div>')}
</div></section>{footer()}'''
    return shell(body)

def acct_map():
    def aud(who,wants,snag,fix): return f'<article class="r-lg" style="background: {WASH}; padding: 24px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box"><h3 style="{T3}">{who}</h3><div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">Wants to</span><span style="font-size: 15px; line-height: 22px; color: {INK}">{wants}</span></div><div style="display: flex; flex-direction: column; gap: 2px"><span style="{CAP}">Gets stuck today</span><span style="font-size: 15px; line-height: 22px; color: {INK}">{snag}</span></div><div style="display: flex; flex-direction: column; gap: 2px; border-top: 1px solid {LINE}; padding-top: 12px"><span style="{CAP}; color: {AMBD}; font-weight: 500">The fix</span><span style="font-size: 15px; line-height: 22px; font-weight: 500; color: {INK}">{fix}</span></div></article>'
    def mrow(a,b,why): return f'<div style="display: grid; grid-template-columns: 1fr 1fr 1.4fr; gap: 24px; padding: 16px 0; border-top: 1px solid {LINE}; align-items: baseline"><span style="font-size: 16px; line-height: 22px; color: {INK2}">{a}</span><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{b}</span><span style="{SM}">{why}</span></div>'
    HD=lambda t: f'<span style="{CAP}">{t}</span>'
    body=f'''<div style="{WRAP}; padding: 64px 24px 80px; display: flex; flex-direction: column; gap: 56px">
<div style="display: flex; flex-direction: column; gap: 12px; max-width: 800px"><h1 style="margin: 0; font-size: 48px; line-height: 52px; font-weight: 600; letter-spacing: -0.03em">The account area: who comes here and what they want</h1><p style="{LEAD}">Today the menu is sorted by how the database is built. This reflow sorts it by what a player came to do.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 16px">
{aud('Someone not signed in','See why an account is worth it.','They get an empty dashboard with a random song. Some menu items jump to the login page. Some hang on Loading.','One sign-in page that says what you get. No empty dashboard.')}
{aud('A brand new player','Get one song onto their modeler.','A three step checklist sends them to three different pages. The modeler is set in Settings. Gear is set in My gear.','One welcome screen. Pick your modeler, pick your guitar, find a song.')}
{aud('A returning free player','Get back to a tone. Download it again. See how many downloads are left.','There is no list of downloads and no count of what is left. They find the limit by hitting it.','Home shows recent tones with Download again, and a meter for the month.')}
{aud('A paying member','Use what they paid for. Check billing.','Billing is at the bottom of Settings. Set Packs they own are not shown anywhere.','An Account tab with plan, billing and Set Packs in one place.')}
{aud('A player who asked for a tone','Know when it is ready.','The form is on one page. The status is on another, called Your tones.','A Requests tab with the form, the status and how many are left.')}
{aud('A player who shares a tone','Post their own recipe and see if it was approved.','My recipes sits in the menu for everyone, next to Saved and Your tones. The three names blur together.','It moves under My tones as Shared by you. The form becomes three short steps.')}
</div>
<div style="display: flex; flex-direction: column"><h2 style="{T1}; padding-bottom: 24px">The menu, before and after</h2>
<div style="display: grid; grid-template-columns: 1fr 1fr 1.4fr; gap: 24px; padding-bottom: 12px">{HD('Today (8 items)')}{HD('After (5 tabs)')}{HD('Why')}</div>
{mrow('Overview','Home','Shows your recent tones, what is new for you and what is left this month.')}
{mrow('Saved','My tones','One list with three filters: Saved, Downloaded, Shared by you.')}
{mrow('My recipes','My tones, Shared by you','Sounds the same as Saved and Your tones. Most players never share one, so it does not need its own menu item.')}
{mrow('My gear, plus the platform in Settings','My rig','Your modeler, guitars and pedals in one place. Matches the My rig button in the header.')}
{mrow('Your tones, plus the Request a tone page','Requests','Ask and track in the same place.')}
{mrow('Notifications','Home, under New for you','Too rare to need a page. A bell in the header can come later.')}
{mrow('Settings','Account','Profile, plan, billing, Set Packs and email choices.')}
{mrow('Super admin','Out of this menu','This area is for customers. Admin gets its own address.')}
</div>
<div style="display: flex; flex-direction: column; gap: 16px"><h2 style="{T1}">Smaller fixes</h2>
<ul style="margin: 0; padding: 0 0 0 20px; display: flex; flex-direction: column; gap: 10px; max-width: 820px">
<li style="{BODY}">The upgrade card says Tone Pass is $7 a month. The pricing page says Pass is $49 a year. Use one name and one price.</li>
<li style="{BODY}">Home says Continue where you left off, then shows a song the player never opened. Only show tones they opened, saved or downloaded.</li>
<li style="{BODY}">Editors&#39; picks and Quick actions on Home repeat the menu. Both can go.</li>
<li style="{BODY}">The Submit a recipe form uses title case and seven block types on one long page. Split it into three short steps.</li>
<li style="{BODY}">When a downloaded tone is corrected, tell the player. That turns a public correction into a reason to come back.</li>
</ul></div>
</div>'''
    return shell(body)

def acct_tones():
    def pill(t,n,on=False): return f'<button type="button" aria-pressed="{"true" if on else "false"}" style="height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid {INK if on else LSTR}; background: {INK if on else PAPER}; color: {PAPER if on else INK}; font-family: inherit; {LABEL}; cursor: pointer">{t} <span style="font-family: {MONO}; font-size: 13px; opacity: .7">{n}</span></button>'
    def tone(t,who,alb,meta,b,warn=''):
        w=f'<span style="font-size: 14px; line-height: 20px; font-weight: 500; color: {AMBD}">{warn}</span>' if warn else ''
        return f'<div style="display: flex; align-items: center; gap: 16px; padding: 16px 0; border-top: 1px solid {LINE}; flex-wrap: wrap">{cover(alb)}<div style="flex: 1 1 240px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; line-height: 24px; font-weight: 600; color: {INK}">{t}</span><span style="{SM}">{who}</span><span style="{CAP}">{meta}</span>{w}</div><div style="display: flex; gap: 8px; flex-wrap: wrap">{btn("Open","secondary")}{btn(b,"primary")}</div></div>'
    body=f'''{acct_header()}{acct_tabs('My tones')}
<section style="padding: 40px 0 96px"><div style="{WRAP}; display: flex; flex-direction: column">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 32px; padding-bottom: 28px"><div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">My tones</h1><p style="{BODY}; color: {INK2}">Everything you saved, downloaded or shared. Files are for Helix.</p></div>
<div role="group" aria-label="Show" style="display: flex; flex-wrap: wrap; gap: 8px">{pill('All',11,True)}{pill('Saved',9)}{pill('Downloaded',4)}{pill('Shared by you',0)}</div></div>
{tone('Limelight','Rush, Alex Lifeson','Moving Pictures','Saved. Downloaded on Nov 20.','Download the fixed file','Corrected on Nov 22. Your file is out of date.')}
{tone('Sultans of Swing','Dire Straits, Mark Knopfler','Dire Straits','Saved on Nov 18','Download for Helix')}
{tone('Layla','Derek and the Dominos','Layla','Saved on Nov 12','Download for Helix')}
{tone('Time','Pink Floyd, David Gilmour','The Dark Side of the Moon','Saved. Downloaded on Nov 2.','Download again')}
{tone('Comfortably Numb','Pink Floyd, David Gilmour','The Wall','Downloaded on Oct 28','Download again')}
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-top: 24px; border-top: 1px solid {LINE}"><span style="{SM}">Downloading a tone again does not use up a download.</span>{btn('Show 6 more','secondary')}</div>
<div class="r-lg" style="margin-top: 48px; background: {WASH}; padding: 28px 32px; display: flex; flex-wrap: wrap; gap: 16px 32px; justify-content: space-between; align-items: center; box-sizing: border-box"><div style="display: flex; flex-direction: column; gap: 4px; max-width: 560px"><h2 style="{T3}">Dialed in a tone of your own?</h2><p style="{SM}">Share the chain and the settings. Other players can load it and rate it.</p></div>{btn('Share a tone','secondary')}</div>
</div></section>{footer()}'''
    return shell(body)

def acct_rig():
    P=['Helix','Quad Cortex','Boss Katana','TONEX','Fractal','Kemper','Real pedals and amp']
    plats=''.join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}" style="height: 48px; padding: 0 20px; border-radius: 999px; border: {"2px solid "+INK if i==0 else "1px solid "+LSTR}; background: {PAPER}; font-family: inherit; {LABEL}; color: {INK}; cursor: pointer">{n}</button>' for i,n in enumerate(P))
    def g(k,n,d): return f'<div class="r-lg" style="background: {WASH}; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 10px; box-sizing: border-box">{gtr(k,120)}<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center"><span style="font-size: 15px; line-height: 22px; font-weight: 600; color: {INK}">{n}</span><span style="{CAP}">{d}</span></div>{lk("Remove")}</div>'
    add=f'<button type="button" class="r-lg" style="min-height: 220px; border: 1px dashed {LSTR}; background: {PAPER}; font-family: inherit; {LABEL}; color: {INK}; cursor: pointer">Add a guitar</button>'
    def p(k,n,d): return f'<div style="display: flex; align-items: center; gap: 16px; padding: 12px 0; border-top: 1px solid {LINE}"><div class="r-md" style="width: 64px; height: 64px; background: {WASH}; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ped(k,52)}</div><div style="flex: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{n}</span><span style="{CAP}">{d}</span></div>{lk("Remove")}</div>'
    def sec(t,d,inner): return f'<section style="display: flex; flex-direction: column; gap: 20px"><div style="display: flex; flex-direction: column; gap: 4px"><h2 style="{T2}">{t}</h2><p style="{SM}">{d}</p></div>{inner}</section>'
    body=f'''{acct_header()}{acct_tabs('My rig')}
<div style="{WRAP}; padding: 40px 24px 96px; display: flex; flex-direction: column; gap: 56px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">My rig</h1><p style="{BODY}; color: {INK2}">Tell us what you own. Every recipe then shows settings for your gear and flags anything you are missing.</p></div>
{sec('What you play through','Every tone opens on this platform first.',f'<div role="group" aria-label="Platform" style="display: flex; flex-wrap: wrap; gap: 8px">{plats}</div>')}
{sec('Guitars','Recipes tell you when the original used a different pickup type.',f'<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(200px, 100%), 1fr)); gap: 16px">{g("strat","Strat style","Single coils")}{g("lp","Les Paul style","Humbuckers")}{add}</div>')}
{sec('Pedals and amps','Only needed if you use real pedals, or put pedals in front of your modeler.',f'<div style="max-width: 720px">{p("drive","Tube Screamer","Drive")}{p("comp","Dyna Comp","Compressor")}{p("delay","Carbon Copy","Delay")}<form style="display: flex; gap: 8px; flex-wrap: wrap; padding-top: 16px; border-top: 1px solid {LINE}"><label for="gq" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0)">Add a pedal or amp</label><input id="gq" type="text" placeholder="Type a pedal or amp, like Blues Driver" class="r-md" style="flex: 1 1 260px; height: 48px; padding: 0 16px; border: 1px solid {LSTR}; font-family: inherit; font-size: 16px; color: {INK}; box-sizing: border-box">{btn("Add","secondary")}</form></div>')}
<p style="{CAP}">Changes save on their own.</p>
</div>{footer()}'''
    return shell(body)

def acct_requests():
    def field(i,l,ph,opt=False):
        o=f' <span style="font-weight: 400; color: {INK3}">(optional)</span>' if opt else ''
        return f'<div style="display: flex; flex-direction: column; gap: 6px"><label for="{i}" style="font-size: 15px; line-height: 20px; font-weight: 500; color: {INK}">{l}{o}</label><input id="{i}" type="text" placeholder="{ph}" class="r-md" style="height: 48px; padding: 0 16px; border: 1px solid {LSTR}; font-family: inherit; font-size: 16px; color: {INK}; box-sizing: border-box; width: 100%"></div>'
    def req(t,who,st,c,d,act=''): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px 24px; padding: 18px 0; border-top: 1px solid {LINE}; flex-wrap: wrap"><div style="display: flex; flex-direction: column; gap: 2px; flex: 1 1 240px"><span style="font-size: 17px; line-height: 24px; font-weight: 600; color: {INK}">{t}</span><span style="{SM}">{who}</span><span style="{CAP}">{d}</span></div><span style="display: inline-flex; align-items: center; gap: 16px"><span style="display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; color: {INK}"><span aria-hidden="true" style="width: 10px; height: 10px; border-radius: 999px; background: {c}"></span>{st}</span>{btn(act,"secondary") if act else ""}</span></div>'
    def q(n,t,who): return f'<div style="display: flex; align-items: center; gap: 16px; padding: 14px 0; border-top: 1px solid {LINE}"><button type="button" aria-label="Add your vote to {t}" class="r-md" style="width: 56px; height: 48px; border: 1px solid {LSTR}; background: {PAPER}; font-family: {MONO}; font-size: 15px; color: {INK}; cursor: pointer">+{n}</button><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">{t}</span><span style="{CAP}">{who}</span></div></div>'
    body=f'''{acct_header()}{acct_tabs('Requests')}
<div style="{WRAP}; padding: 40px 24px 96px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">Requests</h1><p style="{BODY}; color: {INK2}">Ask for a tone we do not have. We email you when it is ready.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 40px 64px; align-items: flex-start">
<form class="r-lg" style="flex: 1 1 380px; max-width: 480px; background: {WASH}; padding: 28px; display: flex; flex-direction: column; gap: 18px; box-sizing: border-box">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T3}">Ask for a tone</h2><span style="{DATA}; color: {INK2}">1 of 2 left this month</span></div>
{field('rs','Song','Like Comfortably Numb')}{field('ra','Artist','Like Pink Floyd')}{field('rp','Which part?','Like the second solo, or the clean intro',True)}{field('ru','A link to the recording','YouTube or Spotify',True)}
<div>{btn('Send request','primary')}</div><p style="{CAP}">Pass gets 10 requests a month. {lk('See Pass','Pricing.dc.html')}</p></form>
<div style="flex: 999 1 420px; min-width: 0; display: flex; flex-direction: column"><h2 style="{T2}; padding-bottom: 16px">Your requests</h2>
{req('Slow Dancing in a Burning Room','John Mayer','Ready',AMBER,'Asked on Nov 9. Ready on Nov 21.','Open the tone')}
{req('Hysteria, the solo','Muse','In progress',INK,'Asked on Nov 17')}
{req('Cliffs of Dover','Eric Johnson','Waiting',LSTR,'Asked on Nov 24. 3 other players want this too.')}
{req('Song 2','Blur','Not building this one',LINE,'We could not find enough sources for the rig.')}
</div></div>
<div style="display: flex; flex-direction: column"><div style="display: flex; flex-direction: column; gap: 4px; padding-bottom: 16px"><h2 style="{T2}">What other players are asking for</h2><p style="{SM}">Adding your vote does not use up a request.</p></div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 0 48px">{q(14,'[Song]','[Artist]')}{q(11,'[Song]','[Artist]')}{q(9,'[Song]','[Artist]')}{q(6,'[Song]','[Artist]')}</div></div>
</div>{footer()}'''
    return shell(body)

def acct_account():
    def row(k,v,a=''): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 14px 0; border-top: 1px solid {LINE}; flex-wrap: wrap"><span style="{SM}">{k}</span><span style="display: inline-flex; align-items: center; gap: 16px"><span style="font-size: 16px; line-height: 22px; font-weight: 500; color: {INK}">{v}</span>{lk(a) if a else ""}</span></div>'
    def tog(t,d,on=True): return f'<div style="display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 14px 0; border-top: 1px solid {LINE}"><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 500; color: {INK}">{t}</span><span style="{CAP}">{d}</span></div><button type="button" role="switch" aria-checked="{"true" if on else "false"}" aria-label="{t}" style="width: 52px; height: 30px; border-radius: 999px; border: 0; background: {INK if on else LSTR}; position: relative; cursor: pointer; flex-shrink: 0"><span style="position: absolute; top: 3px; left: {25 if on else 3}px; width: 24px; height: 24px; border-radius: 999px; background: #ffffff"></span></button></div>'
    body=f'''{acct_header()}{acct_tabs('Account')}
<div style="{WRAP}; padding: 40px 24px 96px; display: flex; flex-direction: column; gap: 32px"><h1 style="{T1}">Account</h1>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 24px; align-items: start">
{card(f'<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px"><h2 style="{T3}">Your plan</h2><span style="font-size: 15px; font-weight: 600; color: {INK}">Free</span></div><div>{row("Preset downloads","2 of 5 left")}{row("Settings PDFs","8 of 10 left")}{row("Tone requests","1 of 2 left")}{row("Resets on","Dec 1")}</div><div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center">{btn("See Pass and Pro","accent","Pricing.dc.html")}<span style="{SM}">Pass is $49 a year. No download limits.</span></div>')}
{card(f'<h2 style="{T3}">Profile</h2><div>{row("Name","Sam Rivera","Change")}{row("Email","sam@example.com")}{row("Sign in","Google")}</div>')}
{card(f'<h2 style="{T3}">Set Packs</h2><p style="{SM}">You do not own a Set Pack yet.</p><div style="display: flex; align-items: center; gap: 16px; padding-top: 16px; border-top: 1px solid {LINE}; flex-wrap: wrap">{thumb(ped("preamp",40)+ped("delay",48),"ripple","front","1 / 1","r-md","teal","width: 84px; flex-shrink: 0;")}<div style="flex: 1 1 200px; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; line-height: 22px; font-weight: 600; color: {INK}">Worship Set Pack</span><span style="{CAP}">One Helix preset, 8 snapshots, 30 songs mapped. $19 one time.</span></div>{btn("See the pack","secondary")}</div>')}
{card(f'<h2 style="{T3}">Emails</h2><div>{tog("My request is ready","When a tone you asked for is built")}{tog("A tone I downloaded was corrected","So your file is never out of date")}{tog("New tones from artists I saved","At most one email a week")}{tog("The Sunday Setlist newsletter","Once a week",False)}</div>')}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; padding-top: 16px; border-top: 1px solid {LINE}">{btn("Sign out","secondary")}{lk("Delete my account")}<span style="{CAP}">On a paid plan, this page also shows your next payment date, your card and your invoices.</span></div>
</div>{footer()}'''
    return shell(body)

# ---------- STUDIES ----------
def studies():
    def col(letter,nm,desc,style,bg):
        big=pedal('drive',uid(),style=style,h=350,vals=[4,5,7])
        sm=pedal('mod',uid(),style=style,h=170)+pedal('reverb',uid(),style=style,h=170)+pedal('comp',uid(),style=style,h=170)
        return f'''<div style="display: flex; flex-direction: column; gap: 20px">
<div class="r-lg" style="background: {bg}; height: 620px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; overflow: hidden">{big}<div style="display: flex; gap: 0">{sm}</div></div>
<div style="display: flex; flex-direction: column; gap: 6px; padding: 0 4px"><h2 style="{T3}">{letter}. {nm}</h2><p style="{SM}">{desc}</p></div></div>'''
    return f'''<div style="width: 1440px; height: 980px; box-sizing: border-box; padding: 64px; background: {PAPER}; font-family: {SANS}; color: {INK}; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">Pedal drawing studies</h1><p style="{BODY}; color: {INK2}">The same four pedals, drawn three ways.</p></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px">
{col('A','Showroom','One soft light from above, a soft shadow, a thin dark outline, crisp hardware. The Diagram Wiring guitar recipe, applied to pedals.','studio',WASH)}
{col('B','Ink plate','Black line and hatching with one flat colour. Reads like a service manual.','ink','#fbfaf7')}
{col('C','Screenprint','Flat shapes, hard shadow, no outline. Loud and simple at small sizes.','flat',WASH)}
</div></div>'''

def gearset():
    items=[('vol',{},'Volume pedal'),('comp',{},'Compressor'),('drive',{},'Overdrive'),('drive2',{},'Boost'),('fuzz',{},'Fuzz'),('mod',{},'Chorus'),('delay',{},'Delay'),('reverb',{},'Reverb'),('eq',{},'EQ'),('delay2',{},'Delay, second colourway'),('amp',{},'Combo amp'),('head',{},'Amp head'),('preamp',{},'Preamp'),('cab',{},'Cab'),('mic',{},'Mic')]
    tiles=''.join(f'<div style="display: flex; flex-direction: column; gap: 12px"><div class="r-lg" style="background: {WASH}; height: 260px; display: flex; align-items: center; justify-content: center; overflow: hidden">{ped(k,{'amp':148,'head':148,'preamp':148,'cab':168}.get(k,220),**kw)}</div><p style="margin: 0; padding: 0 4px; font-size: 15px; line-height: 20px; font-weight: 600; color: {INK}">{n}</p></div>' for k,kw,n in items)
    gt=''.join(f'<div class="r-lg" style="background: {WASH}; aspect-ratio: 4 / 3; display: flex; align-items: center; justify-content: center; overflow: hidden">{gtr(k,104)}</div>' for k in GTR)
    dials=''.join(dialcell(l,v,fr,72) for l,v,fr in [('Gain','1.5',.15),('Tone','5.0',.5),('Level','7.0',.7),('Master','10',1.0)])
    return f'''<div style="width: 1440px; height: 1800px; box-sizing: border-box; padding: 64px; background: {PAPER}; font-family: {SANS}; color: {INK}; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 8px"><h1 style="{T1}">The gear set, direction A</h1><p style="{BODY}; color: {INK2}">Original pedals, no maker&#39;s logos. Knobs, sliders and the delay readout take real recipe values.</p></div>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 32px 20px">{tiles}</div>
<div style="display: flex; flex-direction: column; gap: 20px; border-top: 1px solid {LINE}; padding-top: 32px"><div style="display: flex; flex-direction: column; gap: 6px"><h2 style="{T3}">Guitars, shared with Diagram Wiring</h2><p style="{SM}">The same 13 drawings, used whole and upright as that system asks.</p></div><div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 16px">{gt}</div></div>
<div style="display: flex; align-items: center; gap: 40px; border-top: 1px solid {LINE}; padding-top: 32px"><div style="display: flex; flex-direction: column; gap: 6px; max-width: 360px"><h2 style="{T3}">The dial</h2><p style="{SM}">The recipe card&#39;s signature. Amber arc shows the setting, the value sits under it in mono.</p></div><div style="display: flex; gap: 28px">{dials}</div></div>
</div>'''

def art(path,title,body,w,h):
    doc=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{HELMET}
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{}};
}}
}}
</script>
</body>
</html>
'''
    open(f'{ROOT}/{path}','w').write(doc)
    import re
    open(f'{PRE}/{path}.html','w').write(f'<!doctype html><html><head><meta charset="utf-8">{HELMET}</head><body>'+re.sub(r'/_blob/[0-9a-f]+','mock.svg',body)+'</body></html>')
    print(path,len(doc))

H=json.load(open('heights.json')) if os.path.exists('heights.json') else {}
art('Main.dc.html','Fader and Knob home page',home(),1440,H.get('Main.dc.html',4000))
art('Recipe.dc.html','Sultans of Swing tone recipe',recipe(),1440,H.get('Recipe.dc.html',4000))
art('RecipePedalboard.dc.html','Sultans of Swing on a pedalboard',recipe('pedal'),1440,H.get('RecipePedalboard.dc.html',4000))
art('PedalStudies.dc.html','Pedal drawing studies',studies(),1440,980)
art('GearSet.dc.html','The gear set',gearset(),1440,1800)
art('Learn.dc.html','Fader and Knob learning center',learn(),1440,H.get('Learn.dc.html',4000))
art('Article.dc.html','Guide: which delays run out of time',article(),1440,H.get('Article.dc.html',4000))
art('Browse.dc.html','Browse tones',browse(),1440,H.get('Browse.dc.html',4000))
art('News.dc.html','Modeler news',news(),1440,H.get('News.dc.html',4000))
art('Pricing.dc.html','Pricing',pricing(),1440,H.get('Pricing.dc.html',4000))
art('Artist.dc.html','Artist: Eric Clapton',artist(),1440,H.get('Artist.dc.html',4000))
art('Experiment.dc.html','The experiment',experiment(),1440,H.get('Experiment.dc.html',5000))
art('RecipeLower.dc.html','Recipe: lower half (Limelight)',recipe_lower(),1440,H.get('RecipeLower.dc.html',4000))
art('AccountMap.dc.html','Account area: reflow',acct_map(),1440,H.get('AccountMap.dc.html',3000))
art('AccountHome.dc.html','Account home',acct_home(),1440,H.get('AccountHome.dc.html',3000))
art('AccountFirst.dc.html','Account: first visit',acct_first(),1440,H.get('AccountFirst.dc.html',3000))
art('AccountTones.dc.html','Account: My tones',acct_tones(),1440,H.get('AccountTones.dc.html',3000))
art('AccountRig.dc.html','Account: My rig',acct_rig(),1440,H.get('AccountRig.dc.html',3000))
art('AccountRequests.dc.html','Account: Requests',acct_requests(),1440,H.get('AccountRequests.dc.html',3000))
art('AccountAccount.dc.html','Account: Account',acct_account(),1440,H.get('AccountAccount.dc.html',3000))
art('ThumbSystem.dc.html','Thumbnail system',thumbsys(),1440,1090)

for k,v in social().items(): art(k+'.dc.html',k.replace('-',' '),v,1080,1350)
