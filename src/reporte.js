const { ventas } = require('./datos');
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

const ANCHO = 50;

function pesos(valor) {
  return '$ ' + Math.round(valor).toLocaleString('es-CO');
}

function capitalizar(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function linea(etiqueta, valor) {
  const espacios = ANCHO - etiqueta.length - valor.length;
  return etiqueta + ' '.repeat(Math.max(espacios, 1)) + valor;
}

function titulo(texto) {
  console.log('\n' + texto.toUpperCase());
  console.log('-'.repeat(ANCHO));
}

console.log('='.repeat(ANCHO));
console.log('INFORME DE VENTAS - CAFÉ ORIGEN');
console.log('='.repeat(ANCHO));

titulo('Resumen general');
console.log(linea('Total vendido', pesos(totalVendido(ventas))));
console.log(linea('Unidades vendidas', String(unidadesVendidas(ventas))));
console.log(linea('Ticket promedio', pesos(ticketPromedio(ventas))));
const mayor = ventaMayor(ventas);
if (mayor !== null) {
  console.log(linea('Venta mayor (' + mayor.producto + ')', pesos(mayor.cantidad * mayor.precio)));
}

titulo('Ventas por ciudad');
const porCiudad = totalPorCiudad(ventas);
for (const ciudad in porCiudad) {
  console.log(linea(capitalizar(ciudad), pesos(porCiudad[ciudad])));
}

titulo('Unidades por producto');
const porProducto = unidadesPorProducto(ventas);
for (const producto in porProducto) {
  console.log(linea(producto, String(porProducto[producto])));
}

titulo('Top 3 productos por valor');
const top = topProductosPorValor(ventas, 3);
let posicion = 1;
for (const item of top) {
  console.log(linea(posicion + '. ' + item.producto, pesos(item.total)));
  posicion = posicion + 1;
}

console.log('\n' + '='.repeat(ANCHO));

console.log('\nResumen del dia');

const conVentas = ventasDelDia(ventas, '2026-09-03');
console.log('Fecha: ' + conVentas.fecha);
console.log('Ventas'.padEnd(30) + conVentas.cantidadVentas);
console.log('Unidades'.padEnd(30) + conVentas.unidades);
console.log('Total'.padEnd(30) + '$ ' + conVentas.total.toLocaleString('es-CO'));

console.log('');

const sinVentas = ventasDelDia(ventas, '2026-09-10');
console.log('Fecha: ' + sinVentas.fecha);
if (sinVentas.cantidadVentas === 0) {
  console.log('No hubo ventas este día.');
} else {
  console.log('Total'.padEnd(30) + '$ ' + sinVentas.total.toLocaleString('es-CO'));
}