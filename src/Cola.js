const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }

  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  encolar(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.frente = nuevoNodo;
      this.final = nuevoNodo;
    } else {
      this.final.siguiente = nuevoNodo;
      this.final = nuevoNodo;
    }

    this.cantidad += 1;
  }

  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoAtendido = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.cantidad -= 1;

    if (this.frente === null) {
      this.final = null;
    }

    return datoAtendido;
  }
}

module.exports = Cola;