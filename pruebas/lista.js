const ListaEnlazada = require("../src/ListaEnlazada");

function mostrarEstado(titulo, lista) {
  console.log(`\n--- ${titulo} ---`);
  console.log("estaVacia:", lista.estaVacia());
  console.log("tamanio:", lista.obtenerTamanio());
  console.log("cabeza:", lista.cabeza ? lista.cabeza.dato : null);
  console.log("cola:", lista.cola ? lista.cola.dato : null);
  console.log("mismo nodo cabeza y cola:", lista.cabeza === lista.cola);
  console.log("aArreglo:", lista.aArreglo());
}

const atencion1 = { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 };
const atencion2 = { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 };
const atencion3 = { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };
const atencionAntigua = { fecha: "10/01", motivo: "Consulta inicial", veterinario: "Dr. Gómez", costo: 50000 };

// Caso 1: Agregar al final en lista vacía
const listaFinal = new ListaEnlazada();
mostrarEstado("Inicio (lista vacía)", listaFinal);
listaFinal.agregarAlFinal(atencion1);
mostrarEstado("1. Agregar al final en lista vacía", listaFinal);

// Caso 2: Agregar al final en lista con 1 nodo
listaFinal.agregarAlFinal(atencion2);
mostrarEstado("2. Agregar al final en lista con 1 nodo", listaFinal);

// Caso 3: Agregar al final en lista con varios nodos
listaFinal.agregarAlFinal(atencion3);
mostrarEstado("3. Agregar al final en lista con varios nodos", listaFinal);

console.log("\nRecorrido con callback (motivos):");
listaFinal.recorrer((atencion) => {
  console.log(`* ${atencion.fecha} - ${atencion.motivo} ($${atencion.costo})`);
});

// Caso 4: Agregar al inicio en lista vacía
const listaInicio = new ListaEnlazada();
listaInicio.agregarAlInicio(atencion2);
mostrarEstado("4. Agregar al inicio en lista vacía", listaInicio);

// Caso 5: Agregar al inicio en lista con 1 nodo
listaInicio.agregarAlInicio(atencionAntigua);
mostrarEstado("5. Agregar al inicio en lista con 1 nodo", listaInicio);

// Caso 6: Agregar al inicio en lista con varios nodos
listaInicio.agregarAlInicio({ fecha: "01/01", motivo: "Desparasitación", veterinario: "Dra. Ríos", costo: 30000 });
mostrarEstado("6. Agregar al inicio en lista con varios nodos", listaInicio);