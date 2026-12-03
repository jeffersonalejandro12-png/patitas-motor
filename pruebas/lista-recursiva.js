const ListaEnlazada = require("../src/ListaEnlazada");

function construirHistorial(atenciones) {
  const lista = new ListaEnlazada();
  for (const at of atenciones) {
    lista.agregarAlFinal(at);
  }
  return lista;
}

const historiales = {
  Lola: construirHistorial([
    { fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 },
    { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
    { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }
  ]),
  Toby: construirHistorial([
    { fecha: "10/01", motivo: "Consulta general", veterinario: "Dr. Gómez", costo: 50000 },
    { fecha: "28/04", motivo: "Otitis", veterinario: "Dra. Ríos", costo: 75000 }
  ]),
  Mía: construirHistorial([
    { fecha: "05/03", motivo: "Desparasitación", veterinario: "Dra. Ríos", costo: 30000 }
  ])
};

console.log("=== 1. Comparación iterativo vs. recursivo (Lola, Toby, Mía) ===");
for (const [nombre, lista] of Object.entries(historiales)) {
  const tamIter = lista.obtenerTamanio();
  const tamRec = lista.tamanioRecursivo();
  const costoIter = lista.costoTotal();
  const costoRec = lista.costoTotalRecursivo();
  const cond = (item) => item.veterinario === "Dra. Ríos";
  const busqIter = lista.buscar(cond);
  const busqRec = lista.buscarRecursivo(cond);

  console.log(
    `${nombre} -> tamaño: ${tamIter}/${tamRec} | costo: ${costoIter}/${costoRec} | busca Dra. Ríos: ${busqIter ? busqIter.motivo : null}/${busqRec ? busqRec.motivo : null}`
  );
}

console.log("\n=== 2. imprimirAlReves() en Lola (más reciente a más antigua) ===");
historiales.Lola.imprimirAlReves(
  (a) => `  - [${a.fecha}] ${a.motivo} ($${a.costo})`
);

console.log("\n=== 3. Prueba con 100.000 atenciones y tamanioRecursivo() ===");
const listaGrande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  listaGrande.agregarAlFinal({
    fecha: "01/12",
    motivo: `Atención #${i}`,
    veterinario: "Dr. Gómez",
    costo: 20000
  });
}

console.log("Tamaño iterativo (obtenerTamanio):", listaGrande.obtenerTamanio());

try {
  console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
  console.error("Error capturado:", error.name, "-", error.message);
}