const { generarVentas } = require('./generador');
const { clientesRecurrentes } = require('./recurrente');           
const { clientesRecurrentesMap } = require('./optimizadas');           
const {
  totalVendido,
  unidadesVendidas,
  ticketPromedio,
  ventaMayor,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
} = require('./analitica');

function calcularReporte(ventas, funcionRecurrentes) {
  totalVendido(ventas);
  unidadesVendidas(ventas);
  ticketPromedio(ventas);
  ventaMayor(ventas);
  totalPorCiudad(ventas);
  unidadesPorProducto(ventas);
  topProductosPorValor(ventas, 3);
  ventasDelDia(ventas, '2026-09-03');
  return funcionRecurrentes(ventas);
}

function medir(ventas, funcionRecurrentes) {
  const inicio = performance.now();
  const resultado = calcularReporte(ventas, funcionRecurrentes);
  return { ms: performance.now() - inicio, resultado: resultado };
}

const filas = [];

for (const n of [10000, 100000]) {
  const ventas = generarVentas(n);

  const v1 = medir(ventas, clientesRecurrentesMap);
  const v0 = medir(ventas, clientesRecurrentes);

  const ordenado = (lista) => JSON.stringify([...lista].sort());
  const mismos = ordenado(v0.resultado) === ordenado(v1.resultado);

  filas.push({
    n: n,
    'v0.1 (ms)': Math.round(v0.ms),
    'v1.0 (ms)': Math.round(v1.ms),
    'veces más rápida': Math.round(v0.ms / v1.ms),
    'mismo resultado': mismos ? 'OK' : 'DIFERENTE',
  });
}

console.table(filas);