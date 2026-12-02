
# Bitácora - patitas-motor

## MiniReto 1: Nodos y recorrido manual

Antes de programar pensé cómo conectar las tres atenciones de Lola usando `dato` y `siguiente`:

cabeza -> [02/02 Vacunación] -> [15/03 Control de peso] -> [20/05 Limpieza dental] -> null

### ¿Qué pasa si rompo un enlace?

Si pongo `nodo1.siguiente = null`:

cabeza -> [02/02 Vacunación] -> null

[15/03 Control de peso] -> [20/05 Limpieza dental] -> null

Al correr `pruebas/nodos.js` solo muestra la vacunación ($85.000) y se corta ahí. Pasa porque no hay un arreglo ni índices: si pierdes el `.siguiente` del primer nodo, el ciclo `while (actual !== null)` llega a `null` antes de tiempo y los demás nodos quedan sueltos, sin forma de llegar a ellos desde `cabeza`.


## MiniReto 2: ListaEnlazada con cabeza, cola y tamanio

Antes de programar anoté qué cambia al insertar al inicio y al final en tres casos:

- **Agregar al inicio:**

  - Vacía: `cabeza` y `cola` apuntan al nuevo nodo, `tamanio = 1`.
  - 1 nodo: `nuevo.siguiente = cabeza`, `cabeza = nuevo`, `cola` no cambia, `tamanio = 2`.
  - Varios nodos: `nuevo.siguiente = cabeza`, `cabeza = nuevo`, `cola` igual, `tamanio + 1`.
- **Agregar al final:**

  - Vacía: `cabeza` y `cola` apuntan al nuevo nodo, `tamanio = 1`.
  - 1 nodo: `cola.siguiente = nuevo`, `cola = nuevo`, `cabeza` igual, `tamanio = 2`.
  - Varios nodos: `cola.siguiente = nuevo`, `cola = nuevo`, `cabeza` igual, `tamanio + 1`.

### Complejidad

- `agregarAlInicio` y `agregarAlFinal`: tiempo $O(1)$ y espacio $O(1)$ (sin ciclos, usando `cabeza` y `cola`).
- `estaVacia` y `obtenerTamanio`: tiempo $O(1)$ y espacio $O(1)$.
- `recorrer`: tiempo $O(n)$ y espacio $O(1)$.
- `aArreglo`: tiempo $O(n)$ y espacio $O(n)$.
