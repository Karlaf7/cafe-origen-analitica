const { valorVenta } = require('./analitica');

const normalizar = (texto) => texto.trim().toLowerCase();

function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizar(ciudad);

  return ventas
    .map((venta) => ({ ...venta, ciudad: normalizar(venta.ciudad) })) // normaliza ciudades
    .filter((venta) => venta.ciudad === buscada && venta.cantidad > 0) // filtra
    .map((venta) => valorVenta(venta))                                 // calcula el valor
    .reduce((total, valor) => total + valor, 0);                       // suma
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const buscada = normalizar(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0 && normalizar(venta.ciudad) === buscada) {
      total = total + valorVenta(venta);
    }
  }
  return total;
}

module.exports = { totalCiudadCadena, totalCiudadUnaPasada };

if (require.main === module) {
  const { ventas } = require('./datos');

  console.log('Medellín:', totalCiudadCadena(ventas, 'Medellín')); 
  console.log('Bogotá:', totalCiudadCadena(ventas, 'Bogotá'));    
  console.log('Cali:', totalCiudadCadena(ventas, 'Cali'));         
  console.log('Pereira:', totalCiudadCadena(ventas, 'Pereira')); 
  console.log('Con espacios:', totalCiudadCadena(ventas, '  MEDELLÍN '));
  console.log('Con []:', totalCiudadCadena([], 'Medellín'));    
  
  for (const c of ['Medellín', 'Bogotá', 'Cali', 'Pereira', '  MEDELLÍN ']) {
  const a = totalCiudadCadena(ventas, c);
  const b = totalCiudadUnaPasada(ventas, c);
  console.log(c, a, b, a === b ? 'OK' : 'DIFERENTE');
    }
    console.log('Con []:', totalCiudadUnaPasada([], 'Medellín')); 

  const { generarVentas } = require('./generador');

  const grandes = generarVentas(10000);
  console.log('--- Generador, n = 10000 ---');
  for (const c of ['Medellín', 'Bogotá', 'Cali', 'Pereira']) {
  const a = totalCiudadCadena(grandes, c);
  const b = totalCiudadUnaPasada(grandes, c);
  console.log(c, a, b, a === b ? 'OK' : 'DIFERENTE');
  }
}