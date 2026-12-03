const Cola = require("../estructuras/Cola");

class Recepcion {
  constructor() {
    this.colaUrgencias = new Cola();
    this.colaGeneral = new Cola();
    this.atendidos = [];
  }

  registrarLlegada(turno, esUrgencia = false) {
    const registro = {
      ...turno,
      esUrgencia,
      atendido: false
    };

    if (esUrgencia) {
      this.colaUrgencias.encolar(registro);
    } else {
      this.colaGeneral.encolar(registro);
    }
  }

  verSiguiente() {
    if (!this.colaUrgencias.estaVacia()) {
      return this.colaUrgencias.verFrente();
    }
    return this.colaGeneral.verFrente();
  }

  atenderSiguiente(horaAtencion = "09:00") {
    let siguiente = null;

    if (!this.colaUrgencias.estaVacia()) {
      siguiente = this.colaUrgencias.desencolar();
    } else if (!this.colaGeneral.estaVacia()) {
      siguiente = this.colaGeneral.desencolar();
    } else {
      return null;
    }

    const atendido = {
      ...siguiente,
      horaAtencion
    };
    this.atendidos.push(atendido);
    return atendido;
  }

  pendientesTotal() {
    return this.colaUrgencias.tamanio() + this.colaGeneral.tamanio();
  }
}

module.exports = Recepcion;