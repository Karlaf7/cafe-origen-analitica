const { generarVentas } = require('./generador');
const { clientesRecurrentes } = require('./recurrente');

const tamanos = [1000, 2000, 4000, 8000, 16000];

for (const n of tamanos) {
  const datos = generarVentas(n);

  console.time(`n = ${n}`);
  clientesRecurrentes(datos);
  console.timeEnd(`n = ${n}`);
}

const datos100k = generarVentas(100000);
console.time('n = 100000');
clientesRecurrentes(datos100k);
console.timeEnd('n = 100000');