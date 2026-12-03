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

---

# patitas-motor (v1.0)

Sistema base de gestión clínica, recepción prioritaria, edición reversible y catálogo de servicios para la clínica veterinaria **Patitas** (Envigado), construido en Node.js con estructuras de datos propias.

## Arquitectura del proyecto

- `src/estructuras/Nodo.js`: unidad básica enlazada (`dato`, `siguiente`).
- `src/estructuras/ListaEnlazada.js`: lista con referencias `cabeza` y `cola` y recorridos iterativos/recursivos.
- `src/estructuras/Cola.js`: cola FIFO con `frente` y `final` para turnos y urgencias.
- `src/estructuras/Pila.js`: pila LIFO con `tope` para historial de cambios.
- `src/dominio/RegistroClinico.js`: historiales clínicos por mascota respaldados por `ListaEnlazada`.
- `src/dominio/Recepcion.js`: sala de espera con cola de urgencias y cola general.
- `src/dominio/Editor.js`: operaciones reversibles (`agregar`, `eliminar`, `deshacer`, `rehacer`) con dos pilas.
- `src/dominio/catalogo.js`: jerarquía de categorías y servicios con funciones recursivas.
- `demo.js`: demostración integrada de las 5 secciones del sistema.
- `pruebas/todo.js`: suite de pruebas con casos normales y bordes (`OK` / `FALLA`).
