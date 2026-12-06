# Kolman: soluciones didácticas, secciones 3.1 a 3.3

Esta revisión desarrolla 108 ejercicios: 60 didácticos, 40 teóricos y ocho MATLAB.

Extrae toda la carpeta y abre index.html. La página funciona sin conexión y usa HTML, CSS y JavaScript. Conserva los nombres de los archivos y las subcarpetas. Consulta LEEME.html para estudiar, descargar y publicar en GitHub Pages.

## Entregables

- PDF general con índice enlazado y marcadores.
- PDF por sección y descarga individual para cada uno de los 108 ejercicios.
- PDF_individuales.zip contiene los 108 documentos separados.
- Codigos_MATLAB.zip incluye ocho scripts y dos funciones auxiliares. Cada script incorpora también las funciones al final para ejecutarse de forma independiente.
- Los laboratorios calculan con fracciones exactas, muestran las operaciones y permiten modificar datos. La representación geométrica de columnas corresponde a la matriz de entrada actual; la tabla refleja los estados intermedios.

Las explicaciones y las soluciones individuales proceden de la misma colección de datos. Cada ejercicio contiene introducción, desarrollo, justificación y respuesta. Las demostraciones generales se distinguen de los ejemplos numéricos.

## Editar

- index.html, style.css, capitulo2.css: estructura y diseño de la web.
- app.js: navegación, lectura y descargas.
- datos.js: contenido que utiliza la página.
- laboratorio.html, laboratorio.css, laboratorio.js: simulaciones, controles y aritmética racional.
- fuentes/contenido.json: contenido editable para generar los PDF.
- matlab/: scripts descargables.
- Soluciones.tex: fuente LaTeX adicional; usar XeLaTeX y DejaVu Sans. No se compiló aquí.

Para regenerar PDF desde el contenido actual, instala sympy, reportlab, pymupdf, matplotlib y pillow. Ejecuta python fuentes/generar_pdf.py y luego python fuentes/crear_indice.py. Esto genera también el paquete de PDF individuales y los datos de sus descargas web. Al editar contenido.json debes actualizar datos.js con los mismos datos para mantener los formatos sincronizados.

Los archivos mejorar.py y presentacion.py documentan la ampliación del contenido recuperado. No es necesario ejecutarlos para utilizar o editar la web. El JSON entregado es la versión final.

## Comprobación de esta revisión

El motor JavaScript y sus controles de navegación se ejecutaron para los 108 ejercicios y 192 casos originales mediante un adaptador de DOM en Node. Se contrastaron determinantes, cofactores, adjuntas, inversas, permutaciones y soluciones con SymPy. Los métodos de determinante coincidieron entre sí. Esto no equivale a una prueba visual en navegador.

Se revisaron renderizados de páginas representativas y la integridad de los PDF. Los scripts MATLAB no se ejecutaron en MATLAB en este entorno: se revisaron sus algoritmos y los resultados esperados. Usan doble precisión, no aritmética simbólica; no requieren Symbolic Math Toolbox.

La fuente conserva las capturas proporcionadas del libro. El ejercicio 3.1-2 ya figuraba como complemento identificado en el material recuperado. La lectura de 3.3-18 es 2x+y=a. El teórico 3.2-T7 necesita n≥2; se conserva su excepción en orden 1. En matrices binarias se opera en B, donde −1=1.

Esta entrega sólo modifica las secciones 3.1 a 3.3; no incluye las anteriores.
