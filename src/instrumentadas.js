const { valorVenta } = require('./analitica');

const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendidoC(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.visitas = contador.visitas + 1;
    contador.comparaciones = contador.comparaciones + 1; // cantidad > 0
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

function ventaMayorC(ventas, contador) {
  let mayor = null;
  let valorMayor = 0;
  for (const venta of ventas) {
    contador.visitas = contador.visitas + 1;
    contador.comparaciones = contador.comparaciones + 1; // cantidad > 0
    if (venta.cantidad > 0) {
      contador.comparaciones = contador.comparaciones + 1; // valor > valorMayor
      if (valorVenta(venta) > valorMayor) {
        mayor = venta;
        valorMayor = valorVenta(venta);
      }
    }
  }
  return mayor;
}

function totalPorCiudadC(ventas, contador) {
  const porCiudad = {};
  for (const venta of ventas) {
    contador.visitas = contador.visitas + 1;
    contador.comparaciones = contador.comparaciones + 1; // cantidad > 0
    if (venta.cantidad > 0) {
      const ciudad = normalizar(venta.ciudad);
      contador.comparaciones = contador.comparaciones + 1; // ¿la ciudad ya existe?
      if (porCiudad[ciudad] === undefined) {
        porCiudad[ciudad] = 0;
      }
      porCiudad[ciudad] = porCiudad[ciudad] + valorVenta(venta);
    }
  }
  return porCiudad;
}

function primeraVentaC(ventas, contador) {
  if (ventas.length === 0) {
    return null; // arreglo vacío: no hay primera venta
  }
  contador.visitas = contador.visitas + 1; // un solo acceso por índice
  return ventas[0];
}

module.exports = { totalVendidoC, ventaMayorC, totalPorCiudadC, primeraVentaC };