const { generarVentas } = require('./generador');
const { clientesRecurrentes } = require('./recurrente');
const { clientesRecurrentesSet, clientesRecurrentesMap } = require('./optimizadas');

// Mide cuántos milisegundos tarda una función con unos datos
function medir(funcion, datos) {
  const inicio = performance.now();
  funcion(datos);
  const fin = performance.now();
  return Number((fin - inicio).toFixed(3));
}

const tamanos = [1000, 10000, 100000];
const filas = [];

for (const n of tamanos) {
  const datos = generarVentas(n);
  filas.push({
    n,
    'Original (ms)': n <= 10000 ? medir(clientesRecurrentes, datos) : 'no medida',
    'Set (ms)': medir(clientesRecurrentesSet, datos),
    'Map (ms)': medir(clientesRecurrentesMap, datos),
  });
}

console.table(filas);