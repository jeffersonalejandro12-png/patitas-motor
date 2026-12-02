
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

## MiniReto 5: Cola de turnos (FIFO)

Antes de programar anoté cómo se mueve la cola (`frente` y `final`) con Lola, Toby y Mía:

- Encolando 3 turnos: `frente -> [Lola] -> [Toby] -> [Mía] -> null` (`final -> [Mía]`)
- Desencolando una vez (sale Lola):` frente -> [Toby] -> [Mía] -> null` (`final -> [Mía]`)



### 100.000 turnos: `Cola` (nodos) vs. `Array` (`push`/`shift`)



-  `Cola` con nodos: `49.469ms`

-  `Array` (`push`/`shift`): `3.903s`



La `Cola` con nodos hace `encolar` y `desencolar` en $O(1)$ moviendo referencias sin recorrer nada. En cambio, `Array.prototype.shift()` es $O(n)$ cada vez que quita el primero porque tiene que correr el resto de elementos hacia atrás, y repetir eso 100.000 veces se vuelve $O(n^2)$.


## MiniReto 7: Pila (LIFO) y deshacer/rehacer

Usé `Pila` con `Nodo` (`tope` y `cantidad`) para mantener $O(1)$ en `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio`.

Traza de los 8 pasos (Lola):

1. agregar A -> Lola: `[A]` | Deshacer: `[AGREGAR A]` | Rehacer: `[]`
2. agregar B -> Lola: `[A, B]` | Deshacer: `[AGREGAR B, AGREGAR A]` | Rehacer: `[]`
3. eliminar A -> Lola: `[B]` | Deshacer: `[ELIMINAR A, AGREGAR B, AGREGAR A]` | Rehacer: `[]`
4. deshacer -> Lola: `[A, B]` | Deshacer: `[AGREGAR B, AGREGAR A]` | Rehacer: `[ELIMINAR A]`
5. deshacer -> Lola: `[A]` | Deshacer: `[AGREGAR A]` | Rehacer: `[AGREGAR B, ELIMINAR A]`
6. rehacer -> Lola: `[A, B]` | Deshacer: `[AGREGAR B, AGREGAR A]` | Rehacer: `[ELIMINAR A]`
7. agregar C -> Lola: `[A, B, C]` | Deshacer: `[AGREGAR C, AGREGAR B, AGREGAR A]` | Rehacer: `[]`
8. rehacer -> Lola: `[A, B, C]` (`false`, sin cambios) | Deshacer: `[AGREGAR C, AGREGAR B, AGREGAR A]` | Rehacer: `[]`
