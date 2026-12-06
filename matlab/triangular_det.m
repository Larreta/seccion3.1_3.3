function [U,d,registro]=triangular_det(A)
% Registra intercambios y sumas de multiplos; no normaliza filas.
[n,m]=size(A); assert(n==m,'A debe ser cuadrada');
U=double(A); signo=1; registro={}; tol=eps*max(1,norm(U,inf))*n;
for k=1:n
 [v,q]=max(abs(U(k:n,k))); p=q+k-1;
 if v<=tol, registro{end+1}=sprintf('Columna %d sin pivote',k); continue; end
 if p~=k
  U([k p],:)=U([p k],:); signo=-signo;
  registro{end+1}=sprintf('F%d <-> F%d: cambia signo',k,p);
 end
 for i=k+1:n
  f=U(i,k)/U(k,k);
  if U(i,k)~=0
   U(i,:)=U(i,:)-f*U(k,:); U(i,k)=0;
   registro{end+1}=sprintf('F%d <- F%d - (%g)F%d: det no cambia',i,i,f,k);
  end
 end
end
d=signo*prod(diag(U));
end
