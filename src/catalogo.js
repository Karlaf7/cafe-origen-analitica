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

function parMasCercano(catalogo, presupuesto) {
  const ordenado = [...catalogo].sort((a, b) => a.precio - b.precio);

  let izq = 0;
  let der = ordenado.length - 1;
  let mejorPar = null;
  let mejorSuma = -1;

  while (izq < der) {
    const suma = ordenado[izq].precio + ordenado[der].precio;

    if (suma > presupuesto) {
      der--; 
    } else {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenado[izq], ordenado[der]];
      }
      izq++; 
    }
  }

  return mejorPar;
}

module.exports = { catalogo, comboRegalo, comboRegaloMap, parMasCercano };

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

  console.log('Par 87000:', parMasCercano(catalogo, 87000));
  console.log('Par 100000:', parMasCercano(catalogo, 100000));
  console.log('Par 200000:', parMasCercano(catalogo, 200000));
  console.log('Par 60000:', parMasCercano(catalogo, 60000));
  console.log('Par con []:', parMasCercano([], 100000));

  console.log('Par 100000 (otra vez):', parMasCercano(catalogo, 100000));
  console.log('Par 140000:', parMasCercano(catalogo, 140000));
  console.log('Par 40000:', parMasCercano(catalogo, 40000));
}