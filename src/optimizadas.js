function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    if (conteo.has(venta.cliente)) {
      conteo.set(venta.cliente, conteo.get(venta.cliente) + 1);
    } else {
      conteo.set(venta.cliente, 1);
    }
  }

  return conteo;
}

function clientesRecurrentesMap(ventas) {
  const conteo = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, compras] of conteo) {
    if (compras > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes.size === 0 ? [] : [...recurrentes];
}

function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map(); 

  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;

    const ciudad = venta.ciudad.trim().toLowerCase();

    if (!conteos.has(ciudad)) {
      conteos.set(ciudad, new Map());
    }

    const porProducto = conteos.get(ciudad);
    porProducto.set(venta.producto, (porProducto.get(venta.producto) || 0) + 1);
  }

  const resultado = {};

  for (const [ciudad, porProducto] of conteos) {
    let mejor = null;
    let max = 0;

    for (const [producto, apariciones] of porProducto) {
      if (apariciones > max) {
        max = apariciones;
        mejor = producto;
      }
    }

    resultado[ciudad] = { producto: mejor, apariciones: max };
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }

  for (const venta of ventas) {
    if (conteo.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

module.exports = { clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap, productoEstrellaPorCiudad, primerClienteUnico };

if (require.main === module) {
  const { ventas } = require('./datos');
  const { generarVentas } = require('./generador');
  const { clientesRecurrentes } = require('./recurrente');

  const ordenado = (lista) => JSON.stringify([...lista].sort());
  const iguales = (a, b) => ordenado(a) === ordenado(b);

  const comparar = (nombre, datos) => {
    const original = clientesRecurrentes(datos);
    const conSet = clientesRecurrentesSet(datos);
    const conMap = clientesRecurrentesMap(datos);

    console.log('---', nombre, '---');
    console.log('Original:', original.length, 'recurrentes');
    console.log('Set:     ', conSet.length, 'recurrentes');
    console.log('Map:     ', conMap.length, 'recurrentes');
    console.log('Original vs Set:', iguales(original, conSet) ? 'OK' : 'DIFERENTE');
    console.log('Original vs Map:', iguales(original, conMap) ? 'OK' : 'DIFERENTE');
    console.log('Set vs Map:     ', iguales(conSet, conMap) ? 'OK' : 'DIFERENTE');
  };

  comparar('Datos del Día 1 (12 ventas)', ventas);
  comparar('5.000 ventas generadas', generarVentas(5000));

  console.log('Producto estrella (12 datos):', productoEstrellaPorCiudad(ventas));
  console.log('Producto estrella con []:', productoEstrellaPorCiudad([]));

  console.log('Primer cliente único (12 datos):', primerClienteUnico(ventas));
  console.log('Primer cliente único con []:', primerClienteUnico([]));
}