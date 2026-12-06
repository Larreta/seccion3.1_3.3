from pathlib import Path
import json,re,html,base64,zipfile
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak,KeepTogether,Image,Preformatted
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import fitz
import sympy as S
from matplotlib.mathtext import math_to_image
from matplotlib.font_manager import FontProperties
import hashlib
P=Path(__file__).resolve().parent.parent;D=json.loads((P/'fuentes/contenido.json').read_text());E=D['exercises']
for n,f in [('DV','DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf'),('DVM','DejaVuSansMono.ttf')]:pdfmetrics.registerFont(TTFont(n,str(P/'fuentes/fonts'/f)))
styles={name:ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=colors.HexColor('#18362d'),spaceAfter=after) for name,font,size,leading,after in [('body','DV',10,16,10),('title','DVB',25,32,18),('h','DVB',15,22,14),('step','DVB',10.5,16,8),('small','DV',8,12,7),('code','DVM',7,10,10)]}
styles['step'].keepWithNext=True
styles['h'].keepWithNext=True
def pretty(t):return str(t).replace('**2','²').replace('**3','³').replace('**4','⁴').replace('**','^').replace('*','·')
def p(t,style='body'):return Paragraph(html.escape(pretty(t)).replace('\n','<br/>'),styles[style])
class BracketTable(Table):
 def draw(self):
  super().draw();self.canv.setLineWidth(.8)
  for x,dx in [(0,5),(self._width,-5)]:self.canv.line(x,0,x+dx,0);self.canv.line(x,self._height,x+dx,self._height)
def matrix(A):
 if not A:return []
 n=len(A[0]);cache=P/'fuentes/math-cache';cache.mkdir(exist_ok=True)
 def cell(v):
  key=hashlib.sha256(str(v).encode()).hexdigest()[:20];f=cache/(key+'.png')
  if not f.exists():math_to_image('$'+S.latex(S.sympify(v))+'$',str(f),prop=FontProperties(size=11),dpi=240,color='#173f31')
  im=Image(str(f));im.drawWidth=im.imageWidth*72/240;im.drawHeight=im.imageHeight*72/240
  scale=min(1,(480/n-20)/im.drawWidth);im.drawWidth*=scale;im.drawHeight*=scale;im.hAlign='CENTER';return im
 cells=[[cell(v) for v in row] for row in A];widths=[max(38,max(row[j].drawWidth for row in cells)+24) for j in range(n)]
 t=BracketTable(cells,colWidths=widths,hAlign='LEFT');t.setStyle(TableStyle([('LINEBEFORE',(0,0),(0,-1),.8,colors.HexColor('#2b6951')),('LINEAFTER',(-1,0),(-1,-1),.8,colors.HexColor('#2b6951')),('VALIGN',(0,0),(-1,-1),'MIDDLE'),('ALIGN',(0,0),(-1,-1),'CENTER'),('LEFTPADDING',(0,0),(-1,-1),9),('RIGHTPADDING',(0,0),(-1,-1),9),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6)]));return [t,Spacer(1,12)]
def statement_matrices(d):
 out=[]
 system=d.get('sistemahtml','');previous=0
 for match in re.finditer(r'<table[^>]*>(.*?)</table>',system,re.S):
  labels=re.findall(r'<p>(.*?)</p>',system[previous:match.start()],re.S)
  if labels:out.append(p(html.unescape(re.sub('<[^>]+>','',labels[-1])),'step'))
  table=match.group(1);previous=match.end();rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',table,re.S):
   cells=[]
   for cell in re.findall(r'<td[^>]*>(.*?)</td>',row,re.S):
    spans=re.findall(r'<span>([^<]*)</span>',cell);cells.append('/'.join(spans) if len(spans)==2 else html.unescape(re.sub('<[^>]+>','',cell)))
   rows.append(cells)
  out+=matrix(rows)
 return out

def exercise(d):
 out=[p('SECCIÓN '+d['seccion']+' · '+d['kind'].upper(),'small'),p(d['id']+' · '+d['titulo'],'h'),p('Enunciado','step'),p(d['enunciado'])]+statement_matrices(d)
 if d.get('formula'):
  im=Image(str(P/d['formula']['path'].replace('.svg','.png')));ratio=min(72/180,450/im.imageWidth);im.drawWidth=im.imageWidth*ratio;im.drawHeight=im.imageHeight*ratio;im.hAlign='LEFT';out += [im,p(d['formula']['alt'],'small'),Spacer(1,8)]
 for i,s in enumerate(d['pasos']):out += [KeepTogether([p(str(i+1)+'. '+s['titulo'],'step'),p(s['texto'])]+matrix(s.get('matrix')))]
 out += [p('Respuesta al ejercicio completo','step'),p(d['resultado'])]
 if d.get('codigo_matlab'):
  import textwrap
  code='\n'.join('\n'.join(textwrap.wrap(line,90,replace_whitespace=False,drop_whitespace=False)) or ' ' for line in d['codigo_matlab'].splitlines());out += [p('Código MATLAB · '+d['archivo_matlab'],'step'),p('Descarga el archivo .m desde la web. Cada script incorpora sus funciones auxiliares al final. La división visual de líneas en este PDF no altera el archivo descargable.','small'),Preformatted(code,styles['code']),p('Los resultados matemáticos se contrastaron con aritmética exacta. No se afirma ejecución dentro de MATLAB; los scripts usan doble precisión y no requieren Symbolic Math Toolbox.','small')]
 return out

def header(c,doc):
 c.saveState();c.setFont('DV',7);c.drawString(45,815,'ÁLGEBRA PASO A PASO · KOLMAN Y HILL · OCTAVA EDICIÓN');c.setStrokeColor(colors.HexColor('#c8d9ce'));c.line(45,806,550,806);c.drawString(45,27,'Secciones 3.1–3.3 · Determinantes · Desarrollo propio');c.drawRightString(550,27,str(doc.page));c.restoreState()
def save(name,story):SimpleDocTemplate(str(P/'pdf'/name),pagesize=(595,842),leftMargin=45,rightMargin=45,topMargin=55,bottomMargin=48,title='Álgebra paso a paso · Determinantes 3.1–3.3').build(story,onFirstPage=header,onLaterPages=header)
for d in E:save(d['clave']+'.pdf',exercise(d))
for sec in D['theory']:
 story=[p('Sección '+sec,'title')]
 for title,body in D['theory'][sec]:story += [p(title,'h'),p(body)]
 for d in E:
  if d['seccion']==sec:story += [PageBreak()]+exercise(d)
 save('Seccion_'+sec+'.pdf',story)
save('Portada.pdf',[Spacer(1,60),p('Álgebra paso a paso','title'),p('Determinantes · Secciones 3.1, 3.2 y 3.3','h'),p('Teoría · 108 ejercicios · soluciones didácticas · laboratorios iterativos'),Spacer(1,20),p('Distribución','h'),p('3.1: 25 didácticos, 19 teóricos y cinco MATLAB. 3.2: 17 didácticos, 12 teóricos y tres MATLAB enviados. 3.3: 18 didácticos y nueve teóricos, sin MATLAB.'),p('Lectura y precisión','h'),p('Se conservan fracciones y polinomios exactos. Cada operación registra su efecto sobre el determinante. Las pruebas generales se distinguen de sus ilustraciones numéricas. Los ejercicios binarios trabajan módulo 2; se explica también la diferencia con la aritmética real.'),p('Complemento identificado','h'),p('La captura inicial de 3.1 omite el ejercicio 2. Se recuperó de la misma octava edición y se identifica en su enunciado. En 3.3-18 el término independiente de la segunda ecuación es el parámetro a, no el número 4.'),p('Fuente','h'),p('Enunciados y numeración: imágenes aportadas de Kolman y Hill, Álgebra lineal, octava edición. Las referencias a teoremas se desarrollan en cada solución; no se requiere adivinar su contenido.')])
merged=fitz.open();toc=[]
for name in ['Portada.pdf']+['Seccion_'+sec+'.pdf' for sec in D['theory']]:
 part=fitz.open(P/'pdf'/name);offset=len(merged);merged.insert_pdf(part)
 if name!='Portada.pdf':
  sec=name[8:-4];toc.append([1,'Sección '+sec,offset+1]);texts=[' '.join(pg.get_text().split()) for pg in part]
  for d in E:
   if d['seccion']==sec:
    needle=d['id']+' · '+d['titulo'];found=next((i for i,t in enumerate(texts) if needle in t),None)
    if found is not None:toc.append([2,needle,offset+found+1])
 part.close()
for i,pg in enumerate(merged):
 pg.add_redact_annot(fitz.Rect(522,800,553,829),fill=(1,1,1));pg.apply_redactions();pg.insert_text((530,815),str(i+1),fontsize=7)
merged.set_toc(toc);merged.save(P/'pdf/Solucion_general.pdf');pages=len(merged);merged.close();(P/'pdf/Portada.pdf').unlink()
# On the hosted site individual PDFs are loaded on demand from one local JS file.
encoded={d['clave']:base64.b64encode((P/'pdf'/(d['clave']+'.pdf')).read_bytes()).decode() for d in E}
(P/'pdf-individuales.js').write_text('window.KOLMAN_PDFS='+json.dumps(encoded)+';')
with zipfile.ZipFile(P/'PDF_individuales.zip','w',zipfile.ZIP_DEFLATED) as z:
 for d in E:z.write(P/'pdf'/(d['clave']+'.pdf'),d['clave']+'.pdf')
print('PDFs:',len(list((P/'pdf').glob('*.pdf'))),'General:',pages,'páginas; marcadores:',len(toc))
