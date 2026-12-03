const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require("../src/catalogo");

console.log("=== 1. buscarServicio ===");
console.log("Primer nivel (Rabia):", buscarServicio(catalogo, "Rabia"));
console.log("Profundo (Gata):", buscarServicio(catalogo, "Gata"));
console.log("Inexistente (Peluquería):", buscarServicio(catalogo, "Peluquería"));

console.log("\n=== 2. rutaDeServicio ===");
console.log("Ruta Rabia:", rutaDeServicio(catalogo, "Rabia"));
console.log("Ruta Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("Ruta Peluquería:", rutaDeServicio(catalogo, "Peluquería"));

console.log("\n=== 3. precioPaquete ===");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const vacunas = catalogo.subcategorias.find((c) => c.nombre === "Vacunas");
console.log("Paquete Cirugías (esperado 702000):", precioPaquete(cirugias));
console.log("Paquete Vacunas (130.000 - 10% = 117000):", precioPaquete(vacunas));

console.log("\n=== 4. serviciosEnRango [80000, 150000] ===");
const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log("Cantidad encontrada (esperado 5):", enRango.length);
console.log(enRango);