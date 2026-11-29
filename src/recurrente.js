function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

module.exports = { clientesRecurrentes };

if (require.main === module) {
  const { ventas } = require('./datos');
  console.log('Recurrentes:', clientesRecurrentes(ventas)); // [ 'C01', 'C02', 'C03' ]
  console.log('Con []:', clientesRecurrentes([]));          // []
}