function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    if (conteo.has(venta.cliente)) {
      conteo.set(venta.cliente, conteo.get(venta.cliente) + 1);
    } else {
      conteo.set(venta.cliente, 1);
    }
  }

  return conteo;
}

function clientesRecurrentesMap(ventas) {
  const conteo = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, compras] of conteo) {
    if (compras > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes.size === 0 ? [] : [...recurrentes];
}

function productoEstrellaPorCiudad(ventas) {
  const conteos = new Map(); 

  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;

    const ciudad = venta.ciudad.trim().toLowerCase();

    if (!conteos.has(ciudad)) {
      conteos.set(ciudad, new Map());
    }

    const porProducto = conteos.get(ciudad);
    porProducto.set(venta.producto, (porProducto.get(venta.producto) || 0) + 1);
  }

  const resultado = {};

  for (const [ciudad, porProducto] of conteos) {
    let mejor = null;
    let max = 0;

    for (const [producto, apariciones] of porProducto) {
      if (apariciones > max) {
        max = apariciones;
        mejor = producto;
      }
    }

    resultado[ciudad] = { producto: mejor, apariciones: max };
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }

  for (const venta of ventas) {
    if (conteo.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (k <= 0 || k > dias.length) return null;

  let mejorInicio = 0;
  let mejorSuma = -Infinity;

  for (let i = 0; i + k <= dias.length; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > mejorSuma) {
      mejorSuma = suma;
      mejorInicio = i;
    }
  }

  return { inicio: mejorInicio, suma: mejorSuma };
}

function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) return null;

  let suma = 0;
  for (let i = 0; i < k; i++) {
    suma += dias[i];
  }

  let mejorSuma = suma;
  let mejorInicio = 0;

  for (let i = k; i < dias.length; i++) {
    suma += dias[i] - dias[i - k];

    if (suma > mejorSuma) {
      mejorSuma = suma;
      mejorInicio = i - k + 1;
    }
  }

  return { inicio: mejorInicio, suma: mejorSuma };
}

module.exports = { 
    clientesRecurrentesSet, 
    comprasPorCliente, 
    clientesRecurrentesMap, 
    productoEstrellaPorCiudad, 
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
 };

if (require.main === module) {
  const { ventas } = require('./datos');
  const { generarVentas } = require('./generador');
  const { clientesRecurrentes } = require('./recurrente');

  const ordenado = (lista) => JSON.stringify([...lista].sort());
  const iguales = (a, b) => ordenado(a) === ordenado(b);

  const comparar = (nombre, datos) => {
    const original = clientesRecurrentes(datos);
    const conSet = clientesRecurrentesSet(datos);
    const conMap = clientesRecurrentesMap(datos);

    console.log('---', nombre, '---');
    console.log('Original:', original.length, 'recurrentes');
    console.log('Set:     ', conSet.length, 'recurrentes');
    console.log('Map:     ', conMap.length, 'recurrentes');
    console.log('Original vs Set:', iguales(original, conSet) ? 'OK' : 'DIFERENTE');
    console.log('Original vs Map:', iguales(original, conMap) ? 'OK' : 'DIFERENTE');
    console.log('Set vs Map:     ', iguales(conSet, conMap) ? 'OK' : 'DIFERENTE');
  };

  comparar('Datos del Día 1 (12 ventas)', ventas);
  comparar('5.000 ventas generadas', generarVentas(5000));

  console.log('Producto estrella (12 datos):', productoEstrellaPorCiudad(ventas));
  console.log('Producto estrella con []:', productoEstrellaPorCiudad([]));

  console.log('Primer cliente único (12 datos):', primerClienteUnico(ventas));
  console.log('Primer cliente único con []:', primerClienteUnico([]));

  const diasPrueba = [3, 1, 4, 1, 5, 9, 2, 6];
  console.log('Mejor semana k=3:', mejorSemanaBruta(diasPrueba, 3));
  console.log('Mejor semana k=8:', mejorSemanaBruta(diasPrueba, 8));
  console.log('Mejor semana k=9:', mejorSemanaBruta(diasPrueba, 9));
  console.log('Mejor semana con []:', mejorSemanaBruta([], 3));

  console.log('Ventana k=3:', mejorSemana(diasPrueba, 3));
  console.log('Ventana k=8:', mejorSemana(diasPrueba, 8));
  console.log('Ventana k=9:', mejorSemana(diasPrueba, 9));
  console.log('Ventana con []:', mejorSemana([], 3));

    // --- Comparación de mejorSemanaBruta y mejorSemana ---
  const totalesPorDia = (datos) => {
  const porFecha = new Map();
  for (const v of datos) {
    porFecha.set(v.fecha, (porFecha.get(v.fecha) || 0) + v.cantidad * v.precio);
  }
  return [...porFecha.keys()].sort().map((f) => porFecha.get(f));
  };

  const mismoResultado = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  const comparaSemana = (nombre, dias, k) => {
  console.log('---', nombre, '(k =', k, ') ---');
  console.time('Bruta');
  const rBruta = mejorSemanaBruta(dias, k);
  console.timeEnd('Bruta');
  console.time('Ventana');
  const rVentana = mejorSemana(dias, k);
  console.timeEnd('Ventana');
  console.log('Bruta:  ', rBruta);
  console.log('Ventana:', rVentana);
  console.log('Coinciden:', mismoResultado(rBruta, rVentana) ? 'OK' : 'DIFERENTE');
  };

  comparaSemana('Septiembre, 12 ventas del Día 1', totalesPorDia(ventas), 3);
  comparaSemana('Septiembre, 5.000 ventas generadas', totalesPorDia(generarVentas(5000)), 7);

  const cienMil = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000000));
  comparaSemana('100.000 días al azar', cienMil, 7);
  comparaSemana('100.000 días al azar', cienMil, 5000);
}