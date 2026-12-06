from pathlib import Path
import math,io
import fitz
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
P=Path(__file__).resolve().parent.parent;target=P/'pdf/Solucion_general.pdf';doc=fitz.open(target)
if doc.metadata.get('subject')=='indice_didactico':
 print('Índice ya incluido.');raise SystemExit
toc=doc.get_toc();entries=[x for x in toc if x[0]==2];n=math.ceil(len(entries)/30);buf=io.BytesIO()
for name,file in [('DV','DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf')]:pdfmetrics.registerFont(TTFont(name,str(P/'fuentes/fonts'/file)))
c=canvas.Canvas(buf,pagesize=(595,842));rects=[]
for page in range(n):
 c.setFillColorRGB(.08,.23,.17);c.setFont('DVB',22);c.drawString(45,790,'Índice de ejercicios')
 c.setFont('DV',9);c.drawString(45,767,'Secciones 3.1–3.3 · Pulsa una entrada para ir a su solución.')
 y=733
 for level,title,oldpage in entries[page*30:(page+1)*30]:
  dest=oldpage+n;c.setFont('DV',9);display=title
  while pdfmetrics.stringWidth(display,'DV',9)>445:display=display[:-2]
  if display!=title:display+='…'
  c.drawString(45,y,display);c.drawRightString(550,y,str(dest));rects.append((page+1,fitz.Rect(43,842-y-12,551,842-y+4),dest-1));y-=21
 c.setFont('DV',8);c.drawString(45,28,'Álgebra paso a paso · Kolman y Hill · Octava edición');c.drawRightString(550,28,str(page+2));c.showPage()
c.save();idx=fitz.open(stream=buf.getvalue(),filetype='pdf');out=fitz.open();out.insert_pdf(doc,from_page=0,to_page=0);out.insert_pdf(idx);out.insert_pdf(doc,from_page=1)
out.set_toc([[1,'Índice',2]]+[[level,title,page+n] for level,title,page in toc])
for pno,rect,dest in rects:out[pno].insert_link({'kind':fitz.LINK_GOTO,'from':rect,'page':dest})
for i in range(1+n,len(out)):
 pg=out[i];pg.add_redact_annot(fitz.Rect(521,800,554,830),fill=(1,1,1));pg.apply_redactions();pg.insert_text((530,815),str(i+1),fontsize=7)
metadata=doc.metadata;metadata['subject']='indice_didactico';out.set_metadata(metadata)
temp=target.with_suffix('.nuevo.pdf');out.save(temp,garbage=4,deflate=True);out.close();doc.close();idx.close();temp.replace(target);print('Índice enlazado:',len(entries),'ejercicios;',len(fitz.open(target)),'páginas totales.')
