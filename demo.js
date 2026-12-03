const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete
} = require("./src/dominio/catalogo");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");

console.log("==========================================");
console.log("       MOTOR PATITAS v1.0 - DEMOSTRACIÓN  ");
console.log("==========================================\n");

// 1. Catálogo de servicios con su jerarquía
console.log("1. CATÁLOGO DE SERVICIOS Y JERARQUÍA");
console.log(`Total de servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)} niveles`);
listarCatalogo(catalogo);

// 2. Simulación de la mañana con urgencias
console.log("\n2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS");
const recepcion = new Recepcion();
const registro = new RegistroClinico();

recepcion.registrarLlegada({ mascota: "Lola", tutor: "Camila Ruiz", horaLlegada: "08:05", motivo: "Vacunación", costo: 45000 }, false);
recepcion.registrarLlegada({ mascota: "Toby", tutor: "Andrés Mejía", horaLlegada: "08:12", motivo: "Control general", costo: 60000 }, false);
recepcion.registrarLlegada({ mascota: "Rocky", tutor: "Valeria Gil", horaLlegada: "08:18", motivo: "Ingestión cuerpo extraño", costo: 150000 }, true);
recepcion.registrarLlegada({ mascota: "Mía", tutor: "Laura Pérez", horaLlegada: "08:25", motivo: "Otitis", costo: 90000 }, false);

const horas = ["08:20", "08:35", "08:50", "09:10"];
let idxHora = 0;

while (recepcion.pendientesTotal() > 0) {
  const turno = recepcion.atenderSiguiente(horas[idxHora] || "09:30");
  idxHora += 1;
  const tag = turno.esUrgencia ? "[URGENCIA]" : "[GENERAL]";
  console.log(`  - ${turno.horaAtencion} ${tag} Atendido: ${turno.mascota} (${turno.motivo}) | Tutor: ${turno.tutor}`);
  registro.agregarAtencion(turno.mascota, {
    fecha: "03/12",
    motivo: turno.motivo,
    veterinario: turno.esUrgencia ? "Dra. Ríos" : "Dr. Gómez",
    costo: turno.costo
  });
}

// 3. Corrección con deshacer y rehacer
console.log("\n3. CORRECCIÓN DE REGISTRO CON DESHACER Y REHACER");
const editor = new Editor(registro);
const atencionExtra = { fecha: "03/12", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 };

editor.agregar("Lola", atencionExtra);
console.log("  - Agregada atención extra a Lola:", registro.obtenerAtenciones("Lola").map((a) => a.motivo));

editor.deshacer();
console.log("  - Tras deshacer():", registro.obtenerAtenciones("Lola").map((a) => a.motivo));

editor.rehacer();
console.log("  - Tras rehacer():", registro.obtenerAtenciones("Lola").map((a) => a.motivo));

editor.deshacer();
console.log("  - Dejado limpio tras deshacer() final:", registro.obtenerAtenciones("Lola").map((a) => a.motivo));

// 4. Historiales finales
console.log("\n4. HISTORIALES FINALES DE MASCOTAS");
for (const mascota of ["Lola", "Toby", "Rocky", "Mía"]) {
  const lista = registro.obtenerHistorial(mascota);
  const items = lista ? lista.aArreglo() : [];
  const total = lista ? lista.costoTotal() : 0;
  console.log(`  - ${mascota} (total $${total.toLocaleString("es-CO")}):`);
  for (const at of items) {
    console.log(`      * [${at.fecha}] ${at.motivo} - ${at.veterinario} ($${at.costo.toLocaleString("es-CO")})`);
  }
}

// 5. Búsqueda de un servicio con su ruta y precio de paquete
console.log("\n5. BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DE PAQUETE");
const objetivo = "Gata";
const servicioEncontrado = buscarServicio(catalogo, objetivo);
const ruta = rutaDeServicio(catalogo, objetivo);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const paqueteCirugias = precioPaquete(cirugias);

console.log(`  - Servicio "${objetivo}":`, servicioEncontrado);
console.log(`  - Ruta: ${ruta ? ruta.join(" > ") : "No encontrada"}`);
console.log(`  - Precio paquete "${cirugias.nombre}" (10% dto.): $${paqueteCirugias.toLocaleString("es-CO")}`);