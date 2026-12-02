const Nodo = require("../src/Nodo");

const atencion1 = {
  fecha: "02/02",
  motivo: "Vacunación",
  veterinario: "Dra. Ríos",
  costo: 85000
};

const atencion2 = {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000
};

const atencion3 = {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlace manual en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primer nodo de la lista
const cabeza = nodo1;

// Recorrido 1: imprimir cada atención
console.log("Historial clínico de Lola:");
let actual = cabeza;
let indiceVisual = 1;

while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(
    `${indiceVisual}. [${fecha}] ${motivo} — ${veterinario} ($${costo.toLocaleString("es-CO")})`
  );
  actual = actual.siguiente;
  indiceVisual += 1;
}

// Recorrido 2: calcular el costo total del historial
let costoTotal = 0;
actual = cabeza;

while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);