const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad
} = require("../src/catalogo");

console.log("=== 1. Catálogo original ===");
console.log("Total de servicios:", contarServicios(catalogo)); // 9
console.log("Profundidad:", profundidad(catalogo)); // 3
listarCatalogo(catalogo);

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("\nServicios en Cirugías:", contarServicios(cirugias)); // 3

console.log("\n=== 2. Agregando subcategoría Oftalmología dentro de Especializada ===");
const consultas = catalogo.subcategorias.find((c) => c.nombre === "Consultas");
const especializada = consultas.subcategorias.find((s) => s.nombre === "Especializada");

especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [
    { nombre: "Examen fondo de ojo", precio: 95000 }
  ],
  subcategorias: []
});

console.log("Total de servicios actualizado:", contarServicios(catalogo)); // 10
console.log("Profundidad actualizada:", profundidad(catalogo)); // 4
listarCatalogo(catalogo);