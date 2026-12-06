from pathlib import Path
import json,re,html,io
import matplotlib
matplotlib.use('Agg')
from matplotlib import pyplot as plt
P=Path(__file__).resolve().parent.parent
D=json.loads((P/'fuentes/contenido.json').read_text())
F={
 'permutation':(r'\mathrm{sgn}(\sigma)=(-1)^{N(\sigma)}','El signo se obtiene de la paridad del número de inversiones.'),
 'determinant':(r'\det(A)=\sum_{\sigma\in S_n}\mathrm{sgn}(\sigma)\prod_{i=1}^{n}a_{i,\sigma(i)}','Definición del determinante por permutaciones.'),
 'cofactor':(r'C_{ij}=(-1)^{i+j}\det(M_{ij})','Fórmula del cofactor de una entrada.'),
 'adjugate':(r'\mathrm{adj}(A)=C^{T},\qquad A^{-1}=\frac{\mathrm{adj}(A)}{\det(A)}\quad(\det(A)\ne0)','La inversa se obtiene de la adjunta sólo si el determinante no es cero.'),
 'parameter':(r'\det(A(\lambda))=0\quad\Longleftrightarrow\quad A(\lambda)\ \mathrm{singular}','Los ceros del polinomio determinante identifican la singularidad.'),
 'cramer':(r'x_j=\frac{\det(A_j)}{\det(A)}\quad(\det(A)\ne0)','Regla de Cramer para cada coordenada de la solución.'),
 'lesson':(r'\det(AB)=\det(A)\det(B),\qquad\det(A^T)=\det(A)','Propiedades del producto y la transpuesta.')}
F['parameterCramer']=F['cramer']
(P/'formulas').mkdir(exist_ok=True)
for key,(formula,alt) in F.items():
 fig=plt.figure(figsize=(8,1.0));fig.text(.02,.45,'$'+formula+'$',fontsize=19,color='#153e31',va='center');
 for ext in ['svg','png']:fig.savefig(P/'formulas'/f'{key}.{ext}',bbox_inches='tight',pad_inches=.12,dpi=180,transparent=ext=='svg')
 plt.close(fig)
for e in D['exercises']:
 key=e['lab']['type'];e['formula']={'path':f'formulas/{key}.svg','alt':F[key][1],'tex':F[key][0]}
 # Explain the actual commands in each exercise instead of only a MATLAB glossary.
 if e.get('codigo_matlab'):
  explanations={
  '3.1-ML1':'As={...,...} guarda los dos incisos en una celda. numel(As) cuenta esas matrices. As{k} extrae el inciso k. [U,d,registro]=triangular_det(A) devuelve la triangular, el determinante corregido y el historial. disp muestra cada salida; fprintf compara el resultado seguido con det(A).',
  '3.1-ML2':'El bucle k recorre las matrices de ambos incisos. En triangular_det, U=A conserva una copia. max(abs(U(k:n,k))) busca el pivote de mayor magnitud de la columna; los intercambios se registran. f=U(i,k)/U(k,k) es el multiplicador y U(i,:)=U(i,:)−f*U(k,:) transforma TODA la fila. prod(diag(U)) multiplica las entradas diagonales; el factor signo corrige los intercambios.',
  '3.1-ML3':'El arreglo As contiene las matrices de los dos incisos. El bucle recupera cada A y ejecuta det(A); disp o fprintf imprime el valor. Para la matriz singular, una respuesta numérica cercana a cero debe contrastarse con la dependencia exacta que se muestra en el desarrollo. El laboratorio reproduce la eliminación con fracciones, sin redondear.',
  '3.1-ML4':'eye(size(A)) genera la identidad del mismo orden que A. 5*eye(size(A))−A forma 5I−A. El operador ^2 es potencia matricial: (3I−A)*(3I−A); .^2 elevaría entradas por separado y resolvería otro problema. La expresión inv(A)*A corresponde al tercer inciso y debe aproximar la identidad. Los resultados esperados son 0, 9 y 1.',
  '3.1-ML5':'tval=1:7 crea la lista de candidatos positivos. La cota se justifica por los discos de Gershgorin: para esta matriz todo valor propio real queda entre 1 y 7. El bucle forma t*eye(2)−A para cada candidato. abs(dval(k))<1e−10 detecta los ceros numéricos. soluciones(end+1)=t añade cada raíz encontrada. assert exige exactamente [3 4]. La gráfica marca ambos ceros; la factorización del PDF prueba que no hay otros.',
  '3.2-ML1':'zeros(size(A)) reserva una matriz C de cofactores. Los bucles i y j recorren todas las posiciones. cofactor_kolman(A,i,j) copia A, elimina su fila i con B(i,:)=[] y su columna j con B(:,j)=[], calcula el determinante y multiplica por (−1)^(i+j). C(i,j) guarda el valor sin transponer: se está formando C, no adj(A).',
  '3.2-ML2':'El código calcula C igual que en el ejercicio anterior y muestra sólo C(2,:), es decir, todos los elementos de la segunda fila. El resultado esperado, en orden de columnas, es [−5 1 13]. El signo de C21 es negativo, el de C22 positivo y el de C23 negativo; el determinante del último menor también es negativo, de modo que su cofactor es positivo.',
  '3.2-ML3':'d=0 inicia la suma del desarrollo. El bucle j recorre la primera fila. En cada vuelta se suma A(1,j)*cofactor_kolman(A,1,j): la entrada y el cofactor son factores distintos. Al terminar, d es la suma de las tres contribuciones. disp(det(A)) permite comparar con el cálculo incorporado de MATLAB. El valor exacto es 0, obtenido como −8+0+8.'}
  step=dict(titulo='Leer el código de este ejercicio',texto=explanations[e['clave']],matrix=None,html='',inciso=None)
  if not any(s['titulo']==step['titulo'] for s in e['pasos']):e['pasos'].insert(3,step)
  e['codigo_matlab']=e['codigo_matlab'].replace('abrala carpeta','abra la carpeta')
  (P/'matlab'/e['archivo_matlab']).write_text(e['codigo_matlab'])
(P/'fuentes/contenido.json').write_text(json.dumps(D,ensure_ascii=False,indent=2))
(P/'datos.js').write_text('window.KOLMAN_THEORY='+json.dumps(D['theory'],ensure_ascii=False)+';\nwindow.ALGEBRA_DATA='+json.dumps(D['exercises'],ensure_ascii=False)+';')

# Export the entire enhanced content, not a stale LaTeX companion.
import sympy as S
def tx(s):
 for a,b in [('\\',r'\textbackslash{}'),('&',r'\&'),('%',r'\%'),('$',r'\$'),('#',r'\#'),('_',r'\_')]:s=s.replace(a,b)
 return s.replace('{',r'\{').replace('}',r'\}')
parts=[r'\documentclass[11pt,a4paper]{article}',r'\usepackage{fontspec,amsmath,amssymb,geometry,longtable,fancyvrb}',r'\setmainfont{DejaVu Sans}',r'\setmonofont{DejaVu Sans Mono}',r'\geometry{margin=22mm}',r'\usepackage{hyperref}',r'\begin{document}',r'\title{Kolman: soluciones didácticas 3.1--3.3}',r'\maketitle',r'\tableofcontents']
for e in D['exercises']:
 parts += [r'\clearpage',r'\section{'+tx(e['clave']+' · '+e['titulo'])+'}',tx(e['enunciado']),r'\['+e['formula']['tex']+r'\]']
 for s in e['pasos']:
  parts += [r'\subsection*{'+tx(s['titulo'])+'}',tx(s['texto'])]
  if s.get('matrix'):parts += [r'\['+S.latex(S.Matrix(s['matrix']))+r'\]']
 parts += [r'\paragraph{Respuesta}'+tx(e['resultado'])]
 if e.get('codigo_matlab'):parts += [r'\begin{Verbatim}[fontsize=\scriptsize]',e['codigo_matlab'],r'\end{Verbatim}']
parts += [r'\end{document}'];(P/'Soluciones.tex').write_text('\n\n'.join(parts))
print('Fórmulas vectoriales y fuente LaTeX actualizadas.')
