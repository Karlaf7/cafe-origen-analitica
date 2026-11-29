const { ventas } = require('./datos');
const { totalPorCiudad, ticketPromedio, ventasDelDia } = require('./analitica');

// --- Versiones ingenuas: reproducen los errores ---
function totalPorCiudadIngenua(lista) {
  const porCiudad = {};
  for (const venta of lista) {
    if (venta.cantidad > 0) {
      if (porCiudad[venta.ciudad] === undefined) {
        porCiudad[venta.ciudad] = 0;
      }
      porCiudad[venta.ciudad] = porCiudad[venta.ciudad] + venta.cantidad * venta.precio;
    }
  }
  return porCiudad;
}

function ticketPromedioIngenuo(lista) {
  let total = 0;
  let contador = 0;
  for (const venta of lista) {
    if (venta.cantidad > 0) {
      total = total + venta.cantidad * venta.precio;
      contador = contador + 1;
    }
  }
  return total / contador; // sin proteger contador === 0
}

// --- Error 1: Bogotá dos veces ---
const entrada1 = [
  { id: 101, fecha: '2026-09-02', cliente: 'C09', producto: 'Molino manual', ciudad: 'Bogotá', cantidad: 1, precio: 120000 },
  { id: 102, fecha: '2026-09-02', cliente: 'C10', producto: 'Prensa francesa', ciudad: 'Bogotá ', cantidad: 1, precio: 95000 },
];
console.log('--- Error 1: Bogotá duplicada ---');
console.log('Ingenua:', totalPorCiudadIngenua(entrada1));
console.log('Actual: ', totalPorCiudad(entrada1));
console.log('Claves ingenua:', Object.keys(totalPorCiudadIngenua(entrada1)).length);
console.log('Claves actual: ', Object.keys(totalPorCiudad(entrada1)).length);

// --- Error 2: NaN en día sin ventas ---
const delDia = ventas.filter((v) => v.fecha === '2026-09-10'); // [] (no hay ventas)
const soloCero = [ventas[7]]; // id 8, cantidad 0
console.log('--- Error 2: ticket promedio NaN ---');
console.log('Día sin ventas, ingenua:', ticketPromedioIngenuo(delDia));
console.log('Día sin ventas, actual: ', ticketPromedio(delDia));
console.log('Solo cantidad 0, ingenua:', ticketPromedioIngenuo(soloCero));
console.log('Solo cantidad 0, actual: ', ticketPromedio(soloCero));

const resumen = ventasDelDia(ventas, '2026-09-10');
console.log('Resumen día sin ventas:', resumen);
console.log('total / cantidadVentas (ingenuo):', resumen.total / resumen.cantidadVentas);