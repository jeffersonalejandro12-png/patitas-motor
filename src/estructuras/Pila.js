const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }

  verTope() {
    return this.tope ? this.tope.dato : null;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.cantidad += 1;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoExtraido = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad -= 1;
    return datoExtraido;
  }
}

module.exports = Pila;