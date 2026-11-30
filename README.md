# Calendario de Adviento para Hanny

Proyecto web estático hecho con HTML, CSS y JavaScript.

## Archivos
- `index.html`: estructura de la página.
- `styles.css`: diseño y adaptación a móviles.
- `script.js`: las 24 sorpresas y el progreso guardado en el navegador.

## Verlo en tu computadora
Abre `index.html` con tu navegador. No requiere instalación.

## Publicarlo gratis con GitHub Pages
1. Inicia sesión en GitHub y crea un repositorio nuevo, por ejemplo `calendario-para-hanny`.
2. Sube los cuatro archivos de esta carpeta (`index.html`, `styles.css`, `script.js` y `README.md`) a la raíz del repositorio.
3. En el repositorio, entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama **main** y la carpeta **/(root)**; pulsa **Save**.
6. Espera a que GitHub Pages publique la página. El enlace aparecerá en esa misma sección y tendrá una forma parecida a `https://TU-USUARIO.github.io/calendario-para-hanny/`.

## Personalizar los mensajes
Abre `script.js` y edita los textos dentro de `const surprises`. Conserva los 24 elementos si quieres mantener los 24 días.

## Nota
El progreso de los días abiertos se guarda en el almacenamiento local del navegador de cada dispositivo. Si Hanny abre la página en otro dispositivo o borra los datos del navegador, el progreso comenzará de nuevo. Las fuentes de Google Fonts necesitan conexión a internet; si no hay conexión, se usarán fuentes alternativas.


## Apertura diaria
Los días se desbloquean automáticamente según la fecha local del dispositivo: el día 1 se abre el 1 de diciembre, el día 2 el 2 de diciembre, y así sucesivamente hasta el día 24. Los días anteriores siguen disponibles; los futuros aparecen bloqueados.
