const { ventas: ventasDia1 } = require('./datos');
const { generarVentas } = require('./generador');

const argumento = process.argv[2];
let ventas;
let origen;

if (argumento === undefined) {
  ventas = ventasDia1;
  origen = 'Datos reales del Día 1';
} else {
  const n = Number(argumento);
  if (!Number.isInteger(n) || n <= 0) {
    console.log(`Argumento no válido: "${argumento}". Usa un entero positivo, por ejemplo: node src/reporte.js 100000`);
    process.exit(1);
  }
  ventas = generarVentas(n);
  origen = `${n.toLocaleString('es-CO')} ventas generadas`;
}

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
const {
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemana,
} = require('./optimizadas');
const { catalogo, parMasCercano } = require('./catalogo');

const ANCHO = 50;
const PRESUPUESTO_COMBO = 100000;
const DIAS_SEMANA = 3;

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

// Total vendido por día, ordenado por fecha: { fechas: [...], totales: [...] }
function totalesPorDia(datos) {
  const porFecha = new Map();
  for (const v of datos) {
    porFecha.set(v.fecha, (porFecha.get(v.fecha) || 0) + v.cantidad * v.precio);
  }
  const fechas = [...porFecha.keys()].sort();
  const totales = fechas.map((f) => porFecha.get(f));
  return { fechas, totales };
}

console.log('='.repeat(ANCHO));
console.log('INFORME DE VENTAS - CAFÉ ORIGEN');
console.log(`Origen: ${origen}`);
console.log('='.repeat(ANCHO));

titulo('Resumen general');
console.log(linea('Total vendido', pesos(totalVendido(ventas))));
console.log(linea('Unidades vendidas', String(unidadesVendidas(ventas))));
console.log(linea('Ticket promedio', pesos(ticketPromedio(ventas))));
const mayor = ventaMayor(ventas);
if (mayor !== null) {
  console.log(linea(`Venta mayor (${mayor.producto})`, pesos(mayor.cantidad * mayor.precio)));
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
  console.log(linea(`${posicion}. ${item.producto}`, pesos(item.total)));
  posicion = posicion + 1;
}

titulo('Clientes recurrentes');
const recurrentes = clientesRecurrentesSet(ventas);
if (recurrentes.length === 0) {
  console.log('No hay clientes recurrentes.');
} else {
  console.log(linea('Cantidad', String(recurrentes.length)));
  const MAX_MOSTRAR = 10;
  const muestra = recurrentes.slice(0, MAX_MOSTRAR);
  const resto = recurrentes.length - muestra.length;
  console.log(`Clientes: ${muestra.join(', ')}${resto > 0 ? ` y ${resto} más` : ''}`);
}

titulo('Producto estrella por ciudad');
const estrella = productoEstrellaPorCiudad(ventas);
for (const ciudad in estrella) {
  const e = estrella[ciudad];
  console.log(linea(capitalizar(ciudad), `${e.producto} (${e.apariciones})`));
}

titulo('Combo de regalo sugerido');
console.log(`Presupuesto: ${pesos(PRESUPUESTO_COMBO)}`);
const combo = parMasCercano(catalogo, PRESUPUESTO_COMBO);
if (combo === null) {
  console.log('No hay combo que quepa en el presupuesto.');
} else {
  console.log(linea(combo[0].producto, pesos(combo[0].precio)));
  console.log(linea(combo[1].producto, pesos(combo[1].precio)));
  console.log(linea('Total del combo', pesos(combo[0].precio + combo[1].precio)));
}

titulo('Cliente para cupón');
const cupon = primerClienteUnico(ventas);
if (cupon === null) {
  console.log('No hay clientes con una sola compra.');
} else {
  console.log(`Primer cliente con una sola compra: ${cupon}`);
}

titulo(`Mejor semana (${DIAS_SEMANA} días seguidos)`);
const { fechas, totales } = totalesPorDia(ventas);
const semana = mejorSemana(totales, DIAS_SEMANA);
if (semana === null) {
  console.log('No hay suficientes días para armar una semana.');
} else {
  const desde = fechas[semana.inicio];
  const hasta = fechas[semana.inicio + DIAS_SEMANA - 1];
  console.log(linea('Desde', desde));
  console.log(linea('Hasta', hasta));
  console.log(linea('Total de la semana', pesos(semana.suma)));
}

console.log('\n' + '='.repeat(ANCHO));

titulo('Resumen del día');

const conVentas = ventasDelDia(ventas, '2026-09-03');
console.log(`Fecha: ${conVentas.fecha}`);
console.log(linea('Ventas', String(conVentas.cantidadVentas)));
console.log(linea('Unidades', String(conVentas.unidades)));
console.log(linea('Total', pesos(conVentas.total)));

console.log('');

const sinVentas = ventasDelDia(ventas, '2026-09-10');
console.log(`Fecha: ${sinVentas.fecha}`);
if (sinVentas.cantidadVentas === 0) {
  console.log('No hubo ventas este día.');
} else {
  console.log(linea('Total', pesos(sinVentas.total)));
}