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

- `Cola` con nodos: `49.469ms`
- `Array` (`push`/`shift`): `3.903s`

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

## MiniReto 9: Recursión sobre el catálogo

Antes de programar definí base, reducción y combinación para cada función:

- **`contarServicios(categoria)`:**

  - Base: si `subcategorias` está vacía, el `for...of` no corre y devuelve `servicios.length`.
  - Reducción: bajar a cada subcategoría `sub`.
  - Combinación: sumar `servicios.length` más lo que devuelva `contarServicios(sub)` en cada rama.
- **`listarCatalogo(categoria, nivel)`:**

  - Base: si `subcategorias` está vacía, imprime el nombre y sus servicios con `"  ".repeat(nivel)` y termina.
  - Reducción: llamar a `listarCatalogo(sub, nivel + 1)`.
  - Combinación: cada llamada imprime su propio bloque en su nivel y delega los hijos un nivel más adentro.
- **`profundidad(categoria)`:**

  - Base: si `subcategorias.length === 0`, devuelve `1`.
  - Reducción: calcular `profundidad(sub)` para cada subcategoría.
  - Combinación: devolver `1 +` el mayor resultado de las subcategorías.

### Traza de pila: `contarServicios` en "Cirugías"

1. Entra `contarServicios(Cirugías)` (`servicios = 0`) -> llama a `Esterilización`.
2. Entra `contarServicios(Esterilización)` (`servicios = 2`) -> sin subcategorías -> retorna `2`.
3. Vuelve a `Cirugías` (`total = 2`) -> llama a `Limpieza dental`.
4. Entra `contarServicios(Limpieza dental)` (`servicios = 1`) -> sin subcategorías -> retorna `1`.
5. Vuelve a `Cirugías` (`total = 2 + 1 = 3`) -> retorna `3`.

## MiniReto 10: Búsquedas, rutas, paquetes y rango de precios

### Error común: aplicar el 10 % en cada llamada recursiva

Si aplicas `* 0.9` dentro de cada llamada recursiva en vez de sumar todo primero y descontar una sola vez al final, cobras descuentos encadenados por nivel/rama.

Ejemplo en **Cirugías** (bruto real = `$780.000`: Esterilización `$280.000 + $350.000 = $630.000` y Limpieza dental `$150.000`):

- **Correcto (`precioPaquete`):** `$780.000 * 0.9 = $702.000`.
- **Incorrecto (descontando en cada subcategoría/rama):** si Esterilización aplica `0.9` (`$567.000`), Limpieza dental aplica `0.9` (`$135.000`) y luego Cirugías vuelve a aplicar `0.9` (`($567.000 + $135.000) * 0.9 = $631.800`), el total queda mal calculado (`$631.800` en vez de `$702.000`).

## MiniReto 11: Lista enlazada recursiva, pila de llamadas y comparativa

### Por qué `imprimirAlReves()` funciona sin estructuras auxiliares

Al llamar primero a `recorrerInverso(nodo.siguiente)` antes de imprimir `nodo.dato`, cada llamada queda pausada en la pila de llamadas esperando a que terminen los nodos siguientes. Cuando llega a `null`, empieza a desapilar desde el último nodo hacia atrás, imprimiendo primero el más reciente y al final el primero.

### Prueba con 100.000 atenciones (`tamanioRecursivo()`)

Con 100.000 nodos, `tamanioRecursivo()` lanza `RangeError: Maximum call stack size exceeded`. Cada llamada recursiva apila un marco (*frame*) en la *call stack* con su contexto y parámetro `nodo`, y la pila de V8/Node tiene un límite fijo de profundidad; al necesitar ~100.000 marcos encadenados ($O(n)$ de memoria en pila), se desborda.

### Comparación iterativa vs. recursiva

| Operación            | Tiempo iterativo                      | Memoria iterativa | Tiempo recursivo | Memoria recursiva (call stack) |
| :-------------------- | :------------------------------------ | :---------------- | :--------------- | :----------------------------- |
| Tamaño / conteo      | $O(1)$ (con `tamanio`) / $O(n)$ | $O(1)$          | $O(n)$         | $O(n)$                       |
| Costo total           | $O(n)$                              | $O(1)$          | $O(n)$         | $O(n)$                       |
| Buscar por condición | $O(n)$                              | $O(1)$          | $O(n)$         | $O(n)$                       |
| Imprimir al revés    | $O(n)$ (con pila/arreglo)           | $O(n)$          | $O(n)$         | $O(n)$                       |

### Decisión oficial para el motor

- **Tamaño:** dejar `obtenerTamanio()` ($O(1)$ tiempo y $O(1)$ espacio) como oficial, porque `tamanioRecursivo()` es $O(n)$ y falla con listas largas por desbordamiento de pila.
- **Costo total y búsqueda:** dejar las versiones iterativas como oficiales, porque tienen el mismo tiempo $O(n)$ pero usan memoria constante $O(1)$ sin riesgo de `RangeError`.
- **Imprimir al revés:** `imprimirAlReves()` es claro y limpio para historiales normales de clínica, aunque en historiales muy extensos conviene iterar con una pila explícita para no depender del límite de la *call stack*.


## MiniReto 12: Cierre de patitas-motor v1.0

### Resumen por MiniReto y decisiones de estructura

1. **MiniReto 1 (Consulta cero):** `Nodo` y enlace manual; base común de lista, cola y pila.
2. **MiniReto 2 (Lista enlazada):** `ListaEnlazada` con `cabeza` y `cola` en $O(1)$ para inserciones al inicio y al final.
3. **MiniReto 3 (Corregir historial):** búsqueda, inserción y eliminación sobre listas para manipular atenciones con seguridad.
4. **MiniReto 4 (Patitas v0.1):** `RegistroClinico` por mascota y reportes iniciales.
5. **MiniReto 5 (Sala de espera):** `Cola` FIFO en $O(1)$ con nodos; elegida frente a `Array.shift()` ($O(n)$) por rendimiento en filas.
6. **MiniReto 6 (Urgencias primero):** `Recepcion` con dos colas (`Cola` de urgencias y `Cola` general) para priorizar urgencias sin perder el orden FIFO interno.
7. **MiniReto 7 (Deshacer y rehacer):** `Pila` LIFO en $O(1)$ y `Editor` con dos pilas (`deshacer` y `rehacer`), vaciando `rehacer` ante una nueva acción.
8. **MiniReto 8 (Patitas v0.2):** integración de recepción, colas, pilas e historiales en simulación de atención.
9. **MiniReto 9 (Catálogo anidado):** `contarServicios`, `listarCatalogo` y `profundidad` recursivos sobre árbol de categorías/subcategorías.
10. **MiniReto 10 (Rutas y paquetes):** `buscarServicio`, `rutaDeServicio`, `precioPaquete` (descuento único al final) y `serviciosEnRango`.
11. **MiniReto 11 (Historial recursivo):** operaciones recursivas en `ListaEnlazada`, `imprimirAlReves()` usando la call stack y prueba de desbordamiento con 100.000 nodos ($O(n)$ en pila); se mantienen las iterativas como oficiales por memoria $O(1)$.
12. **MiniReto 12 (Patitas v1.0):** reorganización en `estructuras/` y `dominio/`, `demo.js`, `pruebas/todo.js`, `README.md` y cierre de la versión.
