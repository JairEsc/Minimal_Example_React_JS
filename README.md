Comentarios para el Jair del futuro: 
Puedes corregirme si lo consideras necesario. 

React Js es una librería de JS, de hecho podríamos consumirla desde un link tipo unpkg, como cuando consumimos leaflet o chartjs, pero esa no es la manera elegante. En su lugar, lo que se hace es ecribir en un lenguaje JSX, que es una mezcla entre HTML y JS, porque React es muy eficiente usando este código. Suena a desventaja que los navegadores no compilen por default este lenguaje, pero en su lugar, una herramienta llamada Vite pre-compila este código JSX y todas las dependencias necesarias. 
Por ejemplo, si incluimos leaflet, aunque se escriba como JSX, en el build se consumen los recursos utilizados (desde unpkg, supongo), se optimizan y se guardan en una carpeta dist/
Esto ya es HTML tradicional, junto con le código generado por React para visualizarlo en bonito.


Para el deploy, en principio solo necesitamos el dist/(assets + index.html)
Esa cosa ya es puro código ilegible.

Otra opción será que se haga el build con github actions.


## Después de fallar en el primer intento, volvemos a intentar. 

Para este acercamiento, queremos entender cómo funciona react js, cuáles son los requerimientos mínimos, el proceso de build y finalmente, cómo hacer deploy a github pages. 

Empezamos con Vite, el cual es una sugerencia para hacer una react app from scratch. 


- npm create vite@latest . --template react

De todas manera me preguntó qué template quería (React)