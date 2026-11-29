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

module.exports = { clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap };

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
}