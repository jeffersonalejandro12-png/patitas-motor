# patitas-motor

Núcleo de historial clínico y recepción para la clínica veterinaria Patitas (Envigado), hecho desde cero en Node.js usando estructuras de datos enlazadas.

## Avance actual

- **MiniReto 1:** `src/Nodo.js` y `pruebas/nodos.js` (atenciones de Lola enlazadas a mano, recorrido con `while` y costo total de `$275.000`).
- **MiniReto 2:** `src/ListaEnlazada.js` (`agregarAlInicio` y `agregarAlFinal` en $O(1)$, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamanio`) y `pruebas/lista.js`.
- **MiniReto 5:** `src/Cola.js` (cola FIFO con `frente` y `final` en $O(1)$) y `pruebas/cola.js` (casos borde y prueba de 100.000 turnos vs. `push`/`shift`).
- **MiniReto 7:** `src/Pila.js` (pila LIFO en $O(1)$), `src/Editor.js` (deshacer/rehacer con dos pilas) y `pruebas/editor.js` (secuencia de 8 pasos).
- **MiniReto 9:** `src/catalogo.js` (`catalogo`, `contarServicios`, `listarCatalogo` y `profundidad` recursivos), `pruebas/catalogo.js` (prueba con subcategoría nueva) y diseño/traza en `bitacora.md`.
- **MiniReto 10:** `buscarServicio`, `rutaDeServicio`, `precioPaquete` y `serviciosEnRango` en `src/catalogo.js`, `pruebas/catalogo-busquedas.js` y análisis del descuento repetido en `bitacora.md`.
- **MiniReto 11:** métodos recursivos en `src/ListaEnlazada.js` (`tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves`), `pruebas/lista-recursiva.js` (Lola, Toby, Mía y prueba de 100.000 nodos) y tabla/análisis de pila en `bitacora.md`.

## Cómo ejecutar las pruebas

node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/catalogo-busquedas.js
node pruebas/lista-recursiva.js