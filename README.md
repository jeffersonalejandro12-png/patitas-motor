# patitas-motor

Proyecto de práctica para la veterinaria Patitas (Envigado), construyendo estructuras de datos desde cero en Node.js.

## Avance actual

- **MiniReto 1:** `src/Nodo.js`, `pruebas/nodos.js` y notas en `bitacora.md`.
- **MiniReto 2:** `src/ListaEnlazada.js` (`agregarAlInicio` y `agregarAlFinal` en $O(1)$, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamanio`), `pruebas/lista.js` y bitácora.
- **MiniReto 5:** `src/Cola.js` (cola FIFO con `frente` y `final` en $O(1)$), `pruebas/cola.js` con casos borde y prueba de 100.000 turnos vs. `push`/`shift`, más comparativa en `bitacora.md`.

Para ejecutar:

node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
