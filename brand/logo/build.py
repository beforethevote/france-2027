# France 2027 logo system v0.2: « Le point » (Spectral ExtraBold + Hanken Grotesk). Outlines all text: no font needed to display.
import sys, os, io
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import uharfbuzz as hb
# Run from the repository root after `npm install`:  python3 brand/logo/build.py brand/logo
# Needs: pip install fonttools uharfbuzz brotli
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','node_modules')+'/'
def load(path, loc=None):
    f=TTFont(path)
    if loc: f=instantiateVariableFont(f, loc)
    buf=io.BytesIO(); f.flavor=None; f.save(buf); data=buf.getvalue()
    return TTFont(io.BytesIO(data)), data
SP=load(F+'@fontsource/spectral/files/spectral-latin-800-normal.woff2')
HG=load(F+'@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2',{'wght':600})
def r(v): return f'{v:.2f}'.rstrip('0').rstrip('.')
def text(font, s, size, x, y, anchor='start', track=0):
    tt,data=font; upem=tt['head'].unitsPerEm
    face=hb.Face(data); hf=hb.Font(face); buf=hb.Buffer(); buf.add_str(s); buf.guess_segment_properties(); hb.shape(hf,buf,{'kern':True})
    sc=size/upem; adv=sum(p.x_advance for p in buf.glyph_positions)*sc+track*(len(s)-1)
    x0= x-adv if anchor=='end' else x-adv/2 if anchor=='middle' else x
    gs=tt.getGlyphSet(); order=tt.getGlyphOrder(); out=[]; cx=x0
    for info,pos in zip(buf.glyph_infos,buf.glyph_positions):
        pen=SVGPathPen(gs,ntos=r); gs[order[info.codepoint]].draw(TransformPen(pen,(sc,0,0,-sc,cx+pos.x_offset*sc,y-pos.y_offset*sc)))
        d=pen.getCommands()
        if d: out.append(d)
        cx+=pos.x_advance*sc+track
    return ' '.join(out), adv
def dims(font,size):
    """stem-based dot: square side = width of the period glyph; sits on baseline"""
    tt,_=font; upem=tt['head'].unitsPerEm; gs=tt.getGlyphSet(); cmap=tt.getBestCmap()
    bp=BoundsPen(gs); gs[cmap[ord('.')]].draw(bp); x0,y0,x1,y1=bp.bounds
    _,a=text(font,'.',size,0,0); return (x1-x0)*size/upem*1.05, x0*size/upem, a
def svg(w,h,body,title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {r(w)} {r(h)}" width="{r(w)}" height="{r(h)}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
INK,PAPER,RED,RED_D='#121212','#FFFFFF','#C8102E','#FF5A6E'
def wm(s,size,x,y,k=1.0):
    """text + square red point; returns paths, dot rect, total width"""
    p,a=text(SP,s,size,x,y); side,lsb,pa=dims(SP,size); side*=k
    dx=x+a+lsb; return p,(dx,y-side,side),a+lsb+side
def dot(d,col): return f'<rect x="{r(d[0])}" y="{r(d[1])}" width="{r(d[2])}" height="{r(d[2])}" fill="{col}"/>'
def W(name,w,h,body,title): open(f'{OUT}/{name}.svg','w').write(svg(w,h,body,title))
def wordmark(fg,bg,red,name):
    p,d,a=wm('France 2027',100,24,104,1.1); w=a+48
    W(name,w,140,(f'<rect width="{r(w)}" height="140" fill="{bg}"/>' if bg else '')+f'<path fill="{fg}" d="{p}"/>'+dot(d,red),'France 2027.')
def lockup(fg,bg,red,name):
    p,d,a=wm('France 2027',100,40,124,1.1); w=a+80
    tg,ta=text(HG,'COMPRENDRE AVANT DE CHOISIR',21,40,206,track=3.2)
    if ta>a: tg,ta=text(HG,'COMPRENDRE AVANT DE CHOISIR',21*a/ta,40,206,track=3.2*a/ta)
    body=(f'<rect width="{r(w)}" height="240" fill="{bg}"/>' if bg else '')+f'<g fill="{fg}"><path d="{p}"/><rect x="40" y="150" width="{r(a)}" height="2"/><rect x="40" y="157" width="{r(a)}" height="6"/><path d="{tg}"/></g>'+dot(d,red)
    W(name,w,240,body,'France 2027. Comprendre avant de choisir')
def icon(fg,bg,red,name,size=512,fs=150,k=1.3):
    s=size/256; _,_,a=wm('27',fs*s,0,0,k); x=(size-a)/2
    p,d,_=wm('27',fs*s,x,(128+fs*0.39)*s,k)
    W(name,size,size,f'<rect width="{size}" height="{size}" fill="{bg}"/><path fill="{fg}" d="{p}"/>'+dot(d,red),'France 2027.')
def point(col,name,size=64):
    W(name,size,size,f'<rect width="{size}" height="{size}" fill="{col}"/>','Point rouge France 2027')
wordmark(INK,None,RED,'wordmark-ink'); wordmark(PAPER,INK,RED_D,'wordmark-paper-on-ink')
lockup(INK,None,RED,'lockup-ink'); lockup(INK,PAPER,RED,'lockup-ink-on-paper'); lockup(PAPER,INK,RED_D,'lockup-paper-on-ink')
lockup(INK,None,INK,'lockup-one-colour')
icon(PAPER,INK,RED_D,'icon-ink'); icon(INK,PAPER,RED,'icon-paper'); icon(PAPER,INK,RED_D,'favicon',32,fs=172,k=1.5)
point(RED,'point')
print('ok')
