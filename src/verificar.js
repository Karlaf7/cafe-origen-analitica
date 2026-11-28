const { ventas } = require('./datos');
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
} = require('./analitica');

function comparar(nombre, ciclo, metodos) {
  if (ciclo === metodos) {
    console.log(nombre, 'OK');
  } else {
    console.log(nombre, 'DIFERENTE');
  }
}

comparar('totalVendido', totalVendido(ventas), totalVendidoM(ventas));
comparar('unidadesVendidas', unidadesVendidas(ventas), unidadesVendidasM(ventas));
comparar('ventasPorCiudad', ventasPorCiudad(ventas, 'Medellín'), ventasPorCiudadM(ventas, 'Medellín'));