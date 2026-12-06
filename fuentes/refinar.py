from pathlib import Path
import json,html,re
import sympy as S
from sympy.printing.mathml import mathml
P=Path(__file__).resolve().parent.parent
D=json.loads((P/'fuentes/contenido.json').read_text())
def matrix_html(A):
 return '<figure class="plain-matrix"><div class="plain-brackets"><table>'+''.join('<tr>'+''.join('<td><math xmlns="http://www.w3.org/1998/Math/MathML">'+mathml(S.sympify(v),printer='presentation')+'</math></td>' for v in row)+'</tr>' for row in A)+'</table></div></figure>'
for e in D['exercises']:
 for s in e['pasos']:
  if s.get('matrix'):s['html']=matrix_html(s['matrix'])
  if not e.get('codigo_matlab'):s['texto']=s['texto'].replace('**2','²').replace('**3','³').replace('**4','⁴').replace('**','^').replace('*','·')
 if e['lab']['type']=='lesson':e['lab']['cases'][0]['steps']=[dict(title=s['titulo'],text=s['texto'],A=s['matrix']) for s in e['pasos']]
(P/'fuentes/contenido.json').write_text(json.dumps(D,ensure_ascii=False,indent=2))
(P/'datos.js').write_text('window.KOLMAN_THEORY='+json.dumps(D['theory'],ensure_ascii=False)+';\nwindow.ALGEBRA_DATA='+json.dumps(D['exercises'],ensure_ascii=False)+';')
print('Matrices web: MathML nativo, fracciones y potencias tipográficas.')
