function c=cofactor_kolman(A,i,j)
% Menor por supresion de fila/columna; no requiere rutina externa.
[n,m]=size(A); assert(n==m,'A debe ser cuadrada');
assert(i>=1 && i<=n && j>=1 && j<=n,'Indice fuera de rango');
B=A; B(i,:)=[]; B(:,j)=[];
if isempty(B), d=1; else, d=det(B); end
c=(-1)^(i+j)*d;
end
