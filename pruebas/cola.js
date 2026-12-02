const Cola = require("../src/Cola");

console.log("=== 1. Casos borde en cola vacía ===");
const colaTurnos = new Cola();
console.log("¿Está vacía?:", colaTurnos.estaVacia());
console.log("verFrente() vacía:", colaTurnos.verFrente());
console.log("desencolar() vacía:", colaTurnos.desencolar());
console.log("frente y final:", colaTurnos.frente, colaTurnos.final);

console.log("\n=== 2. Encolar 5 turnos (FIFO) ===");
const turnos = [
  { mascota: "Lola", tutor: "Camila Ruiz", horaLlegada: "08:05", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Andrés Mejía", horaLlegada: "08:12", motivo: "Control general" },
  { mascota: "Mía", tutor: "Laura Pérez", horaLlegada: "08:20", motivo: "Otitis" },
  { mascota: "Max", tutor: "Carlos Gómez", horaLlegada: "08:35", motivo: "Desparasitación" },
  { mascota: "Luna", tutor: "Sofía Toro", horaLlegada: "08:42", motivo: "Revisión herida" }
];

for (const turno of turnos) {
  colaTurnos.encolar(turno);
}

console.log("Tamaño tras encolar 5:", colaTurnos.tamanio());
console.log("Siguiente en turno (verFrente):", colaTurnos.verFrente());

console.log("\n=== 3. Atender (desencolar) todos los turnos ===");
while (!colaTurnos.estaVacia()) {
  const atendido = colaTurnos.desencolar();
  console.log(
    `Atendiendo a ${atendido.mascota} (${atendido.horaLlegada} - ${atendido.motivo}) | Quedan en espera: ${colaTurnos.tamanio()}`
  );
}

console.log("Después de vaciar -> frente:", colaTurnos.frente, "| final:", colaTurnos.final);
console.log("Intentar desencolar de nuevo:", colaTurnos.desencolar());

console.log("\n=== 4. Comparación 100.000 turnos: Cola (nodos) vs Array (push/shift) ===");
const TOTAL = 100000;

// Implementación con Cola basada en nodos
const colaRapida = new Cola();
console.time("Cola (nodos) - 100.000 encolar + desencolar");
for (let i = 0; i < TOTAL; i++) {
  colaRapida.encolar({
    mascota: `Mascota_${i}`,
    tutor: `Tutor_${i}`,
    horaLlegada: "09:00",
    motivo: "Consulta"
  });
}
while (!colaRapida.estaVacia()) {
  colaRapida.desencolar();
}
console.timeEnd("Cola (nodos) - 100.000 encolar + desencolar");

// Implementación con Array usando push y shift
const colaArreglo = [];
console.time("Array (push/shift) - 100.000 encolar + desencolar");
for (let i = 0; i < TOTAL; i++) {
  colaArreglo.push({
    mascota: `Mascota_${i}`,
    tutor: `Tutor_${i}`,
    horaLlegada: "09:00",
    motivo: "Consulta"
  });
}
while (colaArreglo.length > 0) {
  colaArreglo.shift();
}
console.timeEnd("Array (push/shift) - 100.000 encolar + desencolar");