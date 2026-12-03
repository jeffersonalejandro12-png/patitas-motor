const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio += 1;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio += 1;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => {
      resultado.push(dato);
    });
    return resultado;
  }
}

// --- Versiones iterativas de referencia ---
  costoTotal() {
    let total = 0;
    this.recorrer((dato) => {
      if (dato && typeof dato.costo === "number") {
        total += dato.costo;
      }
    });
    return total;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // --- Versiones recursivas ---
  tamanioRecursivo() {
    function contar(nodo) {
      if (nodo === null) {
        return 0;
      }
      return 1 + contar(nodo.siguiente);
    }

    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    function sumar(nodo) {
      if (nodo === null) {
        return 0;
      }
      const costoActual = nodo.dato && typeof nodo.dato.costo === "number" ? nodo.dato.costo : 0;
      return costoActual + sumar(nodo.siguiente);
    }

    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    function buscarEnNodo(nodo) {
      if (nodo === null) {
        return null;
      }
      if (condicion(nodo.dato)) {
        return nodo.dato;
      }
      return buscarEnNodo(nodo.siguiente);
    }

    return buscarEnNodo(this.cabeza);
  }

  imprimirAlReves(formatter = null) {
    function recorrerInverso(nodo) {
      if (nodo === null) {
        return;
      }
      recorrerInverso(nodo.siguiente);
      const salida = formatter ? formatter(nodo.dato) : nodo.dato;
      console.log(salida);
    }

    recorrerInverso(this.cabeza);
  }

module.exports = ListaEnlazada;