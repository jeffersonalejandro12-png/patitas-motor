const Pila = require("./Pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  vaciarRehacer() {
    while (!this.pilaRehacer.estaVacia()) {
      this.pilaRehacer.desapilar();
    }
  }

  agregar(mascota, atencion) {
    this.registro.agregarAtencion(mascota, atencion);

    const accion = {
      tipo: "AGREGAR",
      mascota,
      atencion,
      deshacer: (reg) => {
        reg.eliminarAtencion(
          mascota,
          (item) =>
            item.fecha === atencion.fecha &&
            item.motivo === atencion.motivo &&
            item.veterinario === atencion.veterinario &&
            item.costo === atencion.costo
        );
      },
      rehacer: (reg) => {
        reg.agregarAtencion(mascota, atencion);
      }
    };

    this.pilaDeshacer.apilar(accion);
    this.vaciarRehacer();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) {
      return null;
    }

    // Buscamos la primera atención que cumpla la condición para saber exactamente qué se borró
    let eliminada = null;
    historial.recorrer((dato) => {
      if (eliminada === null && condicion(dato)) {
        eliminada = dato;
      }
    });

    if (!eliminada) {
      return null;
    }

    this.registro.eliminarAtencion(mascota, (dato) => dato === eliminada);

    const accion = {
      tipo: "ELIMINAR",
      mascota,
      atencion: eliminada,
      deshacer: (reg) => {
        reg.agregarAtencion(mascota, eliminada);
      },
      rehacer: (reg) => {
        reg.eliminarAtencion(mascota, (item) => item === eliminada);
      }
    };

    this.pilaDeshacer.apilar(accion);
    this.vaciarRehacer();
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaDeshacer.desapilar();
    accion.deshacer(this.registro);
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaRehacer.desapilar();
    accion.rehacer(this.registro);
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;