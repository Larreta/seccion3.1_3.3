'use strict';
const $=id=>document.getElementById(id),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
class R{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('El denominador no puede ser cero.');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
 static parse(v){if(v instanceof R)return v;let t=String(v).trim().replaceAll('−','-');if(!t)throw Error('Completa todas las entradas.');if(t.includes('/')){let p=t.split('/');if(p.length!==2||!p.every(x=>/^[+-]?\d+$/.test(x.trim())))throw Error('Usa enteros, decimales o fracciones como 1/3.');return new R(p[0].trim(),p[1].trim());}if(!/^[+-]?\d+(\.\d+)?$/.test(t))throw Error('Usa números válidos, por ejemplo 0.25 o 1/4.');let neg=t[0]==='-';t=t.replace(/^[+-]/,'');let p=t.split('.');let den=10n**BigInt(p[1]?.length||0);return new R(BigInt(p.join(''))*(neg?-1n:1n),den);}
 add(v){v=R.parse(v);return new R(this.n*v.d+v.n*this.d,this.d*v.d);}sub(v){return this.add(R.parse(v).neg());}mul(v){v=R.parse(v);return new R(this.n*v.n,this.d*v.d);}div(v){v=R.parse(v);return new R(this.n*v.d,this.d*v.n);}neg(){return new R(-this.n,this.d);}eq(v){v=R.parse(v);return this.n===v.n&&this.d===v.d;}gt(v){v=R.parse(v);return this.n*v.d>v.n*this.d;}abs(){return new R(this.n<0n?-this.n:this.n,this.d);}num(){return Number(this.n)/Number(this.d);}toString(){return this.d===1n?String(this.n):this.n+'/'+this.d;}
}
const zero=()=>new R(0),one=()=>new R(1),rm=A=>A.map(r=>r.map(R.parse)),rv=v=>v.map(R.parse),eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>new R(+(i===j)))),copy=A=>A.map(r=>r.slice());
const product=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((sum,a,k)=>sum.add(a.mul(B[k][j])),zero()))),column=v=>v.map(x=>[x]),flat=A=>A.map(r=>r[0]),sum=v=>v.reduce((a,b)=>a.add(b),zero());
function scalar(x){try{x=R.parse(x);}catch(e){return esc(x).replace(/\*\*(\d+)/g,'<sup>$1</sup>').replaceAll('*','·');}return x.d===1n?esc(x):'<span class="frac"><span>'+x.n+'</span><span>'+x.d+'</span></span>';}
function matrix(A,pivot){return '<div class="matrix-container"><table class="matrix">'+A.map((r,i)=>'<tr>'+r.map((v,j)=>`<td${pivot&&i===pivot[0]&&j===pivot[1]?' class="pivot"':''}>${scalar(v)}</td>`).join('')+'</tr>').join('')+'</table></div>';}
const data=window.ALGEBRA_DATA.find(d=>d.clave===location.hash.slice(1))||window.ALGEBRA_DATA[0],model=data.lab;
let caseIndex=0,idx=0,timeline=[],clock=null,camera={yaw:0,pitch:0,zoom:1},drag=null,svg=[],activeCase,workingA=[],workingB=[],permutation=[],parameter=zero(),method='elimination',plotMode='components';
const canvas=$('plot'),ctx=canvas.getContext('2d');
function stop(){if(clock!==null)clearInterval(clock);clock=null;$('play').textContent='▶ Reproducir';}
function push(title,text='',A=null,meta={}){timeline.push({title,text,A:A?copy(A):null,...meta});}
function explainCurrent(s){
 const box=$('why-step');let text='';
 if(model.type==='lesson')text=data.teorico?'La demostración trabaja con una matriz arbitraria. Identifica la hipótesis utilizada en este paso; un ejemplo numérico no sustituye la justificación general.':'Relaciona esta operación con su efecto sobre el determinante: intercambio, escala o suma de múltiplos.';
 else if(/factor \d/.test(s.title))text='La permutación indica qué columna elegimos en cada fila. Sólo la celda activa está resaltada. El producto recoge un factor por fila y nunca repite columna.';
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

const determinant=A=>{if(A.length===0)return one();if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>s.add(x.mul(j%2?-1:1).mul(determinant(minor(A,0,j)))),zero());};
const minor=(A,i,j)=>A.filter((_,k)=>k!==i).map(row=>row.filter((_,k)=>k!==j));
const allPerms=v=>v.length===0?[[]]:v.flatMap((x,i)=>allPerms(v.filter((_,j)=>i!==j)).map(rest=>[x,...rest]));
function detTimeline(A,how='elimination',field=0,label='A'){
 const n=A.length;push('Leer '+label,field===2?'Aritmética binaria: al terminar se reduce módulo 2.':'Aritmética racional exacta.',A);let answer;
 if(how==='permutation'){
  let total=zero();for(const p of allPerms(Array.from({length:n},(_,i)=>i))){let inv=p.reduce((s,x,i)=>s+p.slice(i+1).filter(y=>x>y).length,0),prod=one();p.forEach((j,i)=>{let old=prod;prod=prod.mul(A[i][j]);push(`Permutación ${p.map(x=>x+1).join('')}: factor ${i+1}`,`Fila ${i+1}, columna ${j+1}: a[${i+1},${j+1}]=${A[i][j]}. Producto acumulado: ${old} × (${A[i][j]}) = ${prod}.`,A,{pivot:[i,j],permutation:p.map(x=>x+1)});});let term=prod.mul(inv%2?-1:1);total=total.add(term);push('Sumar el término firmado',`${inv} inversiones; signo (−1)^${inv} = ${inv%2?-1:1}. Producto sin signo ${prod}. Término firmado (${prod}) × (${inv%2?-1:1}) = ${term}; suma acumulada ${total}.`,null,{plot:[total],plotLabel:field===2?'Suma en enteros antes de reducir módulo 2':'Suma parcial de los términos'});}answer=total;
 }else if(how==='cofactor'){
  function expand(B,path){if(!B.length)return one();if(B.length===1){push(path+' · orden 1','Determinante = '+B[0][0]+'.',B);return B[0][0];}let total=zero();for(let j=0;j<B.length;j++){const m=minor(B,0,j),sgn=j%2?-1:1;push(path+` · menor (1,${j+1})`,`Entrada ${B[0][j]}; signo ${sgn}. Suprimir fila 1 y columna ${j+1}.`,m);let d=B[0][j].eq(0)?zero():expand(m,path+'/'+(j+1));let term=B[0][j].mul(sgn).mul(d);total=total.add(term);push('Reunir contribuciones',`(${B[0][j]}) × (${sgn}) × (${d}) = ${term}; suma parcial ${total}.`,null);}push(path+' · determinante','Suma de contribuciones = '+total+'.',null);return total;}
  answer=expand(A,label);
 }else{
  const U=copy(A);let sign=one();for(let k=0;k<n;k++){let p=U.findIndex((row,i)=>i>=k&&!row[k].eq(0));if(p<0){push('Sin pivote en la columna '+(k+1),'Se continúa sin dividir entre cero. El producto diagonal final será cero.',U);continue;}if(p!==k){[U[p],U[k]]=[U[k],U[p]];sign=sign.neg();push(`Intercambiar F${p+1} y F${k+1}`,'Cambia el signo. Factor de signo acumulado: '+sign+'.',U);}for(let i=k+1;i<n;i++){if(U[i][k].eq(0))continue;let f=U[i][k].div(U[k][k]),old=U[i].slice(),next=old.map((v,j)=>v.sub(f.mul(U[k][j])));for(let j=0;j<n;j++){let partial=copy(U);for(let t=0;t<=j;t++)partial[i][t]=next[t];push(`F${i+1}, entrada ${j+1}`,`Multiplicador = (${old[k]})/(${U[k][k]}) = ${f}. Columna ${j+1}: ${old[j]} − (${f}) × (${U[k][j]}) = ${next[j]}.`,partial,{pivot:[i,j]});}U[i]=next;push(`F${i+1} ← F${i+1} − (${f})F${k+1}`,'Sumar un múltiplo de otra fila conserva el determinante.',U);}}
  answer=sign;for(let i=0;i<n;i++){let old=answer;answer=answer.mul(U[i][i]);push('Multiplicar diagonal '+(i+1),`${old} × (${U[i][i]}) = ${answer}. El signo de los intercambios ya está incluido.`,U);} }
 if(field===2){answer=new R(((answer.n%2n)+2n)%2n);push('Reducir a B','El entero calculado se reduce módulo 2. En B, −1=1.',null);}
 push('Determinante calculado',`det(${label}) = ${answer}.`,[[answer]],{result:answer.toString(),plot:[answer],plotLabel:'Determinante exacto',check:'Comprobación por definición: '+(answer.eq(field===2?new R(((determinant(A).n%2n)+2n)%2n):determinant(A))?'coincide.':'revisar.')});return answer;
}
function cofactorTimeline(A,positions=null){
 const n=A.length,C=Array.from({length:n},()=>Array.from({length:n},zero));positions=positions||Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>[i,j])).flat();
 for(const [i,j]of positions){const B=minor(A,i,j);push(`Suprimir fila ${i+1} y columna ${j+1}`,'Menor que corresponde a la entrada seleccionada.',B);const d=detTimeline(B,'cofactor',0,`M${i+1}${j+1}`),sgn=(i+j)%2?-1:1;C[i][j]=d.mul(sgn);push(`Cofactor C${i+1}${j+1}`,`(−1)^(${i+1}+${j+1}) × (${d}) = ${C[i][j]}.`,[[C[i][j]]]);}
 if(positions.length===n*n)push('Matriz completa de cofactores','Para obtener la adjunta hay que transponer esta matriz.',C,{cofactors:C,plot:flat(C),plotLabel:'Primera columna de cofactores'});
 else push('Cofactores solicitados',positions.map(([i,j])=>`C${i+1}${j+1}=${C[i][j]}`).join('; ')+'.',null,{selectedCofactors:positions.map(([i,j])=>[i,j,C[i][j].toString()]),plot:positions.map(([i,j])=>C[i][j]),plotLabel:'Cofactores en el orden indicado'});
 return C;
}
function cramerTimeline(A,b){const d=detTimeline(A,'elimination',0,'A');if(d.eq(0)){push('Cramer no permite dividir','det(A)=0. No se concluye si hay cero o infinitas soluciones sin estudiar compatibilidad.',null,{check:'No hay solución única por Cramer.'});return;}const x=[];for(let j=0;j<A.length;j++){let Aj=A.map((row,i)=>row.map((v,k)=>k===j?b[i][0]:v));push('Reemplazar columna '+(j+1),'La nueva columna contiene los términos independientes.',Aj);let num=detTimeline(Aj,'elimination',0,'A'+(j+1));x.push(num.div(d));push('Cociente de Cramer',`${num} / (${d}) = ${x[j]}.`,column(x));}const X=column(x),res=product(A,X).map((row,i)=>row[0].sub(b[i][0]));push('Solución del sistema',x.map((v,i)=>['x','y','z'][i]+'='+v).join('; ')+'.',X,{solution:X,plot:x,plotLabel:'Solución en el orden x, y, z',check:res.every(v=>v.eq(0))?'Comprobación exacta: A·x−b=0.':'Revisar residuo.'});}
const evaluatePolynomial=(coefs,x)=>coefs.reduce((v,c)=>v.mul(x).add(R.parse(c)),zero());
function build(){stop();timeline=[];idx=0;const type=model.type,c=activeCase;
 if(type==='lesson'){for(const s of c.steps)push(s.title,s.text,s.A);}
 if(type==='permutation'){
  push('Leer la permutación',permutation.join(' ')+'; una inversión cumple i<j y pᵢ>pⱼ.');let count=0;for(let i=0;i<permutation.length;i++)for(let j=i+1;j<permutation.length;j++){let yes=permutation[i]>permutation[j];count+=+yes;push(`Comparar posiciones ${i+1} y ${j+1}`,`${permutation[i]} ${yes?'>':'<'} ${permutation[j]}: ${yes?'sí':'no'} es inversión. Conteo acumulado = ${count}.`,null,{plot:permutation.map(R.parse),plotLabel:'Permutación (valor frente a posición)'});}push('Paridad y signo',`${count} inversiones: ${count%2?'impar':'par'}; signo ${(count%2)?-1:1}.`,null,{inversions:count,sign:count%2?-1:1,plot:[R.parse(count)],check:'Se compararon todas las parejas i<j.'});
 }
 if(type==='determinant')detTimeline(workingA,method,c.field||0);
 if(type==='cofactor')cofactorTimeline(workingA,c.positions);
 if(type==='adjugate'){
  const C=cofactorTimeline(workingA),adj=C[0].map((_,j)=>C.map(row=>row[j])),d=determinant(workingA);push('Transponer C','adj(A)=Cᵀ. Se intercambian filas y columnas.',adj,{adjugate:adj});push('Determinante de A','Desarrollo por fila 1 = '+d+'.',[[d]]);
  if(c.inverse){if(d.eq(0))push('No existe inversa','No se puede dividir la adjunta por cero.',null,{check:'A es singular.'});else{let inv=adj.map(row=>row.map(v=>v.div(d)));push('Dividir cada entrada','A⁻¹=adj(A)/det(A).',inv,{inverse:inv,plot:flat(inv),plotLabel:'Primera columna de A⁻¹'});const left=product(workingA,inv),right=product(inv,workingA),ok=left.every((r,i)=>r.every((v,j)=>v.eq(+(i===j))))&&right.every((r,i)=>r.every((v,j)=>v.eq(+(i===j))));push('Comprobar ambos productos','A·A⁻¹ e A⁻¹·A deben ser la identidad.',left,{check:ok?'Comprobación exacta en ambos órdenes: identidad.':'Revisar.'});}}
  else{let left=product(workingA,adj),right=product(adj,workingA);push('A·adj(A)','Producto fila por columna.',left);push('adj(A)·A','También debe ser det(A)I.',right,{check:left.every((r,i)=>r.every((v,j)=>v.eq(i===j?d:0)))&&right.every((r,i)=>r.every((v,j)=>v.eq(i===j?d:0)))?'Ambos productos coinciden con det(A)I.':'Revisar.'});}
 }
 if(type==='cramer')cramerTimeline(workingA,workingB);
 if(type==='parameter'||type==='parameterCramer'){
  let A=c.encoded.map(row=>row.map(p=>evaluatePolynomial(p,parameter)));push('Sustituir '+c.symbol,c.symbol+'='+parameter+'. Se evalúa cada entrada mediante sus coeficientes; no se ejecuta texto como código.',A);
  if(type==='parameterCramer'){let B=c.encodedB.map(row=>row.map(p=>evaluatePolynomial(p,parameter)));push('Evaluar b','Vector de términos independientes.',B);cramerTimeline(A,B);}
  else{let d=detTimeline(A,'elimination');push('Interpretar este valor',d.eq(0)?'Para este parámetro la matriz es singular.':'Para este parámetro la matriz es no singular.',null,{parameterDet:d.toString(),check:'Este cálculo comprueba un valor. La solución algebraica general está en el desarrollo del ejercicio.'});}
 }
 if(!timeline.length)throw Error('No se pudo construir el recorrido.');$('operation').innerHTML=timeline.map((s,i)=>`<option value="${i}">${i+1}. ${esc(s.title)}</option>`).join('');render();
}
function controls(){
 activeCase=model.cases[caseIndex];const c=activeCase;workingA=c.A&&model.type!=='lesson'&&!c.encoded?rm(c.A):[];workingB=c.b&&!c.encodedB?rm(c.b):[];permutation=(c.p||[]).slice();parameter=R.parse(c.sample||0);method=c.method||'elimination';
 $('case-controls').innerHTML=model.cases.length>1?'<label>Inciso o caso<select id="case">'+model.cases.map((v,i)=>`<option value="${i}">${esc(v.label)}</option>`).join('')+'</select></label>':'';if($('case')){$('case').value=caseIndex;$('case').onchange=()=>{caseIndex=Number($('case').value);reset(true);};}
 let ui='';if(workingA.length)ui+='<details class="data-card"><summary>Editar matriz: enteros, decimales o fracciones</summary><div class="editable-matrix" style="--columns:'+workingA[0].length+'">'+workingA.flatMap((row,i)=>row.map((v,j)=>`<input data-cell="${i},${j}" value="${v}" aria-label="Fila ${i+1}, columna ${j+1}" inputmode="decimal">`)).join('')+'</div></details>';
 if(workingB.length)ui+='<label>Términos independientes</label><div class="vector-inputs">'+workingB.map((row,i)=>`<input data-b="${i}" value="${row[0]}" aria-label="Término ${i+1}">`).join('')+'</div>';
 if(model.type==='determinant')ui+='<label>Método<select id="method"><option value="elimination">Triangularizar conservando det</option><option value="cofactor">Desarrollar por cofactores</option><option value="permutation">Definición por permutaciones</option></select></label>';
 if(model.type==='permutation')ui+='<label>Permutación<input id="permutation" value="'+permutation.join(' ')+'" aria-label="Permutación"></label><div class="buttons"><label>Posición 1<input id="swap-a" type="number" min="1" max="'+permutation.length+'" value="1"></label><label>Posición 2<input id="swap-b" type="number" min="1" max="'+permutation.length+'" value="2"></label><button id="swap">Intercambiar posiciones</button></div>';
 if(c.encoded)ui+='<label>Valor de '+esc(c.symbol)+' (admite fracciones)<input id="parameter" value="'+parameter+'" inputmode="decimal"></label><p class="small">La demostración y las raíces exactas están en la solución; aquí puedes comprobar un valor.</p>';
 if(model.type!=='lesson')ui+='<button id="apply">Aplicar datos</button>';
 const size=c.A?.length||0;plotMode=size>=2&&size<=3&&model.type!=='lesson'&&c.field!==2?'columns':'components';if(plotMode==='columns')ui+='<label>Gráfico<select id="plot-mode"><option value="columns">Columnas de A: área o volumen</option><option value="components">Valores del paso</option></select></label>';$('data-controls').innerHTML=ui;if($('plot-mode'))$('plot-mode').onchange=()=>{plotMode=$('plot-mode').value;draw();};if($('method')){$('method').value=c.field===2?'permutation':method;if(c.field===2){$('method').disabled=true;method='permutation';}}
 if($('apply'))$('apply').onclick=apply;if($('swap'))$('swap').onclick=()=>{try{let p=readPermutation(),i=Number($('swap-a').value)-1,j=Number($('swap-b').value)-1;if(!Number.isInteger(i)||!Number.isInteger(j)||i<0||j<0||i>=p.length||j>=p.length)throw Error('Selecciona posiciones válidas de la permutación.');[p[i],p[j]]=[p[j],p[i]];$('permutation').value=p.join(' ');apply();}catch(e){feedback(e.message,true);}};
 $('source-circuit').innerHTML='';document.querySelector('.view').hidden=model.type==='lesson';
}
function readPermutation(){const raw=$('permutation').value.trim(),tokens=/[ ,;]/.test(raw)?raw.split(/[ ,;]+/):raw.split(''),p=tokens.map(Number),n=activeCase.p.length;if(p.length!==n||new Set(p).size!==n||p.some(x=>!Number.isInteger(x)||x<1||x>n))throw Error('Usa cada número del 1 al '+n+' exactamente una vez.');return p;}
function apply(){
 const saved={timeline,idx,workingA,workingB,permutation,parameter,method};try{let A=copy(workingA),B=copy(workingB);for(const el of document.querySelectorAll('[data-cell]')){const[i,j]=el.dataset.cell.split(',').map(Number),v=R.parse(el.value);if(!Number.isFinite(v.num())||Math.abs(v.num())>1e6)throw Error('Usa entradas entre −1000000 y 1000000.');if(activeCase.field===2&&!v.eq(0)&&!v.eq(1))throw Error('En una matriz binaria sólo se admiten 0 y 1.');A[i][j]=v;}for(const el of document.querySelectorAll('[data-b]'))B[Number(el.dataset.b)][0]=R.parse(el.value);const par=$('parameter')?R.parse($('parameter').value):parameter;if(!Number.isFinite(par.num())||Math.abs(par.num())>1e6)throw Error('Usa un parámetro entre −1000000 y 1000000.');const perm=$('permutation')?readPermutation():permutation;workingA=A;workingB=B;parameter=par;permutation=perm;method=$('method')?$('method').value:method;build();feedback('Datos aplicados. Se recalcularon las operaciones desde el primer paso.');}catch(e){stop();({timeline,idx,workingA,workingB,permutation,parameter,method}=saved);if(timeline.length)render();feedback(e.message,true);}}
function feedback(t,error=false){$('feedback').textContent=t;$('feedback').className=error?'error':'';height();}
function reset(changed=false){stop();camera={yaw:0,pitch:0,zoom:1};controls();try{build();feedback(changed?'Inciso cargado con sus datos originales.':'Datos originales restaurados y recorrido reiniciado.');}catch(e){feedback(e.message,true);}}
function render(){idx=Math.max(0,Math.min(timeline.length-1,idx));const s=timeline[idx];$('counter').textContent=`${idx+1} / ${timeline.length}`;$('operation').value=String(idx);$('prev').disabled=idx===0;$('next').disabled=idx===timeline.length-1;$('calculation').innerHTML='<h4>'+esc(s.title)+'</h4><p>'+esc(s.text)+'</p>';$('matrix-view').innerHTML=s.A?matrix(s.A,s.pivot):'';$('check-result').innerHTML=s.check?'<p class="result">'+esc(s.check)+'</p>':'';explainCurrent(s);$('lab-progress').max=timeline.length;$('lab-progress').value=idx+1;if(model.type!=='lesson')draw();height();}
function height(){parent.postMessage({type:'kolman-height',height:Math.ceil($('lab').getBoundingClientRect().height)+12},'*');}
function drawComponents(){
 const s=timeline[idx];if(!s)return;const r=canvas.getBoundingClientRect(),w=r.width||450,h=r.height||290,pr=devicePixelRatio||1;canvas.width=w*pr;canvas.height=h*pr;ctx.setTransform(pr,0,0,pr,0,0);ctx.fillStyle='#f8faf9';ctx.fillRect(0,0,w,h);svg=[];
 let values=s.plot?.map(x=>x.num())||[];if(!values.length){const prev=timeline.slice(0,idx+1).findLast(t=>t.plot);values=prev?.plot.map(x=>x.num())||[];}
 if(!values.length){ctx.fillStyle='#405d4c';ctx.font='13px Segoe UI';ctx.fillText('El gráfico aparecerá al completar los valores.',18,55);svg.push('<text x="18" y="55" fill="#405d4c">Valores todavía no calculados</text>');$('plot-label').textContent='Los valores del gráfico aparecen cuando se han calculado.';return;}
 const original=s.original?.map(x=>x.num());let all=[...values,...(original||[]),0],vmax=Math.max(1,...all.map(Math.abs));let count=Math.max(values.length,original?.length||0);const margin=35,scale=(h-2*margin)/(2*vmax),xscale=(w-2*margin)/Math.max(1,count-1);
 function project(i,y){let x=(i-(count-1)/2)*xscale,z=0;let a=x*Math.cos(camera.yaw)+z*Math.sin(camera.yaw),b=-x*Math.sin(camera.yaw);return [w/2+a*camera.zoom,h/2-(y*scale*Math.cos(camera.pitch)-b*Math.sin(camera.pitch))*camera.zoom];}
 function line(a,b,col,width=1){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();svg.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${col}" stroke-width="${width}"/>`);}
 function text(a,t,col='#405d4c'){ctx.fillStyle=col;ctx.font='10px Segoe UI';ctx.fillText(t,a[0]+3,a[1]-4);svg.push(`<text x="${a[0]+3}" y="${a[1]-4}" font-size="10" fill="${col}">${esc(t)}</text>`);}
 for(let j=-2;j<=2;j++){let y=j*vmax/2;line(project(0,y),project(Math.max(1,count-1),y),'#dce7df');text(project(0,y),String(Number(y.toFixed(3))));}
 line(project(0,0),project(Math.max(1,count-1),0),'#738d7d');
 function series(v,col){v.forEach((y,i)=>{let p=project(i,y);if(i)line(project(i-1,v[i-1]),p,col,2);line(project(i,0),p,col,1);ctx.beginPath();ctx.arc(...p,3,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();svg.push(`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${col}"/>`);text(p,Number(y.toFixed(4)).toString(),col);text(project(i,0),String(i+1),'#52695b');});}
 if(original)series(original,'#416da0');series(values,'#24764f');$('plot-label').textContent=s.plotLabel||'Valores numéricos del paso; índice de componente en el eje horizontal.';
}
function draw(){
 if(plotMode!=='columns'){drawComponents();return;}
 const A=activeCase.encoded?activeCase.encoded.map(row=>row.map(p=>evaluatePolynomial(p,parameter))):workingA;
 if(!A.length||A.length>3){drawComponents();return;}const r=canvas.getBoundingClientRect(),w=r.width||450,h=r.height||290,pr=devicePixelRatio||1;canvas.width=w*pr;canvas.height=h*pr;ctx.setTransform(pr,0,0,pr,0,0);ctx.fillStyle='#f8faf9';ctx.fillRect(0,0,w,h);svg=[];
 const n=A.length,vs=A[0].map((_,j)=>[A[0][j].num(),A[1][j].num(),n===3?A[2][j].num():0]);let vertices=[];for(let mask=0;mask<(1<<n);mask++)vertices.push([0,1,2].map(k=>vs.reduce((sum,v,j)=>sum+((mask>>j)&1)*v[k],0)));const extent=Math.max(1,...vertices.flat().map(Math.abs)),scale=Math.min(w*.36,h*.35)/extent;
 const project=v=>{let[x,y,z]=v;let xx=x*Math.cos(camera.yaw)+z*Math.sin(camera.yaw),zz=-x*Math.sin(camera.yaw)+z*Math.cos(camera.yaw);return[w/2+xx*scale*camera.zoom,h/2-(y*Math.cos(camera.pitch)-zz*Math.sin(camera.pitch))*scale*camera.zoom];};
 const line=(u,v,color,width=1)=>{const a=project(u),b=project(v);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();svg.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${color}" stroke-width="${width}"/>`);};
 const text=(v,t,color='#405d4c')=>{const a=project(v);ctx.font='11px Segoe UI';ctx.fillStyle=color;ctx.fillText(t,a[0]+4,a[1]-5);svg.push(`<text x="${a[0]+4}" y="${a[1]-5}" font-size="11" fill="${color}">${esc(t)}</text>`);};
 for(let j=0;j<n;j++){let neg=[0,0,0],pos=[0,0,0];neg[j]=-extent;pos[j]=extent;line(neg,pos,'#b8c9bf');text(pos,['x','y','z'][j]);for(let k=-2;k<=2;k++){const v=[0,0,0];v[j]=k*extent/2;text(v,String(Number(v[j].toFixed(2))),'#708a7a');}}
 for(let mask=0;mask<vertices.length;mask++)for(let j=0;j<n;j++)if(!((mask>>j)&1))line(vertices[mask],vertices[mask|(1<<j)],'#91b19e',1);
 const colors=['#27734b','#426eb0','#a35175'];vs.forEach((v,j)=>{line([0,0,0],v,colors[j],3);text(v,'v'+(j+1)+'=('+v.slice(0,n).join(',')+')',colors[j]);const pt=project(v);ctx.beginPath();ctx.arc(...pt,3,0,Math.PI*2);ctx.fillStyle=colors[j];ctx.fill();});
 const det=determinant(A);$('plot-label').textContent='Columnas de la matriz A con los datos actuales. '+(n===2?'Área orientada':'Volumen orientado')+' = det(A) = '+det+'. Arrastra para rotar; los valores del paso se leen en la tabla.';
}
$('prev').onclick=()=>{stop();idx--;render();};$('next').onclick=()=>{stop();idx++;render();};$('operation').onchange=()=>{stop();idx=Number($('operation').value);render();};$('first').onclick=()=>{stop();idx=0;render();feedback('Recorrido reiniciado. Se conservan los datos actuales.');};$('final').onclick=()=>{stop();idx=timeline.length-1;render();};$('restore').onclick=()=>reset();$('play').onclick=()=>{if(clock!==null){stop();return;}if(idx===timeline.length-1)idx=0;$('play').textContent='Ⅱ Pausar';render();clock=setInterval(()=>{if(idx<timeline.length-1){idx++;render();}if(idx===timeline.length-1)stop();},1200);};
$('front').onclick=()=>{camera.yaw=0;camera.pitch=0;draw();};$('orbit').onclick=()=>{camera.yaw=.35;camera.pitch=.5;draw();};$('zoom-in').onclick=()=>{camera.zoom=Math.min(4,camera.zoom*1.2);draw();};$('zoom-out').onclick=()=>{camera.zoom=Math.max(.35,camera.zoom/1.2);draw();};$('camera').onclick=()=>{camera={yaw:0,pitch:0,zoom:1};draw();};
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};canvas.onpointermove=e=>{if(!drag)return;camera.yaw+=(e.clientX-drag[0])*.006;camera.pitch=Math.max(-1.4,Math.min(1.4,camera.pitch+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];draw();};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
$('export').onclick=()=>{draw();let r=canvas.getBoundingClientRect(),source=`<svg xmlns="http://www.w3.org/2000/svg" width="${r.width}" height="${r.height}"><rect width="100%" height="100%" fill="#f8faf9"/>${svg.join('')}</svg>`,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([source],{type:'image/svg+xml'}));a.download=data.clave+'-grafico.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);};
window.addEventListener('message',event=>{if(event.source!==parent)return;if(event.data?.type==='kolman-reset'){caseIndex=0;reset();}if(event.data?.type==='kolman-pause')stop();if(event.data?.type==='kolman-step'&&event.data.theme)document.body.dataset.theme=event.data.theme;height();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});window.addEventListener('pagehide',stop);new ResizeObserver(()=>{draw();height();}).observe($('lab'));
initPractice();$('lab-title').textContent=data.titulo;$('lab-intro').textContent='Avanza una operación por vez. Edita los datos, aplica y comprueba. Restaurar recupera los valores originales del inciso.';reset(true);
