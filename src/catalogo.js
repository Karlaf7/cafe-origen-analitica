const catalogo = [
  { producto: 'Origen Huila 500 g', precio: 42000 },
  { producto: 'Origen Nariño 250 g', precio: 26000 },
  { producto: 'Origen Sierra 500 g', precio: 45000 },
  { producto: 'Prensa francesa', precio: 95000 },
  { producto: 'Molino manual', precio: 120000 },
];

function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

function comboRegaloMap(catalogo, valor) {
  const vistos = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;

    if (vistos.has(complemento)) {
      return [vistos.get(complemento), producto];
    }

    vistos.set(producto.precio, producto);
  }

  return null;
}

module.exports = { catalogo, comboRegalo, comboRegaloMap };

if (require.main === module) {
  console.log('Productos en el catálogo:', catalogo.length);
  console.table(catalogo);

  console.log('Combo 121000:', comboRegalo(catalogo, 121000));
  console.log('Combo 100000:', comboRegalo(catalogo, 100000));
  console.log('Combo con []:', comboRegalo([], 121000));

  console.log('Map 121000:', comboRegaloMap(catalogo, 121000));
  console.log('Map 100000:', comboRegaloMap(catalogo, 100000));
  console.log('Map con []:', comboRegaloMap([], 121000));

  console.log('Combo 87000:', comboRegalo(catalogo, 87000));
  console.log('Map 87000:', comboRegaloMap(catalogo, 87000));
  console.log('Combo 61000:', comboRegalo(catalogo, 61000));
  console.log('Map 61000:', comboRegaloMap(catalogo, 61000));
  console.log('Combo 50000:', comboRegalo(catalogo, 50000));
  console.log('Map 50000:', comboRegaloMap(catalogo, 50000));
}