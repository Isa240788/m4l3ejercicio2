# 📄 Proyecto “Ordenar Números”

## Descripción

Este proyecto permite al usuario ingresar **tres números** mediante una interfaz amigable con **SweetAlert2**.  

El programa luego determina y muestra:

- El número menor
- El número mayor  

Además, incluye:

- Validación estricta de datos para evitar letras, vacíos o valores inválidos
- Algoritmo de ordenamiento burbuja
- Interfaz visual clara y moderna
- Botón “Volver a comenzar” para reiniciar el programa sin recargar la página

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- SweetAlert2 (para alertas interactivas)

---

## Funcionamiento

1. El usuario abre la página.
2. Se muestra un mensaje inicial explicando el propósito del programa.
3. El usuario ingresa tres números, uno por uno.
   - Si ingresa un valor no numérico, vacío o inválido, el sistema muestra un mensaje de error y solicita nuevamente el dato.
4. El programa ordena los números usando el **algoritmo burbuja**.
5. Se muestra el menor y el mayor número en pantalla.
6. Si los tres números son iguales, se muestra un mensaje especial.
7. El usuario puede presionar el botón **“Volver a comenzar”** para reiniciar el programa y volver a ingresar números.

---

## Estructura de archivos

```` text
/ordenar-numeros
│
├─ index.html # Página principal
├─ style.css # Estilos del proyecto
├─ app.js # Lógica de JavaScript
└─ README.md # Documentación del proyecto
````

---

## Cómo ejecutar el proyecto

1. Descargar todos los archivos del proyecto.
2. Abrir `index.html` en un navegador web moderno (Chrome, Edge, Firefox).
3. Seguir las instrucciones que aparecen en pantalla.
4. Para reiniciar y probar nuevamente, presionar el botón **“Volver a comenzar”**.

---

## Buenas prácticas implementadas

- `"use strict";` para asegurar código limpio y seguro.
- Validación estricta de entradas con `isNaN` y `isFinite`.
- Documentación completa de funciones y archivos.
- Uso de SweetAlert2 para una experiencia visual amigable.
- Código modular y legible.

---

Proyecto con fines educativos 💙
