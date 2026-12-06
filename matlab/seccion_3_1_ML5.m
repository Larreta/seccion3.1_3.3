% KOLMAN 3.1-ML5 - DESARROLLO DIDACTICO
% COMO USAR ESTE ARCHIVO
% 1. Guarde el archivo con el nombre indicado y abra la carpeta en MATLAB.
% 2. Pulse Run. La ventana de comandos muestra calculos y comprobaciones.
% 3. Las funciones auxiliares estan al final de este mismo archivo.
% No necesita Symbolic Math Toolbox. Se usa aritmetica de doble precision.
% Para el desarrollo racional exacto consulte el PDF del ejercicio.
clear; clc; close all;
format long g;
A=[5 2;-1 2];
% Gershgorin: los valores propios reales estan entre 1 y 7.
% Fila 1: centro 5, radio 2 -> [3,7]. Fila 2: centro 2, radio 1 -> [1,3].
% Todo entero positivo que anula det(tI-A) debe estar en 1:7.
tval=1:7; dval=zeros(size(tval)); soluciones=[];
for k=1:numel(tval)
 t=tval(k); B=t*eye(2)-A; dval(k)=det(B);
 fprintf('t=%d, det(tI-A)=%.12g\n',t,dval(k));
 if abs(dval(k))<1e-10, soluciones(end+1)=t; end
end
disp('Enteros positivos buscados:'); disp(soluciones);
assert(isequal(soluciones,[3 4]),'El resultado no coincide con 3 y 4.');
figure('Name','Determinante frente al parametro');
plot(tval,dval,'o-','LineWidth',1.8); grid on; hold on;
plot(soluciones,zeros(size(soluciones)),'ro','MarkerFaceColor','r');
xlabel('t'); ylabel('det(tI-A)'); title('Ceros del determinante');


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


function c=cofactor_kolman(A,i,j)
% Menor por supresion de fila/columna; no requiere rutina externa.
[n,m]=size(A); assert(n==m,'A debe ser cuadrada');
assert(i>=1 && i<=n && j>=1 && j<=n,'Indice fuera de rango');
B=A; B(i,:)=[]; B(:,j)=[];
if isempty(B), d=1; else, d=det(B); end
c=(-1)^(i+j)*d;
end
