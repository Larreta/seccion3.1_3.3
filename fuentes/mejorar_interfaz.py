from pathlib import Path
P=Path(__file__).resolve().parent.parent
path=P/'app.js';s=path.read_text();s=s.replace("host.innerHTML='<details class=\"chapter-theory\">", "host.innerHTML=(d.formula?'<figure class=\"formula-card\"><img src=\"'+d.formula.path+'\" alt=\"'+escapeChapter(d.formula.alt)+'\"><figcaption>'+escapeChapter(d.formula.alt)+'</figcaption></figure>':'')+'<details class=\"chapter-theory\">")
s=s.replace('Si utiliza triangular_det o cofactor_kolman, conserva también esas funciones auxiliares en la misma carpeta; vienen incluidas en el paquete.','Cada script incluye sus funciones auxiliares al final del archivo. Guarda el nombre original, abre su carpeta en MATLAB y pulsa Run. Los cálculos de MATLAB usan doble precisión; el PDF muestra el desarrollo exacto.')
s=s.replace("'guia':", "'guia':")
s=s.replace('Conserva pdf-individuales.js junto al index.html.','Conserva pdf-individuales.js junto al index.html.')
path.write_text(s)
with (P/'capitulo2.css').open('a') as f:f.write('''
.formula-card{background:#fff;padding:18px;border:1px solid var(--border,#d7e1dc);border-radius:12px;margin:16px 0;overflow:auto}.formula-card img{display:block;max-width:100%;height:auto;max-height:82px}.formula-card figcaption{font-size:12px;color:#40594d;margin-top:8px}.teacher-step p{line-height:1.9}.teacher-step h3{max-width:65ch}.plain-matrix td{min-width:35px}pre{tab-size:2}.chapter-lab-frame{border-radius:12px}
''')

path=P/'laboratorio.js';s=path.read_text()
s=s.replace("pivot&&(i===pivot[0]||j===pivot[1])", "pivot&&i===pivot[0]&&j===pivot[1]")
s=s.replace("function matrix(A,pivot)","function matrix(A,pivot)")
s=s.replace("function push(title,text='',A=null,meta={}){timeline.push({title,text,A:A?copy(A):null,...meta});}","""function push(title,text='',A=null,meta={}){timeline.push({title,text,A:A?copy(A):null,...meta});}
function explainCurrent(s){
 const box=$('why-step');let text='';
 if(model.type==='lesson')text=data.teorico?'La demostración trabaja con una matriz arbitraria. Identifica la hipótesis utilizada en este paso; un ejemplo numérico no sustituye la justificación general.':'Relaciona esta operación con su efecto sobre el determinante: intercambio, escala o suma de múltiplos.';
 else if(/factor \\d/.test(s.title))text='La permutación indica qué columna elegimos en cada fila. Sólo la celda activa está resaltada. El producto recoge un factor por fila y nunca repite columna.';
 else if(/entrada/.test(s.title))text='Se actualiza la celda resaltada. Las celdas anteriores de esta misma fila ya contienen los valores calculados; las siguientes conservan su valor anterior hasta su turno.';
 else if(/menor|Suprimir/i.test(s.title))text='Borrar una fila y una columna deja una matriz más pequeña. Su determinante aún debe multiplicarse por el signo del cofactor y por la entrada de la expansión.';
 else if(/firmado/.test(s.title))text='El signo se obtiene contando inversiones. Se multiplica primero el producto por ese signo y después se incorpora a la suma acumulada.';
 else if(/Cramer|columna/.test(s.title)&&model.type.includes('ramer'))text='Para una coordenada se reemplaza únicamente su columna por b. El denominador común sigue siendo det(A) y debe ser distinto de cero.';
 else text='Lee qué datos se usan, realiza la operación y compara el resultado con la matriz. Puedes retroceder para consultar el estado anterior.';
 box.textContent=text;
}
function initPractice(){
 const kind=model.type,q=$('practice-question');
 if(kind==='lesson')q.textContent=data.teorico?'¿Un ejemplo numérico basta para demostrar la afirmación general? Escribe sí o no.':'¿Sumar a una fila un múltiplo de otra fila cambia el determinante? Escribe sí o no.';
 else if(kind==='permutation')q.textContent='¿Cuántas inversiones tiene la permutación con los datos actuales?';
 else if(kind==='cofactor')q.textContent='Calcula el primer cofactor solicitado con los datos actuales.';
 else if(kind==='parameter')q.textContent='Calcula el determinante para el valor actual del parámetro.';
 else if(kind.includes('ramer'))q.textContent='Calcula det(A), el denominador de Cramer, con los datos actuales.';
 else q.textContent='Calcula el determinante de A con los datos actuales.';
 $('practice-check').onclick=()=>{try{
  let answer=$('practice-input').value.trim(),expected,ok;
  if(kind==='lesson'){expected='no';ok=/^no[.!]?$/.test(answer.toLowerCase());}
  else{
   if(kind==='permutation')expected=permutation.reduce((n,v,i)=>n+permutation.slice(i+1).filter(w=>v>w).length,0);
   else {let A=activeCase.encoded?activeCase.encoded.map(r=>r.map(p=>evaluatePolynomial(p,parameter))):workingA;
    if(kind==='cofactor'){let [i,j]=activeCase.positions?.[0]||[0,0];expected=determinant(minor(A,i,j)).mul((i+j)%2?-1:1);}
    else {expected=determinant(A);if(activeCase.field===2)expected=new R(((expected.n%2n)+2n)%2n);}
   }ok=R.parse(answer).eq(expected);
  }
  $('practice-result').textContent=ok?'Correcto. Explica con tus palabras qué regla utilizaste.':'Revisa tu respuesta. Puedes recorrer el laboratorio paso a paso y volver a intentarlo.';
 }catch(e){$('practice-result').textContent='Escribe una respuesta válida: un entero o una fracción; en la pregunta conceptual, sí o no.';}};
}
""")
old="for(let j=0;j<n;j++)push(`F${i+1}, entrada ${j+1}`,`${old[j]} − (${f}) × (${U[k][j]}) = ${next[j]}.`,U,{pivot:[i,j]});"
new="for(let j=0;j<n;j++){let partial=copy(U);for(let t=0;t<=j;t++)partial[i][t]=next[t];push(`F${i+1}, entrada ${j+1}`,`Multiplicador = (${old[k]})/(${U[k][k]}) = ${f}. Columna ${j+1}: ${old[j]} − (${f}) × (${U[k][j]}) = ${next[j]}.`,partial,{pivot:[i,j]});}"
assert old in s;s=s.replace(old,new)
s=s.replace("`${old} × (${A[i][j]}) = ${prod}.`,A,{pivot:[i,j]}","`Fila ${i+1}, columna ${j+1}: a[${i+1},${j+1}]=${A[i][j]}. Producto acumulado: ${old} × (${A[i][j]}) = ${prod}.`,A,{pivot:[i,j],permutation:p.map(x=>x+1)}")
s=s.replace("${inv} inversiones; signo ${inv%2?-1:1}. Término ${term}; acumulado ${total}.","${inv} inversiones; signo (−1)^${inv} = ${inv%2?-1:1}. Producto sin signo ${prod}. Término firmado (${prod}) × (${inv%2?-1:1}) = ${term}; suma acumulada ${total}.")
s=s.replace("if(model.type!=='lesson')draw();height();}","explainCurrent(s);$('lab-progress').max=timeline.length;$('lab-progress').value=idx+1;if(model.type!=='lesson')draw();height();}")
s=s.replace("${scalar(v)}</td>","${scalar(v)}</td>")
s=s.replace("$('lab-title').textContent=data.titulo;", "initPractice();$('lab-title').textContent=data.titulo;")
path.write_text(s)
path=P/'laboratorio.html';s=path.read_text().replace('<article id="calculation"','<progress id="lab-progress" aria-label="Avance de operaciones"></progress><p id="why-step" class="why-step"></p><article id="calculation"')
s=s.replace('<div id="source-circuit"></div>', '''<details id="practice" class="practice"><summary>Comprueba lo que aprendiste</summary><label id="practice-question" for="practice-input"></label><input id="practice-input" autocomplete="off" placeholder="Tu respuesta"><button id="practice-check">Comprobar</button><p id="practice-result" role="status"></p></details><div id="source-circuit"></div>''')
path.write_text(s)
with (P/'laboratorio.css').open('a') as f:f.write('''
#lab-progress{width:100%;height:7px;accent-color:var(--accent)}.why-step{font-size:12px;border:1px solid var(--border);padding:12px;border-radius:8px;color:var(--muted)}.matrix td.pivot{color:var(--ink);background:var(--tint);outline:2px solid var(--accent);animation:cell-focus .65s ease-out}.practice{border:1px solid var(--border);border-radius:9px;padding:15px;margin-top:20px}.practice summary{cursor:pointer;font-weight:700}.practice input{width:130px;margin-right:8px}@keyframes cell-focus{from{box-shadow:0 0 0 6px var(--tint);transform:scale(1.10)}to{box-shadow:0 0 0 0 transparent;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.matrix td.pivot{animation:none}}
''')
print('Interfaz: fórmulas, celdas animadas, actualizaciones por entrada y práctica con comprobación.')
