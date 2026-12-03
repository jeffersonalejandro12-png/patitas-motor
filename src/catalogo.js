const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }
          ],
          subcategorias: []
        },
        {
          nombre: "Limpieza dental",
          servicios: [
            { nombre: "Con anestesia", precio: 150000 }
          ],
          subcategorias: []
        }
      ]
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }
      ],
      subcategorias: []
    }
  ]
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}[${categoria.nombre}]`);

  for (const servicio of categoria.servicios) {
    console.log(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`);
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }

  return 1 + maxSub;
}
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  function buscarRuta(actual, caminoActual) {
    const rutaConActual = [...caminoActual, actual.nombre];

    for (const servicio of actual.servicios) {
    if (servicio.nombre === nombre) {
        return [...rutaConActual, servicio.nombre];
      }
    }

    for (const sub of actual.subcategorias) {
      const encontrada = buscarRuta(sub, rutaConActual);
      if (encontrada !== null) {
        return encontrada;
      }
    }

    return null;
  }

  return buscarRuta(categoria, []);
}

function sumarServiciosRecursivo(categoria) {
  let subtotal = 0;

  for (const servicio of categoria.servicios) {
    subtotal += servicio.precio;
  }

  for (const sub of categoria.subcategorias) {
    subtotal += sumarServiciosRecursivo(sub);
  }

  return subtotal;
}

function precioPaquete(categoria) {
  const totalBruto = sumarServiciosRecursivo(categoria);
  return totalBruto * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  function recolectar(actual, acumulados) {
    for (const servicio of actual.servicios) {
      if (servicio.precio >= min && servicio.precio <= max) {
        acumulados.push(servicio);
      }
    }

    for (const sub of actual.subcategorias) {
      recolectar(sub, acumulados);
    }

    return acumulados;
  }

  return recolectar(categoria, []);
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
};