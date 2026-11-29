const { generarVentas } = require('./generador');
const { totalVendidoC, ventaMayorC, totalPorCiudadC, primeraVentaC, } = require('./instrumentadas');

const tamanos = [100, 1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const datos = generarVentas(n);

  const c1 = { visitas: 0, comparaciones: 0 };
  const c2 = { visitas: 0, comparaciones: 0 };
  const c3 = { visitas: 0, comparaciones: 0 };
  const c4 = { visitas: 0, comparaciones: 0 };

  totalVendidoC(datos, c1);
  ventaMayorC(datos, c2);
  totalPorCiudadC(datos, c3);
  primeraVentaC(datos, c4);

  filas.push({
    n: n,
    totalVendido: c1.visitas + c1.comparaciones,
    ventaMayor: c2.visitas + c2.comparaciones,
    totalPorCiudad: c3.visitas + c3.comparaciones,
    primeraVenta: c4.visitas + c4.comparaciones,
  });
}

console.table(filas);