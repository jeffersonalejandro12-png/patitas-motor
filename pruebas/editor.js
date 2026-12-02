const Pila = require("../src/Pila");
const Editor = require("../src/Editor");

function crearRegistroFallback() {
  const Lista = require("../src/ListaEnlazada");
  const historiales = new Map();
  const ultimasEliminaciones = new Map();

  function asegurar(mascota) {
    if (!historiales.has(mascota)) {
      historiales.set(mascota, new Lista());
    }
    return historiales.get(mascota);
  }

  return {
    agregarAtencion(mascota, atencion) {
      const lista = asegurar(mascota);
      const pendientes = ultimasEliminaciones.get(mascota) || [];
      const idxGuardado = pendientes.findIndex((x) => x.item === atencion);

      if (idxGuardado !== -1) {
        const { indice } = pendientes[idxGuardado];
        pendientes.splice(idxGuardado, 1);
        const actual = lista.aArreglo();
        actual.splice(indice, 0, atencion);
        const nueva = new Lista();
        for (const it of actual) nueva.agregarAlFinal(it);
        historiales.set(mascota, nueva);
        return;
      }

      lista.agregarAlFinal(atencion);
    },
    obtenerHistorial(mascota) {
      return historiales.get(mascota) || null;
    },
    eliminarAtencion(mascota, predicado) {
      const lista = historiales.get(mascota);
      if (!lista) return null;
      const items = lista.aArreglo();
      const idx = items.findIndex(predicado);
      if (idx === -1) return null;
      const [removido] = items.splice(idx, 1);

      const pendientes = ultimasEliminaciones.get(mascota) || [];
      pendientes.push({ item: removido, indice: idx });
      ultimasEliminaciones.set(mascota, pendientes);

      const nueva = new Lista();
      for (const it of items) nueva.agregarAlFinal(it);
      historiales.set(mascota, nueva);
      return removido;
    },
    verMotivos(mascota) {
      const lista = historiales.get(mascota);
      return lista ? lista.aArreglo().map((x) => x.motivo) : [];
    }
  };
}

function resumenPila(pila) {
  const elementos = [];
  let aux = pila.tope;
  while (aux !== null) {
    elementos.push(`${aux.dato.tipo} ${aux.dato.atencion.motivo}`);
    aux = aux.siguiente;
  }
  return elementos.length ? `[tope -> ${elementos.join(" -> ")}]` : "[]";
}

function estado(paso, editor, registro, mascota) {
  console.log(
    `${paso} | Lola: [${registro.verMotivos(mascota).join(", ")}] | Deshacer: ${resumenPila(editor.pilaDeshacer)} | Rehacer: ${resumenPila(editor.pilaRehacer)}`
  );
}

// Caso borde: deshacer y rehacer cuando ambas pilas están vacías
const regBorde = crearRegistroFallback();
const edBorde = new Editor(regBorde);
console.log("Borde deshacer vacía:", edBorde.deshacer());
console.log("Borde rehacer vacía:", edBorde.rehacer());

// Secuencia de 8 pasos sobre Lola
const mascota = "Lola";
const registro = crearRegistroFallback();
const editor = new Editor(registro);

const A = { fecha: "02/02", motivo: "A", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "15/03", motivo: "B", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "20/05", motivo: "C", veterinario: "Dra. Ríos", costo: 150000 };

editor.agregar(mascota, A);
estado("1. agregar A", editor, registro, mascota);

editor.agregar(mascota, B);
estado("2. agregar B", editor, registro, mascota);

editor.eliminar(mascota, (item) => item.motivo === "A");
estado("3. eliminar A", editor, registro, mascota);

editor.deshacer();
estado("4. deshacer (revierte eliminar A)", editor, registro, mascota);

editor.deshacer();
estado("5. deshacer (revierte agregar B)", editor, registro, mascota);

editor.rehacer();
estado("6. rehacer (reaplica agregar B)", editor, registro, mascota);

editor.agregar(mascota, C);
estado("7. agregar C (vacía rehacer)", editor, registro, mascota);

const hizoUltimoRehacer = editor.rehacer();
estado(`8. rehacer (sin efecto: ${hizoUltimoRehacer})`, editor, registro, mascota);