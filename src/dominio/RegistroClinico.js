const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
    this.eliminacionesPendientes = new Map();
  }

  asegurarMascota(mascota) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    return this.historiales.get(mascota);
  }

  agregarAtencion(mascota, atencion) {
    const lista = this.asegurarMascota(mascota);
    const pendientes = this.eliminacionesPendientes.get(mascota) || [];
    const idxPendiente = pendientes.findIndex((entry) => entry.item === atencion);

    if (idxPendiente !== -1) {
      const { indice } = pendientes[idxPendiente];
      pendientes.splice(idxPendiente, 1);
      const actuales = lista.aArreglo();
      actuales.splice(indice, 0, atencion);
      const reconstruida = new ListaEnlazada();
      for (const item of actuales) {
        reconstruida.agregarAlFinal(item);
      }
      this.historiales.set(mascota, reconstruida);
      return;
    }

    lista.agregarAlFinal(atencion);
  }

  obtenerHistorial(mascota) {
    return this.historiales.get(mascota) || null;
  }

  eliminarAtencion(mascota, condicion) {
    const lista = this.obtenerHistorial(mascota);
    if (!lista) return null;

    const actuales = lista.aArreglo();
    const idx = actuales.findIndex(condicion);
    if (idx === -1) return null;

    const [removida] = actuales.splice(idx, 1);
    const pendientes = this.eliminacionesPendientes.get(mascota) || [];
    pendientes.push({ item: removida, indice: idx });
    this.eliminacionesPendientes.set(mascota, pendientes);

    const reconstruida = new ListaEnlazada();
    for (const item of actuales) {
      reconstruida.agregarAlFinal(item);
    }
    this.historiales.set(mascota, reconstruida);
    return removida;
  }

  obtenerAtenciones(mascota) {
    const lista = this.obtenerHistorial(mascota);
    return lista ? lista.aArreglo() : [];
  }
}

module.exports = RegistroClinico;