//const { ventas } = require('./datos');
const valorVenta = (venta) => venta.cantidad * venta.precio;
const normalizar = (texto) => texto.trim().toLowerCase();

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      unidades = unidades + venta.cantidad;
    }
  }
  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;
  let valorMayor = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0 && valorVenta(venta) > valorMayor) {
      mayor = venta;
      valorMayor = valorVenta(venta);
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let contador = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total = total + valorVenta(venta);
      contador = contador + 1;
    }
  }
  if (contador === 0) {
    return 0;
  }
  return total / contador;
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0 && normalizar(venta.ciudad) === normalizar(ciudad)) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

function totalVendidoM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  return ventas
    .filter((venta) => venta.cantidad > 0 && normalizar(venta.ciudad) === buscada)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

function totalPorCiudad(ventas) {
  const porCiudad = {};
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const ciudad = normalizar(venta.ciudad);
      if (porCiudad[ciudad] === undefined) {
        porCiudad[ciudad] = 0;
      }
      porCiudad[ciudad] = porCiudad[ciudad] + valorVenta(venta);
    }
  }
  return porCiudad;
}

function unidadesPorProducto(ventas) {
  const porProducto = {};
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const producto = venta.producto;
      if (porProducto[producto] === undefined) {
        porProducto[producto] = 0;
      }
      porProducto[producto] = porProducto[producto] + venta.cantidad;
    }
  }
  return porProducto;
}

function topProductosPorValor(ventas, k) {
  // Sumar el dinero de cada producto
  const porProducto = {};
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      if (porProducto[venta.producto] === undefined) {
        porProducto[venta.producto] = 0;
      }
      porProducto[venta.producto] = porProducto[venta.producto] + valorVenta(venta);
    }
  }

  // Object.entries + map: pasar el objeto a una lista de { producto, total }
  const lista = Object.entries(porProducto).map(([producto, total]) => ({
    producto: producto,
    total: total,
  }));

  // Propagación: copia de la lista antes de ordenar
  const ordenada = [...lista].sort((a, b) => b.total - a.total);

  // slice: solo los k primeros
  return ordenada.slice(0, k);
}

function ventasDelDia(ventas, fecha) {
  let cantidadVentas = 0;
  let unidades = 0;
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0 && venta.fecha === fecha.trim()) {
      cantidadVentas = cantidadVentas + 1;
      unidades = unidades + venta.cantidad;
      total = total + valorVenta(venta);
    }
  }
  return { fecha: fecha.trim(), cantidadVentas: cantidadVentas, unidades: unidades, total: total };
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  ventasDelDia,
};

//console.log('Total vendido:', totalVendido(ventas));
//console.log('Unidades vendidas:', unidadesVendidas(ventas));
//console.log('Venta mayor:', ventaMayor(ventas));
//console.log('Ticket promedio:', ticketPromedio(ventas));
//console.log('Medellín:', ventasPorCiudad(ventas, 'Medellín'));
//console.log('totalVendidoM:', totalVendidoM(ventas));
//console.log('unidadesVendidasM:', unidadesVendidasM(ventas));
//console.log('ventasPorCiudadM Medellín:', ventasPorCiudadM(ventas, 'Medellín'));

if (require.main === module) {
  const { ventas } = require('./datos');

  console.log('Total por ciudad:', totalPorCiudad(ventas));
  console.log('Con []:', totalPorCiudad([]));

  console.log('Unidades por producto:', unidadesPorProducto(ventas));
  console.log('Con []:', unidadesPorProducto([]));

  console.log('Top 3 por valor:', topProductosPorValor(ventas, 3));
  console.log('Top 10 (k mayor que productos):', topProductosPorValor(ventas, 10));
  console.log('Con []:', topProductosPorValor([], 3));
  console.log('Orden original intacto, primer id:', ventas[0].id);
}